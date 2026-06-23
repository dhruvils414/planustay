/**
 * Client for the "connector" service — the small backend that sits between this
 * (browser / mobile) app and the private Travellez + AgentCore backends.
 *
 * The connector keeps the Travellez token server-side; this app only ever holds
 * an opaque session id. See Travellez/connector/main.py.
 */

import type { AiFlight } from '../types'

const BASE =
  process.env.NEXT_PUBLIC_CONNECTOR_URL?.replace(/\/$/, '') || 'http://localhost:8000'

const SESSION_KEY = 'pus_session_id'
const USER_KEY = 'pus_user'

export interface SessionUser {
  full_name: string
  email: string
  company_name: string
  currency: string
}

export interface ChatEvent {
  type: 'text' | 'tool_start' | 'tool_end' | 'flights' | 'error' | 'done'
  data?: string
  tool_name?: string
  input?: string
  output?: string
  message?: string
  items?: AiFlight[]
  total?: number
}

export function getSessionId(): string | null {
  if (typeof window === 'undefined') return null
  return window.sessionStorage.getItem(SESSION_KEY)
}

export function getUser(): SessionUser | null {
  if (typeof window === 'undefined') return null
  const raw = window.sessionStorage.getItem(USER_KEY)
  return raw ? (JSON.parse(raw) as SessionUser) : null
}

export function logout(): void {
  if (typeof window === 'undefined') return
  window.sessionStorage.removeItem(SESSION_KEY)
  window.sessionStorage.removeItem(USER_KEY)
}

/** Clear the dead session and tell the app to show the login screen again. */
function notifyUnauthorized(): void {
  logout()
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event('pus:unauthorized'))
  }
}

/** Log in with Travellez credentials via the connector. Throws on failure. */
export async function login(email: string, password: string): Promise<SessionUser> {
  const res = await fetch(`${BASE}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  })
  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error(err.detail || `Login failed (${res.status})`)
  }
  const data = (await res.json()) as { session_id: string; user: SessionUser }
  window.sessionStorage.setItem(SESSION_KEY, data.session_id)
  window.sessionStorage.setItem(USER_KEY, JSON.stringify(data.user))
  return data.user
}

/**
 * Send a chat message to the AI brain (via the connector) and stream the reply.
 *
 * `onEvent` fires for every event as it arrives (text tokens, tool steps).
 * Resolves with the full assistant text once the stream completes.
 */
export async function streamChat(
  message: string,
  onEvent?: (event: ChatEvent) => void,
): Promise<string> {
  const sessionId = getSessionId()
  if (!sessionId) {
    notifyUnauthorized()
    throw new Error('Your session expired — please sign in again.')
  }

  const res = await fetch(`${BASE}/api/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-Session-Id': sessionId },
    body: JSON.stringify({ message }),
  })
  if (res.status === 401) {
    notifyUnauthorized()
    throw new Error('Your session expired — please sign in again.')
  }
  if (!res.ok || !res.body) {
    const err = await res.json().catch(() => ({}))
    throw new Error(err.detail || `Chat failed (${res.status})`)
  }

  const reader = res.body.getReader()
  const decoder = new TextDecoder()
  let buffer = ''
  let full = ''

  for (;;) {
    const { done, value } = await reader.read()
    if (done) break
    buffer += decoder.decode(value, { stream: true })

    // Server-Sent Events are separated by a blank line.
    const chunks = buffer.split('\n\n')
    buffer = chunks.pop() || ''
    for (const chunk of chunks) {
      const line = chunk.trim()
      if (!line.startsWith('data:')) continue
      const payload = line.slice(5).trim()
      if (!payload) continue
      let event: ChatEvent
      try {
        event = JSON.parse(payload) as ChatEvent
      } catch {
        continue
      }
      if (event.type === 'text' && event.data) full += event.data
      if (event.type === 'error' && event.message) {
        throw new Error(event.message)
      }
      onEvent?.(event)
    }
  }

  return full
}
