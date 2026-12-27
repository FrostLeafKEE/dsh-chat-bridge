/** Version-scoped additions for native chrome holes that do not expose a Slot. */
import type { Context } from '@deepseek-ai/cordis'
import type {} from '@deepseek-ai/dsh-client-ui-sidebar/client'
import type {} from '@deepseek-ai/dsh-client-ui-layout/client'
import type { ChatBridgeController } from './state/controller'
import { NS } from './locales'
import { installFixedModeSwitch } from './fixed-mode-switch'

/** Observe the shared panel seat. Sidebar controls use the public slot. */
export function installDesktopLayout(ctx: Context, controller: ChatBridgeController): () => void {
  const t = ctx.locale.bind(NS)
  let queued = false
  let frame = 0
  let active = true
  const schedule = (): void => {
    if (!active || queued) return
    queued = true
    frame = requestAnimationFrame(sync)
  }
  const fixedModes = installFixedModeSwitch(controller, schedule)

  const sync = (): void => {
    queued = false
    if (!active) return
    fixedModes.sync(ctx.layout.panelInfo.getSnapshot().activePanelId, t)
  }
  // Streaming edits inside messages and list updates do not move the panel anchor.
  const observer = new MutationObserver(records => {
    if (records.some(record => !(record.target instanceof Element)
      || !record.target.closest('[data-conversation-content], .dshcb-body, .dshcb-sidebar-chat'))) schedule()
  })
  observer.observe(document.body, { childList: true, subtree: true, attributes: true,
    attributeFilter: ['data-phase'] })
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-platform', 'data-fullscreen'] })
  const offLocale = ctx.locale.subscribe(schedule)
  const offPanel = ctx.layout.panelInfo.subscribe(schedule)
  window.addEventListener('resize', schedule)
  sync()
  return () => {
    active = false
    cancelAnimationFrame(frame)
    observer.disconnect()
    offLocale()
    offPanel()
    window.removeEventListener('resize', schedule)
    fixedModes.dispose()
  }
}
