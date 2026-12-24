"use client";

import { useEffect, useRef } from "react";
import { ease, fragment, moment, vertex } from "./light-shader";
import s from "./daylight.module.css";

const OPEN = 12.5, CLOSE = 23.5;
const numbers = ["ratio", "unit", "time", "scroll", "stretch", "sharp", "lattice", "window", "flies"] as const;
const pictures = { leaves: "leaf-shade", jaali: "jaali-shade" };

const spoken = (clock: number) => {
  const minutes = Math.round(clock * 12) * 5;
  return `${(Math.floor(minutes / 60) + 11) % 12 + 1}:${String(minutes % 60).padStart(2, "0")} pm`;
};

/** Carries the page from opening to closing as it is read. Elements say when they happen with `data-hour="14"`, or
 * `data-hour="17.8 19.8"` for a scene that lasts; the light on the wall behind them follows. */
export function Daylight() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const railRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current, rail = railRef.current, page = canvas?.parentElement;
    if (!canvas || !rail || !page) return;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

    // ---- the clock: where on the page each hour falls ----
    let stops: { y: number; clock: number }[] = [{ y: 0, clock: OPEN }];
    const measure = () => {
      const from = scrollY, end = document.documentElement.scrollHeight - innerHeight;
      stops = [{ y: 0, clock: OPEN }];
      page.querySelectorAll<HTMLElement>("[data-hour]").forEach((element) => {
        const box = element.getBoundingClientRect(), top = box.top + from, times = element.dataset.hour!.split(" ").map(Number);
        const places = times.length > 1 ? [top, top + box.height - innerHeight] : [top + box.height / 2 - innerHeight / 2];
        places.forEach((y, index) => { if (y > stops[stops.length - 1].y + 1) stops.push({ y, clock: times[index] }); });
      });
      stops.push({ y: Math.max(end, stops[stops.length - 1].y + 1), clock: CLOSE });
    };
    const read = (y: number) => {
      const next = Math.max(1, stops.findIndex((stop) => stop.y >= y));
      const a = stops[next - 1], b = stops[next];
      return a.clock + (b.clock - a.clock) * Math.min(1, Math.max(0, (y - a.y) / (b.y - a.y)));
    };

    // ---- the wall ----
    const gl = canvas.getContext("webgl", { alpha: false, antialias: false, powerPreference: "low-power" });
    const program = gl?.createProgram();
    let ready = false, waiting = Object.keys(pictures).length;
    if (gl && program) {
      for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
        const shader = gl.createShader(type)!;
        gl.shaderSource(shader, source);
        gl.compileShader(shader);
        gl.attachShader(program, shader);
      }
      gl.bindAttribLocation(program, 0, "p");
      gl.linkProgram(program);
      ready = Boolean(gl.getProgramParameter(program, gl.LINK_STATUS));
      if (ready) {
        gl.useProgram(program);
        gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
        gl.enableVertexAttribArray(0);
        gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
      }
    }
    const at = Object.fromEntries([...numbers, "size", "slide", "turn", "lit", "shade", "bird", "lamps"].map((name) => [name, ready ? gl!.getUniformLocation(program!, name) : null]));

    const lanterns = [...page.querySelectorAll<HTMLElement>("[data-lantern]")];
    const slide = [340, 120];
    let frame = 0, gone = false, quality = 1, slow = 0, last = 0, drawn = 0, seconds = 20, position = scrollY, unit = 1, ratio = 1, label = "", cast = "";
    let shownClock = -1;

    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      const y = scrollY, moved = y - position, clock = read(y), step = now - last;
      last = now;
      if (Math.abs(clock - shownClock) > 0.001 || moved) {
        shownClock = clock;
        const time = spoken(clock), low = ease(13, 18, clock);
        rail.style.setProperty("--part", ((clock - OPEN) / (CLOSE - OPEN)).toFixed(4));
        if (time !== label) { label = time; rail.dataset.time = time; }
        page.dataset.night = String(clock > 18.75);
        page.dataset.moved = String(y > 24);
        // The shadow behind each picture slides out and away from the sun.
        const next = `${Math.round(8 + 34 * low)}px ${Math.round(20 - 6 * low)}px`;
        if (next !== cast) { cast = next; const [x, down] = next.split(" "); page.style.setProperty("--cast-x", x); page.style.setProperty("--cast-y", down); }
      }
      if (!ready || waiting || document.hidden) { position = y; return; }
      // Leaves barely move, so a resting page needs fewer frames.
      if (!moved && (calm ? drawn && clock === shownClock && now - drawn < 400 : now - drawn < 30)) return;
      if (moved && step < 120) slow = Math.max(0, slow + (step > 24 ? 1 : -1));
      if (slow > 20 && quality > 0.5) { slow = 0; quality *= 0.75; fit(); }
      seconds += calm ? 0 : Math.min(now - drawn, 100) / 1000;
      drawn = now;
      position = y;

      const view = moment(clock), cos = Math.cos(view.angle), sin = Math.sin(view.angle), travel = moved / unit;
      slide[0] += cos * sin * travel * (1 / view.stretch - 1);
      slide[1] += travel * (sin * sin / view.stretch + cos * cos);
      const values = { ratio, unit, time: seconds, scroll: y / unit, stretch: view.stretch, sharp: view.sharp, lattice: view.lattice, flies: view.flies, window: innerWidth < 800 ? 90 : 420 - (clock - 17) * 90 };
      for (const name of numbers) gl!.uniform1f(at[name], values[name]);
      gl!.uniform2f(at.size, canvas.width, canvas.height);
      gl!.uniform2f(at.slide, slide[0] + (clock - OPEN) * 46, slide[1]);
      gl!.uniform2f(at.turn, cos, sin);
      gl!.uniform3fv(at.lit, view.lit);
      gl!.uniform3fv(at.shade, view.shade);
      const flight = (seconds % 13 - 8) / 4.2, day = clock < 18.2 && !calm;
      gl!.uniform3f(at.bird, innerWidth * (1.15 - 1.3 * flight), innerHeight * (0.74 - 0.5 * flight), day && flight > 0 && flight < 1 ? 0.8 : 0);
      const lamps = new Float32Array(12);
      if (view.lamps) {
        let used = 0;
        for (const lantern of lanterns) {
          const box = lantern.getBoundingClientRect();
          if (!box.width || used > 3 || box.bottom < -500 * unit || box.top > innerHeight + 300 * unit) continue;
          lamps.set([box.left + box.width / 2, box.bottom - box.width * 0.62, view.lamps * Math.min(1, box.width / (96 * unit))], used++ * 3);
        }
      }
      gl!.uniform3fv(at.lamps, lamps);
      gl!.drawArrays(gl!.TRIANGLES, 0, 3);
    };

    const fit = () => {
      measure();
      unit = Math.max(innerWidth, innerHeight * 0.95) / 1440;
      ratio = Math.min(devicePixelRatio || 1, 1.25) * quality;
      const box = canvas.getBoundingClientRect();
      canvas.width = Math.round(box.width * ratio);
      canvas.height = Math.round(box.height * ratio);
      gl?.viewport(0, 0, canvas.width, canvas.height);
      drawn = 0;
    };

    if (ready) Object.entries(pictures).forEach(([name, file], index) => {
      const image = new Image();
      image.onload = () => {
        if (gone) return;
        gl!.activeTexture(gl!.TEXTURE0 + index);
        gl!.bindTexture(gl!.TEXTURE_2D, gl!.createTexture());
        gl!.texImage2D(gl!.TEXTURE_2D, 0, gl!.RGB, gl!.RGB, gl!.UNSIGNED_BYTE, image);
        gl!.generateMipmap(gl!.TEXTURE_2D);
        gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_MIN_FILTER, gl!.LINEAR_MIPMAP_LINEAR);
        gl!.uniform1i(gl!.getUniformLocation(program!, name), index);
        if (!--waiting) page.dataset.live = "true";
      };
      image.src = `/media/versions/${file}.webp`;
    });

    const lost = (event: Event) => { event.preventDefault(); ready = false; delete page.dataset.live; };
    const resize = new ResizeObserver(fit);
    resize.observe(page);
    resize.observe(canvas);
    canvas.addEventListener("webglcontextlost", lost);
    fit();
    frame = requestAnimationFrame(tick);
    return () => {
      gone = true;
      cancelAnimationFrame(frame);
      resize.disconnect();
      canvas.removeEventListener("webglcontextlost", lost);
    };
  }, []);

  return (
    <>
      <canvas ref={canvasRef} className={s.wall} aria-hidden="true" />
      <div ref={railRef} className={s.rail} data-time="12:30 pm" aria-hidden="true"><i /></div>
    </>
  );
}
