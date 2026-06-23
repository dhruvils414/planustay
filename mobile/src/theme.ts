export const colors = {
  brand: '#4f46e5',
  brand600: '#4f46e5',
  brand700: '#4338ca',
  brand50: '#eef2ff',
  brand100: '#e0e7ff',
  violet: '#7c3aed',

  bg: '#f8fafc',
  card: '#ffffff',

  text: '#0f172a',
  sub: '#475569',
  muted: '#94a3b8',
  border: '#e2e8f0',
  slate100: '#f1f5f9',
  slate200: '#e2e8f0',

  emerald: '#10b981',
  emerald50: '#ecfdf5',
  emerald700: '#047857',
  amber: '#f59e0b',
  amber50: '#fffbeb',
  amber700: '#b45309',
  rose: '#f43f5e',
  rose50: '#fff1f2',
  rose700: '#be123c',
  sky: '#0ea5e9',
  sky50: '#f0f9ff',
  sky700: '#0369a1',
}

const avatarHex: Record<string, string> = {
  'bg-rose-500': '#f43f5e',
  'bg-amber-500': '#f59e0b',
  'bg-emerald-500': '#10b981',
  'bg-sky-500': '#0ea5e9',
  'bg-violet-500': '#8b5cf6',
  'bg-teal-500': '#14b8a6',
  'bg-indigo-500': '#6366f1',
  'bg-pink-500': '#ec4899',
  'bg-orange-500': '#f97316',
  'bg-cyan-500': '#06b6d4',
  'bg-lime-500': '#84cc16',
}

export const colorFor = (cls: string) => avatarHex[cls] ?? colors.brand

export const initials = (name: string) =>
  name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)

export const shadow = {
  shadowColor: '#0f172a',
  shadowOpacity: 0.06,
  shadowRadius: 10,
  shadowOffset: { width: 0, height: 4 },
  elevation: 2,
}
