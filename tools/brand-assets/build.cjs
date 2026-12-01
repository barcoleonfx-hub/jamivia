// Builds the favicons and the 1200x630 share image. Run from the repo root with a static server on :8899:
//   python3 -m http.server 8899 & node tools/brand-assets/build.cjs <path-to-node_modules-with-playwright-fonts>
const { chromium } = require("playwright"); const fs = require("fs"); const path = require("path");
const ROOT = path.resolve(__dirname, "../.."), NM = process.argv[2];
const g = JSON.parse(fs.readFileSync(path.join(ROOT, "tools/logo/geometry.json")));
const compose = require(path.join(ROOT, "tools/logo/compose.cjs"));
const b64 = (f) => fs.readFileSync(path.join(NM, f)).toString("base64");
const FONTS = `@font-face{font-family:Corm;font-weight:400;src:url(data:font/woff2;base64,${b64("@fontsource/cormorant-garamond/files/cormorant-garamond-latin-400-normal.woff2")})}
@font-face{font-family:Corm;font-weight:400;font-style:italic;src:url(data:font/woff2;base64,${b64("@fontsource/cormorant-garamond/files/cormorant-garamond-latin-400-italic.woff2")})}
@font-face{font-family:Jost;font-weight:400;src:url(data:font/woff2;base64,${b64("@fontsource/jost/files/jost-latin-400-normal.woff2")})}`;
(async () => {
  // favicon: gold monogram on a deep-forest rounded square
  const m = compose(g, "monogram"); const [x, y, w, h] = m.viewBox, S = h / 0.7, cx = x + w / 2, cy = y + h / 2;
  const fav = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${(cx - S / 2).toFixed(2)} ${(cy - S / 2).toFixed(2)} ${S.toFixed(2)} ${S.toFixed(2)}"><rect x="${(cx - S / 2).toFixed(2)}" y="${(cy - S / 2).toFixed(2)}" width="${S.toFixed(2)}" height="${S.toFixed(2)}" rx="${(S * 0.22).toFixed(2)}" fill="#11231A"/><g fill="#CDB07A">${m.inner}</g></svg>`;
  fs.writeFileSync(path.join(ROOT, "img/favicon.svg"), fav);
  const br = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }); const pg = await br.newPage();
  for (const [name, px] of [["favicon-32.png", 32], ["favicon-16.png", 16], ["apple-touch-icon.png", 180], ["icon-512.png", 512]]) {
    await pg.setViewportSize({ width: px, height: px });
    await pg.setContent(`<body style="margin:0;background:transparent">${fav.replace("<svg ", `<svg width="${px}" height="${px}" style="display:block" `)}</body>`);
    await pg.screenshot({ path: path.join(ROOT, "img", name), omitBackground: true, clip: { x: 0, y: 0, width: px, height: px } });
  }
  // the jar, from the live 3D model, front on (reduced motion = no sway)
  const ctx = await br.newContext({ viewport: { width: 760, height: 760 }, reducedMotion: "reduce", deviceScaleFactor: 2 });
  const jp = await ctx.newPage();
  await jp.goto("http://localhost:8899/index.html", { waitUntil: "load" });
  await jp.evaluate(async () => {
    await document.fonts.ready; [...document.body.children].forEach((c) => { if (!/^(LINK|STYLE|SCRIPT)$/.test(c.tagName)) c.style.display = "none"; });
    document.body.insertAdjacentHTML("beforeend", '<style>#st canvas{width:100%!important;height:100%!important;display:block}</style><div id="st" style="position:fixed;inset:0;background:transparent"></div><div id="ui" hidden><button data-view="front"></button><button data-lid></button><button data-zoom="in"></button><button data-zoom="out"></button></div>');
    document.body.style.background = "transparent"; document.documentElement.style.background = "transparent";
    const m = await import("/js/jar3d.js"); await m.mount(document.getElementById("st"), document.getElementById("ui"));
  });
  await jp.waitForTimeout(2500);
  await jp.screenshot({ path: path.join(__dirname, "jar-front.png"), omitBackground: true });
  // the empty background comes back a few percent opaque; clear it so no box shows around the jar
  require("child_process").execFileSync("python3", ["-c", "import sys;from PIL import Image;im=Image.open(sys.argv[1]).convert('RGBA');a=im.getchannel('A').point(lambda v:0 if v<24 else v);im.putalpha(a);im.save(sys.argv[1])", path.join(__dirname, "jar-front.png")]);
  const jar = fs.readFileSync(path.join(__dirname, "jar-front.png")).toString("base64");
  // share card 1200x630
  const st = compose(g, "stacked");
  const logo = `<svg viewBox="${st.viewBox.join(" ")}" style="width:210px;display:block"><g fill="#CDB07A">${st.inner.replace(/<path d=/, '<path fill="#EEEBE1" d=')}</g></svg>`;
  const og = await br.newPage({ viewport: { width: 1200, height: 630 } });
  await og.setContent(`<html><head><style>${FONTS}
  body{margin:0;width:1200px;height:630px;overflow:hidden;background:radial-gradient(60% 80% at 74% 50%,rgba(205,176,122,.22),transparent 65%),linear-gradient(160deg,#1E392C,#11231A);color:#EEEBE1;font-family:Jost;position:relative}
  .l{position:absolute;left:84px;top:86px;width:520px}.h{font:400 68px/1.02 Corm;margin:46px 0 22px;letter-spacing:-.01em}.h em{color:#CDB07A}
  .s{font-size:17px;letter-spacing:.24em;text-transform:uppercase;color:#AEB8AE}.b{position:absolute;left:84px;bottom:64px;font-size:15px;letter-spacing:.22em;text-transform:uppercase;color:#CDB07A}
  img{position:absolute;right:40px;top:10px;height:610px}</style></head><body>
  <div class="l">${logo}<div class="h">Foundation<br><em>before intervention.</em></div><div class="s">The Foundation Formula</div></div>
  <div class="b">Made in Britain · Every batch tested</div><img src="data:image/png;base64,${jar}"></body></html>`);
  await og.waitForTimeout(400);
  await og.screenshot({ path: path.join(ROOT, "img/og-jamivia.jpg"), type: "jpeg", quality: 88 });
  await br.close();
})();
