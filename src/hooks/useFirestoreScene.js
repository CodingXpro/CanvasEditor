import { useEffect, useRef } from 'react'
import { doc, setDoc, onSnapshot, getDoc, serverTimestamp } from 'firebase/firestore'
import { db } from '../lib/firebase'

// useFirestoreScene(sceneId, clientId, onRemoteLoad)
export function useFirestoreScene(sceneId, clientId, onRemoteLoad) {
  const sceneRef = doc(db, 'scenes', sceneId)
  const unsubRef = useRef(null)

  async function loadOnce() {
    try {
      const snap = await getDoc(sceneRef)
      if (snap.exists()) {
        const data = snap.data()
        onRemoteLoad(data.json || null, data.updatedBy)
      } else {
        // initialize doc
        await setDoc(sceneRef, { json: null, updatedAt: serverTimestamp(), updatedBy: null })
      }
    } catch (err) {
      console.error('loadOnce error', err)
    }
  }

  useEffect(() => {
    if (!sceneId) return
    loadOnce()
    unsubRef.current = onSnapshot(sceneRef, (snap) => {
      if (!snap.exists()) return
      const d = snap.data()
      onRemoteLoad(d.json || null, d.updatedBy)
    })

    return () => {
      if (unsubRef.current) unsubRef.current()
    }
  }, [sceneId])

  async function save(json) {
    try {
      await setDoc(sceneRef, { json, updatedAt: serverTimestamp(), updatedBy: clientId }, { merge: true })
    } catch (err) {
      console.error('save error', err)
    }
  }

  return { save }
}
