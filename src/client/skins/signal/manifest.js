/**
 * Signal — the manifest of the framework's built-in skin of that name.
 *
 * A built-in writes its manifest by hand (`./glass/manifest.js` explains why). The fields that differ
 * from an installed package's are `package` (the framework), `builtIn`, `id`, `name`, and `version` —
 * which is the MATERIAL's version, the number a checklist confirmation is stamped with, so it moves
 * when the look moves and not when the card's wording does.
 *
 * THE DIRECTION, in one sentence: the interface is a drawing on a sheet of squared paper — a measured
 * grid, one-pixel cyan rules, panels that are drawn rather than filled, and nothing that floats.
 *
 * THE ID DIFFERS FROM `glass` ON PURPOSE, which is what lets both exist as two cards; the one-skin
 * policy keys on the project TYPE, so they cannot both be on and nothing here has to arrange that.
 */

module.exports = {
  schemaVersion: 1,
  pluginApiVersion: 1,
  package: 'dsh-ui-projects',
  builtIn: true,
  version: '1.0.0',
  id: 'signal',
  name: 'Signal',
  description:
    'A drawing rather than a surface: a 12px grid, 1px cyan rules, panels outlined instead of filled, and no shadow anywhere. Drafting-paper light, dark-navy dark.',
  type: 'skin',
  scope: 'global',
  defaultEnabled: false,
  supports: ['light', 'dark', 'mobile'],
  /*
   * `high` IS ABOUT THE TREATMENT, NOT THE GPU. The heaviest declaration here is a four-layer
   * background grid, so the tier buys the full sheet — both line pitches and the double-stroke frame
   * on floating panels. `signal.css` states what each lower tier drops.
   */
  perfLevel: 'high',
  testItems: [
    { id: 'drawn-not-filled', label: 'Panels read as drawn frames on the sheet, not as panels floating above it' },
    { id: 'grid-stays-quiet', label: 'The grid is visible everywhere and never competes with a paragraph' },
    { id: 'first-frame-grid', label: 'Reopening dsh shows the sheet and its grid on the first frame, with no white flash' },
  ],
  /*
   * The card's thumbnail: the sheet, its grid, one drawn frame and one accent tick. Gradient layers
   * only, and sizes are written in the `background` shorthand because that is what the panel applies.
   */
  preview:
    'linear-gradient(rgb(53 208 255 / 22%) 1px, transparent 1px) 0 0 / 12px 12px,linear-gradient(90deg, rgb(53 208 255 / 22%) 1px, transparent 1px) 0 0 / 12px 12px,linear-gradient(rgb(53 208 255 / 55%) 1px, transparent 1px) 8px 8px / 48px 48px,linear-gradient(90deg, rgb(53 208 255 / 55%) 1px, transparent 1px) 8px 8px / 48px 48px,linear-gradient(160deg, #0b2b4c 0%, #061426 100%)',
  previewLabel: 'A cyan grid with a drawn frame on dark paper',
}
