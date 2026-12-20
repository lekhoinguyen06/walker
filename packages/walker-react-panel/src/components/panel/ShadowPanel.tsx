import { useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import panelCss from "../../styles/globals.css?inline";

export default function ShadowPanel({ children }: { children?: ReactNode }) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [shadow, setShadow] = useState<ShadowRoot | null>(null);
  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    setShadow(host.shadowRoot ?? host.attachShadow({ mode: "open" }));
  }, []);
  return (
    <div ref={hostRef}>
      {shadow
        ? createPortal(
            <>
              <style>{panelCss}</style>
              {children}
            </>,
            shadow,
          )
        : null}
    </div>
  );
}
