// Small copies the site shows to everyone, served from public/previews.
// Clips are 4 seconds, 270 pixels wide and silent. Never point these at the original files.
export const PREVIEW_CLIPS: { niche: string; src: string }[] = [
  { niche: "luxury", src: "/previews/clips/luxury-1.mp4" },
  { niche: "luxury", src: "/previews/clips/luxury-2.mp4" },
  { niche: "luxury", src: "/previews/clips/luxury-3.mp4" },
  { niche: "luxury", src: "/previews/clips/luxury-4.mp4" },
  { niche: "luxury", src: "/previews/clips/luxury-5.mp4" },
  { niche: "luxury", src: "/previews/clips/luxury-6.mp4" },
  { niche: "money-trading", src: "/previews/clips/money-trading-1.mp4" },
  { niche: "money-trading", src: "/previews/clips/money-trading-2.mp4" },
  { niche: "money-trading", src: "/previews/clips/money-trading-3.mp4" },
  { niche: "money-trading", src: "/previews/clips/money-trading-4.mp4" },
  { niche: "money-trading", src: "/previews/clips/money-trading-5.mp4" },
  { niche: "money-trading", src: "/previews/clips/money-trading-6.mp4" },
  { niche: "motivation", src: "/previews/clips/motivation-1.mp4" },
  { niche: "motivation", src: "/previews/clips/motivation-2.mp4" },
  { niche: "motivation", src: "/previews/clips/motivation-3.mp4" },
  { niche: "motivation", src: "/previews/clips/motivation-4.mp4" },
  { niche: "motivation", src: "/previews/clips/motivation-5.mp4" },
  { niche: "motivation", src: "/previews/clips/motivation-6.mp4" },
  { niche: "satisfying", src: "/previews/clips/satisfying-1.mp4" },
  { niche: "satisfying", src: "/previews/clips/satisfying-2.mp4" },
  { niche: "satisfying", src: "/previews/clips/satisfying-3.mp4" },
  { niche: "satisfying", src: "/previews/clips/satisfying-4.mp4" },
  { niche: "satisfying", src: "/previews/clips/satisfying-5.mp4" },
  { niche: "satisfying", src: "/previews/clips/satisfying-6.mp4" },
  { niche: "travel", src: "/previews/clips/travel-1.mp4" },
  { niche: "travel", src: "/previews/clips/travel-2.mp4" },
  { niche: "travel", src: "/previews/clips/travel-3.mp4" },
  { niche: "travel", src: "/previews/clips/travel-4.mp4" },
  { niche: "travel", src: "/previews/clips/travel-5.mp4" },
  { niche: "travel", src: "/previews/clips/travel-6.mp4" },
]

const COVERS = new Set([
  "ai-profit-mastery-for-small-business",
  "ai-ready-change-management",
  "atomic-execution",
  "budgeting-in-everyday-life",
  "building-a-faceless-empire",
  "buy-back-your-time",
  "chatbots-for-small-businesses",
  "confidence-that-shows-before-you-speak",
  "conquer-procrastination",
  "level-up-your-emotional-intelligence",
  "maximize-your-brain-s-potential",
  "mindfulness-at-work",
  "mindfulness-for-creators",
  "money-psychology-in-business",
  "money-trading",
  "price-and-profits-of-online-stores",
  "prioritize-your-life",
  "productivity-with-adhd",
  "scale-smarter-with-sops",
  "smart-money-habits",
  "step-by-stacking-wealth",
  "the-ai-advantage-in-learning",
  "the-cash-flow-system-for-small-businesses",
  "the-mindful-manifestation",
  "the-power-of-attention",
  "the-power-of-mindful-mornings",
  "the-ugc-conversion-playbook",
  "work-life-balance-for-ambitious-minds",
])

// The database holds cover addresses in the paid file storage, which must not be public.
// Returns our small copy, or null so the page shows its placeholder.
export function coverUrl(thumbnailUrl: string | null): string | null {
  const slug = thumbnailUrl?.match(/\/ebooks\/([^/]+)\/cover\.jpg$/)?.[1]
  return slug && COVERS.has(slug) ? `/previews/covers/${slug}.jpg` : null
}
