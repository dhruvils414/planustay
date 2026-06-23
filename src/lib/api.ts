import type { AiFlight, BookingMode, CrewMember, Message } from '../types'
import { uid } from './assistant'
import { streamChat } from './connector'
import { avatarColors } from '../components/InviteModal'

/**
 * Client-side data layer. The app runs entirely in the browser so it deploys as
 * a static Next.js site (Vercel/Netlify) with nothing to host.
 *
 * These functions are intentionally async and isolated so you can later swap the
 * bodies for `fetch()` calls to Next.js Route Handlers (`app/api/*`) or an LLM
 * backend — no component changes required.
 */

/**
 * Generate the assistant's reply to a chat message.
 *
 * Calls the real AI (Travellez AgentCore brain) through the connector and
 * returns the full reply as a single assistant message. `mode` is currently
 * unused by the backend but kept for API compatibility.
 */
export async function sendChat(message: string, _mode: BookingMode): Promise<Message[]> {
  try {
    let flights: AiFlight[] | undefined
    let total: number | undefined
    const text = await streamChat(message, (event) => {
      if (event.type === 'flights' && event.items?.length) {
        flights = event.items
        total = event.total
      }
    })
    const msg: Message = {
      id: uid(),
      role: 'assistant',
      text: text.trim() || "I didn't get a response — please try again.",
      ts: Date.now(),
    }
    if (flights?.length) {
      msg.attachment = { kind: 'flightResults', items: flights, total }
    }
    return [msg]
  } catch (err) {
    const reason = err instanceof Error ? err.message : 'Something went wrong.'
    return [
      {
        id: uid(),
        role: 'assistant',
        text: `⚠️ ${reason}`,
        ts: Date.now(),
      },
    ]
  }
}

/** Add a person to a trip and return the new member record. */
export async function inviteMember(
  _tripId: string,
  email: string,
  role: string,
  index: number,
): Promise<CrewMember> {
  const name = email
    .split('@')[0]
    .split(/[._]/)
    .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
    .join(' ')
  return {
    id: `inv_${index}_${email}`,
    name,
    email,
    role,
    avatarColor: avatarColors[index % avatarColors.length],
    status: 'invited',
    arrival: null,
  }
}
