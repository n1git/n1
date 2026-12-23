import {Audio} from '@remotion/media';
import {useEffect, useLayoutEffect, useMemo, useRef} from 'react';
import {AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {BufferAttribute, CanvasTexture, Euler, ExtrudeGeometry, InstancedMesh, Matrix4, Quaternion, Shape, SRGBColorSpace, Vector3} from 'three';
import {duck} from '../brainrot/audio/BackgroundMusic';
import {ComicBurst, Flash, Sticker} from '../brainrot/effects/ImpactEffects';
import {Line} from '../brainrot/story/StoryTypes';
import {CAPTION_FONT, useCaptionFont} from '../brainrot/utils/fonts';
import {Timed} from '../brainrot/utils/timing';
import {Mc, McFile, mkMcMaterial, useMc} from '../mc/Mc';
import {mkUniforms} from '../nobody/assets';
import {Pose, pose} from '../santa/rigs';
import {Scene} from '../town/LookDemo';
import {ease, k01, lerp, shake, span} from '../town/stage';
import {hash, Vec3} from '../utils/interpolate';
import manifestJson from './audio.manifest.json';
import script from './script.json';

type Man = Record<string, {file: string; duration: number}> & {schedule: Record<string, number>};
const M = manifestJson as unknown as Man;
const LINES: Timed[] = (script as Line[]).map((l) => {
  const start = M.schedule[l.id];
  const dur = Math.ceil(M[l.id].duration * 30);
  return {...l, start, dur, end: start + dur};
});
const S = (id: string) => M.schedule[id];
const E = (id: string) => LINES.find((l) => l.id === id)!.end;
export const PESANAN_FRAMES = 1050;
const LOOP = S('n11') - 6;
const RED = '#F70D13';
const INK = '#111217';
const U = 2.889;
const CTA_FROM = S('n10') - 2;
const CTA_TO = LOOP;

type Cam = {pos: Vec3; target: Vec3; fov: number; roll?: number};
const mix = (a: Cam, b: Cam, t: number): Cam => ({
  pos: a.pos.map((v, i) => lerp(v, b.pos[i], t)) as Vec3,
  target: a.target.map((v, i) => lerp(v, b.target[i], t)) as Vec3,
  fov: lerp(a.fov, b.fov, t),
  roll: lerp(a.roll ?? 0, b.roll ?? 0, t),
});

const W = 0.62;
const H = 0.3;
const bubbleGeo = (() => {
  const s = new Shape();
  const x = W / 2;
  const y = H / 2;
  const r = 0.09;
  s.moveTo(-x + r, -y);
  s.lineTo(x - r, -y);
  s.quadraticCurveTo(x, -y, x, -y + r);
  s.lineTo(x, y - r);
  s.quadraticCurveTo(x, y, x - r, y);
  s.lineTo(-x + r, y);
  s.quadraticCurveTo(-x, y, -x, y - r);
  s.lineTo(-x, -y - 0.05);
  s.lineTo(-x + r, -y);
  const g = new ExtrudeGeometry(s, {depth: 0.07, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 2, curveSegments: 5});
  g.translate(0, 0, -0.035);
  const p = g.getAttribute('position');
  const uv = new Float32Array(p.count * 2);
  for (let i = 0; i < p.count; i++) {
    uv[i * 2] = Math.max(0.01, Math.min(0.99, p.getX(i) / W + 0.5));
    uv[i * 2 + 1] = Math.max(0.01, Math.min(0.99, p.getY(i) / H + 0.5));
  }
  g.setAttribute('uv', new BufferAttribute(uv, 2));
  return g;
})();

const bubbleTex = (lines: string[], bg: string) => {
  const c = document.createElement('canvas');
  c.width = 496;
  c.height = 240;
  const g = c.getContext('2d')!;
  g.fillStyle = bg;
  g.fillRect(0, 0, 496, 240);
  g.fillStyle = INK;
  g.textAlign = 'center';
  const px = lines.length > 1 ? 62 : 74;
  lines.forEach((l, i) => {
    g.font = `${px}px "${CAPTION_FONT}"`;
    const w = g.measureText(l).width;
    if (w > 440) g.font = `${Math.floor((px * 440) / w)}px "${CAPTION_FONT}"`;
    g.fillText(l, 248, lines.length > 1 ? 100 + i * 80 : 146);
  });
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  t.anisotropy = 8;
  return t;
};

const TEXTS = [['Kak, ready?'], ['Ongkir berapa?'], ['Agen Sari:', '12 kaos'], ['Bisa COD?'], ['Pesan suara', '0:42'], ['Agen Budi:', '8 kemeja'], ['Halo kak'], ['Ukuran XL ada?'], ['Agen Rina:', '20 hijab'], ['Foto catatan']];
const COUNT = 210;
const HEAP = (() => {
  const pts: Vec3[] = [];
  for (let i = 0; pts.length < COUNT && i < 9000; i++) {
    const x = hash(i * 3 + 1) * 3.3 - 1.65;
    const z = hash(i * 3 + 2) * 1.55 + 0.1;
    const base = z < 0.75 ? 1.12 : 0.12;
    const top = 1.78 * (1 - (x / 2.2) ** 2) * (z < 0.75 ? 1 : 1 - (z - 0.75) / 1.15);
    const y = hash(i * 3 + 3) * 1.8;
    if (y > base && y < top) pts.push([x, y, z]);
  }
  return pts.sort((a, b) => a[1] - 0.25 * a[2] - (b[1] - 0.25 * b[2]));
})();
const N = HEAP.length;
const BURY = S('n3') + 8;
const landAt = (i: number) => {
  const u = i / N;
  return u < 0.45 ? lerp(BURY, E('n3'), u / 0.45) : lerp(S('n4') - 6, E('n4') - 10, (u - 0.45) / 0.55);
};
const GREEN: Vec3 = [0.1, 1.17, 0.42];
const BOARD: Vec3 = [-0.72, 1.86, -2.02];
const FLY = S('n8') + 4;
const PARTY = S('n9') + 34;

const q = new Quaternion();
const e = new Euler();
const mtx = new Matrix4();
const put = (m: InstancedMesh, k: number, p: Vec3, r: Vec3, s: number) => {
  q.setFromEuler(e.set(...r));
  m.setMatrixAt(k, mtx.compose(new Vector3(...p), q, new Vector3(s, s, s)));
};

const drop = (t: number, h = 4) => {
  if (t >= 0) return Math.abs(Math.sin(Math.min(t, 14) * 0.45)) * 0.09 * Math.exp(-t * 0.25);
  return h * (t / 14) ** 2;
};

const Heap = ({f, tex}: {f: number; tex: CanvasTexture[]}) => {
  const refs = useRef<(InstancedMesh | null)[]>([]);
  useLayoutEffect(() => {
    HEAP.forEach((p, i) => {
      const m = refs.current[i % TEXTS.length];
      if (!m) return;
      const k = Math.floor(i / TEXTS.length);
      const at = landAt(i);
      const rot: Vec3 = [-0.35 + (hash(i * 11) - 0.5) * 0.7, (hash(i * 13) - 0.5) * 0.9, (hash(i * 17) - 0.5) * 1.1];
      let s = f < at - 14 ? 0 : 1.05;
      let pos: Vec3 = [p[0], p[1] + drop(f - at), p[2]];
      const dig = f >= S('h1') - 3 && f < S('n5');
      if (dig && Math.abs(p[0]) < 1 && p[1] > 1.1) {
        const u = k01((f - S('h1') + 3 - hash(i * 19) * 16) / 22);
        const side = p[0] > 0 ? 1 : -1;
        pos = [p[0] + side * u * 2.2, p[1] + Math.sin(u * Math.PI) * 1.5 - u * 1.2, p[2] + u * 0.9];
        rot[2] += u * 7 * side;
      }
      if (f >= S('n5') && Math.abs(p[0]) < 0.85 && p[1] > 0.95) s = 0;
      if (f >= S('n7') - 4 && f < S('n8') && p[0] > 0.2 && p[1] > 0.8) s = 0;
      if (f >= FLY) {
        const u = ease(k01((f - FLY - hash(i * 23) * 26) / 16));
        pos = [lerp(pos[0], BOARD[0], u), lerp(pos[1], BOARD[1], u) + Math.sin(u * Math.PI) * 0.7, lerp(pos[2], BOARD[2], u)];
        rot[1] += u * 0.6;
        s *= 1 - u;
      }
      put(m, k, pos, rot, s);
    });
    refs.current.forEach((m) => {
      if (!m) return;
      m.instanceMatrix.needsUpdate = true;
      m.boundingSphere = null;
    });
  }, [f]);
  return (
    <>
      {tex.map((t, i) => (
        <instancedMesh key={i} ref={(m) => { refs.current[i] = m; }} args={[bubbleGeo, undefined, Math.ceil((N - i) / TEXTS.length)]} castShadow receiveShadow frustumCulled={false}>
          <meshStandardMaterial map={t} roughness={0.6} />
        </instancedMesh>
      ))}
    </>
  );
};

const Single = ({tex, at, rot, s = 1, glow = 0}: {tex: CanvasTexture; at: Vec3; rot: Vec3; s?: number; glow?: number}) => (
  <mesh geometry={bubbleGeo} position={at} rotation={rot} scale={s} castShadow receiveShadow>
    <meshStandardMaterial map={tex} roughness={0.55} emissive="#ffffff" emissiveMap={tex} emissiveIntensity={glow} />
  </mesh>
);

const Bx = ({s, p, c, r, rough = 0.8}: {s: Vec3; p: Vec3; c: string; r?: Vec3; rough?: number}) => (
  <mesh position={p} rotation={r} castShadow receiveShadow>
    <boxGeometry args={s} />
    <meshStandardMaterial color={c} roughness={rough} />
  </mesh>
);

const ROWS = [['1', 'Zes', 'Kaos hitam L'], ['2', 'Agen Sari', '12 kaos'], ['3', 'Agen Budi', '8 kemeja'], ['4', 'Agen Rina', '20 hijab'], ['5', 'Dewi', 'Hijab krem']];
const Board = ({f}: {f: number}) => {
  const {c, t} = useMemo(() => {
    const cv = document.createElement('canvas');
    cv.width = 720;
    cv.height = 840;
    const tx = new CanvasTexture(cv);
    tx.colorSpace = SRGBColorSpace;
    tx.anisotropy = 8;
    return {c: cv, t: tx};
  }, []);
  const on = f >= FLY && f < LOOP;
  const shown = on ? Math.floor(k01((f - FLY - 14) / 30) * 5) : 0;
  useLayoutEffect(() => {
    const g = c.getContext('2d')!;
    g.fillStyle = on ? '#ffffff' : '#15161b';
    g.fillRect(0, 0, 720, 840);
    if (on) {
      g.fillStyle = RED;
      g.fillRect(0, 0, 720, 140);
      g.fillStyle = '#fff';
      g.textAlign = 'center';
      g.font = `70px "${CAPTION_FONT}"`;
      g.fillText('DAFTAR PESANAN', 360, 95);
      g.textAlign = 'left';
      ROWS.slice(0, shown).forEach((r, i) => {
        const y = 160 + i * 134;
        g.fillStyle = i ? '#eef0f3' : '#7be08a';
        g.fillRect(20, y, 680, 118);
        g.fillStyle = INK;
        g.font = `66px "${CAPTION_FONT}"`;
        g.fillText(r[0], 48, y + 82);
        g.font = `46px "${CAPTION_FONT}"`;
        g.fillText(r[1], 122, y + 76);
        g.font = `42px "${CAPTION_FONT}"`;
        g.fillText(r[2], 400, y + 76);
      });
    }
    t.needsUpdate = true;
  }, [c, t, on, shown]);
  useEffect(() => () => t.dispose(), [t]);
  return (
    <group position={[BOARD[0], BOARD[1], BOARD[2] - 0.06]}>
      <Bx s={[1.32, 1.52, 0.08]} p={[0, 0, 0]} c="#23252c" rough={0.4} />
      <mesh position={[0, 0, 0.045]}>
        <planeGeometry args={[1.22, 1.42]} />
        <meshBasicMaterial map={t} toneMapped={false} />
      </mesh>
    </group>
  );
};

const signTex = () => {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 200;
  const g = c.getContext('2d')!;
  g.fillStyle = '#2f6f62';
  g.fillRect(0, 0, 1024, 200);
  g.fillStyle = '#fff6df';
  g.font = `130px "${CAPTION_FONT}"`;
  g.textAlign = 'center';
  g.fillText('TOKO GUS', 512, 146);
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  return t;
};

const SHIRT = ['#e8574a', '#f3b63f', '#4f9bd9', '#ffffff', '#3b3f4d', '#6bbf8a', '#d98bb5'];
const Shelf = ({p, r = 0, w = 2.2, rows = 4, seed = 1}: {p: Vec3; r?: number; w?: number; rows?: number; seed?: number}) => (
  <group position={p} rotation={[0, r, 0]}>
    <Bx s={[w, 0.06 + rows * 0.52, 0.04]} p={[0, (rows * 0.52) / 2, -0.22]} c="#a9754a" />
    {Array.from({length: rows + 1}, (_, i) => <Bx key={i} s={[w, 0.05, 0.46]} p={[0, i * 0.52 + 0.02, 0]} c="#c08a5a" />)}
    {[-1, 1].map((k) => <Bx key={k} s={[0.05, rows * 0.52, 0.46]} p={[(k * w) / 2, (rows * 0.52) / 2, 0]} c="#a9754a" />)}
    {Array.from({length: rows * 4}, (_, i) => {
      const n = 2 + Math.floor(hash(i * 7 + seed) * 3);
      return Array.from({length: n}, (_v, j) => (
        <Bx key={`${i}-${j}`} s={[(w / 4) * 0.76, 0.085, 0.34]} p={[-w / 2 + (w / 4) * ((i % 4) + 0.5), Math.floor(i / 4) * 0.52 + 0.09 + j * 0.09, 0.02]} c={SHIRT[Math.floor(hash(i * 5 + j * 3 + seed) * SHIRT.length)]} />
      ));
    })}
  </group>
);

const Shop = ({night, f, sign}: {night: number; f: number; sign: CanvasTexture}) => {
  const wall = '#f2dcb8';
  return (
    <>
      <Bx s={[8, 0.1, 9]} p={[0, -0.05, 1.2]} c="#b98a62" />
      {Array.from({length: 14}, (_, i) => <Bx key={i} s={[0.015, 0.004, 9]} p={[-3.9 + i * 0.6, 0.002, 1.2]} c="#8f6644" />)}
      <Bx s={[4.55, 3.6, 0.16]} p={[-1.83, 1.8, -2.2]} c={wall} />
      <Bx s={[1.9, 3.6, 0.16]} p={[2.9, 1.8, -2.2]} c={wall} />
      <Bx s={[1.5, 0.85, 0.16]} p={[1.2, 0.42, -2.2]} c={wall} />
      <Bx s={[1.5, 1.2, 0.16]} p={[1.2, 3, -2.2]} c={wall} />
      <Bx s={[1.62, 0.08, 0.28]} p={[1.2, 0.87, -2.16]} c="#ffffff" />
      {[[0.45, 1.62, 0.07, 1.55], [1.95, 1.62, 0.07, 1.55]].map(([x, y, w, h], i) => <Bx key={i} s={[w, h, 0.22]} p={[x, y, -2.18]} c="#ffffff" />)}
      <Bx s={[1.6, 0.07, 0.22]} p={[1.2, 2.4, -2.18]} c="#ffffff" />
      <mesh position={[1.2, 1.8, -7]}><planeGeometry args={[14, 9]} /><meshBasicMaterial color={night > 0.5 ? '#1b2850' : '#9fd8f5'} toneMapped={false} /></mesh>
      {[[-0.6, 1.5], [1.5, 2.2], [3.4, 1.8]].map(([x, h], i) => <Bx key={i} s={[1.7, h, 1]} p={[x, h / 2, -5.6]} c={night > 0.5 ? '#26315a' : ['#e9a98a', '#f3d08c', '#a9cfa0'][i]} />)}
      <Bx s={[0.16, 3.6, 9]} p={[-3.3, 1.8, 1.2]} c="#e9cfa6" />
      <Bx s={[0.16, 3.6, 9]} p={[3.3, 1.8, 1.2]} c="#e9cfa6" />
      <Bx s={[8, 2.6, 0.16]} p={[0, 4.88, -2.2]} c={wall} />
      {[-3.3, 3.3].map((x) => <Bx key={x} s={[0.16, 2.6, 9]} p={[x, 4.88, 1.2]} c="#e9cfa6" />)}
      <Shelf p={[-2.95, 0.05, 0]} r={Math.PI / 2} w={3} rows={5} seed={3} />
      <Shelf p={[2.95, 0.05, 0]} r={-Math.PI / 2} w={3} rows={5} seed={9} />
      <mesh position={[0.1, 3.05, -2.08]}><planeGeometry args={[3, 0.56]} /><meshStandardMaterial map={sign} roughness={0.7} /></mesh>
      <Bx s={[3.4, 1.0, 0.72]} p={[0, 0.5, 0.4]} c="#3f8a7a" />
      <Bx s={[3.6, 0.08, 0.86]} p={[0, 1.03, 0.4]} c="#f7ead0" />
      {[-1.2, 0, 1.2].map((x) => <Bx key={x} s={[0.95, 0.7, 0.04]} p={[x, 0.5, 0.78]} c="#4c9c8b" />)}
      <Board f={f} />
    </>
  );
};

const Lights = ({night, zes}: {night: number; zes: boolean}) => (
  <>
    <color attach="background" args={['#1a1d2a']} />
    <hemisphereLight args={[night > 0.5 ? '#6f86c9' : '#fff3df', '#8a6a4c', lerp(1.25, 0.55, night)]} />
    <directionalLight position={[7, 13, 13]} intensity={lerp(2.3, 0.35, night)} color={night > 0.5 ? '#9fb4ff' : '#fff0d6'} castShadow shadow-mapSize={[2048, 2048]} shadow-bias={-0.0004} shadow-normalBias={0.04} shadow-camera-left={-11} shadow-camera-right={11} shadow-camera-top={11} shadow-camera-bottom={-6} shadow-camera-far={60} />
    {night > 0.5 ? <pointLight position={[-1.5, 8, 4]} intensity={95} distance={26} decay={2} color="#ffc47a" castShadow shadow-bias={-0.003} /> : null}
    {zes ? <pointLight position={[3.6, 5.6, -6.7]} intensity={26} distance={8} decay={2} color="#bcd0ff" /> : null}
  </>
);

const Phone = ({at, rot}: {at: Vec3; rot: Vec3}) => (
  <group position={at} rotation={rot}>
    <Bx s={[0.17, 0.32, 0.03]} p={[0, 0, 0]} c="#1b1d24" rough={0.3} />
    <mesh position={[0, 0, 0.017]}><planeGeometry args={[0.15, 0.29]} /><meshBasicMaterial color="#c9f5d2" toneMapped={false} /></mesh>
  </group>
);

const useCast = () => {
  const mats = useMemo(() => {
    const mk = () => {
      const u = mkUniforms();
      u.uDen.value = 0;
      u.uLp.value.forEach((v) => v.set(0, 0, 0, 0));
      return mkMcMaterial(u);
    };
    return {gus: mk(), zes: mk()};
  }, []);
  return {gus: useMc('shopkeeper'), zes: useMc(), mats};
};

const Actor = ({file, mat, at, yaw = 0, p, clip, time, amb}: {file: McFile; mat: ReturnType<typeof mkMcMaterial>; at: Vec3; yaw?: number; p?: Pose; clip?: string; time?: number; amb: Vec3}) => {
  mat.own.uAct.value.set(...amb);
  return <Mc file={file} mat={mat} at={at} yaw={yaw} clip={clip} time={clip ? (((time ?? 0) % file.clips[clip].duration) + file.clips[clip].duration) % file.clips[clip].duration : 0} pose={p || !clip ? pose(p ?? {}, !!clip) : undefined} />;
};

const opening = (t: number): Cam => {
  const k = t / 100;
  return {pos: [0.34 - k * 0.15, 1.9 - k * 0.1, 3.5 - k * 0.6], target: [0.04, 1.27, 0.1], fov: 46};
};

const useWorld = (f0: number, tex: {heap: CanvasTexture[]; green: CanvasTexture; ask: CanvasTexture; sign: CanvasTexture}, cast: ReturnType<typeof useCast>) => {
  const loop = f0 >= LOOP;
  const f = loop ? f0 - PESANAN_FRAMES : f0;
  const night = f >= S('n5') && f < S('n8') ? 1 : 0;
  const amb: Vec3 = night ? [0.62, 0.6, 0.72] : [1.05, 1.02, 0.98];
  const br = Math.sin((f / 45) * Math.PI) * 0.02;
  let cam: Cam = opening(f);
  let off: Vec3 = [0, 0, 0];
  let gusAt: Vec3 = [0, 0, -0.42];
  let gus: Pose = {ch: [0.05 + br, 0, 0], hd: [0.22 * k01((f + 6) / 12), 0.05, 0], aL: {x: -0.75, e: 0.7}, aR: {x: -0.75, e: 0.7}};
  let gusClip: string | undefined;
  let zes: {at: Vec3; yaw: number; p?: Pose; clip?: string} | null = null;
  let phone: {at: Vec3; rot: Vec3} | null = null;
  let hideGreen = f >= S('h1') + 2;

  if (f >= S('n2') && f < S('n3')) {
    zes = {at: [1.2, 0, 1.75], yaw: -2.5, p: {hd: [0.15, 0.1, 0], ch: [0.03 + br, 0, 0], aL: {x: -0.2, e: 0.3}, aR: {x: -1.05, y: 0.1, e: 1.0}}};
    const t = ease(span(f, S('n2'), S('n3')));
    cam = mix({pos: [-1.35, 1.9, 4.9], target: [0.72, 1.15, 0.7], fov: 46}, {pos: [-1.05, 1.8, 4.4], target: [0.74, 1.15, 0.7], fov: 45}, t);
    zes.at = [1.05, 0, 1.55];
    zes.yaw = -1.15;
    phone = {at: [0.3, 1.6, 1.66], rot: [-0.25, -0.9, 0.05]};
    gus = {...gus, aR: {x: -2.7, z: 0.35, e: 0.25 + Math.sin(f * 0.5) * 0.25}, hd: [0.05, 0.5, 0]};
  } else if (f >= S('n3') && f < S('h1')) {
    const t = span(f, S('n3'), S('n4') - 6);
    const u = span(f, S('n4') - 6, S('h1'));
    if (f < S('n4') - 6) cam = mix({pos: [0.35, 1.75, 2.9], target: [0.05, 1.45, 0.1], fov: 48}, {pos: [0.1, 1.9, 4.4], target: [0, 1.4, 0], fov: 48}, ease(t));
    else cam = mix({pos: [-0.5, 1.9, 3.7], target: [0, 1.45, 0], fov: 44}, {pos: [0, 2.05, 5.0], target: [0, 1.5, 0], fov: 46}, ease(u));
    off = shake(f, Math.floor(f / 9) * 9, 9, 0.05);
    const p = Math.sin(f * 0.9) * 0.2;
    gus = f < S('n4') - 6 ? {ch: [-0.08, p * 0.3, 0], hd: [-0.25, Math.sin(f * 0.35) * 0.4, 0], aL: {x: -1.9 + p, z: 0.5, e: 0.8}, aR: {x: -1.9 - p, z: 0.5, e: 0.8}} : {ch: [-0.05, 0, 0], hd: [-0.05, Math.sin(f * 0.25) * 0.55, 0], aL: {x: -2.9 + p, z: 0.3, e: 0.1}, aR: {x: -2.9 - p, z: 0.3, e: 0.1}};
  } else if (f >= S('h1') && f < S('n5')) {
    const w = Math.sin(((f - S('h1')) / 6) * Math.PI);
    gus = {ch: [0.35, w * 0.3, 0], hd: [0.1, -w * 0.25, 0], aL: {x: -1.5 + w * 0.8, z: 0.2, e: 0.7}, aR: {x: -1.5 - w * 0.8, z: 0.2, e: 0.7}};
    cam = mix({pos: [0.3, 1.95, 3.6], target: [0, 1.5, 0], fov: 46}, {pos: [0.15, 1.9, 3.0], target: [0, 1.5, 0], fov: 46}, span(f, S('h1'), S('n5')));
    off = shake(f, S('h1') + Math.floor((f - S('h1')) / 6) * 6, 6, 0.08);
  } else if (night) {
    const fast = f >= S('h2') && f < S('n6') - 6;
    const w = Math.sin(f * (fast ? 1.5 : 0.55)) * 0.12;
    const up = ease(span(f, S('n6') + 4, S('n6') + 16));
    gus = {ch: [0.28 - up * 0.26, 0, 0], hd: [0.42 * (1 - up) - 0.05 * up, up * 0.15, 0], aL: {x: -0.85, z: 0.1, e: 0.9}, aR: {x: -0.95 + w, y: 0.15 + w, z: 0.05, e: 0.95}};
    if (f < S('n6') - 4) cam = mix({pos: [-0.75, 2.05, 2.75], target: [0, 1.35, 0], fov: 46}, {pos: [-0.35, 1.95, 2.3], target: [0, 1.36, 0], fov: 44}, ease(span(f, S('n5'), S('n6'))));
    else if (f < S('n7') - 4) cam = mix({pos: [0.15, 1.8, 3.0], target: [0.12, 1.16, 0], fov: 46}, {pos: [0.1, 1.78, 2.75], target: [0.14, 1.18, 0], fov: 45}, ease(span(f, S('n6') - 4, S('n7'))));
    else {
      cam = mix({pos: [0.55, 1.75, 2.5], target: [0.6, 1.55, -1], fov: 46}, {pos: [0.85, 1.7, 1.1], target: [0.95, 1.55, -2], fov: 40}, ease(span(f, S('n7'), S('n8') - 8)));
      gus.hd = [0, 0.75 * ease(span(f, S('n7') + 6, S('n7') + 26)), 0];
    }
    if (fast) off = shake(f, S('h2') + Math.floor((f - S('h2')) / 5) * 5, 5, 0.05);
    zes = {at: [1.15, 0, -2.85], yaw: -0.35, p: {hd: [0.05, 0, 0]}};
    hideGreen = true;
  } else if (f >= S('n8') && f < LOOP) {
    hideGreen = true;
    const t = ease(span(f, S('n8') + 4, S('n8') + 34));
    cam = mix({pos: [0.1, 1.9, 3.7], target: [-0.1, 1.5, 0], fov: 48}, {pos: [-0.55, 1.95, 1.35], target: [-0.72, 1.84, -2], fov: 44}, t);
    if (f >= S('n9')) cam = mix({pos: [-0.55, 1.95, 1.35], target: [-0.72, 1.84, -2], fov: 44}, {pos: [-0.7, 1.95, 0.95], target: [-0.72, 1.76, -2], fov: 42}, ease(span(f, S('n9') - 4, S('n9') + 14)));
    if (f >= PARTY) cam = mix({pos: [0.1, 1.6, 6.6], target: [0, 1.15, 0.6], fov: 44}, {pos: [0.1, 1.55, 5.9], target: [0, 1.15, 0.6], fov: 44}, span(f, PARTY, LOOP));
    gusAt = f >= PARTY ? [-0.7, 0, 1.75] : [0.95, 0, -0.6];
    if (f >= PARTY) {
      gusClip = 'dance';
      zes = {at: [0.62, 0, 1.75], yaw: 0, clip: 'dance'};
    } else gus = {hd: [-0.1, -0.7, 0], ch: [0, -0.3, 0], aL: {x: -1.2, z: 0.6, e: 1.2}, aR: {x: -1.2, z: 0.6, e: 1.2}};
  }

  const gb = drop(f - 20, 1.6 * 1);
  const greenAt: Vec3 = [GREEN[0], GREEN[1] + (f < 20 ? 0.03 * (20 - f) + 0.009 * Math.max(0, -f) ** 2 : gb), GREEN[2]];
  const scale3 = (v: Vec3): Vec3 => [v[0] * U + off[0], v[1] * U + off[1], v[2] * U + off[2]];
  const askT = f - (S('n6') + 16);
  const tz = 7.6 + (f - PARTY) / 30;
  const node = (
    <>
      <Lights night={night} zes={night > 0} />
      <group scale={U}>
        <Shop night={night} f={f} sign={tex.sign} />
        {f >= BURY - 20 && f < FLY + 46 ? <Heap f={f} tex={tex.heap} /> : null}
        {!hideGreen && f > -14 ? <Single tex={tex.green} at={greenAt} rot={[-0.18, 0.08, f < 20 ? Math.sin(f * 0.25) * 0.14 : 0.04]} s={1.35} glow={0.12} /> : null}
        {night && askT > -14 && f < S('n7') - 4 ? <Single tex={tex.ask} at={[0.1, 1.27 + drop(askT, 2), 0.6]} rot={[-0.2, -0.05, -0.05]} s={1.3} glow={0.3} /> : null}
        {night ? (
          <>
            <Bx s={[0.62, 0.05, 0.42]} p={[-0.05, 1.1, 0.24]} c="#fbf7ea" />
            <Bx s={[0.66, 0.03, 0.46]} p={[-0.05, 1.075, 0.24]} c="#8a3c34" />
            {Array.from({length: 5}, (_, i) => <Bx key={i} s={[0.48 - (i % 2) * 0.12, 0.004, 0.014]} p={[-0.07, 1.128, 0.1 + i * 0.065]} c="#3b4a78" />)}
          </>
        ) : null}
        {cast.gus ? <Actor file={cast.gus} mat={cast.mats.gus} at={gusAt} p={gusClip ? undefined : gus} clip={gusClip} time={tz + 0.3} amb={amb} /> : null}
        {cast.zes && zes ? <Actor file={cast.zes} mat={cast.mats.zes} at={zes.at} yaw={zes.yaw} p={zes.p} clip={zes.clip} time={tz} amb={night ? [0.75, 0.82, 1.1] : amb} /> : null}
        {phone ? <Phone {...phone} /> : null}
      </group>
    </>
  );
  return {cam: {pos: scale3(cam.pos), target: scale3(cam.target), fov: cam.fov, roll: cam.roll ?? 0}, node};
};

const View = ({f, fx}: {f: number; fx: boolean}) => {
  const cast = useCast();
  const tex = useMemo(() => ({heap: TEXTS.map((t, i) => bubbleTex(t, i % 3 === 2 ? '#e3ecff' : '#ffffff')), green: bubbleTex(['Zes: 1 kaos', 'hitam L ya'], '#7be08a'), ask: bubbleTex(['Zes: pesanan saya', 'sudah dikirim?'], '#7be08a'), sign: signTex()}), []);
  const out = useWorld(f, tex, cast);
  return <Scene out={out as Parameters<typeof Scene>[0]['out']} fx={fx} f={f} />;
};

const CHUNKS = LINES.flatMap((l) => {
  const words = l.text.split(' ');
  const n = l.id.startsWith('h') ? words.length : 3;
  const groups: string[][] = [];
  let g: string[] = [];
  words.forEach((w) => {
    g.push(w);
    if (g.length >= n || /[.?,]$/.test(w)) {
      groups.push(g);
      g = [];
    }
  });
  if (g.length) groups.push(g);
  if (groups.length > 1 && groups[groups.length - 1].length === 1 && !/[.?,]$/.test(groups[groups.length - 2].slice(-1)[0])) groups[groups.length - 2].push(...groups.pop()!);
  const total = l.text.length;
  let c = 0;
  return groups.map((w, i) => {
    const from = l.start + (c / total) * l.dur;
    c += w.join(' ').length + 1;
    const to = i === groups.length - 1 ? l.end + 6 : l.start + (c / total) * l.dur;
    return {w, from, to, line: l};
  });
});
const norm = (w: string) => w.replace(/[^A-Za-z]/g, '').toLowerCase();
const Captions = ({f}: {f: number}) => {
  if (f >= PESANAN_FRAMES - 4 || (f >= CTA_FROM && f < CTA_TO)) return null;
  const c = CHUNKS.find((x) => f >= x.from && f < x.to);
  if (!c) return null;
  const loud = c.line.delivery === 'shout';
  const hi = new Set((c.line.highlight ?? []).map(norm));
  return (
    <AbsoluteFill style={{alignItems: 'center', paddingTop: 1190}}>
      <div style={{width: 880, textAlign: 'center', lineHeight: 1.06, textWrap: 'balance', transform: loud ? `translate(${Math.sin(f * 2.3) * 5}px,${Math.cos(f * 1.9) * 4}px)` : undefined}}>
        {c.w.map((w, i) => {
          const t = k01((f - c.from - i * 2 + 2) / 4);
          return <span key={i} style={{display: 'inline-block', margin: '0 14px', fontFamily: CAPTION_FONT, fontSize: loud ? 112 : 96, color: hi.has(norm(w)) ? '#FFE14A' : '#fff', opacity: t, transform: `scale(${0.7 + 0.3 * t})`, WebkitTextStroke: '14px #111', paintOrder: 'stroke fill', textShadow: '0 9px 0 rgba(0,0,0,.55)'}}>{w.toUpperCase()}</span>;
        })}
      </div>
    </AbsoluteFill>
  );
};

const Time = ({f}: {f: number}) => {
  const t = f >= S('n2') && f < S('n3') ? ['09.12', S('n2')] : f >= S('n3') && f < S('n4') - 6 ? ['11.40', S('n3')] : f >= S('n4') - 6 && f < S('n5') ? ['15.05', S('n4') - 6] : f >= S('n5') && f < S('n6') + 4 ? ['21.30', S('n5')] : f >= S('n6') + 4 && f < S('n8') ? ['21.47', S('n6') + 4] : null;
  if (!t) return null;
  const k = k01((f - (t[1] as number)) / 5);
  return (
    <AbsoluteFill style={{alignItems: 'center', paddingTop: 245}}>
      <div style={{fontFamily: CAPTION_FONT, fontSize: 120, color: '#fff', background: INK, padding: '6px 44px', borderRadius: 26, border: '7px solid #fff', transform: `scale(${1.25 - 0.25 * k})`, boxShadow: '0 12px 0 rgba(0,0,0,.35)'}}>{t[0]}</div>
    </AbsoluteFill>
  );
};

const Cta = ({f}: {f: number}) => {
  if (f < CTA_FROM || f >= CTA_TO) return null;
  const t = span(f, CTA_FROM, CTA_FROM + 8);
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', background: `rgba(10,11,14,${0.86 * t})`}}>
      <div style={{width: '84%', transform: `scale(${0.8 + 0.2 * t})`, opacity: t, textAlign: 'center'}}>
        <Img src={staticFile('n1brand/logo-dark-bg.svg')} style={{width: '100%'}} />
        <div style={{marginTop: 54, fontFamily: CAPTION_FONT, fontSize: 66, color: '#fff', lineHeight: 1.2}}>Sistem order,<br />dibangun satu tahap dulu</div>
        <div style={{marginTop: 50, display: 'inline-block', fontFamily: CAPTION_FONT, fontSize: 88, color: '#fff', background: RED, padding: '14px 44px', borderRadius: 22}}>n-1labs.com</div>
        <div style={{marginTop: 34, fontFamily: CAPTION_FONT, fontSize: 48, color: '#c4ccd3'}}>Konsultasi awal gratis</div>
      </div>
    </AbsoluteFill>
  );
};

const CUES: [string, number, number][] = [
  ['pop', 20, 1],
  ['vineboom', 22, 0.6],
  ['whoosh', S('n2') - 4, 0.7],
  ['ding', S('n2') + 2, 0.5],
  ['whoosh', S('n3') - 2, 0.8],
  ...[0, 9, 18, 27, 36, 45].map((d) => ['pop', BURY + d, 0.5] as [string, number, number]),
  ['thud', S('n4') - 4, 0.8],
  ...[4, 14, 24, 34, 44, 54, 64].map((d) => ['pop', S('n4') + d, 0.5] as [string, number, number]),
  ['whoosh', S('h1'), 0.8],
  ['paper', S('n5') + 6, 0.7],
  ['paper', S('h2'), 1],
  ['paper', S('h2') + 10, 1],
  ['ding', S('n6') + 16, 1],
  ['vineboom', S('n7') + 8, 1],
  ['whoosh', FLY, 1],
  ['sting', FLY + 16, 0.6],
  ...[0, 6, 12, 18, 24].map((d) => ['pop', FLY + 20 + d, 0.6] as [string, number, number]),
  ['clap', PARTY, 0.8],
  ['sting', CTA_FROM, 0.6],
  ['whoosh', LOOP - 4, 0.7],
];

export const Pesanan = ({fx = false}: {fx?: boolean}) => {
  const f = useCurrentFrame();
  const ready = useCaptionFont();
  return (
    <AbsoluteFill style={{background: '#1a1d2a'}}>
      <AbsoluteFill style={{filter: fx ? undefined : 'saturate(1.14) contrast(1.05) brightness(1.05)'}}>{ready ? <View f={f} fx={fx} /> : null}</AbsoluteFill>
      {fx ? null : <AbsoluteFill style={{background: 'radial-gradient(120% 80% at 50% 45%, transparent 55%, rgba(12,8,20,.38) 100%)'}} />}
      <ComicBurst at={S('n7') + 8} color={RED} />
      <Flash at={FLY + 14} len={7} />
      <Sticker from={-20} to={S('n2') - 3} text="PANTAU YANG HIJAU 👀" top={260} size={76} />
      <Sticker from={PESANAN_FRAMES - 20} to={PESANAN_FRAMES} text="PANTAU YANG HIJAU 👀" top={260} size={76} />
      <Sticker from={S('h1')} to={S('n5') - 2} text="YANG HIJAU MANA?!" top={440} size={72} bg={RED} fg="#fff" />
      <Sticker from={S('n7') + 8} to={S('n8') - 2} text="ZES MASIH MENUNGGU" top={450} size={66} bg={RED} fg="#fff" />
      <Sticker from={S('n9')} to={CTA_FROM - 2} text="KETEMU ✅" top={260} size={88} bg="#7be08a" />
      {ready ? <Time f={f} /> : null}
      {ready ? <Captions f={f} /> : null}
      <Cta f={f} />
      <div style={{position: 'absolute', bottom: 40, left: 44, fontFamily: CAPTION_FONT, fontSize: 30, color: '#fff', opacity: 0.7}}>Ilustrasi</div>
      <Audio src={staticFile(M.music.file)} volume={(fr) => 0.9 + (0.3 - 0.9) * duck(LINES, fr)} />
      {LINES.map((l) => (
        <Sequence key={l.id} from={l.start} durationInFrames={l.dur + 2} layout="none">
          <Audio src={staticFile(M[l.id].file)} volume={1} />
        </Sequence>
      ))}
      {CUES.map(([n, at, v], i) => {
        const m = M[`sfx_${n}`];
        return m ? (
          <Sequence key={i} from={at} durationInFrames={Math.min(PESANAN_FRAMES - at, Math.ceil(m.duration * 30) + 2)} layout="none">
            <Audio src={staticFile(m.file)} volume={0.6 * v} />
          </Sequence>
        ) : null;
      })}
    </AbsoluteFill>
  );
};
