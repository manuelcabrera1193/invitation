import { useEffect, useState } from 'react'
import Header from './components/Header'
import InfoSection from './components/InfoSection'
import Gallery from './components/Gallery'
import Countdown from './components/Countdown'
import CalendarButton from './components/CalendarButton'
import FinalMessage from './components/FinalMessage'
import GuestSection from './components/GuestSection'
import MusicPlayer from './components/MusicPlayer'
import ThemeToggle from './components/ThemeToggle'
import PassesBar from './components/PassesBar'
import './App.css'

/**
 * Main application component that orchestrates all sections of the birthday invitation
 */
function App() {
  const [guestName, setGuestName] = useState<string>('')
  const [guestCount, setGuestCount] = useState<number>(1)

  useEffect(() => {
    // Extract URL parameters for personalization
    const urlParams = new URLSearchParams(window.location.search)
    const name = urlParams.get('nombre')
    // Support both 'invitados' and 'pases' parameters
    const invitadosParam = urlParams.get('invitados')
    const pasesParam = urlParams.get('pases')
    const countParam = invitadosParam || pasesParam || '1'
    const count = parseInt(countParam, 10)

    if (name) {
      setGuestName(decodeURIComponent(name.replace(/\+/g, ' ')))
    }
    if (count && !isNaN(count) && count > 0) {
      setGuestCount(count)
    }
  }, [])

  return (
    <div className="app">
      <ThemeToggle />
      <MusicPlayer />
      <PassesBar />
      <Header guestName={guestName} />
      <GuestSection />
      <Countdown />
      <CalendarButton />
      <InfoSection guestCount={guestCount} />
      <Gallery />
      <FinalMessage guestName={guestName} />
    </div>
  )
}

export default App

