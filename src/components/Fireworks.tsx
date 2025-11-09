import './Fireworks.css'

/**
 * Fireworks component that displays animated fireworks at the top of the header
 */
function Fireworks() {
  return (
    <div className="fireworks-container">
      {Array.from({ length: 20 }).map((_, i) => (
        <div key={i} className="firework" style={{
          left: `${Math.random() * 100}%`,
          animationDelay: `${Math.random() * 3}s`,
          animationDuration: `${2 + Math.random() * 2}s`
        }}>
          <div className="firework-particle"></div>
          <div className="firework-particle"></div>
          <div className="firework-particle"></div>
          <div className="firework-particle"></div>
          <div className="firework-particle"></div>
          <div className="firework-particle"></div>
          <div className="firework-particle"></div>
          <div className="firework-particle"></div>
        </div>
      ))}
    </div>
  )
}

export default Fireworks

