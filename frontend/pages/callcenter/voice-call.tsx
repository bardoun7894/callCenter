'use client'

import Head from 'next/head'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import { Room, RoomEvent } from 'livekit-client'

// API Configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_CALLCENTER_API || process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8088'
const LIVEKIT_URL = process.env.NEXT_PUBLIC_LIVEKIT_URL || 'wss://tavus-agent-project-i82x78jc.livekit.cloud'

console.log(`🌐 API Base URL: ${API_BASE_URL}`)
console.log(`🎙️ LiveKit URL: ${LIVEKIT_URL}`)

export default function VoiceCallPage() {
  const router = useRouter()
  const { room: roomParam, user } = router.query
  const [room, setRoom] = useState<Room | null>(null)
  const [token, setToken] = useState<string | null>(null)
  const [isConnected, setIsConnected] = useState(false)
  const [isConnecting, setIsConnecting] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [agentStatus, setAgentStatus] = useState<string>('Ready to connect')
  const [transcripts, setTranscripts] = useState<Array<{role: string, text: string}>>([])
  const [error, setError] = useState<string | null>(null)
  const [callStarted, setCallStarted] = useState(false)

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (room) {
        console.log('🔌 Disconnecting from room...')
        room.disconnect()
      }
    }
  }, [room])

  const startCall = async () => {
    if (!roomParam || !user) {
      setError('Missing room or user information')
      return
    }

    setCallStarted(true)
    initializeCall()
  }

  const initializeCall = async () => {
    try {
      setIsConnecting(true)
      setError(null)
      setAgentStatus('Requesting microphone access...')

      // Step 1: Request user interaction for AudioContext (required by browsers)
      console.log('🎙️ Requesting microphone access...')
      try {
        await navigator.mediaDevices.getUserMedia({ audio: true })
        console.log('✅ Microphone access granted')
      } catch (micError) {
        console.error('❌ Microphone access denied:', micError)
        throw new Error('Microphone access is required for voice calls')
      }

      // Step 2: Get LiveKit token
      console.log('🔑 Requesting LiveKit token...')
      const tokenResponse = await fetch(`${API_BASE_URL}/api/room/token`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          room_name: roomParam,
          participant_name: user || 'Customer',
          participant_identity: `user-${Date.now()}`
        })
      })

      if (!tokenResponse.ok) {
        throw new Error(`Failed to get token: ${tokenResponse.status}`)
      }

      const tokenData = await tokenResponse.json()
      console.log('✅ Token received')
      setToken(tokenData.token)

      // Step 3: Connect to LiveKit room
      console.log('🔌 Connecting to LiveKit room...')
      const newRoom = new Room({
        adaptiveStream: true,
        dynacast: true,
        audioCaptureDefaults: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true
        }
      })

      // Set up room event listeners
      newRoom.on(RoomEvent.Connected, () => {
        console.log('✅ Connected to room')
        setIsConnected(true)
        setIsConnecting(false)
        setAgentStatus('Connected - Dispatching AI agent...')
      })

      newRoom.on(RoomEvent.Disconnected, () => {
        console.log('❌ Disconnected from room')
        setIsConnected(false)
        setAgentStatus('Disconnected')
      })

      newRoom.on(RoomEvent.ParticipantConnected, (participant) => {
        console.log(`👤 Participant connected: ${participant.identity}`)
        if (participant.identity.includes('agent')) {
          setAgentStatus('AI Agent joined the call')
        }
      })

      newRoom.on(RoomEvent.DataReceived, (payload, participant) => {
        const decoder = new TextDecoder()
        const data = JSON.parse(decoder.decode(payload))
        console.log('📨 Data received:', data)

        if (data.type === 'transcript') {
          setTranscripts(prev => [...prev, { role: data.role, text: data.text }])
        }
      })

      // Connect to room
      await newRoom.connect(LIVEKIT_URL, tokenData.token)
      setRoom(newRoom)
      console.log('✅ Room connection established')

      // Step 3: Dispatch AI agent to join the room
      console.log('🤖 Dispatching AI agent...')
      const dispatchResponse = await fetch(`${API_BASE_URL}/api/dispatch-agent`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          room_name: roomParam,
          user_name: user || 'Customer',
          language: 'ar'
        })
      })

      if (!dispatchResponse.ok) {
        console.error('⚠️ Failed to dispatch agent, but connection is live')
      } else {
        console.log('✅ AI agent dispatched successfully')
        setAgentStatus('AI Agent is joining...')
      }

    } catch (err: any) {
      console.error('❌ Failed to initialize call:', err)
      setError(err.message || 'Failed to connect to call')
      setIsConnecting(false)
    }
  }

  const toggleMute = async () => {
    if (!room) return

    const micEnabled = room.localParticipant.isMicrophoneEnabled
    await room.localParticipant.setMicrophoneEnabled(!micEnabled)
    setIsMuted(!micEnabled)
    console.log(`🎤 Microphone ${!micEnabled ? 'muted' : 'unmuted'}`)
  }

  const endCall = () => {
    if (room) {
      room.disconnect()
      setRoom(null)
      setIsConnected(false)
    }
    router.push('/callcenter')
  }

  return (
    <>
      <Head>
        <title>Voice Call - Call Center</title>
        <meta name="description" content="AI-powered voice call" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 flex items-center justify-center p-6">
        <div className="max-w-2xl w-full">
          {/* Call Status Card */}
          <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 shadow-2xl">
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold text-white mb-2">Voice Call</h1>
              <p className="text-gray-300">Room: {roomParam}</p>
            </div>

            {/* Status Indicator */}
            <div className="flex items-center justify-center mb-8">
              <div className={`w-4 h-4 rounded-full mr-3 ${
                isConnected ? 'bg-green-500 animate-pulse' :
                isConnecting ? 'bg-yellow-500 animate-pulse' :
                'bg-red-500'
              }`} />
              <span className="text-white text-lg">{agentStatus}</span>
            </div>

            {/* Error Display */}
            {error && (
              <div className="mb-6 p-4 bg-red-500/20 border border-red-500/50 rounded-lg">
                <p className="text-red-200 text-sm">{error}</p>
              </div>
            )}

            {/* Connecting State */}
            {isConnecting && !error && (
              <div className="mb-6 text-center">
                <div className="inline-block w-8 h-8 border-4 border-white/30 border-t-white rounded-full animate-spin mb-3" />
                <p className="text-gray-300">Connecting to voice call...</p>
              </div>
            )}

            {/* Transcripts */}
            {transcripts.length > 0 && (
              <div className="mb-6 max-h-64 overflow-y-auto bg-black/20 rounded-lg p-4">
                <h3 className="text-white font-semibold mb-3">Conversation</h3>
                {transcripts.map((t, i) => (
                  <div key={i} className={`mb-2 ${t.role === 'user' ? 'text-blue-300' : 'text-green-300'}`}>
                    <span className="font-semibold">{t.role === 'user' ? 'You' : 'Agent'}:</span> {t.text}
                  </div>
                ))}
              </div>
            )}

            {/* Control Buttons */}
            <div className="flex justify-center gap-4">
              {isConnected && (
                <button
                  onClick={toggleMute}
                  className={`px-8 py-4 rounded-full font-semibold transition-all ${
                    isMuted
                      ? 'bg-red-500 hover:bg-red-600 text-white'
                      : 'bg-blue-500 hover:bg-blue-600 text-white'
                  }`}
                >
                  {isMuted ? '🔇 Unmute' : '🎤 Mute'}
                </button>
              )}

              <button
                onClick={endCall}
                className="px-8 py-4 bg-red-500 hover:bg-red-600 text-white rounded-full font-semibold transition-all"
              >
                📞 End Call
              </button>
            </div>

            {/* Start Call Button */}
            {!callStarted && !isConnecting && !isConnected && roomParam && user && (
              <div className="mt-6 text-center">
                <button
                  onClick={startCall}
                  className="px-12 py-4 bg-green-500 hover:bg-green-600 text-white rounded-full font-bold text-lg transition-all shadow-lg hover:shadow-xl"
                >
                  🎙️ Start Voice Call
                </button>
                <p className="mt-4 text-gray-300 text-sm">Click to connect and enable microphone</p>
              </div>
            )}

            {/* Instructions */}
            {!isConnected && !isConnecting && !error && !roomParam && (
              <div className="mt-6 text-center text-gray-300 text-sm">
                <p>Waiting for room parameters to initialize the call...</p>
              </div>
            )}

            {isConnected && (
              <div className="mt-6 text-center text-gray-300 text-sm">
                <p>🎙️ Speak naturally - the AI agent is listening</p>
                <p className="mt-2">Say keywords like "sales" (مبيعات) or "complaint" (شكوى) to be transferred</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  )
}
