import useReveal from '../hooks/useReveal'

// En-tête de section réutilisable : petite étiquette + titre + ligne dorée.
export default function SectionHeader({ tag, children }) {
  const reveal = useReveal()

  return (
    <div ref={reveal.ref} className={`section-header ${reveal.className}`}>
      <span className="section-tag">{tag}</span>
      <h2 className="section-title">{children}</h2>
      <div className="title-line"></div>
    </div>
  )
}
