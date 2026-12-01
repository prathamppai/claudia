import { useState, useRef, useEffect } from 'react'
import './App.css'
import Header from './components/Header'
import CharacterDisplay from './components/CharacterDisplay'
import CharacterInfo from './components/CharacterInfo'
import ChatPanel from './components/ChatPanel'
import MessageInput from './components/MessageInput'
import SystemStatus from './components/SystemStatus'
import { generateASCIIArt } from './utils/asciiArt'
import { INITIAL_MESSAGES } from './data/messages'

function App() {
  const [messages, setMessages] = useState(INITIAL_MESSAGES)
  const [isOnline, setIsOnline] = useState(true)
  const [systemStats, setSystemStats] = useState({
    cpu: 12,
    memory: 34,
    network: 56,
    latency: 8
  })
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = (content) => {
    if (!content.trim()) return

    const userMessage = {
      id: Date.now(),
      role: 'user',
      content: content.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }

    setMessages(prev => [...prev, userMessage])

    setTimeout(() => {
      const aiMessage = {
        id: Date.now() + 1,
        role: 'assistant',
        content: `SYSTEM: Message received. Processing query through neural pathways... [SIMULATED RESPONSE]`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
      setMessages(prev => [...prev, aiMessage])
    }, 800)
  }

  useEffect(() => {
    const interval = setInterval(() => {
      setSystemStats(prev => ({
        cpu: Math.max(5, Math.min(95, prev.cpu + (Math.random() - 0.5) * 10)),
        memory: Math.max(10, Math.min(90, prev.memory + (Math.random() - 0.5) * 5)),
        network: Math.max(5, Math.min(95, prev.network + (Math.random() - 0.5) * 15)),
        latency: Math.max(1, Math.min(50, prev.latency + (Math.random() - 0.5) * 8))
      }))
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        document.activeElement?.blur()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  return (
    <div className="app">
      <div className="bg-effects">
        <div className="grid-overlay" />
        <div className="scanline" />
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />
      </div>

      <Header
        title="CLAUDIA"
        subtitle="NEURAL INTERFACE v3.7.2"
        isOnline={isOnline}
        onToggleOnline={setIsOnline}
      />

      <main className="main-content">
        <div className="left-column">
          <CharacterDisplay />
          <CharacterInfo />
        </div>

        <div className="right-column">
          <ChatPanel
            messages={messages}
            messagesEndRef={messagesEndRef}
          />
          <MessageInput
            onSend={handleSendMessage}
            disabled={!isOnline}
          />
        </div>
      </main>

      <SystemStatus stats={systemStats} />
    </div>
  )
}

export default App