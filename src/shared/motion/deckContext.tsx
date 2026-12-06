import React, { createContext, useContext } from 'react'

export type SectionId = 'tong-quan' | 'phan-1' | 'phan-2' | 'phan-3' | 'phan-4' | 'phan-5'

export type SectionMeta = {
  id: SectionId
  label: string
  fullLabel: string
  targetSlug: string
}

export const THESIS_SECTIONS: SectionMeta[] = [
  { id: 'tong-quan', label: 'Tổng quan', fullLabel: 'Tổng quan nội dung', targetSlug: '02-lo-trinh' },
  { id: 'phan-1', label: 'Giới thiệu', fullLabel: 'Phần 1 · Mở đầu và tổng quan nghiên cứu', targetSlug: '03-boi-canh' },
  { id: 'phan-2', label: 'Cơ sở lý luận', fullLabel: 'Phần 2 · Cơ sở lý luận', targetSlug: '06-ly-luan-kttc' },
  { id: 'phan-3', label: 'Thực trạng', fullLabel: 'Phần 3 · Thực trạng tại Inox An Phát', targetSlug: '08-gioi-thieu-dn' },
  { id: 'phan-4', label: 'Giải pháp', fullLabel: 'Phần 4 · Giải pháp, điểm mới và kiến nghị', targetSlug: '16-giai-phap-kttc' },
  { id: 'phan-5', label: 'Kết luận', fullLabel: 'Phần 5 · Kết luận và hướng phát triển', targetSlug: '19-ket-luan' },
]

type DeckNavValue = {
  currentIndex: number
  totalSlides: number
  activeSectionId: SectionId | null
  goToIndex: (idx: number) => void
  goToSlug: (slug: string) => void
  goToSection: (sectionId: SectionId) => void
}

const DeckNavContext = createContext<DeckNavValue>({
  currentIndex: 0,
  totalSlides: 20,
  activeSectionId: null,
  goToIndex: () => {},
  goToSlug: () => {},
  goToSection: () => {},
})

export function DeckNavProvider({
  value,
  children,
}: {
  value: DeckNavValue
  children: React.ReactNode
}) {
  return <DeckNavContext.Provider value={value}>{children}</DeckNavContext.Provider>
}

export function useDeckNav(): DeckNavValue {
  return useContext(DeckNavContext)
}
