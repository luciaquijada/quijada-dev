// Tipos compartidos del juego. Viven aparte para que engine/systems/render
// puedan referenciarlos sin ciclos de import.
export type Status = "intro" | "playing" | "dead";

export type TrailPoint = { x: number; y: number; life: number };
export type Spark = { x: number; y: number; vy: number; flash: number };
export type BgDot = { x: number; y: number; r: number; speed: number; alpha: number };
export type Photon = { x: number; y: number };
// shard: hexágono estático · drifter: cápsula que oscila en vertical · gate: puerta de dos piezas con hueco
export type VoidKind = "shard" | "drifter" | "gate";
export type VoidShard = {
  kind: VoidKind;
  x: number;
  y: number;
  w: number;
  h: number;
  flash: number;
  grazed: boolean;
  // Solo drifter: y = baseY + sin(elapsed * freq + phase) * amp
  baseY: number;
  amp: number;
  freq: number;
  phase: number;
};
export type Star = { x: number; y: number };
export type Pop = { x: number; y: number; life: number };

/** Estado completo de una partida. Lo muta `stepWorld`; React no lo posee. */
export type World = {
  width: number;
  height: number;
  status: Status;
  spark: Spark;
  trail: TrailPoint[];
  trailTimer: number;
  bg: BgDot[];
  photons: Photon[];
  voids: VoidShard[];
  pops: Pop[];
  stars: Star[]; // superestrellas en el mapa (aún no recogidas)
  star: number; // s de invencibilidad restantes (0 = off)
  nextStarAt: number; // `elapsed` en el que spawnea la siguiente
  scrollSpeed: number;
  elapsed: number; // s de partida (solo sube en `playing`)
  score: number;
  combo: number; // racha de fotones (se resetea al golpe)
  lives: number;
  invuln: number; // s de invulnerabilidad post-golpe
  shake: number; // px de screen shake actual
  freeze: number; // s de freeze-frame restante
  deadFor: number; // s desde la muerte (gracia antes de reiniciar)
  nextPhotonAt: number;
  nextVoidAt: number;
  reducedMotion: boolean;
  assist: boolean; // Modo Asistencia
  // Flags de un frame: el loop de GameMode las consume para SFX y las pone a false.
  photonCollected: boolean;
  starPicked: boolean;
  smashed: boolean;
  nearMiss: boolean;
  bgTime: number; // s para animar fondos (también en intro/dead)
  scrollX: number; // scroll acumulado (parallax / grid / waves)
  stage: number;
  prevStage: number;
  stageT: number; // 0..1 wipe entre niveles (1 = estable)
};

export type BgAnim = "dots" | "streaks" | "embers" | "grid" | "waves";

export type Palette = {
  bg: string;
  accent: string; // naranja de marca (#FB8B01)
  dot: string; // campo de fondo
  tint: string; // color de las animaciones de fondo y de los bordes especiales
  danger: string; // relleno del vacío
  dangerEdge: string; // borde del vacío (lo hace legible sobre negro)
  anim: BgAnim; // animación de fondo del nivel
};
