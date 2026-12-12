import { mkdir, writeFile } from "node:fs/promises";
import sharp from "sharp";
import pngToIco from "png-to-ico";

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 256 256">
  <rect width="256" height="256" rx="52" fill="#242936"/>
  <path d="M45 111 42 37 104 72Q128 60 152 72L214 37 211 111Q226 161 184 198 128 241 72 198 30 161 45 111Z" fill="#b8a1e3"/>
  <path d="M87 132Q103 115 120 132M136 132Q153 115 169 132" fill="none" stroke="#242936" stroke-width="10" stroke-linecap="round"/>
  <path d="m119 160 9 8 9-8" fill="none" stroke="#242936" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;

const png = await sharp(Buffer.from(svg)).resize(256, 256).png().toBuffer();
const ico = await pngToIco(png);
await mkdir("src-tauri/icons", { recursive: true });
await writeFile("src-tauri/icons/icon.ico", ico);
console.log("Generated src-tauri/icons/icon.ico");
