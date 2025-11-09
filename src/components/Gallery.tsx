import { useState, useEffect } from 'react'
import './Gallery.css'

/**
 * Gallery component with interactive carousel displaying photos of Alexa
 */
function Gallery() {
  // Main photos for carousel - Place these in /public/images/carousel/
  // Name them: carousel-v2-1.jpeg, carousel-v2-2.jpeg, carousel-v2-3.jpeg, etc.
  // Dynamically detects all available photos in the carousel folder
  const MAX_PHOTOS_TO_CHECK = 50 // Maximum number of photos to check
  const [availablePhotos, setAvailablePhotos] = useState<Array<{ id: number; src: string; alt: string }>>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  // Load available images - dynamically check which ones exist
  useEffect(() => {
    const checkImages = async () => {
      const photos: Array<{ id: number; src: string; alt: string }> = []
      const checkPromises: Promise<void>[] = []
      
      // Check for images from 1 to MAX_PHOTOS_TO_CHECK
      for (let i = 1; i <= MAX_PHOTOS_TO_CHECK; i++) {
        const photoNumber = i
        const src = `/images/carousel/carousel-v2-${photoNumber}.jpeg`
        
        const checkPromise = new Promise<void>((resolve) => {
          const img = new Image()
          img.onload = () => {
            photos.push({
              id: photoNumber,
              src,
              alt: `Alexa Victoria - Foto ${photoNumber}`
            })
            resolve()
          }
          img.onerror = () => resolve() // Skip if image doesn't exist
          img.src = src
        })
        
        checkPromises.push(checkPromise)
      }
      
      // Wait for all checks to complete
      await Promise.all(checkPromises)
      
      // Sort by id to maintain order
      photos.sort((a, b) => a.id - b.id)
      
      if (photos.length > 0) {
        setAvailablePhotos(photos)
      }
    }

    checkImages()
  }, [])

  // Auto-play carousel
  useEffect(() => {
    if (!isAutoPlaying || availablePhotos.length === 0) return

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % availablePhotos.length)
    }, 4000) // Change image every 4 seconds

    return () => clearInterval(interval)
  }, [isAutoPlaying, availablePhotos.length])

  // Calculate visible indicators (max 5)
  const maxIndicators = 5
  const getVisibleIndicators = () => {
    if (availablePhotos.length <= maxIndicators) {
      return availablePhotos.map((_, i) => i)
    }
    
    const indicators: number[] = []
    const half = Math.floor(maxIndicators / 2)
    
    // Show indicators around current index
    let start = Math.max(0, currentIndex - half)
    let end = Math.min(availablePhotos.length - 1, start + maxIndicators - 1)
    
    // Adjust if we're near the end
    if (end === availablePhotos.length - 1) {
      start = Math.max(0, end - maxIndicators + 1)
    }
    
    for (let i = start; i <= end; i++) {
      indicators.push(i)
    }
    
    return indicators
  }

  const goToSlide = (index: number) => {
    if (index < 0 || index >= availablePhotos.length) return
    setCurrentIndex(index)
    setIsAutoPlaying(false) // Pause auto-play when user manually navigates
    setTimeout(() => setIsAutoPlaying(true), 10000) // Resume auto-play after 10 seconds
  }

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? availablePhotos.length - 1 : prevIndex - 1
    )
    setIsAutoPlaying(false)
    setTimeout(() => setIsAutoPlaying(true), 10000)
  }

  const goToNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % availablePhotos.length)
    setIsAutoPlaying(false)
    setTimeout(() => setIsAutoPlaying(true), 10000)
  }

  if (availablePhotos.length === 0) {
    return (
      <section className="gallery-section">
        <div className="gallery-container">
          <h2 className="gallery-title">Galería Mágica</h2>
          <p className="gallery-subtitle">Cargando momentos especiales...</p>
        </div>
      </section>
    )
  }

  return (
    <section className="gallery-section">
      <div className="gallery-container">
        <h2 className="gallery-title">Galería Mágica</h2>
        <p className="gallery-subtitle">Momentos especiales de nuestra princesa</p>
        
        <div className="carousel-container">
          <div className="carousel-wrapper">
            <button 
              className="carousel-button carousel-button-prev" 
              onClick={goToPrevious}
              aria-label="Foto anterior"
            >
              ‹
            </button>
            
            <div className="carousel-slide-container">
              {availablePhotos.map((photo, index) => (
                <div
                  key={photo.id}
                  className={`carousel-slide ${index === currentIndex ? 'active' : ''}`}
                  style={{
                    transform: `translateX(${(index - currentIndex) * 100}%)`,
                  }}
                >
                  <div className="photo-frame">
                    <img 
                      src={photo.src} 
                      alt={photo.alt}
                      className="carousel-photo"
                      loading="lazy"
                    />
                  </div>
                </div>
              ))}
            </div>

            <button 
              className="carousel-button carousel-button-next" 
              onClick={goToNext}
              aria-label="Foto siguiente"
            >
              ›
            </button>
          </div>

          <div className="carousel-indicators">
            {getVisibleIndicators().map((index) => (
              <button
                key={index}
                className={`carousel-indicator ${index === currentIndex ? 'active' : ''}`}
                onClick={() => goToSlide(index)}
                aria-label={`Ir a foto ${index + 1}`}
              />
            ))}
            {availablePhotos.length > maxIndicators && (
              <span className="carousel-indicator-count">
                {currentIndex + 1} / {availablePhotos.length}
              </span>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Gallery

