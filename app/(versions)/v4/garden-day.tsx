"use client";

import { useEffect, useRef, useState } from "react";
import { City } from "../_shared/site";
import { fragment, moment, vertex } from "./garden-shader";
import s from "./garden-day.module.css";

const OPEN = 12.5, CLOSE = 23.5;
const RUN = 19; // seconds for the whole day
const pictures = ["udaipur-night", "garden", "garden-lights", "bank"];
const samplers = ["plates", "garden", "lamps", "bank"];
const numbers = ["time", "line", "edge", "unit", "shift", "grass", "night", "evening", "dusk", "hush", "veil"] as const;
const vectors = ["high", "middle", "low", "light", "sunColour", "sun", "moon", "flock", "tree"] as const;

/** Afternoon passes quickly, sunset takes its time. */
const pace = (t: number) => t + 0.105 * Math.sin(2 * Math.PI * t);
const spoken = (part: number) => {
  const minutes = Math.round((OPEN + part * (CLOSE - OPEN)) * 12) * 5;
  return `${(Math.floor(minutes / 60) + 11) % 12 + 1}:${String(minutes % 60).padStart(2, "0")} pm`;
};

/** A day in Jaman's garden, from opening to closing. It plays once, follows the scroll into the night, and can be moved by hand. */
export function GardenDay() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dial = useRef<HTMLDivElement>(null);
  const range = useRef<HTMLInputElement>(null);
  const clock = useRef({ played: 0, playing: false, held: null as number | null, wake: () => {} });
  const [flat, setFlat] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const hero = canvas?.closest("section");
    const gl = canvas?.getContext("webgl", { alpha: false, antialias: false, powerPreference: "low-power" });
    if (!canvas || !hero || !gl) { queueMicrotask(() => setFlat(true)); return; }
    const program = gl.createProgram();
    for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    }
    gl.bindAttribLocation(program, 0, "p");
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) { queueMicrotask(() => setFlat(true)); return; }
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    const at = Object.fromEntries([...numbers, ...vectors, "size"].map((name) => [name, gl.getUniformLocation(program, name)]));

    const c = clock.current;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0, seconds = 0, last = 0, slow = 0, quality = 1, visible = true, loaded = 0, gone = false, west = 0.4, level: number | null = null, shown = "";
    if (calm) c.held = 0.53; // a still picture of the sun going down

    const draw = (now: number) => {
      frame = 0;
      if (gone || loaded < pictures.length) return;
      const step = last ? now - last : 0;
      last = now;
      // Lower the resolution on machines that cannot keep up; a pause between frames does not count.
      if (step < 200) slow = Math.max(0, slow + (step > 24 ? 1 : -1));
      if (slow > 24 && quality > 0.5) { slow = 0; quality *= 0.75; fit(); }
      const passed = Math.min(step, 100) / 1000;
      seconds += passed;
      if (c.playing) {
        c.played = Math.min(RUN, c.played + passed);
        if (c.played >= RUN) c.playing = false;
      }
      const scrolled = calm ? 0 : Math.min(1, Math.max(0, scrollY / (hero.offsetHeight * 0.72)));
      const part = Math.max(c.held ?? pace(c.played / RUN), scrolled);
      const now_ = moment(OPEN + part * (CLOSE - OPEN), west, level);
      for (const name of ["night", "evening", "dusk"] as const) gl.uniform1f(at[name], now_[name]);
      for (const name of vectors) if (name !== "tree") gl.uniform3fv(at[name], now_[name]);
      gl.uniform1f(at.time, calm ? 4 : seconds + 20);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      const label = spoken(part);
      dial.current?.style.setProperty("--part", part.toFixed(4));
      if (label !== shown) {
        shown = label;
        if (dial.current) { const now = dial.current.querySelector<HTMLElement>(`.${s.now}`); if (now) now.dataset.time = label; dial.current.dataset.night = String(part > 0.6); }
        if (range.current) { range.current.value = String(Math.round(part * 660)); range.current.setAttribute("aria-valuetext", label); }
      }
      if ((!calm || c.playing) && visible && !document.hidden) frame = requestAnimationFrame(draw);
    };
    const wake = () => { if (!frame) { last = 0; frame = requestAnimationFrame(draw); } };
    c.wake = wake;

    const fit = () => {
      const box = canvas.getBoundingClientRect(), { width, height, top } = box;
      const ratio = Math.min(devicePixelRatio || 1, width < 700 ? 1.6 : 1.25) * quality;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      gl.viewport(0, 0, canvas.width, canvas.height);
      const narrow = matchMedia("(max-width: 800px)").matches;
      // The picture is fitted around the words: palace and tree beneath the headline on phones, beside it elsewhere.
      const title = hero.querySelector("h2")!, words = title.getBoundingClientRect().bottom - top;
      const last = title.lastElementChild!.getBoundingClientRect();
      const foot = hero.querySelector("[data-foot]")!.getBoundingClientRect().top - top;
      const edge = narrow ? foot - 30 : Math.min(foot - 30, height * 0.775);
      const line = narrow ? edge - Math.min(height * 0.1, height - 610, 96) : edge - height * 0.145;
      const feet = narrow ? edge + 20 : Math.min(height * 0.862, edge + height * 0.088);
      const tree = narrow ? Math.min((feet - words + 26) / 1452, width / 1180) : Math.min(height / 1500, width / 1450);
      const unit = narrow ? Math.max(0.1, Math.min(width / 1050, (line - words - 12) / 490)) : Math.max(width * 0.87, 1020) / 2400;
      const shift = width * (narrow ? 0.29 : 0.555) - 1018 * unit;
      west = (shift + (narrow ? 1425 : 578) * unit) / width; // in the gap beside the palace
      level = narrow ? (title.getBoundingClientRect().top - top + last.height * 0.5) / line : null;
      // The old town thins out where the last line of the headline would run over it.
      const veil = !narrow && words > line - 250 * unit ? Math.max(0, (last.right - box.left - shift) / unit - 10) : 0;
      gl.uniform1f(at.veil, veil);
      const uniforms = {
        line, edge, unit, shift, grass: narrow ? 0.34 : Math.max(0.5, (height - edge) / 330),
      };
      for (const [name, value] of Object.entries(uniforms)) gl.uniform1f(at[name], value * ratio);
      gl.uniform1f(at.hush, narrow ? 1 : 0);
      gl.uniform2f(at.size, canvas.width, canvas.height);
      gl.uniform3f(at.tree, (width * (narrow ? 0.76 : 0.95) - 800 * tree) * ratio, (feet - 1452 * tree) * ratio, tree * ratio);
      wake();
    };

    pictures.forEach((name, index) => {
      const image = new Image();
      image.onload = () => {
        if (gone) return;
        const grey = index % 2 === 0;
        gl.activeTexture(gl.TEXTURE0 + index);
        gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
        gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
        gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !grey);
        const format = grey ? gl.LUMINANCE : gl.RGBA;
        gl.texImage2D(gl.TEXTURE_2D, 0, format, format, gl.UNSIGNED_BYTE, image);
        for (const [key, value] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, key, value);
        gl.uniform1i(gl.getUniformLocation(program, samplers[index]), index);
        if (++loaded < pictures.length) return;
        canvas.dataset.ready = "true";
        fit();
        if (!calm) setTimeout(() => { if (!gone && c.held === null) { c.playing = true; wake(); } }, 900);
      };
      image.onerror = () => setFlat(true);
      image.src = `/media/versions/${name}.webp`;
    });

    const lost = (event: Event) => { event.preventDefault(); setFlat(true); };
    const watch = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible) wake(); });
    const resize = new ResizeObserver(fit);
    watch.observe(canvas);
    resize.observe(canvas);
    void document.fonts.ready.then(() => { if (!gone) fit(); });
    document.addEventListener("visibilitychange", wake);
    canvas.addEventListener("webglcontextlost", lost);
    return () => {
      gone = true;
      cancelAnimationFrame(frame);
      watch.disconnect();
      resize.disconnect();
      document.removeEventListener("visibilitychange", wake);
      canvas.removeEventListener("webglcontextlost", lost);
    };
  }, []);

  return (
    <>
      <div className={s.view} aria-hidden="true">{flat ? <City /> : <canvas ref={canvasRef} />}</div>
      {!flat && (
        <div className={s.dial} ref={dial}>
          <span className={s.now} data-time="12:30 pm" aria-hidden="true" />
          <input ref={range} type="range" min={0} max={660} step={5} defaultValue={0} aria-label="Time of day in the garden" aria-valuetext="12:30 pm"
            onInput={(event) => {
              const c = clock.current;
              c.held = Number(event.currentTarget.value) / 660;
              c.playing = false;
              c.wake();
            }} />
          <span aria-hidden="true">12:30 pm</span>
          <span aria-hidden="true">11:30 pm</span>
        </div>
      )}
    </>
  );
}
