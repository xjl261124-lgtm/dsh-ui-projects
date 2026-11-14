/**
 * Signal — the skin's behaviour, and nothing else.
 *
 * `apply` and `cleanup` are the whole file. What the project IS — id, name, version, tier, checklist,
 * preview — lives in `./manifest.js`; what it LOOKS like lives in `./tokens.css` and `./signal.css`.
 * Nothing is written twice, so nothing can drift.
 *
 * ## The two lifecycle rules
 *
 * **`apply` never throws.** The runtime calls it when the reader turns the skin on, and a throw there
 * surfaces as a broken settings page rather than as a skin that failed to load. The body is wrapped:
 * a failure goes through `ctx.fail` — which the card renders — and the record is cleared so the
 * project is left OFF rather than half-applied.
 *
 * **`cleanup` is idempotent and assumes nothing.** The runtime may call it after a partially failed
 * `apply`, or twice, or during unload. It reads its record and deletes it before doing anything
 * else, so a second call finds nothing to do.
 *
 * ## What this material asks of the runtime, and what it does not
 *
 * ASKS FOR `markColumns()`. The 1px seam between the sidebar and the sheet is drawn on the columns,
 * and the columns publish no stable selector of their own — the shipped layout paints them from
 * build-hashed classes. The runtime's marker is the supported way to reach them, so this skin asks
 * for it; without the call the rule in `signal.css` matches nothing and the page loses its seam
 * while everything else still works, which is exactly the kind of quiet half-failure the marker
 * exists to prevent.
 *
 * NO OVERLAY. Glass needs a third, unscoped sheet because the shell's own dialog rules could not be
 * out-specified from the scoped path. Signal changes what a surface is made of (a token the
 * component already reads) and how its corner is cut (a `:is()` rule that wins on specificity), and
 * neither has an `!important` to fight.
 *
 * NO DOM, NO OBSERVER, NO TIMER. Everything this project contributes is a stylesheet handed to the
 * runtime, which owns both the scoping and the teardown.
 */

const tokensCss = require('./tokens.css')
const signalCss = require('./signal.css')

/**
 * The behaviour this project contributes, as a FACTORY.
 *
 * A factory rather than a module-level object because a definition is handed to
 * `ctx.uiProjects.register(manifest, definition)`, and a factory gives each registration its own
 * state — the registry may register the same definition twice across a reload.
 * @returns {{ apply: (ctx: any) => void, cleanup: (ctx: any) => void }}
 */
function createSignal() {
  /**
   * Which project ids are currently applied.
   *
   * Per-definition rather than per-module, and it is the whole of `cleanup`'s idempotence: the entry
   * is deleted BEFORE anything else happens, so a second call finds nothing and does nothing.
   */
  const applied = new Set()

  return {
    /**
     * @param {import('dsh-ui-projects/registry').UiProjectContext} ctx
     */
    apply(ctx) {
      try {
        // Idempotent: a second apply must not stack a second set of stylesheets. The runtime does
        // not currently call it twice, but nothing in its contract forbids it either.
        if (applied.has(ctx.id)) return

        // Two sheets, in one deliberate order:
        //   1. `tokens.css` re-binds the shipped alias tokens — the highest-leverage thing a skin
        //      can do, because every component that already consumes them changes together.
        //   2. `signal.css` adds the four things a token cannot express: the grid on the sheet, the
        //      seam, the square corner, and the frame on a message.
        // Both inserts are owned by the runtime and removed with this project.
        ctx.insertCss(tokensCss)
        ctx.insertCss(signalCss)

        // The seam. See the header: the material's one structural line is drawn on the runtime's
        // column marker, so the marker has to exist before the stylesheet can match anything.
        ctx.markColumns()

        // The shell's boot page is never removed once the application mounts, and the two share
        // `#root` as full-height children — so the container ends up about twice the viewport and
        // the page scrolls to a second screen. That is a hosting defect rather than a property of
        // any material, so it is asked for here for the same reason Glass asks: the runtime owns
        // the judgement of when the page is genuinely in the way.
        ctx.dismissBootPage?.()

        applied.add(ctx.id)
      } catch (error) {
        // Roll back to the OFF state rather than leaving a half-applied skin behind, then report it.
        // Swallowing the throw is the point: see the header. The stylesheets need no unwinding —
        // `ctx.insertCss` handed them to the runtime, which removes them.
        applied.delete(ctx.id)
        ctx.fail(error instanceof Error ? error : new Error(String(error)))
        console.warn('[dsh-ui-projects] signal: apply failed; the skin was rolled back to off', error)
      }
    },

    /**
     * @param {import('dsh-ui-projects/registry').UiProjectContext} ctx
     */
    cleanup(ctx) {
      // The record is cleared FIRST: that is what makes a second cleanup a no-op and a re-apply
      // possible. There is nothing else to undo — both sheets belong to the runtime, the column
      // marker is the runtime's own attribute, and this project inserts nothing into the document
      // on its own.
      applied.delete(ctx.id)
    },
  }
}

module.exports = { createSignal }
