import speakerNotesRaw from '../../../docs/speaker-notes.md?raw'
import { SLIDES } from '../../slides/deck'

function parseSpeakerNotes(markdown: string): Map<number, string> {
  const notesBySlideNumber = new Map<number, string>()
  const sectionRegex = /^## Slide (\d+)\s+—[^\n]*\r?\n([\s\S]*?)(?=^## Slide \d+|\Z)/gm

  let match: RegExpExecArray | null
  while ((match = sectionRegex.exec(markdown)) !== null) {
    const num = Number(match[1])
    const body = match[2].trim().replace(/\r?\n+/g, '\n\n')
    if (Number.isInteger(num) && body) {
      notesBySlideNumber.set(num, body)
    }
  }
  return notesBySlideNumber
}

const PARSED_NOTES = parseSpeakerNotes(speakerNotesRaw)

/**
 * Returns the PowerPoint speaker note for a slide slug by mapping its exact
 * 1-based position in `SLIDES` to `## Slide NN` in `docs/speaker-notes.md`.
 */
export function getSpeakerNoteForSlug(slug: string): string {
  const index = SLIDES.findIndex((s) => s.slug === slug)
  if (index === -1) return ''
  return PARSED_NOTES.get(index + 1) ?? ''
}
