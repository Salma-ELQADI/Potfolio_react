import { Fragment } from 'react'

// Renders rich-text segments: strings rendered as-is, `{ text, strong: true }`
// rendered inside a <span className="highlight">.
export default function Rich({ content }) {
  return (
    <Fragment>
      {content.map((part, index) =>
        typeof part === 'string' ? (
          <Fragment key={index}>{part}</Fragment>
        ) : (
          <span className="highlight" key={index}>
            {part.text}
          </span>
        ),
      )}
    </Fragment>
  )
}