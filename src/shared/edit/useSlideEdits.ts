import { useCallback, useEffect, useMemo, useRef, useState } from 'react'

import type { SlideEditsMap, SlideEditsPayload } from './slideEditor'

const LOCAL_CACHE_KEY = 'inox-an-phat-slide-edits-cache-v1'
const LOCAL_DIRTY_KEY = 'inox-an-phat-slide-edits-dirty-v1'
const SESSION_PIN_KEY = 'inox-an-phat-slide-edit-pin-v1'

function loadSessionPin(): string {
  try {
    return window.sessionStorage.getItem(SESSION_PIN_KEY) ?? ''
  } catch {
    return ''
  }
}

function saveSessionPin(pin: string): void {
  try {
    if (pin) window.sessionStorage.setItem(SESSION_PIN_KEY, pin)
    else window.sessionStorage.removeItem(SESSION_PIN_KEY)
  } catch {
    // ignore storage errors
  }
}

type CacheEnvelope = {
  edits: SlideEditsMap
  updatedAt: string | null
  dirty: boolean
}

function stableStringify(obj: SlideEditsMap): string {
  const sorted: SlideEditsMap = {}
  for (const slug of Object.keys(obj).sort()) {
    const inner = obj[slug]
    if (!inner) continue
    const keys = Object.keys(inner).sort()
    if (keys.length === 0) continue
    sorted[slug] = {}
    for (const k of keys) {
      sorted[slug][k] = inner[k]
    }
  }
  return JSON.stringify(sorted)
}

function loadLocalCache(): CacheEnvelope {
  try {
    const raw = window.localStorage.getItem(LOCAL_CACHE_KEY)
    const dirty = window.localStorage.getItem(LOCAL_DIRTY_KEY) === '1'
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<SlideEditsPayload>
      if (parsed && parsed.edits && typeof parsed.edits === 'object') {
        return {
          edits: parsed.edits,
          updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : null,
          dirty,
        }
      }
    }
  } catch {
    // ignore storage errors
  }
  return { edits: {}, updatedAt: null, dirty: false }
}

function persistLocalCache(edits: SlideEditsMap, updatedAt: string | null, dirty: boolean): void {
  try {
    window.localStorage.setItem(LOCAL_CACHE_KEY, JSON.stringify({ version: 1, updatedAt, edits }))
    window.localStorage.setItem(LOCAL_DIRTY_KEY, dirty ? '1' : '0')
  } catch {
    // ignore storage quota errors
  }
}

export type CloudStatus = 'loading' | 'synced' | 'offline' | 'error'

export function useSlideEdits() {
  const initial = useMemo(() => loadLocalCache(), [])
  const [edits, setEdits] = useState<SlideEditsMap>(initial.edits)
  const [lastSavedAt, setLastSavedAt] = useState<string | null>(initial.updatedAt)
  const [isDirty, setIsDirty] = useState<boolean>(initial.dirty)
  const [isSaving, setIsSaving] = useState(false)
  const [cloudStatus, setCloudStatus] = useState<CloudStatus>('loading')
  const [syncVersion, setSyncVersion] = useState(0)
  const [resetVersion, setResetVersion] = useState(0)
  const initialPin = useMemo(() => loadSessionPin(), [])
  const [isUnlocked, setIsUnlocked] = useState<boolean>(Boolean(initialPin))
  const [isVerifyingPin, setIsVerifyingPin] = useState(false)
  const [pinRequired, setPinRequired] = useState(false)
  const [saveError, setSaveError] = useState<string | null>(null)

  const editsRef = useRef<SlideEditsMap>(edits)
  editsRef.current = edits
  const cloudJsonRef = useRef<string>(stableStringify(initial.dirty ? {} : initial.edits))
  const pinRef = useRef<string>(initialPin)

  useEffect(() => {
    let active = true
    ;(async () => {
      try {
        const res = await fetch('/api/edits', { cache: 'no-store' })
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        const payload = (await res.json()) as Partial<SlideEditsPayload>
        if (!active) return
        const serverEdits = payload.edits && typeof payload.edits === 'object' ? payload.edits : {}
        const serverJson = stableStringify(serverEdits)
        cloudJsonRef.current = serverJson
        const serverUpdatedAt = typeof payload.updatedAt === 'string' ? payload.updatedAt : null

        const hasLocalUnsaved = window.localStorage.getItem(LOCAL_DIRTY_KEY) === '1'
        if (hasLocalUnsaved) {
          const currentJson = stableStringify(editsRef.current)
          const stillDirty = currentJson !== serverJson
          setIsDirty(stillDirty)
          setLastSavedAt(serverUpdatedAt)
          setCloudStatus('synced')
          if (!stillDirty) {
            persistLocalCache(serverEdits, serverUpdatedAt, false)
          }
          return
        }

        const currentJson = stableStringify(editsRef.current)
        setEdits(serverEdits)
        setLastSavedAt(serverUpdatedAt)
        setIsDirty(false)
        setCloudStatus('synced')
        persistLocalCache(serverEdits, serverUpdatedAt, false)
        if (currentJson !== serverJson) {
          setSyncVersion((v) => v + 1)
        }
      } catch {
        if (!active) return
        setCloudStatus('offline')
      }
    })()

    return () => {
      active = false
    }
  }, [])

  useEffect(() => {
    if (!isDirty) return
    const onBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault()
      e.returnValue = ''
    }
    window.addEventListener('beforeunload', onBeforeUnload)
    return () => window.removeEventListener('beforeunload', onBeforeUnload)
  }, [isDirty])

  const updateEdits = useCallback((nextEdits: SlideEditsMap) => {
    editsRef.current = nextEdits
    const dirty = stableStringify(nextEdits) !== cloudJsonRef.current
    setEdits(nextEdits)
    setIsDirty(dirty)
    setSaveError(null)
    persistLocalCache(nextEdits, lastSavedAt, dirty)
  }, [lastSavedAt])

  const setEditValue = useCallback(
    (slug: string, key: string, value: string) => {
      const prevSlide = editsRef.current[slug] ?? {}
      const nextEdits: SlideEditsMap = {
        ...editsRef.current,
        [slug]: {
          ...prevSlide,
          [key]: value,
        },
      }
      updateEdits(nextEdits)
    },
    [updateEdits],
  )

  const resetSlide = useCallback(
    (slug: string) => {
      if (!editsRef.current[slug]) return
      const nextEdits = { ...editsRef.current }
      delete nextEdits[slug]
      updateEdits(nextEdits)
      setResetVersion((v) => v + 1)
    },
    [updateEdits],
  )

  const resetAll = useCallback(() => {
    updateEdits({})
    setResetVersion((v) => v + 1)
  }, [updateEdits])

  const verifyAndUnlock = useCallback(async (pin: string): Promise<boolean> => {
    const cleanPin = pin.trim()
    setIsVerifyingPin(true)
    setSaveError(null)
    try {
      const headers: Record<string, string> = { 'Content-Type': 'application/json' }
      if (cleanPin) headers['x-edit-pin'] = cleanPin
      const res = await fetch('/api/edits', {
        method: 'POST',
        headers,
        body: JSON.stringify({ action: 'verify' }),
      })
      if (res.status === 401) {
        saveSessionPin('')
        pinRef.current = ''
        setIsUnlocked(false)
        setSaveError('Mật khẩu chưa đúng, vui lòng thử lại.')
        return false
      }
      if (!res.ok) {
        const data = (await res.json().catch(() => ({}))) as { error?: string }
        throw new Error(data.error || `HTTP ${res.status}`)
      }
      saveSessionPin(cleanPin)
      pinRef.current = cleanPin
      setIsUnlocked(true)
      setSaveError(null)
      return true
    } catch (err) {
      setSaveError(err instanceof Error ? err.message : 'Không thể xác thực mật khẩu.')
      return false
    } finally {
      setIsVerifyingPin(false)
    }
  }, [])

  const lockEditSession = useCallback(() => {
    saveSessionPin('')
    pinRef.current = ''
    setIsUnlocked(false)
    setPinRequired(false)
    setSaveError(null)
  }, [])

  const saveToCloud = useCallback(
    async (explicitPin?: string): Promise<boolean> => {
      if (isSaving) return false
      setIsSaving(true)
      setSaveError(null)
      const pinToUse = explicitPin !== undefined ? explicitPin.trim() : pinRef.current
      if (explicitPin !== undefined) {
        pinRef.current = pinToUse
      }

      try {
        const headers: Record<string, string> = { 'Content-Type': 'application/json' }
        if (pinToUse) headers['x-edit-pin'] = pinToUse

        const res = await fetch('/api/edits', {
          method: 'POST',
          headers,
          body: JSON.stringify({ edits: editsRef.current }),
        })

        if (res.status === 401) {
          saveSessionPin('')
          pinRef.current = ''
          setIsUnlocked(false)
          setPinRequired(true)
          setSaveError(explicitPin ? 'Mật khẩu chưa đúng, vui lòng thử lại.' : null)
          return false
        }

        if (!res.ok) {
          const data = (await res.json().catch(() => ({}))) as { error?: string }
          throw new Error(data.error || `HTTP ${res.status}`)
        }

        if (pinToUse) {
          saveSessionPin(pinToUse)
          setIsUnlocked(true)
        }

        const data = (await res.json()) as Partial<SlideEditsPayload>
        const savedEdits = data.edits && typeof data.edits === 'object' ? data.edits : editsRef.current
        const savedAt = typeof data.updatedAt === 'string' ? data.updatedAt : new Date().toISOString()
        cloudJsonRef.current = stableStringify(savedEdits)
        editsRef.current = savedEdits
        setEdits(savedEdits)
        setLastSavedAt(savedAt)
        setIsDirty(false)
        setPinRequired(false)
        setCloudStatus('synced')
        persistLocalCache(savedEdits, savedAt, false)
        return true
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Không thể lưu lên máy chủ.'
        setCloudStatus('error')
        setSaveError(msg)
        return false
      } finally {
        setIsSaving(false)
      }
    },
    [isSaving],
  )

  const exportJson = useCallback(() => {
    const payload: SlideEditsPayload = {
      version: 1,
      updatedAt: lastSavedAt ?? new Date().toISOString(),
      edits: editsRef.current,
    }
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `slide-edits-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    URL.revokeObjectURL(url)
  }, [lastSavedAt])

  const importJson = useCallback(
    async (file: File): Promise<boolean> => {
      try {
        const text = await file.text()
        const parsed = JSON.parse(text) as Partial<SlideEditsPayload>
        if (!parsed || typeof parsed !== 'object' || !parsed.edits || typeof parsed.edits !== 'object') {
          throw new Error('File JSON không đúng định dạng bản chỉnh sửa.')
        }
        updateEdits(parsed.edits)
        setResetVersion((v) => v + 1)
        return true
      } catch (err) {
        setSaveError(err instanceof Error ? err.message : 'Không đọc được file JSON.')
        return false
      }
    },
    [updateEdits],
  )

  const totalEditedCount = useMemo(
    () => Object.values(edits).reduce<number>((sum, fields) => sum + Object.keys(fields).length, 0),
    [edits],
  )

  return {
    edits,
    isDirty,
    isSaving,
    cloudStatus,
    lastSavedAt,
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
    clearSaveError: () => setSaveError(null),
    dismissPinPrompt: () => {
      setPinRequired(false)
      setSaveError(null)
    },
  }
}
