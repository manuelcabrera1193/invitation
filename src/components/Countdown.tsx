import { useState, useEffect } from 'react'
import './Countdown.css'
import { EVENT_DATE } from '../constants/eventConfig'

/**
 * Countdown component displaying time remaining until the birthday event
 */
function Countdown() {
  const eventDate = EVENT_DATE
  
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  })

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date().getTime()
      const event = eventDate.getTime()
      const difference = event - now

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000)
        })
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 })
      }
    }

    calculateTimeLeft()
    const interval = setInterval(calculateTimeLeft, 1000)

    return () => clearInterval(interval)
  }, [])

  return (
    <section className="countdown-section">
      <div className="countdown-container">
        <h2 className="countdown-title">Faltan para la gran fiesta real</h2>
        <div className="countdown-grid">
          <div className="countdown-item">
            <div className="countdown-value">{String(timeLeft.days).padStart(2, '0')}</div>
            <div className="countdown-label">Días</div>
          </div>
          <div className="countdown-separator">:</div>
          <div className="countdown-item">
            <div className="countdown-value">{String(timeLeft.hours).padStart(2, '0')}</div>
            <div className="countdown-label">Horas</div>
          </div>
          <div className="countdown-separator">:</div>
          <div className="countdown-item">
            <div className="countdown-value">{String(timeLeft.minutes).padStart(2, '0')}</div>
            <div className="countdown-label">Min</div>
          </div>
          <div className="countdown-separator">:</div>
          <div className="countdown-item">
            <div className="countdown-value">{String(timeLeft.seconds).padStart(2, '0')}</div>
            <div className="countdown-label">Seg</div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Countdown

