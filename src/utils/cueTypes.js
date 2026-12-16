export const cueTypes = [
  { id: 'color', label: 'Farba' },
  { id: 'move', label: 'Pohyb' },
  { id: 'strobe', label: 'Strobo' },
  { id: 'blackout', label: 'Blackout' },
  { id: 'effect', label: 'Efekt' },
  { id: 'other', label: 'Iné' },
]

export function cueTypeLabel(id) {
  const type = cueTypes.find((item) => item.id === id)
  return type ? type.label : 'Iné'
}
