import './Header.css'
import { BIRTHDAY_GIRL_NAME } from '../constants/eventConfig'
import Fireworks from './Fireworks'

interface HeaderProps {
  guestName: string
}

/**
 * Header hero section with castle background image and princesses layer
 */
function Header({ guestName }: HeaderProps) {
  const scrollToPasses = () => {
    const el = document.getElementById('tus-pases')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header className="header">
      {/* Fireworks at the top */}
      <Fireworks />
      
      {/* Castle background image with white opacity watermark effect */}
      <div className="header-background"></div>
      
      {/* Princesses layer at the bottom */}
      <div className="header-princesses"></div>

      {/* Main content */}
      <div className="header-content">
        <h1 className="main-title">{BIRTHDAY_GIRL_NAME}</h1>
        <p className="subtitle">
          ¡Te invita a celebrar su{' '}
          <img 
            src="/images/decorations/5.png" 
            alt="5" 
            className="birthday-age-image"
            onError={(e) => {
              const target = e.target as HTMLImageElement
              target.style.display = 'none'
            }}
          />
          ° cumpleaños mágico!
        </p>
        {guestName && (
          <p className="personalized-greeting">
            Estimados/as {guestName}
          </p>
        )}
        <div className="cta-row">
          <button className="cta-primary" onClick={scrollToPasses}>
            ✨ Descubre tus pases mágicos ✨
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header

