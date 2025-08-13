import React from 'react'

export default function Toolbar({ onAddRect, onAddCircle, onAddText, onTogglePen, viewOnly, onExportPNG, onExportSVG, onCopyLink }) {
  return (
    <div className="toolbar">
      <button onClick={onAddRect} disabled={viewOnly}>Add Rect</button>
      <button onClick={onAddCircle} disabled={viewOnly}>Add Circle</button>
      <button onClick={onAddText} disabled={viewOnly}>Add Text</button>
      <button onClick={onTogglePen} disabled={viewOnly}>Pen</button>
      <div style={{width:12}} />
      <button onClick={onExportPNG}>Export PNG</button>
      <button onClick={onExportSVG}>Export SVG</button>
      <button onClick={onCopyLink}>Share</button>
    </div>
  )
}
