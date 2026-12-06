import { jsPDF } from 'jspdf'
import PptxGenJS from 'pptxgenjs'

import type { SlideEntry } from '../../slides/deck'
import { getSpeakerNoteForSlug } from './speakerNotes'

export type ExportFormat = 'pdf' | 'pptx'

export type ExportProgress = {
  format: ExportFormat
  current: number
  total: number
  slideTitle: string
  stage: 'capturing' | 'packaging'
}

export const EXPORT_WIDTH = 1280
export const EXPORT_HEIGHT = 720
const EXPORT_SCALE = 2
const JPEG_QUALITY = 0.95
const EXPORT_FILENAME_BASE = 'Bảo vệ khóa luận – Kế toán CPSX và Giá thành – Inox An Phát'

const CQ_W_PX = EXPORT_WIDTH / 100
const CQ_H_PX = EXPORT_HEIGHT / 100

const EDIT_ATTRS_TO_STRIP = [
  'contenteditable',
  'spellcheck',
  'data-editable-key',
  'data-editable-kind',
  'data-edited',
  'data-edit-locked',
]

const PRELOAD_FONTS = [
  '300 16px Lexend',
  '400 16px Lexend',
  '500 16px Lexend',
  '600 16px Lexend',
  '700 16px Lexend',
  '400 16px KaTeX_Main',
  '700 16px KaTeX_Main',
  'italic 400 16px KaTeX_Main',
  'italic 700 16px KaTeX_Main',
  'italic 400 16px KaTeX_Math',
  'italic 700 16px KaTeX_Math',
  '400 16px KaTeX_AMS',
  '400 16px KaTeX_Size1',
  '400 16px KaTeX_Size2',
  '400 16px KaTeX_Size3',
  '400 16px KaTeX_Size4',
  '400 16px KaTeX_SansSerif',
  '700 16px KaTeX_SansSerif',
]

function nextFrame(): Promise<void> {
  return new Promise((resolve) => {
    requestAnimationFrame(() => resolve())
  })
}

async function preloadExportFonts(): Promise<void> {
  if (typeof document !== 'undefined' && 'fonts' in document) {
    await Promise.all(
      PRELOAD_FONTS.map((face) => document.fonts.load(face).catch(() => {})),
    )
    await document.fonts.ready
  }
}

async function waitForImages(root: HTMLElement): Promise<void> {
  const imgs = Array.from(root.querySelectorAll('img'))
  await Promise.all(
    imgs.map((img) => {
      if (img.complete && img.naturalWidth > 0) {
        return typeof img.decode === 'function' ? img.decode().catch(() => {}) : Promise.resolve()
      }
      return new Promise<void>((resolve) => {
        const done = () => {
          img.removeEventListener('load', done)
          img.removeEventListener('error', done)
          resolve()
        }
        img.addEventListener('load', done, { once: true })
        img.addEventListener('error', done, { once: true })
      })
    }),
  )
}

function throwIfAborted(signal: AbortSignal) {
  if (signal.aborted) {
    throw new DOMException('Export cancelled', 'AbortError')
  }
}

function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result)
      } else {
        reject(new Error('Failed to convert blob to data URL'))
      }
    }
    reader.onerror = () => reject(reader.error ?? new Error('FileReader error'))
    reader.readAsDataURL(blob)
  })
}

async function fetchAsDataUrl(url: string, cache: Map<string, string>): Promise<string> {
  if (!url || url.startsWith('data:')) return url
  const cached = cache.get(url)
  if (cached) return cached

  let res: Response | null = null
  try {
    res = await fetch(url, { mode: 'cors', cache: 'default' })
  } catch {
    res = null
  }
  if (!res || !res.ok) {
    res = await fetch(url, { mode: 'cors', cache: 'no-cache' })
  }
  if (!res.ok) {
    throw new Error(`Không thể tải tài nguyên (${res.status}): ${url}`)
  }
  const blob = await res.blob()
  const dataUrl = await blobToDataUrl(blob)
  cache.set(url, dataUrl)
  return dataUrl
}

function rewriteContainerUnitsInValue(value: string): string {
  // Replace cqw/cqh outside quoted strings and url(...)
  let out = ''
  let i = 0
  while (i < value.length) {
    const ch = value[i]
    if (ch === '"' || ch === "'") {
      const quote = ch
      let j = i + 1
      while (j < value.length) {
        if (value[j] === '\\') {
          j += 2
          continue
        }
        if (value[j] === quote) {
          j += 1
          break
        }
        j += 1
      }
      out += value.slice(i, j)
      i = j
      continue
    }

    if (value.slice(i, i + 4).toLowerCase() === 'url(') {
      let j = i + 4
      let q: string | null = null
      while (j < value.length) {
        const c = value[j]
        if (q) {
          if (c === '\\') {
            j += 2
            continue
          }
          if (c === q) q = null
        } else {
          if (c === '"' || c === "'") q = c
          else if (c === ')') {
            j += 1
            break
          }
        }
        j += 1
      }
      out += value.slice(i, j)
      i = j
      continue
    }

    const rest = value.slice(i)
    const match = rest.match(/^(-?\d+(?:\.\d+)?|\.\d+)(cqw|cqh)\b/i)
    if (match) {
      const prev = i > 0 ? value[i - 1] : ''
      if (!/[a-zA-Z0-9_\\]/.test(prev)) {
        const num = Number(match[1])
        const unit = match[2].toLowerCase()
        const px = Number((num * (unit === 'cqw' ? CQ_W_PX : CQ_H_PX)).toFixed(4))
        out += `${px}px`
        i += match[0].length
        continue
      }
    }

    out += ch
    i += 1
  }
  return out
}

/**
 * Rewrites `cqw` and `cqh` ONLY inside CSS property declaration values
 * (segments terminated by `;` or `}` after a `{`), never inside class selectors
 * such as `.px-\[4\.6cqw\]`.
 */
function rewriteContainerUnitsInCss(css: string): string {
  let out = ''
  let i = 0
  let tokenStart = 0
  let parenDepth = 0
  let bracketDepth = 0
  let braceDepth = 0

  const flushDeclaration = (endIdx: number) => {
    const segment = css.slice(tokenStart, endIdx)
    if (braceDepth > 0) {
      const colonIdx = segment.indexOf(':')
      if (colonIdx !== -1) {
        const prop = segment.slice(0, colonIdx + 1)
        const val = segment.slice(colonIdx + 1)
        out += prop + rewriteContainerUnitsInValue(val)
        return
      }
    }
    out += segment
  }

  while (i < css.length) {
    const ch = css[i]
    if (ch === '\\') {
      i += 2
      continue
    }
    if (ch === '"' || ch === "'") {
      const quote = ch
      i += 1
      while (i < css.length) {
        if (css[i] === '\\') {
          i += 2
          continue
        }
        if (css[i] === quote) {
          i += 1
          break
        }
        i += 1
      }
      continue
    }
    if (ch === '/' && css[i + 1] === '*') {
      const closeIdx = css.indexOf('*/', i + 2)
      i = closeIdx === -1 ? css.length : closeIdx + 2
      continue
    }
    if (ch === '(') {
      parenDepth += 1
      i += 1
      continue
    }
    if (ch === ')' && parenDepth > 0) {
      parenDepth -= 1
      i += 1
      continue
    }
    if (ch === '[') {
      bracketDepth += 1
      i += 1
      continue
    }
    if (ch === ']' && bracketDepth > 0) {
      bracketDepth -= 1
      i += 1
      continue
    }

    if (parenDepth === 0 && bracketDepth === 0) {
      if (ch === '{') {
        out += css.slice(tokenStart, i + 1)
        braceDepth += 1
        i += 1
        tokenStart = i
        continue
      }
      if (ch === ';') {
        flushDeclaration(i)
        out += ';'
        i += 1
        tokenStart = i
        continue
      }
      if (ch === '}') {
        flushDeclaration(i)
        out += '}'
        braceDepth = Math.max(0, braceDepth - 1)
        i += 1
        tokenStart = i
        continue
      }
    }

    i += 1
  }

  if (tokenStart < css.length) {
    out += css.slice(tokenStart)
  }
  return out
}

function splitCssTopLevelList(input: string): string[] {
  const parts: string[] = []
  let start = 0
  let parenDepth = 0
  let quote: string | null = null
  for (let i = 0; i < input.length; i += 1) {
    const ch = input[i]
    if (quote) {
      if (ch === '\\') i += 1
      else if (ch === quote) quote = null
      continue
    }
    if (ch === '"' || ch === "'") {
      quote = ch
    } else if (ch === '(') {
      parenDepth += 1
    } else if (ch === ')' && parenDepth > 0) {
      parenDepth -= 1
    } else if (ch === ',' && parenDepth === 0) {
      parts.push(input.slice(start, i))
      start = i + 1
    }
  }
  parts.push(input.slice(start))
  return parts
}

async function replaceUrlsWithDataUrls(
  text: string,
  baseUrl: string,
  assetCache: Map<string, string>,
): Promise<string> {
  const regex = /url\(\s*(['"]?)([^'")]+)\1\s*\)/gi
  const matches = Array.from(text.matchAll(regex))
  if (matches.length === 0) return text

  let result = ''
  let lastIndex = 0
  for (const m of matches) {
    const full = m[0]
    const rawUrl = m[2].trim()
    const start = m.index ?? 0
    result += text.slice(lastIndex, start)
    lastIndex = start + full.length

    if (!rawUrl || rawUrl.startsWith('data:') || rawUrl.startsWith('#')) {
      result += full
      continue
    }

    try {
      const resolved = new URL(rawUrl, baseUrl).href
      const dataUrl = await fetchAsDataUrl(resolved, assetCache)
      result += `url("${dataUrl}")`
    } catch {
      result += full
    }
  }
  result += text.slice(lastIndex)
  return result
}

async function inlineCssAssets(
  cssText: string,
  baseUrl: string,
  assetCache: Map<string, string>,
): Promise<string> {
  const fontFaceRegex = /@font-face\s*\{[\s\S]*?\}/gi
  const blocks = Array.from(cssText.matchAll(fontFaceRegex))
  let output = ''
  let lastIndex = 0

  for (const blockMatch of blocks) {
    const start = blockMatch.index ?? 0
    const block = blockMatch[0]
    const before = cssText.slice(lastIndex, start)
    output += await replaceUrlsWithDataUrls(before, baseUrl, assetCache)
    lastIndex = start + block.length

    // Narrow multi-format KaTeX src lists to woff2 when available so exports stay crisp and fast
    const srcMatch = block.match(/src\s*:\s*([^;{}]+);/i)
    let optimizedBlock = block
    if (srcMatch) {
      const entries = splitCssTopLevelList(srcMatch[1])
      const woff2Entry = entries.find((e) => /\.woff2(\?|#|$|['")])/i.test(e) || /format\(['"]?woff2['"]?\)/i.test(e))
      if (woff2Entry) {
        optimizedBlock = block.replace(srcMatch[0], `src: ${woff2Entry.trim()};`)
      }
    }
    output += await replaceUrlsWithDataUrls(optimizedBlock, baseUrl, assetCache)
  }

  output += await replaceUrlsWithDataUrls(cssText.slice(lastIndex), baseUrl, assetCache)
  return output
}

async function buildEmbeddedStylesheet(): Promise<string> {
  const assetCache = new Map<string, string>()
  const chunks: string[] = []
  const sheets = Array.from(document.styleSheets)

  for (const sheet of sheets) {
    const baseUrl = sheet.href || window.location.href
    let rawCss = ''

    try {
      const rules = Array.from(sheet.cssRules)
      rawCss = rules.map((r) => r.cssText).join('\n')
    } catch {
      if (sheet.href) {
        try {
          const res = await fetch(sheet.href, { mode: 'cors', cache: 'no-cache' })
          if (res.ok) {
            rawCss = await res.text()
          }
        } catch {
          rawCss = ''
        }
      }
    }

    if (!rawCss.trim()) continue
    const rewritten = rewriteContainerUnitsInCss(rawCss)
    const inlined = await inlineCssAssets(rewritten, baseUrl, assetCache)
    chunks.push(inlined)
  }

  chunks.push(`
    .export-stage-root {
      box-sizing: border-box;
      width: ${EXPORT_WIDTH}px;
      height: ${EXPORT_HEIGHT}px;
      margin: 0;
      padding: 0;
      overflow: hidden;
      background: var(--color-paper, #f7f9fc);
      color: var(--color-text, #202b38);
      font-family: var(--font-sans, 'Lexend', 'Segoe UI', Arial, sans-serif);
      font-size: 16px;
      line-height: 1.5;
      tab-size: 4;
      -webkit-text-size-adjust: 100%;
      text-size-adjust: 100%;
      -webkit-font-smoothing: antialiased;
    }
  `)

  return chunks.join('\n')
}

async function imageElementToDataUrl(
  origImg: HTMLImageElement,
  cache: Map<string, string>,
): Promise<string> {
  const src = origImg.currentSrc || origImg.getAttribute('src') || ''
  if (!src) return ''
  if (src.startsWith('data:')) return src
  const cached = cache.get(src)
  if (cached) return cached

  try {
    const resolved = new URL(src, window.location.href).href
    const dataUrl = await fetchAsDataUrl(resolved, cache)
    cache.set(src, dataUrl)
    return dataUrl
  } catch {
    if (origImg.complete && origImg.naturalWidth > 0) {
      const c = document.createElement('canvas')
      c.width = origImg.naturalWidth
      c.height = origImg.naturalHeight
      const ctx = c.getContext('2d')
      if (ctx) {
        ctx.drawImage(origImg, 0, 0)
        const png = c.toDataURL('image/png')
        cache.set(src, png)
        return png
      }
    }
    return src
  }
}

function sanitizeClonedTree(root: HTMLElement) {
  const cleanEl = (el: HTMLElement) => {
    el.classList.remove('slide-edit-mode')
    for (const attr of EDIT_ATTRS_TO_STRIP) {
      el.removeAttribute(attr)
    }
    const inlineStyle = el.getAttribute('style')
    if (inlineStyle && /(?:cqw|cqh)\b/i.test(inlineStyle)) {
      el.setAttribute('style', rewriteContainerUnitsInValue(inlineStyle))
    }
  }

  cleanEl(root)
  for (const el of Array.from(root.querySelectorAll<HTMLElement>('*'))) {
    cleanEl(el)
  }
}

async function captureSlideToJpeg(
  hostEl: HTMLElement,
  embeddedCss: string,
  imageCache: Map<string, string>,
): Promise<string> {
  const section = hostEl.querySelector<HTMLElement>('section') ?? hostEl
  const clone = section.cloneNode(true) as HTMLElement
  sanitizeClonedTree(clone)

  // Inline all images cleanly using live element sources
  const origImgs = Array.from(section.querySelectorAll('img'))
  const clonedImgs = Array.from(clone.querySelectorAll('img'))
  await Promise.all(
    clonedImgs.map(async (clonedImg, idx) => {
      const origImg = origImgs[idx]
      const dataUrl = origImg
        ? await imageElementToDataUrl(origImg, imageCache)
        : clonedImg.getAttribute('src') ?? ''
      if (dataUrl) {
        clonedImg.setAttribute('src', dataUrl)
      }
      clonedImg.removeAttribute('srcset')
      clonedImg.removeAttribute('loading')
    }),
  )

  const wrapper = document.createElementNS('http://www.w3.org/1999/xhtml', 'div') as HTMLDivElement
  wrapper.setAttribute('class', 'export-stage-root')
  wrapper.setAttribute(
    'style',
    `width:${EXPORT_WIDTH}px;height:${EXPORT_HEIGHT}px;container-type:size;position:relative;overflow:hidden;background:#f7f9fc;`,
  )
  wrapper.appendChild(clone)

  const xhtml = new XMLSerializer().serializeToString(wrapper)
  const safeCss = embeddedCss.replace(/]]>/g, ']]]]><![CDATA[>')
  const svgMarkup = [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${EXPORT_WIDTH}" height="${EXPORT_HEIGHT}" viewBox="0 0 ${EXPORT_WIDTH} ${EXPORT_HEIGHT}">`,
    `<style><![CDATA[${safeCss}]]></style>`,
    `<foreignObject x="0" y="0" width="${EXPORT_WIDTH}" height="${EXPORT_HEIGHT}">${xhtml}</foreignObject>`,
    `</svg>`,
  ].join('')

  const svgDataUrl = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgMarkup)}`
  const img = await new Promise<HTMLImageElement>((resolve, reject) => {
    const im = new Image()
    im.onload = () => resolve(im)
    im.onerror = () => reject(new Error('Không thể kết xuất SVG slide sang ảnh xuất tệp.'))
    im.src = svgDataUrl
  })
  if (typeof img.decode === 'function') {
    await img.decode().catch(() => {})
  }

  const canvas = document.createElement('canvas')
  canvas.width = EXPORT_WIDTH * EXPORT_SCALE
  canvas.height = EXPORT_HEIGHT * EXPORT_SCALE
  const ctx = canvas.getContext('2d')
  if (!ctx) {
    throw new Error('Trình duyệt không cấp ngữ cảnh canvas 2D để xuất tệp.')
  }
  ctx.fillStyle = '#f7f9fc'
  ctx.fillRect(0, 0, canvas.width, canvas.height)
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height)

  return canvas.toDataURL('image/jpeg', JPEG_QUALITY)
}

export async function exportDeck({
  format,
  slides,
  prepareSlide,
  onProgress,
  signal,
}: {
  format: ExportFormat
  slides: SlideEntry[]
  prepareSlide: (index: number) => Promise<HTMLElement>
  onProgress: (progress: ExportProgress) => void
  signal: AbortSignal
}): Promise<void> {
  const total = slides.length
  const capturedSlides: string[] = []
  const imageCache = new Map<string, string>()

  await preloadExportFonts()
  throwIfAborted(signal)
  const embeddedCss = await buildEmbeddedStylesheet()
  throwIfAborted(signal)

  for (let i = 0; i < total; i += 1) {
    throwIfAborted(signal)

    onProgress({
      format,
      current: i + 1,
      total,
      slideTitle: slides[i].title,
      stage: 'capturing',
    })

    const el = await prepareSlide(i)
    await nextFrame()
    await document.fonts.ready
    await waitForImages(el)
    await nextFrame()
    throwIfAborted(signal)

    const jpegDataUrl = await captureSlideToJpeg(el, embeddedCss, imageCache)
    throwIfAborted(signal)
    capturedSlides.push(jpegDataUrl)
  }

  onProgress({
    format,
    current: total,
    total,
    slideTitle: 'Đang đóng gói tệp tải xuống...',
    stage: 'packaging',
  })

  await nextFrame()
  throwIfAborted(signal)

  if (format === 'pdf') {
    const pdf = new jsPDF({
      orientation: 'landscape',
      unit: 'px',
      format: [EXPORT_WIDTH, EXPORT_HEIGHT],
      hotfixes: ['px_scaling'],
      compress: true,
    })

    pdf.setProperties({
      title: EXPORT_FILENAME_BASE,
      author: 'Nhóm 71 – Lớp K32KT4 (Trường Đại học Mở Hà Nội)',
      subject: 'Khóa luận tốt nghiệp – Ngành Kế toán',
    })

    capturedSlides.forEach((imgData, i) => {
      if (i > 0) {
        pdf.addPage([EXPORT_WIDTH, EXPORT_HEIGHT], 'landscape')
      }
      pdf.addImage(imgData, 'JPEG', 0, 0, EXPORT_WIDTH, EXPORT_HEIGHT, undefined, 'FAST')
    })

    pdf.save(`${EXPORT_FILENAME_BASE}.pdf`)
    return
  }

  const PptxCtor = (PptxGenJS as unknown as { default?: typeof PptxGenJS }).default ?? PptxGenJS
  const pptx = new PptxCtor()
  pptx.layout = 'LAYOUT_WIDE'
  pptx.title = EXPORT_FILENAME_BASE
  pptx.author = 'Nhóm 71 – Lớp K32KT4 (Trường Đại học Mở Hà Nội)'
  pptx.subject = 'Khóa luận tốt nghiệp – Ngành Kế toán'

  capturedSlides.forEach((imgData, i) => {
    const slide = pptx.addSlide()
    slide.background = { color: 'F7F9FC' }
    slide.addImage({
      data: imgData,
      x: 0,
      y: 0,
      w: '100%',
      h: '100%',
    })
    const note = getSpeakerNoteForSlug(slides[i].slug)
    if (note) {
      slide.addNotes(note)
    }
  })

  await pptx.writeFile({ fileName: `${EXPORT_FILENAME_BASE}.pptx` })
}
