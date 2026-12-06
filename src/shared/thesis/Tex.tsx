import React from 'react'
import katex from 'katex'
import 'katex/dist/katex.min.css'

/** Renders a LaTeX formula with KaTeX. `block` centres it on its own line. */
export function Tex({ children, block = false, className = '' }: { children: string; block?: boolean; className?: string }) {
  const html = katex.renderToString(children, { displayMode: block, throwOnError: false, strict: false })
  return (
    <span
      className={className}
      data-tex-raw={children}
      data-tex-block={block ? '1' : '0'}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )
}
