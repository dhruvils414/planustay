import type { BookingMode, CrewMember, Message } from '../types'
import { respond } from './assistant'
import { avatarColors } from '../components/InviteModal'

/**
 * Client-side data layer. The app runs entirely in the browser so it deploys as
 * a static Next.js site (Vercel/Netlify) with nothing to host.
 *
 * These functions are intentionally async and isolated so you can later swap the
 * bodies for `fetch()` calls to Next.js Route Handlers (`app/api/*`) or an LLM
 * backend — no component changes required.
 */

/** Generate the assistant's reply to a chat message. */
export async function sendChat(message: string, mode: BookingMode): Promise<Message[]> {
  return respond(message, mode)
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
