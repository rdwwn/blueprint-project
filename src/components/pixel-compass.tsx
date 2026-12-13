/**
 * The header mark: a compass drawn on a 9×9 pixel grid, in cobalt. The north
 * half is solid, the south half drops to 45%, and the hub is knocked out in
 * white — so it still reads as a compass at 26px and as a pixel glyph at 3×.
 */
const ROWS = [
  "....#....",
  "....#....",
  "...###...",
  "..#####..",
  ".#######.",
  "..#####..",
  "...###...",
  "....#....",
  "....#....",
] as const;

const CELL = 3;

const CELLS = ROWS.flatMap((row, y) =>
  [...row].flatMap((cell, x) => {
    if (cell !== "#") return [];
    const middle = y === 4 && x === 4;
    return [{ x, y, hub: middle, south: y > 4 }];
  }),
);

export function PixelCompass({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 27 27"
      aria-hidden="true"
      focusable="false"
      className={className}
      shapeRendering="crispEdges"
    >
      {CELLS.map((cell) => (
        <rect
          key={`${cell.x}-${cell.y}`}
          x={cell.x * CELL}
          y={cell.y * CELL}
          width={CELL}
          height={CELL}
          fill={cell.hub ? "#ffffff" : "#2563eb"}
          opacity={cell.south && !cell.hub ? 0.45 : 1}
        />
      ))}
    </svg>
  );
}
