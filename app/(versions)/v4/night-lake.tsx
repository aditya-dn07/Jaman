"use client";

import { useEffect, useRef, useState } from "react";
import { City } from "../_shared/site";

// One image holds five grey plates, top to bottom: shapes by depth, line work, window openings,
// their glow, and the moment in the evening at which each window is lit.
const PLATES = "/media/versions/udaipur-night.webp";

const vertex = "attribute vec2 p; void main() { gl_Position = vec4(p, 0., 1.); }";
const fragment = `
precision highp float;
uniform vec2 size; uniform float time, evening, shore, unit, shift; uniform sampler2D plates;
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
float plate(vec2 c, float n) { vec2 u = c / vec2(2400., 560.); if (u.x < 0. || u.x > 1. || u.y < 0. || u.y > .998) return 0.; return texture2D(plates, vec2(u.x, (n + clamp(u.y, .002, .996)) / 5.)).r; }
const vec3 gold = vec3(1., .69, .3);
float edge(vec2 c) { return smoothstep(0., 300., c.x) * smoothstep(2400., 2200., c.x); } // both ends dissolve in haze
vec3 sky(vec2 q) { // q.y runs from 0 at the top of the page to 1 at the shore
  vec3 c = mix(vec3(.028, .05, .15), vec3(.085, .13, .32), smoothstep(0., .62, q.y));
  vec3 dusk = mix(vec3(.74, .37, .28), vec3(.27, .19, .36), evening);
  return mix(c, dusk, smoothstep(.42, 1.04, q.y) * mix(.9, .55, evening));
}
vec4 city(vec2 c, vec2 q) { // colour and cover of the far bank
  float depth = plate(c, 0.); float cover = smoothstep(.04, .16, depth) * edge(c);
  vec3 body = mix(sky(vec2(q.x, .8)) * .72, vec3(.036, .05, .125), smoothstep(.2, .78, depth));
  float at = plate(c, 4.), on = smoothstep(at, at + .05, evening * 1.08);
  float flame = .84 + .16 * sin(time * (1.4 + at * 3.) + at * 120.);
  float glow = plate(c, 3.) * on;
  float wide = plate(c + vec2(0., 7.), 3.) * smoothstep(.2, 1., evening);
  body += vec3(.33, .4, .68) * plate(c, 1.) * .3 + gold * plate(c, 1.) * wide * .62;
  body += gold * (plate(c, 2.) * on * flame * 1.25 + glow * .34 + wide * .2);
  return vec4(body, cover);
}
void main() {
  vec2 px = vec2(gl_FragCoord.x, size.y - gl_FragCoord.y); float line = shore * size.y;
  vec2 q = vec2(px.x / size.x, px.y / line); vec2 c = vec2((px.x - shift) / unit, 528. + (px.y - line) / unit);
  vec3 col;
  if (c.y < 558.) {
    col = sky(q);
    vec2 g = px / (size.y / 260.); float s = hash(floor(g)); vec2 o = fract(g) - .5;
    col += vec3(.8, .85, 1.) * step(.986, s) * smoothstep(.34, 0., length(o + (vec2(hash(floor(g) + 3.), hash(floor(g) + 7.)) - .5) * .5)) * (.35 + .4 * sin(time * (.6 + s * 2.) + s * 300.)) * smoothstep(.8, .1, q.y) * smoothstep(.1, .8, evening);
    vec4 far = city(c, q); float air = plate(c, 3.) * edge(c) * smoothstep(.2, 1., evening) * (1. - far.a);
    col = mix(col, far.rgb, far.a) + gold * air * .42;
    if (c.y > 530. && far.a < .5) col = vec3(-1.);
  } else col = vec3(-1.);
  if (col.r < 0.) { // the lake
    float d = max(px.y - line, 0.), near = d / (size.y - line);
    float k = 1. / (.018 + near * .11);
    float wave = noise(vec2(px.x / size.y * k * 1.5 + time * .22, near * k * 9. - time * .7)) - .5;
    float fine = noise(vec2(px.x / size.y * k * 5. - time * .3, near * k * 26. + time * 1.1)) - .5;
    vec2 bend = vec2((wave * 1.5 + fine * .8) * (5. + near * 74.), (wave + fine) * (4. + near * 30.));
    vec2 r = vec2(c.x + bend.x, 534. - d / unit * .74 + bend.y);
    vec4 back = city(r, vec2(q.x, 1. - near * .9));
    vec3 above = sky(vec2(q.x, clamp(1.02 - near * 1.15 + wave * .1, 0., 1.)));
    col = mix(above, back.rgb, back.a) * mix(.74, .4, near);
    float streak = 0.; for (int i = 0; i < 5; i++) streak += plate(vec2(c.x + bend.x * .7, 520. - float(i) * 34.), 3.) * (1. - float(i) * .14);
    streak *= edge(c);
    col += gold * streak * .17 * smoothstep(1., .02, near) * smoothstep(.2, 1., evening) * (.5 + 1.1 * smoothstep(-.1, .34, wave + fine * .8));
    col = mix(col, vec3(.022, .035, .1), smoothstep(.25, 1.1, near) * .72);
    col += vec3(.36, .42, .7) * smoothstep(.3, .47, wave + fine * .5) * .09;
    for (int i = 0; i < 9; i++) { // little lamps set afloat
      float f = float(i), depthAt = .1 + .8 * fract(f * .618 + .13); float s = (.3 + depthAt) * size.y / 900.;
      vec2 at = vec2(fract(f * .381 + .07 + time * .0016 * (1. + depthAt)) * 1.16 - .08, 0.) * size; at.y = line + (size.y - line) * depthAt + sin(time * .8 + f * 2.) * 1.6 * s;
      vec2 e = (px - at) / s; float lit = smoothstep(f * .07 + .24, f * .07 + .36, evening) * (.86 + .14 * sin(time * 7. + f * 9.) * sin(time * 3.1 + f));
      col = mix(col, vec3(.2, .08, .04), smoothstep(1., .8, length(e / vec2(15., 5.5))) * step(-1., e.y));
      col += gold * lit * (.95 * exp(-dot(e / vec2(4.2, 8.5) + vec2(0., .95), e / vec2(4.2, 8.5) + vec2(0., .95))) + .34 * exp(-length(e + vec2(0., 7.)) / 21.) + .1 * exp(-length(e) / 74.));
      vec2 m = vec2(e.x + (wave + fine) * 26., e.y - 8.); col += gold * lit * step(0., m.y) * .5 * exp(-abs(m.x) / 5.) * exp(-m.y / 34.) * (.4 + smoothstep(-.1, .3, fine + wave));
    }
  }
  col += (hash(gl_FragCoord.xy + fract(time)) - .5) / 180.;
  gl_FragColor = vec4(col, 1.);
}`;

/** Udaipur across the lake at dusk. The windows come on one by one and shimmer in the water. */
export function NightLake({ className, horizon = 0.71, centred = false }: { className: string; horizon?: number; centred?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [flat, setFlat] = useState(false);

  useEffect(() => {
    const canvas = ref.current;
    const gl = canvas?.getContext("webgl", { alpha: false, antialias: false, powerPreference: "low-power" });
    if (!canvas || !gl) { queueMicrotask(() => setFlat(true)); return; }
    const program = gl.createProgram();
    for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) { queueMicrotask(() => setFlat(true)); return; }
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.bindAttribLocation(program, 0, "p");
    gl.vertexAttribPointer(gl.getAttribLocation(program, "p"), 2, gl.FLOAT, false, 0, 0);
    const at = (name: string) => gl.getUniformLocation(program, name);
    const [size, time, evening, shore, unit, shift] = ["size", "time", "evening", "shore", "unit", "shift"].map(at);

    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0, started = 0, last = 0, slow = 0, quality = 1, visible = true, ready = false, gone = false;

    const draw = (now: number) => {
      frame = 0;
      if (gone || !ready) return;
      started ||= now;
      // Lower the resolution on machines that cannot keep up; a pause between frames does not count.
      if (now - last < 200) slow = Math.max(0, slow + (now - last > 24 ? 1 : -1));
      last = now;
      if (slow > 24 && quality > 0.5) { slow = 0; quality *= 0.75; fit(); }
      const seconds = (now - started) / 1000;
      gl.uniform1f(time, still ? 4 : seconds);
      // The first lamps are already lit on arrival; the rest follow over nine seconds.
      gl.uniform1f(evening, still ? 1 : Math.min(1, 0.2 + 0.8 * (1 - Math.pow(1 - Math.min(1, seconds / 9), 1.7))));
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (!still && visible && !document.hidden) frame = requestAnimationFrame(draw);
    };
    const play = () => { if (!frame) frame = requestAnimationFrame(draw); };
    const fit = () => {
      const { width, height, top } = canvas.getBoundingClientRect();
      const ratio = Math.min(devicePixelRatio || 1, width < 700 ? 1.6 : 1.25) * quality;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      gl.viewport(0, 0, canvas.width, canvas.height);
      const narrow = matchMedia("(max-width: 800px)").matches;
      const middle = narrow || centred;
      const line = narrow ? Math.max(0.63, horizon - 0.08) : horizon;
      let scale = narrow ? width / 860 : Math.max(width * 1.16, 1300) / 2400;
      if (middle) {
        // The words stand over the palace here, so its towers (490 units tall) must fit beneath them.
        const words = [...(canvas.closest("section")?.querySelectorAll(centred ? "a" : "h2") ?? [])].at(-1);
        if (words) scale = Math.min(scale, Math.max(0.28, (line * height - (words.getBoundingClientRect().bottom - top) - 8) / 490));
      }
      scale *= ratio;
      gl.uniform2f(size, canvas.width, canvas.height);
      gl.uniform1f(shore, line);
      gl.uniform1f(unit, scale);
      // Beside the headline on wide screens, in the middle everywhere else.
      gl.uniform1f(shift, canvas.width * (middle ? 0.5 : 0.66) - 1018 * scale);
      play();
    };

    const image = new Image();
    image.onload = () => {
      if (gone) return;
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.LUMINANCE, gl.LUMINANCE, gl.UNSIGNED_BYTE, image);
      for (const [key, value] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, key, value);
      ready = true;
      canvas.dataset.ready = "true";
      play();
    };
    image.onerror = () => setFlat(true);
    image.src = PLATES;

    const lost = (event: Event) => { event.preventDefault(); setFlat(true); };
    const watch = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible) play(); });
    const resize = new ResizeObserver(fit);
    watch.observe(canvas);
    resize.observe(canvas);
    void document.fonts.ready.then(() => { if (!gone) fit(); });
    document.addEventListener("visibilitychange", play);
    canvas.addEventListener("webglcontextlost", lost);
    return () => {
      gone = true;
      cancelAnimationFrame(frame);
      watch.disconnect();
      resize.disconnect();
      document.removeEventListener("visibilitychange", play);
      canvas.removeEventListener("webglcontextlost", lost);
    };
  }, [horizon, centred]);

  return (
    <div className={className} aria-hidden="true">
      {flat ? <City /> : <canvas ref={ref} />}
    </div>
  );
}
