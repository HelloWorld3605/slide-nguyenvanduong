import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { FileDown, Presentation, X } from 'lucide-react'

import { SlideNavControls, StudioBottomBar } from './shared/components/SlideNavControls'
import { EditBar, FormulaEditModal, PinPromptModal } from './shared/edit/EditBar'
import {
  applySlideEdits,
  enableSlideEditing,
  type SlideEditsMap,
  type TexEditTarget,
} from './shared/edit/slideEditor'
import { useSlideEdits } from './shared/edit/useSlideEdits'
import type { ExportFormat, ExportProgress } from './shared/export/exportDeck'
import { DeckNavProvider, THESIS_SECTIONS, type SectionId } from './shared/motion/deckContext'
import { MotionProvider, keepOffWaapi } from './shared/motion/primitives'
import {
  EASE_SETTLE,
  SLIDE_TRANSITIONS,
  type TransitionPresetId,
} from './shared/motion/transitions'
import { SLIDES } from './slides/deck'

const TRANSITION_ORDER: TransitionPresetId[] = [
  'editorial-glide',
  'scale-depth',
  'curtain-wipe',
  'vertical-deck',
  'instant-cut',
]

const TRANSITION_STORAGE_KEY = 'inox-an-phat-slide-transition'
const BASE_W = 1280
const BASE_H = 720

function loadStoredTransition(): TransitionPresetId {
  try {
    const raw = window.localStorage.getItem(TRANSITION_STORAGE_KEY)
    if (raw && raw in SLIDE_TRANSITIONS) {
      return raw as TransitionPresetId
    }
  } catch {
    // ignore storage errors
  }
  return 'editorial-glide'
}

export function App() {
  const reduced = useReducedMotion()
  const [[index, direction], setNav] = useState<[number, 1 | -1]>(() => [initialIndex(), 1])
  const [transition, setTransitionState] = useState<TransitionPresetId>(loadStoredTransition)
  const [overviewOpen, setOverviewOpen] = useState(false)
  const [isPresenting, setIsPresenting] = useState(false)
  const [isEditing, setIsEditing] = useState(false)
  const [unlockModalOpen, setUnlockModalOpen] = useState(false)
  const [activeTexEdit, setActiveTexEdit] = useState<TexEditTarget | null>(null)
  const [replayKey, setReplayKey] = useState(0)
  const [toast, setToast] = useState<{ key: string; label: string } | null>(null)
  const [stageSize, setStageSize] = useState<{ w: number; h: number }>({ w: BASE_W, h: BASE_H })
  const [exportProgress, setExportProgress] = useState<ExportProgress | null>(null)
  const [exportSlideIndex, setExportSlideIndex] = useState<number | null>(null)
  const [exportError, setExportError] = useState<string | null>(null)

  const {
    edits,
    isDirty,
    isSaving,
    cloudStatus,
    syncVersion,
    resetVersion,
    isUnlocked,
    isVerifyingPin,
    pinRequired,
    saveError,
    totalEditedCount,
    setEditValue,
    resetSlide,
    resetAll,
    verifyAndUnlock,
    lockEditSession,
    saveToCloud,
    exportJson,
    importJson,
    clearSaveError,
    dismissPinPrompt,
  } = useSlideEdits()

  const stageViewportRef = useRef<HTMLDivElement | null>(null)
  const activeSurfaceElRef = useRef<HTMLDivElement | null>(null)
  const editsRef = useRef(edits)
  editsRef.current = edits
  const toastTimerRef = useRef<number | null>(null)
  const exportCaptureRef = useRef<HTMLDivElement | null>(null)
  const exportAbortRef = useRef<AbortController | null>(null)
  const exportRenderResolveRef = useRef<((el: HTMLElement) => void) | null>(null)

  const showToast = useCallback((key: string, label: string) => {
    setToast({ key, label })
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current)
    }
    toastTimerRef.current = window.setTimeout(() => setToast(null), 1300)
  }, [])

  useEffect(() => {
    if (typeof document === 'undefined' || !('fonts' in document)) return
    const faces = [
      '400 16px KaTeX_Main',
      '700 16px KaTeX_Main',
      'italic 400 16px KaTeX_Math',
      'italic 700 16px KaTeX_Math',
      '400 16px KaTeX_Size1',
      '400 16px KaTeX_Size2',
    ]
    for (const face of faces) {
      void document.fonts.load(face).catch(() => {})
    }
  }, [])

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current)
      }
      exportAbortRef.current?.abort()
    }
  }, [])

  useLayoutEffect(() => {
    if (exportSlideIndex !== null && exportRenderResolveRef.current && exportCaptureRef.current) {
      const exportSlug = SLIDES[exportSlideIndex]?.slug
      if (exportSlug) {
        applySlideEdits(exportCaptureRef.current, exportSlug, editsRef.current)
      }
      const resolve = exportRenderResolveRef.current
      exportRenderResolveRef.current = null
      resolve(exportCaptureRef.current)
    }
  }, [exportSlideIndex, resetVersion])

  // Compute exact 16:9 stage dimensions matching pams-defense-slides/SlideStage.tsx
  useEffect(() => {
    const el = stageViewportRef.current
    if (!el) return
    const update = () => {
      const pad = isPresenting ? 0 : 20
      const availW = Math.max(320, el.clientWidth - pad)
      const availH = Math.max(180, el.clientHeight - pad)
      const scale = Math.min(availW / BASE_W, availH / BASE_H)
      setStageSize({
        w: Math.floor(BASE_W * scale),
        h: Math.floor(BASE_H * scale),
      })
    }
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [isPresenting])

  // Sync exiting Presentation Mode automatically when leaving browser fullscreen (Esc)
  useEffect(() => {
    const onFs = () => {
      if (!document.fullscreenElement) {
        setIsPresenting(false)
      }
    }
    document.addEventListener('fullscreenchange', onFs)
    return () => document.removeEventListener('fullscreenchange', onFs)
  }, [])

  const setTransition = useCallback(
    (nextId: TransitionPresetId) => {
      setTransitionState(nextId)
      try {
        window.localStorage.setItem(TRANSITION_STORAGE_KEY, nextId)
      } catch {
        // ignore storage errors
      }
      showToast('T', SLIDE_TRANSITIONS[nextId].labelVi)
    },
    [showToast],
  )

  const go = useCallback((dir: 1 | -1) => {
    setNav(([prev]) => {
      const next = prev + dir
      if (next < 0 || next >= SLIDES.length) return [prev, dir]
      return [next, dir]
    })
  }, [])

  const goTo = useCallback((targetIndex: number) => {
    setNav(([prev]) => {
      const clamped = Math.max(0, Math.min(SLIDES.length - 1, targetIndex))
      if (clamped === prev) return [prev, 1]
      return [clamped, clamped > prev ? 1 : -1]
    })
    setOverviewOpen(false)
  }, [])

  const goToSlug = useCallback(
    (slug: string) => {
      const idx = SLIDES.findIndex((s) => s.slug === slug)
      if (idx !== -1) goTo(idx)
    },
    [goTo],
  )

  const goToSection = useCallback(
    (sectionId: SectionId) => {
      const sec = THESIS_SECTIONS.find((s) => s.id === sectionId)
      if (sec) goToSlug(sec.targetSlug)
    },
    [goToSlug],
  )

  const replaySlide = useCallback(() => {
    setReplayKey((k) => k + 1)
    if (!isPresenting) {
      showToast('R', 'Phát lại hiệu ứng')
    }
  }, [isPresenting, showToast])

  const startPresentation = useCallback(() => {
    setIsEditing(false)
    setUnlockModalOpen(false)
    setActiveTexEdit(null)
    setOverviewOpen(false)
    setIsPresenting(true)
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {})
    }
  }, [])

  const requestToggleEdit = useCallback(() => {
    if (isEditing) {
      setIsEditing(false)
      showToast('E', 'Đã thoát chế độ sửa')
      return
    }
    if (isUnlocked) {
      setIsEditing(true)
      showToast('E', 'Bật chế độ sửa')
      return
    }
    clearSaveError()
    setUnlockModalOpen(true)
  }, [clearSaveError, isEditing, isUnlocked, showToast])

  const exitPresentation = useCallback(() => {
    setIsPresenting(false)
    if (document.fullscreenElement) {
      document.exitFullscreen?.().catch(() => {})
    }
  }, [])

  const cancelExport = useCallback(() => {
    exportAbortRef.current?.abort()
  }, [])

  const handleExport = useCallback(
    async (format: ExportFormat) => {
      if (exportAbortRef.current) return
      if (document.activeElement instanceof HTMLElement && document.activeElement.isContentEditable) {
        document.activeElement.blur()
        await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()))
      }
      const controller = new AbortController()
      exportAbortRef.current = controller
      setOverviewOpen(false)
      setExportError(null)
      setExportProgress({
        format,
        current: 0,
        total: SLIDES.length,
        slideTitle: 'Đang khởi tạo trình xuất...',
        stage: 'capturing',
      })

      const prepareSlide = (targetIndex: number) =>
        new Promise<HTMLElement>((resolve) => {
          exportRenderResolveRef.current = resolve
          setExportSlideIndex(targetIndex)
        })

      try {
        const { exportDeck } = await import('./shared/export/exportDeck')
        await exportDeck({
          format,
          slides: SLIDES,
          prepareSlide,
          onProgress: setExportProgress,
          signal: controller.signal,
        })
        showToast(format.toUpperCase(), `Đã xuất ${SLIDES.length} slide thành công`)
      } catch (err) {
        const isAbort = err instanceof DOMException && err.name === 'AbortError'
        if (isAbort) {
          showToast(format.toUpperCase(), 'Đã hủy xuất tệp')
        } else {
          const message = err instanceof Error ? err.message : 'Không thể xuất tệp từ trình duyệt.'
          setExportError(message)
        }
      } finally {
        exportRenderResolveRef.current = null
        exportAbortRef.current = null
        setExportSlideIndex(null)
        setExportProgress(null)
      }
    },
    [showToast],
  )

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 's') {
        if (isEditing) {
          event.preventDefault()
          void saveToCloud().then((ok) => {
            if (ok) showToast('SAVE', 'Đã lưu lên web')
          })
          return
        }
      }

      if (activeTexEdit || pinRequired || unlockModalOpen) {
        if (event.key === 'Escape') {
          event.preventDefault()
          if (activeTexEdit) setActiveTexEdit(null)
          else if (unlockModalOpen) {
            setUnlockModalOpen(false)
            clearSaveError()
          } else if (pinRequired) dismissPinPrompt()
        }
        return
      }

      if (event.key === 'Escape' && isEditing && !isPresenting && !overviewOpen) {
        event.preventDefault()
        if (document.activeElement instanceof HTMLElement) {
          document.activeElement.blur()
        }
        setIsEditing(false)
        showToast('E', 'Đã thoát chế độ sửa')
        return
      }

      if (isTyping(event.target)) return

      if (exportProgress !== null || exportError !== null) {
        if (event.key === 'Escape') {
          event.preventDefault()
          if (exportProgress !== null) {
            cancelExport()
          } else {
            setExportError(null)
          }
        }
        return
      }

      if (event.key === 'Escape') {
        if (overviewOpen) {
          event.preventDefault()
          setOverviewOpen(false)
          return
        }
        if (isPresenting) {
          event.preventDefault()
          exitPresentation()
          return
        }
      }

      if (event.key === 'e' || event.key === 'E') {
        if (isPresenting || overviewOpen) return
        event.preventDefault()
        requestToggleEdit()
        return
      }

      if (event.key === 'g' || event.key === 'G') {
        if (isPresenting) return
        event.preventDefault()
        setOverviewOpen((v) => !v)
        return
      }

      if (overviewOpen) return

      if (event.key === 'ArrowRight' || event.key === ' ' || event.key === 'PageDown') {
        event.preventDefault()
        go(1)
      } else if (event.key === 'ArrowLeft' || event.key === 'PageUp') {
        event.preventDefault()
        go(-1)
      } else if (event.key === 'Home') {
        event.preventDefault()
        goTo(0)
      } else if (event.key === 'End') {
        event.preventDefault()
        goTo(SLIDES.length - 1)
      } else if (event.key === 't' || event.key === 'T') {
        if (isPresenting) return
        event.preventDefault()
        setTransitionState((cur) => {
          const nextIdx = (TRANSITION_ORDER.indexOf(cur) + 1) % TRANSITION_ORDER.length
          const nextId = TRANSITION_ORDER[nextIdx]
          try {
            window.localStorage.setItem(TRANSITION_STORAGE_KEY, nextId)
          } catch {
            // ignore
          }
          showToast('T', SLIDE_TRANSITIONS[nextId].labelVi)
          return nextId
        })
      } else if (event.key === 'r' || event.key === 'R') {
        event.preventDefault()
        replaySlide()
      } else if (event.key === 'f' || event.key === 'F') {
        event.preventDefault()
        if (isPresenting) {
          exitPresentation()
        } else {
          startPresentation()
        }
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [
    activeTexEdit,
    cancelExport,
    clearSaveError,
    dismissPinPrompt,
    exitPresentation,
    exportError,
    exportProgress,
    go,
    goTo,
    isEditing,
    isPresenting,
    overviewOpen,
    pinRequired,
    replaySlide,
    requestToggleEdit,
    saveToCloud,
    showToast,
    startPresentation,
    unlockModalOpen,
  ])

  const frozen = new URLSearchParams(window.location.search).has('freezeAnimations')
  const still = Boolean(frozen || reduced || isEditing)
  const current = SLIDES[index] ?? SLIDES[0]
  const Step = current.Component
  const preset = SLIDE_TRANSITIONS[transition]
  const progressPct = ((index + 1) / SLIDES.length) * 100

  const deckNavValue = useMemo(
    () => ({
      currentIndex: index,
      totalSlides: SLIDES.length,
      activeSectionId: current.sectionId,
      goToIndex: goTo,
      goToSlug,
      goToSection,
    }),
    [current.sectionId, goTo, goToSection, goToSlug, index],
  )

  return (
    <div
      className={`flex h-screen w-screen flex-col overflow-hidden ${
        isPresenting ? 'bg-black' : 'bg-[#0b111b]'
      }`}
    >
      {/* Centered strict 16:9 stage viewport */}
      <div
        ref={stageViewportRef}
        className="flex min-h-0 flex-1 w-full items-center justify-center overflow-hidden"
      >
        <div
          style={{
            width: stageSize.w,
            height: stageSize.h,
            containerType: 'size',
          }}
          className={`relative shrink-0 overflow-hidden bg-[#f7f9fc] ${
            isPresenting ? '' : 'rounded-[6px] shadow-[0_20px_60px_rgba(0,0,0,0.55)] ring-1 ring-white/10'
          }`}
        >
          {/* Thin top progress bar inside 16:9 frame */}
          <div className="pointer-events-none absolute inset-x-0 top-0 z-40 h-[3px] bg-ink/8">
            <motion.div
              className="h-full bg-gradient-to-r from-[#508ead] to-[#12365a]"
              initial={false}
              animate={{ width: `${progressPct}%` }}
              transition={still ? { duration: 0 } : { duration: 0.35, ease: EASE_SETTLE }}
            />
          </div>

          <DeckNavProvider value={deckNavValue}>
            <MotionProvider still={still} replayKey={replayKey}>
              <AnimatePresence mode="wait" custom={direction} initial={false}>
                <motion.div
                  key={`${current.slug}-${replayKey}`}
                  custom={direction}
                  // Any onUpdate keeps the animation off WAAPI. framer-motion 11 cancels a
                  // finished WAAPI animation before writing its final value, which blinks
                  // the slide back to opacity 0 for a frame.
                  onUpdate={keepOffWaapi}
                  variants={still ? undefined : preset.variants}
                  initial={still ? false : 'enter'}
                  animate="center"
                  exit={still ? undefined : 'exit'}
                  style={{ position: 'absolute', inset: 0 }}
                >
                  <EditableSlideSurface
                    key={resetVersion}
                    slug={current.slug}
                    edits={edits}
                    syncVersion={syncVersion}
                    isEditing={isEditing}
                    isPresenting={isPresenting}
                    activeSurfaceRef={activeSurfaceElRef}
                    onTextEdit={(key, html) => setEditValue(current.slug, key, html)}
                    onTexClick={(target) => setActiveTexEdit(target)}
                  >
                    <Step />
                  </EditableSlideSurface>
                </motion.div>
              </AnimatePresence>
            </MotionProvider>
          </DeckNavProvider>

          {!isEditing && (
            <SlideNavControls
              canPrev={index > 0}
              canNext={index < SLIDES.length - 1}
              onPrev={() => go(-1)}
              onNext={() => go(1)}
            />
          )}
        </div>
      </div>

      {/* Inline Edit Mode toolbar above bottom bar */}
      {isEditing && !isPresenting && (
        <EditBar
          currentSlug={current.slug}
          currentSlideHasEdits={Boolean(edits[current.slug] && Object.keys(edits[current.slug]).length > 0)}
          totalEditedCount={totalEditedCount}
          isDirty={isDirty}
          isSaving={isSaving}
          cloudStatus={cloudStatus}
          saveError={saveError}
          onSaveToCloud={() => {
            void saveToCloud().then((ok) => {
              if (ok) showToast('SAVE', 'Đã lưu lên web')
            })
          }}
          onResetSlide={(slug) => {
            resetSlide(slug)
            showToast('RESET', 'Đã khôi phục slide')
          }}
          onResetAll={() => {
            resetAll()
            showToast('RESET', 'Đã khôi phục toàn bộ slide')
          }}
          onExportJson={exportJson}
          onImportJson={(file) => {
            void importJson(file).then((ok) => {
              if (ok) showToast('JSON', 'Đã nạp bản chỉnh sửa')
            })
          }}
          onLock={() => {
            lockEditSession()
            setIsEditing(false)
            showToast('LOCK', 'Đã khóa chế độ sửa')
          }}
          onDone={() => {
            setIsEditing(false)
            showToast('E', 'Đã thoát chế độ sửa')
          }}
        />
      )}

      {/* External customization bar: completely hidden during Presentation Mode */}
      {!isPresenting && (
        <StudioBottomBar
          currentIndex={index}
          totalSlides={SLIDES.length}
          currentTitle={current.title}
          transition={transition}
          isExporting={exportProgress !== null}
          isEditing={isEditing}
          hasUnsavedEdits={isDirty}
          onPrev={() => go(-1)}
          onNext={() => go(1)}
          onTransitionChange={setTransition}
          onReplay={replaySlide}
          onOpenOverview={() => setOverviewOpen(true)}
          onToggleEdit={requestToggleEdit}
          onExport={handleExport}
          onStartPresentation={startPresentation}
        />
      )}

      {/* Keypress feedback toast (setup mode only) */}
      <AnimatePresence>
        {toast && !isPresenting && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.96 }}
            transition={{ duration: 0.16, ease: EASE_SETTLE }}
            className="pointer-events-none fixed top-4 right-5 z-50 flex items-center gap-2 rounded-xl border border-white/20 bg-ink/95 px-3 py-1.5 text-white shadow-xl"
          >
            <kbd className="rounded bg-sky-100 px-1.5 py-0.5 font-mono text-[11px] font-bold text-ink">
              {toast.key}
            </kbd>
            <span className="text-[12px] font-medium">{toast.label}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Slide Overview Grid (G) */}
      <AnimatePresence>
        {overviewOpen && !isPresenting && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setOverviewOpen(false)}
            className="thin-scroll fixed inset-0 z-50 overflow-y-auto bg-[#1b3552]/95 p-6 backdrop-blur-sm sm:p-10"
          >
            <motion.div
              initial={still ? false : { opacity: 0, y: 12, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={still ? undefined : { opacity: 0, y: 8, scale: 0.985 }}
              transition={{ duration: 0.22, ease: EASE_SETTLE }}
              onClick={(e) => e.stopPropagation()}
              className="mx-auto max-w-6xl space-y-6"
            >
              <div className="flex items-center justify-between border-b border-white/15 pb-4 text-white">
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sky-100">
                    <Presentation className="h-4 w-4" />
                    <span>Tổng quan bài trình bày ({SLIDES.length} slide · 16:9)</span>
                  </div>
                  <p className="mt-1 text-sm text-white/70">
                    Chọn slide để chuyển nhanh · Phím tắt:{' '}
                    <kbd className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-xs text-white">←/→</kbd> chuyển trang ·{' '}
                    <kbd className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-xs text-white">T</kbd> đổi hiệu ứng ·{' '}
                    <kbd className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-xs text-white">R</kbd> phát lại ·{' '}
                    <kbd className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-xs text-white">F</kbd> thuyết trình
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setOverviewOpen(false)}
                  aria-label="Đóng tổng quan"
                  className="rounded-lg bg-white/10 p-2 text-white transition-colors hover:bg-white/20 cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                {SLIDES.map((s, idx) => {
                  const active = idx === index
                  return (
                    <button
                      key={s.slug}
                      type="button"
                      onClick={() => goTo(idx)}
                      className={`group rounded-xl border p-3.5 text-left transition-all cursor-pointer ${
                        active
                          ? 'border-sky-100 bg-ink shadow-[0_0_0_2px_rgba(163,193,211,0.55)]'
                          : 'border-white/12 bg-white/5 hover:border-white/35 hover:bg-white/10'
                      }`}
                    >
                      <div className="flex items-center justify-between text-[11px] font-semibold">
                        <span className="tabular text-sky-100">
                          SLIDE {String(idx + 1).padStart(2, '0')}
                        </span>
                      </div>
                      <div className="mt-1.5 text-[13px] font-semibold leading-snug text-white">
                        {s.title}
                      </div>
                      <div className="mt-1.5 truncate text-[11px] text-white/55">{s.part}</div>
                    </button>
                  )
                })}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      {/* Hidden-behind-overlay 16:9 static capture host for PDF / PPTX export */}
      {exportSlideIndex !== null && (() => {
        const exportEntry = SLIDES[exportSlideIndex]
        const ExportStep = exportEntry.Component
        const exportNavValue = {
          currentIndex: exportSlideIndex,
          totalSlides: SLIDES.length,
          activeSectionId: exportEntry.sectionId,
          goToIndex: noop,
          goToSlug: noop,
          goToSection: noop,
        }
        return (
          <div
            ref={exportCaptureRef}
            aria-hidden="true"
            style={{
              position: 'fixed',
              left: 0,
              top: 0,
              width: BASE_W,
              height: BASE_H,
              containerType: 'size',
              overflow: 'hidden',
              backgroundColor: '#f7f9fc',
              zIndex: 40,
              pointerEvents: 'none',
            }}
          >
            <DeckNavProvider value={exportNavValue}>
              <MotionProvider still={true} replayKey={0}>
                <div key={`${exportEntry.slug}-${resetVersion}`} className="h-full w-full">
                  <ExportStep />
                </div>
              </MotionProvider>
            </DeckNavProvider>
          </div>
        )
      })()}

      {/* Opaque Export Progress / Error Overlay */}
      {(exportProgress !== null || exportError !== null) && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0b111b] p-6 text-white"
          role="dialog"
          aria-modal="true"
          aria-label="Trạng thái xuất slide"
        >
          <div className="w-full max-w-md rounded-2xl border border-white/15 bg-[#122033] p-6 shadow-2xl">
            {exportProgress ? (
              <>
                <div className="flex items-center gap-2.5 text-sm font-semibold text-sky-200">
                  <FileDown className="h-4 w-4 shrink-0" />
                  <span>
                    {exportProgress.format === 'pdf'
                      ? 'Đang xuất file PDF (16:9)...'
                      : 'Đang xuất file PowerPoint (.pptx, 16:9)...'}
                  </span>
                </div>
                <div className="mt-4 flex items-baseline justify-between text-xs text-white/75 tabular">
                  <span>
                    {exportProgress.stage === 'packaging'
                      ? 'Đang đóng gói tệp tải xuống'
                      : `Đang kết xuất slide ${String(exportProgress.current).padStart(2, '0')} / ${String(exportProgress.total).padStart(2, '0')}`}
                  </span>
                  <span className="font-semibold text-white">
                    {Math.round((exportProgress.current / Math.max(1, exportProgress.total)) * 100)}%
                  </span>
                </div>
                <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#5287ab] to-[#a3c1d3] transition-all duration-150"
                    style={{
                      width: `${Math.round((exportProgress.current / Math.max(1, exportProgress.total)) * 100)}%`,
                    }}
                  />
                </div>
                <p className="mt-3 truncate text-xs text-white/65">{exportProgress.slideTitle}</p>
                <div className="mt-5 flex justify-end">
                  <button
                    type="button"
                    onClick={cancelExport}
                    className="rounded-lg border border-white/15 bg-white/8 px-3.5 py-1.5 text-xs font-medium text-white/90 transition-colors hover:bg-white/16 cursor-pointer"
                  >
                    Hủy
                  </button>
                </div>
              </>
            ) : (
              <>
                <div className="text-sm font-semibold text-rose-300">Xuất tệp không thành công</div>
                <p className="mt-2 text-xs leading-relaxed text-white/75">{exportError}</p>
                <div className="mt-5 flex justify-end">
                  <button
                    type="button"
                    onClick={() => setExportError(null)}
                    className="rounded-lg bg-white/12 px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-white/20 cursor-pointer"
                  >
                    Đóng
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
      <FormulaEditModal
        target={activeTexEdit}
        onApply={(key, latex) => {
          setEditValue(current.slug, key, latex)
          const nextMap = {
            ...edits,
            [current.slug]: {
              ...(edits[current.slug] ?? {}),
              [key]: latex,
            },
          }
          applySlideEdits(activeSurfaceElRef.current, current.slug, nextMap)
          showToast('TeX', 'Đã cập nhật công thức')
        }}
        onClose={() => setActiveTexEdit(null)}
      />

      <PinPromptModal
        open={unlockModalOpen}
        mode="unlock"
        isSaving={isVerifyingPin}
        error={saveError}
        onSubmit={(pin) => {
          void verifyAndUnlock(pin).then((ok) => {
            if (ok) {
              setUnlockModalOpen(false)
              setIsEditing(true)
              showToast('E', 'Đã mở khóa chế độ sửa')
            }
          })
        }}
        onClose={() => {
          setUnlockModalOpen(false)
          clearSaveError()
        }}
      />

      <PinPromptModal
        open={pinRequired}
        mode="save"
        isSaving={isSaving}
        error={saveError}
        onSubmit={(pin) => {
          void saveToCloud(pin).then((ok) => {
            if (ok) showToast('SAVE', 'Đã lưu lên web')
          })
        }}
        onClose={dismissPinPrompt}
      />
    </div>
  )
}

function EditableSlideSurface({
  slug,
  edits,
  syncVersion,
  isEditing,
  isPresenting,
  activeSurfaceRef,
  onTextEdit,
  onTexClick,
  children,
}: {
  key?: string | number
  slug: string
  edits: SlideEditsMap
  syncVersion: number
  isEditing: boolean
  isPresenting: boolean
  activeSurfaceRef: React.MutableRefObject<HTMLDivElement | null>
  onTextEdit: (key: string, html: string) => void
  onTexClick: (target: TexEditTarget) => void
  children: React.ReactNode
}) {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const editsRef = useRef(edits)
  editsRef.current = edits
  const onTextEditRef = useRef(onTextEdit)
  onTextEditRef.current = onTextEdit
  const onTexClickRef = useRef(onTexClick)
  onTexClickRef.current = onTexClick

  useLayoutEffect(() => {
    const el = containerRef.current
    activeSurfaceRef.current = el
    applySlideEdits(el, slug, editsRef.current)
    return () => {
      if (activeSurfaceRef.current === el) {
        activeSurfaceRef.current = null
      }
    }
  }, [activeSurfaceRef, isEditing, isPresenting, slug, syncVersion])

  useEffect(() => {
    const el = containerRef.current
    if (!isEditing || isPresenting || !el) return
    return enableSlideEditing(el, slug, {
      onTextEdit: (key, html) => onTextEditRef.current(key, html),
      onTexClick: (target) => onTexClickRef.current(target),
    })
  }, [isEditing, isPresenting, slug, syncVersion])

  return (
    <div ref={containerRef} className="h-full w-full">
      {children}
    </div>
  )
}

function noop() {}

function initialIndex(): number {
  const param = new URLSearchParams(window.location.search).get('slide')
  if (!param) return 0
  const numeric = Number(param)
  if (Number.isInteger(numeric) && numeric >= 1 && numeric <= SLIDES.length) {
    return numeric - 1
  }
  const bySlug = SLIDES.findIndex((s) => s.slug === param.toLowerCase())
  return bySlug === -1 ? 0 : bySlug
}

function isTyping(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false
  const tag = target.tagName
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target.isContentEditable
}
