import { useEffect, useRef, type ElementType, type ReactNode } from "react";

interface Props {
  as?: ElementType;
  children: string;
  className?: string;
  delay?: number;
}

export default function SplitText({ as: Tag = "h2", children, className, delay = 0 }: Props) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          el.querySelectorAll<HTMLElement>("[data-char]").forEach((c, i) => {
            c.style.transitionDelay = `${delay + i * 18}ms`;
            c.style.opacity = "1";
            c.style.transform = "translateY(0)";
          });
          obs.disconnect();
        }
      });
    }, { threshold: 0.15 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [delay, children]);

  const words = children.split(" ");
  const nodes: ReactNode[] = [];
  let idx = 0;
  words.forEach((w, wi) => {
    [...w].forEach((ch) => {
      nodes.push(
        <span
          key={`${wi}-${idx}`}
          data-char
          style={{
            display: "inline-block",
            opacity: 0,
            transform: "translateY(0.6em)",
            transition: "opacity .6s ease, transform .6s cubic-bezier(.2,.7,.3,1)",
          }}
        >
          {ch}
        </span>
      );
      idx++;
    });
    if (wi < words.length - 1) {
      nodes.push(<span key={`s-${wi}`}>&nbsp;</span>);
    }
  });

  return <Tag ref={ref as never} className={className}>{nodes}</Tag>;
}
