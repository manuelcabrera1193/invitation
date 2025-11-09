import './InfoSection.css'
import { EVENT_DATE, EVENT_LOCATION, EVENT_ADDRESS, WHATSAPP_NUMBER } from '../constants/eventConfig'

interface InfoSectionProps {
  guestCount: number
}

/**
 * Information section displaying event details, location, dress code, and RSVP
 */
function InfoSection({ guestCount }: InfoSectionProps) {
  const eventDate = EVENT_DATE
  const eventLocation = EVENT_LOCATION
  const eventAddress = EVENT_ADDRESS
  const whatsappNumber = WHATSAPP_NUMBER

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('es-ES', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('es-ES', {
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const handleWhatsAppRSVP = () => {
    // Read names and passes from URL params to craft a friendly message
    const params = new URLSearchParams(window.location.search)
    const nombre = params.get('nombre') || ''
    const nombres = params.get('nombres') || ''
    // Support both 'invitados' and 'pases' parameters
    const invitadosParam = params.get('invitados')
    const pasesParam = params.get('pases')
    const countParam = invitadosParam || pasesParam || `${guestCount}`
    const count = parseInt(countParam, 10) || guestCount

    const namesList = nombres
      ? nombres.split(',').map(n => n.trim()).filter(Boolean)
      : (nombre ? [nombre] : [])

    const namesText = namesList.length > 0 ? ` (${namesList.join(', ')})` : ''
    const message = encodeURIComponent(
      `¡Hola! Confirmo mi asistencia al cumpleaños de Alexa Victoria${namesText}. ` +
      `${count > 1 ? `Somos ${count} invitados.` : 'Asistiré con mucho gusto.'} ¡Gracias!`
    )
    const cleanNumber = whatsappNumber.replace(/[^0-9]/g, '')
    window.open(`https://wa.me/${cleanNumber}?text=${message}`, '_blank')
  }

  return (
    <section className="info-section">
      {/* Decorative carriages */}
      <div className="decorative-carriage decorative-carriage-left">
        <img 
          src="/images/decorations/carroza.jpg" 
          alt="Carroza decorativa"
          className="carriage-image"
          onError={(e) => {
            const target = e.target as HTMLImageElement
            target.src = '/images/decorations/carroza celeste.jpg'
          }}
        />
      </div>
      <div className="decorative-carriage decorative-carriage-right">
        <img 
          src="/images/decorations/carroza celeste.jpg" 
          alt="Carroza decorativa"
          className="carriage-image"
          onError={(e) => {
            const target = e.target as HTMLImageElement
            target.src = '/images/decorations/carroza.jpg'
          }}
        />
      </div>
      
      <div className="info-container">
        <h2 className="section-title">Información del Evento</h2>
        
        <div className="info-grid">
          <div className="info-card info-card-date">
            <div className="info-card-bg info-card-bg-castle"></div>
            <div className="info-icon">
              <img 
                src="/images/decorations/fecha.jpg" 
                alt="Calendario"
                className="info-icon-image"
                onError={(e) => {
                  const target = e.target as HTMLImageElement
                  target.src = '/images/decorations/fecha.jpg'
                }}
              />
            </div>
            <h3 className="info-title">Fecha y Hora</h3>
            <p className="info-text">{formatDate(eventDate)}</p>
            <p className="info-text highlight">{formatTime(eventDate)}</p>
          </div>

          <div className="info-card info-card-location">
            <div className="info-card-bg info-card-bg-castle"></div>
            <div className="info-icon">
              <img 
                src="/images/decorations/ubicacion.jpg" 
                alt="Ubicación"
                className="info-icon-image"
                onError={(e) => {
                  const target = e.target as HTMLImageElement
                  target.src = '/images/decorations/ubicacion.jpg'
                }}
              />
            </div>
            <h3 className="info-title">Lugar</h3>
            <p className="info-text location-name">{eventLocation}</p>
            <p className="info-text address">{eventAddress}</p>
            <button 
              className="location-button"
              onClick={() => {
                const fullAddress = `${eventLocation}, ${eventAddress}`
                const encodedAddress = encodeURIComponent(fullAddress)
                window.open(`https://www.google.com/maps/search/?api=1&query=${encodedAddress}`, '_blank')
              }}
              aria-label="Abrir en Google Maps"
            >
              📍 Ver en Google Maps
            </button>
          </div>

          <div className="info-card info-card-dress">
            <div className="info-card-bg info-card-bg-castle"></div>
            <div className="info-icon">
              <img 
                src="/images/decorations/codigo de vestimenta.jpg" 
                alt="Vestimenta"
                className="info-icon-image"
                onError={(e) => {
                  const target = e.target as HTMLImageElement
                  target.src = '/images/decorations/codigo de vestimenta.jpg'
                }}
              />
            </div>
            <h3 className="info-title">Código de Vestimenta</h3>
            <p className="info-text">
              Casual, nada de vestidos de princesas
            </p>
          </div>
        </div>

        <div className="rsvp-section" id="rsvp">
          <button className="rsvp-button" onClick={handleWhatsAppRSVP}>
            <span className="rsvp-icon">
              <img 
                src="https://images.pexels.com/photos/1595391/pexels-photo-1595391.jpeg?w=50&h=50&fit=crop" 
                alt="Confirmar"
                className="rsvp-icon-image"
                onError={(e) => {
                  const target = e.target as HTMLImageElement
                  target.src = 'https://images.unsplash.com/photo-1577563908411-5077b6dc7624?w=50&h=50&fit=crop'
                }}
              />
            </span>
            Confirmar Asistencia
          </button>
        </div>
      </div>
    </section>
  )
}

export default InfoSection

