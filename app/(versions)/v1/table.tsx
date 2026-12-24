import Image from "next/image";
import type { Vars } from "../_shared/motion";
import s from "./table.module.css";

type Dish = { name: string; size: [number, number]; at: [centre: number, foot: number, width: number] };

// Places are measured on the 2400 × 900 drawing; dishes are set down in this order.
const drink = (...at: Dish["at"]): Dish => ({ name: "drink", size: [471, 911], at });
const samosa = (...at: Dish["at"]): Dish => ({ name: "samosa", size: [606, 512], at });
const served: Record<"feast" | "snack", Dish[]> = {
  feast: [
    drink(955, 560, 176),
    samosa(2120, 612, 400),
    { name: "bhuna", size: [658, 539], at: [700, 700, 500] },
    { name: "sliders", size: [616, 484], at: [1730, 700, 520] },
    { name: "biryani", size: [707, 715], at: [1190, 800, 640] },
  ],
  snack: [drink(1030, 600, 184), samosa(1226, 690, 420)],
};

function Part({ name, at }: { name: string; at?: string }) {
  return <use href={`/media/versions/table.svg#${name}`} data-part={name} transform={at && `translate(${at})`} />;
}

/** Jaman’s table in line, with its own dishes set down on it. Decorative. */
export function Table({ className = "", serve }: { className?: string; serve: "feast" | "snack" }) {
  const feast = serve === "feast";
  return (
    <div className={`${s.table} ${className}`} aria-hidden="true">
      <svg viewBox="0 0 2400 900" className={s.wall}>
        <Part name="chairs" />
        {!feast && ["370 -330", "2030 -330"].map((at) => <g key={at} className={s.sway}><Part name="lantern" at={at} /></g>)}
      </svg>
      <div className={s.top} />
      <svg viewBox="0 0 2400 900" className={s.cloth}><Part name="cloth" /><Part name="props" /></svg>
      {served[serve].map(({ name, size, at: [x, foot, width] }, index) => (
        <Image key={name} src={`/media/versions/dish-${name}.webp`} alt="" width={size[0]} height={size[1]} loading="eager"
          sizes={`(max-width: 700px) ${Math.round(width / 2)}px, ${Math.round(width / 24)}vw`} className={s.dish}
          style={{ "--x": `${(x - width / 2) / 24}%`, "--foot": `${(900 - foot) / 9}%`, "--w": `${width / 24}%`, "--i": index } as Vars} />
      ))}
      {feast && <svg viewBox="0 0 2400 900" className={s.steam}><Part name="steam" at="690 440" /><Part name="steam" at="1130 200" /></svg>}
    </div>
  );
}

export function Lantern({ className = "" }: { className?: string }) {
  return <svg viewBox="-70 0 140 250" className={`${s.lantern} ${className}`} aria-hidden="true"><g className={s.sway}><Part name="lantern" /></g></svg>;
}
