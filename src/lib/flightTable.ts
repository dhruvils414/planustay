/**
 * Parse a results Markdown table (flights / hotels / cars) out of the
 * assistant's text so we can render it as selectable cards in the trip canvas.
 *
 * Format-tolerant: cells are keyed by their column header, and the result type
 * is inferred from the headers, so column order/naming can vary.
 */

export type ResultType = 'flight' | 'hotel' | 'car' | 'unknown'

export interface ParsedResultTable {
  type: ResultType
  before: string
  after: string
  headers: string[]
  rows: Record<string, string>[]
}

function splitRow(line: string): string[] {
  const parts = line.split('|').map((s) => s.trim())
  if (parts.length && parts[0] === '') parts.shift()
  if (parts.length && parts[parts.length - 1] === '') parts.pop()
  return parts
}

const isSeparator = (line: string) =>
  /\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?/.test(line)

export function classify(headers: string[]): ResultType {
  const h = headers.join(' ').toLowerCase()
  if (h.includes('airline') || h.includes('flight')) return 'flight'
  if (
    h.includes('hotel') ||
    h.includes('stay') ||
    h.includes('property') ||
    h.includes('night') ||
    h.includes('room')
  )
    return 'hotel'
  if (h.includes('car') || h.includes('vehicle') || h.includes('vendor') || h.includes('rental'))
    return 'car'
  return 'unknown'
}

export function parseResultTable(md: string): ParsedResultTable | null {
  const lines = md.split('\n')

  let start = -1
  for (let i = 0; i < lines.length - 1; i++) {
    if (lines[i].includes('|') && lines[i + 1].includes('|') && isSeparator(lines[i + 1])) {
      start = i
      break
    }
  }
  if (start < 0) return null

  const headers = splitRow(lines[start])
  const headerText = headers.join(' ').toLowerCase()
  const type = classify(headers)
  // Only treat it as a result table if it has a price column and a known type.
  if (type === 'unknown' || !headerText.includes('price')) return null

  let end = start + 2
  const rows: Record<string, string>[] = []
  while (end < lines.length && lines[end].includes('|')) {
    const cells = splitRow(lines[end])
    if (cells.length >= 2) {
      const row: Record<string, string> = {}
      headers.forEach((h, idx) => {
        row[h] = cells[idx] ?? ''
      })
      rows.push(row)
    }
    end++
  }

  if (!rows.length) return null

  return {
    type,
    before: lines.slice(0, start).join('\n').trim(),
    after: lines.slice(end).join('\n').trim(),
    headers,
    rows,
  }
}

/** Find a value in a row by trying several possible column-header names. */
export function cell(row: Record<string, string>, ...names: string[]): string {
  const keys = Object.keys(row)
  for (const name of names) {
    const k = keys.find((key) => key.toLowerCase().includes(name.toLowerCase()))
    if (k && row[k]) return row[k]
  }
  return ''
}

/** Pull a numeric price out of a price cell like "$405.98" or "USD 405.98". */
export function priceNumber(s: string): number {
  return parseFloat(s.replace(/[^0-9.]/g, '')) || 0
}
