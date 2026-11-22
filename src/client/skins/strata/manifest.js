/**
 * Strata - the manifest of the framework's built-in mineral-layered skin.
 *
 * The direction in one sentence: the interface is a stack of opaque, matte mineral sheets, where
 * depth comes from tonal steps and inset edges rather than transparency or blur.
 *
 * That is deliberately a different structural idea from Glass: nothing is frosted and nothing is
 * meant to show through. It is also different from Signal's drawn linework: Strata uses filled
 * surfaces and broad colour bands, never a grid.
 */

module.exports = {
  schemaVersion: 1,
  pluginApiVersion: 1,
  package: 'dsh-ui-projects',
  builtIn: true,
  version: '1.0.0',
  id: 'strata',
  name: 'Strata',
  description:
    'Matte mineral layers: opaque tonal sheets, quiet bands and inset edges. Cool moss light, deep stone dark.',
  type: 'skin',
  scope: 'global',
  defaultEnabled: false,
  supports: ['light', 'dark', 'mobile'],
  perfLevel: 'high',
  testItems: [
    { id: 'opaque-layers', label: 'Columns, panels and the composer read as separate opaque layers, without blur' },
    { id: 'quiet-bands', label: 'The tonal bands stay quiet behind long passages of text, in light and dark' },
    { id: 'low-tier-intact', label: 'On the low performance tier the surfaces flatten but the hierarchy remains' },
  ],
  preview:
    'linear-gradient(180deg, #dfe8e1 0 18%, #f6f8f4 18% 56%, #e1e8e1 56% 72%, #71917f 72% 76%, #fbfcf9 76% 100%)',
  previewLabel: 'Opaque moss and stone bands stacked into broad sheets',
}
