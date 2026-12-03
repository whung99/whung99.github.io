import React from "react";

// 10x10 pixel-art icons. Each character is one pixel; "." is transparent.
// k = outline ink, the other letters map to the palette below.
const PALETTE = {
  k: "#1a1a2e",
  w: "#ffffff",
  r: "#e8424f",
  p: "#ff6fae",
  y: "#ffd23f",
  o: "#f29a2e",
  g: "#5cbf3a",
  l: "#8ee05a",
  b: "#3a7bd5",
  c: "#6fd3f5",
  v: "#8e5ac8",
  s: "#9aa3b5",
  d: "#5b6478"
};

const ICONS = {
  heart: [
    "..........",
    ".kk...kk..",
    "krrk.krrk.",
    "krwrkrrrk.",
    "krrrrrrrk.",
    ".krrrrrk..",
    "..krrrk...",
    "...krk....",
    "....k.....",
    ".........."
  ],
  star: [
    "....kk....",
    "...kyyk...",
    "...kyyk...",
    "kkkkyykkkk",
    "kyyyywyyyk",
    ".kyyyyyyk.",
    "..kyyyyk..",
    ".kyyk kyyk".replace(" ", "k"),
    ".kyk..kyk.",
    ".kk....kk."
  ],
  coin: [
    "...kkkk...",
    "..kyyyyk..",
    ".kyywyyyk.",
    ".kywkyyok.",
    ".kywkyyok.",
    ".kywkyyok.",
    ".kyyyyyok.",
    "..kyooook.".slice(0, 10),
    "...kkkk...",
    ".........."
  ],
  bolt: [
    ".....kkk..",
    "....kyyk..",
    "...kyyk...",
    "..kyyk....",
    ".kyyyyyyk.",
    ".kkkkyyk..",
    "....kyk...",
    "...kyk....",
    "...kk.....",
    ".........."
  ],
  leaf: [
    "......kkkk",
    "....kklllk",
    "...klllllk",
    "..kllgllk.",
    "..klglllk.",
    ".klgllkk..",
    ".kgkkk....",
    "kgk.......",
    "kk........",
    ".........."
  ],
  trophy: [
    ".kkkkkkkk.",
    "kykyyyykyk",
    "kykyywykyk",
    ".kkyyyykk.",
    "...kyyk...",
    "....kk....",
    "....kk....",
    "..kkkkkk..",
    "..kooook..",
    "..kkkkkk.."
  ],
  mail: [
    "..........",
    "kkkkkkkkkk",
    "kkwwwwwwkk",
    "kwkwwwwkwk",
    "kwwkwwkwwk",
    "kwwwkkwwwk",
    "kwwwwwwwwk",
    "kkkkkkkkkk",
    "..........",
    ".........."
  ],
  github: [
    "..kkkkkk..",
    ".kddddddk.",
    "kdkddddkdk",
    "kddddddddk",
    "kdwkddkwdk",
    "kddddddddk",
    ".kddkkddk.",
    "..kdkkdk..",
    "..kk..kk..",
    ".........."
  ],
  linkedin: [
    "kkkkkkkkkk",
    "kbbbbbbbbk",
    "kbwbbbbbbk",
    "kbbbbbbbbk",
    "kbwbwwwbbk",
    "kbwbwbbwbk",
    "kbwbwbbwbk",
    "kbwbwbbwbk",
    "kbbbbbbbbk",
    "kkkkkkkkkk"
  ],
  code: [
    "..........",
    "..k....k..",
    ".kbk..kbk.",
    "kbk....kbk",
    "kbk.k..kbk",
    ".kbkk.kbk.",
    "..kk..kk..",
    "....k.....",
    "..........",
    ".........."
  ],
  database: [
    "..kkkkkk..",
    ".kccccccck".slice(0, 10),
    ".kkccccckk",
    ".kbkkkkkbk",
    ".kbbbbbbbk",
    ".kkbbbbbkk",
    ".kckkkkkck",
    ".kcccccccK".toLowerCase(),
    "..kkkkkkk.",
    ".........."
  ],
  cloud: [
    "..........",
    "....kkk...",
    "...kwwwk..",
    ".kkwwwwwk.",
    "kwwwwwwwkk",
    "kwwcwwwwwk",
    "kwccccwwwk",
    ".kkkkkkkk.",
    "..........",
    ".........."
  ],
  layers: [
    "....kk....",
    "..kkrrkk..",
    "kkrrrrrrkk",
    "..kkrrkk..",
    "kkoorroook".slice(0, 10),
    "..kkookk..",
    "kkyyooyykk",
    "..kkyykk..",
    "....kk....",
    ".........."
  ],
  chart: [
    "k.........",
    "k......kk.",
    "k......kyk",
    "k...kk.kyk",
    "k...klkkyk",
    "k.kkklkkyk",
    "k.kbklkkyk",
    "k.kbklkkyk",
    "kkkkkkkkkk",
    ".........."
  ],
  wind: [
    "..........",
    "......kk..",
    "kkkkkkcck.",
    ".......kk.",
    "kkkkkkkk..",
    "..........",
    "kkkkkkk...",
    "......ck..",
    "......kk..",
    ".........."
  ],
  robot: [
    "....kk....",
    "....kk....",
    ".kkkkkkkk.",
    ".ksssssk.".padEnd(10, "."),
    ".kscsscsk.",
    ".kssssssk.",
    ".kskkkksk.",
    ".kkkkkkkk.",
    "..ks..sk..",
    "..kk..kk.."
  ],
  branch: [
    ".kk....kk.",
    "kvvk..kvvk",
    ".kk....kk.",
    ".k....k...",
    ".k...k....",
    ".k..k.....",
    ".kkk......",
    ".kk.......",
    "kvvk......",
    ".kk......."
  ],
  sun: [
    "....k.....",
    ".k..k..k..",
    "..kkkkk...",
    "..kyyyk...",
    "kkkywyykkk",
    "..kyyyk...",
    "..kkkkk...",
    ".k..k..k..",
    "....k.....",
    ".........."
  ],
  moon: [
    "...kkk....",
    "..kyyk....",
    ".kyyk.....",
    ".kyk......",
    ".kyk......",
    ".kyyk...k.",
    "..kyykkkk.",
    "...kyyyk..",
    "....kkk...",
    ".........."
  ]
};

export default function PixelIcon({name, size = 24, className = "", title}) {
  const grid = ICONS[name];
  if (!grid) return null;
  const rects = [];
  grid.forEach((row, y) => {
    for (let x = 0; x < 10; x++) {
      const ch = row[x];
      const fill = ch && PALETTE[ch];
      if (fill) {
        rects.push(
          <rect
            key={`${x}-${y}`}
            x={x}
            y={y}
            width="1"
            height="1"
            fill={fill}
          />
        );
      }
    }
  });
  return (
    <svg
      className={`pixel-icon ${className}`}
      width={size}
      height={size}
      viewBox="0 0 10 10"
      shapeRendering="crispEdges"
      role={title ? "img" : "presentation"}
      aria-hidden={title ? undefined : "true"}
      aria-label={title}
      focusable="false"
    >
      {title ? <title>{title}</title> : null}
      {rects}
    </svg>
  );
}

export const pixelIconNames = Object.keys(ICONS);
