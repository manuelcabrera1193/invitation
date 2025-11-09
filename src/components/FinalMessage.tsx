import './FinalMessage.css'

interface FinalMessageProps {
  guestName: string
}

/**
 * Final message component with a thank you message from Alexa
 */
function FinalMessage({ guestName }: FinalMessageProps) {
  return (
    <section className="final-message-section">
      {/* Background image with watermark effect */}
      <div className="final-message-background"></div>
      
      <div className="final-message-container">
        <div className="message-card">
          <div className="message-icon">
            <img 
              src="/images/decorations/carroza.jpg" 
              alt="Carroza mágica"
              className="carriage-icon"
              onError={(e) => {
                const target = e.target as HTMLImageElement
                target.style.display = 'none'
              }}
            />
          </div>
          <p className="message-text">
            {guestName 
              ? `Estimados/as ${guestName}, tu presencia hará que mi día sea tan mágico como un cuento de hadas. ¡Te espero con mucha ilusión!`
              : 'Tu presencia hará que mi día sea tan mágico como un cuento de hadas. ¡Te espero con mucha ilusión!'
            }
          </p>
          <p className="message-signature">
            — Alexa Victoria 👸🏼
          </p>
        </div>
      </div>
    </section>
  )
}

export default FinalMessage

