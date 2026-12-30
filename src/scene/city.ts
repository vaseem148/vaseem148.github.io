import {
  AddEquation,
  Color,
  CustomBlending,
  CylinderGeometry,
  DoubleSide,
  GLSL3,
  HalfFloatType,
  LinearFilter,
  LinearSRGBColorSpace,
  Matrix4,
  Mesh,
  OneFactor,
  OneMinusSrcAlphaFactor,
  PerspectiveCamera,
  PlaneGeometry,
  Points,
  Scene,
  ShaderMaterial,
  Vector2,
  Vector3,
  Vector4,
  WebGLRenderer,
  WebGLRenderTarget,
  type BufferGeometry,
  type IUniform,
  type Texture,
} from 'three';
import { evening, linear, skyAt } from '@/lib/sky';
import type { SunPosition } from '@/lib/sun';
import { FIELD, FLOOR, QUAY, SLUGS, TOWERS, TURN, type Slug, type View } from '@/lib/towers';
import { dish } from './crowns';
import * as glsl from './glsl';
import { buildCity, geometry, toGrid, type City as Model } from './model';
import { along } from './shape';
import { boat, EDGE, LAMP_SPACING, LAMP_Z, LANE, MIDDLE } from './shore';
import { drawSigns } from './signs';

/** The direction in which the camera looks: a little south of west, where the sun goes down. */
const FACING = 262;
const rad = Math.PI / 180;

export interface CityOptions {
  canvas: HTMLCanvasElement;
  /** Number of tests of each project, in the order of SLUGS. */
  windows: number[];
  rtl: boolean;
  /** The font of the signs on the roofs, their names in the order of SLUGS, and the two lines of the empty plot. */
  family: string;
  names: string[];
  board: [string, string];
  /** Fewer pixels and cheaper mirrors for phones. */
  light: boolean;
  /** A fixed number of pixels per CSS pixel, for pictures. */
  sharpness?: number;
  /** For visitors who want no motion: the picture is there at once and stays as it is. */
  still?: boolean;
  onLost: () => void;
}

export interface Hit {
  slug: Slug;
  /** The number of the test, or -1 if the pointer is on a wall. */
  window: number;
}

type Uniforms = Record<string, IUniform>;

export class City {
  private renderer: WebGLRenderer;
  private camera = new PerspectiveCamera(FIELD, 1, 1, 1200);
  private town = new Scene();
  private sky: Mesh;
  private sea: Mesh;
  private flat = new Scene();
  private model: Model;
  private shared: Uniforms;
  private facade: ShaderMaterial;
  private unproject = { value: new Matrix4() };
  private passes: Record<'bright' | 'blur' | 'finish', ShaderMaterial>;
  private screen: Mesh;
  private targets: Record<
    'main' | 'mirror' | 'near' | 'nearTwin' | 'far' | 'farTwin',
    WebGLRenderTarget
  >;
  private dish: Mesh;
  private beam: Mesh;
  private boat: Mesh;
  private pulses: Points;
  private texture: Texture;

  private width = 1;
  private height = 1;
  private ratio: number;
  private limits: [number, number];
  private spent: number[] = [];
  private clock = 0;
  private shown = 0;
  private view: View | null = null;
  private goal: View | null = null;
  private lifted = -1;
  private sunny = true;
  private visible = new Vector4(0, 0, 1, 1);
  /** How quickly the camera follows: fast under a scrolling hand, slow from page to page. */
  pace = 7;

  constructor(private options: CityOptions) {
    const { canvas, rtl, family, names, board, light, sharpness } = options;
    this.renderer = new WebGLRenderer({
      canvas,
      antialias: false,
      alpha: false,
      stencil: false,
      powerPreference: 'high-performance',
    });
    this.renderer.autoClear = false;
    this.renderer.outputColorSpace = LinearSRGBColorSpace;
    canvas.addEventListener('webglcontextlost', this.lost);

    const device = Math.min(window.devicePixelRatio || 1, 2);
    this.limits = light
      ? [0.8, Math.min(device, 1.6)]
      : [0.7, Math.min(Math.max(device, 1.25), 1.75)];
    this.ratio = sharpness ?? (light ? Math.min(device, 1.3) : Math.min(this.limits[1], 1.5));
    if (sharpness) this.limits = [sharpness, sharpness];
    if (options.still) [this.shown, this.clock] = [1, 12];

    const lettering = drawSigns(family, names, board);
    this.model = buildCity(rtl ? -1 : 1, lettering.widths);
    const { shades } = this.model;
    this.shared = {
      uSun: { value: new Vector3(0, 1, 0) },
      uKey: { value: new Vector3(0, 1, 0) },
      uLight: { value: new Vector3() },
      uZenith: { value: new Vector3() },
      uMiddle: { value: new Vector3() },
      uWarm: { value: new Vector3() },
      uCool: { value: new Vector3() },
      uCloud: { value: new Vector3() },
      uAmbient: { value: new Vector3() },
      uBounce: { value: new Vector3() },
      uWater: { value: new Vector3() },
      uGlow: { value: 0 },
      uStars: { value: 0 },
      uEvening: { value: 0 },
      uTime: { value: 0 },
      uEye: { value: new Vector3() },
      uHaze: { value: new Vector2(90, 0.006) },
      uMirror: { value: 1 },
      uShadows: { value: true },
      uTurn: { value: new Vector2(Math.cos(TURN), Math.sin(TURN)) },
      uBoxes: { value: shades.map((s) => new Vector4(s.x, s.z, s.halfX, s.halfZ)) },
      uSpans: { value: shades.map((s) => new Vector2(s.bottom, s.top)) },
      uPixels: { value: 1 },
      uSize: { value: new Vector2(1, 1) },
    };
    const colours = (pick: (slug: Slug) => string) =>
      SLUGS.map((slug) => new Vector3(...linear(pick(slug))));

    this.facade = this.material(glsl.facadeVertex, glsl.facadeFragment, {
      uFrame: { value: colours((s) => TOWERS[s].facade.frame) },
      uGlass: { value: colours((s) => TOWERS[s].facade.glass) },
      uPane: {
        value: SLUGS.map((s) => {
          const { margins, bars } = TOWERS[s].facade;
          return new Vector4(...margins, bars);
        }),
      },
      uCount: { value: options.windows },
      uRun: { value: SLUGS.map(() => 1) },
      uLift: { value: SLUGS.map(() => 0) },
      uPick: { value: new Int32Array([-1, -1]) },
    });
    const matte = this.material(glsl.matteVertex, glsl.matteFragment);
    this.texture = lettering.texture;
    const signs = this.material(
      glsl.signVertex,
      glsl.signFragment,
      { uText: { value: this.texture } },
      'cover',
    );
    const lamps = this.material(glsl.lampVertex, glsl.lampFragment, {}, 'add');
    const beam = this.material(glsl.beamVertex, glsl.beamFragment, {}, 'add');

    const add = <T extends Mesh | Points>(object: T, order = 0): T => {
      object.frustumCulled = false;
      object.renderOrder = order;
      this.town.add(object);
      return object;
    };
    add(new Mesh(this.model.facades, this.facade));
    add(new Mesh(this.model.matte, matte));
    this.dish = add(new Mesh(dish(), matte));
    this.dish.position.set(...this.model.anchors.dish);
    this.boat = add(new Mesh(boat(), matte));
    add(new Mesh(this.model.signs, signs), 3);
    add(new Points(this.model.lamps, lamps), 4);

    const cone = new CylinderGeometry(6.6, 0.16, 80, 36, 1, true);
    cone.translate(0, 40, 0);
    this.beam = add(new Mesh(cone, beam), 5);
    this.beam.position.set(...this.model.anchors.light);

    // Sparks that cross the bridges, two on each: files and money on their way. Behind them come those that follow
    // a way with corners: capsules, a bag that goes up in the lift.
    const { bridges, ways } = this.model.anchors;
    const sparks = [
      ...bridges.flatMap(({ colour }) => [colour, colour].map((c) => ({ colour: c, size: 0.9 }))),
      ...ways.flatMap(({ colour, sparks: n }) => new Array(n).fill({ colour, size: 1.5 })),
    ];
    this.pulses = add(
      new Points(
        geometry({
          position: [new Array(sparks.length * 3).fill(0), 3],
          tone: [sparks.flatMap(({ colour }) => [...linear(colour), 1]), 4],
          size: [sparks.map(({ size }) => size), 1],
        }),
        lamps,
      ),
      4,
    );

    const triangle = geometry({ position: [[-1, -1, 0, 3, -1, 0, -1, 3, 0], 3] });
    // The sky comes after everything solid, so that nothing is painted and then covered again.
    this.sky = add(
      new Mesh(
        triangle,
        this.material(glsl.skyVertex, glsl.skyFragment, { uUnproject: this.unproject }),
      ),
      2,
    );

    const make = (samples: number, depth: boolean) =>
      new WebGLRenderTarget(4, 4, {
        type: HalfFloatType,
        samples,
        depthBuffer: depth,
        minFilter: LinearFilter,
        magFilter: LinearFilter,
        generateMipmaps: false,
      });
    this.targets = {
      main: make(light ? 2 : 4, true),
      mirror: make(0, true),
      near: make(0, false),
      nearTwin: make(0, false),
      far: make(0, false),
      farTwin: make(0, false),
    };

    const water = this.material(glsl.waterVertex, glsl.waterFragment, {
      uMirrorImage: { value: this.targets.mirror.texture },
    });
    const surface = new PlaneGeometry(1100, 700);
    surface.rotateX(-Math.PI / 2);
    surface.translate(0, 0, EDGE + 350);
    this.sea = add(new Mesh(surface, water), 1);

    const pass = (fragment: string, uniforms: Uniforms) =>
      new ShaderMaterial({
        glslVersion: GLSL3,
        vertexShader: glsl.passVertex,
        fragmentShader: fragment,
        uniforms,
        depthTest: false,
        depthWrite: false,
      });
    this.passes = {
      bright: pass(glsl.brightFragment, {
        uImage: { value: null },
        uStep: { value: new Vector2() },
      }),
      blur: pass(glsl.blurFragment, { uImage: { value: null }, uStep: { value: new Vector2() } }),
      finish: pass(glsl.finishFragment, {
        uImage: { value: this.targets.main.texture },
        uNear: { value: this.targets.near.texture },
        uFar: { value: this.targets.far.texture },
        uSeed: { value: 0 },
        uShown: { value: 0 },
        uBefore: { value: new Vector3() },
      }),
    };
    this.screen = new Mesh(triangle, this.passes.finish);
    this.screen.frustumCulled = false;
    this.flat.add(this.screen);
  }

  private material(
    vertexShader: string,
    fragmentShader: string,
    uniforms: Uniforms = {},
    blend?: 'add' | 'cover',
  ) {
    return new ShaderMaterial({
      glslVersion: GLSL3,
      vertexShader,
      fragmentShader,
      uniforms: { ...this.shared, ...uniforms },
      defines: {
        TOWERS: SLUGS.length,
        BOXES: this.model.shades.length,
        GROUND: QUAY.toFixed(3),
        FLOOR_HEIGHT: FLOOR.toFixed(3),
        LAMPS: LAMP_SPACING.toFixed(3),
        LAMP_Z: LAMP_Z.toFixed(3),
        EDGE: EDGE.toFixed(3),
      },
      side: DoubleSide,
      ...(blend && {
        transparent: true,
        depthWrite: false,
        blending: CustomBlending,
        blendEquation: AddEquation,
        blendSrc: OneFactor,
        blendDst: blend === 'add' ? OneFactor : OneMinusSrcAlphaFactor,
      }),
    });
  }

  private lost = (event: Event) => {
    event.preventDefault();
    this.options.onLost();
  };

  /** Compiles everything before the first picture, so that the page does not stall on it. */
  async prepare() {
    await Promise.all(
      [this.town, this.flat].map((scene) => this.renderer.compileAsync(scene, this.camera)),
    );
  }

  resize(width: number, height: number) {
    this.width = width;
    this.height = height;
    this.renderer.setPixelRatio(this.ratio);
    this.renderer.setSize(width, height, false);
    const [w, h] = [Math.round(width * this.ratio), Math.round(height * this.ratio)];
    const { main, mirror, near, nearTwin, far, farTwin } = this.targets;
    const share = this.options.light ? 0.4 : 0.6;
    main.setSize(w, h);
    mirror.setSize(Math.round(w * share), Math.round(h * share));
    for (const t of [near, nearTwin]) t.setSize(Math.ceil(w / 4), Math.ceil(h / 4));
    for (const t of [far, farTwin]) t.setSize(Math.ceil(w / 12), Math.ceil(h / 12));
    this.shared.uSize.value.set(w, h);
    this.shared.uPixels.value = h / (2 * Math.tan((FIELD * rad) / 2));
  }

  /** The part of the canvas that can be seen, as left, bottom, width and height from 0 to 1. */
  setVisible(x: number, y: number, w: number, h: number) {
    this.visible.set(x, y, w, h);
  }

  setSun({ altitude, azimuth }: SunPosition) {
    const sky = skyAt(altitude);
    const s = this.shared;
    const at = (height: number, side: number, target: Vector3) =>
      target.set(
        Math.sin(side * rad) * Math.cos(height * rad),
        Math.sin(height * rad),
        -Math.cos(side * rad) * Math.cos(height * rad),
      );
    at(altitude, azimuth - FACING, s.uSun.value);
    for (const [name, value] of [
      ['uZenith', sky.zenith],
      ['uMiddle', sky.middle],
      ['uWarm', sky.warm],
      ['uCool', sky.cool],
      ['uCloud', sky.cloud],
      ['uAmbient', sky.ambient],
      ['uBounce', sky.bounce],
      ['uWater', sky.water],
      ['uLight', sky.light],
    ] as const)
      s[name].value.set(...value);
    s.uGlow.value = sky.glow;
    s.uStars.value = sky.stars;
    s.uEvening.value = evening(altitude);
    this.sunny = altitude > -2;
    if (this.sunny) s.uKey.value.copy(s.uSun.value);
    else {
      // At night a weak moon stands behind the viewer, so that the walls keep their shape.
      at(38, 152, s.uKey.value);
      const moon = Math.min(1, (-2 - altitude) / 6);
      s.uLight.value.set(0.1, 0.14, 0.26).multiplyScalar(0.62 * moon);
    }
    this.passes.finish.uniforms.uBefore.value.set(...sky.middle);
  }

  setView(view: View, jump = false) {
    this.goal = view;
    if (jump || !this.view) this.view = { ...view };
  }

  /** 0: no test has run, 1: all of them. Dark windows wait for their test. */
  setRun(slug: Slug, share: number) {
    this.facade.uniforms.uRun.value[SLUGS.indexOf(slug)] = share;
  }

  lift(slug: Slug | null) {
    this.lifted = slug ? SLUGS.indexOf(slug) : -1;
  }

  mark(hit: Hit | null) {
    const pick = this.facade.uniforms.uPick.value as Int32Array;
    pick[0] = hit ? SLUGS.indexOf(hit.slug) : -1;
    pick[1] = hit ? hit.window : -1;
  }

  private aim(view: View) {
    const { camera } = this;
    const yaw = view.yaw * rad;
    camera.position.set(
      view.x + Math.sin(yaw) * view.distance,
      view.height,
      view.z + Math.cos(yaw) * view.distance,
    );
    camera.rotation.set(0, yaw, 0);
    camera.updateMatrixWorld();
    // The camera stays level. Like a view camera it shifts its picture instead of tilting, so walls stay upright.
    const near = 1;
    const far = 1200;
    const h = Math.tan((FIELD * rad) / 2) * near;
    const w = (h * this.width) / this.height;
    camera.projectionMatrix.makePerspective(
      -w * (1 + view.shiftX),
      w * (1 - view.shiftX),
      h * (1 - view.shiftY),
      -h * (1 + view.shiftY),
      near,
      far,
    );
    camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
    this.shared.uHaze.value.set(Math.max(view.distance - 12, 20), 0.0062);
  }

  /** Where a point of the world appears on the page, in CSS pixels. */
  project(x: number, y: number, z: number): [number, number] {
    const p = new Vector3(x, y, z).project(this.camera);
    return [((p.x + 1) / 2) * this.width, ((1 - p.y) / 2) * this.height];
  }

  /** What lies under a point of the canvas. */
  pick(px: number, py: number): Hit | null {
    const origin = this.camera.position;
    const ray = new Vector3((px / this.width) * 2 - 1, 1 - (py / this.height) * 2, 0.5)
      .unproject(this.camera)
      .sub(origin);
    const [ox, oz] = toGrid(origin.x, origin.z);
    const [dx, dz] = toGrid(ray.x, ray.z);
    let best = Infinity;
    let hit: Hit | null = null;
    for (const s of this.model.solids) {
      const spans = [
        [(s.x - s.halfX - ox) / dx, (s.x + s.halfX - ox) / dx],
        [(s.bottom - origin.y) / ray.y, (s.top - origin.y) / ray.y],
        [(s.z - s.halfZ - oz) / dz, (s.z + s.halfZ - oz) / dz],
      ].map(([a, b]) => (a < b ? [a, b] : [b, a]));
      const enter = Math.max(...spans.map((r) => r[0]));
      const leave = Math.min(...spans.map((r) => r[1]));
      if (enter > leave || enter < 0 || enter >= best) continue;
      best = enter;
      if (s.tower < 0) {
        hit = null;
        continue;
      }
      const y = origin.y + ray.y * enter;
      const floor = Math.floor((y - s.bottom) / FLOOR);
      const along = ox + dx * enter - (s.x - s.halfX);
      const deep = oz + dz * enter - (s.z - s.halfZ);
      let number = -1;
      if (enter === spans[2][0]) number = Math.min(Math.floor(along), s.columns - 1);
      else if (enter === spans[0][0] && dx > 0)
        number = s.columns + Math.min(Math.floor(deep), s.depth - 1);
      const index = s.first + floor * (s.columns + s.depth) + number;
      const exists = number >= 0 && floor >= 0 && index < this.options.windows[s.tower];
      hit = { slug: SLUGS[s.tower], window: exists ? index : -1 };
    }
    return hit;
  }

  /** Draws one picture. `seconds` is the time since the last one. */
  frame(seconds: number) {
    if (!this.goal || !this.view) return;
    const step = Math.min(seconds, 0.1);
    this.clock += step;
    this.shown = Math.min(1, this.shown + step / 0.9);
    const follow = 1 - Math.exp(-step * this.pace);
    for (const key of Object.keys(this.goal) as (keyof View)[])
      this.view[key] += (this.goal[key] - this.view[key]) * follow;
    this.aim(this.view);
    this.animate(step);
    this.draw();
    this.adapt(seconds);
  }

  private animate(step: number) {
    const t = this.clock;
    const s = this.shared;
    s.uTime.value = t;
    this.dish.rotation.set(0, t * 0.5, 0);
    // The beam searches the sky over the city and never the visitor.
    this.beam.rotation.set(
      -0.62 + Math.sin(t * 0.13) * 0.16,
      Math.sin(t * 0.21) * 0.9,
      0.5 * Math.sin(t * 0.17),
      'YXZ',
    );
    this.beam.updateMatrixWorld();

    // From one end of the quay to the other; in Arabic both ends have changed places.
    const lane = ((t * 0.55 + LANE * 0.45) % LANE) - LANE / 2;
    this.boat.scale.setScalar(0.95);
    this.boat.position.set(
      lane + (this.options.rtl ? -MIDDLE : MIDDLE),
      0.06 + Math.sin(t * 0.9) * 0.05,
      24,
    );
    this.boat.rotation.set(Math.sin(t * 0.7) * 0.02, -0.06, Math.sin(t * 0.8) * 0.015);

    const points = this.pulses.geometry.attributes.position;
    const { bridges, ways } = this.model.anchors;
    bridges.forEach(({ from: a, to: b }, i) => {
      for (const way of [0, 1]) {
        const k = (t * (0.45 + i * 0.12) + way * 0.5 + i * 0.3) % 1;
        const u = (i + way) % 2 ? 1 - k : k;
        points.setXYZ(
          i * 2 + way,
          ...(a.map((v, j) => v + (b[j] - v) * u) as [number, number, number]),
        );
      }
    });
    let next = bridges.length * 2;
    for (const { points: way, sparks, seconds } of ways)
      for (let i = 0; i < sparks; i++)
        points.setXYZ(next++, ...along(way, (t / seconds + i / sparks) % 1));
    points.needsUpdate = true;

    const lift = this.facade.uniforms.uLift.value as number[];
    for (let i = 0; i < lift.length; i++)
      lift[i] += ((i === this.lifted ? 1 : 0) - lift[i]) * (1 - Math.exp(-step * 10));
  }

  private draw() {
    const { renderer, camera, targets: t, shared: s } = this;
    const { x, y, z: w, w: h } = this.visible;
    const cut = (target: WebGLRenderTarget) => {
      target.scissorTest = w < 1 || h < 1;
      target.scissor.set(
        Math.floor(x * target.width),
        Math.floor(y * target.height),
        Math.ceil(w * target.width),
        Math.ceil(h * target.height),
      );
    };
    cut(t.main);
    cut(t.mirror);

    // First the town upside down, as the water will show it.
    s.uMirror.value = -1;
    s.uShadows.value = false;
    s.uEye.value.set(camera.position.x, -camera.position.y, camera.position.z);
    renderer.setRenderTarget(t.mirror);
    renderer.setClearColor(new Color(0, 0, 0), 0);
    renderer.clear();
    this.sky.visible = this.sea.visible = false;
    renderer.render(this.town, camera);
    this.sky.visible = this.sea.visible = true;

    s.uMirror.value = 1;
    s.uShadows.value = this.sunny;
    s.uEye.value.copy(camera.position);
    renderer.setRenderTarget(t.main);
    renderer.clear();
    // For the sky only the direction counts, so the camera is taken to stand at the origin.
    this.unproject.value
      .extractRotation(camera.matrixWorld)
      .multiply(camera.projectionMatrixInverse);
    renderer.render(this.town, camera);

    this.pass('bright', t.main, t.nearTwin, 1, 1);
    this.pass('blur', t.nearTwin, t.near, 1, 0);
    this.pass('blur', t.near, t.nearTwin, 0, 1);
    this.pass('blur', t.nearTwin, t.near, 1.6, 0);
    this.pass('blur', t.near, t.nearTwin, 0, 1.6);
    this.pass('blur', t.nearTwin, t.far, 2, 0);
    this.pass('blur', t.far, t.farTwin, 0, 1);
    this.pass('blur', t.farTwin, t.far, 2, 0);
    this.pass('blur', t.far, t.farTwin, 0, 2);

    const finish = this.passes.finish.uniforms;
    finish.uNear.value = t.nearTwin.texture;
    finish.uFar.value = t.farTwin.texture;
    finish.uSeed.value = (this.clock * 61) % 97;
    finish.uShown.value = this.shown * this.shown * (3 - 2 * this.shown);
    this.screen.material = this.passes.finish;
    renderer.setRenderTarget(null);
    renderer.render(this.flat, camera);
  }

  private pass(
    name: 'bright' | 'blur',
    from: WebGLRenderTarget,
    to: WebGLRenderTarget,
    dx: number,
    dy: number,
  ) {
    const material = this.passes[name];
    material.uniforms.uImage.value = from.texture;
    material.uniforms.uStep.value.set(dx / from.width, dy / from.height);
    this.screen.material = material;
    this.renderer.setRenderTarget(to);
    this.renderer.render(this.flat, this.camera);
  }

  /** Too slow for this machine: draw fewer pixels. The middle of the last pictures decides, not a single hiccup. */
  private adapt(seconds: number) {
    const [least, most] = this.limits;
    if (least === most || seconds > 0.4) return;
    this.spent.push(seconds);
    if (this.spent.length < 36) return;
    const middle = this.spent.sort((a, b) => a - b)[18];
    this.spent = [];
    const wanted =
      middle > 0.026 ? this.ratio * 0.84 : middle < 0.0125 ? this.ratio * 1.08 : this.ratio;
    const next = Math.min(most, Math.max(least, wanted));
    if (Math.abs(next - this.ratio) < 0.04) return;
    this.ratio = next;
    this.resize(this.width, this.height);
  }

  dispose() {
    this.options.canvas.removeEventListener('webglcontextlost', this.lost);
    for (const scene of [this.town, this.flat])
      scene.traverse((object) => {
        if (!(object instanceof Mesh) && !(object instanceof Points)) return;
        (object.geometry as BufferGeometry).dispose();
        (object.material as ShaderMaterial).dispose();
      });
    for (const material of Object.values(this.passes)) material.dispose();
    for (const target of Object.values(this.targets)) target.dispose();
    this.texture.dispose();
    this.renderer.dispose();
  }
}
