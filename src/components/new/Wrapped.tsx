import Image from "next/image";

/** T3 Code's own year summary card, shown as exported. */
export function Wrapped() {
  return (
    <Image
      className="t3-wrapped"
      src="/t3-wrapped-2026.png"
      width={2000}
      height={1125}
      sizes="(min-width: 1100px) 1024px, 100vw"
      alt="T3 Code Wrapped 2026. Main model: Opus 5.5, for 46 days. 29 agents at once, top 2%. 94 agent hours in one day. Busiest hour: 9 PM. 2,624 prompts, 89 of them in one thread. 116 active days. A monthly chart from May to December shows mostly Codex until October, then mostly Claude."
    />
  );
}
