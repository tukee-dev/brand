// Writes logo/, icons/ and signature/*.html from src/brand.mjs and signature/by-tukee.css.
import { readFile, writeFile } from "node:fs/promises";
import sharp from "sharp";
import { INK, GREEN, T, ARROWS, WORDMARK } from "../src/brand.mjs";

const svg = (box, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${box}" fill="none">${body}</svg>\n`;
const mark = (ink) => `<path d="${T}" fill="${ink}"/><path d="${ARROWS}" fill="${GREEN}"/>`;
const logo = (ink) => svg("230 64", `${mark(ink)}<path transform="translate(87 0)" d="${WORDMARK}" fill="${ink}"/>`);
// The mark centred on a dark tile. Avatars stay square because every service rounds them itself.
const tile = (radius) => svg("64 64", `<rect width="64" height="64" rx="${radius}" fill="${INK}"/>` +
  `<g transform="translate(32 32) scale(.8) translate(-32.5 -32)">${mark("#fff")}</g>`);
const png = (source, width, file) =>
  sharp(Buffer.from(source), { density: 1200 }).resize({ width }).png({ compressionLevel: 9 }).toFile(file);

await writeFile("logo/tukee-mark.svg", svg("64 64", mark(INK)));
await writeFile("logo/tukee-mark-light.svg", svg("64 64", mark("#fff")));
await writeFile("logo/tukee-logo.svg", logo(INK));
await writeFile("logo/tukee-logo-light.svg", logo("#fff"));
await writeFile("logo/tukee-avatar.svg", tile(0));
await png(logo(INK), 1200, "logo/tukee-logo.png");
await png(logo("#fff"), 1200, "logo/tukee-logo-light.png");
await png(tile(0), 1024, "logo/tukee-avatar.png");
await writeFile("icons/favicon.svg", tile(14));
await png(tile(14), 128, "icons/favicon.png");
await png(tile(0), 180, "icons/apple-touch-icon.png");

// In the signature the T stands on the same line as the text.
const line = `<svg viewBox="4 -10 212 62" aria-hidden="true"><path d="${T}" transform="translate(0 -12)"/>` +
  `<path class="by-tukee-arrows" d="${ARROWS}" transform="translate(0 -12)"/><path d="${WORDMARK}" transform="translate(76 0)"/></svg>`;
const link = (inner, style = "") => `<a class="by-tukee" href="https://tukee.dev/"${style && ` style="${style}"`}>${inner}</a>`;
const full = (label = "Built by", style) => link(`<span>${label}</span> ${line}<span class="by-tukee-name">Tukee</span>`, style);
const short = link(`${line}<span class="by-tukee-name">Built by Tukee</span>`);
const text = link("<span>Built by Tukee</span>");
const css = (await readFile("signature/by-tukee.css", "utf8")).trim();

await writeFile("signature/by-tukee.html", full() + "\n");
await writeFile("signature/by-tukee-logo.html", short + "\n");
await writeFile("signature/by-tukee-text.html", text + "\n");

const footer = (title, style, name, nav, sig) =>
  `<h2>${title}</h2><footer style="${style}"><div><b>${name}</b><br>© 2026</div><div>${nav}</div>${sig}</footer>`;
const labels = ["Built by", "Vytvořilo studio", "Сделано в", "Entwickelt von", "Gebouwd door"];
await writeFile("signature/demo.html", `<!doctype html>
<html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width">
<title>Tukee site signature</title>
<style>
${css}
* { box-sizing: border-box }
body { max-width: 960px; margin: auto; padding: 32px 24px; font: 15px/1.5 system-ui, sans-serif; background: #fff; color: ${INK} }
h1 { margin: 0; font-size: 24px } h2 { margin: 28px 0 8px; font-size: 14px }
footer { display: flex; flex-wrap: wrap; gap: 12px 32px; align-items: center; justify-content: space-between; padding: 26px 28px; border: 1px solid #0001; border-radius: 10px; font-size: 14px }
.controls { display: flex; flex-wrap: wrap; gap: 12px 20px; margin-bottom: 12px }
.controls label { display: flex; gap: 8px; align-items: center }
</style>
<h1>Tukee site signature</h1>
<h2>Three forms</h2><footer>${full()}${short}${text}</footer>
${footer("Light site", "background:#fbfbfa;color:#5a5965", "Client", "Contact · Privacy", full())}
${footer("Dark site", `background:${INK};color:#b9b8c4`, "Client", "Contact · Privacy", full())}
${footer("Client accent", "background:#f6ede1;color:#7a5a42;font-family:Georgia,serif", "Kavárna", "Kontakt · Menu", full(labels[1], "--by-tukee-accent:#c4622d"))}
${footer("One colour on a bright background", "background:#1f4fd8;color:#fff", "Shop", "Contact · Terms", full(labels[0], "--by-tukee-accent:currentColor"))}
<h2>Try your colours</h2>
<div class="controls"><label>Background <input type="color" id="bg" value="#0f3d3a"></label><label>Text <input type="color" id="fg" value="#e8f3ef"></label><label>Arrows <input type="color" id="accent" value="#f2b84b"></label><label>Label <select id="label">${labels.map((x) => `<option>${x}</option>`).join("")}</select></label></div>
<footer id="try"><span>© 2026 Client</span>${full()}</footer>
<script>
const get = (id) => document.getElementById(id), box = get("try"), sig = box.querySelector(".by-tukee");
const update = () => {
  box.style.background = get("bg").value;
  box.style.color = get("fg").value;
  sig.style.setProperty("--by-tukee-accent", get("accent").value);
  sig.querySelector("span").textContent = get("label").value;
};
for (const id of ["bg", "fg", "accent", "label"]) get(id).addEventListener("input", update);
update();
</script></html>
`);
console.log("wrote logo/, icons/ and signature/");
