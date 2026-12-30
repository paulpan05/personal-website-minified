import type { KeyboardEvent } from 'react'

/**
 * Arrow-key navigation for ARIA tablists (F-67). Tabs use roving
 * tabindex (selected tab 0, others -1); ArrowLeft/ArrowRight move
 * and activate, Home/End jump to the ends — the WAI-ARIA tabs
 * pattern with automatic activation. Attach to the tablist element.
 */
export function onTabListKeyDown(event: KeyboardEvent<HTMLElement>) {
  const keys = ['ArrowLeft', 'ArrowRight', 'Home', 'End']
  if (!keys.includes(event.key)) return
  const tabs = Array.from(
    event.currentTarget.querySelectorAll<HTMLElement>('[role="tab"]'),
  ).filter((tab) => !tab.hasAttribute('disabled'))
  if (tabs.length === 0) return
  const current = tabs.indexOf(document.activeElement as HTMLElement)
  if (current < 0) return
  event.preventDefault()
  const next =
    event.key === 'Home'
      ? 0
      : event.key === 'End'
        ? tabs.length - 1
        : (current + (event.key === 'ArrowRight' ? 1 : -1) + tabs.length) %
          tabs.length
  tabs[next].focus()
  tabs[next].click()
}
