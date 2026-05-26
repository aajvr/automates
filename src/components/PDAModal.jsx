import { useEffect } from 'react'
import { createPortal } from 'react-dom'

export default function PDAModal({ open, onClose, dfaIndex, dark }) {
  useEffect(() => {
    if (!open) return
    const handler = e => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [open, onClose])

  if (!open) return null

  const imgSrc = dfaIndex === 0 ? '/pda11.png' : '/pda22.png'

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      style={{ background: 'rgba(2,4,18,0.82)', backdropFilter: 'blur(10px)' }}
      onClick={onClose}
    >
      <div
        className="relative flex flex-col rounded-2xl overflow-hidden"
        style={{
          width: '88vw',
          height: '82vh',
          background: dark ? 'rgba(4,8,28,0.98)' : 'rgba(240,245,255,0.98)',
          border: '1px solid rgba(79,110,247,0.25)',
          boxShadow: '0 30px 80px rgba(0,0,0,0.7), 0 0 60px rgba(79,110,247,0.08)',
        }}
        onClick={e => e.stopPropagation()}
      >
        {/* Top glow line */}
        <div
          className="absolute inset-x-0 top-0 h-px"
          style={{ background: 'linear-gradient(90deg, transparent, rgba(79,110,247,0.6), rgba(139,92,246,0.5), transparent)' }}
        />

        {/* Header */}
        <div
          className="flex items-center justify-between px-5 py-3 flex-shrink-0"
          style={{
            borderBottom: '1px solid rgba(79,110,247,0.15)',
            background: dark ? 'rgba(5,10,32,0.9)' : 'rgba(225,235,255,0.9)',
          }}
        >
          <div className="flex items-center gap-3">
            <div
              className="w-2 h-2 rounded-full"
              style={{ background: 'linear-gradient(135deg, #4f6ef7, #8b5cf6)', boxShadow: '0 0 8px rgba(79,110,247,0.6)' }}
            />
            <span className="font-bold text-[0.78rem]" style={{ color: dark ? '#7fa0ff' : '#4f6ef7' }}>
              PDA Diagram
            </span>
            <span
              className="text-[0.58rem] px-2.5 py-0.5 rounded-full"
              style={{
                background: 'rgba(79,110,247,0.1)',
                color: dark ? 'rgba(120,160,255,0.65)' : 'rgba(79,110,247,0.6)',
                border: '1px solid rgba(79,110,247,0.18)',
              }}
            >
              REGEX {dfaIndex + 1}
            </span>
            <span className="text-[0.52rem]" style={{ color: dark ? 'rgba(100,140,255,0.4)' : 'rgba(79,110,247,0.4)' }}>
              · Pushdown Automaton
            </span>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-[0.75rem] font-bold"
            style={{
              background: 'rgba(79,110,247,0.08)',
              color: dark ? 'rgba(120,155,255,0.65)' : 'rgba(79,110,247,0.6)',
              border: '1px solid rgba(79,110,247,0.18)',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.background = 'rgba(239,68,68,0.15)'
              e.currentTarget.style.color = '#ef4444'
              e.currentTarget.style.borderColor = 'rgba(239,68,68,0.3)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = 'rgba(79,110,247,0.08)'
              e.currentTarget.style.color = dark ? 'rgba(120,155,255,0.65)' : 'rgba(79,110,247,0.6)'
              e.currentTarget.style.borderColor = 'rgba(79,110,247,0.18)'
            }}
          >
            ✕
          </button>
        </div>

        {/* Image */}
        <div className="flex-1 flex items-center justify-center p-6 overflow-hidden">
          <img
            src={imgSrc}
            alt={`PDA ${dfaIndex + 1}`}
            draggable={false}
            style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }}
          />
        </div>
      </div>
    </div>,
    document.body,
  )
}
