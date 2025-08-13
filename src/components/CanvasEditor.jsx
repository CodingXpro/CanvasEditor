import React, { useEffect, useRef, useState } from 'react'
import { fabric } from 'fabric'
import debounce from 'lodash.debounce'
import { useFirestoreScene } from '../hooks/useFirestoreScene'
import { nanoid } from 'nanoid' // ✅ fixed import

export default function CanvasEditor({ sceneId, viewOnly = false }) {
  const canvasRef = useRef(null)
  const fabricRef = useRef(null)
  const clientIdRef = useRef(localStorage.getItem('mini_canvas_clientId') || nanoid()) // ✅ fixed usage
  const [isPenMode, setPenMode] = useState(false)

  useEffect(() => {
    if (!localStorage.getItem('mini_canvas_clientId')) {
      localStorage.setItem('mini_canvas_clientId', clientIdRef.current)
    }
  }, [])

  const onRemoteLoad = (json, updatedBy) => {
    if (updatedBy === clientIdRef.current) return
    if (!fabricRef.current || !json) return
    try {
      fabricRef.current.loadFromJSON(json, fabricRef.current.renderAll.bind(fabricRef.current))
    } catch (err) {
      console.error('loadFromJSON error', err)
    }
  }

  const { save } = useFirestoreScene(sceneId, clientIdRef.current, onRemoteLoad)

  useEffect(() => {
    const c = new fabric.Canvas(canvasRef.current, {
      backgroundColor: '#ffffff',
      preserveObjectStacking: true
    })
    fabricRef.current = c

    const debouncedSave = debounce(async () => {
      if (!fabricRef.current) return
      const json = JSON.stringify(fabricRef.current.toDatalessJSON())
      save(json)
    }, 700)

    const trigger = () => debouncedSave()

    c.on('object:modified', trigger)
    c.on('object:added', trigger)
    c.on('object:removed', trigger)
    c.on('path:created', trigger)

    const onKey = (e) => {
      if (e.key === 'Delete' || e.key === 'Backspace') {
        const active = c.getActiveObjects()
        if (active.length) {
          active.forEach(o => c.remove(o))
          c.discardActiveObject().renderAll()
          trigger()
        }
      }
      if (e.key === 'Escape') {
        c.discardActiveObject().renderAll()
      }
    }
    window.addEventListener('keydown', onKey)

    return () => {
      debouncedSave.cancel()
      c.dispose()
      window.removeEventListener('keydown', onKey)
    }
  }, [sceneId])

  function addRect() {
    if (viewOnly) return
    const rect = new fabric.Rect({
      left: 50, top: 50, width: 140, height: 90,
      fill: '#E5E7EB', stroke: '#9CA3AF', strokeWidth: 1
    })
    fabricRef.current.add(rect)
    fabricRef.current.setActiveObject(rect)
  }

  function addCircle() {
    if (viewOnly) return
    const circ = new fabric.Circle({
      left: 120, top: 120, radius: 40,
      fill: '#E0E7FF', stroke: '#6366F1', strokeWidth: 1
    })
    fabricRef.current.add(circ)
    fabricRef.current.setActiveObject(circ)
  }

  function addText() {
    if (viewOnly) return
    const txt = new fabric.IText('Double-click to edit', { left: 150, top: 150, fontSize: 20 })
    fabricRef.current.add(txt)
    fabricRef.current.setActiveObject(txt)
  }

  function togglePen() {
    if (viewOnly) return
    const c = fabricRef.current
    setPenMode(prev => {
      const next = !prev
      c.isDrawingMode = next
      c.freeDrawingBrush.width = 3
      return next
    })
  }

  function exportPNG() {
    const data = fabricRef.current.toDataURL({ format: 'png', multiplier: 2 })
    const a = document.createElement('a')
    a.href = data
    a.download = `canvas-${sceneId}.png`
    a.click()
  }

  function exportSVG() {
    const svg = fabricRef.current.toSVG()
    const blob = new Blob([svg], { type: 'image/svg+xml' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `canvas-${sceneId}.svg`
    a.click()
    URL.revokeObjectURL(url)
  }

  function copyLink() {
    navigator.clipboard.writeText(window.location.href)
  }

  return (
    <div>
      <div className="controls" style={{ marginBottom: 8 }}>
        <div style={{ display: 'flex', gap: 8 }}>
          <button onClick={addRect} disabled={viewOnly}>Add Rect</button>
          <button onClick={addCircle} disabled={viewOnly}>Add Circle</button>
          <button onClick={addText} disabled={viewOnly}>Add Text</button>
          <button onClick={togglePen} disabled={viewOnly}>{isPenMode ? 'Disable Pen' : 'Pen'}</button>
          <div style={{ width: 16 }} />
          <button onClick={exportPNG}>Export PNG</button>
          <button onClick={exportSVG}>Export SVG</button>
          <button onClick={copyLink}>Share</button>
        </div>
        <div style={{ marginLeft: 'auto' }}>
          <small className="note">
            Scene: <strong>{sceneId}</strong> {viewOnly ? '(view only)' : ''}
          </small>
        </div>
      </div>

      <div className="canvas-wrap">
        <canvas ref={canvasRef} width={1200} height={720} />
      </div>
    </div>
  )
}
