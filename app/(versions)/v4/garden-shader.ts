export const vertex = "attribute vec2 p; void main() { gl_Position = vec4(p, 0., 1.); }";

/**
 * The view from Jaman's garden at any hour: sky, sun and moon, Udaipur across the lake, then the grass, the jamun tree
 * and the table beneath it. `plates` is the same picture night-lake.tsx uses. `lamps` holds three grey plates:
 * the lamps themselves, their glow, and the moment each one is lit.
 */
export const fragment = `
precision highp float;
uniform vec2 size; uniform float time, line, edge, unit, shift, grass, veil; uniform vec3 tree;
uniform vec3 high, middle, low, light, sunColour, sun, moon, flock; uniform float night, evening, dusk, hush;
uniform sampler2D plates, garden, lamps, bank;
const vec3 gold = vec3(1., .69, .3);
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
float plate(vec2 c, float n) { vec2 u = c / vec2(2400., 560.); if (u.x < 0. || u.x > 1. || u.y < 0. || u.y > .998) return 0.; return texture2D(plates, vec2(u.x, (n + clamp(u.y, .002, .996)) / 5.)).r; }
float lamp(vec2 t, float n) { vec2 u = t / vec2(1600., 1500.); if (u.x < 0. || u.x > 1. || u.y < 0. || u.y > 1.) return 0.; return texture2D(lamps, vec2(u.x, (n + clamp(u.y, .002, .998)) / 3.)).r; }
float ends(vec2 c) { return smoothstep(veil, veil + 300., c.x) * smoothstep(2400., 2200., c.x); } // the far bank dissolves in haze, sooner beneath the headline
vec3 sky(vec2 q) { // q.y runs from 0 at the top of the page to 1 at the shore
  vec3 c = mix(high, middle, smoothstep(0., .6, q.y));
  c = mix(c, low, smoothstep(.55, 1.04, q.y) * mix(.24, 1., smoothstep(.18, .54, q.x)));
  return c * mix(mix(.84 - .06 * hush, 1., night), 1., smoothstep(.24, .56, q.x) * (1. - hush)); // quieter behind the headline
}
vec4 city(vec2 c, vec2 q) { // colour and cover of the far bank
  float depth = plate(c, 0.), ink = plate(c, 1.), pane = plate(c, 2.), cover = smoothstep(.04, .16, depth) * ends(c);
  vec3 dark = mix(sky(vec2(q.x, .8)) * .72, vec3(.036, .05, .125), smoothstep(.2, .78, depth)) + vec3(.33, .4, .68) * ink * .3;
  vec3 hill = mix(low, vec3(.23, .4, .33), .56 + 1.6 * (depth - .2)), wall = mix(vec3(.97, .9, .79), low, .12);
  vec3 lit = mix(hill, mix(mix(hill, wall, .7), wall, smoothstep(.5, .7, depth)), smoothstep(.41, .49, depth));
  float green = max(max(plate(c + vec2(3., 0.), 0.), plate(c - vec2(3., 0.), 0.)), max(plate(c + vec2(0., 3.), 0.), plate(c - vec2(0., 3.), 0.))); // trees, with their soft edges
  lit = mix(lit, vec3(.27, .43, .24), smoothstep(.975, .995, max(depth, green))) * light;
  lit = mix(lit, vec3(.36, .22, .18) * light, max(ink * .5, pane * .72));
  vec3 body = mix(lit, dark, night);
  float at = plate(c, 4.), on = smoothstep(at, at + .05, evening * 1.08), flame = .84 + .16 * sin(time * (1.4 + at * 3.) + at * 120.);
  float wide = plate(c + vec2(0., 7.), 3.) * smoothstep(.2, 1., evening);
  body += gold * ink * wide * .62 + gold * (pane * on * flame * 1.25 + plate(c, 3.) * on * .34 + wide * .2);
  return vec4(body, cover);
}
void main() {
  vec2 px = vec2(gl_FragCoord.x, size.y - gl_FragCoord.y), q = vec2(px.x / size.x, px.y / line);
  vec2 c = vec2((px.x - shift) / unit, 528. + (px.y - line) / unit); float s = size.y / 900.;
  vec3 col = vec3(0.); bool lake = c.y >= 558.;
  if (!lake) {
    col = sky(q);
    vec2 g = px / (size.y / 260.); float star = hash(floor(g)); vec2 o = fract(g) - .5;
    col += vec3(.8, .85, 1.) * step(.986, star) * smoothstep(.34, 0., length(o + (vec2(hash(floor(g) + 3.), hash(floor(g) + 7.)) - .5) * .5)) * (.35 + .4 * sin(time * (.6 + star * 2.) + star * 300.)) * smoothstep(.85, .1, q.y) * smoothstep(.5, 1., night);
    // sun, with its warmth in the air around it
    vec2 e = (px - vec2(sun.x * size.x, sun.y * line)) / size.y; float far = length(e), r = .034 + .016 * smoothstep(.4, 1., sun.y);
    col += sunColour * sun.z * mix(.3, 1., smoothstep(.03, .15, px.y / size.y)) * mix(1., .74, hush * smoothstep(1., .7, sun.y)) * (.5 * exp(-far / mix(.06, .044, hush)) + .34 * exp(-far / .24) + .16 * exp(-abs(e.y) / .1) * exp(-abs(e.x) / .5) * smoothstep(.5, 1., sun.y));
    col = mix(col, mix(vec3(1., .96, .8), sunColour * 1.12, smoothstep(.55, 1., sun.y)), smoothstep(r + .0016, r - .0016, far) * sun.z);
    vec2 m = (px - vec2(moon.x * size.x, moon.y * line)) / size.y; float away = length(m);
    col += vec3(.62, .68, .9) * moon.z * (.3 * exp(-away / .05) + .16 * exp(-away / .2));
    col = mix(col, vec3(.98, .95, .86) * (1. - .2 * smoothstep(.45, .75, noise(m * 74. + 5.)) - .1 * noise(m * 190.)), smoothstep(.0305, .0285, away) * moon.z);
    // long thin clouds that take the colour of the hour
    vec2 w = vec2(px.x / size.y * 1.5 + time * .008, q.y * 4.6); float puff = noise(w) * .56 + noise(w * vec2(2.3, 2.7) + 4.) * .28 + noise(w * vec2(5.2, 6.) - time * .012) * .16;
    puff = smoothstep(.43, .78, puff) * smoothstep(.13, .3, q.y) * smoothstep(1.05, .7, q.y) * mix(.16, 1., smoothstep(.3, .52, q.x));
    col = mix(col, mix(mix(vec3(1.), low, .45) * mix(vec3(1.), sunColour, .3), low * .9 + .04, max(dusk, night)), puff * mix(.8, .22, night));
    if (flock.z > 0.) for (int i = 0; i < 9; i++) { // birds going home to the lake
      float f = float(i), arm = floor((f + 1.) / 2.), side = mod(f, 2.) * 2. - 1.;
      vec2 b = (px - vec2(flock.x * size.x + arm * 26. * s + side * 4. * s, flock.y * size.y + arm * side * 13. * s + sin(time * .9 + f) * 3. * s)) / (s * (1. - arm * .07));
      float beat = sin(time * 6.5 + f * 1.7), x = abs(b.x);
      float d = abs(b.y + x * (.5 * beat + .16) - x * x * .045 * beat); col = mix(col, high * .42, smoothstep(1.9, .7, d + x * .1) * smoothstep(10.5, 9., x) * flock.z);
    }
    vec4 back = city(c, q); float air = plate(c, 3.) * ends(c) * smoothstep(.2, 1., evening) * (1. - back.a);
    back.rgb = mix(back.rgb, sunColour, .34 * sun.z * exp(-far / .13)); // the sun flares over the rooftops
    col = mix(col, back.rgb, back.a) + gold * air * .42;
    col *= mix(mix(.72, .85, night), 1., smoothstep(.02, .12, px.y / size.y)); // a deeper sky behind the menu
    lake = c.y > 530. && back.a < .5;
  }
  if (lake) {
    float d = max(px.y - line, 0.), near = clamp(d / (edge - line), 0., 1.), k = 1. / (.03 + near * .15);
    float wave = noise(vec2(px.x / size.y * k * 1.5 + time * .22, near * k * 9. - time * .7)) - .5, fine = noise(vec2(px.x / size.y * k * 5. - time * .3, near * k * 26. + time * 1.1)) - .5;
    vec2 bend = vec2((wave * 1.5 + fine * .8) * (5. + near * 52.), (wave + fine) * (4. + near * 24.));
    vec4 back = city(vec2(c.x + bend.x, 534. - d / unit * 1.1 + bend.y), vec2(q.x, 1. - near * .9));
    col = mix(sky(vec2(q.x, clamp(1.02 - near * 1.05 + wave * .1, 0., 1.))), back.rgb, back.a) * mix(mix(.96, .74, near), mix(.74, .44, near), night);
    col = mix(col, mix(vec3(.05, .27, .38) * light, vec3(.022, .035, .1), night), smoothstep(.1, 1.1, near) * mix(.5, .7, night));
    float streak = 0.; for (int i = 0; i < 5; i++) streak += plate(vec2(c.x + bend.x * .7, 520. - float(i) * 34.), 3.) * (1. - float(i) * .14);
    float crest = smoothstep(-.1, .34, wave + fine * .8);
    col += gold * streak * ends(c) * .17 * smoothstep(1.1, .02, near) * smoothstep(.2, 1., evening) * (.5 + 1.1 * crest);
    col += mix(vec3(.95, .97, 1.), vec3(.36, .42, .7), night) * smoothstep(.3, .47, wave + fine * .5) * mix(.2, .09, night);
    float path = exp(-abs(px.x - sun.x * size.x + bend.x * 2.) / ((22. + near * 80.) * s)) * sun.z * smoothstep(.35, .95, sun.y);
    path += .4 * exp(-abs(px.x - moon.x * size.x + bend.x * 2.) / ((14. + near * 40.) * s)) * moon.z * smoothstep(.1, .9, night);
    col += mix(sunColour, vec3(.8, .84, 1.), night) * path * (.16 + 1.05 * smoothstep(.02, .3, wave + fine * .7));
    for (int i = 0; i < 7; i++) { // little lamps set afloat
      float f = float(i), deep = .14 + .7 * fract(f * .618 + .13), z = (.34 + deep * .8) * s;
      vec2 at = vec2(fract(f * .381 + .07 + time * .0016 * (1. + deep)) * 1.16 - .08, 0.) * size; at.y = line + (edge - line) * deep + sin(time * .8 + f * 2.) * 1.6 * z;
      vec2 e = (px - at) / z; float on = smoothstep(f * .07 + .2, f * .07 + .32, evening), flame = on * (.86 + .14 * sin(time * 7. + f * 9.) * sin(time * 3.1 + f));
      col = mix(col, vec3(.2, .08, .04), smoothstep(1., .8, length(e / vec2(15., 5.5))) * step(-1., e.y) * on);
      col += gold * flame * (.95 * exp(-dot(e / vec2(4.2, 8.5) + vec2(0., .95), e / vec2(4.2, 8.5) + vec2(0., .95))) + .34 * exp(-length(e + vec2(0., 7.)) / 21.) + .1 * exp(-length(e) / 74.));
    }
  }
  // the garden: grass first, then the tree with its table
  vec2 t = (px - tree.xy) / tree.z; float shining = sun.z * (1. - smoothstep(.5, 1., sun.y));
  float leaves = noise(t * .016 + vec2(sin(time * .5) * .25, 0.)) * .6 + noise(t * .037 - time * .05) * .4;
  float shade = 1. - .42 * shining * smoothstep(.62, .4, leaves) * smoothstep(820., 420., abs(t.x - 700.)) * smoothstep(1130., 1260., t.y) * smoothstep(1660., 1520., t.y);
  vec2 lawn = vec2(px.x / grass, 96. + (px.y - edge) / grass); lawn.x += sin(time * 1.2 + lawn.x * .013) * 4. * smoothstep(150., 60., lawn.y);
  if (lawn.y > 0.) {
    float u = abs(mod(lawn.x, 4096.) - 2048.) / 2048.; vec4 g = texture2D(bank, vec2(clamp(u, .001, .999), min(lawn.y / 420., .995)));
    vec2 pool = (t - vec2(500., 1455.)) / vec2(620., 150.);
    g.rgb *= light * shade * mix(1., .7, smoothstep(100., 190., lawn.y)) + gold * dusk * .95 * exp(-dot(pool, pool) * 1.6);
    col = mix(col, vec3(0.), g.a) + g.rgb;
  }
  float loose = smoothstep(60., 560., abs(t.x - 800.)) * smoothstep(1190., 960., t.y) + .5 * smoothstep(760., 200., t.y);
  vec2 v = t + loose * vec2(sin(time * .9 + t.x * .005 + t.y * .003) * 6. + sin(time * 2.3 + t.x * .03 + t.y * .02) * 1.4, sin(time * 1.3 + t.x * .009) * 4.);
  if (v.x > 0. && v.x < 1600. && v.y > 0. && v.y < 1500.) {
    vec4 g = texture2D(garden, v / vec2(1600., 1500.)); float at = lamp(v, 2.), on = smoothstep(at, at + .06, dusk * 1.06);
    float glow = lamp(v, 1.) * smoothstep(0., 1., dusk), flicker = .92 + .08 * sin(time * 5. + v.x * .02);
    vec2 cloth = (v - vec2(450., 1290.)) / vec2(270., 170.);
    vec3 dapple = light * shade * (1. + .22 * shining * smoothstep(.45, .7, leaves) * smoothstep(1100., 500., v.y));
    col = col * (1. - g.a) + g.rgb * (dapple + gold * (glow * 1.9 + .42 * dusk * exp(-dot(cloth, cloth))) * flicker) + gold * glow * .2 * flicker;
    col = mix(col, vec3(1., .86, .58), clamp(lamp(v, 0.) * on * 1.25, 0., 1.) * flicker);
  }
  for (int i = 0; i < 6; i++) { // a few leaves let go
    float f = float(i), fall = fract(time * (.032 + .008 * fract(f * .37)) + f * .291), turn = time * (.7 + f * .13) + f * 2.;
    vec2 at = tree.xy + tree.z * vec2(170. + 1150. * fract(f * .618 + .2) + sin(time * .8 + f * 3.) * 70., mix(760., 1450., fall)); vec2 e = (px - at) / (tree.z * 26.);
    e = vec2(e.x * cos(turn) - e.y * sin(turn), e.x * sin(turn) + e.y * cos(turn)); e.y /= .25 + .75 * abs(sin(turn * .7));
    float a = smoothstep(.06, -.04, abs(e.y) - .3 * (1. - e.x * e.x)) * step(abs(e.x), 1.) * smoothstep(0., .12, fall) * smoothstep(1., .93, fall);
    col = mix(col, mix(vec3(.36, .52, .24), vec3(.78, .46, .24), fract(f * .53)) * light, a);
  }
  if (dusk > .4) for (int i = 0; i < 14; i++) { // fireflies
    float f = float(i); vec2 at = tree.xy + tree.z * vec2(-420. + 1700. * fract(f * .618) + 60. * sin(time * .31 + f * 4.), 1080. + 380. * fract(f * .377 + .1) + 46. * sin(time * .43 + f * 7.));
    float pulse = pow(max(0., sin(time * (.8 + .3 * fract(f * .7)) + f * 2.4)), 3.); col += vec3(.86, 1., .42) * pulse * smoothstep(.4, 1., dusk) * (.9 * exp(-length(px - at) / (1.7 * s)) + .2 * exp(-length(px - at) / (9. * s)));
  }
  gl_FragColor = vec4(col + (hash(gl_FragCoord.xy + fract(time)) - .5) / 180., 1.);
}`;

type Colour = [number, number, number];
type Hour = { at: number; high: Colour; middle: Colour; low: Colour; light: Colour; sun: Colour };

/** Colours of the sky and the light through the day, by the clock. */
const hours: Hour[] = [
  { at: 12.5, high: [0.03, 0.32, 0.67], middle: [0.11, 0.47, 0.79], low: [0.72, 0.88, 0.93], light: [1, 0.99, 0.95], sun: [1, 0.9, 0.6] },
  { at: 16, high: [0.06, 0.31, 0.62], middle: [0.17, 0.47, 0.73], low: [0.9, 0.86, 0.72], light: [1, 0.95, 0.85], sun: [1, 0.85, 0.5] },
  { at: 17.5, high: [0.14, 0.28, 0.49], middle: [0.42, 0.43, 0.54], low: [0.98, 0.75, 0.46], light: [0.98, 0.82, 0.64], sun: [1, 0.74, 0.36] },
  { at: 18.5, high: [0.13, 0.19, 0.42], middle: [0.45, 0.29, 0.44], low: [0.98, 0.55, 0.28], light: [0.76, 0.55, 0.5], sun: [1, 0.5, 0.2] },
  { at: 19.3, high: [0.08, 0.12, 0.32], middle: [0.26, 0.19, 0.4], low: [0.72, 0.37, 0.32], light: [0.42, 0.36, 0.48], sun: [1, 0.4, 0.2] },
  { at: 20.4, high: [0.04, 0.07, 0.2], middle: [0.1, 0.13, 0.31], low: [0.36, 0.24, 0.36], light: [0.26, 0.28, 0.43], sun: [1, 0.4, 0.2] },
  { at: 22, high: [0.028, 0.05, 0.15], middle: [0.075, 0.115, 0.29], low: [0.25, 0.185, 0.35], light: [0.19, 0.22, 0.38], sun: [1, 0.4, 0.2] },
];

const clamp = (value: number) => Math.min(1, Math.max(0, value));
const ease = (from: number, to: number, value: number) => { const t = clamp((value - from) / (to - from)); return t * t * (3 - 2 * t); };
const between = (from: number, to: number, t: number) => from + (to - from) * t;

/** Everything the picture needs to know about one moment: `clock` is hours after midnight, `west` where the sun sets across the page.
 * On phones the words stand in the middle, so sun and moon keep to the sides, starting at `level`. */
export function moment(clock: number, west: number, level: number | null) {
  const narrow = level !== null, noon = level ?? 0.25;
  const next = Math.max(1, hours.findIndex(({ at }) => at >= clock));
  const b = clock >= hours[hours.length - 1].at ? hours[hours.length - 1] : hours[next];
  const a = b === hours[hours.length - 1] && clock >= b.at ? b : hours[next - 1];
  const t = a === b ? 0 : ease(a.at, b.at, clock);
  const colour = (key: "high" | "middle" | "low" | "light" | "sun") => a[key].map((value, index) => between(value, b[key][index], t));
  const setting = clamp((clock - 12.5) / 6.25), rising = clamp((clock - 19.4) / 4.1), flight = (clock - 16.9) / 2.3;
  return {
    high: colour("high"), middle: colour("middle"), low: colour("low"), light: colour("light"), sunColour: colour("sun"),
    sun: [narrow ? between(0.905, west, ease(0.7, 1, setting)) : between(0.61, west, ease(0, 0.94, setting)), noon + (1.08 - noon) * Math.pow(setting, 3), 1 - ease(18.75, 19.1, clock)],
    moon: [narrow ? 0.085 : between(0.57, 0.52, rising), between(narrow ? noon + 0.16 : 0.5, narrow ? noon : 0.24, Math.pow(rising, 0.8)), ease(19.4, 20.3, clock)],
    flock: [between(1.05, narrow ? 0.1 : 0.4, flight), narrow ? 0.088 : between(0.3, 0.17, flight), flight > 0 && flight < 1 ? 1 - ease(0.72, 1, flight) : 0],
    night: ease(18.3, 20.6, clock), evening: clamp((clock - 18.5) / 3), dusk: clamp((clock - 18.2) / 1.7),
  };
}
