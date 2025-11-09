import { useState, useRef, useEffect } from 'react'
import './MusicPlayer.css'

/**
 * Music player component with optional background music and mute button
 */
function MusicPlayer() {
  const [isMuted, setIsMuted] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const audioRef = useRef<HTMLAudioElement>(null)

  // Music URL - Replace with your own music file in public/audio/background-music.mp3
  // Or use a royalty-free music service URL
  const musicUrl = '/audio/background-music.mp3'

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    // Set initial volume and unmute
    audio.volume = 0.5
    audio.muted = false

    // Check if audio file can be loaded
    const handleError = () => {
      console.warn('Audio file not found or cannot be loaded:', musicUrl)
    }
    audio.addEventListener('error', handleError)

    let hasStartedPlaying = false
    let interactionListenersAdded = false

    // Listen to play/pause events
    audio.addEventListener('play', () => {
      setIsPlaying(true)
      hasStartedPlaying = true
    })
    audio.addEventListener('pause', () => {
      setIsPlaying(false)
    })
    audio.addEventListener('ended', () => {
      setIsPlaying(false)
    })

    // Function to try playing audio
    const tryAutoPlay = async () => {
      if (hasStartedPlaying || !audio) return
      
      try {
        audio.volume = 0.5
        const playPromise = audio.play()
        if (playPromise !== undefined) {
          await playPromise
          hasStartedPlaying = true
          setIsPlaying(true)
          console.log('✅ Audio playing automatically')
        }
      } catch (err: any) {
        // Autoplay was prevented - this is expected in most browsers
        if (err.name === 'NotAllowedError' || err.name === 'NotSupportedError') {
          console.log('⚠️ Autoplay blocked by browser - waiting for user interaction')
          setIsPlaying(false)
          // Add interaction listeners if not already added
          if (!interactionListenersAdded) {
            addInteractionListeners()
            interactionListenersAdded = true
          }
        } else {
          console.log('Error playing audio:', err)
          setIsPlaying(false)
        }
      }
    }

    // Add listeners for user interaction
    const addInteractionListeners = () => {
      const handleUserInteraction = () => {
        if (!hasStartedPlaying && audio && audio.paused) {
          audio.play()
            .then(() => {
              hasStartedPlaying = true
              setIsPlaying(true)
              console.log('✅ Audio started after user interaction')
            })
            .catch((err) => {
              console.log('Error playing audio on interaction:', err)
              setIsPlaying(false)
            })
        }
      }

      // Listen to multiple interaction types - use capture phase for better detection
      const events = ['click', 'touchstart', 'touchend', 'scroll', 'keydown', 'mousemove', 'pointerdown']
      events.forEach(eventType => {
        document.addEventListener(eventType, handleUserInteraction, { once: false, passive: true, capture: true })
      })

      // Also listen to visibility change (when tab becomes visible)
      document.addEventListener('visibilitychange', () => {
        if (!document.hidden && !hasStartedPlaying) {
          tryAutoPlay()
        }
      })
    }

    // Strategy 1: Try immediately when component mounts
    setTimeout(() => tryAutoPlay(), 100)

    // Strategy 2: Try when metadata is loaded
    const handleLoadedMetadata = () => {
      tryAutoPlay()
    }
    audio.addEventListener('loadedmetadata', handleLoadedMetadata, { once: true })

    // Strategy 3: Try when enough data is loaded
    const handleLoadedData = () => {
      if (audio.readyState >= 2) {
        tryAutoPlay()
      }
    }
    audio.addEventListener('loadeddata', handleLoadedData, { once: true })

    // Strategy 4: Try when can play through
    const handleCanPlay = () => {
      tryAutoPlay()
    }
    audio.addEventListener('canplay', handleCanPlay, { once: true })
    audio.addEventListener('canplaythrough', handleCanPlay, { once: true })

    // Strategy 5: Try if already loaded
    if (audio.readyState >= 2) {
      tryAutoPlay()
    }

    // Strategy 6: Try after delays (sometimes helps with slow connections)
    const delays = [300, 800, 1500]
    const timeouts = delays.map(delay => 
      setTimeout(() => {
        if (!hasStartedPlaying && audio.readyState >= 2) {
          tryAutoPlay()
        }
      }, delay)
    )

    // Strategy 7: Add interaction listeners as fallback
    addInteractionListeners()
    interactionListenersAdded = true

    // Cleanup on unmount
    return () => {
      timeouts.forEach(timeout => clearTimeout(timeout))
      if (audio) {
        audio.pause()
        audio.removeEventListener('error', handleError)
        audio.removeEventListener('loadedmetadata', handleLoadedMetadata)
        audio.removeEventListener('loadeddata', handleLoadedData)
        audio.removeEventListener('canplay', handleCanPlay)
        audio.removeEventListener('canplaythrough', handleCanPlay)
      }
    }
  }, [musicUrl])

  const toggleMute = () => {
    const audio = audioRef.current
    if (!audio) return

    // If audio is paused/not playing, start it first
    if (audio.paused || !isPlaying) {
      audio.play()
        .then(() => {
          setIsPlaying(true)
          audio.muted = false
          setIsMuted(false)
        })
        .catch((err) => {
          console.log('Error playing audio:', err)
        })
    } else {
      // If playing, toggle mute
      audio.muted = !isMuted
      setIsMuted(!isMuted)
    }
  }

  return (
    <div className="music-player">
      <audio
        ref={audioRef}
        src={musicUrl}
        loop
        preload="auto"
        autoPlay
      />
      <button 
        className={`music-button mute-button ${isMuted ? 'muted' : ''} ${!isPlaying ? 'paused' : ''}`}
        onClick={toggleMute}
        aria-label={!isPlaying ? 'Iniciar música' : isMuted ? 'Activar sonido' : 'Silenciar'}
      >
        <img 
          src="/images/decorations/icono music.jpg" 
          alt={!isPlaying ? 'Iniciar música' : isMuted ? 'Activar música' : 'Silenciar música'}
          className="music-icon"
          onError={(e) => {
            const target = e.target as HTMLImageElement
            target.style.display = 'none'
            target.parentElement!.innerHTML = !isPlaying ? '▶️' : (isMuted ? '🔇' : '🔊')
          }}
        />
        {!isPlaying && <span className="pause-indicator">✕</span>}
        {isPlaying && isMuted && <span className="mute-indicator">✕</span>}
      </button>
    </div>
  )
}

export default MusicPlayer

