export function scrollToId(id) {
  const el = document.getElementById(id)
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    history.replaceState(null, '', `#${id}`)
  }
}
export function handleAnchor(e, id, after) {
  e.preventDefault()
  scrollToId(id)
  if (after) after()
}
