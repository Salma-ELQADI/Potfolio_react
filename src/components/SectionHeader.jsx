import useReveal from '../hooks/useReveal'

// En-tête de section réutilisable : petite étiquette + titre + ligne dorée.
export default function SectionHeader({ tag, children }) {
  const { ref, className } = useReveal()

  return (
    <div ref={ref} className={`section-header ${className}`}>
      <span className="section-tag">{tag}</span>
      <h2 className="section-title">{children}</h2>
      <div className="title-line"></div>
    </div>
  )
}
