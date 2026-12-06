import katex from 'katex'

export type SlideEditsMap = Record<string, Record<string, string>>

export type SlideEditsPayload = {
  version: 1
  updatedAt: string | null
  edits: SlideEditsMap
}

export type TexEditTarget = {
  key: string
  raw: string
  block: boolean
}

const IGNORE_TAGS = new Set([
  'SVG',
  'BUTTON',
  'INPUT',
  'TEXTAREA',
  'SELECT',
  'OPTION',
  'IMG',
  'VIDEO',
  'CANVAS',
  'IFRAME',
  'SCRIPT',
  'STYLE',
  'NOSCRIPT',
])

const BLOCK_OR_CONTAINER_DESCENDANT_TAGS = new Set([
  'DIV',
  'P',
  'UL',
  'OL',
  'LI',
  'TABLE',
  'THEAD',
  'TBODY',
  'TFOOT',
  'TR',
  'TD',
  'TH',
  'H1',
  'H2',
  'H3',
  'H4',
  'H5',
  'H6',
  'SECTION',
  'HEADER',
  'FOOTER',
  'ARTICLE',
  'ASIDE',
  'NAV',
  'DL',
  'DT',
  'DD',
  'BLOCKQUOTE',
  'FIGCAPTION',
])

const ALLOWED_INLINE_TAGS = new Set(['STRONG', 'EM', 'B', 'I', 'U', 'BR', 'SPAN', 'SUB', 'SUP', 'CODE'])

/**
 * Strips any unsafe tags or attributes (scripts, event handlers, inline styles)
 * while preserving safe inline formatting and class styling inside edited blocks.
 */
export function sanitizeInlineHtml(html: string): string {
  if (typeof document === 'undefined') return html
  const tpl = document.createElement('template')
  tpl.innerHTML = html

  const cleanNode = (node: Node): Node | null => {
    if (node.nodeType === Node.TEXT_NODE) {
      return document.createTextNode(node.textContent ?? '')
    }
    if (node.nodeType !== Node.ELEMENT_NODE) {
      return null
    }
    const el = node as HTMLElement
    const tag = el.tagName
    if (tag === 'SCRIPT' || tag === 'STYLE') {
      return null
    }

    if (!ALLOWED_INLINE_TAGS.has(tag)) {
      const frag = document.createDocumentFragment()
      for (const child of Array.from(el.childNodes)) {
        const cleaned = cleanNode(child)
        if (cleaned) frag.appendChild(cleaned)
      }
      if (tag === 'DIV' || tag === 'P') {
        frag.appendChild(document.createElement('br'))
      }
      return frag
    }

    const out = document.createElement(tag.toLowerCase())
    const cls = el.getAttribute('class')
    if (cls) out.setAttribute('class', cls)
    if (el.hasAttribute('data-countup')) out.setAttribute('data-countup', 'true')
    for (const child of Array.from(el.childNodes)) {
      const cleaned = cleanNode(child)
      if (cleaned) out.appendChild(cleaned)
    }
    return out
  }

  const wrapper = document.createElement('div')
  for (const child of Array.from(tpl.content.childNodes)) {
    const cleaned = cleanNode(child)
    if (cleaned) wrapper.appendChild(cleaned)
  }
  return wrapper.innerHTML
}

/** Deterministic element-index path relative to `<section>` root. */
export function getElementDomPath(root: HTMLElement, el: HTMLElement): string {
  const parts: number[] = []
  let cur: HTMLElement | null = el
  while (cur && cur !== root) {
    const parent: HTMLElement | null = cur.parentElement
    if (!parent) return ''
    const idx = Array.prototype.indexOf.call(parent.children, cur)
    if (idx < 0) return ''
    parts.push(idx)
    cur = parent
  }
  if (cur !== root) return ''
  parts.reverse()
  return parts.join('.')
}

/** Resolves a dot-separated DOM path back to its element inside `root`. */
export function resolveElementByPath(root: HTMLElement, path: string): HTMLElement | null {
  if (!path) return null
  const segments = path.split('.')
  let cur: HTMLElement = root
  for (const seg of segments) {
    const idx = Number(seg)
    if (!Number.isInteger(idx) || idx < 0 || idx >= cur.children.length) {
      return null
    }
    const next = cur.children.item(idx)
    if (!(next instanceof HTMLElement)) return null
    cur = next
  }
  return cur
}

function isIgnoredElement(el: HTMLElement): boolean {
  if (el.hasAttribute('data-edit-ignore')) return true
  if (IGNORE_TAGS.has(el.tagName)) return true
  if (el.classList.contains('katex') || el.classList.contains('sr-only')) return true
  return false
}

function hasComplexOrBlockDescendant(el: HTMLElement): boolean {
  const stack = Array.from(el.children)
  while (stack.length > 0) {
    const child = stack.pop()
    if (!(child instanceof HTMLElement)) continue
    if (isIgnoredElement(child)) return true
    if (child.hasAttribute('data-tex-raw')) return true
    if (BLOCK_OR_CONTAINER_DESCENDANT_TAGS.has(child.tagName)) return true
    for (const grand of Array.from(child.children)) {
      stack.push(grand)
    }
  }
  return false
}

function collectEditableTargets(section: HTMLElement): {
  textTargets: Array<{ key: string; el: HTMLElement }>
  texTargets: Array<{ key: string; el: HTMLElement; raw: string; block: boolean }>
} {
  const textTargets: Array<{ key: string; el: HTMLElement }> = []
  const texTargets: Array<{ key: string; el: HTMLElement; raw: string; block: boolean }> = []

  const visit = (el: HTMLElement) => {
    if (el !== section && isIgnoredElement(el)) return

    if (el.hasAttribute('data-tex-raw')) {
      const path = getElementDomPath(section, el)
      if (path) {
        const raw = el.getAttribute('data-tex-current') ?? el.getAttribute('data-tex-raw') ?? ''
        const block = el.getAttribute('data-tex-block') === '1'
        texTargets.push({ key: `k:${path}`, el, raw, block })
      }
      return
    }

    if (el !== section) {
      const text = el.textContent?.trim() ?? ''
      const isSingleChildWrapperDiv =
        el.tagName === 'DIV' &&
        el.children.length === 1 &&
        el.children[0] instanceof HTMLElement &&
        !isIgnoredElement(el.children[0]) &&
        text === (el.children[0].textContent?.trim() ?? '')

      if (text.length > 0 && !isSingleChildWrapperDiv && !hasComplexOrBlockDescendant(el)) {
        const path = getElementDomPath(section, el)
        if (path) {
          textTargets.push({ key: `t:${path}`, el })
          return
        }
      }
    }

    for (const child of Array.from(el.children)) {
      if (child instanceof HTMLElement) {
        visit(child)
      }
    }
  }

  visit(section)
  return { textTargets, texTargets }
}

function findSlideSection(container: HTMLElement): HTMLElement | null {
  return container.querySelector('section')
}

/** Applies persisted edits for a single slide onto its rendered DOM (live, still, or capture host). */
export function applySlideEdits(container: HTMLElement | null, slug: string, edits: SlideEditsMap): void {
  if (!container) return
  const section = findSlideSection(container)
  if (!section) return

  const slideEdits = edits[slug]
  if (!slideEdits) return

  for (const [key, value] of Object.entries(slideEdits)) {
    if (key.startsWith('t:')) {
      const el = resolveElementByPath(section, key.slice(2))
      if (!el) continue
      if (document.activeElement === el) continue
      el.setAttribute('data-edit-locked', '1')
      el.setAttribute('data-edited', '1')
      el.innerHTML = sanitizeInlineHtml(value)
    } else if (key.startsWith('k:')) {
      const el = resolveElementByPath(section, key.slice(2))
      if (!el) continue
      const block = el.getAttribute('data-tex-block') === '1'
      el.setAttribute('data-edit-locked', '1')
      el.setAttribute('data-edited', '1')
      el.setAttribute('data-tex-current', value)
      el.innerHTML = katex.renderToString(value, {
        displayMode: block,
        throwOnError: false,
        strict: false,
      })
    }
  }
}

/** Activates inline editing on all safe text, numeric, and KaTeX nodes of the active slide. */
export function enableSlideEditing(
  container: HTMLElement,
  _slug: string,
  handlers: {
    onTextEdit: (key: string, sanitizedHtml: string) => void
    onTexClick: (target: TexEditTarget) => void
  },
): () => void {
  const section = findSlideSection(container)
  if (!section) return () => {}

  section.classList.add('slide-edit-mode')
  const { textTargets, texTargets } = collectEditableTargets(section)
  const modifiedEls: HTMLElement[] = []

  for (const { key, el } of textTargets) {
    el.setAttribute('contenteditable', 'true')
    el.setAttribute('spellcheck', 'false')
    el.setAttribute('data-editable-key', key)
    modifiedEls.push(el)
  }

  for (const { key, el } of texTargets) {
    el.setAttribute('data-editable-key', key)
    el.setAttribute('data-editable-kind', 'tex')
    el.setAttribute('title', 'Click để sửa công thức toán (LaTeX)')
    modifiedEls.push(el)
  }

  const commitTextEl = (el: HTMLElement) => {
    const key = el.getAttribute('data-editable-key')
    if (!key || !key.startsWith('t:')) return
    const cleaned = sanitizeInlineHtml(el.innerHTML)
    el.setAttribute('data-edit-locked', '1')
    el.setAttribute('data-edited', '1')
    handlers.onTextEdit(key, cleaned)
  }

  const onInput = (event: Event) => {
    const target = event.target
    if (!(target instanceof HTMLElement)) return
    const editable = target.closest<HTMLElement>('[data-editable-key^="t:"]')
    if (editable) {
      commitTextEl(editable)
    }
  }

  const onBlur = (event: FocusEvent) => {
    const target = event.target
    if (!(target instanceof HTMLElement)) return
    if (target.matches('[data-editable-key^="t:"]')) {
      const cleaned = sanitizeInlineHtml(target.innerHTML)
      if (target.innerHTML !== cleaned) {
        target.innerHTML = cleaned
      }
      commitTextEl(target)
    }
  }

  const onPaste = (event: ClipboardEvent) => {
    const target = event.target
    if (!(target instanceof HTMLElement)) return
    if (!target.closest('[data-editable-key^="t:"]')) return
    event.preventDefault()
    const plainText = event.clipboardData?.getData('text/plain') ?? ''
    if (typeof document.execCommand === 'function') {
      document.execCommand('insertText', false, plainText)
    } else {
      const sel = window.getSelection()
      if (sel && sel.rangeCount > 0) {
        const range = sel.getRangeAt(0)
        range.deleteContents()
        range.insertNode(document.createTextNode(plainText))
        range.collapse(false)
      }
    }
  }

  const onClickCapture = (event: MouseEvent) => {
    const target = event.target
    if (!(target instanceof HTMLElement)) return
    const texEl = target.closest<HTMLElement>('[data-editable-kind="tex"]')
    if (texEl) {
      event.preventDefault()
      event.stopPropagation()
      const key = texEl.getAttribute('data-editable-key')
      if (!key) return
      const raw = texEl.getAttribute('data-tex-current') ?? texEl.getAttribute('data-tex-raw') ?? ''
      const block = texEl.getAttribute('data-tex-block') === '1'
      handlers.onTexClick({ key, raw, block })
      return
    }
    const textEl = target.closest<HTMLElement>('[data-editable-key^="t:"]')
    if (textEl) {
      event.stopPropagation()
      return
    }
    if (target.closest('[role="button"]')) {
      event.stopPropagation()
    }
  }

  const onKeyDownCapture = (event: KeyboardEvent) => {
    const target = event.target
    if (!(target instanceof HTMLElement)) return
    if (target.closest('[data-editable-key^="t:"]') && (event.key === ' ' || event.key === 'Enter')) {
      event.stopPropagation()
    }
  }

  section.addEventListener('input', onInput)
  section.addEventListener('blur', onBlur, true)
  section.addEventListener('paste', onPaste)
  section.addEventListener('click', onClickCapture, true)
  section.addEventListener('keydown', onKeyDownCapture, true)

  return () => {
    section.classList.remove('slide-edit-mode')
    section.removeEventListener('input', onInput)
    section.removeEventListener('blur', onBlur, true)
    section.removeEventListener('paste', onPaste)
    section.removeEventListener('click', onClickCapture, true)
    section.removeEventListener('keydown', onKeyDownCapture, true)
    for (const el of modifiedEls) {
      el.removeAttribute('contenteditable')
      el.removeAttribute('spellcheck')
      el.removeAttribute('data-editable-key')
      el.removeAttribute('data-editable-kind')
      el.removeAttribute('title')
    }
  }
}
