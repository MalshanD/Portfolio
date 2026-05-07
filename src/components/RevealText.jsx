import { motion } from "framer-motion";
import { fadeUp, stagger, wordReveal } from "@/animations/variants";
import { useReducedMotion } from "@/hooks/useReducedMotion";

// Generic scroll-triggered fade-up wrapper. Use for any block.
export function Reveal({ children, delay = 0, className = "", as = "div" }) {
  const reduced = useReducedMotion();
  const Tag = motion[as] || motion.div;
  if (reduced) return <Tag className={className}>{children}</Tag>;
  return (
    <Tag
      className={className}
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2, margin: "0px 0px -10% 0px" }}
      transition={{ delay }}
    >
      {children}
    </Tag>
  );
}

// Word-by-word mask reveal — used for hero headlines.
// Pass an array of strings; each becomes a word. Use `<i>...</i>` inside a
// string to italicise that word in ember.
export function RevealWords({ words = [], className = "", as = "h1" }) {
  const reduced = useReducedMotion();
  const Tag = motion[as] || motion.h1;

  if (reduced) {
    return (
      <Tag className={className}>
        {words.map((w, i) => (
          <span
            key={i}
            dangerouslySetInnerHTML={{ __html: w }}
            style={{ display: "inline-block", marginRight: "0.18em" }}
          />
        ))}
      </Tag>
    );
  }

  return (
    <Tag className={className}>
      <motion.span
        variants={stagger(0, 0.12)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.4 }}
        style={{ display: "inline" }}
      >
        {words.map((w, i) => (
          <span
            key={i}
            style={{ display: "inline-block", overflow: "hidden", verticalAlign: "top" }}
          >
            <motion.span
              variants={wordReveal}
              style={{ display: "inline-block", marginRight: "0.18em" }}
              dangerouslySetInnerHTML={{ __html: w }}
            />
          </span>
        ))}
      </motion.span>
    </Tag>
  );
}
