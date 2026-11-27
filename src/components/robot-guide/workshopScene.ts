import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { gsap } from "@/lib/gsap";
import robotUrl from "@/assets/robot-guide/model/robot-segmented.glb";
import tableUrl from "@/assets/robot-guide/model/workbench.glb";
import trayUrl from "@/assets/robot-guide/model/parts-tray.glb";
import uprightGearUrl from "@/assets/robot-guide/model/gear-upright.glb";
import flatGearUrl from "@/assets/robot-guide/model/gear-flat.glb";
import screwdriverUrl from "@/assets/robot-guide/model/screwdriver.glb";
import cupUrl from "@/assets/robot-guide/model/pencil-cup.glb";
import Blueprint from "@/assets/robot-guide/robot-blueprint.webp";
import Walnut from "@/assets/robot-guide/textures/dark-walnut-albedo.webp";

const narrowScreen = "(max-width: 767px)";
const degrees = THREE.MathUtils.degToRad;
const smooth = THREE.MathUtils.smoothstep;
const lerp = THREE.MathUtils.lerp;
const guideStart = 0.025;

type WorkshopOptions = {
  host: HTMLDivElement;
  stage: HTMLDivElement;
  button: HTMLButtonElement;
  section: HTMLElement;
  onReady: () => void;
  onError: () => void;
};

export type WorkshopController = {
  guide: (progress: number) => void;
  dispose: () => void;
};

function disposeMeshes(root: THREE.Object3D) {
  const textures = new Set<THREE.Texture>();
  const materials = new Set<THREE.Material>();
  const geometries = new Set<THREE.BufferGeometry>();

  root.traverse((node) => {
    if (!(node instanceof THREE.Mesh)) return;
    if (node instanceof THREE.SkinnedMesh) node.skeleton.dispose();
    geometries.add(node.geometry);
    const list = Array.isArray(node.material) ? node.material : [node.material];
    list.forEach((material: THREE.Material) => materials.add(material));
  });
  materials.forEach((material) => {
    Object.values(material).forEach((value) => {
      if (value instanceof THREE.Texture) textures.add(value);
    });
    material.dispose();
  });
  textures.forEach((texture) => {
    texture.dispose();
    if (typeof ImageBitmap !== "undefined" && texture.image instanceof ImageBitmap) {
      texture.image.close();
    }
  });
  geometries.forEach((geometry) => geometry.dispose());
}

function setShadows(root: THREE.Object3D, cast: boolean, receive = true) {
  root.traverse((node) => {
    if (node instanceof THREE.Mesh) {
      node.castShadow = cast;
      node.receiveShadow = receive;
    }
  });
}

function createWorkshopEnvironment(renderer: THREE.WebGLRenderer) {
  // Reflection-only surfaces echo the window panes and amber lamp in the background plate.
  const room = new THREE.Scene();
  room.background = new THREE.Color(0x473d3c);
  const window = new THREE.Group();
  window.position.set(-2.5, 2.1, 1.92);
  window.lookAt(0.6, 0.65, 0);
  room.add(window);
  const pane = new THREE.PlaneGeometry(0.48, 0.54);
  const blue = new THREE.MeshBasicMaterial({ color: new THREE.Color(0x5ca9ff).multiplyScalar(3.8) });
  for (const x of [-0.53, 0, 0.53]) {
    for (const y of [-0.30, 0.30]) {
      const glass = new THREE.Mesh(pane, blue);
      glass.position.set(x, y, 0);
      window.add(glass);
    }
  }
  const amber = new THREE.Mesh(
    new THREE.PlaneGeometry(1.35, 1.0),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(0xffbd74).multiplyScalar(5.2) }),
  );
  amber.position.set(1.85, 1.2, -2.35);
  amber.lookAt(0.6, 0.43, 0);
  room.add(amber);
  const reflectedBounce = new THREE.Mesh(
    new THREE.PlaneGeometry(2.4, 1.65),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(0xc7a582).multiplyScalar(1.35) }),
  );
  reflectedBounce.position.set(1.85, 0.7, 2.1);
  reflectedBounce.lookAt(0.6, 0.43, 0);
  room.add(reflectedBounce);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const environment = pmrem.fromScene(room, 0.025);
  disposeMeshes(room);
  pmrem.dispose();
  return environment;
}

function prepareTable(table: THREE.Group, walnut?: THREE.Texture) {
  // Scale the export around the work surface, so the foreground edge stays in frame.
  table.scale.set(5.8, 2.3, 3.35);
  table.position.set(0, -0.191, -0.37);
  table.rotation.y = -0.09;
  setShadows(table, false);
  if (!walnut) return;

  walnut.colorSpace = THREE.SRGBColorSpace;
  walnut.wrapS = walnut.wrapT = THREE.MirroredRepeatWrapping;
  walnut.anisotropy = 8;
  table.traverse((node) => {
    if (!(node instanceof THREE.Mesh)) return;
    const positions = node.geometry.getAttribute("position");
    const uv = new Float32Array(positions.count * 2);
    for (let i = 0; i < positions.count; i++) {
      uv[i * 2] = positions.getX(i) * 2.75 + 1.5;
      uv[i * 2 + 1] = positions.getZ(i) * 2.9 + positions.getY(i) * 2.8 + 1;
    }
    const previous = node.material as THREE.MeshStandardMaterial;
    disposeTextures([previous.map, previous.normalMap, previous.roughnessMap, previous.metalnessMap]);
    previous.dispose();
    node.geometry.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
    // Use the grain for small surface relief so the lamp catches the wood at grazing angles.
    node.material = new THREE.MeshStandardMaterial({ map: walnut, bumpMap: walnut, bumpScale: 0.026, roughness: 0.39 });
  });
}

function disposeTextures(maps: Array<THREE.Texture | null>) {
  for (const map of new Set(maps)) {
    if (!map) continue;
    map.dispose();
    if (typeof ImageBitmap !== "undefined" && map.image instanceof ImageBitmap) map.image.close();
  }
}

function createContactShadows(scene: THREE.Scene) {
  // Soft contact shadows keep the feet and shallow props seated on the wood.
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 64;
  const context = canvas.getContext("2d")!;
  const gradient = context.createRadialGradient(32, 32, 2, 32, 32, 31);
  gradient.addColorStop(0, "rgba(17,8,4,0.89)");
  gradient.addColorStop(0.48, "rgba(17,8,4,0.72)");
  gradient.addColorStop(1, "rgba(17,8,4,0)");
  context.fillStyle = gradient;
  context.fillRect(0, 0, 64, 64);
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  const material = new THREE.MeshBasicMaterial({
    map,
    transparent: true,
    depthWrite: false,
    toneMapped: false,
    polygonOffset: true,
    polygonOffsetFactor: -1,
  });
  const geometry = new THREE.PlaneGeometry(1, 1);
  return (x: number, z: number, width: number, depth: number, yaw = 0) => {
    const shadow = new THREE.Mesh(geometry, material);
    shadow.rotation.set(-Math.PI / 2, 0, yaw);
    shadow.scale.set(width, depth, 1);
    shadow.position.set(x, 0.004, z);
    scene.add(shadow);
  };
}

function createDisplay(screen: THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial>) {
  const canvas = document.createElement("canvas");
  canvas.width = 384;
  canvas.height = 288;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("The CRT canvas could not be created.");

  // The export's UV atlas is packed for its baked texture. Project clean UVs onto the curved CRT face.
  const positions = screen.geometry.getAttribute("position");
  const uv = new Float32Array(positions.count * 2);
  let minU = Infinity;
  let maxU = -Infinity;
  let minV = Infinity;
  let maxV = -Infinity;
  for (let i = 0; i < positions.count; i++) {
    const u = 0.88 * positions.getX(i) + 0.47 * positions.getZ(i);
    const v = positions.getY(i);
    uv[i * 2] = u;
    uv[i * 2 + 1] = v;
    minU = Math.min(minU, u);
    maxU = Math.max(maxU, u);
    minV = Math.min(minV, v);
    maxV = Math.max(maxV, v);
  }
  for (let i = 0; i < uv.length; i += 2) {
    uv[i] = (uv[i] - minU) / (maxU - minU);
    uv[i + 1] = (uv[i + 1] - minV) / (maxV - minV);
  }
  screen.geometry.setAttribute("uv", new THREE.BufferAttribute(uv, 2));

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  const material = new THREE.MeshPhysicalMaterial({
    map: texture,
    emissiveMap: texture,
    emissive: 0x89dfff,
    emissiveIntensity: 1.15,
    roughness: 0.56,
    clearcoat: 0.55,
    clearcoatRoughness: 0.17,
    side: THREE.DoubleSide,
  });
  const original = screen.material;
  disposeTextures([original.map, original.normalMap, original.metalnessMap, original.roughnessMap]);
  original.dispose();
  screen.material = material;
  screen.castShadow = false;

  return (face: number) => {
    context.globalAlpha = 1;
    const background = context.createRadialGradient(190, 138, 16, 192, 140, 236);
    background.addColorStop(0, "#0b2539");
    background.addColorStop(1, "#030810");
    context.fillStyle = background;
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.fillStyle = "rgba(48,120,158,0.12)";
    for (let y = 0; y < canvas.height; y += 5) context.fillRect(0, y, canvas.width, 1);

    if (face < 1) {
      const line = context.createLinearGradient(28, 0, 356, 0);
      line.addColorStop(0, "#0b3f61");
      line.addColorStop(0.48, "#6de9ff");
      line.addColorStop(1, "#0b3f61");
      context.globalAlpha = 1 - face;
      context.shadowColor = "#24caff";
      context.shadowBlur = 12;
      context.fillStyle = line;
      context.fillRect(32 + face * 98, 144, 320 - face * 196, 2.5);
    }

    if (face > 0) {
      context.globalAlpha = face;
      context.shadowColor = "#25d9ff";
      context.shadowBlur = 7;
      context.fillStyle = "#80edff";
      for (const x of [111, 254]) {
        for (let row = 0; row < 9; row++) {
          for (let column = 0; column < 3; column++) {
            if ((row === 0 || row === 8) && column !== 1) continue;
            context.fillRect(x + column * 8, 99 + row * 8, 6, 6);
          }
        }
      }
      for (let i = -4; i <= 4; i++) {
        context.fillRect(190 + i * 9, 205 - i * i * 1.5, 7, 7);
      }
    }

    context.shadowBlur = 0;
    texture.needsUpdate = true;
  };
}

function rigArm(
  model: THREE.Group,
  shoulder: THREE.Group,
  arm: THREE.Mesh,
  outerClaw: THREE.Mesh,
  innerClaw: THREE.Mesh,
) {
  // The export joins both links and the palm. Blend weights only at the two joint collars.
  const positions = arm.geometry.getAttribute("position");
  const indices = new Uint16Array(positions.count * 4);
  const weights = new Float32Array(positions.count * 4);
  for (let i = 0; i < positions.count; i++) {
    const x = positions.getX(i);
    const forearmWeight = 1 - smooth(x, -0.224, -0.180);
    const palmWeight = 1 - smooth(x, -0.350, -0.315);
    indices.set([0, 1, 2, 0], i * 4);
    weights.set([1 - forearmWeight, forearmWeight - palmWeight, palmWeight, 0], i * 4);
  }
  arm.geometry.setAttribute("skinIndex", new THREE.BufferAttribute(indices, 4));
  arm.geometry.setAttribute("skinWeight", new THREE.BufferAttribute(weights, 4));

  const upperArm = new THREE.Bone();
  const elbow = new THREE.Bone();
  elbow.position.set(-0.229, 0.266, -0.007);
  const wrist = new THREE.Bone();
  wrist.position.set(-0.376, 0.351, 0.040).sub(elbow.position);
  upperArm.add(elbow);
  elbow.add(wrist);

  const skinnedArm = new THREE.SkinnedMesh(arm.geometry, arm.material);
  skinnedArm.castShadow = arm.castShadow;
  skinnedArm.receiveShadow = arm.receiveShadow;
  // The bind-pose bounds don't cover the full raised arm.
  skinnedArm.frustumCulled = false;
  skinnedArm.add(upperArm);
  arm.removeFromParent();
  model.add(skinnedArm);
  shoulder.attach(skinnedArm);
  skinnedArm.bind(new THREE.Skeleton([upperArm, elbow, wrist]));

  // The two imported jaws stay rigid and hinge separately from the palm.
  const outerJaw = new THREE.Group();
  outerJaw.position.set(-0.413, 0.377, 0.037);
  const innerJaw = new THREE.Group();
  innerJaw.position.set(-0.351, 0.373, 0.045);
  model.add(outerJaw, innerJaw);
  outerJaw.attach(outerClaw);
  innerJaw.attach(innerClaw);
  wrist.attach(outerJaw);
  wrist.attach(innerJaw);

  return { elbow, wrist, outerJaw, innerJaw };
}

function prepareRobot(model: THREE.Group) {
  const part = (index: number) => {
    const mesh = model.getObjectByName(`tripo_part_${index}`);
    if (!(mesh instanceof THREE.Mesh)) throw new Error(`Missing robot part ${index}.`);
    return mesh as THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial>;
  };
  setShadows(model, true);

  // Tripo exports sibling meshes sharing one origin. The pivots sit at measured mesh seams.
  const torso = new THREE.Group();
  torso.position.set(0.10, 0.165, 0);
  model.add(torso);
  [1, 8, 11, 12].forEach((index) => torso.attach(part(index)));

  const head = new THREE.Group();
  head.position.set(0.114, 0.421, -0.009);
  model.add(head);
  [0, 4, 5, 6].forEach((index) => head.attach(part(index)));
  torso.attach(head);

  const shoulder = new THREE.Group();
  shoulder.position.set(-0.121, 0.287, -0.034);
  model.add(shoulder);
  torso.attach(shoulder);
  const arm = rigArm(model, shoulder, part(3), part(7), part(10));

  // Small dark inserts behind the neck and shoulder hide the exposed cut interiors during motion.
  const jointMaterial = new THREE.MeshStandardMaterial({ color: 0x211b17, metalness: 0.45, roughness: 0.56 });
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.111, 0.112, 0.045, 36), jointMaterial);
  neck.position.set(0, 0.004, 0);
  head.add(neck);
  const shoulderSocket = new THREE.Mesh(new THREE.CylinderGeometry(0.064, 0.064, 0.027, 32), jointMaterial);
  shoulderSocket.position.set(-0.111, 0.287, -0.034);
  shoulderSocket.rotation.z = Math.PI / 2;
  model.add(shoulderSocket);
  torso.attach(shoulderSocket);
  const axle = new THREE.Mesh(new THREE.CylinderGeometry(0.053, 0.055, 0.052, 32), jointMaterial);
  axle.rotation.z = Math.PI / 2;
  axle.position.x = 0.005;
  shoulder.add(axle);

  const lamp = part(6);
  const switchMesh = part(8);
  switchMesh.geometry.computeBoundingBox();
  const switchCenter = switchMesh.geometry.boundingBox!.getCenter(new THREE.Vector3());
  const drawFace = createDisplay(part(5));
  lamp.material.emissive.setHex(0xff8c24);
  lamp.material.emissiveMap = lamp.material.map;
  lamp.material.emissiveIntensity = 0.035;
  switchMesh.material.emissive.setHex(0xffa139);
  switchMesh.material.emissiveMap = switchMesh.material.map;
  switchMesh.material.emissiveIntensity = 0.43;
  drawFace(0);

  model.position.set(0.60, 0.004, -0.16);
  return { head, shoulder, ...arm, lamp, switchMesh, switchCenter, drawFace };
}

export function createWorkshop({ host, stage, button, section, onReady, onError }: WorkshopOptions): WorkshopController {
  const camera = new THREE.PerspectiveCamera(31, 1, 0.1, 24);
  const scene = new THREE.Scene();
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("webgl2", { alpha: true, antialias: true });
  if (!context) throw new Error("WebGL 2 is unavailable.");
  const renderer = new THREE.WebGLRenderer({ canvas, context, alpha: true, antialias: true });
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.99;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  host.append(renderer.domElement);

  const environment = createWorkshopEnvironment(renderer);
  scene.environment = environment.texture;
  scene.environmentIntensity = 0.74;

  scene.add(new THREE.HemisphereLight(0xbcc8dc, 0x69452b, 0.45));
  // The lamp grazes the shell from the right. Keep the window spill cooler and weaker.
  const key = new THREE.DirectionalLight(0xffbc85, 1.48);
  key.position.set(2.45, 1.95, -1.7);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.camera.left = -3.2;
  key.shadow.camera.right = 3.2;
  key.shadow.camera.top = 2.4;
  key.shadow.camera.bottom = -2.4;
  key.shadow.camera.near = 0.5;
  key.shadow.camera.far = 9;
  key.shadow.normalBias = 0.012;
  key.shadow.bias = -0.0001;
  key.shadow.intensity = 0.78;
  key.shadow.radius = 3;
  scene.add(key);

  const windowLight = new THREE.DirectionalLight(0x78b6ff, 0.98);
  windowLight.position.set(-3.8, 1.45, 0.2);
  const windowSpill = new THREE.SpotLight(0x5187ff, 13, 0, 0.94, 0.96);
  windowSpill.position.set(-2.05, 1.1, -1.26);
  windowSpill.target.position.set(-0.88, 0, 0.12);
  const deskLamp = new THREE.SpotLight(0xffb872, 27, 0, 0.83, 0.82);
  deskLamp.position.set(1.63, 1.59, -1.3);
  deskLamp.target.position.set(1.14, 0, -0.08);
  const bounce = new THREE.DirectionalLight(0xffce9a, 0.85);
  bounce.position.set(1.25, 0.66, 2.0);
  scene.add(windowLight, windowSpill, windowSpill.target, bounce, deskLamp, deskLamp.target);

  const loader = new GLTFLoader();
  const framing = window.matchMedia(narrowScreen);
  const worldPoint = new THREE.Vector3();
  const lookAt = new THREE.Vector3();
  let robot: ReturnType<typeof prepareRobot> | undefined;
  let disposed = false;
  let visible = false;
  let progress = 0;
  let lastFrame = 0;
  let pointerX: number | undefined;
  let awake = false;
  let wake: gsap.core.Timeline | undefined;
  const animation = { lamp: 0, face: 0, lift: 0, elbow: 0, wrist: 0, claws: 0 };

  function setButtonPosition() {
    if (!robot || button.disabled) return;
    worldPoint.copy(robot.switchCenter);
    robot.switchMesh.localToWorld(worldPoint);
    worldPoint.project(camera);
    const x = (worldPoint.x + 1) * host.clientWidth / 2 + host.offsetLeft;
    const y = (1 - worldPoint.y) * host.clientHeight / 2 + host.offsetTop;
    // Keep the hit target stable when a resize puts its projection between pixels.
    const position = `translate3d(${Math.round(x) - 22}px, ${Math.round(y) - 22}px, 0)`;
    if (button.style.transform !== position) button.style.transform = position;
  }

  function render(now: number) {
    if (!robot || disposed) return;
    const dt = Math.min(Math.max((now - lastFrame) / 1000, 1 / 120), 1 / 25);
    lastFrame = now;
    const mobile = framing.matches;
    const point = smooth(progress, 0.02, 0.36);
    const travel = smooth(progress, 0.31, 1);
    const input = 1 - smooth(progress, 0, 0.14);
    robot.head.rotation.x = degrees(20) * point;
    robot.shoulder.rotation.z = lerp(degrees(42 + animation.lift * input), degrees(51), point);
    robot.shoulder.rotation.y = lerp(0, degrees(12), point);
    robot.elbow.rotation.z = degrees(animation.elbow * input);
    robot.wrist.rotation.z = degrees(animation.wrist * input);
    robot.outerJaw.rotation.z = degrees(animation.claws * input);
    robot.innerJaw.rotation.z = -robot.outerJaw.rotation.z;
    robot.lamp.material.emissiveIntensity = 0.035 + animation.lamp * 1.65;
    robot.switchMesh.material.emissiveIntensity = 0.43 + animation.lamp * 0.65;

    camera.position.set(
      lerp(mobile ? 0.67 : 0.02, mobile ? -0.12 : -0.18, travel),
      lerp(mobile ? 0.72 : 0.91, mobile ? 1.23 : 1.1, travel),
      lerp(mobile ? 2.43 : 3, mobile ? 1.74 : 1.77, travel),
    );
    lookAt.set(
      lerp(mobile ? 0.65 : 0, mobile ? -0.27 : -0.34, travel),
      lerp(mobile ? 0.57 : 0.39, 0.025, travel),
      lerp(-0.12, 0.40, travel),
    );
    camera.lookAt(lookAt);
    let yaw = 0;
    if (pointerX !== undefined) {
      // Use the projected neck pivot so left and right are relative to the robot at any width.
      camera.updateMatrixWorld();
      robot.head.getWorldPosition(worldPoint).project(camera);
      const center = (worldPoint.x + 1) * host.clientWidth / 2 + host.offsetLeft;
      const offset = (pointerX - center) / Math.min(host.clientWidth * 0.22, 300);
      yaw = degrees(20) * THREE.MathUtils.clamp(offset, -1, 1);
    }
    robot.head.rotation.y = THREE.MathUtils.damp(robot.head.rotation.y, yaw * input - degrees(6) * point, 12, dt);
    renderer.render(scene, camera);
    setButtonPosition();
  }

  function resize() {
    const width = host.clientWidth;
    const height = host.clientHeight;
    if (!width || !height || disposed) return;
    camera.aspect = width / height;
    camera.fov = framing.matches ? 37 : 31;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, framing.matches ? 1.5 : 1.75));
    renderer.setSize(width, height, false);
    if (visible) render(performance.now());
  }

  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    renderer.setAnimationLoop(visible && robot ? render : null);
  });
  observer.observe(host);
  const sizeObserver = new ResizeObserver(resize);
  sizeObserver.observe(host);

  function releaseGaze() {
    pointerX = undefined;
  }

  function pointerMove(event: PointerEvent) {
    if (!awake || event.pointerType !== "mouse" || progress > guideStart) return;
    pointerX = event.clientX - stage.getBoundingClientRect().left;
  }

  function wakeRobot() {
    if (!robot || awake || progress > guideStart) return;
    awake = true;
    button.setAttribute("aria-pressed", "true");
    wake = gsap.timeline({ onComplete: () => { wake = undefined; } });
    wake.to(animation, { lamp: 1, duration: 0.35, ease: "power2.out" }, 0);
    wake.to(animation, { face: 1, duration: 0.43, onUpdate: () => robot?.drawFace(animation.face) }, 0.15);
    // Raise the arm first, then let the palm lead the wave and the jaws follow.
    wake.to(animation, { lift: -53, elbow: -16, duration: 0.36, ease: "power2.out" }, 0.38);
    wake.to(animation, { wrist: -13, claws: 16, duration: 0.22, ease: "sine.inOut" }, 0.54);
    wake.to(animation, { wrist: 15, claws: -7, duration: 0.21, yoyo: true, repeat: 2, ease: "sine.inOut" }, 0.76);
    wake.to(animation, { lift: -9, elbow: 0, wrist: 0, claws: 0, duration: 0.36, ease: "power2.inOut" }, 1.39);
  }

  function guide(value: number) {
    progress = value;
    const guiding = progress > guideStart;
    if (guiding) {
      releaseGaze();
      wake?.progress(1);
      section.dataset.guiding = "true";
    } else {
      delete section.dataset.guiding;
    }
    section.toggleAttribute("data-over-desk", progress > 0.58);
    button.disabled = guiding || !section.hasAttribute("data-interactive");
    if (visible) render(performance.now());
  }

  function dispose() {
    if (disposed) return;
    disposed = true;
    wake?.kill();
    renderer.setAnimationLoop(null);
    observer.disconnect();
    sizeObserver.disconnect();
    stage.removeEventListener("pointermove", pointerMove);
    stage.removeEventListener("pointerleave", releaseGaze);
    window.removeEventListener("blur", releaseGaze);
    button.removeEventListener("click", wakeRobot);
    renderer.domElement.removeEventListener("webglcontextlost", contextLost);
    disposeMeshes(scene);
    key.shadow.dispose();
    environment.dispose();
    renderer.dispose();
    renderer.domElement.remove();
  }

  function failed() {
    dispose();
    onError();
  }

  function contextLost(event: Event) {
    event.preventDefault();
    failed();
  }

  stage.addEventListener("pointermove", pointerMove, { passive: true });
  stage.addEventListener("pointerleave", releaseGaze);
  window.addEventListener("blur", releaseGaze);
  button.addEventListener("click", wakeRobot);
  renderer.domElement.addEventListener("webglcontextlost", contextLost);

  resize();
  const textures = new THREE.TextureLoader();
  void Promise.allSettled([
    loader.loadAsync(robotUrl),
    loader.loadAsync(tableUrl),
    textures.loadAsync(Walnut.src),
  ]).then(([robotResult, tableResult, woodResult]) => {
    if (disposed || robotResult.status === "rejected" || tableResult.status === "rejected") {
      for (const result of [robotResult, tableResult]) {
        if (result.status === "fulfilled") disposeMeshes(result.value.scene);
      }
      if (woodResult.status === "fulfilled") woodResult.value.dispose();
      if (!disposed) failed();
      return;
    }

    const model = robotResult.value.scene;
    const table = tableResult.value.scene;
    scene.add(model, table);
    robot = prepareRobot(model);
    prepareTable(table, woodResult.status === "fulfilled" ? woodResult.value : undefined);
    const addContactShadow = createContactShadows(scene);
    addContactShadow(0.44, -0.14, 0.30, 0.31);
    addContactShadow(0.91, -0.115, 0.30, 0.31);
    render(performance.now());
    renderer.setAnimationLoop(visible ? render : null);
    onReady();

    // Props do not block the first interactive frame or the Work links.
    const props = [
      { url: trayUrl, size: 0.92, position: [-0.42, 0.006, 0.0], yaw: -0.15, shadow: [1.05, 0.52] },
      { url: uprightGearUrl, size: 0.24, position: [-0.48, 0.031, -0.01], yaw: -0.29, shadow: null },
      { url: flatGearUrl, size: 0.26, position: [-0.19, 0.005, 0.43], yaw: -0.38, shadow: [0.33, 0.33] },
      { url: screwdriverUrl, size: 0.51, position: [0.24, 0.005, 0.50], yaw: -0.25, shadow: [0.58, 0.09] },
      { url: cupUrl, size: 0.28, position: [1.63, 0.005, -0.40], yaw: 0.12, shadow: [0.29, 0.28] },
    ] as const;
    const models = props.map(async ({ url, size, position, yaw, shadow }) => {
      const result = await loader.loadAsync(url);
      if (disposed) {
        disposeMeshes(result.scene);
        return;
      }
      result.scene.scale.setScalar(size);
      result.scene.position.set(position[0], position[1], position[2]);
      result.scene.rotation.y = yaw;
      setShadows(result.scene, true);
      // The export's near-mirror metalness hides the stamped details in dim areas.
      result.scene.traverse((node) => {
        if (!(node instanceof THREE.Mesh) || !(node.material instanceof THREE.MeshStandardMaterial)) return;
        node.material.metalness *= 0.71;
      });
      if (shadow) addContactShadow(position[0], position[2], shadow[0], shadow[1], yaw);
      scene.add(result.scene);
    });

    const blueprint = textures.loadAsync(Blueprint.src).then((map) => {
      if (disposed) {
        map.dispose();
        return;
      }
      map.colorSpace = THREE.SRGBColorSpace;
      const paper = new THREE.Mesh(new THREE.PlaneGeometry(0.78, 0.52), new THREE.MeshStandardMaterial({ map, roughness: 0.91 }));
      paper.rotation.set(-Math.PI / 2, 0, -0.19);
      paper.position.set(1.27, 0.009, 0.41);
      paper.receiveShadow = true;
      scene.add(paper);
    });
    void Promise.allSettled([...models, blueprint]).then(() => {
      if (!disposed) section.dataset.propsReady = "true";
    });
  }).catch(() => {
    if (!disposed) failed();
  });

  return { guide, dispose };
}
