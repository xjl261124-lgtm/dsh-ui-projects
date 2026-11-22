/**
 * Strata - behaviour, and nothing else.
 *
 * The manifest says what the project is. The two stylesheets say what it looks like. This file
 * only hands them to the runtime in the order the material expects.
 */

const tokensCss = require('./tokens.css')
const strataCss = require('./strata.css')

/**
 * A factory gives every registration its own applied state.
 * @returns {{ apply: (ctx: any) => void, cleanup: (ctx: any) => void }}
 */
function createStrata() {
  const applied = new Set()

  return {
    /**
     * @param {import('dsh-ui-projects/registry').UiProjectContext} ctx
     */
    apply(ctx) {
      try {
        if (applied.has(ctx.id)) return

        // Tokens first: they recolour every component that already consumes the shipped aliases.
        // The second sheet adds the opaque layer structure that a token cannot express.
        ctx.insertCss(tokensCss)
        ctx.insertCss(strataCss)

        // The tonal column sheets need the runtime's supported layout-column marker.
        ctx.markColumns()

        // Ask the runtime to retire the stale boot page when it is genuinely in the way.
        ctx.dismissBootPage?.()

        applied.add(ctx.id)
      } catch (error) {
        applied.delete(ctx.id)
        ctx.fail(error instanceof Error ? error : new Error(String(error)))
        console.warn('[dsh-ui-projects] strata: apply failed; the skin was rolled back to off', error)
      }
    },

    /**
     * @param {import('dsh-ui-projects/registry').UiProjectContext} ctx
     */
    cleanup(ctx) {
      // Clear state first so a second cleanup is a no-op. Both sheets belong to the runtime.
      applied.delete(ctx.id)
    },
  }
}

module.exports = { createStrata }
