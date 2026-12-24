import type { ReactNode } from "react";
import s from "./arch.module.css";

// Outlines of a cusped arch: in pixels for the painted border, and as parts of the box for cutting the picture.
const shapes = {
  tall: {
    width: 600, height: 860,
    line: "M0 860L0 353.4Q0 347.4 17 350A89.1 89.1 0 0 1 41.5 217.2A67.8 67.8 0 0 1 97.6 131.1A57.1 57.1 0 0 1 167.5 80.1A49.2 49.2 0 0 1 238.3 56.8C259.9 35.2 287.7 28.4 300 0C312.3 28.4 340.1 35.2 361.7 56.8A49.2 49.2 0 0 1 432.5 80.1A57.1 57.1 0 0 1 502.4 131.1A67.8 67.8 0 0 1 558.5 217.2A89.1 89.1 0 0 1 583 350Q600 347.4 600 353.4L600 860Z",
    cut: "M0 1L0 0.4109Q0 0.404 0.0283 0.407A0.1485 0.1036 0 0 1 0.0691 0.2526A0.1131 0.0789 0 0 1 0.1627 0.1524A0.0952 0.0664 0 0 1 0.2791 0.0931A0.0821 0.0573 0 0 1 0.3972 0.066C0.4332 0.0409 0.4794 0.033 0.5 0C0.5206 0.033 0.5668 0.0409 0.6028 0.066A0.0821 0.0573 0 0 1 0.7209 0.0931A0.0952 0.0664 0 0 1 0.8373 0.1524A0.1131 0.0789 0 0 1 0.9309 0.2526A0.1485 0.1036 0 0 1 0.9717 0.407Q1 0.404 1 0.4109L1 1Z",
  },
  wide: {
    width: 1200, height: 860,
    line: "M0 860L0 434.8Q0 426.4 24 430A98 98 0 0 1 59.3 285.8A86.5 86.5 0 0 1 143.2 185.2A86.4 86.4 0 0 1 254.6 116.3A84.5 84.5 0 0 1 375.9 75.3A79.9 79.9 0 0 1 495.5 56C532.1 34.7 579.1 28 600 0C620.9 28 667.9 34.7 704.5 56A79.9 79.9 0 0 1 824.1 75.3A84.5 84.5 0 0 1 945.4 116.3A86.4 86.4 0 0 1 1056.8 185.2A86.5 86.5 0 0 1 1140.7 285.8A98 98 0 0 1 1176 430Q1200 426.4 1200 434.8L1200 860Z",
    cut: "M0 1L0 0.5056Q0 0.4958 0.02 0.5A0.0817 0.1139 0 0 1 0.0494 0.3323A0.0721 0.1006 0 0 1 0.1194 0.2153A0.072 0.1005 0 0 1 0.2122 0.1352A0.0704 0.0983 0 0 1 0.3133 0.0875A0.0666 0.0929 0 0 1 0.4129 0.0651C0.4434 0.0404 0.4826 0.0325 0.5 0C0.5174 0.0325 0.5566 0.0404 0.5871 0.0651A0.0666 0.0929 0 0 1 0.6867 0.0875A0.0704 0.0983 0 0 1 0.7878 0.1352A0.072 0.1005 0 0 1 0.8806 0.2153A0.0721 0.1006 0 0 1 0.9506 0.3323A0.0817 0.1139 0 0 1 0.98 0.5Q1 0.4958 1 0.5056L1 1Z",
  },
};

type Shape = keyof typeof shapes;

/** An opening in the wall, cusped like the arches of a haveli, with a painted border. `turning` is wide, and tall on phones. */
export function Arch({ shape, className = "", children }: { shape: Shape | "turning"; className?: string; children: ReactNode }) {
  const outlines: Shape[] = shape === "turning" ? ["wide", "tall"] : [shape];
  return (
    <div className={`${s.arch} ${s[shape]} ${className}`}>
      {outlines.map((name) => {
        const { width, height, line, cut } = shapes[name];
        return (
          <svg key={name} viewBox={`0 0 ${width} ${height}`} data-shape={name} aria-hidden="true">
            <clipPath id={`arch-${name}`} clipPathUnits="objectBoundingBox"><path d={cut} /></clipPath>
            <path d={line} data-line="outer" />
            <path d={line} data-line="band" />
            <path d={line} data-line="beads" />
            <path d={line} data-line="inner" />
          </svg>
        );
      })}
      <div>{children}</div>
    </div>
  );
}

const brass = {
  ring: "M100 6a13 13 0 1 0 .1 0ZM100 32v10",
  metal: "M88 60C88 48 94 42 100 40C106 42 112 48 112 60ZM40 158C44 128 66 112 82 96C90 86 92 74 92 62H108C108 74 110 86 118 96C134 112 156 128 160 158ZM20 330H180L170 346H30ZM44 346H156L128 366H72ZM92 366H108L100 386ZM28 176H172V330H28Z",
  eave: "M22 176L34 156H166L178 176Z",
  glass: "M32.7 316V234C32.7 210 40.2 206 46 190C51.8 206 59.3 210 59.3 234V316ZM73.4 316V234C73.4 210 88.5 206 100 190C111.5 206 126.6 210 126.6 234V316ZM140.7 316V234C140.7 210 148.2 206 154 190C159.8 206 167.3 210 167.3 234V316Z",
  lattice: "M32.7 238L46 257L59.3 238M32.7 257L46 238L59.3 257M32.7 257L46 276L59.3 257M32.7 276L46 257L59.3 276M32.7 276L46 295L59.3 276M32.7 295L46 276L59.3 295M32.7 295L46 314L59.3 295M32.7 314L46 295L59.3 314M73.4 238L100 257L126.6 238M73.4 257L100 238L126.6 257M73.4 257L100 276L126.6 257M73.4 276L100 257L126.6 276M73.4 276L100 295L126.6 276M73.4 295L100 276L126.6 295M73.4 295L100 314L126.6 295M73.4 314L100 295L126.6 314M140.7 238L154 257L167.3 238M140.7 257L154 238L167.3 257M140.7 257L154 276L167.3 257M140.7 276L154 257L167.3 276M140.7 276L154 295L167.3 276M140.7 295L154 276L167.3 295M140.7 295L154 314L167.3 295M140.7 314L154 295L167.3 314",
  bars: "M64 176V330M136 176V330",
  spark: "M52.8 139.4L54.7 146L52.8 152.6L50.8 146ZM61 139.4L64 146L61 152.6L58 146ZM72.2 139.4L75.9 146L72.2 152.6L68.5 146ZM85.6 139.4L89.8 146L85.6 152.6L81.3 146ZM100 139.4L104.4 146L100 152.6L95.6 146ZM114.4 139.4L118.7 146L114.4 152.6L110.2 146ZM127.8 139.4L131.5 146L127.8 152.6L124.1 146ZM139 139.4L142 146L139 152.6L136 146ZM147.2 139.4L149.2 146L147.2 152.6L145.3 146ZM69.5 120.3L71.3 126L69.5 131.7L67.7 126ZM77.2 120.3L80.1 126L77.2 131.7L74.3 126ZM87.8 120.3L91.4 126L87.8 131.7L84.3 126ZM100 120.3L103.8 126L100 131.7L96.2 126ZM112.2 120.3L115.7 126L112.2 131.7L108.6 126ZM122.8 120.3L125.7 126L122.8 131.7L119.9 126ZM130.5 120.3L132.3 126L130.5 131.7L128.7 126ZM83.2 103.2L84.9 108L83.2 112.8L81.4 108ZM90.4 103.2L93.2 108L90.4 112.8L87.6 108ZM100 103.2L103.2 108L100 112.8L96.8 108ZM109.6 103.2L112.4 108L109.6 112.8L106.8 108ZM116.8 103.2L118.6 108L116.8 112.8L115.1 108Z",
};

/** A pierced brass lantern on a chain. It is lit when night falls on the page, and lights the wall behind it. */
export function Lantern({ className = "" }: { className?: string }) {
  return (
    <div className={`${s.lantern} ${className}`} data-lantern aria-hidden="true">
      <svg viewBox="0 0 200 392">
        <defs>
          <linearGradient id="brass"><stop offset="0" stopColor="#3f2413" /><stop offset=".3" stopColor="#9a6630" /><stop offset=".45" stopColor="#d9a962" /><stop offset=".62" stopColor="#8a5628" /><stop offset="1" stopColor="#321a0d" /></linearGradient>
          <radialGradient id="flame" gradientUnits="userSpaceOnUse" cx="100" cy="272" r="96"><stop offset="0" stopColor="#fff6d6" /><stop offset=".3" stopColor="#ffd684" /><stop offset=".7" stopColor="#f59a3c" /><stop offset="1" stopColor="#b9561c" /></radialGradient>
        </defs>
        <path d={brass.ring} fill="none" stroke="#9a6630" strokeWidth="4" />
        <path d={brass.metal} fill="url(#brass)" />
        <path d={brass.eave} fill="url(#brass)" stroke="#321a0d" strokeWidth="1.5" />
        <path d={brass.glass} fill="#4b3320" />
        <path d={brass.spark} fill="#2b170b" />
        <g><path d={brass.glass} fill="url(#flame)" /><path d={brass.spark} fill="#ffe3a0" /></g>
        <path d={brass.lattice} fill="none" stroke="#4f2d12" strokeWidth="2.4" />
        <path d={brass.bars} stroke="#321a0d" strokeWidth="2" />
      </svg>
    </div>
  );
}
