import { useMagnetic } from "@/hooks/useMagnetic";

// Wrapper that gives any clickable a magnetic-hover effect. Renders <a> if href
// is supplied, otherwise <button>. Pass `strength` 0..0.5 to tune attraction.
export function MagneticButton({
  children,
  href,
  onClick,
  primary = false,
  strength = 0.25,
  external = false,
  className = "",
  ...rest
}) {
  const ref = useMagnetic(strength);
  const klass = `btn ${primary ? "primary" : ""} ${className}`.trim();
  const arrow = <span className="arr" aria-hidden="true">↗</span>;

  if (href) {
    return (
      <a
        ref={ref}
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noreferrer" : undefined}
        className={klass}
        {...rest}
      >
        {children} {arrow}
      </a>
    );
  }
  return (
    <button ref={ref} type="button" onClick={onClick} className={klass} {...rest}>
      {children} {arrow}
    </button>
  );
}
