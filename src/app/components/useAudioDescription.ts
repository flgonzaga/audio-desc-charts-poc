'use client'

import { useState, useCallback } from 'react'

export type SpeechState = 'idle' | 'speaking' | 'paused'

export function useAudioDescription() {
  const [state, setState] = useState<SpeechState>('idle')

  const speak = useCallback((text: string) => {
    if (!('speechSynthesis' in window)) {
      alert('Seu navegador não suporta síntese de fala.')
      return
    }

    window.speechSynthesis.cancel()

    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = 'pt-BR'
    utterance.rate = 1.0

    utterance.onstart = () => setState('speaking')
    utterance.onend = () => setState('idle')
    utterance.onerror = () => setState('idle')
    utterance.onpause = () => setState('paused')
    utterance.onresume = () => setState('speaking')

    window.speechSynthesis.speak(utterance)
  }, [])

  const stop = useCallback(() => {
    window.speechSynthesis.cancel()
    setState('idle')
  }, [])

  return { state, speak, stop }
}
