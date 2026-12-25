/**
 * The three lines beside the name on the home page. Kept as data, like the
 * resume, so updating "Now" never means editing markup.
 */
export interface GlanceEntry {
  label: string
  text: string
}

export const glance: GlanceEntry[] = [
  { label: 'Now', text: 'Test systems for power electronics and energy storage at Generac' },
  { label: 'Building', text: "A battery simulation tool, grown out of my master's thesis" },
  { label: 'Before', text: 'Oxygen concentrators, EV batteries and combustion engines' },
]
