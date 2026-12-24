export const vertex = "attribute vec2 p; void main() { gl_Position = vec4(p, 0., 1.); }";

/** Jaman's garden wall. Sunlight falls through the leaves, then low through a stone lattice; after dark, pierced lanterns light it. */
export const fragment = `
precision highp float;
uniform vec2 size, slide, turn;
uniform vec3 lit, shade, bird, lamps[4];
uniform float ratio, unit, time, scroll, stretch, sharp, lattice, window, flies;
uniform sampler2D leaves, jaali;

float hash(vec2 p) { p = fract(p * vec2(127.13, 311.71)); p += dot(p, p + 34.45); return fract(p.x * p.y); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x), mix(hash(i + vec2(0., 1.)), hash(i + 1.), f.x), f.y);
}

void main() {
  vec2 px = vec2(gl_FragCoord.x, size.y - gl_FragCoord.y) / ratio, c = (px - .5 * size / ratio) / unit;
  vec2 across = vec2(-turn.y, turn.x), wall = vec2(c.x, c.y + scroll);
  // Shadows lengthen along the light as the sun goes down.
  vec2 q = turn * dot(c, turn) / stretch + across * dot(c, across) + slide;
  vec2 breeze = vec2(sin(time * .55 + q.y * .0031) + .5 * sin(time * 1.27 + q.x * .0043), cos(time * .47 + q.x * .0027));
  float crown = smoothstep(.3, .62, noise(q / 640. + 3.7)), boughs = smoothstep(.34, .7, noise(q / 880. + 11.3));
  float near = texture2D(leaves, (q + breeze * 7.) / 1080.).r;
  float middle = texture2D(leaves, (vec2(-q.y, q.x) + breeze.yx * 13.) / 1500. + .37).g;
  float far = texture2D(leaves, (q + breeze * 20.) / 2500. + .61).b;
  float light = (1. - near * crown * sharp) * (1. - .86 * middle * boughs) * (1. - .3 * smoothstep(.45, 1., far));
  light = smoothstep(.04, .96, light);
  vec3 col = mix(shade, lit, light);
  // the warm rim that sunlight has around the shadow of a leaf
  col += (lit - shade) * vec3(.34, .1, -.12) * light * (1. - light) * 1.6 * sharp;

  // a patch of low sun through an arched lattice, now on one side of the wall, now on the other
  if (lattice > .002) {
    float row = floor(wall.y / 1240.), hand = mod(row, 2.) < .5 ? 1. : -1.;
    vec2 at = vec2(c.x - hand * window, wall.y - (row + .5) * 1240.);
    at.x += at.y * .36;
    float edge = at.y < -40. ? length(vec2(abs(at.x) + 150., at.y + 40.)) - 400. : abs(at.x) - 250.;
    edge = max(edge, at.y - 380.);
    float holes = texture2D(jaali, at / 176.).r;
    float beam = smoothstep(-4., -16., edge) * holes;
    beam *= .82 + .18 * light;
    col = mix(col, vec3(1., .87, .6), beam * lattice);
  }

  // a bird passes between the sun and the wall
  if (bird.z > 0.) {
    vec2 b = (px - bird.xy) / (74. * unit); b = vec2(b.x * .94 + b.y * .34, b.y * .94 - b.x * .34);
    float span = abs(b.x), wing = b.y + span * (.35 + .5 * sin(time * 7.)) - .2 * span * span;
    float body = smoothstep(.2, .02, abs(wing) - .17 * (1. - span)) * smoothstep(1.02, .86, span);
    body = max(body, smoothstep(1.15, .7, length(vec2(b.x / .13, (b.y - .12) / .42))));
    col = mix(col, shade * .97, body * bird.z);
  }

  // plaster, rubbed smooth by hand
  float rub = noise(wall / vec2(190., 74.)) * .6 + noise(wall / vec2(44., 23.) + 7.) * .4;
  col *= 1. + (rub - .5) * .055;

  vec2 glow = vec2(0.);
  for (int i = 0; i < 4; i++) {
    if (lamps[i].z < .004) continue;
    vec2 r = (px - lamps[i].xy) / unit; r.y *= .94;
    float d = length(r), angle = atan(r.y, r.x) + .025 * sin(time * .9 + float(i) * 2.);
    // light through the piercings: rows of slim petals that grow and soften with distance
    float rows = log(max(d, 1.) / 58.) * 4.4, line = floor(rows);
    vec2 cell = abs(vec2(fract(angle / 6.28319 * 24. + .5 * mod(line, 2.)) - .5, fract(rows) - .5));
    float blur = .04 + d * .0003, petal = cell.x + .3 * cell.y * cell.y * 4.;
    float spot = smoothstep(.2 + blur, .2 - blur, petal) * smoothstep(.47, .38, cell.y);
    spot *= smoothstep(80., 140., d) * exp(-d / 185.);
    glow += lamps[i].z * vec2(.6 * exp(-d / 105.) + .34 * exp(-d / 330.), spot);
  }
  glow *= .95 + .05 * sin(time * 5.1) * sin(time * 3.3);
  col = mix(col, vec3(.93, .53, .2), min(.94, glow.x));
  col = mix(col, vec3(1., .75, .38), min(.9, glow.y * 1.15));

  if (flies > .01) for (int i = 0; i < 9; i++) {
    float f = float(i); vec2 at = size / ratio * vec2(fract(f * .618 + .06) + .03 * sin(time * .27 + f * 4.), .3 + .66 * fract(f * .377 + .1) + .035 * sin(time * .39 + f * 7.));
    float d = length(px - at), pulse = pow(max(0., sin(time * (.7 + .3 * fract(f * .7)) + f * 2.4)), 3.);
    col += vec3(.95, .95, .45) * pulse * flies * (.85 * exp(-d / 1.8) + .2 * exp(-d / 11.));
  }
  gl_FragColor = vec4(col + (hash(gl_FragCoord.xy + fract(time)) - .5) / 170., 1.);
}`;

type Colour = [number, number, number];
type Hour = { at: number; lit: Colour; shade: Colour; angle: number; stretch: number; sharp: number; lattice: number };

/** The wall in and out of the light, and where the light comes from, by the clock. */
const hours: Hour[] = [
  { at: 12.5, lit: [1, 0.982, 0.93], shade: [0.815, 0.79, 0.7], angle: 1.25, stretch: 1, sharp: 0.94, lattice: 0 },
  { at: 14.5, lit: [1, 0.95, 0.845], shade: [0.825, 0.745, 0.615], angle: 0.98, stretch: 1.1, sharp: 0.94, lattice: 0 },
  { at: 16.2, lit: [0.99, 0.875, 0.68], shade: [0.82, 0.665, 0.5], angle: 0.66, stretch: 1.4, sharp: 0.9, lattice: 0 },
  { at: 17, lit: [0.975, 0.795, 0.55], shade: [0.8, 0.59, 0.43], angle: 0.45, stretch: 1.75, sharp: 0.84, lattice: 0.62 },
  { at: 17.8, lit: [0.955, 0.67, 0.43], shade: [0.765, 0.485, 0.36], angle: 0.28, stretch: 2.2, sharp: 0.76, lattice: 0.74 },
  { at: 18.4, lit: [0.9, 0.5, 0.35], shade: [0.6, 0.315, 0.29], angle: 0.2, stretch: 2.6, sharp: 0.66, lattice: 0.4 },
  { at: 18.9, lit: [0.6, 0.29, 0.33], shade: [0.4, 0.19, 0.28], angle: 0.2, stretch: 2.6, sharp: 0.6, lattice: 0 },
  { at: 19.4, lit: [0.33, 0.175, 0.265], shade: [0.23, 0.12, 0.2], angle: 0.6, stretch: 1.9, sharp: 0.6, lattice: 0 },
  { at: 20, lit: [0.18, 0.118, 0.215], shade: [0.125, 0.08, 0.158], angle: 1, stretch: 1.5, sharp: 0.7, lattice: 0 },
  { at: 22, lit: [0.158, 0.132, 0.225], shade: [0.082, 0.062, 0.122], angle: 1.25, stretch: 1.25, sharp: 0.9, lattice: 0 },
];

const clamp = (value: number) => Math.min(1, Math.max(0, value));
export const ease = (from: number, to: number, value: number) => { const t = clamp((value - from) / (to - from)); return t * t * (3 - 2 * t); };

/** The wall at one moment; `clock` is hours after midnight. */
export function moment(clock: number) {
  const last = hours[hours.length - 1];
  const next = hours.find(({ at }) => at >= clock) ?? last;
  const before = hours[Math.max(0, hours.indexOf(next) - 1)];
  const t = next === before ? 0 : clamp((clock - before.at) / (next.at - before.at));
  const between = (a: number, b: number) => a + (b - a) * t;
  const colour = (key: "lit" | "shade") => before[key].map((value, index) => between(value, next[key][index]));
  const number = (key: "angle" | "stretch" | "sharp" | "lattice") => between(before[key], next[key]);
  return {
    lit: colour("lit"), shade: colour("shade"), angle: number("angle"), stretch: number("stretch"), sharp: number("sharp"), lattice: number("lattice"),
    lamps: ease(18.5, 19.3, clock), flies: ease(21, 22.4, clock),
  };
}
