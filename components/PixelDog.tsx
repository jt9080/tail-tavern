type Px = [number, number];

function row(y: number, x1: number, x2: number): Px[] {
  return Array.from({ length: x2 - x1 + 1 }, (_, i) => [x1 + i, y]);
}

// Side-view shiba, facing right, on a 16x10 grid.
const BODY: Px[] = [
  // ear tips
  [12, 0],
  [15, 0],
  // head top + curled tail
  ...row(1, 12, 15),
  [1, 1],
  [2, 1],
  // head + tail curl
  ...row(2, 0, 3),
  ...row(2, 11, 15),
  // muzzle through torso
  ...row(3, 1, 15),
  // torso + chest
  ...row(4, 3, 13),
  ...row(5, 2, 12),
  ...row(6, 2, 12),
  // belly
  ...row(7, 3, 11),
];

// Trot frame 1: legs extended
const LEGS_A: Px[] = [
  [2, 8], [2, 9],
  [5, 8], [5, 9],
  [9, 8], [9, 9],
  [12, 8], [12, 9],
];

// Trot frame 2: legs gathered
const LEGS_B: Px[] = [
  [4, 8], [4, 9],
  [6, 8], [6, 9],
  [8, 8], [8, 9],
  [11, 8], [11, 9],
];

function rects(pixels: Px[]) {
  return pixels.map(([x, y]) => (
    <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} />
  ));
}

export default function PixelDog({
  className,
  size = 48,
}: {
  className?: string;
  size?: number;
}) {
  return (
    <svg
      viewBox="0 0 16 10"
      width={size}
      height={size * 0.625}
      shapeRendering="crispEdges"
      aria-hidden
      className={className}
    >
      <g fill="var(--cocoa)">
        {rects(BODY)}
        <g className="dog-legs-a">{rects(LEGS_A)}</g>
        <g className="dog-legs-b">{rects(LEGS_B)}</g>
      </g>
      {/* eye */}
      <rect x={14} y={2} width={1} height={1} fill="var(--parchment)" />
      {/* collar */}
      <rect x={12} y={4} width={1} height={1} fill="var(--kibble)" />
    </svg>
  );
}
