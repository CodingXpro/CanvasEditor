import React, { useEffect } from 'react'
import { useParams, useNavigate, useLocation } from 'react-router-dom'
import { nanoid } from 'nanoid'
import CanvasEditor from './components/CanvasEditor'

export default function App(){
  const params = useParams()
  const nav = useNavigate()
  const location = useLocation()

  // landing behaviour: if path is just '/', generate an id and redirect
  useEffect(() => {
    if (!params.id && location.pathname === '/'){
      const id = nanoid(12)
      nav(`/canvas/${id}`, { replace: true })
    }
  }, [])

  const viewOnly = new URLSearchParams(location.search).get('viewOnly') === 'true'
  const sceneId = params.id || null

  if (!sceneId) return <div className="app">Creating canvas…</div>

  return (
    <div className="app">
      <div className="header">
        <h2>Stateless 2D Editor</h2>
        <div className="controls">
          <small className="note">No login — shareable public links</small>
        </div>
      </div>

      <CanvasEditor sceneId={sceneId} viewOnly={viewOnly} />

      <div style={{marginTop:12}}>
        <small className="note">Tip: copy the page URL to share. To open read-only, append <code>?viewOnly=true</code>.</small>
      </div>
    </div>
  )
}
