export const A = {
  drop: "/chronicle/v4/drop.jpg",
  macro: "/chronicle/v4/macro.jpg",
  history: "/chronicle/v4/history.jpg",
  ribbon: "/chronicle/v4/ribbon.png",
  uw: "/chronicle/v4/uw.jpg",
  fishSmall: "/chronicle/v4/fish_small.png",
  fishSmallHg: "/chronicle/v4/fish_small_hg.png",
  fishMid: "/chronicle/v4/fish_mid.png",
  fishMidHg: "/chronicle/v4/fish_mid_hg.png",
  fishGiant: "/chronicle/v4/fish_giant.png",
  fishGiantHg: "/chronicle/v4/fish_giant_hg.png",
  table: "/chronicle/v4/table.jpg",
  steam: "/chronicle/v4/steam.png",
  gutter: "/chronicle/v4/gutter.png",
  grain: "/chronicle/grain.png",
} as const;

export const PRELOAD: string[] = [
  A.drop,
  A.macro,
  A.history,
  A.ribbon,
  A.uw,
  A.fishSmall,
  A.fishSmallHg,
  A.fishMid,
  A.fishMidHg,
  A.fishGiant,
  A.fishGiantHg,
  A.table,
  A.steam,
  A.gutter,
];

export function preload(url: string) {
  const img = new Image();
  img.decoding = "async";
  img.src = url;
}
