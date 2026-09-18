// Écran de chargement affiché au démarrage.
// Il disparaît (classe "hide") lorsque App passe `hidden` à true.
export default function LoadingScreen({ hidden }) {
  return (
    <div className={`loading-screen${hidden ? ' hide' : ''}`} id="loading-screen">
      <div className="loading-content">
        <span className="first-name">Salma</span>
        <span className="last-name">EL QADI</span>
      </div>
    </div>
  )
}
