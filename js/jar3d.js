// Jamivia 3D jar: spin it, zoom in to read the label, open the lid.
// Loaded on demand from index.html (View in 3D). Three.js from jsDelivr, pinned.
import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.169.0/+esm";
import { RoomEnvironment } from "https://cdn.jsdelivr.net/npm/three@0.169.0/examples/jsm/environments/RoomEnvironment.js/+esm";

const LOGO = {"mono": "M28.5,-62.5c0.2,0 0.3,0.2 0.3,0.6c0,0.4 -0.1,0.6 -0.3,0.6c-2,0 -3.48333,0.2 -4.45,0.6c-0.96667,0.4 -1.61667,1.08333 -1.95,2.05c-0.33333,0.96667 -0.5,2.45 -0.5,4.45v24.16634c-3.03455,2.05355 -5.70591,4.28823 -8,6.77964v-31.14598c0,-2 -0.23333,-3.46667 -0.7,-4.4c-0.46667,-0.93333 -1.35,-1.58333 -2.65,-1.95c-1.3,-0.36667 -3.31667,-0.55 -6.05,-0.55c-0.13333,0 -0.2,-0.2 -0.2,-0.6c0,-0.4 0.06667,-0.6 0.2,-0.6l5.9,0.1c3.06667,0.13333 5.53333,0.2 7.4,0.2c1.73333,0 3.93333,-0.06667 6.6,-0.2zM21.6,2.1c0,6.86667 -1.61667,12.28333 -4.85,16.25c-3.23333,3.96667 -7.88333,5.95 -13.95,5.95c-2.33333,0 -4.2,-0.43333 -5.6,-1.3c-1.4,-0.86667 -2.1,-2.03333 -2.1,-3.5c0,-1.06667 0.33333,-1.98333 1,-2.75c0.66667,-0.76667 1.63333,-1.15 2.9,-1.15c1.33333,0 2.35,0.31667 3.05,0.95c0.7,0.63333 1.38333,1.58333 2.05,2.85c0.6,1.06667 1.11667,1.81667 1.55,2.25c0.43333,0.43333 1.01667,0.65 1.75,0.65c2.06667,0 3.61667,-1.3 4.65,-3.9c1.03333,-2.6 1.55,-6.83333 1.55,-12.7l0,-10.67999c2.88414,-1.3 5.5268,-2.93693 8,-4.87361zM6.44394,-4.36678c2.6112,-18.81807 15.44298,-27.02216 36.62411,-34.67444c-11.01232,18.20457 -19.35894,31.75386 -36.62411,34.67444zM37.64944,-34.53389c-12.78648,8.25808 -18.84697,13.56688 -27.4913,26.76137c9.93875,-11.65186 15.99925,-16.96067 27.4913,-26.76137z", "monoB": {"x": -4.9, "y": -62.5, "width": 47.968055739529134, "height": 86.8}, "word": "M28.5,-62.5c0.2,0 0.3,0.2 0.3,0.6c0,0.4 -0.1,0.6 -0.3,0.6v0c-2,0 -3.48333,0.2 -4.45,0.6c-0.96667,0.4 -1.61667,1.08333 -1.95,2.05c-0.33333,0.96667 -0.5,2.45 -0.5,4.45v0v56.3c0,6.86667 -1.61667,12.28333 -4.85,16.25c-3.23333,3.96667 -7.88333,5.95 -13.95,5.95v0c-2.33333,0 -4.2,-0.43333 -5.6,-1.3c-1.4,-0.86667 -2.1,-2.03333 -2.1,-3.5v0c0,-1.06667 0.33333,-1.98333 1,-2.75c0.66667,-0.76667 1.63333,-1.15 2.9,-1.15v0c1.33333,0 2.35,0.31667 3.05,0.95c0.7,0.63333 1.38333,1.58333 2.05,2.85v0c0.6,1.06667 1.11667,1.81667 1.55,2.25c0.43333,0.43333 1.01667,0.65 1.75,0.65v0c2.06667,0 3.61667,-1.3 4.65,-3.9c1.03333,-2.6 1.55,-6.83333 1.55,-12.7v0v-60.1c0,-2 -0.23333,-3.46667 -0.7,-4.4c-0.46667,-0.93333 -1.35,-1.58333 -2.65,-1.95c-1.3,-0.36667 -3.31667,-0.55 -6.05,-0.55v0c-0.13333,0 -0.2,-0.2 -0.2,-0.6c0,-0.4 0.06667,-0.6 0.2,-0.6v0l5.9,0.1c3.06667,0.13333 5.53333,0.2 7.4,0.2v0c1.73333,0 3.93333,-0.06667 6.6,-0.2v0zM80.4,-26.1l1.2,-2.2h27.2l0.7,2.2zM132.1,-1.2c0.33333,0 0.5,0.2 0.5,0.6c0,0.4 -0.16667,0.6 -0.5,0.6v0c-1.26667,0 -3.23333,-0.06667 -5.9,-0.2v0c-2.8,-0.13333 -4.8,-0.2 -6,-0.2v0c-1.53333,0 -3.43333,0.06667 -5.7,0.2v0c-2.26667,0.13333 -3.96667,0.2 -5.1,0.2v0c-0.26667,0 -0.4,-0.2 -0.4,-0.6c0,-0.4 0.13333,-0.6 0.4,-0.6v0c2.26667,0 3.9,-0.21667 4.9,-0.65c1,-0.43333 1.5,-1.21667 1.5,-2.35v0c0,-1.13333 -0.5,-2.7 -1.5,-4.7v0l-21.5,-44.7l3.2,-4.8l-19.5,45.2c-0.93333,2.26667 -1.4,4.13333 -1.4,5.6v0c0,2.13333 0.83333,3.73333 2.5,4.8c1.66667,1.06667 4.06667,1.6 7.2,1.6v0c0.33333,0 0.5,0.2 0.5,0.6c0,0.4 -0.16667,0.6 -0.5,0.6v0c-1.2,0 -2.93333,-0.06667 -5.2,-0.2v0c-2.53333,-0.13333 -4.73333,-0.2 -6.6,-0.2v0c-1.73333,0 -3.8,0.06667 -6.2,0.2v0c-2.13333,0.13333 -3.86667,0.2 -5.2,0.2v0c-0.26667,0 -0.4,-0.2 -0.4,-0.6c0,-0.4 0.13333,-0.6 0.4,-0.6v0c1.86667,0 3.45,-0.36667 4.75,-1.1c1.3,-0.73333 2.55,-2 3.75,-3.8c1.2,-1.8 2.56667,-4.46667 4.1,-8v0l21.3,-49.1c0.06667,-0.2 0.3,-0.31667 0.7,-0.35c0.4,-0.03333 0.63333,0.08333 0.7,0.35v0l24,49.5c2.33333,4.86667 4.28333,8.16667 5.85,9.9c1.56667,1.73333 3.35,2.6 5.35,2.6zM173.2,-11.4l1,-48.8l2.5,0.2l-1,48.6c-0.06667,3.46667 0.56667,6.03333 1.9,7.7c1.33333,1.66667 3.5,2.5 6.5,2.5v0c0.2,0 0.3,0.2 0.3,0.6c0,0.4 -0.1,0.6 -0.3,0.6v0c-1.8,0 -3.2,-0.03333 -4.2,-0.1v0l-5.5,-0.1l-5.5,0.1c-0.93333,0.06667 -2.3,0.1 -4.1,0.1v0c-0.13333,0 -0.2,-0.2 -0.2,-0.6c0,-0.4 0.06667,-0.6 0.2,-0.6v0c5.53333,0 8.33333,-3.4 8.4,-10.2zM243.2,-1.2c0.13333,0 0.2,0.2 0.2,0.6c0,0.4 -0.06667,0.6 -0.2,0.6v0c-2.2,0 -3.93333,-0.03333 -5.2,-0.1v0l-7,-0.1l-6.7,0.1c-1.13333,0.06667 -2.7,0.1 -4.7,0.1v0c-0.13333,0 -0.2,-0.2 -0.2,-0.6c0,-0.4 0.06667,-0.6 0.2,-0.6v0c2.26667,0 3.93333,-0.18333 5,-0.55c1.06667,-0.36667 1.76667,-1.01667 2.1,-1.95c0.33333,-0.93333 0.43333,-2.4 0.3,-4.4v0l-2,-47.1l3.9,-5.6l-25.9,60.1c-0.13333,0.26667 -0.4,0.4 -0.8,0.4v0c-0.4,0 -0.66667,-0.13333 -0.8,-0.4v0l-26.1,-53.5c-1.2,-2.46667 -2.6,-4.26667 -4.2,-5.4c-1.6,-1.13333 -3.46667,-1.7 -5.6,-1.7v0c-0.13333,0 -0.2,-0.2 -0.2,-0.6c0,-0.4 0.06667,-0.6 0.2,-0.6v0l4,0.1c0.8,0.06667 1.83333,0.1 3.1,0.1v0c1.46667,0 2.66667,-0.03333 3.6,-0.1c0.93333,-0.06667 1.66667,-0.1 2.2,-0.1v0c0.86667,0 1.56667,0.3 2.1,0.9c0.53333,0.6 1.36667,2.03333 2.5,4.3v0l22.7,46.1l-3.7,6.4l24.1,-55.2c0.66667,-1.66667 1.66667,-2.5 3,-2.5v0c0.4,0 0.93333,0.03333 1.6,0.1c0.66667,0.06667 1.53333,0.1 2.6,0.1v0l5.1,-0.1c0.8,-0.06667 1.96667,-0.1 3.5,-0.1v0c0.13333,0 0.2,0.2 0.2,0.6c0,0.4 -0.06667,0.6 -0.2,0.6v0c-3.33333,0 -5.7,0.53333 -7.1,1.6c-1.4,1.06667 -2.06667,2.93333 -2,5.6v0l2.1,46c0.13333,2.06667 0.4,3.56667 0.8,4.5c0.4,0.93333 1.15,1.56667 2.25,1.9c1.1,0.33333 2.85,0.5 5.25,0.5zM295.3,-8.1c0,2.06667 0.18333,3.56667 0.55,4.5c0.36667,0.93333 1.1,1.56667 2.2,1.9c1.1,0.33333 2.88333,0.5 5.35,0.5v0c0.13333,0 0.2,0.2 0.2,0.6c0,0.4 -0.06667,0.6 -0.2,0.6v0c-2.13333,0 -3.8,-0.03333 -5,-0.1v0l-7.2,-0.1l-7,0.1c-1.26667,0.06667 -3,0.1 -5.2,0.1v0c-0.13333,0 -0.2,-0.2 -0.2,-0.6c0,-0.4 0.06667,-0.6 0.2,-0.6v0c2.4,0 4.16667,-0.16667 5.3,-0.5c1.13333,-0.33333 1.91667,-0.98333 2.35,-1.95c0.43333,-0.96667 0.65,-2.45 0.65,-4.45v0v-46.3c0,-2 -0.21667,-3.46667 -0.65,-4.4c-0.43333,-0.93333 -1.21667,-1.58333 -2.35,-1.95c-1.13333,-0.36667 -2.9,-0.55 -5.3,-0.55v0c-0.13333,0 -0.2,-0.2 -0.2,-0.6c0,-0.4 0.06667,-0.6 0.2,-0.6v0l5.2,0.1c2.93333,0.13333 5.26667,0.2 7,0.2v0c1.93333,0 4.36667,-0.06667 7.3,-0.2v0l4.9,-0.1c0.13333,0 0.2,0.2 0.2,0.6c0,0.4 -0.06667,0.6 -0.2,0.6v0c-2.4,0 -4.15,0.2 -5.25,0.6c-1.1,0.4 -1.85,1.08333 -2.25,2.05c-0.4,0.96667 -0.6,2.45 -0.6,4.45v0zM403.8,-62.5c0.2,0 0.3,0.2 0.3,0.6c0,0.4 -0.1,0.6 -0.3,0.6v0c-4.8,0 -8.4,3.03333 -10.8,9.1v0l-20.4,52.1c-0.06667,0.26667 -0.43333,0.4 -1.1,0.4v0c-0.66667,0 -1.03333,-0.13333 -1.1,-0.4v0l-25.1,-54.1c-1.2,-2.53333 -2.41667,-4.35 -3.65,-5.45c-1.23333,-1.1 -2.75,-1.65 -4.55,-1.65v0c-0.2,0 -0.3,-0.2 -0.3,-0.6c0,-0.4 0.1,-0.6 0.3,-0.6v0l3.1,0.1c1.73333,0.13333 3.36667,0.2 4.9,0.2v0c3.6,0 7.06667,-0.06667 10.4,-0.2v0c1.06667,-0.06667 2.43333,-0.1 4.1,-0.1v0c0.2,0 0.3,0.2 0.3,0.6c0,0.4 -0.1,0.6 -0.3,0.6v0c-4.13333,0 -6.2,1.26667 -6.2,3.8v0c0,1.06667 0.33333,2.26667 1,3.6v0l20.5,44.6l-3.6,5.8l19.3,-49.2c0.53333,-1.46667 0.8,-2.7 0.8,-3.7v0c0,-3.26667 -2.53333,-4.9 -7.6,-4.9v0c-0.2,0 -0.3,-0.2 -0.3,-0.6c0,-0.4 0.1,-0.6 0.3,-0.6v0l4.5,0.1c2.53333,0.13333 4.73333,0.2 6.6,0.2v0c1.4,0 2.96667,-0.06667 4.7,-0.2v0zM453.2,-8.1c0,2.06667 0.18333,3.56667 0.55,4.5c0.36667,0.93333 1.1,1.56667 2.2,1.9c1.1,0.33333 2.88333,0.5 5.35,0.5v0c0.13333,0 0.2,0.2 0.2,0.6c0,0.4 -0.06667,0.6 -0.2,0.6v0c-2.13333,0 -3.8,-0.03333 -5,-0.1v0l-7.2,-0.1l-7,0.1c-1.26667,0.06667 -3,0.1 -5.2,0.1v0c-0.13333,0 -0.2,-0.2 -0.2,-0.6c0,-0.4 0.06667,-0.6 0.2,-0.6v0c2.4,0 4.16667,-0.16667 5.3,-0.5c1.13333,-0.33333 1.91667,-0.98333 2.35,-1.95c0.43333,-0.96667 0.65,-2.45 0.65,-4.45v0v-46.3c0,-2 -0.21667,-3.46667 -0.65,-4.4c-0.43333,-0.93333 -1.21667,-1.58333 -2.35,-1.95c-1.13333,-0.36667 -2.9,-0.55 -5.3,-0.55v0c-0.13333,0 -0.2,-0.2 -0.2,-0.6c0,-0.4 0.06667,-0.6 0.2,-0.6v0l5.2,0.1c2.93333,0.13333 5.26667,0.2 7,0.2v0c1.93333,0 4.36667,-0.06667 7.3,-0.2v0l4.9,-0.1c0.13333,0 0.2,0.2 0.2,0.6c0,0.4 -0.06667,0.6 -0.2,0.6v0c-2.4,0 -4.15,0.2 -5.25,0.6c-1.1,0.4 -1.85,1.08333 -2.25,2.05c-0.4,0.96667 -0.6,2.45 -0.6,4.45v0zM513.6,-26.1l1.2,-2.2h27.2l0.7,2.2zM565.3,-1.2c0.33333,0 0.5,0.2 0.5,0.6c0,0.4 -0.16667,0.6 -0.5,0.6v0c-1.26667,0 -3.23333,-0.06667 -5.9,-0.2v0c-2.8,-0.13333 -4.8,-0.2 -6,-0.2v0c-1.53333,0 -3.43333,0.06667 -5.7,0.2v0c-2.26667,0.13333 -3.96667,0.2 -5.1,0.2v0c-0.26667,0 -0.4,-0.2 -0.4,-0.6c0,-0.4 0.13333,-0.6 0.4,-0.6v0c2.26667,0 3.9,-0.21667 4.9,-0.65c1,-0.43333 1.5,-1.21667 1.5,-2.35v0c0,-1.13333 -0.5,-2.7 -1.5,-4.7v0l-21.5,-44.7l3.2,-4.8l-19.5,45.2c-0.93333,2.26667 -1.4,4.13333 -1.4,5.6v0c0,2.13333 0.83333,3.73333 2.5,4.8c1.66667,1.06667 4.06667,1.6 7.2,1.6v0c0.33333,0 0.5,0.2 0.5,0.6c0,0.4 -0.16667,0.6 -0.5,0.6v0c-1.2,0 -2.93333,-0.06667 -5.2,-0.2v0c-2.53333,-0.13333 -4.73333,-0.2 -6.6,-0.2v0c-1.73333,0 -3.8,0.06667 -6.2,0.2v0c-2.13333,0.13333 -3.86667,0.2 -5.2,0.2v0c-0.26667,0 -0.4,-0.2 -0.4,-0.6c0,-0.4 0.13333,-0.6 0.4,-0.6v0c1.86667,0 3.45,-0.36667 4.75,-1.1c1.3,-0.73333 2.55,-2 3.75,-3.8c1.2,-1.8 2.56667,-4.46667 4.1,-8v0l21.3,-49.1c0.06667,-0.2 0.3,-0.31667 0.7,-0.35c0.4,-0.03333 0.63333,0.08333 0.7,0.35v0l24,49.5c2.33333,4.86667 4.28333,8.16667 5.85,9.9c1.56667,1.73333 3.35,2.6 5.35,2.6z", "wordB": {"x": -4.9, "y": -63.55555555555555, "width": 570.6999999999999, "height": 87.85555555555555}};
const GREEN = "#1E392C", INK = "#46524B", SOFT = "#7B847D";
const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ------------------------------------------------------------ label artwork */
// Wrap 92% of the way round; the front panel sits at the centre of the canvas.
const R = 1.0, LABEL_R = R + 0.006, LABEL_H = 1.5, LABEL_Y = 0.98, WRAP = Math.PI * 2 * 0.92;
const CW = 4096, CH = Math.round(CW * LABEL_H / (LABEL_R * WRAP));

function wrapText(x, text, maxW) {
  const words = text.split(" "), lines = []; let line = "";
  for (const w of words) { const t = line ? line + " " + w : w; if (x.measureText(t).width > maxW && line) { lines.push(line); line = w; } else line = t; }
  if (line) lines.push(line); return lines;
}
function labelTexture(renderer) {
  const c = document.createElement("canvas"); c.width = CW; c.height = CH;
  const x = c.getContext("2d");
  x.fillStyle = "#FBFAF7"; x.fillRect(0, 0, CW, CH);
  // faint paper grain
  const img = x.getImageData(0, 0, CW, CH), d = img.data;
  for (let i = 0; i < d.length; i += 4) { const n = (Math.random() - 0.5) * 5; d[i] += n; d[i + 1] += n; d[i + 2] += n; }
  x.putImageData(img, 0, 0);
  x.textBaseline = "alphabetic";
  const T = (s, cx, y, size, { w = 400, ls = 0, col = INK, fam = "Jost", align = "center", style = "" } = {}) => {
    x.font = `${style} ${w} ${size}px "${fam}"`; x.letterSpacing = ls + "px"; x.fillStyle = col; x.textAlign = align;
    x.fillText(s, align === "center" ? cx + ls / 2 : cx, y);
  };
  const path = (d, b, h, cx, top, col) => { const s = h / b.height; x.save(); x.translate(cx - (b.x + b.width / 2) * s, top - b.y * s); x.scale(s, s); x.fillStyle = col; x.fill(new Path2D(d)); x.restore(); };

  /* front */
  const F = CW / 2;
  path(LOGO.mono, LOGO.monoB, 215, F, 46, GREEN);
  path(LOGO.word, LOGO.wordB, 98, F, 296, GREEN);
  T("THE FOUNDATION FORMULA", F, 452, 33, { ls: 12 });
  x.fillStyle = INK; x.fillRect(F - 72, 486, 144, 2.4);
  T("L-GLUTAMINE & PHGG FIBRE COMPLEX", F, 548, 25, { ls: 8 });
  T("WITH AMINO ACIDS & ZINC", F, 586, 25, { ls: 8 });
  // icon row
  const ix = [-330, -110, 110, 330], iy = 676;
  x.strokeStyle = "#6F6A5E"; x.lineWidth = 3; x.lineCap = "round"; x.lineJoin = "round";
  x.beginPath(); x.arc(F + ix[0], iy, 26, 0, 7); x.stroke(); x.beginPath(); x.arc(F + ix[0], iy, 9, 0, 7); x.stroke();
  x.save(); x.translate(F + ix[1] - 30, iy - 32); x.scale(2.2, 2.2); x.stroke(new Path2D("M2 26 C6 12 16 4 28 1 C26 14 16 22 2 26Z M4 24 L22 7")); x.restore();
  x.beginPath(); x.moveTo(F + ix[2], iy - 30); x.bezierCurveTo(F + ix[2] - 20, iy - 4, F + ix[2] - 22, iy + 4, F + ix[2] - 22, iy + 10);
  x.arc(F + ix[2], iy + 10, 22, Math.PI, 0, true); x.bezierCurveTo(F + ix[2] + 22, iy + 4, F + ix[2] + 20, iy - 4, F + ix[2], iy - 30); x.stroke();
  x.beginPath(); for (let k = 0; k < 6; k++) { const a = Math.PI / 3 * k - Math.PI / 2; const px = F + ix[3] + 28 * Math.cos(a), py = iy + 28 * Math.sin(a); k ? x.lineTo(px, py) : x.moveTo(px, py); } x.closePath(); x.stroke();
  x.strokeStyle = "#CFCABF"; x.lineWidth = 2; [-220, 0, 220].forEach((dx) => { x.beginPath(); x.moveTo(F + dx, iy - 40); x.lineTo(F + dx, iy + 96); x.stroke(); });
  [["MADE IN", "BRITAIN"], ["HIGH IN", "FIBRE"], ["NO ADDED", "SUGAR"], ["ZINC", "160% NRV"]].forEach((l, i) => { T(l[0], F + ix[i], iy + 70, 19, { ls: 5 }); T(l[1], F + ix[i], iy + 96, 19, { ls: 5 }); });
  x.fillStyle = GREEN; x.fillRect(F - 420, 838, 840, 48);
  T("FOOD SUPPLEMENT   |   UNFLAVOURED POWDER", F, 871, 22, { w: 500, ls: 7, col: "#EEEBE1" });
  T("30 SERVINGS   |   NET WT. 348 g ℮", F, 952, 24, { ls: 6 });

  /* left panel: directions and warnings */
  const L = CW * 0.25 - 330, LW = 700;
  const head = (s, y, cx) => T(s, cx, y, 24, { w: 500, ls: 6, col: GREEN, align: "left" });
  const para = (s, y, cx, size = 23, col = INK) => { x.font = `400 ${size}px "Jost"`; x.letterSpacing = "0.5px"; const ls = wrapText(x, s, LW); ls.forEach((t, i) => T(t, cx, y + i * size * 1.45, size, { ls: 0.5, col, align: "left" })); return y + ls.length * size * 1.45; };
  head("DIRECTIONS", 128, L);
  let y = para("Start with half a scoop daily, gradually increasing to one full scoop (11.6 g) as tolerated. Stir into 200–250 ml of water or a cold drink once a day.", 178, L);
  y = para("Do not exceed the recommended daily intake.", y + 8, L);
  head("WARNINGS", y + 58, L);
  y = para("Food supplements should not be used as a substitute for a varied and balanced diet and a healthy lifestyle. Keep out of reach of young children. If you are pregnant, breastfeeding, taking medication or under medical supervision, consult your doctor or pharmacist before use. Do not use if the seal is broken.", y + 108, L);
  head("STORAGE", y + 58, L);
  y = para("Store in a cool, dry place. Replace the lid after use.", y + 108, L);
  x.strokeStyle = "#CFCABF"; x.lineWidth = 2; x.strokeRect(L, y + 44, LW, 78);
  T("BATCH & BEST BEFORE: SEE BASE OF TUB", L + 24, y + 92, 19, { ls: 4, col: SOFT, align: "left" });

  /* right panel: nutrition and ingredients */
  const Rx = CW * 0.75 - 370, RW = 740;
  head("NUTRITION", 128, Rx);
  T("PER 11.6 g SCOOP", Rx + RW - 150, 128, 19, { ls: 4, col: SOFT, align: "right" }); T("% NRV*", Rx + RW, 128, 19, { ls: 4, col: SOFT, align: "right" });
  x.fillStyle = GREEN; x.fillRect(Rx, 146, RW, 2.4);
  const rows = [["L-Glutamine", "4.99 g", ""], ["Partially hydrolysed guar gum", "4.99 g", ""], ["   of which fibre", "4.2 g", ""], ["Glycine", "999 mg", ""], ["Taurine", "499 mg", ""], ["L-Carnosine", "59 mg", ""], ["Zinc (as zinc acetate)", "16 mg", "160%"]];
  rows.forEach((r, i) => { const ry = 192 + i * 46; T(r[0], Rx, ry, 23, { align: "left" }); T(r[1], Rx + RW - 150, ry, 23, { align: "right" }); T(r[2] || "–", Rx + RW, ry, 23, { align: "right", col: r[2] ? INK : SOFT });
    x.fillStyle = "#E4E0D7"; x.fillRect(Rx, ry + 16, RW, 1.5); });
  T("*NRV = Nutrient Reference Value", Rx, 192 + rows.length * 46 + 10, 18, { col: SOFT, align: "left" });
  head("INGREDIENTS", 590, Rx);
  y = para("L-Glutamine, Partially Hydrolysed Guar Gum, Glycine, Taurine, L-Carnosine, Zinc Acetate.", 638, Rx);
  x.font = 'italic 400 30px "Cormorant Garamond"';
  wrapText(x, "Zinc contributes to normal protein synthesis and has a role in the process of cell division.", RW).forEach((t, i) => T(t, Rx, y + 52 + i * 38, 30, { fam: "Cormorant Garamond", style: "italic", col: GREEN, align: "left" }));
  T("Jamivia Ltd · 271 Preston Road, Harrow HA3 0PS", Rx, CH - 118, 19, { ls: 2, col: SOFT, align: "left" });
  T("hello@jamivia.com · @jamivia.uk · Made in Britain", Rx, CH - 88, 19, { ls: 2, col: SOFT, align: "left" });

  /* near the seam: the two brand lines */
  const brand = (a, b, cx) => { T(a, cx, CH / 2 - 10, 46, { fam: "Cormorant Garamond", w: 500, col: GREEN }); T(b, cx, CH / 2 + 46, 46, { fam: "Cormorant Garamond", style: "italic", col: GREEN }); };
  brand("Foundation", "before intervention.", 250);
  brand("Nothing excessive.", "Everything intentional.", CW - 270);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
  return tex;
}

function stripes(n) { // fine vertical ribs for the lid's grip
  const c = document.createElement("canvas"); c.width = 64; c.height = 4; const x = c.getContext("2d");
  const g = x.createLinearGradient(0, 0, 64, 0); g.addColorStop(0, "#000"); g.addColorStop(.5, "#fff"); g.addColorStop(1, "#000");
  x.fillStyle = g; x.fillRect(0, 0, 64, 4);
  const t = new THREE.CanvasTexture(c); t.wrapS = THREE.RepeatWrapping; t.repeat.set(n, 1); return t;
}
function powderTexture() {
  const s = 512, c = document.createElement("canvas"); c.width = c.height = s; const x = c.getContext("2d");
  x.fillStyle = "#EDE7DA"; x.fillRect(0, 0, s, s);
  for (let i = 0; i < 9000; i++) { const v = 200 + Math.random() * 50; x.fillStyle = `rgba(${v},${v - 6},${v - 18},${Math.random() * .5})`; x.fillRect(Math.random() * s, Math.random() * s, 1 + Math.random() * 2, 1 + Math.random() * 2); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
function shadowTexture() {
  const c = document.createElement("canvas"); c.width = c.height = 256; const x = c.getContext("2d");
  const g = x.createRadialGradient(128, 128, 0, 128, 128, 128);
  g.addColorStop(0, "rgba(0,0,0,.62)"); g.addColorStop(.45, "rgba(0,0,0,.32)"); g.addColorStop(1, "rgba(0,0,0,0)");
  x.fillStyle = g; x.fillRect(0, 0, 256, 256); return new THREE.CanvasTexture(c);
}

/* ------------------------------------------------------------ the jar (shared) */
async function build(pixelCap) {
  await Promise.all(['500 40px "Jost"', '400 40px "Jost"', '400 40px "Cormorant Garamond"', 'italic 400 40px "Cormorant Garamond"', '500 40px "Cormorant Garamond"'].map((f) => document.fonts.load(f)));

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(devicePixelRatio, pixelCap));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = 1.0;

  const scene = new THREE.Scene();
  const pm = new THREE.PMREMGenerator(renderer);
  scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.55;

  const key = new THREE.DirectionalLight(0xffffff, 2.1); key.position.set(-4, 5, 5); scene.add(key);
  const rim = new THREE.DirectionalLight(0xe8c98f, 1.6); rim.position.set(5, 3, -4); scene.add(rim);
  const fill = new THREE.DirectionalLight(0xdfe8e2, 0.35); fill.position.set(5, 1, 3); scene.add(fill);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x1e392c, 0.25));

  const plastic = new THREE.MeshPhysicalMaterial({ color: 0xF7F6F2, roughness: 0.42, clearcoat: 0.12, clearcoatRoughness: 0.55, sheen: 0.25, sheenRoughness: 0.6, sheenColor: new THREE.Color(0xffffff) });

  const jar = new THREE.Group(); scene.add(jar);
  // body: outer wall, rim, inner wall, inner floor (one lathe)
  const prof = [[0, 0], [0.9, 0], [0.97, 0.02], [0.995, 0.06], [R, 0.12], [R, 1.80], [0.985, 1.86], [0.95, 1.9], [0.93, 1.93], [0.93, 2.06], [0.915, 2.075], [0.885, 2.075], [0.875, 2.06], [0.875, 0.1], [0, 0.1]].map(([a, b]) => new THREE.Vector2(a, b));
  const body = new THREE.Mesh(new THREE.LatheGeometry(prof, 160), plastic); body.material.side = THREE.DoubleSide; jar.add(body);
  // thread rings on the neck (seen when the lid is off)
  for (const yy of [1.96, 2.01]) { const t = new THREE.Mesh(new THREE.TorusGeometry(0.932, 0.009, 8, 120), plastic); t.rotation.x = Math.PI / 2; t.position.y = yy; jar.add(t); }
  // label
  const labelMat = new THREE.MeshPhysicalMaterial({ map: labelTexture(renderer), roughness: 0.62, clearcoat: 0.05, side: THREE.FrontSide });
  const label = new THREE.Mesh(new THREE.CylinderGeometry(LABEL_R, LABEL_R, LABEL_H, 256, 1, true, -WRAP / 2, WRAP), labelMat);
  label.position.y = LABEL_Y; jar.add(label);
  // powder
  const powder = new THREE.Mesh(new THREE.CircleGeometry(0.874, 96), new THREE.MeshStandardMaterial({ map: powderTexture(), roughness: 1 }));
  powder.rotation.x = -Math.PI / 2; powder.position.y = 1.78; jar.add(powder);
  // lid: ribbed side + bevelled top
  const lid = new THREE.Group();
  const ribs = stripes(220);
  const lidMat = plastic.clone(); lidMat.bumpMap = ribs; lidMat.bumpScale = 1.2;
  const side = new THREE.Mesh(new THREE.CylinderGeometry(1.04, 1.04, 0.38, 220, 1, true), lidMat); side.position.y = 0.19 + 0.02; lid.add(side);
  const capProf = [[1.04, 0.4], [1.035, 0.43], [1.015, 0.448], [0.98, 0.455], [0, 0.455]].map(([a, b]) => new THREE.Vector2(a, b));
  lid.add(new THREE.Mesh(new THREE.LatheGeometry(capProf, 160), plastic));
  const lip = [[1.04, 0.02], [1.02, 0], [0.97, 0], [0.97, 0.43], [0, 0.43]].map(([a, b]) => new THREE.Vector2(a, b));
  lid.add(new THREE.Mesh(new THREE.LatheGeometry(lip, 160), plastic.clone())); lid.children[2].material.side = THREE.DoubleSide;
  const LID_CLOSED = new THREE.Vector3(0, 1.93, 0);
  lid.position.copy(LID_CLOSED); scene.add(lid);
  // soft contact shadows
  const sh = shadowTexture();
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 3.4), new THREE.MeshBasicMaterial({ map: sh, transparent: true, depthWrite: false }));
  shadow.rotation.x = -Math.PI / 2; shadow.position.y = 0.002; scene.add(shadow);
  const lidShadow = shadow.clone(); lidShadow.material = shadow.material.clone(); lidShadow.material.opacity = 0; lidShadow.scale.setScalar(0.8); scene.add(lidShadow);

  return { renderer, scene, pm, jar, lid, LID_CLOSED, shadow, lidShadow };
}
function dispose(scene, pm, renderer) {
  scene.traverse((m) => { if (m.geometry) m.geometry.dispose(); if (m.material) { for (const k in m.material) if (m.material[k] && m.material[k].isTexture) m.material[k].dispose(); m.material.dispose(); } });
  pm.dispose(); renderer.dispose(); renderer.forceContextLoss(); renderer.domElement.remove();
}

/* ------------------------------------------------------------ the full-screen viewer */
export async function mount(stage, ui) {
  const { renderer, scene, pm, jar, lid, LID_CLOSED, shadow, lidShadow } = await build(2);
  stage.prepend(renderer.domElement);

  const cam = new THREE.PerspectiveCamera(26, 1, 0.1, 100);
  const TAN = Math.tan(THREE.MathUtils.degToRad(13));

  /* state */
  let rotY = REDUCED ? 0 : -0.45, velY = 0, zoom = 1, tilt = 0.16;
  let dragging = false, lastX = 0, lastY = 0, idleSince = performance.now();
  let lidT = 0, lidTarget = 0, turnTo = null;
  const tween = { cam: 0 };

  function size() {
    const w = stage.clientWidth, h = stage.clientHeight;
    renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix();
  }
  const ro = new ResizeObserver(size); ro.observe(stage); size();

  /* input */
  const el = renderer.domElement;
  el.style.touchAction = "none"; el.style.cursor = "grab";
  const pointers = new Map(); let pinch0 = 0, zoom0 = 1;
  el.addEventListener("pointerdown", (e) => { el.setPointerCapture(e.pointerId); pointers.set(e.pointerId, e); dragging = true; lastX = e.clientX; lastY = e.clientY; velY = 0; turnTo = null; el.style.cursor = "grabbing";
    if (pointers.size === 2) { const [a, b] = [...pointers.values()]; pinch0 = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY); zoom0 = zoom; } });
  el.addEventListener("pointermove", (e) => {
    if (!pointers.has(e.pointerId)) return; pointers.set(e.pointerId, e);
    if (pointers.size === 2) { const [a, b] = [...pointers.values()]; zoom = clampZoom(zoom0 * Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY) / pinch0); return; }
    const dx = e.clientX - lastX, dy = e.clientY - lastY; lastX = e.clientX; lastY = e.clientY;
    const k = 4.2 / Math.max(320, stage.clientWidth);
    rotY += dx * k; velY = dx * k; tilt = Math.max(-0.12, Math.min(0.55, tilt + dy * 0.004)); idleSince = performance.now();
  });
  const up = (e) => { pointers.delete(e.pointerId); if (!pointers.size) { dragging = false; el.style.cursor = "grab"; idleSince = performance.now(); } };
  el.addEventListener("pointerup", up); el.addEventListener("pointercancel", up);
  el.addEventListener("wheel", (e) => { e.preventDefault(); zoom = clampZoom(zoom * Math.exp(-e.deltaY * 0.0015)); idleSince = performance.now(); }, { passive: false });
  const clampZoom = (z) => Math.max(0.85, Math.min(2.6, z));

  /* controls */
  const VIEWS = { front: 0, directions: Math.PI / 2 * 0.92 * 1.0, nutrition: -Math.PI / 2 * 0.92 * 1.0 };
  ui.querySelectorAll("[data-view]").forEach((b) => b.addEventListener("click", () => {
    const target = VIEWS[b.dataset.view]; // shortest way round
    let d = target - rotY; d = Math.atan2(Math.sin(d), Math.cos(d)); turnTo = rotY + d; velY = 0;
    zoom = b.dataset.view === "front" ? 1 : 1.35; tilt = 0.1; if (lidTarget) setLid(false); idleSince = performance.now();
    ui.querySelectorAll("[data-view]").forEach((o) => o.setAttribute("aria-pressed", o === b));
  }));
  const lidBtn = ui.querySelector("[data-lid]");
  function setLid(open) { lidTarget = open ? 1 : 0; lidBtn.textContent = open ? "Close the lid" : "Open the lid"; lidBtn.setAttribute("aria-pressed", open); if (open) { turnTo = rotY + Math.atan2(Math.sin(-rotY), Math.cos(-rotY)); } idleSince = performance.now(); }
  lidBtn.addEventListener("click", () => setLid(!lidTarget));
  ui.querySelector("[data-zoom='in']").addEventListener("click", () => { zoom = clampZoom(zoom * 1.25); idleSince = performance.now(); });
  ui.querySelector("[data-zoom='out']").addEventListener("click", () => { zoom = clampZoom(zoom / 1.25); idleSince = performance.now(); });

  /* animation */
  const ease = (t) => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  let raf = 0, last = performance.now(), zoomS = zoom, tiltS = tilt;
  function frame(now) {
    raf = requestAnimationFrame(frame);
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    // turning
    if (turnTo !== null) { rotY += (turnTo - rotY) * Math.min(1, dt * 6); if (Math.abs(turnTo - rotY) < 0.002) { rotY = turnTo; turnTo = null; } }
    else if (!dragging) {
      rotY += velY; velY *= Math.pow(0.04, dt);
      if (!REDUCED && !lidTarget && now - idleSince > 3500) rotY += dt * 0.25; // slow showroom spin when idle
    }
    jar.rotation.y = rotY;
    // lid: unscrew (two turns while lifting), then set it down to the right
    lidT += Math.sign(lidTarget - lidT) * Math.min(Math.abs(lidTarget - lidT), dt / (REDUCED ? 0.01 : 1.6));
    const a = ease(Math.min(1, lidT / 0.45)), b = ease(Math.max(0, (lidT - 0.45) / 0.55));
    lid.position.set(LID_CLOSED.x + b * 2.55, LID_CLOSED.y + a * 0.35 + b * (-LID_CLOSED.y - 0.35), LID_CLOSED.z - b * 0.35);
    lid.rotation.set(0, rotY - a * Math.PI * 2 * 1.5 - b * 0.6, 0);
    lidShadow.position.set(lid.position.x, 0.003, lid.position.z); lidShadow.material.opacity = b;
    shadow.material.opacity = 1;
    // camera: eases between the shelf view and looking down into the open jar
    zoomS += (zoom - zoomS) * Math.min(1, dt * 7); tiltS += (tilt - tiltS) * Math.min(1, dt * 7);
    // fit the jar (and the lid beside it when open) between the title and the controls, on any screen shape
    const o = ease(lidT), halfH = 1.55 + o * 0.35, halfW = 1.3 + o * 1.45;
    const dist = Math.max(halfH / TAN, halfW / (TAN * cam.aspect)) / zoomS;
    const el2 = tiltS + o * 0.34, look = new THREE.Vector3(o * 1.25, 1.0 + o * 0.05 + (zoomS - 1) * 0.12, 0);
    cam.position.set(look.x + Math.sin(0) * dist, look.y + Math.sin(el2) * dist, Math.cos(el2) * dist);
    cam.lookAt(look);
    renderer.render(scene, cam);
  }
  raf = requestAnimationFrame(frame);

  return function unmount() {
    cancelAnimationFrame(raf); ro.disconnect(); dispose(scene, pm, renderer);
  };
}

/* ------------------------------------------------------------ the hero jar */
// Sits exactly where the hero picture is, behind nothing but in front of the giant wordmark.
// Turns gently, leans towards the mouse, can be dragged, and lifts its lid as the hero scrolls away.
export async function mountHero(stage, img, { onClick } = {}) {
  const { renderer, scene, pm, jar, lid, LID_CLOSED } = await build(1.75);
  const el = renderer.domElement; el.className = "jar3d-hero"; el.setAttribute("aria-hidden", "true");
  stage.appendChild(el);
  const cam = new THREE.PerspectiveCamera(22, 1, 0.1, 100);
  const TAN = Math.tan(THREE.MathUtils.degToRad(11));
  const JAR_H = 2.385, MID = JAR_H / 2;
  let W = 1, H = 1, visH = 4, lookY = MID;

  function size() {
    const r = el.getBoundingClientRect(), ir = img.getBoundingClientRect();
    W = Math.max(1, r.width); H = Math.max(1, r.height);
    renderer.setSize(W, H, false); cam.aspect = W / H; cam.updateProjectionMatrix();
    // match the picture: the jar fills ~93% of the image height, centred on it
    const jarPx = Math.max(120, ir.height * 0.93);
    // and no wider than the jar in the picture (about 60% of its width), so phones keep the same size
    const jarPxW = Math.max(80, ir.width * 0.6);
    visH = Math.max(JAR_H * H / jarPx, (2.1 * W / jarPxW) / (W / H));
    const offPx = (ir.top + ir.height * 0.5) - (r.top + H / 2);
    lookY = MID + offPx * visH / H;
  }
  const ro = new ResizeObserver(size); ro.observe(stage); ro.observe(img); size();

  /* input: mouse lean, drag to spin (vertical swipes still scroll the page), tap to open the explorer */
  let mx = 0, my = 0, leanX = 0, leanY = 0, drag = 0, dragV = 0, down = null, moved = 0;
  const onMove = (e) => { mx = (e.clientX / innerWidth) * 2 - 1; my = (e.clientY / innerHeight) * 2 - 1; };
  addEventListener("pointermove", onMove, { passive: true });
  // the canvas overflows the hero stage and ignores the pointer; the stage itself is the hit area
  const hit = stage; hit.style.touchAction = "pan-y"; hit.style.cursor = "grab";
  hit.addEventListener("pointerdown", (e) => { if (e.target.closest("button,a")) return; down = { x: e.clientX, y: e.clientY, id: e.pointerId }; moved = 0; dragV = 0; });
  hit.addEventListener("pointermove", (e) => {
    if (!down || e.pointerId !== down.id) return;
    const dx = e.clientX - down.x; moved += Math.abs(dx) + Math.abs(e.clientY - down.y);
    if (moved > 6) { hit.setPointerCapture(e.pointerId); hit.style.cursor = "grabbing"; }
    const v = dx * 4 / Math.max(320, W); drag += v; dragV = v; down.x = e.clientX; down.y = e.clientY;
  });
  const up = (e) => { if (!down) return; if (moved < 6 && onClick) onClick(); down = null; hit.style.cursor = "grab"; };
  hit.addEventListener("pointerup", up); hit.addEventListener("pointercancel", () => { down = null; hit.style.cursor = "grab"; });

  /* run only while the hero is on screen */
  let visible = true, paused = false, raf = 0, last = performance.now(), t0 = performance.now();
  const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; kick(); }, { rootMargin: "100px" }); io.observe(stage);
  const onVis = () => kick(); document.addEventListener("visibilitychange", onVis);
  function kick() { if (!raf && visible && !paused && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(frame); } }

  const ease = (t) => 1 - Math.pow(1 - t, 3);
  let lidS = 0, first = true;
  function frame(now) {
    raf = 0; if (!visible || paused || document.hidden) return;
    raf = requestAnimationFrame(frame);
    const dt = Math.min(0.05, (now - last) / 1000), t = (now - t0) / 1000; last = now;
    // gentle sway that keeps the front of the label in view
    const sway = REDUCED ? -0.3 : -0.3 + Math.sin(t * 0.32) * 0.5;
    leanX += (mx - leanX) * Math.min(1, dt * 3); leanY += (my - leanY) * Math.min(1, dt * 3);
    if (!down) { drag += dragV; dragV *= Math.pow(0.03, dt); drag *= Math.pow(0.55, dt); }
    jar.rotation.y = sway + leanX * 0.35 + drag;
    // scroll: as the hero leaves, unscrew the lid and lift it
    const r = stage.getBoundingClientRect();
    const p = REDUCED ? 0 : Math.max(0, Math.min(1, -r.top / (H * 0.75)));
    lidS += (p - lidS) * Math.min(1, dt * 8);
    const l = ease(lidS);
    lid.position.set(LID_CLOSED.x, LID_CLOSED.y + l * 0.7, LID_CLOSED.z + l * 0.15);
    lid.rotation.set(l * 0.08, jar.rotation.y - l * Math.PI * 1.25, -l * 0.18);
    // camera: framed to the picture, leaning a touch with the mouse, rising slightly to look in as the lid lifts
    const el2 = 0.1 + leanY * -0.05;
    const dist = (visH / 2) / TAN;
    cam.position.set(Math.sin(leanX * 0.06) * dist, lookY + Math.sin(el2) * dist, Math.cos(el2) * dist);
    cam.lookAt(0, lookY, 0);
    renderer.render(scene, cam);
    if (first) { first = false; stage.classList.add("is-3d"); }
  }
  kick();

  return {
    pause() { paused = true; },
    resume() { paused = false; kick(); },
    destroy() { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); removeEventListener("pointermove", onMove); document.removeEventListener("visibilitychange", onVis); stage.classList.remove("is-3d"); hit.style.cursor = ""; hit.style.touchAction = ""; dispose(scene, pm, renderer); },
  };
}
