import React, { useEffect, useMemo, useRef, useState } from 'react'
import katex from 'katex'
import { Check, Cloud, CloudUpload, Download, Lock, Pencil, RotateCcw, Upload, X } from 'lucide-react'

import type { TexEditTarget } from './slideEditor'
import type { CloudStatus } from './useSlideEdits'

type EditBarProps = {
  currentSlug: string
  currentSlideHasEdits: boolean
  totalEditedCount: number
  isDirty: boolean
  isSaving: boolean
  cloudStatus: CloudStatus
  saveError: string | null
  onSaveToCloud: () => void
  onResetSlide: (slug: string) => void
  onResetAll: () => void
  onExportJson: () => void
  onImportJson: (file: File) => void
  onLock: () => void
  onDone: () => void
}

export function EditBar({
  currentSlug,
  currentSlideHasEdits,
  totalEditedCount,
  isDirty,
  isSaving,
  cloudStatus,
  saveError,
  onSaveToCloud,
  onResetSlide,
  onResetAll,
  onExportJson,
  onImportJson,
  onLock,
  onDone,
}: EditBarProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null)
  const [confirmResetAll, setConfirmResetAll] = useState(false)

  useEffect(() => {
    setConfirmResetAll(false)
  }, [currentSlug])

  useEffect(() => {
    if (!confirmResetAll) return
    const timer = window.setTimeout(() => setConfirmResetAll(false), 4000)
    return () => window.clearTimeout(timer)
  }, [confirmResetAll])

  return (
    <div
      className="shrink-0 border-t border-amber-400/25 bg-[#122033] px-4 py-1.5 flex flex-wrap items-center justify-between gap-2 text-white select-none"
      role="region"
      aria-label="Thanh công cụ chỉnh sửa nội dung"
    >
      <div className="flex min-w-0 items-center gap-2.5 text-xs">
        <span className="inline-flex items-center gap-1.5 rounded-md bg-amber-400/15 px-2 py-0.5 font-semibold text-amber-200 ring-1 ring-amber-300/30">
          <Pencil size={12} />
          <span>Chế độ sửa</span>
        </span>
        <span className="hidden md:inline text-white/75">
          Click trực tiếp vào chữ, số hoặc công thức toán để sửa
        </span>
        <span className="tabular rounded bg-white/8 px-2 py-0.5 text-[11px] text-sky-200">
          Đã sửa: {totalEditedCount} mục
        </span>
        {isDirty ? (
          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-amber-300">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-400 animate-pulse" />
            Chưa lưu lên web
          </span>
        ) : cloudStatus === 'synced' ? (
          <span className="hidden sm:inline-flex items-center gap-1 text-[11px] text-emerald-300">
            <Cloud size={12} />
            Đã đồng bộ web
          </span>
        ) : null}
        {saveError && <span className="text-[11px] text-rose-300">{saveError}</span>}
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        <button
          type="button"
          onClick={onSaveToCloud}
          disabled={isSaving}
          title="Lưu tất cả chỉnh sửa lên web để mọi thiết bị đều thấy (Ctrl+S)"
          className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-semibold transition-colors cursor-pointer disabled:opacity-50 ${
            isDirty
              ? 'bg-emerald-500 text-slate-950 hover:bg-emerald-400 shadow-[0_0_12px_rgba(16,185,129,0.35)]'
              : 'bg-sky-500/20 text-sky-100 hover:bg-sky-500/30 ring-1 ring-sky-300/30'
          }`}
        >
          <CloudUpload size={13.5} />
          <span>{isSaving ? 'Đang lưu...' : 'Lưu lên web'}</span>
        </button>

        <button
          type="button"
          disabled={!currentSlideHasEdits}
          onClick={() => onResetSlide(currentSlug)}
          title="Khôi phục nguyên bản chỉ riêng slide hiện tại"
          className="inline-flex items-center gap-1 rounded-md bg-white/8 px-2 py-1 text-xs font-medium text-white/85 hover:bg-white/16 disabled:opacity-35 cursor-pointer"
        >
          <RotateCcw size={12.5} />
          <span>Khôi phục slide</span>
        </button>

        {confirmResetAll ? (
          <button
            type="button"
            onClick={() => {
              onResetAll()
              setConfirmResetAll(false)
            }}
            className="inline-flex items-center gap-1 rounded-md bg-rose-500 px-2 py-1 text-xs font-semibold text-white hover:bg-rose-400 cursor-pointer"
          >
            <span>Xác nhận khôi phục hết?</span>
          </button>
        ) : (
          <button
            type="button"
            disabled={totalEditedCount === 0}
            onClick={() => setConfirmResetAll(true)}
            title="Khôi phục nguyên bản toàn bộ 26 slide"
            className="inline-flex items-center gap-1 rounded-md bg-white/8 px-2 py-1 text-xs font-medium text-white/85 hover:bg-white/16 disabled:opacity-35 cursor-pointer"
          >
            <span>Khôi phục hết</span>
          </button>
        )}

        <button
          type="button"
          onClick={onExportJson}
          title="Tải file JSON sao lưu bản chỉnh sửa"
          className="hidden sm:inline-flex items-center gap-1 rounded-md bg-white/8 px-2 py-1 text-xs font-medium text-white/85 hover:bg-white/16 cursor-pointer"
        >
          <Download size={12.5} />
          <span>JSON</span>
        </button>

        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          title="Nạp bản chỉnh sửa từ file JSON"
          className="hidden sm:inline-flex items-center gap-1 rounded-md bg-white/8 px-2 py-1 text-xs font-medium text-white/85 hover:bg-white/16 cursor-pointer"
        >
          <Upload size={12.5} />
          <span>Nhập</span>
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept="application/json,.json"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0]
            if (file) onImportJson(file)
            e.target.value = ''
          }}
        />

        <button
          type="button"
          onClick={onLock}
          title="Khóa phiên chỉnh sửa (yêu cầu nhập lại mật khẩu lần sau)"
          className="inline-flex items-center gap-1 rounded-md bg-white/8 px-2 py-1 text-xs font-medium text-amber-200 hover:bg-white/16 cursor-pointer"
        >
          <Lock size={12.5} />
          <span className="hidden md:inline">Khóa</span>
        </button>

        <button
          type="button"
          onClick={onDone}
          title="Thoát chế độ sửa (Esc)"
          className="inline-flex items-center gap-1 rounded-md bg-white/15 px-2.5 py-1 text-xs font-semibold text-white hover:bg-white/25 cursor-pointer"
        >
          <Check size={13} />
          <span>Xong</span>
        </button>
      </div>
    </div>
  )
}

export function FormulaEditModal({
  target,
  onApply,
  onClose,
}: {
  target: TexEditTarget | null
  onApply: (key: string, latex: string) => void
  onClose: () => void
}) {
  const [latex, setLatex] = useState('')

  useEffect(() => {
    setLatex(target?.raw ?? '')
  }, [target])

  const previewHtml = useMemo(() => {
    if (!target) return ''
    return katex.renderToString(latex, {
      displayMode: target.block,
      throwOnError: false,
      strict: false,
    })
  }, [latex, target])

  if (!target) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Chỉnh sửa công thức toán"
    >
      <div
        className="w-full max-w-xl rounded-2xl border border-white/15 bg-[#122033] p-5 text-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-sky-200">Sửa công thức toán (LaTeX / KaTeX)</h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng"
            className="rounded-md p-1 text-white/70 hover:bg-white/10 hover:text-white cursor-pointer"
          >
            <X size={16} />
          </button>
        </div>

        <label className="mt-3 block text-xs text-white/70">Mã LaTeX:</label>
        <textarea
          value={latex}
          onChange={(e) => setLatex(e.target.value)}
          rows={3}
          autoFocus
          className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#0b1523] p-2.5 font-mono text-xs text-white focus:border-sky-400 focus:outline-none"
        />

        <div className="mt-3 text-xs text-white/70">Xem trước:</div>
        <div
          className="mt-1.5 min-h-14 overflow-x-auto rounded-lg border border-[#d5e2ee] bg-[#f7f9fc] p-3 text-center text-[#12365a]"
          dangerouslySetInnerHTML={{ __html: previewHtml }}
        />

        <div className="mt-4 flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-white/10 px-3.5 py-1.5 text-xs font-medium text-white hover:bg-white/20 cursor-pointer"
          >
            Hủy
          </button>
          <button
            type="button"
            onClick={() => {
              onApply(target.key, latex)
              onClose()
            }}
            className="rounded-lg bg-sky-500 px-3.5 py-1.5 text-xs font-semibold text-slate-950 hover:bg-sky-400 cursor-pointer"
          >
            Áp dụng công thức
          </button>
        </div>
      </div>
    </div>
  )
}

export function PinPromptModal({
  open,
  mode = 'unlock',
  isSaving,
  error,
  onSubmit,
  onClose,
}: {
  open: boolean
  mode?: 'unlock' | 'save'
  isSaving: boolean
  error: string | null
  onSubmit: (pin: string) => void
  onClose: () => void
}) {
  const [pin, setPin] = useState('')
  const isUnlock = mode === 'unlock'

  useEffect(() => {
    if (open) setPin('')
  }, [open])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={isUnlock ? 'Nhập mật khẩu để vào chế độ sửa' : 'Nhập mật khẩu để lưu lên web'}
    >
      <form
        className="w-full max-w-sm rounded-2xl border border-white/15 bg-[#122033] p-5 text-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
        onSubmit={(e) => {
          e.preventDefault()
          onSubmit(pin)
        }}
      >
        <div className="flex items-center gap-2 text-sm font-semibold text-amber-200">
          <Lock size={15} />
          <span>{isUnlock ? 'Nhập mật khẩu để vào chế độ sửa' : 'Nhập mật khẩu để lưu lên web'}</span>
        </div>
        <p className="mt-1.5 text-xs text-white/70">
          {isUnlock
            ? 'Chỉ cần mở khóa 1 lần trong phiên làm việc này để chỉnh sửa và lưu slide.'
            : 'Phiên xác thực đã hết hạn hoặc bị khóa, vui lòng nhập lại mật khẩu.'}
        </p>
        <input
          type="password"
          value={pin}
          onChange={(e) => setPin(e.target.value)}
          placeholder="Nhập mật khẩu..."
          autoFocus
          className="mt-3 w-full rounded-lg border border-white/15 bg-[#0b1523] px-3 py-2 text-sm text-white focus:border-amber-400 focus:outline-none"
        />
        {error && <p className="mt-2 text-xs text-rose-300">{error}</p>}
        <div className="mt-4 flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-white/10 px-3.5 py-1.5 text-xs font-medium text-white hover:bg-white/20 cursor-pointer"
          >
            Hủy
          </button>
          <button
            type="submit"
            disabled={isSaving || !pin.trim()}
            className="rounded-lg bg-amber-400 px-3.5 py-1.5 text-xs font-semibold text-slate-950 hover:bg-amber-300 disabled:opacity-45 cursor-pointer"
          >
            {isSaving ? 'Đang kiểm tra...' : isUnlock ? 'Mở khóa' : 'Lưu lên web'}
          </button>
        </div>
      </form>
    </div>
  )
}
