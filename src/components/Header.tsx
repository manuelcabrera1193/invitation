import './Header.css'
import { BIRTHDAY_GIRL_NAME, BIRTHDAY_AGE } from '../constants/eventConfig'

interface HeaderProps {
  guestName: string
}

/**
 * Header hero section with static background image (carousel-32.jpeg) as watermark
 */
function Header({ guestName }: HeaderProps) {
  const scrollToPasses = () => {
    const el = document.getElementById('tus-pases')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header className="header">
      {/* Static background image with white opacity watermark effect */}
      <div className="header-background">
        <img 
          src="/images/carousel/carousel-32.jpeg" 
          alt="Alexa Victoria" 
          className="header-bg-image"
          onError={(e) => {
            const target = e.target as HTMLImageElement
            target.src = '/images/carousel/carousel-1.jpeg'
          }}
        />
      </div>

      {/* Main content */}
      <div className="header-content">
        <h1 className="main-title">{BIRTHDAY_GIRL_NAME}</h1>
        <p className="subtitle">¡Te invita a celebrar su {BIRTHDAY_AGE}° cumpleaños mágico!</p>
        {guestName && (
          <p className="personalized-greeting">
            Querid@ {guestName}
          </p>
        )}
        <div className="cta-row">
          <button className="cta-primary" onClick={scrollToPasses}>Ver tus pases</button>
        </div>
      </div>
    </header>
  )
}

export default Header

