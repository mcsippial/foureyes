// Scenario-based relief playbooks.
// IMPORTANT: All copy is non-diagnostic wellness guidance. Causes are framed as
// "commonly linked to" / "may be associated with" and every playbook routes to
// professional care for severe or sudden symptoms.

export interface Playbook {
  id: string;
  title: string;
  emoji: string;
  tagline: string;
  accent: string;
  causes: string[];
  steps: { title: string; detail: string }[];
  seekCare: string[];
  soothing: "blink-reset" | "breathing" | "rest";
}

export const PLAYBOOKS: Playbook[] = [
  {
    id: "dry-eyes",
    title: "Dry eyes",
    emoji: "🏜️",
    tagline: "Gritty, sandy, or burning comfort",
    accent: "#5b8def",
    causes: [
      "Commonly linked to long screen sessions and reduced blinking",
      "May be associated with dry air, fans, or air conditioning",
      "Often reported after extended contact lens wear",
    ],
    steps: [
      {
        title: "Reset your blink rate",
        detail: "Do 20 slow, full blinks to spread your natural tear film.",
      },
      {
        title: "Try the 20-20-20 rhythm",
        detail:
          "Every 20 minutes, look ~20 feet away for 20 seconds to relax focus.",
      },
      {
        title: "Hydrate & humidify",
        detail: "Sip water and add moisture to dry rooms when you can.",
      },
      {
        title: "Consider preservative-free comfort drops",
        detail:
          "Over-the-counter lubricating drops may help. Read the label and ask a pharmacist if unsure.",
      },
    ],
    seekCare: [
      "Persistent dryness that doesn't improve over a few days",
      "Pain, light sensitivity, or noticeable vision changes",
    ],
    soothing: "blink-reset",
  },
  {
    id: "puffy-eyes",
    title: "Puffy eyes",
    emoji: "🫧",
    tagline: "Swollen or heavy-feeling lids",
    accent: "#9b8cff",
    causes: [
      "Commonly linked to short or restless sleep",
      "May be associated with high salt intake or fluid retention",
      "Often reported in the morning and eases through the day",
    ],
    steps: [
      {
        title: "Cool compress",
        detail: "Apply a cool, clean compress for 1–2 minutes to calm puffiness.",
      },
      {
        title: "Elevate & rest",
        detail: "Resting with your head slightly raised can reduce fluid pooling.",
      },
      {
        title: "Gentle lymphatic taps",
        detail: "Lightly tap from the inner corner outward — never rub or press hard.",
      },
    ],
    seekCare: [
      "Sudden, painful, or one-sided swelling",
      "Swelling with redness, warmth, or fever",
    ],
    soothing: "rest",
  },
  {
    id: "scratchy-eyes",
    title: "Scratchy eyes",
    emoji: "🪵",
    tagline: "Rough, irritated surface feeling",
    accent: "#4fd1c5",
    causes: [
      "Commonly linked to dryness or environmental irritants",
      "May be associated with allergens like dust or pollen",
    ],
    steps: [
      { title: "Blink and rest", detail: "Close your eyes for 30 seconds and breathe slowly." },
      {
        title: "Rinse the air, not your eye",
        detail: "Move away from smoke, dust, or strong scents if you can.",
      },
      {
        title: "Lubricate gently",
        detail: "Comfort drops may ease a scratchy surface feeling.",
      },
    ],
    seekCare: [
      "A feeling that something is scraping with every blink",
      "Scratchiness after an injury or foreign object",
    ],
    soothing: "blink-reset",
  },
  {
    id: "watery-eyes",
    title: "Watery eyes",
    emoji: "💧",
    tagline: "Excess tearing or overflow",
    accent: "#5b8def",
    causes: [
      "Commonly linked to irritation — eyes water to protect themselves",
      "May be associated with wind, allergens, or dryness rebound",
    ],
    steps: [
      { title: "Dab, don't rub", detail: "Gently dab with a clean tissue to avoid irritation." },
      {
        title: "Shield from wind",
        detail: "Wind and bright light can trigger reflex tearing.",
      },
      { title: "Soothe with calm breathing", detail: "Let your eyes settle with a short rest." },
    ],
    seekCare: [
      "Watering with pain, discharge, or vision changes",
      "Persistent tearing that disrupts daily activities",
    ],
    soothing: "breathing",
  },
  {
    id: "itchy-eyes",
    title: "Itchy eyes",
    emoji: "🌿",
    tagline: "The urge to rub",
    accent: "#4fd1c5",
    causes: [
      "Commonly linked to allergies or irritants",
      "May be associated with dryness or contact lens buildup",
    ],
    steps: [
      { title: "Resist rubbing", detail: "Rubbing can worsen irritation — try a cool compress instead." },
      { title: "Rinse exposure", detail: "Wash your hands and face to remove allergens." },
      {
        title: "Cool & soothe",
        detail: "A cool compress for a minute or two can calm the itch.",
      },
    ],
    seekCare: [
      "Intense itching with swelling or hives",
      "Itching that doesn't ease and affects both eyes severely",
    ],
    soothing: "rest",
  },
  {
    id: "cloudy-feeling",
    title: "Cloudy feeling",
    emoji: "🌫️",
    tagline: "Filmy or hazy vision sensation",
    accent: "#9b8cff",
    causes: [
      "Commonly linked to tear film disruption or tired focusing muscles",
      "May be associated with smudged lenses or screen glare",
    ],
    steps: [
      { title: "Blink fully a few times", detail: "A few full blinks can clear a temporary film." },
      { title: "Clean your lenses", detail: "Smudges on glasses or contacts can mimic cloudiness." },
      { title: "Rest your focus", detail: "Look into the distance to relax your focusing muscles." },
    ],
    seekCare: [
      "Cloudiness or haze that is sudden or persistent",
      "Any cloud-like vision loss — seek prompt professional care",
    ],
    soothing: "blink-reset",
  },
  {
    id: "tired-eyes",
    title: "Tired eyes",
    emoji: "😴",
    tagline: "Heavy, fatigued, hard to focus",
    accent: "#5b8def",
    causes: [
      "Commonly linked to long focus sessions and short sleep",
      "May be associated with low light or glare while working",
    ],
    steps: [
      { title: "Palm & rest", detail: "Cup your palms over closed eyes for 30 seconds of darkness." },
      { title: "20-20-20 break", detail: "Shift focus to the distance to release strain." },
      { title: "Soothing mode", detail: "Run a guided blink reset to reset fatigue." },
    ],
    seekCare: [
      "Fatigue with headaches or double vision",
      "Tiredness that doesn't improve with rest",
    ],
    soothing: "breathing",
  },
  {
    id: "something-stuck",
    title: "Something stuck",
    emoji: "✨",
    tagline: "Foreign body sensation",
    accent: "#f2b65a",
    causes: [
      "Commonly linked to an eyelash, dust, or a lens edge",
      "May be associated with a dry spot that feels like grit",
    ],
    steps: [
      { title: "Don't rub", detail: "Rubbing can scratch the surface — blink gently instead." },
      {
        title: "Flush gently",
        detail: "Rinse with clean saline or artificial tears to float debris out.",
      },
      { title: "Check your lens", detail: "If you wear contacts, remove and inspect the lens." },
    ],
    seekCare: [
      "An object you can't flush out, or that's embedded",
      "Pain, light sensitivity, or vision change after exposure — seek prompt care",
    ],
    soothing: "rest",
  },
  {
    id: "screen-fatigue",
    title: "Screen fatigue",
    emoji: "💻",
    tagline: "Digital eye strain after work blocks",
    accent: "#9b8cff",
    causes: [
      "Commonly linked to long uninterrupted screen time",
      "May be associated with reduced blinking and close focus",
    ],
    steps: [
      { title: "Stand and look far", detail: "Give your focus a true distance break." },
      { title: "Lower glare", detail: "Dim bright screens and reduce harsh overhead light." },
      { title: "Guided blink reset", detail: "60 seconds of soothing mode resets your blink rhythm." },
    ],
    seekCare: [
      "Strain with frequent headaches or blurred vision",
      "Symptoms that persist away from screens",
    ],
    soothing: "blink-reset",
  },
  {
    id: "contact-discomfort",
    title: "Contact lens discomfort",
    emoji: "👁️",
    tagline: "Lenses feel dry, gritty, or aware",
    accent: "#4fd1c5",
    causes: [
      "Commonly linked to wearing lenses beyond your comfort window",
      "May be associated with deposits, dryness, or a worn lens",
    ],
    steps: [
      { title: "Give your eyes a break", detail: "Switch to glasses for the rest of the day if you can." },
      { title: "Rewet or replace", detail: "Use lens-friendly rewetting drops or a fresh pair." },
      { title: "Respect your wear limit", detail: "Track wear time and aim to stay within your set limit." },
    ],
    seekCare: [
      "Pain, redness, or light sensitivity with lenses in",
      "Discomfort that continues after removing lenses — seek prompt care",
    ],
    soothing: "rest",
  },
];

export function playbookById(id: string): Playbook | undefined {
  return PLAYBOOKS.find((p) => p.id === id);
}

// Maps a reported symptom to its most relevant playbook.
export const SYMPTOM_TO_PLAYBOOK: Record<string, string> = {
  dry: "dry-eyes",
  puffy: "puffy-eyes",
  scratchy: "scratchy-eyes",
  watery: "watery-eyes",
  itchy: "itchy-eyes",
  cloudy: "cloudy-feeling",
  tired: "tired-eyes",
  blurry: "screen-fatigue",
  stuck: "something-stuck",
};

export const URGENT_CARE_FLAGS = [
  "Sudden vision loss or a curtain/shadow over your sight",
  "Severe eye pain, or pain with nausea",
  "A sudden burst of new floaters or flashes of light",
  "Chemical splash, or an injury / embedded object",
  "Eye redness with severe light sensitivity",
];
