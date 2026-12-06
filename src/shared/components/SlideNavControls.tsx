import React from 'react'
import { ChevronLeft, ChevronRight, FileDown, Grid2X2, Pencil, Play, RotateCcw, Sparkles } from 'lucide-react'
import type { ExportFormat } from '../export/exportDeck'
import { SLIDE_TRANSITIONS, type TransitionPresetId } from '../motion/transitions'

type SlideNavControlsProps = {
  canPrev: boolean
  canNext: boolean
  onPrev: () => void
  onNext: () => void
}

const STRIP_BASE_CLASS =
  'group absolute inset-y-0 z-30 flex w-[clamp(56px,7cqw,110px)] cursor-pointer items-center opacity-0 transition-opacity duration-200 ease-out hover:opacity-100 focus-visible:opacity-100 motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-white/80'

const BADGE_BASE_CLASS =
  'flex h-11 w-11 items-center justify-center rounded-full bg-black/35 text-white shadow-md backdrop-blur-sm transition-transform duration-200 ease-out motion-reduce:transition-none group-hover:translate-x-0 group-hover:scale-105 group-active:scale-95 group-focus-visible:translate-x-0'

/**
 * Full-height edge hover strips inside the 16:9 slide stage for navigating
 * to the previous or next slide without overlaying any persistent UI.
 */
export function SlideNavControls({ canPrev, canNext, onPrev, onNext }: SlideNavControlsProps) {
  return (
    <>
      {canPrev && (
        <button
          type="button"
          aria-label="Slide trước"
          title="Slide trước (←)"
          className={`${STRIP_BASE_CLASS} left-0 justify-start bg-gradient-to-r from-black/30 via-black/15 to-transparent pl-3 active:from-black/45 sm:pl-5`}
          onClick={(e) => {
            if (e.detail > 0) e.currentTarget.blur()
            onPrev()
          }}
        >
          <span className={`${BADGE_BASE_CLASS} -translate-x-2`}>
            <ChevronLeft size={24} strokeWidth={2.25} aria-hidden="true" />
          </span>
        </button>
      )}

      {canNext && (
        <button
          type="button"
          aria-label="Slide tiếp theo"
          title="Slide tiếp theo (→)"
          className={`${STRIP_BASE_CLASS} right-0 justify-end bg-gradient-to-l from-black/30 via-black/15 to-transparent pr-3 active:from-black/45 sm:pr-5`}
          onClick={(e) => {
            if (e.detail > 0) e.currentTarget.blur()
            onNext()
          }}
        >
          <span className={`${BADGE_BASE_CLASS} translate-x-2`}>
            <ChevronRight size={24} strokeWidth={2.25} aria-hidden="true" />
          </span>
        </button>
      )}
    </>
  )
}

type StudioBottomBarProps = {
  currentIndex: number
  totalSlides: number
  currentTitle: string
  transition: TransitionPresetId
  isExporting: boolean
  isEditing: boolean
  hasUnsavedEdits: boolean
  onPrev: () => void
  onNext: () => void
  onTransitionChange: (id: TransitionPresetId) => void
  onReplay: () => void
  onOpenOverview: () => void
  onToggleEdit: () => void
  onExport: (format: ExportFormat) => void
  onStartPresentation: () => void
}

/**
 * External setup bar rendered BELOW the 16:9 slide stage (hidden completely
 * during Presentation Mode so zero customization UI covers the slides).
 */
export function StudioBottomBar({
  currentIndex,
  totalSlides,
  currentTitle,
  transition,
  isExporting,
  isEditing,
  hasUnsavedEdits,
  onPrev,
  onNext,
  onTransitionChange,
  onReplay,
  onOpenOverview,
  onToggleEdit,
  onExport,
  onStartPresentation,
}: StudioBottomBarProps) {
  return (
    <footer
      className="h-12 shrink-0 border-t border-white/10 bg-[#0e1726] px-4 flex items-center justify-between gap-3 text-white select-none"
      aria-label="Thanh thiết lập trình chiếu"
    >
      {/* Left: Slide navigation & current slide title */}
      <div className="flex min-w-0 items-center gap-2">
        <button
          type="button"
          onClick={onPrev}
          disabled={currentIndex <= 0}
          title="Slide trước (←)"
          aria-label="Slide trước"
          className="rounded-md bg-white/8 p-1.5 text-white/90 transition-colors hover:bg-white/16 disabled:opacity-30 cursor-pointer"
        >
          <ChevronLeft size={16} />
        </button>
        <button
          type="button"
          onClick={onOpenOverview}
          title="Mở tổng quan các slide (G)"
          className="min-w-[54px] rounded-md px-2 py-1 text-center font-mono text-xs font-semibold tabular text-white/90 hover:bg-white/10 cursor-pointer"
        >
          {String(currentIndex + 1).padStart(2, '0')}
          <span className="text-white/45">/{String(totalSlides).padStart(2, '0')}</span>
        </button>
        <button
          type="button"
          onClick={onNext}
          disabled={currentIndex >= totalSlides - 1}
          title="Slide tiếp theo (→)"
          aria-label="Slide tiếp theo"
          className="rounded-md bg-white/8 p-1.5 text-white/90 transition-colors hover:bg-white/16 disabled:opacity-30 cursor-pointer"
        >
          <ChevronRight size={16} />
        </button>

        <span className="hidden h-4 w-px bg-white/12 md:inline-block mx-1" aria-hidden="true" />
        <span className="hidden truncate text-xs font-medium text-white/65 md:inline">{currentTitle}</span>
      </div>

      {/* Right: Transition selector, replay, overview, and Presentation Mode button */}
      <div className="flex shrink-0 items-center gap-2">
        <label
          className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-white/12 bg-white/8 px-2.5 py-1 text-xs text-white/90 hover:bg-white/14 transition-colors cursor-pointer"
          title="Đổi hiệu ứng chuyển trang (T)"
        >
          <Sparkles size={13} className="text-sky-200 shrink-0" aria-hidden="true" />
          <select
            value={transition}
            onChange={(e) => onTransitionChange(e.target.value as TransitionPresetId)}
            aria-label="Chọn hiệu ứng chuyển trang"
            className="bg-transparent text-xs font-medium text-white focus:outline-none cursor-pointer"
          >
            {Object.values(SLIDE_TRANSITIONS).map((preset) => (
              <option key={preset.id} value={preset.id} className="bg-[#1b3552] text-white">
                {preset.labelVi}
              </option>
            ))}
          </select>
        </label>

        <button
          type="button"
          onClick={onReplay}
          title="Phát lại hiệu ứng slide (R)"
          aria-label="Phát lại hiệu ứng slide"
          className="inline-flex items-center gap-1.5 rounded-lg bg-white/8 px-2.5 py-1.5 text-xs font-medium text-white/85 transition-colors hover:bg-white/16 hover:text-white cursor-pointer"
        >
          <RotateCcw size={13.5} />
          <span className="hidden lg:inline">Phát lại</span>
        </button>

        <button
          type="button"
          onClick={onOpenOverview}
          title="Tổng quan tất cả slide (G)"
          aria-label="Tổng quan tất cả slide"
          className="inline-flex items-center gap-1.5 rounded-lg bg-white/8 px-2.5 py-1.5 text-xs font-medium text-white/85 transition-colors hover:bg-white/16 hover:text-white cursor-pointer"
        >
          <Grid2X2 size={13.5} />
          <span className="hidden lg:inline">Tổng quan</span>
        </button>

        <button
          type="button"
          onClick={onToggleEdit}
          aria-pressed={isEditing}
          title="Sửa nội dung trực tiếp trên slide (E)"
          aria-label="Sửa nội dung slide"
          className={`relative inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
            isEditing
              ? 'bg-amber-400 text-slate-950 font-semibold shadow-[0_0_10px_rgba(251,191,36,0.4)] hover:bg-amber-300'
              : 'bg-white/8 text-white/85 hover:bg-white/16 hover:text-white'
          }`}
        >
          <Pencil size={13.5} />
          <span>{isEditing ? 'Đang sửa' : 'Sửa'}</span>
          {hasUnsavedEdits && !isEditing && (
            <span className="h-1.5 w-1.5 rounded-full bg-amber-400" aria-hidden="true" />
          )}
        </button>

        <div
          className="inline-flex items-center overflow-hidden rounded-lg border border-white/12 bg-white/8"
          role="group"
          aria-label="Xuất slide"
        >
          <button
            type="button"
            disabled={isExporting}
            onClick={() => onExport('pdf')}
            title={`Xuất toàn bộ ${totalSlides} slide ra file PDF (16:9)`}
            aria-label="Xuất PDF"
            className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-white/90 transition-colors hover:bg-white/16 hover:text-white disabled:opacity-40 cursor-pointer"
          >
            <FileDown size={13.5} aria-hidden="true" />
            <span>PDF</span>
          </button>
          <span className="h-4 w-px bg-white/15" aria-hidden="true" />
          <button
            type="button"
            disabled={isExporting}
            onClick={() => onExport('pptx')}
            title={`Xuất toàn bộ ${totalSlides} slide ra file PowerPoint (.pptx, 16:9)`}
            aria-label="Xuất PPTX"
            className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-white/90 transition-colors hover:bg-white/16 hover:text-white disabled:opacity-40 cursor-pointer"
          >
            <FileDown size={13.5} aria-hidden="true" />
            <span>PPTX</span>
          </button>
        </div>

        <button
          type="button"
          onClick={onStartPresentation}
          title="Bắt đầu thuyết trình toàn màn hình (F)"
          className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#2b5179] to-[#3c73a8] px-3.5 py-1.5 text-xs font-semibold text-white shadow-[0_2px_10px_rgba(60,115,168,0.45)] transition-all hover:from-[#346191] hover:to-[#4784be] cursor-pointer"
        >
          <Play size={13} fill="currentColor" aria-hidden="true" />
          <span>Thuyết trình</span>
        </button>
      </div>
    </footer>
  )
}
