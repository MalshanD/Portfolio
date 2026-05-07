// variants.js — reusable Framer Motion variants.
// All animations use transform + opacity (GPU-only) — no width/height/top/left.

const EASE = [0.2, 0.8, 0.2, 1]; // editorial cubic — same curve as the CSS

// Fade + lift, used for sections and standalone reveals.
export const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: EASE },
  },
};

export const fadeIn = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.9, ease: EASE } },
};

// Stagger container for grids / lists.
export const stagger = (delay = 0, gap = 0.08) => ({
  hidden: {},
  show: {
    transition: {
      delayChildren: delay,
      staggerChildren: gap,
    },
  },
});

// Word-mask reveal — used for the display headline.
export const wordReveal = {
  hidden: { y: "110%" },
  show: {
    y: "0%",
    transition: { duration: 0.9, ease: EASE },
  },
};

// Route page-in / page-out: fade scale, no layout cost.
export const pageTransition = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
  exit: { opacity: 0, y: -8, transition: { duration: 0.3, ease: EASE } },
};

// Card hover lift — applied via whileHover.
export const cardHover = {
  rest: { y: 0 },
  hover: { y: -4, transition: { duration: 0.35, ease: EASE } },
};
