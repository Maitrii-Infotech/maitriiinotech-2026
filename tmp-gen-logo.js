const fs = require("fs");

const src = fs.readFileSync("public/stickycols/fundflick-logo.svg", "utf8");
const ds = [...src.matchAll(/\sd="([^"]+)"/g)].map((m) => m[1]);
const vb = src.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
const LW = parseFloat(vb[1]);
const LH = parseFloat(vb[2]);

const CW = 800,
  CH = 900;
const targetW = 700;
const scale = targetW / LW;
const drawW = LW * scale;
const drawH = LH * scale;
const tx = (CW - drawW) / 2;
const ty = (CH - drawH) / 2;

const NAVY = "#0B1428";
const RULE = process.argv[2] || "nonzero";

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${CW} ${CH}" width="${CW}" height="${CH}" fill="none" role="img" aria-label="Fund Flick">
  <rect width="${CW}" height="${CH}" fill="#FFFFFF"/>
  <g transform="translate(${tx.toFixed(2)} ${ty.toFixed(2)}) scale(${scale.toFixed(6)})" fill="${NAVY}" fill-rule="${RULE}">
    <path d="${ds[0]}"/>
    <path d="${ds[1]}"/>
  </g>
</svg>
`;

fs.writeFileSync("public/stickycols/fundflick-logo-card.svg", svg);
console.log("wrote card rule=" + RULE, svg.length, "bytes");
