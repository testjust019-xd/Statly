// Copie www/ vers dist/ et range les polices dans dist/libs/ (l'app marche hors ligne)
const fs = require("fs");
const FONTS = {
  sora: ["400", "600", "700"], "playfair-display": ["600-italic"], "bebas-neue": ["400"],
  pacifico: ["400"], monoton: ["400"], righteous: ["400"], caveat: ["700"], unbounded: ["700"]
};
fs.rmSync("dist", { recursive: true, force: true });
fs.cpSync("www", "dist", { recursive: true });
let links = "";
for (const [name, weights] of Object.entries(FONTS)) {
  const from = `node_modules/@fontsource/${name}`, to = `dist/libs/fonts/${name}`;
  fs.cpSync(`${from}/files`, `${to}/files`, { recursive: true });
  for (const w of weights) {
    fs.copyFileSync(`${from}/${w}.css`, `${to}/${w}.css`);
    links += `<link rel="stylesheet" href="libs/fonts/${name}/${w}.css">\n`;
  }
}
const html = fs.readFileSync("dist/index.html", "utf8");
const google = /<link rel="stylesheet" href="https:\/\/fonts\.googleapis\.com[^>]*>\n?/;
if (!google.test(html)) throw new Error("Lien Google Fonts introuvable dans index.html");
fs.writeFileSync("dist/index.html", html.replace(google, links));
console.log("dist/ prêt");
