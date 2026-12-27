/**
 * The "Chat" entry in the sidebar's `sidebar.footer.action` list — the public
 * footer seat under the project area.
 *
 * The owner share tells the entry whether the column is wide or a 56px rail, so
 * the same component serves both: a labelled row with the local archive count in
 * wide mode, and an icon-only button with an accessible name and a tooltip in
 * rail mode. Selecting it opens the panel and expands history in wide mode.
 *
 * @module dsh-chat-bridge/client/components/SidebarEntry
 */

import { useEffect, useId, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { createModePicker, type ModePicker } from '../mode-picker'
import { IconPaperPlaneOutlineRegular } from '@deepseek-ai/dsh-client-ui-primitives'
import type { InjectFace, PropsLocale, PropsRuntime } from '@deepseek-ai/dsh-client-ui-slots'
import type { ChatBridgeController } from '../state/controller'
import { usePanelState } from './hooks'
import { BridgeIcon } from './BridgeIcon'
import type { PresentedWebCarrier } from '../../adapters/desktop-web-carrier'
import { WebHistoryList } from './WebHistoryList'

export interface SessionModeFace {
  controller: ChatBridgeController
  isWebChat: () => boolean
  subscribePanel: (listener: () => void) => () => void
}

type RowProps = PropsRuntime<'sidebar.session.action'> & PropsLocale<'dshChatBridge'>
  & InjectFace<SessionModeFace> & { children?: ReactNode }

/** Keep the native New Session surface mounted, including any other slot layers. */
export function SessionModeRow({ children, wide, controller, isWebChat, subscribePanel, t }: RowProps): ReactNode {
  const host = useRef<HTMLDivElement>(null)
  const picker = useRef<ModePicker | null>(null)
  const translate = useRef(t)
  useLayoutEffect(() => {
    translate.current = t
    picker.current?.update(isWebChat() ? 'chat' : 'work', t)
  }, [t, isWebChat])
  useLayoutEffect(() => {
    if (!wide || host.current === null) return
    const menu = createModePicker(mode => {
      if (mode === 'chat') controller.openChatPanel()
      else controller.returnToWork()
    })
    picker.current = menu
    host.current.append(menu.element)
    const update = (): void => menu.update(isWebChat() ? 'chat' : 'work', translate.current)
    const off = subscribePanel(update)
    update()
    return () => { off(); menu.dispose(); picker.current = null }
  }, [controller, isWebChat, subscribePanel, wide])
  if (!wide) return children
  return <div className="dshcb-session-row">
    <div ref={host} />
    <div className="dshcb-session-actions">{children}</div>
  </div>
}

const limitHeight = (value: number): number => Math.min(45, Math.max(18, Math.round(value)))

function HistoryDivider({ label, height, resize }: {
  label: string; height: number; resize: (height: number) => void
}): ReactNode {
  const drag = useRef<{ id: number; y: number; height: number } | null>(null)
  return <div className="dshcb-divider" role="separator" tabIndex={0} aria-orientation="horizontal"
    aria-label={label} title={label} aria-valuemin={18} aria-valuemax={45} aria-valuenow={height}
    aria-valuetext={String(height) + '%'}
    onPointerDown={event => {
      if (!event.isPrimary || event.button !== 0) return
      event.currentTarget.setPointerCapture(event.pointerId)
      drag.current = { id: event.pointerId, y: event.clientY, height }
    }}
    onPointerMove={event => {
      const start = drag.current
      if (start?.id === event.pointerId) resize(limitHeight(start.height + (start.y - event.clientY) * 100 / window.innerHeight))
    }}
    onLostPointerCapture={() => { drag.current = null }}
    onDoubleClick={() => { resize(30) }}
    onKeyDown={event => {
      const next = { ArrowUp: height + 2, ArrowDown: height - 2, Home: 18, End: 45, Enter: 30 }
      if (!Object.hasOwn(next, event.key)) return
      event.preventDefault()
      resize(limitHeight(next[event.key as keyof typeof next]))
    }} />
}

/** Business face injected into the sidebar entry registration. */
export interface ChatEntryFace {
  controller: ChatBridgeController
  carrier?: PresentedWebCarrier
}

/** Props assembled by the `sidebar.footer.action` list renderer. */
export type ChatEntryProps =
  Omit<PropsRuntime<'sidebar.footer.action'>, 'useWorkspaces'>
  & PropsLocale<'dshChatBridge'>
  & InjectFace<ChatEntryFace>

/**
 * Render the sidebar entry.
 * @param props - slot-composed props plus the injected controller.
 * @returns the entry element.
 */
export function ChatEntry({ t, controller, carrier, wide }: ChatEntryProps): ReactNode {
  const state = usePanelState(controller)
  const [expanded, setExpanded] = useState(false)
  const [height, setHeight] = useState(30)
  const historyId = useId()
  useEffect(() => { void controller.refresh() }, [controller])
  const list = state.sidebarList ?? state.list
  const count = list.summaries.filter(summary => summary.status === 'ok').length
  return (
    <section className="dshcb-sidebar-chat" aria-label={t('entry.ariaLabel')}
      style={wide && expanded ? { height: height + 'vh' } : undefined}>
    {wide && expanded ? <HistoryDivider label={t('entry.resize')} height={height} resize={setHeight} /> : null}
    <div className="dshcb-entry-row">
    <button
      type="button"
      className={wide ? 'dshcb-entry' : 'dshcb-entry dshcb-entry-rail'}
      aria-label={t('entry.ariaLabel')}
      title={wide ? undefined : t('entry.tooltip', { count })}
      onClick={() => { if (wide) setExpanded(true); controller.openChatPanel() }}
    >
      <span className="dshcb-entry-glyph" aria-hidden="true">
        <IconPaperPlaneOutlineRegular size={16} />
      </span>
      {wide ? <span>{t('entry.label')}</span> : null}
      {wide && count > 0 ? <span className="dshcb-entry-count">{count}</span> : null}
    </button>
    {wide ? <button type="button" className="dshcb-sidebar-refresh dshcb-fold" aria-controls={historyId}
      aria-expanded={expanded} aria-label={t(expanded ? 'entry.collapse' : 'entry.expand')}
      title={t(expanded ? 'entry.collapse' : 'entry.expand')} onClick={() => { setExpanded(!expanded) }}>
      <BridgeIcon name="chevron" />
    </button> : null}
    </div>
    {wide ? <div id={historyId} className="dshcb-history-body" hidden={!expanded}>
    {expanded ? <>
      {carrier === undefined ? null : <WebHistoryList t={t} carrier={carrier} controller={controller} />}
      <details className="dshcb-sidebar-local" open={carrier === undefined ? true : undefined}>
      <summary className="dshcb-sidebar-label">{t('archives.title')} <span>{count}</span></summary>
      <div className="dshcb-sidebar-archives">
        {list.summaries.filter(summary => summary.status === 'ok').map(summary => (
          <button key={summary.archiveId} type="button" className="dshcb-sidebar-archive"
            aria-current={state.detail.archiveId === summary.archiveId ? 'page' : undefined}
            title={summary.title} onClick={() => {
              controller.openArchive(summary.archiveId)
            }}>{summary.title}</button>
        ))}
        {list.phase === 'loading' ? <p className="dshcb-note" role="status">{t('archives.loading')}</p>
          : list.phase === 'error' ? <p className="dshcb-note" role="status">{t('error.STORAGE_UNAVAILABLE')}</p>
            : count === 0 ? <p className="dshcb-note">{t('archives.empty')}</p> : null}
      </div>
      </details>
      <div className="dshcb-sidebar-tools">
        <button type="button" className="dshcb-button dshcb-sidebar-tool" title={t('archives.sidebarImport')}
          onClick={() => { controller.openImport() }}>
          <BridgeIcon name="upload" /><span className="dshcb-sidebar-tool-label">{t('archives.sidebarImport')}</span>
        </button>
        <button type="button" className="dshcb-button dshcb-sidebar-tool" title={t('archives.manage')}
          onClick={() => { controller.openArchiveManager() }}>
          <BridgeIcon name="archive" /><span className="dshcb-sidebar-tool-label">{t('archives.manage')}</span>
        </button>
      </div>
    </> : null}
    </div> : null}
    {!wide ? <button type="button" className="dshcb-entry dshcb-entry-rail" aria-label={t('archives.manage')}
      title={t('archives.manage')} onClick={() => { controller.openArchiveManager() }}>⋯</button> : null}
    </section>
  )
}
