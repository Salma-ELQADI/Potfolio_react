// Bouton réutilisable : rend un <a> (par défaut) ou un <button>.
// Deux variantes existent dans le design : "primary" et "secondary".

export default function Button({
  as: Tag = 'a',
  variant = 'primary',
  icon,
  children,
  className = '',
  ...rest
}) {
  return (
    <Tag className={`btn btn-${variant} ${className}`.trim()} {...rest}>
      <span>{children}</span>
      {icon}
    </Tag>
  )
}
