import { useRef, useEffect, useCallback } from 'react'
import { renderDFAToCanvas } from '../utils/dfaRenderer'
import { DARK_COLORS, LIGHT_COLORS } from '../data/dfaData'

export default function DFACanvas({ dfa, dfaIndex, trace, dark }) {
  const canvasRef = useRef(null)

  const render = useCallback(() => {
    if (!canvasRef.current) return
    const colors = dark ? DARK_COLORS : LIGHT_COLORS
    renderDFAToCanvas(canvasRef.current, dfa, dfaIndex, trace, colors)
  }, [dfa, dfaIndex, trace, dark])

  useEffect(() => {
    render()
  }, [render])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ro = new ResizeObserver(() => render())
    ro.observe(canvas.parentElement)
    return () => ro.disconnect()
  }, [render])

  return (
    <canvas
      ref={canvasRef}
      className="block w-full h-full"
      style={{ imageRendering: 'auto' }}
    />
  )
}
