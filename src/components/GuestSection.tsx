import { useEffect, useState } from 'react'
import './GuestSection.css'

/**
 * Guest section component displaying personalized invitation with guest names and pass count
 */
function GuestSection() {
  const [guestNames, setGuestNames] = useState<string[]>([])
  const [guestCount, setGuestCount] = useState<number>(1)

  useEffect(() => {
    // Extract URL parameters for personalization
    const urlParams = new URLSearchParams(window.location.search)
    
    // Get names from query params (can be comma-separated or individual params)
    const nombreParam = urlParams.get('nombre')
    const nombresParam = urlParams.get('nombres')
    // Support both 'invitados' and 'pases' parameters
    const invitadosParam = urlParams.get('invitados')
    const pasesParam = urlParams.get('pases')

    if (nombresParam) {
      // Multiple names separated by commas
      const names = nombresParam.split(',').map(name => decodeURIComponent(name.replace(/\+/g, ' ')).trim()).filter(Boolean)
      setGuestNames(names)
    } else if (nombreParam) {
      // Single name
      setGuestNames([decodeURIComponent(nombreParam.replace(/\+/g, ' '))])
    }

    // Get guest count - prioritize pases over invitados
    const countParam = pasesParam || invitadosParam
    if (countParam) {
      const count = parseInt(countParam, 10)
      if (!isNaN(count) && count > 0) {
        setGuestCount(count)
      }
    } else if (guestNames.length > 0) {
      // If names are provided but no count, use the number of names
      setGuestCount(guestNames.length)
    }
  }, [])

  if (guestNames.length === 0 && guestCount === 1) {
    return null // Don't show section if no personalization
  }

  const formatGuestList = () => {
    if (guestNames.length === 0) {
      return `Tienes ${guestCount} ${guestCount === 1 ? 'pase' : 'pases'} para el baile real.`
    }

    if (guestNames.length === 1) {
      return `Estimados/as ${guestNames[0]}, tienes ${guestCount} ${guestCount === 1 ? 'pase' : 'pases'} para el baile real.`
    }

    const lastGuest = guestNames[guestNames.length - 1]
    const otherGuests = guestNames.slice(0, -1).join(', ')
    return `Estimados/as ${otherGuests} y ${lastGuest}, tienen ${guestCount} ${guestCount === 1 ? 'pase' : 'pases'} para el baile real.`
  }

  return (
    <section className="guest-section" id="tus-pases">
      <div className="guest-container">
        <div className="guest-card">
          <div className="guest-icon">
            <img 
              src="/images/carousel/carousel-v2-1.jpeg" 
              alt="Invitación"
              className="guest-image"
              onError={(e) => {
                const target = e.target as HTMLImageElement
                target.src = '/images/carousel/carousel-v2-1.jpeg'
              }}
            />
          </div>
          <h2 className="guest-title">Tu Invitación Real</h2>
          <p className="guest-message">{formatGuestList()}</p>
          {guestNames.length > 0 && (
            <div className="guest-names-list">
              <p className="guest-names-label">Invitados:</p>
              <ul className="guest-names">
                {guestNames.map((name, index) => (
                  <li key={index} className="guest-name-item">{name}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default GuestSection

