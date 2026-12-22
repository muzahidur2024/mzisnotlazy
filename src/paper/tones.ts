/** Brand paper colours, each with the text colour that can be read on it. */
export const TONES = {
  cream: { paper: '#FBF3E4', text: '#1B1340' },
  white: { paper: '#FFFDF6', text: '#1B1340' },
  gold: { paper: '#FBB41A', text: '#1B1340' },
  aqua: { paper: '#0FA892', text: '#1B1340' },
  purple: { paper: '#5B2EB2', text: '#FFFDF6' },
  night: { paper: '#34246E', text: '#FFFDF6' },
  ink: { paper: '#1B1340', text: '#FBB41A' },
  // White on this pink only passes for large bold text (24px, or 19px bold).
  pink: { paper: '#EE2C6E', text: '#FFFFFF', largeTextOnly: true },
} as const satisfies Record<string, { paper: string; text: string; largeTextOnly?: boolean }>;

export type Tone = keyof typeof TONES;
