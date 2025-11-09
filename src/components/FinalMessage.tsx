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
      <div className="final-message-container">
        <div className="message-card">
          <div className="message-icon">💌</div>
          <p className="message-text">
            {guestName 
              ? `Querid@ ${guestName}, tu presencia hará que mi día sea tan mágico como un cuento de hadas. ¡Te espero con mucha ilusión!`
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

