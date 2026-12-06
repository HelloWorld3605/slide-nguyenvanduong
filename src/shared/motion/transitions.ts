import type { Variants } from 'framer-motion'

export const EASE_SETTLE: [number, number, number, number] = [0.22, 1, 0.36, 1]

export type TransitionPresetId =
  | 'editorial-glide'
  | 'scale-depth'
  | 'curtain-wipe'
  | 'vertical-deck'
  | 'instant-cut'

export interface TransitionPreset {
  id: TransitionPresetId
  name: string
  labelVi: string
  variants: Variants
}

export const SLIDE_TRANSITIONS: Record<TransitionPresetId, TransitionPreset> = {
  'editorial-glide': {
    id: 'editorial-glide',
    name: 'Editorial Glide',
    labelVi: 'Trượt ngang',
    variants: {
      enter: (dir: number) => ({
        x: dir >= 0 ? 44 : -44,
        opacity: 0,
      }),
      center: {
        x: 0,
        opacity: 1,
        transition: { duration: 0.26, ease: EASE_SETTLE },
      },
      exit: (dir: number) => ({
        x: dir >= 0 ? -28 : 28,
        opacity: 0,
        transition: { duration: 0.16, ease: EASE_SETTLE },
      }),
    },
  },
  'scale-depth': {
    id: 'scale-depth',
    name: 'Scale Depth',
    labelVi: 'Thu phóng chiều sâu',
    variants: {
      enter: (dir: number) => ({
        scale: dir >= 0 ? 0.97 : 1.025,
        opacity: 0,
      }),
      center: {
        scale: 1,
        opacity: 1,
        transition: { duration: 0.28, ease: EASE_SETTLE },
      },
      exit: (dir: number) => ({
        scale: dir >= 0 ? 1.025 : 0.97,
        opacity: 0,
        transition: { duration: 0.16, ease: EASE_SETTLE },
      }),
    },
  },
  'curtain-wipe': {
    id: 'curtain-wipe',
    name: 'Curtain Reveal',
    labelVi: 'Mở màn ngang',
    variants: {
      enter: (dir: number) => ({
        clipPath: dir >= 0 ? 'inset(0% 0% 0% 100%)' : 'inset(0% 100% 0% 0%)',
        opacity: 0.96,
      }),
      center: {
        clipPath: 'inset(0% 0% 0% 0%)',
        opacity: 1,
        transition: { duration: 0.32, ease: EASE_SETTLE },
        transitionEnd: { clipPath: 'none' },
      },
      exit: {
        opacity: 0,
        transition: { duration: 0.16, ease: EASE_SETTLE },
      },
    },
  },
  'vertical-deck': {
    id: 'vertical-deck',
    name: 'Vertical Roll',
    labelVi: 'Cuộn dọc',
    variants: {
      enter: (dir: number) => ({
        y: dir >= 0 ? 32 : -32,
        opacity: 0,
      }),
      center: {
        y: 0,
        opacity: 1,
        transition: { duration: 0.26, ease: EASE_SETTLE },
      },
      exit: (dir: number) => ({
        y: dir >= 0 ? -22 : 22,
        opacity: 0,
        transition: { duration: 0.16, ease: EASE_SETTLE },
      }),
    },
  },
  'instant-cut': {
    id: 'instant-cut',
    name: 'Crisp Cut',
    labelVi: 'Chuyển nhanh',
    variants: {
      enter: { opacity: 0 },
      center: { opacity: 1, transition: { duration: 0.12 } },
      exit: { opacity: 0, transition: { duration: 0.1 } },
    },
  },
}

export const staggerContainer: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.055,
      delayChildren: 0.04,
    },
  },
}

export const staggerFast: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.035,
      delayChildren: 0.02,
    },
  },
}

export const fadeUpItem: Variants = {
  hidden: { opacity: 0, y: 12 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.28, ease: EASE_SETTLE },
  },
}

export const fadeLeftItem: Variants = {
  hidden: { opacity: 0, x: -16 },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.28, ease: EASE_SETTLE },
  },
}

export const fadeRightItem: Variants = {
  hidden: { opacity: 0, x: 16 },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.28, ease: EASE_SETTLE },
  },
}

export const scaleItem: Variants = {
  hidden: { opacity: 0, scale: 0.96, y: 8 },
  show: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.28, ease: EASE_SETTLE },
  },
}

export const clipRevealText: Variants = {
  hidden: { y: 14, opacity: 0 },
  show: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.34, ease: EASE_SETTLE },
  },
}

export const popSpring: Variants = {
  hidden: { opacity: 0, scale: 0.8 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { type: 'spring', stiffness: 360, damping: 24 },
  },
}
