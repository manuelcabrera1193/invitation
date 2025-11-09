import { useEffect, useMemo, useState } from 'react'
import { createPortal } from 'react-dom'
import './PassesBar.css'

/**
 * Fixed bottom bar that shows guest names and number of passes.
 * Reads URL params: ?nombre=Ana OR ?nombres=Ana,Maria,Pedro and ?invitados=3 (or ?pases=3)
 * Includes a modal to review passes info.
 */
function PassesBar() {
  const [isVisible, setIsVisible] = useState(false)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [guestNames, setGuestNames] = useState<string[]>([])
  const [passCount, setPassCount] = useState<number>(1)

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const rawNombre = params.get('nombre') || ''
    const rawNombres = params.get('nombres') || ''
    const rawInv = params.get('invitados') || params.get('pases') || ''

    const names: string[] = []
    if (rawNombres) {
      rawNombres.split(',').forEach((n) => {
        const clean = decodeURIComponent(n.replace(/\+/g, ' ')).trim()
        if (clean) names.push(clean)
      })
    } else if (rawNombre) {
      names.push(decodeURIComponent(rawNombre.replace(/\+/g, ' ')).trim())
    }

    const count = parseInt(rawInv, 10)
    setGuestNames(names)
    setPassCount(!isNaN(count) && count > 0 ? count : Math.max(1, names.length || 1))
    setIsVisible(names.length > 0 || !!rawInv)
  }, [])

  const namesText = useMemo(() => {
    if (guestNames.length === 0) return 'Invitado'
    if (guestNames.length === 1) return guestNames[0]
    if (guestNames.length === 2) return `${guestNames[0]} y ${guestNames[1]}`
    return `${guestNames.slice(0, -1).join(', ')} y ${guestNames[guestNames.length - 1]}`
  }, [guestNames])

  if (!isVisible) return null

  const content = (
    <>
      <div className="passes-bar">
        <div className="passes-left">
          <img src="/images/carousel/carousel-v2-1.jpeg" alt="Invitado" className="passes-icon" onError={(e) => {
            const t = e.target as HTMLImageElement
            t.src = '/images/carousel/carousel-v2-1.jpeg'
          }} />
          <div className="passes-name">{namesText}</div>
        </div>
        <div className="passes-right">
          🎟️ {passCount} {passCount === 1 ? 'pase' : 'pases'}
          <button className="passes-view" onClick={() => setIsModalOpen(true)} aria-label="Ver pases">Ver</button>
        </div>
      </div>

      {isModalOpen && (
        <div className="passes-modal" role="dialog" aria-modal="true" onClick={(e) => { if (e.target === e.currentTarget) setIsModalOpen(false) }}>
          <div className="passes-modal-box">
            <button className="passes-close" aria-label="Cerrar" onClick={() => setIsModalOpen(false)}>✖</button>
            <h3 className="passes-title">Pases para el baile real</h3>
            <p className="passes-names"><strong>Invitados:</strong> {namesText}</p>
            <p className="passes-count">Tienes <strong>{passCount}</strong> {passCount === 1 ? 'pase' : 'pases'} asignados.</p>
            <button className="passes-ok" onClick={() => setIsModalOpen(false)}>Entendido</button>
          </div>
        </div>
      )}
    </>
  )

  // Render directly to body using portal to avoid any parent container styles
  return createPortal(content, document.body)
}

export default PassesBar


