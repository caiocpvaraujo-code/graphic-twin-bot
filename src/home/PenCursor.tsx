import { useEffect, useRef, useState } from "react";

/* Ponta de caneta laranja que fala. No topo da página ela pede para rolar;
   em cima de algo clicável, diz o que vai acontecer (atributo data-cursor). */
const PenCursor = () => {
  const dot = useRef<HTMLDivElement>(null);
  const tag = useRef<HTMLDivElement>(null);
  const [text, setText] = useState("");
  const [touch, setTouch] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(hover: none)").matches) {
      setTouch(true);
      return;
    }
    let mx = -100,
      my = -100,
      tx = -100,
      ty = -100,
      raf = 0;
    let hoverText = "";

    const decide = () => {
      if (hoverText) return hoverText;
      return window.scrollY < 60 ? "rola pra baixo" : "";
    };
    const onMove = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
      const el = (e.target as HTMLElement | null)?.closest?.("[data-cursor]") as HTMLElement | null;
      hoverText = el?.dataset.cursor || "";
      setText(decide());
    };
    const onScroll = () => {
      const el = document.elementFromPoint(mx, my)?.closest("[data-cursor]") as HTMLElement | null;
      hoverText = el?.dataset.cursor || "";
      setText(decide());
    };
    const loop = () => {
      tx += (mx - tx) * 0.2;
      ty += (my - ty) * 0.2;
      if (dot.current) dot.current.style.transform = `translate(${mx}px, ${my}px)`;
      if (tag.current) tag.current.style.transform = `translate(${tx + 16}px, ${ty + 14}px)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("scroll", onScroll, { passive: true });
    raf = requestAnimationFrame(loop);
    setText(decide());
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  if (touch) return null;
  return (
    <>
      <div
        ref={dot}
        aria-hidden
        className="fixed left-0 top-0 z-[1000] pointer-events-none -ml-[5px] -mt-[5px] w-[10px] h-[10px] rounded-full"
        style={{ background: "var(--pen)" }}
      />
      <div
        ref={tag}
        aria-hidden
        className="fixed left-0 top-0 z-[1000] pointer-events-none font-sw text-[0.78rem] font-medium whitespace-nowrap px-2 py-1 transition-opacity duration-200"
        style={{ background: "var(--pen)", color: "var(--ink)", opacity: text ? 1 : 0 }}
      >
        {text}
      </div>
    </>
  );
};

export default PenCursor;
