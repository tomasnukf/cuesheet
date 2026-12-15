export function formatTime(totalSeconds) {
  const all = Math.max(0, Math.round(totalSeconds))
  const hours = Math.floor(all / 3600)
  const minutes = Math.floor((all % 3600) / 60)
  const seconds = all % 60
  const ss = String(seconds).padStart(2, '0')

  if (hours > 0) {
    return `${hours}:${String(minutes).padStart(2, '0')}:${ss}`
  }
  return `${minutes}:${ss}`
}

export function plural(count, one, few, many) {
  if (count === 1) return one
  if (count >= 2 && count <= 4) return few
  return many
}

export function createId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7)
}
