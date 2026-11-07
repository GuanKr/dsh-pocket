/**
 * Session-row "delete session" action over the host's structured menu API.
 *
 * Requires DSH >= 0.2.2-rc.1: registers one ctx.contextMenus contribution with
 * target 'session' at order 700, after the built-in Archive (600). resolve()
 * returns [] on non-touch devices, blank rows and archived rows. There is no
 * legacy slot fallback and no runtime capability probe: a host without
 * ctx.contextMenus fails activation with an explicit error.
 *
 * This replaces the 576-line DOM injection in upstream/effects/session-menu.ts
 * (that file stays in the mirror, unreferenced and unmodified).
 *
 * Preserved from the old effect: the body-level confirm card (inside the
 * drawer-proof backdrop), the POST to the pocket delete route, the list-backed
 * verification when fetch rejects, the request epoch, current-session clear,
 * list refresh and the mobile-only drawer close. Only menu-row discovery is
 * gone: the host hands us the captured sessionId and displayTitle.
 */
import type { ClientContext } from '@deepseek-ai/dsh-client-runtime/client'
import { MOBILE_QUERY, TOUCH_QUERY } from './upstream/platform/breakpoints.ts'
import { getFrame } from './upstream/platform/frame.ts'
import { toggleDrawer } from './upstream/effects/drawer-close.ts'
import { currentSessionIdOf, sessionsCanClear, verifySessionDeleted } from './upstream/core/sessions-compat.ts'
import { NS } from './upstream/i18n/locales.ts'
import { isSessionArchived, shouldOfferSessionDelete } from './session-menu-policy.mjs'

/** Host delete-endpoint response shape. */
interface DeleteResponse {
  ok?: true
  deleted?: string
  error?: { code?: string; message?: string }
}

/** The slice of the optional Workspaces service this feature reads. */
interface WorkspacesLike {
  list?: {
    getSnapshot?: () => { archivedSessionIds?: unknown } | undefined
  }
}

/** Captured session row handed over by the host menu service. */
interface SessionMenuTarget {
  sessionId: string
  displayTitle: string
}

/** The slice of the contextMenus service this feature uses (DSH >= 0.2.2-rc.1). */
interface ContextMenusService {
  register: (contribution: {
    id: string
    target: 'session'
    order: number
    observe: (target: SessionMenuTarget) => readonly unknown[]
    resolve: (target: SessionMenuTarget) => readonly SessionMenuAction[]
  }) => () => void
}

/** One structured menu action (the fields the host's session menu reads). */
interface SessionMenuAction {
  id: string
  label: string
  danger?: boolean
  separatorBefore?: boolean
  afterContent?: boolean
  run: () => void
}

/** Escape text destined for innerHTML (session titles are user content). */
function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}

/** Whether the current pointer is touch-primary (same gate as the old effect). */
function isTouchPrimary(): boolean {
  return typeof window !== 'undefined'
    && typeof window.matchMedia === 'function'
    && window.matchMedia(TOUCH_QUERY).matches
}

/** Optional Workspaces service; absent on hosts that do not expose it. */
function workspacesOf(ctx: ClientContext): WorkspacesLike | undefined {
  return ctx.get('workspaces') as unknown as WorkspacesLike | undefined
}

/** Current archived membership, across Set and array snapshots. */
function archivedIdsOf(ctx: ClientContext): unknown {
  return workspacesOf(ctx)?.list?.getSnapshot?.()?.archivedSessionIds
}

/** Whether the row is archived; a missing service reads as unknown (visible). */
function archivedOf(ctx: ClientContext, sessionId: string): boolean {
  return isSessionArchived(archivedIdsOf(ctx), sessionId)
}

/** Body-level confirmation + delete flow driven by the structured menu action. */
function createSessionDeleteDialog(ctx: ClientContext): {
  open: (sessionId: string, title: string) => void
  dispose: () => void
} {
  const t = ctx.locale.bind(NS)
  let dialogHost: { backdrop: HTMLElement; card: HTMLElement } | null = null
  let closeDialogOnKey: ((event: KeyboardEvent) => void) | null = null
  let deleteEpoch = 0

  const closeDialog = (): void => {
    if (closeDialogOnKey !== null) {
      document.removeEventListener('keydown', closeDialogOnKey, true)
      closeDialogOnKey = null
    }
    if (dialogHost !== null) {
      dialogHost.backdrop.remove()
      dialogHost.card.remove()
      dialogHost = null
    }
  }

  const open = (sessionId: string, title: string): void => {
    closeDialog()
    const backdrop = document.createElement('div')
    backdrop.dataset.mobileNav = 'delete-dialog-backdrop'
    const card = document.createElement('div')
    card.dataset.mobileNav = 'delete-dialog'
    card.setAttribute('role', 'dialog')
    card.setAttribute('aria-modal', 'true')
    card.innerHTML = `
      <div data-mobile-nav="delete-confirm-title">${escapeHtml(t('deleteConfirmTitle'))}</div>
      <div data-mobile-nav="delete-confirm-desc">${escapeHtml(t('deleteConfirmDesc', { title }))}</div>
      <div data-mobile-nav="delete-confirm-actions">
        <button type="button" data-mobile-nav="delete-confirm-no">${escapeHtml(t('deleteConfirmNo'))}</button>
        <button type="button" data-mobile-nav="delete-confirm-yes">${escapeHtml(t('deleteConfirmYes'))}</button>
      </div>
      <div data-mobile-nav="delete-error" role="alert" hidden></div>`
    const noButton = card.querySelector<HTMLButtonElement>('[data-mobile-nav="delete-confirm-no"]')
    const yesButton = card.querySelector<HTMLButtonElement>('[data-mobile-nav="delete-confirm-yes"]')
    const errorLine = card.querySelector<HTMLElement>('[data-mobile-nav="delete-error"]')
    noButton?.addEventListener('click', closeDialog)
    // The card is a child of the backdrop (the CSS centers it through the
    // backdrop's flex), so close only on genuine backdrop taps.
    backdrop.addEventListener('click', (event) => {
      if (event.target !== backdrop) return
      closeDialog()
    })
    const onKey = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') closeDialog()
    }
    document.addEventListener('keydown', onKey, true)
    closeDialogOnKey = onKey

    const resetButtons = (): void => {
      if (yesButton !== null) {
        yesButton.disabled = false
        yesButton.textContent = t('deleteConfirmYes')
      }
      if (noButton !== null) noButton.disabled = false
    }
    const fail = (message: string): void => {
      if (errorLine !== null) {
        errorLine.textContent = message
        errorLine.hidden = false
      }
      resetButtons()
    }
    const mapError = (payload: DeleteResponse | null, reason: unknown): string => {
      const code = payload?.error?.code
      if (code === 'session-not-found') return t('deleteErrorNotFound')
      if (code === 'session-busy') return t('deleteErrorBusy')
      const message = payload?.error?.message ?? (reason instanceof Error ? reason.message : String(reason))
      return t('deleteErrorGeneric', { message })
    }
    yesButton?.addEventListener('click', async () => {
      yesButton.disabled = true
      if (noButton !== null) noButton.disabled = true
      yesButton.textContent = t('deletePending')
      if (errorLine !== null) errorLine.hidden = true
      // Request identity: a later delete click makes this result stale; a stale
      // result must not close the new dialog or touch the new current session.
      const epoch = ++deleteEpoch
      try {
        const response = await fetch('/api/mobile-nav.session.delete', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ sessionId }),
        })
        const payload = await response.json().catch(() => null) as DeleteResponse | null
        if (!response.ok || payload === null || payload.ok !== true) {
          fail(mapError(payload, new Error(`HTTP ${response.status}`)))
          return
        }
      } catch (reason) {
        // A rejected fetch proves nothing (the host half may abort the reply
        // after the trash move). Ask the session list; only a session that
        // survives every re-read failed.
        let landed = false
        try {
          landed = await verifySessionDeleted({
            listed: () => ctx.sessions.list.getSnapshot()?.byId?.[sessionId] !== undefined,
            // Called AS A METHOD: refresh() reads `this.manager`.
            refresh: async () => {
              await (ctx.sessions as { refresh?: () => Promise<void> }).refresh?.()
            },
            sleep: (ms) => new Promise<void>((resolve) => {
              window.setTimeout(() => { resolve() }, ms)
            }),
          })
        } catch {
          landed = false
        }
        if (!landed) {
          fail(mapError(null, reason))
          return
        }
      }
      // Re-read "is this still current" AFTER the request: the user may have
      // switched sessions while it was in flight.
      const wasCurrent = currentSessionIdOf(ctx.sessions.list.getSnapshot()) === sessionId
      if (epoch !== deleteEpoch) return
      closeDialog()
      if (wasCurrent && sessionsCanClear(ctx.sessions)) ctx.sessions.clear()
      // Repull the baseline so the deleted row disappears; called AS A METHOD.
      const sessions = ctx.sessions as { refresh?: () => Promise<void> }
      try {
        await sessions.refresh?.()
      } catch (reason) {
        console.warn('[dsh-pocket] session list refresh after delete failed:', reason)
      }
      // Phone drawer shows the list: collapse it after deleting the current
      // session. Only when it is actually open — a blind toggle would open a
      // closed drawer.
      const frame = getFrame()
      if (frame === null || frame.hasAttribute('data-sidebar-collapsed')) return
      if (wasCurrent && window.matchMedia(MOBILE_QUERY).matches) toggleDrawer(ctx)
    })

    document.body.appendChild(backdrop)
    backdrop.appendChild(card)
    dialogHost = { backdrop, card }
  }

  return { open, dispose: closeDialog }
}

/**
 * Install the session-delete action. Touch-gated at resolution time (not at
 * registration) so a width/pointer change is picked up by the next menu open.
 * @param ctx - client root context.
 */
export function installSessionDelete(ctx: ClientContext): void {
  const dialog = createSessionDeleteDialog(ctx)
  ctx.effect(() => () => { dialog.dispose() }, 'dsh-pocket: session delete dialog')

  const contextMenus = (ctx as ClientContext & { contextMenus?: ContextMenusService }).contextMenus
  if (contextMenus === undefined || typeof contextMenus.register !== 'function') {
    throw new Error('dsh-pocket: ctx.contextMenus is unavailable — dsh-pocket requires DSH >= 0.2.2-rc.1')
  }

  const t = ctx.locale.bind(NS)
  ctx.effect(() => contextMenus.register({
    id: 'pocket.session-delete',
    target: 'session',
    order: 700,
    observe: () => {
      const workspaces = workspacesOf(ctx)
      return workspaces?.list === undefined ? [] : [workspaces.list]
    },
    resolve: (target) => {
      if (!shouldOfferSessionDelete({
        touch: isTouchPrimary(),
        displayTitle: target.displayTitle,
        archived: archivedOf(ctx, target.sessionId),
      })) return []
      return [{
        id: 'delete',
        label: t('deleteSession'),
        danger: true,
        separatorBefore: true,
        afterContent: true,
        run: () => { dialog.open(target.sessionId, target.displayTitle) },
      }]
    },
  }), 'dsh-pocket: session delete menu (contextMenus)')
}
