/**
 * Physiotherapy Progress Tracker – Design Language Tokens
 * -------------------------------------------------------
 * Source of truth for the visual direction used across the mock front-end.
 * Every new component should reference these tokens and notes to stay aligned.
 */

export const designTokens = {
  palette: {
    canvas: "#FFFFFF",
    canvasAlt: "#F7F9FC", // soft grey for background sections
    primaryGradient: "linear-gradient(135deg, #4E7BFF 0%, #7A38FF 100%)",
    primarySolid: "#4E7BFF",
    primaryDark: "#3A5ED6",
    primaryLight: "#E8EFFF",
    accentSuccess: "#1BC47D",
    text: {
      strong: "#0F172A",
      body: "#334155",
      meta: "#64748B",
      inverse: "#FFFFFF",
    },
    divider: "rgba(15, 23, 42, 0.12)",
    shadow: "0px 2px 12px rgba(15, 23, 42, 0.12)",
  },
  typography: {
    family: "'Inter', 'SF Pro Display', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    greeting: {
      size: "32px",
      weight: 700,
      lineHeight: "40px",
      letterSpacing: "-0.01em",
    },
    sectionTitle: {
      size: "22px",
      weight: 600,
      lineHeight: "28px",
    },
    cardTitle: {
      size: "20px",
      weight: 600,
      lineHeight: "26px",
    },
    body: {
      size: "16px",
      weight: 400,
      lineHeight: "24px",
    },
    meta: {
      size: "14px",
      weight: 500,
      lineHeight: "20px",
      tracking: "0.02em",
    },
  },
  layout: {
    gridUnit: 8,
    cardRadius: "16px",
    iconTile: "48px",
    tapTarget: "44px",
    sectionSpacing: "32px",
    cardPadding: "16px",
    cardPaddingLarge: "20px",
  },
  progressBar: {
    height: "8px",
    completedBackground: "linear-gradient(135deg, #4E7BFF 0%, #7A38FF 100%)",
    remainingBackground: "#E2E8F0",
    markerCompleted: "#1BC47D",
    markerUpcoming: "#CBD5F5",
  },
  button: {
    pillHeight: "48px",
    pillRadius: "999px",
    primary: {
      background: "linear-gradient(135deg, #4E7BFF 0%, #7A38FF 100%)",
      text: "#FFFFFF",
    },
    secondary: {
      background: "#FFFFFF",
      text: "#4E7BFF",
      border: "1px solid rgba(78, 123, 255, 0.32)",
    },
  },
  shadow: {
    card: "0px 2px 12px rgba(15, 23, 42, 0.12)",
  },
} as const;

export const designGuidance = {
  description:
    "Clean, friendly UI on a white canvas with soft-grey sections. Primary accents use the cool blue→violet gradient hero; other surfaces are white cards with 16px radius, subtle 0x2x12 @12% shadows, and 16–20px padding.",
  voice: "Encouraging, calm, and grounded in support. Keep copy short and conversational.",
  spacing:
    "Work on an 8-pt grid. Allow generous whitespace between sections (~32px) and content groupings (~16px).",
  accessibility:
    "Maintain WCAG AA contrast. Tap targets ≥ 44×44. Use text color tokens to ensure adequate contrast over gradient/solid backgrounds.",
  progress:
    "Segmented progress bar uses gradient fill for completed steps, a filled gradient for the active marker, and light grey remainder. Keep markers ≥ 16px with clear state differentiation.",
  iconography:
    "Icons sit inside 48px rounded squares using a 2px stroke. Apply light tint of the primary gradient start color (#4E7BFF) at ~12% opacity for backgrounds.",
} as const;

/**
 * Convenience helpers
 */
export const surfaces = {
  gradientCard: {
    background: designTokens.palette.primaryGradient,
    color: designTokens.palette.text.inverse,
    radius: designTokens.layout.cardRadius,
    shadow: designTokens.shadow.card,
    padding: `${designTokens.layout.cardPaddingLarge}`,
  },
  whiteCard: {
    background: designTokens.palette.canvas,
    color: designTokens.palette.text.body,
    radius: designTokens.layout.cardRadius,
    shadow: designTokens.shadow.card,
    padding: `${designTokens.layout.cardPadding}`,
  },
  iconTile: {
    size: designTokens.layout.iconTile,
    borderRadius: "14px",
    background: "rgba(78, 123, 255, 0.12)",
    iconColor: designTokens.palette.primarySolid,
  },
} as const;

export type DesignTokens = typeof designTokens;
export type DesignGuidance = typeof designGuidance;

