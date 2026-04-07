'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useRAG } from '@/app/hooks/useRAG'


const SUGGESTIONS = [
  'Welche Projekte hast du gebaut?',
  'Was sind deine Kernkompetenzen?',
  'Bist du aktuell verfügbar?',
  'Erzähl mir von deinem RAG-Projekt.',
]

export default function ChatWidget() {
  const [open, setOpen] = useState(false)
  const { messages: ragMessages, isLoading, error, query, reset } = useRAG({
    topK: 4,
    similarityThreshold: 0.3
  })
  
  const [input, setInput] = useState('')
  const messagesRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)

  const now = () => new Date().toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' })

  // Automatischer Scroll zum Ende
  useEffect(() => {
    if (messagesRef.current) {
      messagesRef.current.scrollTop = messagesRef.current.scrollHeight
    }
  }, [ragMessages, isLoading])

  // Fokus auf Input beim Öffnen
  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 400)
  }, [open])

  const handleSend = async (text: string) => {
    if (!text.trim() || isLoading) return
    setInput('')
    await query(text)
  }

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) { 
      e.preventDefault()
      handleSend(input) 
    }
  }

  return (
    <>
      {/* Floating Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setOpen(o => !o)}
        className="fixed cursor-pointer bottom-8 right-8 z-50 w-14 h-14 rounded-full flex items-center justify-center shadow-[0_8px_40px_rgba(0,212,255,0.5)] pulse-glow"
        style={{ background: 'linear-gradient(135deg, #00D4FF, #7B2FFF)' }}
      >
        <AnimatePresence mode="wait">
          {open ? (
            <motion.svg key="x" width="20" height="20" viewBox="0 0 24 24" fill="none"
              initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
              <path d="M18 6L6 18M6 6l12 12" stroke="#000" strokeWidth="2.5" strokeLinecap="round"/>
            </motion.svg>
          ) : (
            <motion.svg key="chat" width="22" height="22" viewBox="0 0 24 24" fill="none"
              initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.8, opacity: 0 }}>
              <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" stroke="#000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </motion.svg>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Chat Panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.88, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.88, y: 20 }}
            transition={{ type: 'spring', stiffness: 300, damping: 28 }}
            className="fixed  bottom-28 right-8 z-50 w-[380px] h-[560px] rounded-2xl flex flex-col overflow-hidden"
            style={{
              background: 'rgba(7,11,24,0.97)',
              backdropFilter: 'blur(32px)',
              border: '1px solid rgba(0,212,255,0.15)',
              boxShadow: '0 32px 80px rgba(0,0,0,0.7)',
            }}
          >
            {/* Header */}
            <div className="flex items-center gap-3 px-5 py-4 flex-shrink-0" style={{ borderBottom: '1px solid rgba(0,212,255,0.08)' }}>
              <div className="w-9 h-9 rounded-full flex items-center justify-center text-lg flex-shrink-0"
                style={{ background: 'linear-gradient(135deg, #00D4FF, #7B2FFF)', boxShadow: '0 0 20px rgba(0,212,255,0.4)' }}>
                🤖
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-display font-bold text-sm text-white">Portfolio AI</div>
                <div className="flex items-center gap-1.5 text-[10px]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#4ade80] animate-pulse" />
                  <span className="text-[#4ade80]">RAG-gestützt · Aktiv</span>
                </div>
              </div>
              <button onClick={() => setOpen(false)} className="text-[#4A5C7A] hover:text-white transition-colors text-lg">×</button>
            </div>

            {/* Messages Area */}
            <div ref={messagesRef} className="flex-1 overflow-y-auto p-4 space-y-4 scroll-hide">
              {/* Begrüßung (falls keine Nachrichten da sind) */}
              {ragMessages.length === 0 && (
                <div className="flex flex-col items-start">
                  <div className="px-4 py-2.5 rounded-2xl text-sm bg-[rgba(255,255,255,0.04)] border border-[rgba(0,212,255,0.08)] text-white/90 rounded-bl-none">
                    Hallo! 👋 Ich bin Rusty&apos;s KI-Assistent. Frag mich gerne nach seinen Projekten, Skills oder seiner Verfügbarkeit!
                  </div>
                </div>
              )}

              {ragMessages.map((msg, idx) => (
                <div key={idx} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                  <div
                    className="px-4 py-2.5 rounded-2xl text-sm leading-relaxed max-w-[85%]"
                    style={msg.role === 'user'
                      ? { background: 'linear-gradient(135deg, rgba(0,212,255,0.18), rgba(123,47,255,0.18))', border: '1px solid rgba(0,212,255,0.2)', borderRadius: '16px 4px 16px 16px' }
                      : { background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(0,212,255,0.08)', borderRadius: '4px 16px 16px 16px' }
                    }
                  >
                    <span className="text-white/90">{msg.content}</span>
                  </div>
                  <span className="text-[10px] text-[#2A3A5A] mt-1 px-1">{now()}</span>
                </div>
              ))}

              {/* Ladeanimation */}
              {isLoading && (
                <div className="flex items-start">
                  <div className="px-4 py-3 rounded-2xl flex gap-1.5 bg-[rgba(255,255,255,0.04)] border border-[rgba(0,212,255,0.08)] rounded-bl-none">
                    {[0, 1, 2].map(i => (
                      <span key={i} className="w-1.5 h-1.5 rounded-full bg-[#00D4FF]"
                        style={{ animation: `typing 1.2s ${i * 0.2}s ease-in-out infinite` }} />
                    ))}
                  </div>
                </div>
              )}

              {/* Error State */}
              {error && (
                <div className="text-center text-xs text-red-400/80 px-4">
                  Fehler beim Abrufen der Daten. Bitte versuche es erneut.
                </div>
              )}
            </div>

            {/* Suggestions */}
            {ragMessages.length <= 1 && !isLoading && (
              <div className="px-4 pb-2 flex gap-2 overflow-x-auto scroll-hide flex-shrink-0">
                {SUGGESTIONS.map(s => (
                  <button key={s} onClick={() => handleSend(s)}
                    className="whitespace-nowrap text-[11px] px-3 py-1.5 rounded-full text-[#00D4FF] hover:text-white transition-all"
                    style={{ background: 'rgba(0,212,255,0.06)', border: '1px solid rgba(0,212,255,0.12)' }}>
                    {s}
                  </button>
                ))}
              </div>
            )}

            {/* Input Area */}
            <div className="px-4 pb-4 flex-shrink-0" style={{ borderTop: '1px solid rgba(0,212,255,0.08)', paddingTop: '12px' }}>
              <div className="flex gap-2 items-end">
                <textarea
                  ref={inputRef}
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={handleKey}
                  placeholder="Frag mich etwas..."
                  rows={1}
                  disabled={isLoading}
                  className="flex-1 resize-none outline-none text-sm text-white placeholder-[#2A3A5A] rounded-xl px-4 py-2.5 font-mono"
                  style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(0,212,255,0.12)', minHeight: '40px', maxHeight: '100px' }}
                />
                <button
                  onClick={() => handleSend(input)}
                  disabled={isLoading || !input.trim()}
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-all disabled:opacity-30 hover:scale-105"
                  style={{ background: 'linear-gradient(135deg, #00D4FF, #7B2FFF)' }}
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="#000">
                    <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
                  </svg>
                </button>
              </div>
              <p className="text-[10px] text-[#2A3A5A] text-center mt-2">Powered by RAG · Peguy Rusty Kana Donwoung</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx>{`
        @keyframes typing {
          0%, 100% { opacity: 0.3; transform: translateY(0) }
          50% { opacity: 1; transform: translateY(-4px) }
        }
        .scroll-hide::-webkit-scrollbar { display: none; }
        .scroll-hide { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </>
  )
}