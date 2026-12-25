/** The shaders of the city. Everything is lit by the same sky, so one change of the hour changes it all. */

export const COMMON = /* glsl */ `
precision highp float;
precision highp int;

uniform vec3 uSun;       // direction to the sun
uniform vec3 uKey;       // direction of the strongest light: the sun, at night the moon
uniform vec3 uLight;     // its colour and strength
uniform vec3 uZenith;
uniform vec3 uMiddle;
uniform vec3 uWarm;
uniform vec3 uCool;
uniform vec3 uCloud;
uniform vec3 uAmbient;
uniform vec3 uBounce;
uniform float uGlow;
uniform float uStars;
uniform float uEvening;
uniform float uTime;
uniform vec3 uEye;       // where the viewer stands; below the water while the mirror image is drawn
uniform vec2 uHaze;      // where it starts, how dense it is

const vec3 LAMP = vec3(1.0, 0.62, 0.30);

float hash(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}
vec3 hash3(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
  q += dot(q, q.yxz + 33.33);
  return fract((q.xxy + q.yzz) * q.zyx);
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x),
             mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
}

/** The colour of the open sky in direction d, without clouds and stars. */
vec3 skyColour(vec3 d) {
  float h = max(d.y, 0.0);
  vec2 a = normalize(d.xz + vec2(1e-5)), s = normalize(uSun.xz + vec2(1e-5));
  float toward = 0.5 + 0.5 * dot(a, s);
  vec3 horizon = mix(uCool, uWarm, toward * toward);
  vec3 c = mix(horizon, uMiddle, 1.0 - exp(-h * 11.0));
  c = mix(c, uZenith, smoothstep(0.06, 0.62, h));
  float g = max(dot(d, uSun), 0.0);
  c += uWarm * uGlow * (pow(g, 14.0) * 0.12 + pow(g, 110.0) * 0.35 + pow(g, 1500.0) * 1.2);
  return c;
}

vec3 hazed(vec3 colour, vec3 world) {
  vec3 to = world - uEye;
  float far = length(to);
  float amount = 1.0 - exp(-max(far - uHaze.x, 0.0) * uHaze.y);
  return mix(colour, skyColour(normalize(vec3(to.x, abs(to.y) * 0.4 + 0.01 * far, to.z))), amount);
}
`;

/** Shadows are worked out exactly: all buildings are boxes on one turned grid, so a ray is tested against each. */
export const SHADOW = /* glsl */ `
uniform vec4 uBoxes[BOXES];  // centre and half size on the grid
uniform vec2 uSpans[BOXES];  // bottom and top
uniform vec2 uTurn;          // cosine and sine of the grid
uniform bool uShadows;       // not at night, and not in the mirror image

vec2 toGrid(vec2 p) { return vec2(p.x * uTurn.x - p.y * uTurn.y, p.x * uTurn.y + p.y * uTurn.x); }

float sunReaches(vec3 p) {
  vec2 o = toGrid(p.xz), d = toGrid(uKey.xz);
  vec3 origin = vec3(o.x, p.y, o.y);
  vec3 inverse = 1.0 / (vec3(d.x, uKey.y, d.y) + vec3(1e-5));
  float open = 1.0;
  for (int i = 0; i < BOXES; i++) {
    vec3 half_ = vec3(uBoxes[i].z, (uSpans[i].y - uSpans[i].x) * 0.5, uBoxes[i].w);
    vec3 centre = vec3(uBoxes[i].x, (uSpans[i].y + uSpans[i].x) * 0.5, uBoxes[i].y);
    vec3 m = (centre - origin) * inverse, k = abs(inverse) * half_;
    vec3 a = m - k, b = m + k;
    float near = max(max(a.x, a.y), a.z), far = min(min(b.x, b.y), b.z);
    float through = far - max(near, 0.0);
    open = min(open, 1.0 - clamp(through / (0.05 + max(near, 0.0) * 0.03), 0.0, 1.0));
  }
  return open;
}

/** Light that falls on a surface at p that faces n. */
vec3 lightOn(vec3 p, vec3 n) {
  float direct = max(dot(n, uKey), 0.0);
  if (uShadows && direct > 0.0) direct *= sunReaches(p + n * 0.05);
  float toward = 0.5 + 0.5 * dot(n, normalize(vec3(uSun.x, 0.0, uSun.z) + vec3(1e-5)));
  vec3 sky = mix(uBounce, uAmbient, 0.5 + 0.5 * n.y) * mix(0.76, 1.24, toward);
  float low = p.y - GROUND;
  sky *= mix(0.6, 1.0, smoothstep(0.0, 10.0, low));
  vec3 street = LAMP * 0.34 * uEvening * exp(-max(low, 0.0) * 0.34);
  return uLight * direct + sky + street;
}
`;

const PLACE = /* glsl */ `
uniform float uMirror;  // -1 while the mirror image is drawn
vec4 placed(vec3 world) { return projectionMatrix * viewMatrix * vec4(world.x, world.y * uMirror, world.z, 1.0); }
`;

export const facadeVertex = /* glsl */ `
in vec3 tangent3;
in vec2 cell;
in vec4 face;
in float tower;
out vec3 vWorld;
out vec2 vCell;
flat out vec3 vN;
flat out vec3 vT;
flat out vec4 vFace;
flat out int vTower;
${PLACE}
void main() {
  vWorld = position;
  vCell = cell;
  vN = normal;
  vT = tangent3;
  vFace = face;
  vTower = int(tower + 0.5);
  gl_Position = placed(position);
}
`;

export const facadeFragment = /* glsl */ `
${COMMON}
${SHADOW}
in vec3 vWorld;
in vec2 vCell;
flat in vec3 vN;
flat in vec3 vT;
flat in vec4 vFace;      // columns, floors, number of the first window (-1: none), windows per floor
flat in int vTower;
uniform vec3 uFrame[TOWERS];
uniform vec3 uGlass[TOWERS];
uniform vec4 uPane[TOWERS];   // free space at the sides, below, above; bars
uniform float uCount[TOWERS];
uniform float uRun[TOWERS];   // how far the tests have run, 0 to 1
uniform float uLift[TOWERS];  // 1 while somebody points at the tower
uniform ivec2 uPick;
out vec4 outColour;

float band(float x, float lo, float hi, float w) {
  return clamp((x - lo) / w + 0.5, 0.0, 1.0) * clamp((hi - x) / w + 0.5, 0.0, 1.0);
}

void main() {
  vec3 V = normalize(uEye - vWorld);
  vec2 cell = min(floor(vCell), vFace.xy - 1.0);
  vec2 f = vCell - cell;
  vec2 w = max(fwidth(vCell), vec2(1e-4));
  float id = vFace.z + cell.y * vFace.w + cell.x;
  bool window = vFace.z > -0.5 && id < uCount[vTower] - 0.5;
  vec3 h = hash3(vec2(id + 1.0, float(vTower) * 19.0 + 7.0));
  vec4 pane = uPane[vTower];
  vec2 lo = pane.xy, hi = vec2(1.0 - pane.x, 1.0 - pane.z);

  // Is there light behind it? The windows come on one by one as the sun goes down.
  float count = uCount[vTower];
  float done = uRun[vTower] * (count + 1.0);
  float on = smoothstep(h.x * 0.9, h.x * 0.9 + 0.1, uEvening) * step(id + 0.5, done);
  float running = uRun[vTower] < 1.0 ? exp(-abs(id - done) * 18.0 / count) : 0.0;
  float strength = mix(0.6, 1.5, h.y * h.y);
  vec3 lamp = h.z > 0.93 ? vec3(0.66, 0.84, 1.0) : mix(vec3(1.0, 0.55, 0.22), vec3(1.0, 0.8, 0.54), h.z);
  vec3 shine = lamp * (on * strength + running * 1.6);

  // The wall: panels with thin joints, and the light of the window that spills on it.
  vec3 light = lightOn(vWorld, vN);
  vec3 stone = uFrame[vTower] * (0.95 + 0.1 * hash(cell + float(vTower) * 7.0));
  vec2 edge = min(f, 1.0 - f) / w;
  stone *= mix(0.72, 1.0, smoothstep(0.3, 1.6, min(edge.x, edge.y)));
  vec3 colour = stone * light;
  vec2 gap = max(max(lo - f, f - hi), vec2(0.0));
  if (window) colour += stone * shine * exp(-length(gap) * 8.0) * 0.5;

  float opening = window ? band(f.x, lo.x, hi.x, w.x) * band(f.y, lo.y, hi.y, w.y) : 0.0;
  if (opening > 0.0) {
    // Follow the view into the wall: first the reveal, then the glass, then the room.
    vec3 ray = vec3(-dot(V, vT), -V.y / FLOOR_HEIGHT, max(dot(V, vN), 0.06));
    vec2 slope = ray.xy / ray.z;
    slope += vec2(lessThan(abs(slope), vec2(1e-3))) * 1e-3;
    vec2 q = f + slope * 0.14;
    float clear = band(q.x, lo.x, hi.x, w.x) * band(q.y, lo.y, hi.y, w.y);
    vec3 inward = q.x < lo.x ? vT : q.x > hi.x ? -vT : q.y < lo.y ? vec3(0, 1, 0) : vec3(0, -1, 0);
    vec3 reveal = stone * (light * 0.55 + shine * 0.55);
    if (inward.y > 0.5) reveal *= 1.35;
    if (inward.y < -0.5) reveal *= 0.6;

    vec2 g = clamp(q, lo, hi);
    const float DEPTH = 1.35;
    vec2 wall = (step(vec2(0.0), slope) - g) / slope;
    float t = min(DEPTH, min(wall.x, wall.y));
    vec2 at = g + slope * t;
    float shade;
    if (t >= DEPTH - 1e-3) {
      shade = mix(0.55, 0.95, at.y);
      float piece = hash(vec2(floor(at.x * 3.0 + h.x), id));
      if (at.y < 0.12 + 0.34 * piece) shade *= 0.42;              // furniture against the light
      if (h.y > 0.5 && abs(at.x - 0.3 - h.x * 0.4) < 0.13 && abs(at.y - 0.62) < 0.13) shade *= 0.6;
    } else if (wall.y < wall.x) shade = slope.y > 0.0 ? 1.2 : 0.4;  // ceiling, floor
    else shade = 0.7;
    vec2 off = vec2(at.x - 0.5, at.y - 0.95);
    shade *= 1.35 / (1.0 + 1.5 * dot(off, off) + 0.9 * (t - 0.5) * (t - 0.5));
    if (h.z < 0.34) {                                              // a curtain, drawn part of the way
      float drawn = lo.x + (hi.x - lo.x) * (0.25 + 0.5 * h.x);
      if (h.y > 0.5 ? g.x < drawn : g.x > 1.0 - drawn)
        shade = 0.5 + 0.12 * sin(g.x * 70.0) * smoothstep(0.1, 0.02, w.x);
    }

    // Every pane hangs a little differently, so each one mirrors another piece of the sky.
    vec3 n = normalize(vN + (vT * (h.x - 0.5) + vec3(0, 1, 0) * (h.y - 0.5)) * 0.09);
    vec3 R = reflect(-V, n);
    vec3 mirrored = skyColour(vec3(R.x, abs(R.y), R.z)) * mix(0.45, 1.0, smoothstep(-0.02, 0.2, R.y));
    mirrored *= 0.74 + 0.5 * noise(R.xy * 7.0 + float(vTower));
    float fresnel = mix(mix(0.62, 0.3, uEvening), 1.0, pow(1.0 - max(dot(V, n), 0.0), 4.0));
    float spark = pow(max(dot(R, uKey), 0.0), 700.0) * 9.0 + pow(max(dot(R, uKey), 0.0), 60.0) * 0.25;
    if (spark > 0.01 && uShadows) mirrored += uLight * spark * sunReaches(vWorld + vN * 0.05);
    vec3 glass = (shine * 1.35 + uAmbient * 0.1) * shade * (1.0 - fresnel * 0.8);
    glass += mirrored * mix(uGlass[vTower], vec3(1.0), 0.35) * fresnel;

    if (pane.w > 0.5) {
      float u = (q.x - lo.x) / (hi.x - lo.x) * (pane.w + 1.0);
      float near = abs(u - clamp(round(u), 1.0, pane.w)) / (pane.w + 1.0) * (hi.x - lo.x);
      glass = mix(stone * light * 0.6, glass, smoothstep(0.012, 0.012 + w.x * 1.2, near));
    }
    vec3 inside = mix(reveal, glass, clear);
    if (uPick.x == vTower && uPick.y == int(id + 0.5)) inside = mix(inside, vec3(2.4, 2.1, 1.6), 0.8);
    colour = mix(colour, inside, opening);
  }
  colour *= 1.0 + 0.3 * uLift[vTower];
  outColour = vec4(hazed(colour, vWorld), 1.0);
}
`;

export const matteVertex = /* glsl */ `
in vec4 tone;            // colour, and how much it shines at night
out vec3 vWorld;
out vec3 vNormal3;
out vec4 vTone;
${PLACE}
void main() {
  vec4 world = modelMatrix * vec4(position, 1.0);
  vWorld = world.xyz;
  vNormal3 = mat3(modelMatrix) * normal;
  vTone = tone;
  gl_Position = placed(world.xyz);
}
`;

export const matteFragment = /* glsl */ `
${COMMON}
${SHADOW}
in vec3 vWorld;
in vec3 vNormal3;
in vec4 vTone;
out vec4 outColour;

void main() {
  if (vWorld.y < 0.0) discard;
  vec3 n = normalize(vNormal3);
  vec3 stone = vTone.rgb;
  bool ground = n.y > 0.9 && vWorld.y < GROUND + 0.03 && vWorld.y > GROUND - 0.03;
  vec3 light = lightOn(vWorld, n);
  if (ground) {
    // Paving, and a pool of light under every lamp.
    vec2 tile = toGrid(vWorld.xz) * 0.8;
    vec2 w = fwidth(tile), e = min(fract(tile), 1.0 - fract(tile)) / max(w, vec2(1e-4));
    float seen = smoothstep(0.5, 0.15, max(w.x, w.y));
    stone *= 1.0 - 0.16 * seen * (1.0 - smoothstep(0.4, 1.4, min(e.x, e.y)));
    stone *= 0.94 + 0.12 * mix(0.5, hash(floor(tile)), seen);
    vec2 d = vec2(mod(vWorld.x + LAMPS * 0.5, LAMPS) - LAMPS * 0.5, vWorld.z - LAMP_Z);
    light += LAMP * uEvening * 2.2 * exp(-dot(d, d) * 0.42);
    light -= LAMP * 0.2 * uEvening;
  }
  if (n.z > 0.9 && abs(vWorld.z - EDGE) < 0.02 && vWorld.y < GROUND) {
    // The sea wall: courses of stone, wet at the foot, and lamps that shine down on it.
    vec2 course = vec2(vWorld.x * 0.42, vWorld.y * 2.5);
    course.x += floor(course.y) * 0.5;
    vec2 w = fwidth(course), e = min(fract(course), 1.0 - fract(course)) / max(w, vec2(1e-4));
    stone *= mix(0.66, 1.0, smoothstep(0.2, 1.3, min(e.x, e.y))) * (0.86 + 0.28 * hash(floor(course)));
    stone *= mix(vec3(0.3, 0.36, 0.34), vec3(1.0), smoothstep(0.12, 0.62, vWorld.y));
    float d = mod(vWorld.x + LAMPS * 0.5, LAMPS) - LAMPS * 0.5;
    light = light * 0.8 + LAMP * uEvening * 0.9 * exp(-d * d * 0.7) * vWorld.y / GROUND;
  }
  if (vWorld.z < -40.0) {
    float floors = vWorld.y * 0.72;
    stone *= mix(1.0, 0.82 + 0.3 * step(0.5, fract(floors)), smoothstep(0.6, 0.2, fwidth(floors)));
  }
  vec3 colour = stone * max(light, vec3(0.0));
  float shine = abs(vTone.a);
  // A negative shine is light by day as well.
  colour += vTone.rgb * shine * (vTone.a < 0.0 ? 1.0 : uEvening);
  outColour = vec4(hazed(colour, vWorld), 1.0);
}
`;

export const signVertex = /* glsl */ `
out vec2 vUv;
out vec3 vWorld;
in vec3 tint;
in float board;
out vec3 vTint;
flat out float vBoard;
${PLACE}
void main() {
  vUv = uv;
  vWorld = position;
  vTint = tint;
  vBoard = board;
  gl_Position = placed(position);
}
`;

export const signFragment = /* glsl */ `
${COMMON}
in vec2 vUv;
in vec3 vWorld;
in vec3 vTint;
flat in float vBoard;
uniform sampler2D uText;
out vec4 outColour;
void main() {
  vec4 ink = texture(uText, vUv);
  if (vBoard > 0.5) {
    vec3 paper = mix(vec3(0.92, 0.91, 0.88), vec3(0.03, 0.05, 0.07), ink.a);
    vec3 lit = paper * (uAmbient * 1.1 + uLight * 0.25 + uEvening * vec3(1.0, 0.86, 0.66) * 0.95);
    outColour = vec4(hazed(lit, vWorld), 1.0);
    return;
  }
  float letter = smoothstep(0.6, 0.9, ink.a);
  // Without light the letters are dark, whether the sky or a pale wall is behind them.
  vec3 day = mix(vTint * vTint, vec3(0.05, 0.07, 0.09), 0.86) * (uAmbient * 0.6 + 0.05);
  vec3 colour = mix(day, vTint * vTint * 2.6 + 0.25, uEvening);
  float halo = ink.a * uEvening * 0.5;
  float alpha = max(letter, halo * 0.6);
  if (alpha < 0.01) discard;
  colour = mix(vTint * 0.9, colour, letter);
  outColour = vec4(hazed(colour, vWorld) * alpha, alpha);
}
`;

export const lampVertex = /* glsl */ `
in vec4 tone;
in float size;
uniform float uPixels;   // pixels of one unit at distance one
out vec4 vTone;
out float vFar;
${PLACE}
void main() {
  vTone = tone;
  gl_Position = placed(position);
  vFar = gl_Position.w;
  gl_PointSize = max(size * uPixels / gl_Position.w, 2.0);
}
`;

export const lampFragment = /* glsl */ `
${COMMON}
in vec4 vTone;
out vec4 outColour;
void main() {
  float r = length(gl_PointCoord - 0.5) * 2.0;
  float beat = vTone.a < 0.0 ? step(0.55, fract(uTime * 0.55 - vTone.a)) : 1.0;
  float strength = abs(vTone.a) >= 1.0 || vTone.a < 0.0 ? 1.0 : abs(vTone.a);
  float glow = pow(max(1.0 - r, 0.0), 3.0) * 0.55 + smoothstep(0.26, 0.1, r) * 1.6;
  vec3 colour = vTone.rgb * glow * uEvening * beat * strength;
  outColour = vec4(colour, 0.0);
}
`;

export const beamVertex = /* glsl */ `
out vec2 vUv;
out vec3 vWorld;
out vec3 vNormal3;
${PLACE}
void main() {
  vUv = uv;
  vec4 world = modelMatrix * vec4(position, 1.0);
  vWorld = world.xyz;
  vNormal3 = normalize(mat3(modelMatrix) * normal);
  gl_Position = placed(world.xyz);
}
`;

export const beamFragment = /* glsl */ `
${COMMON}
in vec2 vUv;
in vec3 vWorld;
in vec3 vNormal3;
out vec4 outColour;
void main() {
  vec3 V = normalize(uEye - vWorld);
  float soft = pow(abs(dot(normalize(vNormal3), V)), 2.2);
  float along = pow(max(1.0 - vUv.y, 0.0), 1.7);
  outColour = vec4(vec3(0.72, 0.86, 1.0) * soft * along * 0.34 * uEvening, 0.0);
}
`;

export const skyVertex = /* glsl */ `
uniform mat4 uUnproject;
out vec3 vDirection;
void main() {
  gl_Position = vec4(position.xy, 1.0, 1.0);
  vec4 far = uUnproject * vec4(position.xy, 1.0, 1.0);
  vDirection = far.xyz;
}
`;

export const skyFragment = /* glsl */ `
${COMMON}
in vec3 vDirection;
out vec4 outColour;
void main() {
  vec3 d = normalize(vDirection);
  vec3 c = skyColour(d);
  float up = max(d.y, 0.0);

  if (uStars > 0.01) {
    vec2 g = vec2(atan(d.x, -d.z), asin(clamp(d.y, -1.0, 1.0))) * 92.0;
    vec2 cell = floor(g);
    vec3 h = hash3(cell + 11.0);
    vec2 at = fract(g) - 0.2 - 0.6 * h.xy;
    float size = mix(0.05, 0.1, h.z);
    float star = smoothstep(size, 0.0, length(at)) * step(0.86, hash(cell + 3.7));
    star *= 0.7 + 0.3 * sin(uTime * (0.8 + 2.0 * h.x) + h.y * 40.0);
    c += mix(vec3(1.0, 0.86, 0.72), vec3(0.8, 0.9, 1.0), h.x) * star * uStars * smoothstep(0.03, 0.22, up) * (0.35 + h.z * h.z);
  }

  // Thin high clouds, stretched towards the horizon.
  vec2 p = d.xz / (up + 0.1) * vec2(0.5, 1.2) + vec2(uTime * 0.004, 0.0);
  float n = noise(p * 1.1) * 0.5 + noise(p * 2.3 + 7.0) * 0.27 + noise(p * 5.1 + 3.0) * 0.15 + noise(p * 11.0) * 0.08;
  float cover = smoothstep(0.5, 0.86, n) * smoothstep(0.02, 0.16, up) * 0.46;
  vec3 lit = mix(uCloud, uWarm * 1.15, pow(max(dot(d, uSun), 0.0), 5.0));
  c = mix(c, lit, cover);

  float disc = smoothstep(0.99990, 0.99994, dot(d, uSun));
  c += disc * mix(vec3(1.0, 0.5, 0.22), vec3(1.0, 0.95, 0.85), smoothstep(0.0, 0.3, uSun.y)) * 7.0 * step(-0.03, uSun.y);
  outColour = vec4(c, 1.0);
}
`;

export const waterVertex = /* glsl */ `
out vec3 vWorld;
void main() {
  vWorld = position;
  gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0);
}
`;

export const waterFragment = /* glsl */ `
${COMMON}
in vec3 vWorld;
uniform sampler2D uMirrorImage;
uniform vec2 uSize;
uniform vec3 uWater;
out vec4 outColour;

float waves(vec2 p) {
  float t = uTime;
  return noise(p * vec2(0.22, 0.8) + vec2(t * 0.12, t * 0.3)) * 0.6
       + noise(p * vec2(0.6, 2.0) + vec2(-t * 0.2, t * 0.45)) * 0.3
       + noise(p * vec2(1.7, 5.2) + vec2(t * 0.3, -t * 0.7)) * 0.13;
}

void main() {
  vec3 to = uEye - vWorld;
  float far = length(to);
  vec3 V = to / far;
  float a = waves(vWorld.xz), b = waves(vWorld.xz + vec2(0.12, 0.0)), c = waves(vWorld.xz + vec2(0.0, 0.12));
  vec2 slope = vec2(b - a, c - a) / 0.12;
  float calm = 1.0 / (1.0 + far * 0.012);
  vec3 N = normalize(vec3(-slope.x * 0.10 * calm, 1.0, -slope.y * 0.12 * calm));

  vec2 uv = gl_FragCoord.xy / uSize;
  vec4 image = vec4(0.0);
  float total = 0.0;
  // A wave is a tilted mirror: it smears what it shows up and down.
  for (int i = -3; i <= 3; i++) {
    float k = float(i);
    float weight = exp(-k * k * 0.16);
    vec2 at = uv + vec2(slope.x * 0.006, slope.y * 0.028 + k * 0.0075) * calm;
    image += texture(uMirrorImage, vec2(at.x, clamp(at.y, 0.001, 0.999))) * weight;
    total += weight;
  }
  image /= total;

  vec3 R = reflect(-V, N);
  vec3 sky = skyColour(normalize(vec3(R.x, abs(R.y) + 0.01, R.z)));
  vec3 glitter = uLight * pow(max(dot(normalize(vec3(R.x, abs(R.y), R.z)), uKey), 0.0), 260.0) * 2.4;
  vec3 mirrored = sky * (1.0 - image.a) + image.rgb;
  float fresnel = 0.05 + 0.95 * pow(1.0 - max(dot(N, V), 0.0), 4.2);
  vec3 colour = mix(uWater, mirrored * 0.96, clamp(fresnel * 1.18, 0.0, 1.0)) + glitter * (1.0 - image.a);
  outColour = vec4(hazed(colour, vWorld), 1.0);
}
`;

export const passVertex = /* glsl */ `
out vec2 vUv;
void main() {
  vUv = position.xy * 0.5 + 0.5;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`;

export const brightFragment = /* glsl */ `
precision highp float;
in vec2 vUv;
uniform sampler2D uImage;
uniform vec2 uStep;
out vec4 outColour;
void main() {
  vec3 c = vec3(0.0);
  for (int x = 0; x < 2; x++) for (int y = 0; y < 2; y++) {
    vec3 s = min(texture(uImage, vUv + (vec2(x, y) - 0.5) * uStep * 2.0).rgb, vec3(6.0));
    float l = max(s.r, max(s.g, s.b));
    c += s * smoothstep(0.75, 1.7, l);
  }
  outColour = vec4(c * 0.25, 1.0);
}
`;

export const blurFragment = /* glsl */ `
precision highp float;
in vec2 vUv;
uniform sampler2D uImage;
uniform vec2 uStep;
out vec4 outColour;
void main() {
  vec3 c = texture(uImage, vUv).rgb * 0.227;
  c += (texture(uImage, vUv + uStep * 1.385).rgb + texture(uImage, vUv - uStep * 1.385).rgb) * 0.316;
  c += (texture(uImage, vUv + uStep * 3.231).rgb + texture(uImage, vUv - uStep * 3.231).rgb) * 0.070;
  outColour = vec4(c, 1.0);
}
`;

export const finishFragment = /* glsl */ `
precision highp float;
in vec2 vUv;
uniform sampler2D uImage;
uniform sampler2D uNear;
uniform sampler2D uFar;
uniform float uSeed;
uniform float uShown;
uniform vec3 uBefore;
out vec4 outColour;
float hash(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}
void main() {
  vec3 c = texture(uImage, vUv).rgb;
  c += texture(uNear, vUv).rgb * 0.55 + texture(uFar, vUv).rgb * 0.6;
  // Keep the colours of the sky as they are and only bend what is brighter than paper.
  vec3 over = max(c - 0.7, vec3(0.0));
  c = min(c, vec3(0.7)) + 0.3 * (1.0 - exp(-over / 0.42));
  c = mix(uBefore, c, uShown);
  c = mix(c * 12.92, 1.055 * pow(max(c, vec3(1e-5)), vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
  c += (hash(gl_FragCoord.xy + uSeed) - 0.5) / 170.0;
  outColour = vec4(c, 1.0);
}
`;
