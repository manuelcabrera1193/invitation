import './CalendarButton.css'
import { 
  EVENT_DATE, 
  EVENT_END_DATE, 
  EVENT_TITLE, 
  EVENT_LOCATION, 
  EVENT_ADDRESS, 
  EVENT_DESCRIPTION 
} from '../constants/eventConfig'

/**
 * Calendar button component that allows adding the event to Google Calendar
 */
function CalendarButton() {
  const eventDate = EVENT_DATE
  const eventEndDate = EVENT_END_DATE
  const eventTitle = EVENT_TITLE
  const eventLocation = `${EVENT_LOCATION}, ${EVENT_ADDRESS}`
  const eventDescription = EVENT_DESCRIPTION

  const formatDateForCalendar = (date: Date) => {
    return date.toISOString().replace(/-|:|\.\d\d\d/g, '')
  }

  const handleAddToCalendar = () => {
    const startDate = formatDateForCalendar(eventDate)
    const endDate = formatDateForCalendar(eventEndDate)
    
    const googleCalendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(eventTitle)}&dates=${startDate}/${endDate}&details=${encodeURIComponent(eventDescription)}&location=${encodeURIComponent(eventLocation)}`
    
    window.open(googleCalendarUrl, '_blank')
  }

  return (
    <section className="calendar-section">
      <div className="calendar-container">
        <button className="calendar-button" onClick={handleAddToCalendar}>
          <span className="calendar-icon">📅</span>
          <span className="calendar-text">Agregar al Calendario</span>
        </button>
      </div>
    </section>
  )
}

export default CalendarButton

