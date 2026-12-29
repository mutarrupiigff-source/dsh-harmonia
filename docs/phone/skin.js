/*! npm run showroom | See LICENSE.txt */
var harmonia=(()=>{var yo=Object.defineProperty;var Fd=Object.getOwnPropertyDescriptor;var Od=Object.getOwnPropertyNames;var Bd=Object.prototype.hasOwnProperty;var kd=(i,t)=>{for(var e in t)yo(i,e,{get:t[e],enumerable:!0})},zd=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of Od(t))!Bd.call(i,r)&&r!==e&&yo(i,r,{get:()=>t[r],enumerable:!(n=Fd(t,r))||n.enumerable});return i};var Vd=i=>zd(yo({},"__esModule",{value:!0}),i);var ex={};kd(ex,{connect:()=>Cd,mount:()=>tx});var{day:bo,night:Mo,silk:_a,posters:sc,css:oc,flower:wo,mist:So,stars:To,localEdition:lc,hasFonts:ya}={day:"media/day.webp",night:"media/night.webp",silk:"media/silk.webp",posters:["media/p0.webp","media/p1.webp","media/p2.webp","media/p3.webp","media/p4.webp","media/p5.webp","media/p6.webp","media/p7.webp","media/p8.webp","media/p9.webp","media/p10.webp","media/p11.webp","media/p12.webp"],css:`body[data-harmonia] {
  --ha-font: 'HarmonyOS Sans SC', 'HarmonyOS Sans', 'Microsoft YaHei UI', 'Microsoft YaHei', sans-serif;
  --ha-en: 'HarmonyOS Sans SC', 'Segoe UI', Arial, sans-serif;
  --ha-red: #bc1530;
  --ha-primary: #19191e;
  --ha-on: #fff;
  --ha-tone: #63616a;
  --ha-fade: #f3f3f5;
  --ha-panel: #fff;
  --ha-rule: #33212a1a;
  --ha-paper: #fcfbfb;
  --ha-glass: #ffffffad;
  --ha-side: #f6f5f6;
  --ha-wash: #c10b2c0f;
  --ha-image: url('media/day.webp');
  --ha-night: url('media/night.webp');
  --ha-shadow: 0 14px 52px #341b2612, 0 2px 12px #2f151910;
}
body[data-harmonia][data-ds-dark-theme] {
  --ha-red: #ff8694;
  --ha-primary: #fcfafa;
  --ha-on: #19191c;
  --ha-tone: #bdb9c0;
  --ha-fade: #2c2b32;
  --ha-panel: #222228;
  --ha-rule: #ffffff1a;
  --ha-paper: #15151a;
  --ha-glass: #2d2d35aa;
  --ha-side: #1a1b20;
  --ha-wash: #f1829317;
  --ha-image: var(--ha-night);
  --ha-shadow: 0 14px 50px #0003, 0 1px 8px #0002;
}
body[data-ha-offline] {
  margin: 0;
  background: var(--ha-paper);
  height: 100dvh;
  width: 100%;
  overflow: hidden;
}
.ha,
.ha button,
.ha textarea,
.ha input,
button.ha-pocket {
  font: 400 14px/1.5 var(--ha-font);
  letter-spacing: normal;
  color: var(--ha-primary);
  -webkit-tap-highlight-color: transparent;
}
.ha *,
.ha,
.ha :before,
.ha :after,
.ha-pocket {
  box-sizing: border-box;
}
.ha :is(h1, h2, p),
.ha button,
.ha input,
.ha textarea {
  margin: 0;
}
.ha [hidden],
.ha[hidden] {
  display: none !important;
}
.ha button,
button.ha-pocket {
  cursor: pointer;
  appearance: none;
  background: transparent;
  border: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  white-space: nowrap;
  padding: 0;
  user-select: none;
  transition:
    background 0.2s,
    box-shadow 0.22s,
    color 0.2s,
    transform 0.2s;
  -webkit-app-region: no-drag;
}
.ha button:not(:disabled):active,
.ha-pocket:active {
  transform: scale(0.966);
}
.ha button:disabled {
  opacity: 0.4;
  cursor: default;
}
.ha button:focus-visible,
.ha-space:focus-visible,
.ha textarea:focus-visible,
.ha input:focus-visible,
.ha-pocket:focus-visible {
  outline: 2px solid var(--ha-red);
  outline-offset: 3px;
}
.ha svg {
  flex-shrink: 0;
  display: block;
}
.ha .ha-btn {
  padding: 0 17px;
  height: 42px;
  min-width: 36px;
  border-radius: 24px;
  font-weight: 500;
  background: var(--ha-fade);
}
.ha .ha-btn:not(:disabled):hover {
  background: var(--ha-rule);
}
.ha .ha-btn.ha-primary {
  background: var(--ha-primary);
  color: var(--ha-on);
  padding: 0 23px;
}
.ha .ha-btn.ha-primary:hover {
  background: var(--ha-red);
  box-shadow: 0 6px 22px #b0183529;
}
.ha .ha-btn.ha-round {
  border-radius: 50%;
  width: 38px;
  height: 38px;
  padding: 0;
}
.ha-host {
  width: 100%;
  height: 100%;
  isolation: isolate;
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  overflow: hidden;
}
.ha-hook {
  display: contents;
}
.ha-backdrop {
  pointer-events: none;
  position: absolute;
  inset: 0;
  z-index: -1;
  background: var(--ha-image) 70% center/cover no-repeat;
}
.ha-home {
  position: absolute;
  inset: 0 0 auto;
  container: ha/size;
  z-index: 1;
  pointer-events: none;
  user-select: none;
  overflow: clip;
  isolation: isolate;
}
body[data-harmonia] [data-ha-scene] {
  isolation: isolate;
  position: relative;
  background: var(--ha-paper);
}
body[data-harmonia] [data-ha-scene] [data-conversation-content] {
  position: static;
}
.ha-scene {
  position: absolute;
  inset: 0;
  --ha-top: 0px;
}
.ha-home :is(button, .ha-space) {
  pointer-events: auto;
}
.ha-nav {
  position: absolute;
  top: calc(var(--ha-top) + 3.5cqh);
  right: 3.5%;
  display: flex;
  align-items: center;
  gap: 9px;
  z-index: 4;
}
.ha-modeline {
  font-size: 12px;
  color: var(--ha-tone);
  padding-right: 8px;
}
.ha-home .ha-round,
.ha-action .ha-alternate,
.ha-picker .ha-btn {
  background: var(--ha-glass);
  border: 1px solid #ffffff3b;
  backdrop-filter: blur(20px);
}
.ha-home .ha-round:hover,
.ha-action .ha-alternate:hover,
.ha-picker .ha-btn:hover {
  background: var(--ha-panel) !important;
  box-shadow: 0 4px 16px #20081615;
}
.ha-intro {
  position: absolute;
  left: 11.2%;
  top: 50%;
  transform: translateY(-48%);
  z-index: 2;
}
.ha-brand {
  display: flex;
  gap: 9px;
  align-items: center;
  font-size: clamp(12px, 1.07cqw, 17px);
  line-height: 1.3;
}
.ha-brand b {
  font: 700 clamp(16px, 1.65cqw, 25px) / 1.15 Arial;
  letter-spacing: 0.035em;
  color: var(--ha-primary);
}
.ha-brand i {
  width: 1px;
  height: 1.14em;
  background: currentColor;
  opacity: 0.24;
  margin: 0 0.34em;
}
.ha-brand svg {
  width: 1.95em;
  height: auto;
}
.ha-brand span {
  letter-spacing: 0.125em;
  color: var(--ha-tone);
}
.ha-intro h1 {
  font: bold clamp(45px, min(7.1cqw, 15cqh), 128px) / 1.22 var(--ha-font);
  letter-spacing: 0.036em;
  margin: 0.33em 0 0.2em -0.045em;
  white-space: nowrap;
  color: var(--ha-primary);
}
.ha-quote {
  font-size: clamp(15px, min(1.68cqw, 4cqh), 27px);
  letter-spacing: 0.11em;
  line-height: 1.7;
  color: color-mix(in srgb, var(--ha-primary) 82%, transparent);
  font-weight: 400;
}
.ha-action {
  margin-top: clamp(23px, 6.3cqh, 65px);
  display: flex;
  gap: 14px;
}
.ha-action .ha-btn {
  font-size: clamp(14px, 1.26cqw, 19px);
  height: clamp(44px, 8.65cqh, 61px);
  border-radius: 44px;
  padding-inline: 1.56em;
  gap: 0.6em;
}
.ha-action .ha-btn.ha-primary {
  padding-inline: 1.66em;
  box-shadow: 0 7px 19px #481f2b20;
}
.ha-action svg {
  width: 1.25em;
  height: 1.25em;
}
.ha-picker {
  display: flex;
  align-items: center;
  gap: 15px;
  margin-top: clamp(22px, 5.45cqh, 49px);
  height: 32px;
  padding-left: 3px;
}
.ha-picker button:not(.ha-btn) {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  position: relative;
  border: 1px solid #30223115;
  box-shadow:
    inset 1px 1px 2px #ffffff7d,
    0 1px 3px #0001;
  background: linear-gradient(135deg, #ff888b, #b51526 55%, #970b1a);
}
.ha-picker button[data-ha='c1'] {
  background: linear-gradient(135deg, #fff, #ddd8ce);
}
.ha-picker button[data-ha='c2'] {
  background: linear-gradient(135deg, #79797e, #161619);
}
.ha-picker button:not(.ha-btn):before {
  content: '';
  position: absolute;
  inset: -8px;
  border-radius: 50%;
}
.ha-picker button[aria-pressed='true']:after {
  content: '';
  position: absolute;
  inset: -5px;
  border-radius: 50%;
  border: 1.5px solid currentColor;
}
.ha-picker button:hover {
  transform: translateY(-1px);
}
.ha-picker > span {
  margin-left: 6px;
  font-size: 14px;
  letter-spacing: 0.15em;
  color: var(--ha-primary);
}
.ha-picker[data-fallback] {
  visibility: hidden;
}
.ha-landing {
  position: absolute;
  top: 5%;
  bottom: 6%;
  left: 47%;
  right: 5.5%;
}
.ha-space {
  position: absolute;
  inset: 0;
  outline-offset: -4px;
  touch-action: none;
  cursor: grab;
  pointer-events: auto;
  -webkit-app-region: no-drag;
  z-index: 1;
}
.ha-space:active {
  cursor: grabbing;
}
.ha-space canvas,
.ha-space img {
  display: block;
  width: 100%;
  height: 100%;
  position: absolute;
  inset: 0;
  pointer-events: none;
  object-fit: contain;
}
.ha-landing .ha-space {
  filter: drop-shadow(11px 23px 17px #45192a33);
}
.ha-space canvas,
.ha-space[data-live] img {
  display: none;
}
.ha-space[data-live] canvas {
  display: block;
}
.ha-space[data-fallback] {
  cursor: default;
}
.ha-chip .ha-landing {
  inset: 12% 8% 14% 51%;
}
.ha-hint {
  position: absolute;
  right: 3.5%;
  bottom: 9.6%;
  display: flex;
  flex-direction: column;
  gap: 10px;
  z-index: 3;
}
.ha-object {
  position: absolute;
  bottom: 1.7%;
  left: 70.7%;
  transform: translateX(-50%);
  white-space: nowrap;
  display: flex;
  gap: 13px;
  align-items: center;
  font-size: 12px;
  line-height: 18px;
  color: var(--ha-primary);
  background: var(--ha-glass);
  border-radius: 21px;
  padding: 7px 15px;
  backdrop-filter: blur(22px);
  z-index: 2;
}
.ha-object b {
  font: 600 13px var(--ha-en);
  letter-spacing: 0.025em;
}
.ha-object span {
  border-left: 1px solid var(--ha-rule);
  padding-left: 13px;
}
.ha-quiet {
  display: none;
}
.ha-rest .ha-scene > :not(.ha-nav, .ha-quiet) {
  display: none;
}
.ha-rest .ha-quiet {
  display: flex;
  position: absolute;
  inset: 0;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 22px;
}
.ha-rest .ha-btn[data-ha='quiet'] {
  background: var(--ha-glass);
  backdrop-filter: blur(16px);
}
.ha-remaining {
  font:
    300 min(12cqw, 24cqh) / 1.14 'Segoe UI Light',
    var(--ha-en);
  font-variant-numeric: tabular-nums;
}
.ha-mantra {
  font-size: clamp(17px, 2.7cqw, 32px);
  letter-spacing: 0.15em;
}
.ha-dock {
  display: flex;
  gap: 4px;
  justify-content: center;
  align-items: center;
  margin: 0 auto;
  position: relative;
  z-index: 1;
  width: fit-content;
  max-width: 100%;
  pointer-events: auto;
}
.ha-dock .ha-btn {
  border-radius: 22px;
  font-size: 13px;
  gap: 7px;
  height: 36px;
  padding: 0 14px;
  background: none;
}
.ha-dock .ha-btn:hover {
  background: var(--ha-panel) !important;
  box-shadow: 0 2px 10px #52414210;
  color: var(--ha-red);
}
.ha-dock svg {
  width: 17px;
}
.ha-paper {
  display: block;
  width: min(790px, 80%);
  margin: 0 auto clamp(10px, 3.8vh, 52px);
  padding-top: clamp(8px, 2vh, 25px);
  position: relative;
}
.ha-paper .ha-dock {
  background: var(--ha-glass);
  border-radius: 32px;
  backdrop-filter: blur(24px);
  padding: 4px;
}
.ha-write {
  margin-top: 14px;
  background: var(--ha-glass);
  box-shadow: var(--ha-shadow);
  backdrop-filter: blur(35px);
  border: 1px solid #ffffff36;
  border-radius: 32px;
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px 18px 16px 26px;
}
.ha-write textarea {
  padding: 0;
  resize: none;
  border: 0;
  background: none;
  line-height: 1.65;
  flex: 1;
  min-width: 0;
  font-size: 15px;
}
.ha-write textarea::placeholder,
.ha-sheet textarea::placeholder {
  color: var(--ha-tone);
}
.ha-write textarea:focus-visible {
  outline: 0;
}
.ha-write:focus-within {
  box-shadow:
    var(--ha-shadow),
    0 0 0 1px var(--ha-red);
}
.ha-legal {
  text-align: center;
  color: var(--ha-primary);
  opacity: 0.86;
  font: 11px var(--ha-en);
  margin: 13px 0 0;
  text-shadow: 0 1px 5px var(--ha-panel);
}
body[data-ha-tiny] .ha-home,
[data-ha-tiny] .ha-home {
  display: none;
}
@container ha (max-width:920px) {
  .ha-intro {
    left: 7%;
  }
  .ha-landing {
    inset: 10% 5% 8% 46%;
  }
  .ha-action .ha-btn {
    padding: 0 16px;
    height: 43px;
  }
  .ha-action {
    gap: 9px;
  }
  .ha-nav,
  .ha-hint {
    right: 2.4%;
    gap: 6px;
  }
  .ha-home .ha-round {
    width: 34px;
    height: 34px;
    min-width: 32px;
  }
  .ha-hint {
    bottom: 6%;
  }
  .ha-hint svg {
    width: 16px;
  }
}
@container ha (max-height:440px) {
  .ha-intro h1 {
    font-size: min(6cqw, 13cqh);
  }
  .ha-action {
    margin-top: 4cqh;
  }
  .ha-picker {
    margin-top: 3.1cqh;
  }
  .ha-action .ha-btn {
    height: 38px;
    font-size: 13px;
  }
  .ha-object {
    display: none;
  }
  .ha-hint {
    bottom: 10%;
    gap: 6px;
  }
  .ha-brand {
    font-size: 12px;
  }
  .ha-brand b {
    font-size: 15px;
  }
  .ha-quote {
    font-size: 14px;
  }
  .ha-picker button:not(.ha-btn) {
    width: 15px;
    height: 15px;
  }
}
@container ha (max-width:630px) and (min-height:425px) {
  .ha-nav {
    top: 2.6%;
    right: 4%;
  }
  .ha-modeline {
    display: none;
  }
  .ha-brand {
    position: absolute;
    top: -57cqh;
    left: 0;
  }
  .ha-brand i,
  .ha-brand span {
    display: none;
  }
  .ha-intro {
    inset: 61% auto auto 6%;
    transform: none;
  }
  .ha-intro h1 {
    font-size: min(9.7cqw, 7cqh);
    margin: 0 0 0.14em;
  }
  .ha-quote {
    font-size: clamp(11px, 3.2cqw, 14px);
  }
  .ha-action {
    margin-top: 2.6cqh;
  }
  .ha-landing,
  .ha-chip .ha-landing {
    inset: 6% 11% 40% 9%;
  }
  .ha-hint {
    right: 4%;
    bottom: 45%;
  }
  .ha-object {
    display: none;
  }
  .ha-picker {
    gap: 11px;
    position: absolute;
    top: 0;
    left: 60cqw;
    margin: 0;
  }
  .ha-chip .ha-picker {
    top: calc(100% - 42px);
    left: 60cqw;
  }
  .ha-chip .ha-picker button {
    font-size: 11px;
    padding: 0 8px;
    gap: 3px;
  }
  .ha-picker > span {
    display: none;
  }
  .ha-picker button:not(.ha-btn) {
    width: 16px;
    height: 16px;
  }
}
@container ha (max-width:630px) and (max-height:424px) {
  .ha-brand span,
  .ha-brand i,
  .ha-object,
  .ha-hint,
  .ha-quote,
  .ha-modeline,
  .ha-picker > span {
    display: none;
  }
  .ha-intro h1 {
    font-size: 7.4cqw;
  }
  .ha-intro {
    left: 5%;
  }
  .ha-landing,
  .ha-chip .ha-landing {
    inset: 14% 1% 3% 45%;
  }
  .ha-action .ha-btn {
    font-size: 12px;
    height: 34px;
    min-width: 32px;
    padding: 0 10px;
    gap: 3px;
  }
  .ha-action .ha-btn.ha-primary {
    padding-inline: 11px;
  }
  .ha-action .ha-alternate span,
  .ha-chip .ha-picker svg {
    display: none;
  }
  .ha-action {
    gap: 4px;
  }
}
@media (max-width: 720px), (max-height: 650px) {
  .ha-paper {
    width: 94%;
    margin-bottom: 12px;
    padding-top: 6px;
  }
  .ha-legal {
    font-size: 10px;
    margin-top: 6px;
  }
  .ha-write {
    border-radius: 22px;
    padding: 11px 10px 11px 14px;
    gap: 6px;
    margin-top: 9px;
  }
  .ha-write textarea {
    font-size: 14px;
  }
  .ha-write .ha-btn {
    padding: 0 10px !important;
  }
  .ha-write .ha-btn span {
    display: none;
  }
  .ha-paper .ha-btn {
    padding-inline: 9px;
    gap: 4px;
    font-size: 12px;
  }
}
@media (max-width: 375px) {
  .ha-paper .ha-dock svg {
    display: none;
  }
}
/* Sheet and inspection table */
dialog.ha-sheet {
  border: none;
  position: fixed;
  inset: 0;
  width: min(520px, 94vw);
  max-width: 100vw;
  max-height: 94dvh;
  overflow: auto;
  overscroll-behavior: contain;
  margin: auto;
  background: var(--ha-panel);
  box-shadow: 0 22px 140px #08071745;
  color: var(--ha-primary);
  padding: 25px 28px 28px;
  border-radius: 32px;
  scrollbar-width: thin;
}
.ha-sheet::backdrop {
  background: #100e1b55;
  backdrop-filter: blur(17px);
}
.ha-sheet[open] {
  animation: ha-open 0.28s cubic-bezier(0.18, 0.71, 0.3, 1);
}
@keyframes ha-open {
  0% {
    opacity: 0;
    transform: translateY(6px) scale(0.985);
  }
  100% {
    opacity: 1;
    transform: none;
  }
}
.ha-title,
.ha-line,
.ha-editline,
.ha-cats,
.ha-rows,
.ha-period,
.ha-subnav,
.ha-modalbar,
.ha-tools,
.ha-progress {
  display: flex;
  align-items: center;
  gap: 10px;
}
.ha-title {
  justify-content: space-between;
  margin-bottom: 10px;
}
.ha-title h2 {
  font-size: 24px;
  letter-spacing: 0.04em;
}
.ha-sheet p {
  font-size: 14px;
  color: var(--ha-tone);
  line-height: 1.75;
  margin: 14px 0;
}
.ha-sheet textarea {
  display: block;
  border: none;
  resize: vertical;
  padding: 14px 16px;
  background: var(--ha-fade);
  width: 100%;
  font-size: 15px;
  line-height: 1.72;
  min-height: 78px;
  border-radius: 18px;
}
.ha-sheet .ha-line {
  margin-top: 20px;
  justify-content: flex-end;
}
.ha-editline {
  margin: 5px 0 2px;
}
.ha-editline .ha-btn,
.ha-subnav .ha-btn {
  height: 32px;
  background: none;
  padding: 0 10px;
  font-size: 13px;
}
.ha-editline button:first-child {
  color: var(--ha-red);
}
.ha-editline > span {
  margin-left: auto;
  color: var(--ha-tone);
  font-size: 12px;
}
.ha-subnav {
  border-bottom: 1px solid var(--ha-rule);
  padding: 2px 0 11px;
  gap: 3px;
}
.ha-subnav button[aria-pressed='true'],
.ha-cats button[aria-pressed='true'],
.ha-period button[aria-pressed='true'],
.ha-tools button[aria-pressed='true'],
.ha-index button[aria-pressed='true'],
.ha-rows button[aria-pressed='true'] {
  background: var(--ha-wash);
  color: var(--ha-red);
}
.ha-code {
  display: grid;
  place-items: center;
  margin: 0 auto;
  width: min(100%, 262px);
  aspect-ratio: 1;
}
.ha-code canvas {
  width: 100%;
  border-radius: 14px;
  image-rendering: pixelated;
}
.ha-placeholder {
  text-align: center;
  color: var(--ha-tone);
  text-wrap: balance;
}
.ha-placeholder svg {
  margin: auto;
}
.ha-safe,
.ha-direction {
  font-size: 12px;
  text-align: center;
  color: var(--ha-tone);
  margin-top: 13px;
}
.ha-cats,
.ha-period {
  gap: 6px;
  justify-content: center;
  margin: 22px 0 14px;
  flex-wrap: wrap;
}
.ha-cats .ha-btn,
.ha-period .ha-btn {
  height: 34px;
  font-size: 13px;
  padding-inline: 15px;
}
.ha-rows {
  margin: 8px 0 16px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 6px;
}
.ha-rows .ha-btn {
  height: 39px;
  background: none;
  border-radius: 12px;
  border: 1px solid var(--ha-rule);
  font-size: 13px;
}
.ha-preview {
  margin-top: 18px;
  height: min(310px, 38vh);
  background: var(--ha-fade);
  border-radius: 20px;
  overflow: hidden;
}
.ha-preview img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}
.ha-dial {
  width: min(220px, 58vw);
  aspect-ratio: 1;
  margin: 24px auto;
  display: grid;
  place-items: center;
  position: relative;
  border-radius: 100%;
  background: conic-gradient(var(--ha-red) var(--arc), var(--ha-fade) 0);
}
.ha-dial:before,
.ha-orb:before {
  content: '';
  position: absolute;
  inset: 6px;
  border-radius: 50%;
  background: var(--ha-panel);
}
.ha-dial:after {
  content: '';
  position: absolute;
  inset: 12px;
  background: repeating-conic-gradient(var(--ha-tone) 0 0.75deg, transparent 0.8deg 6deg);
  border-radius: 50%;
  mask: radial-gradient(closest-side, transparent 95%, black 96%);
  opacity: 0.45;
}
.ha-clock {
  position: relative;
  font:
    300 49px 'Segoe UI Light',
    var(--ha-en);
  font-variant-numeric: tabular-nums;
}
.ha-about {
  background: var(--ha-image) center/cover;
  padding: 22px 18px 70px;
  border-radius: 20px;
}
.ha-about b {
  font-size: 28px;
}
.ha-about p {
  margin: 3px 0;
  font-size: 12px;
  color: inherit;
}
.ha-toast {
  position: fixed;
  margin: auto auto 32px;
  inset: auto 0 0;
  width: fit-content;
  max-width: 90vw;
  overflow-wrap: anywhere;
  text-align: center;
  z-index: 99999;
  border-radius: 24px;
  padding: 12px 20px;
  font-size: 14px;
  background: var(--ha-primary);
  color: var(--ha-on);
  box-shadow: var(--ha-shadow);
  pointer-events: none;
}
dialog.ha-sheet[open][data-screen='detail'] {
  display: flex;
  flex-direction: column;
  position: fixed;
  inset: 0;
  width: 100vw;
  height: 100dvh;
  max-height: 100dvh;
  border-radius: 0;
  margin: 0;
  padding: 0;
  background: radial-gradient(ellipse at 48% 44%, var(--ha-panel), transparent 74%), var(--ha-fade);
  overflow: hidden;
  --left: clamp(22px, 4vw, 110px);
}
.ha-modalbar {
  flex-shrink: 0;
  padding: clamp(12px, 3vh, 36px) var(--left) 0;
  gap: 14px;
}
.ha-modalbar .ha-btn {
  background: var(--ha-panel);
}
.ha-modalbar b {
  font-size: 22px;
  letter-spacing: 0.08em;
  margin-left: 14px;
}
.ha-modalbar > span {
  font-size: 13px;
  color: var(--ha-tone);
}
.ha-modalbar button:last-child {
  margin-left: auto;
}
.ha-machine {
  display: grid;
  grid-template-columns: auto clamp(226px, 19vw, 330px);
  padding: 0 var(--left) 0 1.5vw;
  flex: 1;
  min-height: 0;
  min-width: 0;
}
.ha-show {
  position: relative;
  min-width: 0;
}
.ha-show .ha-space {
  inset: 2.6% 0 89px;
  filter: drop-shadow(3px 12px 8px #120c171c);
}
.ha-tools {
  position: absolute;
  z-index: 2;
  bottom: 40px;
  left: 50%;
  transform: translateX(-50%);
  gap: 9px;
}
.ha-tools .ha-btn {
  background: var(--ha-panel);
  box-shadow: 0 2px 10px #0000000a;
}
.ha-direction {
  position: absolute;
  bottom: 11px;
  width: 100%;
}
.ha-notes {
  align-self: center;
  max-height: 100%;
  overflow: auto;
  padding: 1.8vh 0 10px 8px;
  scrollbar-width: thin;
  display: flex;
  flex-direction: column;
  container: inspector/inline-size;
}
.ha-notes h2 {
  font-size: clamp(23px, 2vw, 40px);
  letter-spacing: 0.055em;
  line-height: 1.32;
}
.ha-notes p {
  color: var(--ha-tone);
  line-height: 1.8;
  font-size: 14px;
  text-wrap: pretty;
  min-height: 4em;
  flex-shrink: 0;
}
.ha-notes > button {
  flex-shrink: 0;
  align-self: flex-start;
  margin-bottom: 13px;
}
.ha-index {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 6px;
  overflow: auto;
  scrollbar-width: thin;
  border-top: 1px solid var(--ha-rule);
  padding-block: 17px 4px;
}
.ha-index .ha-btn {
  font-weight: 400;
  border: 1px solid var(--ha-rule);
  border-radius: 13px;
  height: clamp(37px, 5.6vh, 59px);
  background: transparent;
  padding: 0 6px;
  font-size: clamp(12px, 5.4cqw, 15px);
}
.ha-index .ha-btn[aria-pressed='true'] {
  border-color: var(--ha-red);
  color: var(--ha-red);
  background: var(--ha-wash);
}
.ha-progress {
  width: min(730px, 86%);
  align-self: center;
  padding: 10px 15px 10px 10px;
  background: var(--ha-panel);
  border-radius: 38px;
  margin: 2.4vh auto 3.7vh;
  box-shadow: var(--ha-shadow);
  gap: 14px;
}
.ha-progress button[data-ha='play'] {
  background: var(--ha-primary);
  color: var(--ha-on);
  min-width: 88px;
}
.ha-progress button[data-ha='play']:hover {
  background: var(--ha-red);
}
.ha-progress input {
  flex: 1;
  min-width: 20px;
  width: 100%;
  cursor: pointer;
  height: 28px;
  background: transparent;
  appearance: none;
  touch-action: none;
}
.ha-progress input::-webkit-slider-runnable-track {
  height: 5px;
  background: linear-gradient(to right, var(--ha-red) var(--percent), var(--ha-fade) var(--percent));
  border-radius: 8px;
}
.ha-progress input::-webkit-slider-thumb {
  appearance: none;
  margin-top: -7px;
  width: 19px;
  height: 19px;
  border-radius: 50%;
  background: var(--ha-panel);
  border: 4px solid var(--ha-red);
  box-shadow: 0 1px 5px #0002;
}
.ha-count {
  width: 42px;
  text-align: center;
  font-size: 13px;
  font-variant-numeric: tabular-nums;
}
@media (max-width: 820px), (max-height: 520px) {
  .ha-modalbar {
    padding: 14px 16px 0;
    gap: 6px;
  }
  .ha-modalbar b {
    font-size: 17px;
    margin-left: 7px;
  }
  .ha-modalbar > span {
    font-size: 11px;
  }
  .ha-modalbar .ha-btn {
    padding-inline: 10px;
    height: 36px;
    font-size: 13px;
  }
  .ha-machine {
    display: flex;
    flex-direction: column;
    padding: 0 14px;
  }
  .ha-show {
    flex: 1;
    min-height: 0;
  }
  .ha-show .ha-space {
    inset: 0 0 45px;
  }
  .ha-direction {
    display: none;
  }
  .ha-tools {
    bottom: 4px;
  }
  .ha-index {
    display: flex;
    overflow: auto;
    width: 100%;
    padding: 8px 0;
    border: 0;
    flex-shrink: 0;
  }
  .ha-index .ha-btn {
    font-size: 13px;
    padding-inline: 10px;
    flex-shrink: 0;
  }
  .ha-notes {
    max-height: 36%;
    width: 100%;
    position: relative;
    padding: 7px 0 0;
    margin: 4px 0;
  }
  .ha-notes h2 {
    font-size: 20px;
  }
  .ha-notes p {
    min-height: 0;
    font-size: 12px;
    margin: 7px 0 0;
    line-height: 1.5;
  }
  .ha-notes > button {
    position: absolute;
    top: 2px;
    right: 4px;
    font-size: 11px;
    height: 29px;
    padding: 0 9px !important;
  }
  .ha-progress {
    width: 94%;
    gap: 6px;
    margin: 4px auto 15px;
    padding: 6px 8px;
  }
  .ha-progress button[data-ha='play'] {
    min-width: 60px;
    padding-inline: 12px;
    font-size: 12px;
  }
  .ha-progress .ha-round {
    width: 30px !important;
    min-width: 28px;
    height: 32px !important;
  }
  .ha-sheet .ha-count {
    font-size: 11px;
    width: 34px;
  }
}
@media (max-width: 520px) {
  dialog.ha-sheet {
    padding: 19px 17px;
    border-radius: 22px;
  }
  .ha-cats .ha-btn,
  .ha-period .ha-btn {
    padding-inline: 10px;
  }
  .ha-title h2 {
    font-size: 21px;
  }
  .ha-rows .ha-btn {
    padding-inline: 8px;
  }
  .ha-sheet textarea {
    font-size: 14px;
  }
}
@media (max-height: 520px) {
  .ha-notes p {
    display: none;
  }
  .ha-notes {
    max-height: 96px;
  }
  .ha-tools {
    bottom: 2px;
  }
  .ha-tools .ha-round {
    height: 29px !important;
    width: 29px !important;
  }
  .ha-modalbar {
    padding-top: 5px;
  }
  .ha-progress {
    margin: 0 auto 4px;
  }
  .ha-index .ha-btn {
    height: 29px;
  }
  .ha-show .ha-space {
    bottom: 30px;
  }
}

/* DSH. Keep original controls, focus order, tab content, native file drops and actions. */
body[data-harmonia] [data-slot='sidebar'] > div {
  background: var(--ha-side);
  box-shadow: inset -1px 0 var(--ha-rule);
  container: ha-side/inline-size;
}
body[data-harmonia] [data-slot='sidebar'] [class*='_brandMark'] {
  color: var(--ha-red);
}
body[data-harmonia] [data-slot='sidebar.session.action'] > button {
  border-radius: 18px;
  background: var(--ha-primary);
  border: 0;
  color: var(--ha-on);
  box-shadow: none;
}
body[data-harmonia] [data-slot='sidebar.session.action'] > button :is(span, kbd) {
  color: inherit;
}
body[data-harmonia] [data-slot='sidebar.session.action'] > button:hover {
  background: var(--ha-red);
}
body[data-harmonia] [data-slot='sidebar'] [role='treeitem'][aria-selected='true'] {
  background: var(--ha-wash);
  border-radius: 13px;
  color: var(--ha-red);
}
body[data-harmonia] [data-slot='sidebar'] [role='treeitem'][aria-selected='true'] [class*='_title'] {
  color: var(--ha-red);
  font-weight: 600;
}
body[data-harmonia] [data-slot='sidebar'] [class*='_scrollFade'] {
  background: linear-gradient(transparent, var(--ha-side));
  pointer-events: none;
}
body[data-harmonia] [data-slot='sidebar'] [class*='_footArea'] {
  background: transparent;
}
.ha-badge {
  padding: 9px 7px 10px;
  flex-shrink: 0;
}
.ha-badge > button {
  width: 100%;
  height: 88px;
  border-radius: 21px;
  display: flex;
  justify-content: flex-start;
  padding: 11px 14px;
  position: relative;
  overflow: hidden;
  background:
    linear-gradient(100deg, #11151f 5%, #121522c7 36%, #09051838 100%),
    var(--ha-night) center 68% / cover;
  color: white;
  text-align: left;
  gap: 10px;
}
.ha-badge > button:hover {
  filter: brightness(1.1);
}
.ha-badge strong,
.ha-badge small {
  display: block;
}
.ha-badge strong {
  font-weight: 500;
  font-size: 14px;
}
.ha-badge small {
  font-size: 11px;
  color: #fffc;
  margin-top: 1px;
}
.ha-badge em {
  font: 500 18px var(--ha-en);
  font-variant-numeric: tabular-nums;
  margin-left: auto;
  align-self: flex-start;
  text-shadow: 0 1px 5px #221218aa;
}
.ha-orb {
  background: conic-gradient(#ff697a var(--arc, 0%), #ffffff40 0);
  padding: 6px;
  display: grid;
  place-items: center;
  position: relative;
  border-radius: 50%;
  flex-shrink: 0;
}
.ha-orb:before {
  inset: 2px;
  background: #161927;
}
.ha-orb svg {
  position: relative;
}
@container ha-side (max-width:244px) {
  .ha-badge button {
    padding: 9px;
    gap: 7px;
  }
  .ha-badge em {
    font-size: 14px;
  }
  .ha-orb {
    display: none;
  }
}
@container ha-side (max-width:155px) {
  .ha-badge {
    display: none;
  }
}
@media (max-height: 540px) {
  .ha-badge {
    display: none;
  }
}
body[data-harmonia] [data-ha-scene] [data-home-whale],
body[data-harmonia] [data-ha-scene] [class$='_headline']:has([data-slot='conversation.hero.brand.mark']) {
  display: none !important;
}
body[data-harmonia] [data-ha-scene] [data-slot='conversation.header'] > header {
  background: transparent !important;
  position: relative;
  z-index: 3;
}
body[data-harmonia] [data-ha-scene] [data-conversation-scroll] {
  justify-content: flex-start;
  padding: 0;
}
body[data-harmonia] [data-ha-scene] [data-composer-seat] {
  margin-block-start: auto;
  margin-block-end: clamp(0px, 1.5vh, 24px);
}
body[data-harmonia] [data-ha-scene] [class*='_composerHero'] {
  padding-bottom: clamp(10px, 2.5vh, 46px);
}
body[data-harmonia] [data-ha-scene] [class*='_heroWorkspaceRow'] {
  margin-top: 0;
}
body[data-harmonia] [data-ha-scene] [class*='_heroWorkspaceRow'] button {
  background: var(--ha-glass);
  backdrop-filter: blur(20px);
  color: var(--ha-primary);
  border-radius: 20px;
}
body[data-harmonia] [data-ha-scene] [class*='_heroWorkspaceRow'] button :is(span, svg) {
  color: inherit;
}
body[data-harmonia] [data-composer-card='true'] {
  border-radius: 25px;
  box-shadow:
    var(--ha-shadow),
    inset 0 0 0 1px var(--ha-rule);
  background: var(--ha-panel);
}
body[data-harmonia] [data-ha-scene] [data-composer-card='true'] {
  background: color-mix(in srgb, var(--ha-panel) 88%, transparent);
  backdrop-filter: blur(34px);
}
body[data-harmonia] [data-composer-card='true']:focus-within {
  box-shadow:
    var(--ha-shadow),
    inset 0 0 0 1.28px color-mix(in srgb, var(--ha-red) 65%, transparent);
}
body[data-harmonia] [data-composer-card] button[class*='_primary'] {
  border-radius: 50%;
  background: var(--ha-red);
  color: var(--ha-on);
}
body[data-harmonia] [data-composer-card] button[class*='_primary']:disabled {
  opacity: 0.56;
}
body[data-harmonia] [data-composer-card] .ha-dock {
  padding: 6px 0 0;
  margin-inline-start: 6px;
  align-self: flex-start;
}
body[data-harmonia] [data-composer-card] .ha-dock .ha-btn {
  padding-inline: 11px;
  font-size: 13px;
}
body[data-harmonia] .ha-pocket {
  width: 30px;
  height: 30px;
  border-radius: 15px;
  color: var(--ha-red);
}
body[data-harmonia] .ha-pocket:hover {
  background: var(--ha-wash);
}
body[data-harmonia] [data-ha-scene] .ha-pocket {
  display: none;
}
body[data-harmonia] [data-phase='active'] [data-conversation-tabs] [role='tab'][aria-selected='true'] {
  color: var(--ha-red);
}
body[data-harmonia] [data-phase='active'] [data-message-bubble] {
  border-radius: 21px 21px 5px 21px;
  background: var(--ha-wash);
  color: var(--ha-primary);
}
body[data-harmonia] [data-phase='active'] .md-code-block {
  border-radius: 15px;
  box-shadow: 0 0 0 1px var(--ha-rule);
}
body[data-harmonia] [data-phase='active'] [data-code-block-banner] {
  border-radius: 15px 15px 0 0;
}
body[data-harmonia] [data-phase='active'] [data-chat-flow-kind] th {
  background: var(--ha-fade);
}
body[data-harmonia] [data-ha-scene] .ha-home {
  top: 42px;
}
body[data-harmonia] [data-ha-scene] .ha-nav {
  top: 2.5cqh;
}
@media (max-width: 720px) {
  body[data-harmonia] [data-composer-card] .ha-dock .ha-btn {
    padding-inline: 6px;
    font-size: 12px;
    gap: 4px;
  }
  body[data-harmonia] [data-composer-card] .ha-dock {
    margin-inline: 0;
    gap: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .ha *,
  .ha {
    transition: none !important;
    animation: none !important;
  }
}

.ha-modalbar button[data-ha='tour'] {
  margin-left: auto;
  background: var(--ha-primary);
  color: var(--ha-on);
}
.ha-modalbar button[data-ha='tour']:hover {
  background: var(--ha-red);
}
.ha-modalbar button[data-ha='tour']:not([hidden]) + button {
  margin-left: 2px;
}
.ha :is(.ha-orb, .ha-round, .ha-picker button) {
  corner-shape: round;
}
@media (max-width: 550px) {
  .ha-modalbar > span {
    display: none;
  }
  .ha-modalbar b {
    font-size: 16px;
  }
  .ha-modalbar button svg {
    width: 16px;
  }
  .ha-modalbar .ha-btn {
    gap: 5px;
  }
}
@media (max-height: 470px) {
  .ha-legal {
    display: none;
  }
  .ha-paper {
    margin-bottom: 5px;
  }
  .ha-write {
    margin-top: 5px;
    padding-block: 5px;
  }
  .ha-write textarea {
    height: 33px;
  }
  .ha-paper .ha-dock {
    padding: 1px;
  }
}
@container ha (max-height:268px) {
  .ha-brand,
  .ha-object,
  .ha-hint {
    display: none;
  }
  .ha-intro h1 {
    margin: 0.1em 0;
  }
  .ha-picker {
    margin-top: 4px;
  }
  .ha-action {
    margin-top: 7px;
  }
}
@media (max-width: 385px) {
  .ha-modalbar button[data-ha='close'] span {
    display: none;
  }
  .ha-subnav .ha-btn {
    padding-inline: 6px;
  }
  .ha-subnav {
    gap: 0;
  }
  .ha-cats {
    gap: 1px;
  }
}

.ha-signed {
  height: min(374px, 41vh);
  display: grid;
  place-items: center;
}
.ha-lock {
  display: block;
  max-width: 100%;
  height: min(374px, 41vh);
  border-radius: 19px;
  box-shadow: 0 6px 19px #0001;
}
.ha-sheet input.ha-sentence {
  padding: 13px 16px;
  background: var(--ha-fade);
  color: var(--ha-primary);
  border: 0;
  width: 100%;
  font-size: 15px;
  line-height: 1.55;
  border-radius: 16px;
}
@container ha (max-width:375px) and (min-height:425px) {
  .ha-chip .ha-picker {
    top: 0;
    left: 52cqw;
  }
  .ha-chip .ha-picker .ha-btn {
    font-size: 10px;
  }
  .ha-chip .ha-picker svg {
    display: none;
  }
  .ha-action .ha-btn {
    font-size: 13px;
  }
}
@media (max-width: 380px) {
  .ha-sheet .ha-line .ha-btn {
    font-size: 12px;
    padding-inline: 12px;
  }
}

/* 山间书案 · DSH renderer layer. Keep the host's button, menu and editing semantics. */
body[data-harmonia] {
  --hr-day: url('media/ridge.webp');
  --hr-dusk: url('media/dusk.webp');
  --hr-silk: url('media/silk.webp');
  --hr-huawei: url('data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMzIgMzIiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgYXJpYS1oaWRkZW49InRydWUiIHdpZHRoPSIyNiIgaGVpZ2h0PSIyNiIgZmlsbD0iI2M2MTAzMCI+PHBhdGggZD0iTTIgMTkuNWExNC41IDE0LjUgMCAxIDEgMjgtLjRjLTMuMS0xLjctNS43LTQuMS04LjUtNy4zTDEzIDIwLjEgOSAxNnpNMy4zIDIyLjEgOSAxOS42bDMuOSAzLjcgOC42LTguMWMyLjQgMi44IDUuMiA1IDcuNSA2LjRBMTQuNSAxNC41IDAgMCAxIDMuMyAyMi4xWiIvPjxjaXJjbGUgZmlsbD0iI2ZmZiIgY3g9IjEyLjgiIGN5PSIxMC40IiByPSIzLjUiLz48L3N2Zz4=');
  --hr-view: var(--hr-day);
  --hr-landscape: var(--hr-view);
  --hr-base: #f2f5fa;
  --hr-surface: #ffffffd6;
  --hr-milk: #ffffffe8;
  --hr-thin: #ffffff85;
  --hr-cool: #f1f5fa;
  --hr-ink: #192132;
  --hr-dim: #546074;
  --hr-edge: #ffffffed;
  --hr-edge2: #4257731a;
  --hr-soft: #2438560c;
  --hr-ruby: #ae1430;
  --hr-lip: #b41432;
  --hr-over: #ffffff99;
  --hr-drop: 0 8px 28px #2639590e, 0 1px 4px #28364c09;
  --hr-sheet: linear-gradient(147deg, #ffffffeb, #fcfdfff0 50%, #ffffffe0);
  --hr-mica: linear-gradient(128deg, #ffffffdf, #f1f6fedb 90%);
  --hr-bubble: linear-gradient(114deg, #fff2ebf5, #ffe8e9f7);
  --hr-bar: linear-gradient(180deg, #f7faffdb, #ffffff85);
  --hr-type: 'Harmonia Latin', 'Harmonia SC', 'HarmonyOS Sans SC', 'Microsoft YaHei UI', sans-serif;
  --hr-side-bg: linear-gradient(178deg, #fbfdfffd 2%, #f4f7fcd9 52%, #fff9f7cf 84%, #fff8f6ed 100%);
  --hr-ambient: linear-gradient(135deg, #f3f8ffbf, #f9f6f2af 90%);
  --hr-tray: 0 15px 41px #26354c1a, 0 3px 8px #2f132211, inset 0 0 0 1px var(--hr-edge);
  --hr-shadow: 0 18px 50px #23345310, 0 1px 5px #1e35530a;
  --hr-tint: #c810300c;
  --hr-mark: #c91030;
  --hr-graph: #e5ecf4;
  --hr-txt: #4e5866;
}
body[data-harmonia][data-ds-dark-theme] {
  --hr-view: var(--hr-dusk);
  --hr-base: #101620;
  --hr-surface: #1c2531ea;
  --hr-milk: #1d2634f5;
  --hr-thin: #222d3cc9;
  --hr-cool: #232d3c;
  --hr-ink: #f2f6fc;
  --hr-dim: #b4bfd3;
  --hr-edge: #f6faff22;
  --hr-edge2: #e2edfc19;
  --hr-soft: #ccdafa0d;
  --hr-ruby: #ff8797;
  --hr-lip: #fc8093;
  --hr-over: #e3eeff14;
  --hr-sheet: linear-gradient(145deg, #18202cf2, #151d29f2 54%, #1d2634e8);
  --hr-mica: linear-gradient(123deg, #242e3be9, #141d2bf5);
  --hr-bubble: linear-gradient(120deg, #472635fa, #422832f9);
  --hr-bar: linear-gradient(180deg, #141c29e6, #11182791);
  --hr-side-bg: linear-gradient(155deg, #151c27fb 5%, #151e2adf 56%, #111824d4 85%, #151824fa);
  --hr-ambient: linear-gradient(140deg, #141e2bee, #161d28a6);
  --hr-tray: 0 15px 38px #050a187d, 0 1px 6px #03050d28, inset 0 0 0 1px #ffffff30;
  --hr-drop: 0 8px 28px #0002, 0 1px 5px #0002;
  --hr-shadow: 0 20px 48px #01060e38, 0 1px 6px #0001;
  --hr-tint: #ff7c9319;
  --hr-mark: #ff788d;
  --hr-graph: #313a46;
  --hr-txt: #c4cede;
}
body[data-harmonia][data-hr-mode='ribbon'] {
  --hr-landscape: var(--ha-image);
}
body[data-harmonia][data-hr-mode='paper'] {
  --hr-landscape: none;
  --hr-strength: 0 !important;
}
body[data-harmonia][data-hr-font='os'] {
  --ha-font: var(--hr-type);
  --ha-en: var(--hr-type);
  font-family: var(--hr-type) !important;
}
body[data-harmonia][data-hr-font='os']
  :where(
    #root,
    [data-slot='root'],
    [data-slot='sidebar'],
    [data-slot='main.conversation'],
    [data-shortcut-modal='settings'],
    [role='menu'],
    button,
    input,
    textarea,
    select,
    [data-composer-input],
    [data-chat-flow] [class*='_markdown']
  ) {
  font-family: var(--hr-type) !important;
}
body[data-harmonia][data-hr-font='system'] {
  --ha-font: 'Microsoft YaHei UI', sans-serif;
  --ha-en: 'Segoe UI', sans-serif;
}
body[data-harmonia] :where(.hr-tools, .hr-config, .hr-swatches, .hr-option, .hr-post) * {
  box-sizing: border-box;
}
body[data-harmonia] :where(.hr-config, .hr-tools) button {
  border: 0;
  font: inherit;
  padding: 0;
  color: inherit;
  cursor: pointer;
  background: transparent;
  text-align: inherit;
  transition:
    background-color 0.18s,
    box-shadow 0.18s,
    transform 0.18s;
}
body[data-harmonia] :where(.hr-config, .hr-tools) button:focus-visible,
body[data-harmonia] .hr-range input:focus-visible {
  outline: 2px solid var(--hr-ruby);
  outline-offset: 3px;
}
body[data-harmonia] :where(.hr-config, .hr-tools) button:active {
  transform: scale(0.971);
}
body[data-harmonia] .ha-brand svg {
  color: var(--hr-mark);
}
body[data-harmonia] .ha-intro h1 {
  font-weight: 710;
  letter-spacing: 0.016em;
}
body[data-harmonia] .ha-quote {
  font-weight: 423;
  letter-spacing: 0.08em;
}
body[data-harmonia] .ha-action .ha-primary {
  background: linear-gradient(135deg, #3a252b, #231923 70%, #4e1522);
  color: #fff;
}
body[data-harmonia][data-ds-dark-theme] .ha-action .ha-primary {
  background: #fcf9f8;
  color: #19151b;
}
/* Native sidebar. The full mark gives way to just the petal on the standard rail. */
body[data-harmonia] [data-slot='sidebar'] > div {
  background:
    var(--hr-side-bg),
    var(--hr-landscape) 12% 87% / auto 78% no-repeat,
    var(--hr-base);
  box-shadow:
    inset -1px 0 var(--hr-edge2),
    inset -2px 0 var(--hr-edge);
  color: var(--hr-ink);
}
body[data-harmonia] [data-slot='sidebar'] [class*='_brandMark'] {
  color: var(--hr-ink);
}
body[data-harmonia] [data-slot='sidebar'] [class*='_brandIdentity'] {
  overflow: visible;
  flex-shrink: 0;
}
body[data-harmonia] [data-slot='sidebar'] [class*='_brandIdentity']::after {
  content: '';
  display: inline-flex;
  align-items: center;
  justify-content: flex-end;
  height: 20px;
  flex: 0 0 28px;
  width: 28px;
  background: var(--hr-huawei) 100% center/22px auto no-repeat;
  border-left: 1px solid color-mix(in srgb, var(--hr-ink) 21%, transparent);
  margin-left: 2px;
  color: var(--hr-ink);
  font:
    740 13px/20px Arial,
    sans-serif;
  letter-spacing: 0.03em;
  box-sizing: border-box;
}
body[data-harmonia][data-ds-dark-theme] [data-slot='sidebar'] [class*='_brandIdentity']::after {
  filter: brightness(1.62);
}
@container ha-side (min-width:348px) {
  body[data-harmonia] [data-slot='sidebar'] [class*='_brandIdentity']::after {
    content: 'HARMONIA';
    background-position: 12px center;
    flex-basis: 99px;
    width: 99px;
    margin-left: 7px;
  }
}
@container ha-side (max-width:278px) and (min-width:145px) {
  body[data-harmonia] [data-slot='sidebar'] [class*='_brandIdentity'] {
    zoom: 0.87;
  }
}
@container ha-side (max-width:249px) and (min-width:145px) {
  body[data-harmonia] [data-slot='sidebar'] [class*='_brandIdentity'] {
    zoom: 0.77;
  }
}
body[data-harmonia] [data-slot='sidebar'] [class*='_newSessionRow'] {
  margin-bottom: 4px;
}
body[data-harmonia] [data-slot='sidebar.session.action'] > button {
  background:
    linear-gradient(102deg, #87031c 0%, #a60724f7 20%, #b9102ef2 47%, #ae0a26b5 72%, #96062115),
    var(--hr-silk) 59% 57%/116% auto no-repeat,
    #b51130;
  box-shadow:
    inset 0 1px 1px #ffffff52,
    inset 0 -1px 1px #54011e35,
    0 5px 12px #96062925;
  color: white;
  border-radius: 30px;
  min-height: 46px;
  transition:
    box-shadow 0.2s,
    background-position 0.48s,
    transform 0.25s;
}
body[data-harmonia] [data-slot='sidebar.session.action'] > button:hover {
  background:
    linear-gradient(107deg, #92011ede, #bf1031ed 59%, #9b07234d),
    var(--hr-silk) 60% 60%/116% auto no-repeat,
    #aa0b2b;
  box-shadow:
    inset 0 1px 1px #fff6,
    0 7px 17px #ac102e38;
  transform: translateY(-1px);
}
body[data-harmonia] [data-slot='sidebar.session.action'] > button:active {
  transform: scale(0.988);
}
body[data-harmonia] [data-slot='sidebar'] [class*='_newSessionLabel'] [class*='_wide'] {
  font-size: 15px;
  font-weight: 585;
  letter-spacing: 0.03em;
}
body[data-harmonia] [data-slot='sidebar'] [class*='_newSessionShortcut'] {
  color: #fff;
  text-shadow: 0 1px 3px #470210;
}
body[data-harmonia] [data-slot='sidebar'] [class*='_newSessionShortcut'] kbd {
  color: white;
}
@container ha-side (max-width:155px) {
  body[data-harmonia] [data-slot='sidebar.session.action'] > button {
    min-height: 36px;
    border-radius: 50%;
  }
}
body[data-harmonia] [data-slot='sidebar'] [class*='_scrollFade'] {
  background: none;
}
body[data-harmonia] [data-slot='sidebar'] [class*='_panelList'] {
  padding-bottom: 11px;
  border-bottom: 1px solid var(--hr-edge2);
}
body[data-harmonia] [data-slot='sidebar'] [data-sidebar-workspace-header] {
  color: var(--hr-dim);
}
body[data-harmonia] [data-slot='sidebar'] [role='treeitem'][aria-selected='true'] {
  background: var(--hr-milk);
  color: var(--hr-ruby);
  box-shadow:
    inset 0 0 0 1px var(--hr-edge),
    0 2px 7px var(--hr-soft);
  border-radius: 12px;
}
body[data-harmonia] [data-slot='sidebar'] [role='treeitem'][aria-selected='true'] [class*='_title'] {
  color: var(--hr-ruby);
  font-weight: 580;
}
body[data-harmonia] [data-slot='sidebar'] [role='treeitem'][aria-selected='true'] [class*='_time'] {
  color: var(--hr-dim);
}
body[data-harmonia] [data-slot='sidebar'] [class*='_folderRow'] {
  font-weight: 520;
}
body[data-harmonia] [data-slot='sidebar'] [class*='_panelEntry'] [class*='_icon'] {
  color: var(--hr-dim);
}
body[data-harmonia] .ha-badge {
  padding: 9px 4px 11px;
}
body[data-harmonia] .ha-badge > button {
  height: 78px;
  border-radius: 19px;
  box-shadow: var(--hr-drop);
  background:
    linear-gradient(95deg, #0e1321ed, #0f1525a1 45%, #06061920),
    var(--ha-night) 75% 77% / cover;
}
body[data-harmonia] .ha-badge strong {
  font-weight: 560;
}
body[data-harmonia] .ha-badge em {
  font-weight: 550;
  font-size: 19px;
}
body[data-harmonia] [data-slot='settings.launcher'] button[data-collapsed='false'] {
  border-radius: 13px;
}
body[data-harmonia] [data-slot='settings.launcher'] button[data-collapsed='false']:hover {
  background: var(--hr-over);
}
@container ha-side (min-width:220px) {
  body[data-harmonia] [data-slot='sidebar.session.action'] > button [class*='_newSessionContent'] {
    justify-content: flex-start;
    gap: 10px;
  }
  body[data-harmonia] [data-slot='sidebar.session.action'] > button [class*='_newSessionContent'] > svg {
    width: 20px;
    height: 20px;
    flex-shrink: 0;
  }
  body[data-harmonia] [data-slot='sidebar.session.action'] > button [class*='_newSessionLabelMask'] {
    overflow: visible;
  }
  body[data-harmonia] [data-slot='sidebar.session.action'] > button [class*='_newSessionShortcut'] {
    opacity: 0.86;
    background: #5506252b;
    padding: 4px 8px;
    border: 1px solid #ffffff33;
    border-radius: 11px;
    transform: none;
  }
  body[data-harmonia] [data-slot='sidebar.session.action'] > button:hover [class*='_newSessionShortcut'] {
    opacity: 1;
    background: #64042166;
  }
}
@container ha-side (min-width:310px) {
  body[data-harmonia] [data-slot='sidebar.session.action'] > button {
    padding-inline: 20px;
  }
}
@container ha-side (max-width:224px) and (min-width:145px) {
  body[data-harmonia] [data-slot='sidebar'] [class*='_brandIdentity'] {
    zoom: 0.68;
  }
}
/* Book mounted below the native scrolling view. */
body[data-harmonia] [data-slot='main.conversation'] > [data-phase='active'] {
  background: var(--hr-base);
  isolation: isolate;
}
body[data-harmonia] [data-slot='main.conversation'] > [data-phase='active']::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -2;
  pointer-events: none;
  background: var(--hr-landscape) center/100% 100% no-repeat;
  opacity: var(--hr-strength);
  transition: opacity 0.18s;
}
body[data-harmonia] [data-phase='active'] [data-conversation-content][data-hr-page] {
  isolation: isolate;
}
body[data-harmonia] [data-hr-page]::before {
  content: '';
  position: absolute;
  pointer-events: none;
  z-index: -1;
  top: 5px;
  bottom: var(--hr-foot, 140px);
  left: var(--hr-left);
  width: var(--hr-width);
  box-sizing: border-box;
  border-radius: 25px;
  background: var(--hr-sheet);
  box-shadow:
    var(--hr-shadow),
    inset 0 0 0 1px var(--hr-edge);
  backdrop-filter: blur(19px) saturate(1.04);
}
body[data-harmonia] [data-phase='active'] [data-slot='conversation.header'] > header {
  background: var(--hr-bar);
  border-color: var(--hr-edge);
  box-shadow: 0 1px 0 var(--hr-edge2);
  backdrop-filter: blur(18px);
}
body[data-harmonia] [data-phase='active'] [class*='_crumbCurrent'] {
  font-weight: 610;
  font-size: 16px;
  color: var(--hr-ink);
}
body[data-harmonia] [data-phase='active'] [class$='_headerActions'] [class$='_label'] {
  border: 1px solid var(--hr-edge2);
  border-radius: 16px;
  padding-inline: 8px;
  background: var(--hr-thin);
  color: var(--hr-dim);
}
body[data-harmonia] .hr-tools {
  display: inline-flex;
  gap: 2px;
  align-items: center;
  flex-shrink: 0;
  -webkit-app-region: no-drag;
}
body[data-harmonia] .hr-tools button {
  display: grid;
  place-items: center;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  color: var(--hr-ink);
  background: var(--hr-thin);
  box-shadow: inset 0 0 0 1px var(--hr-edge);
}
body[data-harmonia] .hr-tools button:hover {
  background: var(--hr-milk);
  color: var(--hr-ruby);
}
body[data-harmonia] [data-phase='active'] [data-conversation-tabs] {
  gap: 2px;
  margin-left: -6px;
}
body[data-harmonia] [data-phase='active'] [data-conversation-tabs] [role='tab'] {
  color: var(--hr-dim);
  padding-block: 0;
  align-self: center;
  height: 24px;
  min-height: 24px;
  margin: -3px 0 0;
  border-radius: 19px;
  transform: translateY(-2px);
}
body[data-harmonia] [data-phase='active'] [data-conversation-tabs] [role='tab'][aria-selected='true'] {
  background: var(--hr-milk);
  box-shadow: 0 2px 6px var(--hr-soft);
  color: var(--hr-ruby);
  font-weight: 610;
}
body[data-harmonia] [data-conversation-tabs] [role='tab']::after,
body[data-harmonia] [data-conversation-tabs] [role='tab'] [class*='_tabLabel']::after {
  display: none;
}
body[data-harmonia] [data-session-panel] {
  background: var(--hr-mica);
  border: 1px solid var(--hr-edge);
  border-radius: 21px;
  backdrop-filter: blur(25px) saturate(1.06);
  box-shadow: var(--hr-drop);
}
body[data-harmonia] [data-session-panel] [data-section-collapse] {
  font-weight: 520;
  color: var(--hr-dim);
}
body[data-harmonia] [data-session-panel] [data-section-collapse] [class$='_title'] {
  font-size: 13px;
  color: var(--hr-dim);
}
body[data-harmonia] [data-session-panel] [data-row-part='icon'] {
  color: var(--hr-ruby);
}
body[data-harmonia] [data-session-panel-section] + [data-session-panel-section] {
  border-color: var(--hr-edge2);
}
body[data-harmonia] [data-phase='active'] [data-message-bubble] {
  background: var(--hr-bubble);
  color: var(--hr-ink);
  box-shadow: inset 0 0 0 1px var(--hr-tint);
  border-radius: 21px 21px 6px 21px;
  font-weight: 434;
}
body[data-harmonia] [data-phase='active'] [data-chat-flow] [class*='_markdown'] {
  color: var(--hr-ink);
  font-weight: 400;
}
body[data-harmonia] [data-phase='active'] [data-chat-flow] :is(h1, h2, h3) {
  font-weight: 640;
  letter-spacing: 0.012em;
  color: var(--hr-ink);
}
body[data-harmonia]
  [data-phase='active']
  [data-chat-flow]
  [class*='_markdown']
  > :is(h1, h2, h3)::before {
  content: '';
  display: inline-block;
  width: 4px;
  height: 0.83em;
  margin-right: 0.55em;
  vertical-align: -0.015em;
  border-radius: 8px;
  background: linear-gradient(180deg, var(--hr-ruby), #fa7360);
}
body[data-harmonia] [data-phase='active'] [data-chat-flow] li::marker {
  color: var(--hr-ruby);
}
body[data-harmonia] [data-phase='active'] [data-chat-flow] [class*='_markdown'] :is(p, li) {
  color: var(--hr-ink);
}
body[data-harmonia][data-hr-lines='loose'] [data-chat-flow] [class*='_markdown'] :is(p, li) {
  line-height: 2.08;
}
body[data-harmonia] [data-phase='active'] [data-chat-flow] table {
  border-radius: 13px;
  overflow: hidden;
  border-collapse: separate;
  border-spacing: 0;
  background: var(--hr-thin);
  box-shadow: inset 0 0 0 1px var(--hr-edge2);
}
body[data-harmonia] [data-phase='active'] [data-chat-flow] table th {
  background: var(--hr-cool);
  color: var(--hr-txt);
  font-weight: 575;
}
body[data-harmonia] [data-phase='active'] [data-chat-flow] :is(td, th) {
  border-color: var(--hr-edge2);
  padding-inline: 12px;
}
body[data-harmonia] [data-phase='active'] [data-chat-flow] :not(pre) > code {
  background: var(--hr-tint);
  color: var(--hr-ruby);
  border-color: transparent;
  border-radius: 6px;
}
body[data-harmonia] [data-phase='active'] .md-code-block {
  background: var(--hr-cool);
  border-radius: 16px;
  box-shadow: inset 0 0 0 1px var(--hr-edge2);
}
body[data-harmonia] [data-phase='active'] .md-code-block [class*='_bannerWrap'] {
  background: transparent;
  border-radius: 16px 16px 0 0;
}
body[data-harmonia] [data-phase='active'] [data-code-block-banner] {
  border-radius: 16px 16px 0 0;
  color: var(--hr-dim);
  background: color-mix(in srgb, var(--hr-cool) 88%, var(--hr-graph));
  border-bottom: 1px solid var(--hr-edge2);
}
body[data-harmonia] [data-phase='active'] [data-code-block-banner] button {
  border-radius: 9px;
}
body[data-harmonia] [data-phase='active'] [data-chat-flow] [class$='_action']:hover {
  background: var(--hr-tint);
  color: var(--hr-ruby);
}
body[data-harmonia] [data-phase='active'] [data-composer-seat] {
  background: transparent;
}
body[data-harmonia] [data-phase='active'] [data-composer-dock] {
  background: var(--hr-milk);
  box-shadow: 0 0 0 3px var(--hr-milk);
  border-radius: 0 0 14px 14px;
  color: var(--hr-dim);
}
body[data-harmonia] [data-phase='active'] [data-composer-dock] :is(button, span) {
  color: var(--hr-dim);
}
body[data-harmonia] [data-phase='active'] [data-composer-card='true'],
body[data-harmonia] [data-ha-scene] [data-composer-card='true'] {
  background: var(--hr-milk);
  border-radius: 26px;
  box-shadow: var(--hr-tray);
  backdrop-filter: blur(27px) saturate(1.14);
  border-color: transparent;
}
body[data-harmonia] :is([data-phase='active'], [data-ha-scene]) [data-composer-card='true']:focus-within {
  box-shadow:
    var(--hr-tray),
    0 0 0 1px color-mix(in srgb, var(--hr-lip) 28%, transparent);
}
body[data-harmonia] [data-composer-card] button[class*='_primary'] {
  color: white;
  background: linear-gradient(140deg, #ee4052, #a0082a);
  box-shadow: 0 4px 10px #b8123129;
}
body[data-harmonia] [data-composer-card] button[class*='_primary']:disabled {
  box-shadow: none;
  opacity: 0.63;
}
body[data-harmonia] [data-composer-card] .ha-dock .ha-btn {
  color: var(--hr-ink);
  font-weight: 480;
}
body[data-harmonia] [data-composer-card] .ha-dock .ha-btn svg {
  color: var(--hr-ruby);
}
body[data-harmonia] [data-composer-placeholder] {
  color: var(--hr-dim);
  opacity: 0.84;
}
@media (max-width: 780px) {
  body[data-harmonia] [data-slot='main.conversation'] > [data-phase='active']::before {
    background-size: auto 100%;
    background-position: 79% center;
  }
  body[data-harmonia] .hr-tools button:last-child {
    display: none;
  }
  body[data-harmonia] [data-hr-page]::before {
    border-radius: 17px;
  }
}
@media (max-width: 500px) {
  body[data-harmonia] [data-phase='active'] [class*='_crumbCurrent'] {
    font-size: 14px;
  }
  body[data-harmonia] [data-phase='active'] [class$='_headerActions'] [class$='_label'] {
    border: none;
    padding: 0;
    background: transparent;
  }
}
/* Bottom of the right tool panel and tablet widths. Keep full-size file/terminal surfaces alone. */
body[data-harmonia] [data-sidebar-right-guide='true'] {
  background:
    linear-gradient(180deg, var(--hr-base) 2%, transparent 60%),
    var(--hr-ambient),
    var(--hr-landscape) 82% bottom/auto 86% no-repeat,
    var(--hr-base);
}
body[data-harmonia] [data-sidebar-right-guide='true'] [class$='_entry'] {
  border-radius: 19px;
  background: var(--hr-milk);
  box-shadow: var(--hr-drop);
  border-color: var(--hr-edge);
  backdrop-filter: blur(17px);
}
body[data-harmonia] [data-sidebar-right-guide='true'] [class$='_entry']:hover {
  box-shadow:
    0 0 0 1px var(--hr-ruby),
    var(--hr-drop);
}
body[data-harmonia]
  [data-sidebar-right-guide]
  :is([class$='_entryIcon'], [class$='_icon'], [class$='_hero']) {
  color: var(--hr-ruby);
}
body[data-harmonia] [data-sidebar-right-guide] [class$='_hero'] {
  opacity: 0.68;
}
body[data-harmonia] [data-sidebar-right-panel] [data-dockkit-strip] {
  background: var(--hr-base);
}
@media (max-width: 520px) {
  body[data-harmonia] [data-phase='active'] [data-chat-flow] :is(td, th) {
    min-width: 64px;
    padding-inline: 7px;
  }
}
@media (prefers-reduced-motion: reduce) {
  body[data-harmonia] [data-slot='sidebar.session.action'] > button,
  body[data-harmonia] [data-shortcut-modal='settings'] [class*='_cubeRow'] > button {
    transition: none !important;
    transform: none !important;
  }
}

/* Native settings roles are kept intact. Only skin this dialog, never payment or login portals. */
body[data-harmonia] [class*='_overlay']:has(> [data-shortcut-modal='settings']) {
  backdrop-filter: blur(10px) saturate(0.78);
  background: #0f1d352d;
}
body[data-harmonia] [data-shortcut-modal='settings'][role='dialog'] {
  --hr-fog: linear-gradient(180deg, #f5f9fffc 1%, #f6f9fdf2 33%, #f4f7fcda 60%, #f3f7fa92 85%, #fff5ed51);
  color: var(--hr-ink);
  background:
    var(--hr-fog),
    var(--hr-landscape) center bottom/100% 72% no-repeat,
    var(--hr-base);
  border: 1px solid var(--hr-edge);
  border-radius: 30px;
  box-shadow:
    0 35px 100px #0c1c3838,
    0 3px 16px #26375318,
    inset 0 0 0 1px var(--hr-edge);
  overflow: hidden;
}
body[data-harmonia][data-ds-dark-theme] [data-shortcut-modal='settings'][role='dialog'] {
  --hr-fog: linear-gradient(180deg, #121a26fc 0%, #151f2df0 34%, #192232a3 63%, #17202b52 88%, #12192844);
}
body[data-harmonia] [data-shortcut-modal='settings'] > :is([class$='_navTitle'], nav) {
  background: linear-gradient(102deg, var(--hr-thin), transparent);
  box-shadow: inset -1px 0 var(--hr-edge);
}
body[data-harmonia] [data-shortcut-modal='settings'] [data-slot='settings.header'] {
  font-weight: 630;
  color: var(--hr-ink);
}
body[data-harmonia] [data-shortcut-modal='settings'] [class*='_navTitle'] {
  font-size: 21px;
  font-weight: 630;
  letter-spacing: 0.02em;
  padding-left: 23px;
}
body[data-harmonia] [data-shortcut-modal='settings'] [class*='_navTitle']::before {
  content: '';
  width: 26px;
  height: 26px;
  display: inline-block;
  vertical-align: middle;
  background: var(--hr-huawei) center/contain no-repeat;
  margin-right: 9px;
}
body[data-harmonia][data-ds-dark-theme] [data-shortcut-modal='settings'] [class*='_navTitle']::before {
  filter: brightness(1.5);
}
body[data-harmonia] [data-shortcut-modal='settings'] nav button {
  color: var(--hr-txt);
  border-radius: 16px;
  font-weight: 455;
  min-height: 43px;
  transition: background 0.18s;
}
body[data-harmonia] [data-shortcut-modal='settings'] nav button [class*='_navIcon'] {
  color: inherit;
}
body[data-harmonia] [data-shortcut-modal='settings'] nav button:hover {
  background: var(--hr-thin);
}
body[data-harmonia] [data-shortcut-modal='settings'] nav button[aria-current='true'] {
  background: var(--hr-milk);
  color: var(--hr-ruby);
  font-weight: 605;
  box-shadow:
    inset 0 0 0 1px var(--hr-edge),
    var(--hr-drop);
}
body[data-harmonia]
  [data-shortcut-modal='settings']
  nav
  button[aria-current='true']
  [class*='_navLabel'] {
  color: inherit;
}
body[data-harmonia]
  [data-shortcut-modal='settings']
  [class$='_header']
  :is([class$='_close'], [class*='_outline']) {
  border-radius: 100px;
  background: var(--hr-thin);
  color: var(--hr-txt);
  border: 1px solid var(--hr-edge2);
}
body[data-harmonia] [data-shortcut-modal='settings'] [class$='_header'] button:hover {
  background: var(--hr-milk);
}
body[data-harmonia] [data-shortcut-modal='settings'] [class$='_options'] {
  background: none;
}
body[data-harmonia]
  [data-shortcut-modal='settings']
  [data-slot='settings.section']
  :is([class$='_card'], [class*='_balanceCard'], [class*='_rowCard'], [class*='_signedOut'][aria-label]) {
  background: var(--hr-milk);
  border: 1px solid var(--hr-edge);
  border-radius: 22px;
  box-shadow: var(--hr-drop);
  backdrop-filter: blur(24px);
}
body[data-harmonia]
  [data-shortcut-modal='settings']
  [data-slot='settings.section']
  [class$='_card']:has([class$='_identity']) {
  background:
    linear-gradient(115deg, var(--hr-milk) 15%, var(--hr-thin) 90%),
    var(--hr-view) right 58%/100% auto;
}
body[data-harmonia] [data-shortcut-modal='settings'] [class$='_identity'] [class$='_avatar'] {
  box-shadow:
    0 2px 9px var(--hr-soft),
    0 0 0 3px var(--hr-milk);
  color: var(--hr-ruby);
}
body[data-harmonia] [data-shortcut-modal='settings'] [class$='_balanceCard'] [class$='_amount'] {
  font-size: 24px;
  font-weight: 640;
  font-variant-numeric: tabular-nums;
  letter-spacing: -0.025em;
  color: var(--hr-ink);
}
body[data-harmonia] [data-shortcut-modal='settings'] [class$='_balanceCard'] [class*='_linkButton'] {
  border-radius: 22px;
}
body[data-harmonia] [data-shortcut-modal='settings'] [class$='_balanceCard'] [class*='_primary'] {
  background: #bf102e;
  color: #fff;
}
body[data-harmonia] [data-shortcut-modal='settings'] [data-slot='settings.section'] :is(h2, h3) {
  color: var(--hr-ink);
  font-weight: 610;
}
body[data-harmonia] [data-shortcut-modal='settings'] h3[class$='_groupTitle'] {
  padding-left: 5px;
  letter-spacing: 0.02em;
}
body[data-harmonia] [data-shortcut-modal='settings'] :is([class$='_group'], [class$='_row']) {
  border-color: var(--hr-edge2);
}
body[data-harmonia] [data-shortcut-modal='settings'] [class$='_menuTrigger'] {
  border-radius: 13px;
}
body[data-harmonia] [data-shortcut-modal='settings'] [class$='_secondaryButton'] {
  border-radius: 14px;
  background: var(--hr-cool);
}
body[data-harmonia] [data-shortcut-modal='settings'] [class*='_cubeRow'] > button[class*='_themeCube'] {
  border-radius: 16px;
  border: 1px solid var(--hr-edge2);
  padding-top: 5px;
  overflow: hidden;
  font-weight: 540;
  transition:
    box-shadow 0.18s,
    transform 0.16s;
}
body[data-harmonia]
  [data-shortcut-modal='settings']
  [class*='_cubeRow']
  > button[class*='_themeCube']:first-child {
  background:
    linear-gradient(#ffffff12, #ffffff52),
    var(--hr-day) center/100% 100%;
  color: #142139;
}
body[data-harmonia]
  [data-shortcut-modal='settings']
  [class*='_cubeRow']
  > button[class*='_themeCube']:nth-child(2) {
  background: var(--hr-dusk) center/100% 100%;
  color: #fff;
}
body[data-harmonia]
  [data-shortcut-modal='settings']
  [class*='_cubeRow']
  > button[class*='_themeCube']:nth-child(3) {
  background: linear-gradient(112deg, #f3f5fa 8%, #dae3ef 69%, #384355 69.5%, #172232);
  color: #182437;
}
body[data-harmonia]
  [data-shortcut-modal='settings']
  [class*='_cubeRow']
  > button[class*='_themeCube']
  > * {
  color: inherit;
}
body[data-harmonia]
  [data-shortcut-modal='settings']
  [class*='_cubeRow']
  > button[class*='_themeCube'][aria-pressed='true'] {
  outline: 2px solid var(--hr-ruby);
  outline-offset: 2px;
}
body[data-harmonia]
  [data-shortcut-modal='settings']
  [class*='_cubeRow']
  > button[class*='_themeCube']:hover {
  transform: translateY(-1px);
  box-shadow: var(--hr-drop);
}
/* One appearance control surface shared between the true settings section and the reading view. */
body[data-harmonia] dialog.ha-sheet[data-screen='room'] {
  width: min(552px, 94vw);
  padding: 22px 23px 19px;
  background: var(--hr-base);
  color: var(--hr-ink);
  border: 1px solid var(--hr-edge);
  border-radius: 29px;
}
@media (min-width: 1100px) {
  body[data-harmonia] dialog.ha-sheet[data-screen='room'] {
    width: min(466px, 39vw);
    margin: auto 26px auto auto;
    background: var(--hr-mica);
    backdrop-filter: blur(34px);
  }
  body[data-harmonia] dialog.ha-sheet[data-screen='room']::backdrop {
    background: #121a2413;
    backdrop-filter: none;
  }
}
body[data-harmonia] dialog[data-screen='room'] .ha-title {
  margin: 0 0 15px 3px;
}
body[data-harmonia] dialog[data-screen='room'] .ha-title h2 {
  font-size: 21px;
  font-weight: 620;
}
body[data-harmonia] dialog[data-screen='room'] .ha-round {
  background: var(--hr-milk);
}
body[data-harmonia] .hr-config {
  font: 400 14px/1.5 var(--ha-font);
  color: var(--hr-ink);
  text-align: left;
  display: block;
  padding: 0 0 3px;
  container: hr-options/inline-size;
}
body[data-harmonia] .hr-native {
  padding: 9px 0 16px;
}
body[data-harmonia] .hr-config .hr-post {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  position: relative;
  overflow: hidden;
  padding: 21px 24px;
  height: 153px;
  border-radius: 23px;
  background:
    linear-gradient(112deg, #06102099, #141b2b15 70%),
    var(--hr-dusk) right 62% / cover;
  box-shadow: var(--hr-drop);
  color: white;
}
body[data-harmonia] .hr-config .hr-post h2 {
  font-size: 26px;
  letter-spacing: 0.045em;
  font-weight: 595;
  color: white !important;
  margin: 0 0 5px;
  line-height: 1.32;
}
body[data-harmonia] .hr-config .hr-post span {
  font-size: 12px;
  font-weight: 430;
  color: #eef1f7;
}
body[data-harmonia] .hr-config .hr-post .hr-emblem {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 43px;
  height: 43px;
  background: #ffffff17;
  border-radius: 50%;
  border: 1px solid #ffffff36;
}
body[data-harmonia] .hr-config .hr-label {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: 19px 3px 10px;
}
body[data-harmonia] .hr-config .hr-label h3 {
  font-weight: 586;
  font-size: 16px;
  line-height: 1.55;
  margin: 0;
}
body[data-harmonia] .hr-config .hr-label button {
  font: 460 13px/1.7 var(--ha-font);
  border: none;
  background: transparent;
  color: var(--hr-ruby);
}
body[data-harmonia] .hr-swatches {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 13px;
  padding: 2px 2px 0;
}
body[data-harmonia] .hr-config button.hr-sample {
  outline: none;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 6px;
  align-items: center;
  font: 470 14px/1.5 var(--ha-font);
  border-radius: 13px;
}
body[data-harmonia] .hr-config .hr-sample i {
  position: relative;
  width: 100%;
  aspect-ratio: 1.87;
  min-height: 48px;
  display: block;
  background: var(--hr-view) center/cover no-repeat;
  box-shadow: inset 0 0 0 1px var(--hr-edge2);
  border-radius: 13px;
}
body[data-harmonia] .hr-config .hr-sample[data-hr='ribbon'] i {
  background-image: var(--ha-image);
  background-position: 92% center;
}
body[data-harmonia] .hr-config .hr-sample[data-hr='paper'] i {
  background: linear-gradient(180deg, var(--hr-surface), var(--hr-cool));
}
body[data-harmonia] .hr-config .hr-sample i svg {
  position: absolute;
  right: 6px;
  bottom: 6px;
  width: 21px;
  height: 21px;
  border: 2px solid white;
  border-radius: 50%;
  padding: 2px;
  background: #c61133;
  stroke: white;
  opacity: 0;
}
body[data-harmonia] .hr-config .hr-sample[aria-pressed='true'] i svg {
  opacity: 1;
}
body[data-harmonia] .hr-config .hr-sample[aria-pressed='true'] {
  font-weight: 600;
  color: var(--hr-ruby);
}
body[data-harmonia] .hr-config .hr-sample[aria-pressed='true'] i {
  outline: 2px solid var(--hr-ruby);
  outline-offset: 2px;
}
body[data-harmonia] .hr-config .hr-sample:focus-visible {
  outline: 2px dashed var(--hr-ink);
  outline-offset: 5px;
}
body[data-harmonia] .hr-options {
  padding: 0 18px;
  margin-top: 15px;
  background: var(--hr-milk);
  box-shadow: var(--hr-drop);
  border-radius: 19px;
  backdrop-filter: blur(20px);
}
body[data-harmonia] .hr-option {
  display: flex;
  align-items: center;
  gap: 13px;
  justify-content: space-between;
  min-height: 65px;
  padding: 14px 0;
}
body[data-harmonia] .hr-option + .hr-option {
  border-top: 1px solid var(--hr-edge2);
}
body[data-harmonia] .hr-option strong {
  font-size: 15px;
  font-weight: 530;
  display: block;
}
body[data-harmonia] .hr-option small {
  font-size: 12px;
  color: var(--hr-dim);
  margin-top: 3px;
  display: block;
}
body[data-harmonia] .hr-range {
  gap: 16px;
  min-height: 58px;
}
body[data-harmonia] .hr-range strong {
  white-space: nowrap;
}
body[data-harmonia] .hr-range input {
  margin: 0 0 0 auto;
  min-width: 40px;
  max-width: 68%;
  width: 100%;
  height: 20px;
  appearance: none;
  background: transparent;
  cursor: pointer;
}
body[data-harmonia] .hr-range input::-webkit-slider-runnable-track {
  height: 5px;
  background: linear-gradient(to right, var(--hr-lip) var(--position), var(--hr-graph) var(--position));
  border-radius: 9px;
}
body[data-harmonia] .hr-range input::-webkit-slider-thumb {
  appearance: none;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: white;
  box-shadow:
    0 1px 5px #10101f3b,
    inset 0 0 0 1px #0f182417;
  margin-top: -6.5px;
}
body[data-harmonia] .hr-range output {
  font-size: 13px;
  width: 38px;
  flex: none;
  text-align: right;
  font-variant-numeric: tabular-nums;
  color: var(--hr-dim);
}
body[data-harmonia] .hr-range:has(:disabled) {
  opacity: 0.59;
}
body[data-harmonia] .hr-range input:disabled {
  cursor: default;
  --hr-lip: var(--hr-graph);
}
body[data-harmonia] .hr-config button.hr-switch {
  width: 42px;
  height: 25px;
  border-radius: 16px;
  padding: 3px;
  background: #949aa6b0;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  flex-shrink: 0;
}
body[data-harmonia] .hr-config button.hr-switch i {
  height: 19px;
  width: 19px;
  border-radius: 50%;
  background: white;
  box-shadow: 0 1px 3px #0002;
  transition: transform 0.23s;
}
body[data-harmonia] .hr-config button.hr-switch[aria-pressed='true'] {
  background: #c81638;
}
body[data-harmonia] .hr-config button.hr-switch[aria-pressed='true'] i {
  transform: translateX(17px);
}
body[data-harmonia] .hr-config .hr-notice {
  display: block;
  color: var(--hr-dim);
  font-size: 12px;
  line-height: 1.7;
  text-align: center;
  margin: 16px 0 0;
}
body[data-harmonia] .hr-native .hr-notice {
  background: var(--hr-milk);
  border-radius: 14px;
  padding: 4px 9px;
  font-size: 12px;
  width: fit-content;
  margin-inline: auto;
}
@container hr-options (max-width:408px) {
  body[data-harmonia] .hr-config .hr-post {
    height: 128px;
    padding: 17px;
  }
  body[data-harmonia] .hr-range {
    gap: 8px;
  }
  body[data-harmonia] .hr-option strong {
    font-size: 14px;
  }
  body[data-harmonia] .hr-config .hr-post h2 {
    font-size: 22px;
  }
  body[data-harmonia] .hr-swatches {
    gap: 8px;
  }
  body[data-harmonia] .hr-options {
    padding-inline: 13px;
  }
  body[data-harmonia] .hr-config .hr-notice span {
    display: block;
  }
}
@media (max-width: 767px) {
  body[data-harmonia] [data-shortcut-modal='settings'][role='dialog'] {
    border-radius: 0;
  }
  body[data-harmonia] [data-shortcut-modal='settings'] [class*='_navTitle']::before {
    display: none;
  }
}
@media (prefers-reduced-motion: reduce) {
  body[data-harmonia] :is(.hr-tools, .hr-config, [data-slot='sidebar.session.action']) *,
  body[data-harmonia] [data-slot='main.conversation'] > [data-phase='active']::before {
    transition: none !important;
  }
}

/* The landscape is a series of paint layers, with one visible horizon.
   No timer-driven canvas in active conversations. */
body[data-harmonia] {
  --wx-mist: url('media/mist.webp');
  --wx-stars: url('media/stars.webp');
  --wx-warm: rgb(255 138 71 / calc(0.37 * var(--wx-heat)));
  --wx-haze: rgb(255 207 157 / calc(0.47 * var(--wx-heat)));
  --wx-face: #f7f9fb;
  --wx-alpha: var(--wx-night);
  --wx-cloud: color-mix(in srgb, var(--wx-face) 91%, transparent);
  --wx-gold: #ffe4a6;
  --wx-rim: #f98b5e;

  --wx-art: -webkit-cross-fade(var(--wx-mist), var(--wx-stars), var(--wx-alpha));
  --wx-halo: radial-gradient(
    circle at var(--wx-x) var(--wx-y),
    var(--wx-gold) 0%,
    #ffcd8d 1.36%,
    var(--wx-rim) 2.48%,
    #fff8d3ad 2.58%,
    #ffca844f 2.78%,
    #ffcc6e22 3%,
    transparent 6.25%,
    #facc8d7a 6.34%,
    transparent 6.48%
  );
  --wx-sky:
    var(--wx-halo), radial-gradient(ellipse 60% 36% at 86% 48%, var(--wx-warm), transparent),
    linear-gradient(0deg, transparent 10%, var(--wx-haze) 52%, transparent 93%), var(--wx-art);
  --wx-mountain: var(--wx-mist);
  --wx-base: #edf3fa;
  --wx-ink: #172839;
  --wx-light: #ffffffc9;
  --wx-nav: #f5f8fcca;
  --wx-vellum: #fcfdfff1;
  --wx-muted: #536377;
  --wx-shade: 0 12px 34px #1c304317, 0 1px 5px #12295308;
  --hr-ruby: #b31031;
  --hr-ink: var(--wx-ink);
  --hr-dim: var(--wx-muted);
}
body[data-harmonia][data-ds-dark-theme] {
  --wx-face: #0e1929;
  --wx-base: #0c182a;
  --wx-mountain: var(--wx-stars);
  --wx-alpha: calc(0.78 + var(--wx-night) * 0.22);
  --wx-warm: rgb(248 118 85 / calc(0.35 * var(--wx-heat)));
  --wx-haze: rgb(154 104 99 / calc(0.27 * var(--wx-heat)));
  --wx-light: #112235c9;
  --wx-nav: #121f30db;
  --wx-vellum: #0d1b2af0;
  --wx-muted: #bdc9d9;
  --wx-ink: #f4f7fb;
  --hr-ink: var(--wx-ink);
  --hr-dim: var(--wx-muted);
  --wx-shade: 0 10px 36px #0002;
}
body[data-harmonia][data-wx-orb='moon'] {
  --wx-gold: #fff;
  --wx-rim: #dceeff;
  --wx-halo: radial-gradient(
    circle at var(--wx-x) var(--wx-y),
    #fffffc 0%,
    #d0e7ff 2.09%,
    #abdeff4a 2.24%,
    transparent 6%,
    #c5e7ff41 6.1%,
    transparent 6.2%
  );
}
body[data-harmonia][data-hr-mode='mist'] {
  --hr-landscape: var(--wx-mountain);
}
body[data-harmonia] [data-slot='main.conversation'] > [data-phase='active'] {
  background-color: var(--wx-base);
}
body[data-harmonia][data-hr-mode='mist'] [data-slot='main.conversation'] > [data-phase='active']::before {
  background-image: var(--wx-sky);
  background-size: 100% 100%;
  background-position: center bottom;
}
/* Dissolve the paper's outer edges. Text stays on a near-opaque field,
   even at the extremes of the light-on-dark and dark-on-light palettes. */
body[data-harmonia] [data-hr-page]::before {
  --wx-feather: clamp(46px, 11vw, 240px);
  left: calc(var(--hr-left) - var(--wx-feather));
  width: calc(var(--hr-width) + 2 * var(--wx-feather));
  top: 0;
  bottom: 0;
  border-radius: 0;
  box-shadow: none;
  backdrop-filter: none;
  background: var(--wx-cloud);
  -webkit-mask-image: linear-gradient(
    90deg,
    transparent,
    #00000035 calc(var(--wx-feather) * 0.32),
    #000e calc(var(--wx-feather) * 0.85),
    #000 var(--wx-feather),
    #000 calc(100% - var(--wx-feather)),
    #000e calc(100% - var(--wx-feather) * 0.85),
    #00000035 calc(100% - var(--wx-feather) * 0.32),
    transparent
  );
  transition: opacity 0.5s;
}
body[data-harmonia] [data-slot='main.conversation'] > [data-phase='active']::before {
  transition: opacity 0.65s cubic-bezier(0.22, 0.7, 0.29, 1);
}
body[data-harmonia] [data-phase='active'] [data-slot='conversation.header'] > header {
  background: linear-gradient(180deg, var(--wx-vellum), var(--wx-nav));
  box-shadow: none;
  border-color: transparent;
}
body[data-harmonia] [data-hr-page] {
  overflow: clip;
}
body[data-harmonia]
  [data-phase='active']
  [data-chat-flow]
  [class*='_markdown']
  > :is(h1, h2, h3)::before {
  width: 9px;
  height: 9px;
  vertical-align: 0.13em;
  border-radius: 50%;
  background: linear-gradient(150deg, #fc905d 0%, #c41034 74%);
  margin-right: 10px;
}
body[data-harmonia] [data-session-panel] {
  background: var(--wx-nav);
  border: 1px solid var(--hr-edge);
  box-shadow: 0 1px 16px #13203009;
  border-radius: 16px;
}
body[data-harmonia] [data-phase='active'] [data-message-bubble] {
  background: color-mix(in srgb, var(--hr-milk) 87%, #fb6d66);
  box-shadow: none;
  border-radius: 20px 20px 5px 20px;
}
body[data-harmonia] [data-phase='active'] [data-composer-card='true'] {
  background: var(--wx-light);
  border: 1px solid var(--hr-edge);
  border-radius: 23px;
  box-shadow:
    var(--wx-shade),
    inset 0 1px 0 var(--hr-edge);
}
body[data-harmonia] [data-phase='active'] [data-composer-dock] {
  background: transparent;
  box-shadow: none;
}
body[data-harmonia] [data-phase='active'] [data-chat-flow] .md-code-block {
  border-radius: 12px;
}
body[data-harmonia] [data-phase='active'] [data-chat-flow] table {
  background: var(--wx-light);
}
body[data-harmonia] [data-phase='active'] [data-chat-flow] table th {
  background: color-mix(in srgb, var(--hr-cool) 92%, #a8bbd5);
}
body[data-harmonia] .hr-tools {
  gap: 4px;
}
body[data-harmonia] .hr-tools button {
  background: none;
  box-shadow: none;
}
body[data-harmonia] .hr-tools button[aria-pressed='true'] {
  background: var(--hr-tint);
  color: var(--hr-ruby);
}
body[data-harmonia][data-wx-read='soft'] [data-slot='main.conversation'] > [data-phase='active']::before {
  opacity: calc(var(--hr-strength) * 0.23);
}
body[data-harmonia][data-wx-read='full'] [data-slot='main.conversation'] > [data-phase='active']::before {
  opacity: 0;
}
body[data-harmonia][data-wx-read='full'] [data-slot='main.conversation'] > [data-phase='active'] {
  background: var(--wx-face);
}
body[data-harmonia][data-wx-read='full'] [data-hr-page]::before {
  opacity: 0;
}
body[data-harmonia] [data-session-panel],
body[data-harmonia] .ha-badge {
  transition: opacity 0.45s;
}
body[data-harmonia]:not([data-wx-read='off'])
  :is(.ha-badge, [data-session-panel]):not(:hover, :focus-within) {
  opacity: 0.74;
}
body[data-harmonia][data-wx-read='full'] [data-slot='sidebar'] > div {
  background: var(--wx-face);
}
body[data-harmonia] [data-slot='sidebar'] > div {
  background:
    linear-gradient(180deg, var(--wx-vellum) 0%, var(--wx-nav) 48%, var(--wx-light) 100%),
    var(--hr-landscape) left bottom/auto 64% no-repeat,
    var(--wx-face);
  box-shadow: inset -1px 0 var(--hr-edge2);
}
body[data-harmonia] [data-slot='sidebar.session.action'] > button {
  border-radius: 16px;
  min-height: 43px;
}
body[data-harmonia] [data-slot='sidebar'] [role='treeitem'][aria-selected='true'] {
  box-shadow: none;
  background: var(--hr-tint);
}
@container ha-side (min-width:348px) {
  body[data-harmonia] [data-slot='sidebar'] [class*='_brandIdentity']::after {
    flex-basis: 124px;
    width: 124px;
  }
}
@container ha-side (max-width:155px) {
  body[data-harmonia] [data-slot='sidebar.session.action'] > button {
    border-radius: 50%;
    min-height: 36px;
  }
}
@media (max-width: 1150px) {
  body[data-harmonia] [data-phase='active'] [data-hr-page]::before {
    --wx-feather: 46px;
  }
}
@media (max-width: 720px) {
  body[data-harmonia] .hr-tools {
    gap: 0;
  }
  body[data-harmonia] .hr-tools button {
    width: 27px;
  }
  body[data-harmonia] .hr-tools button:last-child {
    display: none;
  }
}

/* The time card and the panorama share the same sun. */
body[data-harmonia] .ha-home .wx-touch {
  font-size: 14px;
  gap: 8px;
  color: var(--ha-tone);
  font-weight: 470;
  letter-spacing: 0.04em;
}
body[data-harmonia] .ha-home .wx-touch:hover {
  color: var(--ha-red);
}
body[data-harmonia] .ha-home .wx-touch time {
  font-variant-numeric: tabular-nums;
}
body[data-harmonia][data-hr-mode='mist'] .ha-backdrop {
  background:
    linear-gradient(105deg, var(--wx-vellum), var(--wx-nav) 38%, transparent 77%), var(--wx-sky);
  background-size: 100% 100%;
  background-repeat: no-repeat;
  background-color: var(--wx-face);
}
body[data-harmonia][data-hr-mode='paper'] .ha-backdrop {
  background: var(--wx-face);
}
body[data-harmonia][data-wx-orb='moon'][data-hr-mode='mist'] .ha-backdrop {
  background: linear-gradient(105deg, #031425a1, #071a3238 56%, transparent), var(--wx-sky);
  background-size: 100% 100%;
}
body[data-harmonia][data-wx-orb='moon'][data-hr-mode='mist'] .ha-home {
  --ha-tone: #dfedff;
  --ha-primary: #fff;
  --ha-glass: #0b1f37d9;
  --ha-panel: #1b2a3c;
  --ha-rule: #ffffff44;
  --ha-red: #ffd2c8;
}
body[data-harmonia][data-wx-orb='moon'][data-hr-mode='mist'] .ha-home .ha-brand svg {
  color: #ff5362;
}
body[data-harmonia][data-hr-mode='mist']:not([data-ds-dark-theme])
  [data-slot='main.conversation']
  > [data-phase='active']::before {
  background-image:
    var(--wx-halo),
    radial-gradient(ellipse 66% 48% at 83% 45%, var(--wx-warm), transparent),
    linear-gradient(0deg, transparent 10%, var(--wx-haze) 50%, transparent 94%),
    -webkit-cross-fade(var(--wx-mist), var(--wx-stars), calc(var(--wx-night) * 0.34));
}
body[data-harmonia] .ha-home .ha-intro h1 {
  letter-spacing: 0.02em;
  font-weight: 650;
}
body[data-harmonia] .ha-home .ha-quote {
  font-size: clamp(15px, 1.52cqw, 24px);
  font-weight: 400;
}
body[data-harmonia] .ha-action .ha-primary {
  background: linear-gradient(105deg, #990b28, #cc1836);
  color: white;
}
body[data-harmonia] .ha-action .ha-alternate {
  background: var(--wx-light);
  color: var(--hr-ink);
}
body[data-harmonia] .ha-badge {
  margin-inline: 5px;
}
body[data-harmonia] .ha-badge > button {
  height: 50px;
  background: var(--wx-light);
  box-shadow: var(--hr-drop);
  color: var(--hr-ink);
  border-radius: 0 0 18px 18px;
  gap: 9px;
}
body[data-harmonia] .ha-badge > button em {
  font-size: 16px;
  align-self: center;
  text-shadow: none;
  color: var(--hr-ink);
}
body[data-harmonia] .ha-badge > button small {
  display: none;
}
body[data-harmonia] .ha-badge > button .ha-orb {
  width: 24px;
  height: 24px;
  background: conic-gradient(var(--hr-ruby) var(--arc, 0%), var(--hr-edge2) 0);
  color: var(--hr-ruby);
}
body[data-harmonia] .ha-badge > button .ha-orb::before {
  background: var(--hr-milk);
}
body[data-harmonia] .ha-badge .ha-orb svg {
  width: 16px;
  height: 16px;
}
body[data-harmonia] .wx-timecard {
  display: flex;
  width: 100%;
  background: linear-gradient(100deg, #061228db, #0b213969 65%, #11335514), var(--wx-sky);
  background-size: 100% 100%;
  background-position: center;
  min-height: 95px;
  justify-content: space-between;
  padding: 15px 13px 15px 16px;
  text-align: left;
  position: relative;
  overflow: hidden;
  color: white;
  border-radius: 18px 18px 0 0;
}
body[data-harmonia] .wx-timecard i {
  display: none;
}
body[data-harmonia] .wx-timecard > span {
  overflow: hidden;
  min-width: 0;
  flex: 1;
}
body[data-harmonia] .wx-timecard .wx-sundial {
  display: flex;
  gap: 10px;
  align-items: baseline;
}
body[data-harmonia] .wx-sundial time {
  font: 460 28px/1.4 var(--ha-font);
  font-variant-numeric: tabular-nums;
  letter-spacing: 0.02em;
}
body[data-harmonia] .wx-sundial b {
  font: 540 13px var(--ha-font);
  letter-spacing: 0.16em;
}
body[data-harmonia] .wx-timecard svg {
  transition: transform 0.2s;
}
body[data-harmonia] .wx-timecard:hover svg {
  transform: translateX(3px);
}
body[data-harmonia] .wx-weather {
  display: block;
  font-size: 12px;
  line-height: 1.7;
  color: #ffffffed;
  overflow: hidden;
  text-overflow: ellipsis;
  text-shadow: 0 1px 4px #0005;
}
body[data-harmonia] .hr-config .hr-post {
  height: 139px;
  align-items: center;
  position: relative;
  isolation: isolate;
  background: linear-gradient(104deg, #021730bd 2%, #14203717 80%), var(--wx-sky);
  background-size: 100% 100%;
  border-radius: 18px;
}
body[data-harmonia] .hr-config .hr-post .wx-sunset {
  display: none;
}
body[data-harmonia] .hr-config .hr-post h2 {
  margin: 7px 0 5px;
  display: flex;
  align-items: baseline;
  gap: 15px;
}
body[data-harmonia] .hr-config .hr-post h2 span {
  font: 600 24px/1.3 var(--ha-font);
  color: white;
}
body[data-harmonia] .hr-config .hr-post h2 time {
  font-variant-numeric: tabular-nums;
  font-size: 28px;
  letter-spacing: 0.01em;
}
body[data-harmonia] .wx-caption {
  font-size: 12px;
  letter-spacing: 0.1em;
}
body[data-harmonia] .wx-hours {
  padding: 15px 15px 10px;
  background: var(--hr-milk);
  margin: 10px 0;
  border-radius: 17px;
  box-shadow: var(--hr-drop);
}
body[data-harmonia] .wx-heading {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}
body[data-harmonia] .wx-heading strong {
  font-weight: 550;
  font-size: 15px;
}
body[data-harmonia] .wx-hours .wx-local {
  background: var(--hr-soft);
  font-size: 12px;
  border-radius: 14px;
  color: var(--hr-dim);
  padding: 5px 12px;
}
body[data-harmonia] .wx-hours button[aria-pressed='true'] {
  color: var(--hr-ruby);
  background: var(--hr-tint);
}
body[data-harmonia] .wx-hours input {
  appearance: none;
  display: block;
  width: 100%;
  margin: 0;
  cursor: pointer;
  outline-offset: 3px;
  background: transparent;
  height: 24px;
}
body[data-harmonia] .wx-hours input::-webkit-slider-runnable-track {
  width: 100%;
  height: 10px;
  border-radius: 8px;
  background: linear-gradient(
    90deg,
    #11243e 0%,
    #6d7fa7 19%,
    #f4996b 26%,
    #fadb9e 31%,
    #97c2ec 49%,
    #add4e4 61%,
    #ed9975 72%,
    #cb6075 77%,
    #514d82 83%,
    #102540 100%
  );
}
body[data-harmonia] .wx-hours input::-webkit-slider-thumb {
  appearance: none;
  background: white;
  border: 1px solid #16283924;
  width: 21px;
  height: 21px;
  margin-top: -5.5px;
  border-radius: 50%;
  box-shadow: 0 1px 4px #16294552;
}
body[data-harmonia] .wx-shifts,
.wx-pages {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
body[data-harmonia] .wx-shifts button {
  font-size: 13px;
  line-height: 1.75;
  padding: 2px 9px;
  border-radius: 12px;
  color: var(--hr-dim);
}
body[data-harmonia] .wx-shifts button:hover {
  background: var(--hr-soft);
  color: var(--hr-ruby);
}
body[data-harmonia] .hr-swatches {
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 9px;
}
body[data-harmonia] .hr-config .hr-sample[data-hr='mist'] i {
  background: var(--wx-sky);
  background-size: 100% 100%;
}
body[data-harmonia] .hr-config .hr-sample[data-hr='alpine'] i {
  background-image: var(--hr-view);
}
body[data-harmonia] .wx-pages {
  justify-content: center;
  margin: 10px 0;
  gap: 16px;
  font-size: 13px;
}
body[data-harmonia] .wx-carry:not([hidden]) {
  display: flex;
  align-items: center;
  gap: 7px;
  position: fixed;
  z-index: 9999;
  cursor: pointer;
  background: var(--hr-ink);
  color: var(--wx-face);
  border: 0;
  box-shadow: var(--hr-tray);
  padding: 9px 16px;
  border-radius: 21px;
  font-size: 13px;
}
body[data-harmonia] .ha-sheet[data-screen='wall'] .ha-period {
  gap: 4px;
  flex-wrap: wrap;
}
body[data-harmonia] .ha-sheet[data-screen='wall'] .ha-period button {
  padding-inline: 12px;
}
@container ha-side (max-width:220px) {
  body[data-harmonia] .wx-timecard {
    min-height: 60px;
    padding: 6px 10px;
  }
  body[data-harmonia] .wx-weather,
  body[data-harmonia] .wx-timecard svg {
    display: none;
  }
  body[data-harmonia] .wx-timecard time {
    font-size: 21px;
  }
  body[data-harmonia] .ha-badge > button {
    padding: 6px;
    justify-content: space-between;
  }
  body[data-harmonia] .ha-badge > button strong {
    font-size: 12px;
  }
}
@media (max-height: 670px) {
  body[data-harmonia] .wx-timecard {
    min-height: 58px;
    padding-block: 8px;
  }
  body[data-harmonia] .wx-weather {
    display: none;
  }
}
@media (prefers-reduced-motion: reduce) {
  body[data-harmonia] [data-slot='main.conversation'] > [data-phase='active']::before {
    transition: none;
  }
}

body[data-harmonia] .hr-config button.hr-sample {
  min-width: 0;
}
body[data-harmonia] .hr-config .hr-sample i {
  min-height: 38px;
  max-width: 100%;
  flex-shrink: 1;
}
@container hr-options (max-width:305px) {
  body[data-harmonia] .hr-swatches {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  body[data-harmonia] .wx-shifts button {
    padding-inline: 3px;
  }
  body[data-harmonia] .wx-heading strong {
    font-size: 14px;
  }
  body[data-harmonia] .wx-hours {
    padding: 10px;
  }
}
@media (max-width: 720px) {
  body[data-harmonia] [data-phase='active'] [data-hr-page]::before {
    -webkit-mask: none;
  }
  body[data-harmonia][data-wx-orb='moon'] [data-phase='active'] [data-hr-page]::before {
    background: var(--wx-vellum);
  }
}
body[data-harmonia] dialog.ha-sheet[data-screen='qr'] {
  background:
    linear-gradient(165deg, var(--wx-vellum) 29%, var(--wx-light)),
    var(--wx-mountain) right bottom/auto 44% no-repeat,
    var(--wx-face);
}
body[data-harmonia] dialog.ha-sheet[data-screen='qr'] .ha-primary {
  background: linear-gradient(115deg, #9e0828, #ca1b34);
  color: white;
}
body[data-harmonia] .ha-sheet[data-screen='qr'] .ha-code {
  position: relative;
}
body[data-harmonia] .ha-sheet[data-screen='qr'] .ha-line {
  justify-content: center;
}
body[data-harmonia] .ha-sheet[data-screen='qr'] .ha-code canvas {
  box-shadow: var(--wx-shade);
  border: 5px solid white;
}
body[data-harmonia] .ha-sheet[data-screen='qr'] .ha-placeholder {
  color: var(--hr-dim);
}
@media (prefers-reduced-motion: reduce) {
  body[data-harmonia] :is(.ha-badge, .wx-timecard svg, [data-session-panel]),
  body[data-harmonia] [data-hr-page]::before {
    transition: none;
  }
}
`,flower:'<svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" width="26" height="26" fill="currentColor"><path d="M2 19.5a14.5 14.5 0 1 1 28-.4c-3.1-1.7-5.7-4.1-8.5-7.3L13 20.1 9 16zM3.3 22.1 9 19.6l3.9 3.7 8.6-8.1c2.4 2.8 5.2 5 7.5 6.4A14.5 14.5 0 0 1 3.3 22.1Z"/><circle fill="#fff" cx="12.8" cy="10.4" r="3.5"/></svg>',mist:"media/mist.webp",stars:"media/stars.webp",localEdition:!1,hasFonts:!1};var Hd={landscape:"M4.5 3.5h15a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2h-15a2 2 0 0 1-2-2v-13a2 2 0 0 1 2-2M3 17l6-7 6 7m-1.4-1.9L17 11l4.3 5M16 7.8a1 1 0 1 1-2 0 1 1 0 1 1 2 0",back:"M14 5l-7 7 7 7",next:"M9 5l7 7-7 7",x:"M6 6l12 12M6 18L18 6",up:"M5 12l7-7 7 7M12 6v14",layers:"M2 7.5L12 3l10 4.5L12 12zM2 12l10 4.5L22 12M2 16.5 12 21l10-4.5",sun:"M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0zM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5 19 19M5 19l1.5-1.5M17.5 6.5 19 5",moon:"M20.8 14.4A9.3 9.3 0 0 1 9.6 3.2a9.1 9.1 0 1 0 11.2 11.2z",focus:"M3 9V6a3 3 0 0 1 3-3h3m6 0h3a3 3 0 0 1 3 3v3m0 6v3a3 3 0 0 1-3 3h-3m-6 0H6a3 3 0 0 1-3-3v-3m13-3a4 4 0 1 1-8 0 4 4 0 1 1 8 0z",chip:"M6 5h12a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zM9 9h6v6H9zM9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3",phone:"M8 2.5h8a2 2 0 0 1 2 2v15a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-15a2 2 0 0 1 2-2ZM10 18.5h4",qr:"M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zm11 0h3v3h-3zM21 14v7h-7",lens:"M8 6l2-3h4l2 3h4a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z M16.45 12.8a4.45 4.45 0 1 1-8.9 0 4.45 4.45 0 0 1 8.9 0",reset:"M4 10a8.4 8.4 0 1 1 1.9 7.56M4 4v6h5.6",flip:"M8 8.9V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v5M8 13v7a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-3.7M4.5 9.5c-6.8 3.9 4.6 6.2 11 5 6.2-.7 8.4-3.4 4-5.3m-.3 4.8L16 15l2.6 2.8",star:"M10 3Q9 11 2 12q7 1 8 9 1-8 8-9-7-1-8-9zM19 2v6m-3-3h6",time:"M20.5 12a8.5 8.5 0 1 1-17 0 8.5 8.5 0 1 1 17 0M12 7v5l3.5 2.5",pin:"M10 3h9v3l-2 .9v4l2 3v1H5v-1l2-3v-4L5 6V3h5zM12 15v7",check:"M4 12l5 5L20 6",info:"M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 11v5m0-9v.6",plus:"M12 5v14M5 12h14",minus:"M5 12h14",save:"M12 3v12m-4-4 4 4 4-4M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4",play:"M7 4L20 12 7 20z",pause:"M8 5v14M16 5v14",copy:"M9 8h11v13H9zM15 5V3H4v13h2",album:"M4 5h16q1 0 1 1v12q0 1-1 1H4q-1 0-1-1V6q0-1 1-1zM3 17l6-7 5 6 2-3 5 5M17 9a1 1 0 1 1-2 0 1 1 0 1 1 2 0",spin:"M14.4 8a6.5 6.5 0 1 0 3.4 7M2.2 14.9Q16 17 22 7.5l-4 .1M22 7.5l-.5 4"},we=(i,t=19)=>i?'<svg width="'+t+'" height="'+t+'" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+Hd[i]+'"/></svg>':"",xe=(i,t,e,n=e,r="")=>'<button type="button" data-ha="'+i+'" class="ha-btn '+r+'" title="'+n+'" aria-label="'+n+'">'+we(t)+(e?"<span>"+e+"</span>":"")+"</button>",Eo=[["随手记",[["理清语音速记","把下面的口述整理成一份手机备忘录。先给一个我能搜索到的标题，再分「已经确定」「下一步」「待确认」。保留原有称呼、日期和数字，漏听或含混处用问号标出。"],["出门前清单","从下面的行程中提取时间、地点、要带的东西和联系事项。按出发前、到达后、返程排列，用短行复选框排版，最后给一段能放进随行码的 100 字以内版本。"],["会后发给同事","把会议记录改写成适合发在工作群的短消息，先写需要大家回应的事。仅列明确约定的负责人和截止日期。原文未定的地方保留待确认，控制在 180 字内。"],["缩成随行码","将下文精简为手机扫码可带走的文本，控制在 120 个汉字以内。保留关键数字、时间和必要的操作顺序，删去私人信息和冗余语气，不添加背景说明。"]]],["影像",[["街拍路线","根据我给的地点、时长与光线条件，为手机街拍安排 5 个镜头。每个镜头写清站位、构图、焦段选择和要等的瞬间。涉及具体机型时先确认支持的镜头，留意行人隐私。"],["读一张照片","观察我附上的照片，按光线、视觉焦点和容易分心的边缘依次说出你实际看见的细节。给三种能在手机相册实现的裁切建议。没收到照片时先提醒我附图。"],["相册成片","把下面的素材排成 20 秒竖屏短片，按秒列出选片、切点、字幕和环境声。以一个动作或一道光衔接头尾。素材中缺少的画面单列为补拍清单。"]]],["鸿蒙开发",[["折叠屏布局","请审阅这段 ArkUI 布局。先确认目标 SDK 与窗口尺寸，再给单栏、双栏和折叠态的主要信息层级，指出状态丢失、焦点跳转及文本裁切的风险。给出最小 ArkTS 改动与验证步骤，未经核对的 API 明确标注。"],["服务卡片","围绕我描述的日常任务设计一张鸿蒙桌面服务卡片。确定一眼要读到的那一个数值或状态，再写小号和中号布局、轻触后的去向、更新策略、离线状态与隐私处理。请依据指定 SDK 的官方文档核实限制。"],["ArkTS 排错","下面是报错、目标 SDK 和最小代码。请从第一条有效报错定位原因，列出能验证判断的最小改动，给出修改后的代码和回归检查。缺失信息先列问题，不虚构运行结果。"],["无障碍走查","检查下面的鸿蒙页面，逐一走查屏幕朗读顺序、放大字体、深浅色对比、手势替代、减少动效和键盘焦点。每个问题给出复现步骤、影响和修复办法。"]]]];function cc(i,t){let e=document.createElement("button");e.className="wx-carry",e.type="button",e.hidden=!0,e.innerHTML=we("qr",16)+"<span>带到手机</span>",e.setAttribute("aria-label","将选中文字带到手机"),i.append(e);let n=()=>{e.hidden=!0},r=()=>{if(i.dataset.wxSelect!=="on"||document.querySelector("dialog[open],[role=dialog][aria-modal=true]"))return;let h=window.getSelection();if(!h||h.isCollapsed||h.rangeCount!==1)return;let d=h.getRangeAt(0),u=d.commonAncestorContainer,f=u.nodeType===1?u:u.parentElement;if(!(!f?.closest("[data-phase=active] [data-chat-flow]")||f.closest('input,textarea,[contenteditable="true"]')))return d},a;function s(){if(clearTimeout(a),!r()){n();return}a=setTimeout(()=>{let h=r();if(!h)return n();let d=h.getBoundingClientRect();if(d.bottom<0||d.top>innerHeight)return n();e.hidden=!1;let u=e.offsetWidth,f=e.offsetHeight,g=d.top>f+14?d.top-f-7:Math.min(innerHeight-f-10,d.bottom+7);e.style.left=Math.max(6,Math.min(innerWidth-u-8,d.right-u))+"px",e.style.top=Math.max(5,g)+"px"},180)}let o=()=>{clearTimeout(a),n()},l=h=>{h.key==="Escape"&&o()};e.onmousedown=h=>h.preventDefault(),e.onclick=()=>{let h=r();o(),h&&t(window.getSelection().toString())};let c=[["selectionchange",s],["keydown",l],["scroll",o]];for(let[h,d]of c)document.addEventListener(h,d,!0);return window.addEventListener("resize",o),()=>{o(),e.remove();for(let[h,d]of c)document.removeEventListener(h,d,!0);window.removeEventListener("resize",o)}}function hc(i,t){let e=!1,n=!1,r=0,a=0;function s(){let u=e?"full":n&&t().autoRead?"soft":"off";i.dataset.wxRead=u;for(let f of document.querySelectorAll(".hr-tools [data-wx-focus]"))f.setAttribute("aria-pressed",String(e)),f.title=e?"退出沉浸阅读 · Esc":"沉浸阅读",f.setAttribute("aria-label",e?"退出沉浸阅读":"沉浸阅读")}function o(){clearTimeout(r),n=!1,a=0,s()}function l(){e=!e,o()}let c=u=>{if(!(!t().autoRead||e||!u.isTrusted||!u.target?.closest?.("[data-hr-page]"))){if(u.type==="wheel"){if(u.ctrlKey||Math.abs(u.deltaY)<2)return;a+=Math.abs(u.deltaY)}else if(u.type==="touchmove")a+=65;else if(["PageUp","PageDown"].includes(u.key))a+=150;else return;clearTimeout(r),a>=110&&!n&&(n=!0,s()),r=setTimeout(o,a<110?800:9500)}};function h(u){u.key==="Escape"&&!u.defaultPrevented&&!u.isComposing&&!document.querySelector("dialog[open],[role=dialog][aria-modal=true],[role=menu]")&&(e?l():n&&o())}let d=["wheel","touchmove","keydown"];for(let u of d)document.addEventListener(u,c,{capture:!0,passive:!0});return window.addEventListener("keydown",h),s(),{render:s,toggle:l,reset(){e=!1,o()},destroy(){clearTimeout(r);for(let u of d)document.removeEventListener(u,c,!0);window.removeEventListener("keydown",h),delete i.dataset.wxRead}}}var dc=new TextEncoder;function uc(i,t=480){if(!Number.isSafeInteger(t)||t<4)throw RangeError("invalid page size");let e=[],n="",r=0,a=typeof Intl.Segmenter=="function"?Array.from(new Intl.Segmenter("zh",{granularity:"grapheme"}).segment(i),o=>o.segment):Array.from(i);function s(o){let l=dc.encode(o).length;r+l>t&&(e.push(n),n="",r=0),n+=o,r+=l}for(let o of a)if(dc.encode(o).length>t)for(let l of o)s(l);else s(o);return n&&e.push(n),e}async function fc(i,t,e,n,r){let a=new Image;a.src=n,await a.decode();let s=document.createElement("canvas"),o=1080,l=86,c=68,h=s.getContext("2d"),d='"Harmonia Latin","Harmonia SC","HarmonyOS Sans SC","Microsoft YaHei UI",sans-serif',u="440 43px "+d;h.font=u;let f=[];for(let A of i.replace(/\r\n?/g,`
`).split(`
`)){let M=typeof Intl.Segmenter=="function"?Array.from(new Intl.Segmenter("zh",{granularity:"grapheme"}).segment(A),L=>L.segment):Array.from(A),I="";for(let L of M)I&&h.measureText(I+L).width>o-2*l&&(f.push(I),I=""),I+=L;f.push(I)}if(f.length>68)throw Error("too many lines");let g=Math.max(1450,f.length*c+680);s.width=o,s.height=g;let _=r?"#0b1c32":"#f8f8f6";h.fillStyle=_,h.fillRect(0,0,o,g);let m=1.03,p=g-a.height*m;h.drawImage(a,o-a.width*m,p,a.width*m,a.height*m);let C=h.createLinearGradient(0,p,0,g);return C.addColorStop(0,_),C.addColorStop(.38,_+"f8"),C.addColorStop(.59,_+"77"),C.addColorStop(.89,_+"00"),h.fillStyle=C,h.fillRect(0,p,o,g-p),h.fillStyle=r?"#ff967f":"#bd1830",h.beginPath(),h.arc(l+15,105,15,0,Math.PI*2),h.fill(),h.font="550 34px "+d,h.fillStyle=r?"#f6f8ff":"#253a53",h.fillText("万象之境    /    摘记",l+52,117),h.textAlign="right",h.font="420 30px "+d,h.fillText(new Date().toLocaleDateString("zh-CN")+(e>1?"     "+(t+1)+" / "+e:""),o-l,116),h.textAlign="left",h.font=u,h.fillStyle=r?"#f8f9ff":"#172831",f.forEach((A,M)=>h.fillText(A,l,260+M*c,o-2*l)),s.toDataURL("image/png")}var pc=["",""];function Gd(i){if(Uint8Array.fromBase64)return Uint8Array.fromBase64(i);let t=atob(i),e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n);return e}function mc(i){let t=!1,e=[];return pc[0]?(i.dataset.hrType="loading",Promise.all(pc.map(async(n,r)=>{let a=new Blob([Gd(n)]).stream().pipeThrough(new DecompressionStream("gzip")),s=await new Response(a).arrayBuffer();return await new FontFace(r?"Harmonia SC":"Harmonia Latin",s,{weight:"40 900",style:"normal",display:"swap"}).load()})).then(n=>{if(!t){for(let r of n)document.fonts.add(r),e.push(r);i.dataset.hrType="ready"}}).catch(()=>{t||(i.dataset.hrType="fallback")}),()=>{t=!0;for(let n of e)document.fonts.delete(n);delete i.dataset.hrType}):(i.dataset.hrType="system",()=>{delete i.dataset.hrType})}var Ao=[[0,"星河","万籁俱静，月在松间。",0,1],[290,"星河","天快亮了，远山先醒。",.03,.98],[355,"晨曦","第一缕光，落在松梢。",.75,.28],[430,"晨曦","云开了，正好出发。",.8,0],[570,"晴岚","云在流动，山在呼吸。",.12,0],[770,"晴岚","松下有风，云上有光。",.02,0],[955,"晴岚","把这一刻，留在山间。",.24,0],[1050,"晚照","山染了金，鹤正归来。",.99,.04],[1100,"晚照","落日很慢，慢慢写。",1,.42],[1160,"星河","一盏灯，一片星空。",.2,.92],[1290,"星河","万籁俱静，月在松间。",0,1],[1440,"星河","万籁俱静，月在松间。",0,1]];function gc(i){let t=e=>String(e).padStart(2,"0");return t(Math.floor(i/60))+":"+t(i%60)}function Wd(i){let t=Math.min(1439,Math.max(0,Math.floor(i))),e=Ao.findIndex(f=>f[0]>t)-1,n=Ao[e],r=Ao[e+1],a=(t-n[0])/(r[0]-n[0]),s=a*a*(3-2*a),o=f=>n[f]*(1-s)+r[f]*s,l=o(4),c=o(3),h=l>=.5,d=h?(t+330)%1440/655:(t-325)/785,u=Math.max(0,Math.sin(Math.PI*d));return{time:gc(t),label:n[1],quote:n[2],night:l,heat:c,moon:h,x:85.6+d*3.8,y:44-u*18.5}}var Xd=["mist","alpine","ribbon","paper"],di={mode:"mist",light:92,type:!0,loose:!1,minute:-1,autoRead:!0,selection:!0};function xc(i){let t=i||{};return{mode:Xd.includes(t.mode)?t.mode:di.mode,light:Number.isFinite(t.light)?Math.max(0,Math.min(100,Math.round(t.light))):di.light,type:t.type!==!1,loose:t.loose===!0,minute:Number.isInteger(t.minute)&&t.minute>=0&&t.minute<1440?t.minute:-1,autoRead:t.autoRead!==!1,selection:t.selection!==!1}}function vc(i,t){let e,n=!1;function r(){if(n)return;clearTimeout(e);let a=new Date,s=t(),o=a.getHours()*60+a.getMinutes(),l=s.minute<0?o:s.minute,c=Wd(l),h=(d,u)=>i.style.setProperty("--wx-"+d,u);h("heat",c.heat.toFixed(3)),h("night",c.night.toFixed(3)),h("x",c.x.toFixed(2)+"%"),h("y",c.y.toFixed(2)+"%"),i.dataset.wxOrb=c.moon?"moon":"sun";for(let d of document.querySelectorAll("[data-wx-clock]")){let u=d.dataset.wxClock,f={time:c.time,label:c.label,quote:c.quote,hint:s.minute<0?"随本地时间":"已定格",local:gc(o)}[u];f!==void 0&&d.textContent!==f&&(d.textContent=f)}for(let d of document.querySelectorAll(".hr-config input[data-wx-time]"))d.value=String(l),d.setAttribute("aria-valuetext",c.time+" "+c.label);document.hidden||(e=setTimeout(r,60040-a.getSeconds()*1e3-a.getMilliseconds()))}return document.addEventListener("visibilitychange",r),window.addEventListener("pageshow",r),{paint:r,destroy(){n=!0,clearTimeout(e),document.removeEventListener("visibilitychange",r),window.removeEventListener("pageshow",r),delete i.dataset.wxOrb;for(let a of["heat","night","x","y"])i.style.removeProperty("--wx-"+a)}}}var qd=[["mist","云海"],["alpine","雪谷"],["ribbon","赤练"],["paper","素笺"]],_c="harmonia.surface.v1",ui=di,Ni,Gn,Ma=()=>Ni?.paint();function Yd(){try{let i=localStorage.getItem(_c);if(i)return JSON.parse(i);let t=JSON.parse(localStorage.getItem("harmonia3.surface"));return t?{...t,mode:t.mode==="alpine"&&t.light===86?"mist":t.mode}:di}catch{return di}}function ba(i,t=!0){let e=ui=xc(i),n=document.body;if(n.dataset.hrMode=e.mode,n.dataset.hrFont=e.type?"os":"system",n.dataset.hrLines=e.loose?"loose":"normal",n.dataset.wxSelect=e.selection?"on":"off",n.style.setProperty("--hr-strength",e.light/100),t)try{localStorage.setItem(_c,JSON.stringify(e))}catch{}return Ni?.paint(),Gn?.render(),e}function yc(i){Ni=vc(i,()=>ui),Gn=hc(i,()=>ui),ba(Yd(),!1);let t=null,e,n,r,a,s=0,o=0,l=0,c=!1,h=()=>{if(!a)return;let p=Math.round(r.scrollTop-o);a.style.clipPath=s<70?"":"inset("+Math.max(0,p+6)+"px -2px max(0px, calc(100% - "+(p+s)+"px)) -2px)"},d=()=>{if(a&&(a.style.removeProperty("clip-path"),a=null),r?.removeEventListener("scroll",h),t){delete t.dataset.hrPage;for(let p of["left","width","foot"])t.style.removeProperty("--hr-"+p)}t&&Gn?.reset(),t=e=n=r=null};function u(){if(c||!t?.isConnected||!e?.isConnected)return;let p=t.getBoundingClientRect(),C=e.getBoundingClientRect(),A=n.getBoundingClientRect();if(p.width<150||C.width<50||p.height<175){delete t.dataset.hrPage,s=0,h();return}let M=Math.max(0,Math.min(23,C.left-p.left-5,p.right-C.right-5)),I={left:C.left-p.left-M,width:C.width+M*2,foot:Math.min(p.height*.72,Math.max(0,p.bottom-A.top+9))};for(let L in I){let S=Math.round(I[L])+"px";t.style.getPropertyValue("--hr-"+L)!==S&&t.style.setProperty("--hr-"+L,S)}a&&(o=a.getBoundingClientRect().top-p.top+r.scrollTop,s=Math.round(A.top-p.top-10),h()),t.dataset.hrPage=""}let f=new ResizeObserver(u);function g(){if(l=0,c)return;let p=document.querySelector('[data-slot="main.conversation"]>[data-phase="active"] [data-conversation-content][data-conversation-variant="main"]'),C=p?.querySelector("[data-chat-flow]:not([data-step-process-content])"),A=p?.querySelector("[data-composer-seat]"),M=p?.querySelector("[data-conversation-scroll]");if(!p||!C||!A||!M){f.disconnect(),d();return}if(t!==p||e!==C||n!==A||r!==M){f.disconnect(),d(),t=p,e=C,n=A,r=M,C.parentElement?.parentElement?.hasAttribute("data-conversation-overscroll")&&!C.parentElement.style.clipPath&&(a=C.parentElement,r.addEventListener("scroll",h,{passive:!0}));for(let I of[t,e,n,r,e.parentElement])f.observe(I)}u()}let _=()=>{!l&&!c&&(l=requestAnimationFrame(g))},m=new MutationObserver(p=>{if(e?.isConnected&&n?.isConnected&&t?.isConnected){p.some(C=>C.type==="attributes"&&C.target.contains(t))&&_();return}(t||p.some(C=>C.addedNodes.length||C.type==="attributes"))&&_()});return i.hasAttribute("data-ha-offline")||(m.observe(document.querySelector("#root")||i,{subtree:!0,childList:!0,attributes:!0,attributeFilter:["data-phase","data-content-phase"]}),window.addEventListener("resize",_),_()),()=>{c=!0,Ni.destroy(),Gn.destroy(),Gn=Ni=null,delete i.dataset.wxSelect,f.disconnect(),m.disconnect(),window.removeEventListener("resize",_),cancelAnimationFrame(l),d(),delete i.dataset.hrMode,delete i.dataset.hrFont,delete i.dataset.hrLines,i.style.removeProperty("--hr-strength")}}function Co(i){let t=(o,l,c="")=>'<button class="'+c+'" type="button" data-hr="'+o+'" aria-pressed="false">'+l+"</button>",e=(o,l,c)=>'<div class="hr-option"><div><strong>'+o+"</strong><small>"+l+"</small></div>"+t(c,"<i></i>","hr-switch")+"</div>";i.innerHTML='<div class="hr-config"><div class="hr-post"><div class="wx-sunset"><i></i></div><div><div class="wx-caption">万象之境　1.0</div><h2><span data-wx-clock="label"></span> <time data-wx-clock="time"></time></h2><span data-wx-clock="quote"></span></div></div><div class="wx-hours"><div class="wx-heading"><strong>山间时光</strong>'+t("local","随本地时间","wx-local")+'</div><input aria-label="定格山间时光" type="range" data-wx-time min="0" max="1439" step="1"><div class="wx-shifts">'+[[385,"晨曦"],[680,"晴岚"],[1070,"晚照"],[1320,"星河"]].map(([o,l])=>t("at"+o,l)).join("")+'</div></div><div class="hr-label"><h3>对话底图</h3><button type="button" data-hr="reset">恢复默认</button></div><div class="hr-swatches">'+qd.map(([o,l])=>t(o,"<i>"+we("check",14)+"</i><span>"+l+"</span>","hr-sample")).join("")+'</div><div class="hr-options"><label class="hr-option hr-range"><strong>底图浓度</strong><input type="range" aria-label="底图浓度" min="0" max="100" step="1"><output></output></label></div><div class="hr-options">'+e("滚动时淡出山景","停下来片刻，山色会慢慢回来","autoRead")+e("选文带到手机","选中对话文字后显示随行码入口","selection")+e("鸿蒙字体","HarmonyOS Sans　·　保留代码等宽字形","type")+e("舒展行距","加大回复的段落行距，方便阅读长文","loose")+'</div><p class="hr-notice">'+(ya?"本主题使用 HarmonyOS Sans 字体。<span>© 2021 Huawei Device Co., Ltd.</span>":"此构建仅调用系统已安装字体。")+"</p></div>";let n=i.firstElementChild,r=n.querySelector(".hr-range input"),a=n.querySelector("[data-wx-time]"),s=o=>{for(let l of n.querySelectorAll("[aria-pressed]")){let c=l.dataset.hr;l.setAttribute("aria-pressed",String(o.mode===c||o[c]===!0||c==="local"&&o.minute<0||c==="at"+o.minute)),l.classList.contains("hr-switch")&&l.setAttribute("aria-label",l.parentNode.querySelector("strong").textContent)}r.disabled=o.mode==="paper",r.value=o.light,r.style.setProperty("--position",o.light+"%"),n.querySelector("output").value=o.mode==="paper"?"—":o.light+"%",n.dataset.mode=o.mode};return s(ui),Ni?.paint(),n.onclick=o=>{let l=o.target.closest("[data-hr]")?.dataset.hr;if(!l)return;let c={...ui};l==="reset"?(c=di,Gn?.reset()):l==="local"?c.minute=-1:l.startsWith("at")?(c.minute=+l.slice(2),c.mode="mist"):l==="autoRead"||l==="selection"||l==="type"||l==="loose"?c[l]=!c[l]:c.mode=l,s(ba(c))},a.oninput=()=>s(ba({...ui,minute:+a.value,mode:"mist"})),r.oninput=()=>s(ba({...ui,light:+r.value})),()=>{n.remove()}}function bc(i,t,e){function n(){let s=i.useRef(null);return i.useLayoutEffect(()=>{if(s.current)return Co(s.current)},[]),i.createElement("div",{ref:s,className:"hr-native"})}function r({size:s=18}){return i.createElement("span",{"aria-hidden":!0,dangerouslySetInnerHTML:{__html:we("landscape",s)}})}function a(){let[s,o]=i.useState(()=>document.body.hasAttribute("data-ds-dark-theme"));return i.useLayoutEffect(()=>{let l=()=>o(document.body.hasAttribute("data-ds-dark-theme")),c=new MutationObserver(l);return c.observe(document.body,{attributes:!0,attributeFilter:["data-ds-dark-theme"]}),Gn?.render(),l(),()=>c.disconnect()},[]),i.createElement("span",{className:"hr-tools"},...[["focus","沉浸阅读",()=>Gn?.toggle()],["landscape","万象外观",()=>t("room")],[s?"sun":"moon",s?"切换浅色":"切换深色",()=>e(s?"light":"dark")]].map(([l,c,h])=>i.createElement("button",{type:"button",key:l,"data-wx-focus":l==="focus"?"":void 0,title:c,"aria-label":c,onClick:h,dangerouslySetInnerHTML:{__html:we(l,17)}})))}return{Config:n,Landscape:r,Tools:a}}var Yc=0,ml=1,Zc=2;var gl=1,$c=2,wn=3,Fn=0,ze=1,Sn=2,kn=0,vi=1,xl=2,vl=3,_l=4,Jc=5,jn=100,Kc=101,jc=102,Qc=103,th=104,eh=200,nh=201,ih=202,rh=203,Xa=204,qa=205,ah=206,sh=207,oh=208,lh=209,ch=210,hh=211,dh=212,uh=213,fh=214,ys=0,bs=1,Ms=2,_i=3,ws=4,Ss=5,Ts=6,Es=7,yl=0,ph=1,mh=2,zn=0,gh=1,xh=2,vh=3,_h=4,yh=5,bh=6,Mh=7;var bl=300,Ai=301,Ci=302,ar=303,As=304,sa=306,Ya=1e3,Kn=1001,Za=1002,Xe=1003,wh=1004;var oa=1005;var pn=1006,Cs=1007;var ri=1008;var vn=1009,Ml=1010,wl=1011,sr=1012,Rs=1013,ai=1014,on=1015,or=1016,Is=1017,Ps=1018,lr=1020,Sl=35902,Tl=35899,El=1021,Al=1022,Ye=1023,$i=1026,cr=1027,Cl=1028,Ls=1029,Rl=1030,Ds=1031;var Us=1033,la=33776,ca=33777,ha=33778,da=33779,Ns=35840,Fs=35841,Os=35842,Bs=35843,ks=36196,zs=37492,Vs=37496,Hs=37808,Gs=37809,Ws=37810,Xs=37811,qs=37812,Ys=37813,Zs=37814,$s=37815,Js=37816,Ks=37817,js=37818,Qs=37819,to=37820,eo=37821,no=36492,io=36494,ro=36495,ao=36283,so=36284,oo=36285,lo=36286;var Cr=2300,$a=2301,Wa=2302,nl=2400,il=2401,rl=2402;var Sh=3200,Th=3201;var Il=0,Eh=1,Vn="",Fe="srgb",yi="srgb-linear",Rr="linear",oe="srgb";var xi=7680;var al=519,Ah=512,Ch=513,Rh=514,Pl=515,Ih=516,Ph=517,Lh=518,Dh=519,sl=35044;var Ll="300 es",fn=2e3,Ir=2001;var On=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let r=n[t];if(r!==void 0){let a=r.indexOf(e);a!==-1&&r.splice(a,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let r=n.slice(0);for(let a=0,s=r.length;a<s;a++)r[a].call(this,t);t.target=null}}},Re=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ro=Math.PI/180,Ja=180/Math.PI;function hr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Re[i&255]+Re[i>>8&255]+Re[i>>16&255]+Re[i>>24&255]+"-"+Re[t&255]+Re[t>>8&255]+"-"+Re[t>>16&15|64]+Re[t>>24&255]+"-"+Re[e&63|128]+Re[e>>8&255]+"-"+Re[e>>16&255]+Re[e>>24&255]+Re[n&255]+Re[n>>8&255]+Re[n>>16&255]+Re[n>>24&255]).toLowerCase()}function ne(i,t,e){return Math.max(t,Math.min(e,i))}function Zd(i,t){return(i%t+t)%t}function Io(i,t,e){return(1-e)*i+e*t}function yr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ge(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ct=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),r=Math.sin(e),a=this.x-t.x,s=this.y-t.y;return this.x=a*n-s*r+t.x,this.y=a*r+s*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Bn=class{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,a,s,o){let l=n[r+0],c=n[r+1],h=n[r+2],d=n[r+3],u=a[s+0],f=a[s+1],g=a[s+2],_=a[s+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(o===1){t[e+0]=u,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(d!==_||l!==u||c!==f||h!==g){let m=1-o,p=l*u+c*f+h*g+d*_,C=p>=0?1:-1,A=1-p*p;if(A>Number.EPSILON){let I=Math.sqrt(A),L=Math.atan2(I,p*C);m=Math.sin(m*L)/I,o=Math.sin(o*L)/I}let M=o*C;if(l=l*m+u*M,c=c*m+f*M,h=h*m+g*M,d=d*m+_*M,m===1-o){let I=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=I,c*=I,h*=I,d*=I}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,r,a,s){let o=n[r],l=n[r+1],c=n[r+2],h=n[r+3],d=a[s],u=a[s+1],f=a[s+2],g=a[s+3];return t[e]=o*g+h*d+l*f-c*u,t[e+1]=l*g+h*u+c*d-o*f,t[e+2]=c*g+h*f+o*u-l*d,t[e+3]=h*g-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,r=t._y,a=t._z,s=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(r/2),d=o(a/2),u=l(n/2),f=l(r/2),g=l(a/2);switch(s){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],r=e[4],a=e[8],s=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(a-c)*f,this._z=(s-r)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(r+s)/f,this._z=(a+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(a-c)/f,this._x=(r+s)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(s-r)/f,this._x=(a+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ne(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,r=t._y,a=t._z,s=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+s*o+r*c-a*l,this._y=r*h+s*l+a*o-n*c,this._z=a*h+s*c+n*l-r*o,this._w=s*h-n*o-r*l-a*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,r=this._y,a=this._z,s=this._w,o=s*t._w+n*t._x+r*t._y+a*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=s,this._x=n,this._y=r,this._z=a,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-e;return this._w=f*s+e*this._w,this._x=f*n+e*this._x,this._y=f*r+e*this._y,this._z=f*a+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=s*d+this._w*u,this._x=n*d+this._x*u,this._y=r*d+this._y*u,this._z=a*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Mc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Mc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,r=this.z,a=t.elements;return this.x=a[0]*e+a[3]*n+a[6]*r,this.y=a[1]*e+a[4]*n+a[7]*r,this.z=a[2]*e+a[5]*n+a[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,a=t.elements,s=1/(a[3]*e+a[7]*n+a[11]*r+a[15]);return this.x=(a[0]*e+a[4]*n+a[8]*r+a[12])*s,this.y=(a[1]*e+a[5]*n+a[9]*r+a[13])*s,this.z=(a[2]*e+a[6]*n+a[10]*r+a[14])*s,this}applyQuaternion(t){let e=this.x,n=this.y,r=this.z,a=t.x,s=t.y,o=t.z,l=t.w,c=2*(s*r-o*n),h=2*(o*e-a*r),d=2*(a*n-s*e);return this.x=e+l*c+s*d-o*h,this.y=n+l*h+o*c-a*d,this.z=r+l*d+a*h-s*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,r=this.z,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*r,this.y=a[1]*e+a[5]*n+a[9]*r,this.z=a[2]*e+a[6]*n+a[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,r=t.y,a=t.z,s=e.x,o=e.y,l=e.z;return this.x=r*l-a*o,this.y=a*s-n*l,this.z=n*o-r*s,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Po.copy(this).projectOnVector(t),this.sub(Po)}reflect(t){return this.sub(Po.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Po=new G,Mc=new Bn,jt=class i{constructor(t,e,n,r,a,s,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,a,s,o,l,c)}set(t,e,n,r,a,s,o,l,c){let h=this.elements;return h[0]=t,h[1]=r,h[2]=o,h[3]=e,h[4]=a,h[5]=l,h[6]=n,h[7]=s,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,a=this.elements,s=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],g=n[8],_=r[0],m=r[3],p=r[6],C=r[1],A=r[4],M=r[7],I=r[2],L=r[5],S=r[8];return a[0]=s*_+o*C+l*I,a[3]=s*m+o*A+l*L,a[6]=s*p+o*M+l*S,a[1]=c*_+h*C+d*I,a[4]=c*m+h*A+d*L,a[7]=c*p+h*M+d*S,a[2]=u*_+f*C+g*I,a[5]=u*m+f*A+g*L,a[8]=u*p+f*M+g*S,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],r=t[2],a=t[3],s=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*s*h-e*o*c-n*a*h+n*o*l+r*a*c-r*s*l}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],a=t[3],s=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*s-o*c,u=o*l-h*a,f=c*a-s*l,g=e*d+n*u+r*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=d*_,t[1]=(r*c-h*n)*_,t[2]=(o*n-r*s)*_,t[3]=u*_,t[4]=(h*e-r*l)*_,t[5]=(r*a-o*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(s*e-n*a)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,a,s,o){let l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*s+c*o)+s+t,-r*c,r*l,-r*(-c*s+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Lo.makeScale(t,e)),this}rotate(t){return this.premultiply(Lo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Lo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Lo=new jt;function Dl(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Pr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Uh(){let i=Pr("canvas");return i.style.display="block",i}var wc={};function Ji(i){i in wc||(wc[i]=!0,console.warn(i))}function Nh(i,t,e){return new Promise(function(n,r){function a(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:n()}}setTimeout(a,e)})}var Sc=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Tc=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $d(){let i={enabled:!0,workingColorSpace:yi,spaces:{},convert:function(r,a,s){return this.enabled===!1||a===s||!a||!s||(this.spaces[a].transfer===oe&&(r.r=Nn(r.r),r.g=Nn(r.g),r.b=Nn(r.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[a].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===oe&&(r.r=Zi(r.r),r.g=Zi(r.g),r.b=Zi(r.b))),r},workingToColorSpace:function(r,a){return this.convert(r,this.workingColorSpace,a)},colorSpaceToWorking:function(r,a){return this.convert(r,a,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Vn?Rr:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,a=this.workingColorSpace){return r.fromArray(this.spaces[a].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,a,s){return r.copy(this.spaces[a].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,a){return Ji("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,a)},toWorkingColorSpace:function(r,a){return Ji("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,a)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[yi]:{primaries:t,whitePoint:n,transfer:Rr,toXYZ:Sc,fromXYZ:Tc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Fe},outputColorSpaceConfig:{drawingBufferColorSpace:Fe}},[Fe]:{primaries:t,whitePoint:n,transfer:oe,toXYZ:Sc,fromXYZ:Tc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Fe}}}),i}var ae=$d();function Nn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Zi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Fi,Ka=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Fi===void 0&&(Fi=Pr("canvas")),Fi.width=t.width,Fi.height=t.height;let r=Fi.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),n=Fi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Pr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let r=n.getImageData(0,0,t.width,t.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=Nn(a[s]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Nn(e[n]/255)*255):e[n]=Nn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Jd=0,Ki=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=hr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,o=r.length;s<o;s++)r[s].isDataTexture?a.push(Do(r[s].image)):a.push(Do(r[s]))}else a=Do(r);n.url=a}return e||(t.images[this.uuid]=n),n}};function Do(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ka.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Kd=0,Uo=new G,Be=class i extends On{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Kn,r=Kn,a=pn,s=ri,o=Ye,l=vn,c=i.DEFAULT_ANISOTROPY,h=Vn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=hr(),this.name="",this.source=new Ki(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=a,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ct(0,0),this.repeat=new Ct(1,1),this.center=new Ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Uo).x}get height(){return this.source.getSize(Uo).y}get depth(){return this.source.getSize(Uo).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==bl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ya:t.x=t.x-Math.floor(t.x);break;case Kn:t.x=t.x<0?0:1;break;case Za:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ya:t.y=t.y-Math.floor(t.y);break;case Kn:t.y=t.y<0?0:1;break;case Za:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Be.DEFAULT_IMAGE=null;Be.DEFAULT_MAPPING=bl;Be.DEFAULT_ANISOTROPY=1;var _e=class i{constructor(t=0,e=0,n=0,r=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,a=this.w,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r+s[12]*a,this.y=s[1]*e+s[5]*n+s[9]*r+s[13]*a,this.z=s[2]*e+s[6]*n+s[10]*r+s[14]*a,this.w=s[3]*e+s[7]*n+s[11]*r+s[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,a,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(c+1)/2,M=(f+1)/2,I=(p+1)/2,L=(h+u)/4,S=(d+_)/4,E=(g+m)/4;return A>M&&A>I?A<.01?(n=0,r=.707106781,a=.707106781):(n=Math.sqrt(A),r=L/n,a=S/n):M>I?M<.01?(n=.707106781,r=0,a=.707106781):(r=Math.sqrt(M),n=L/r,a=E/r):I<.01?(n=.707106781,r=.707106781,a=0):(a=Math.sqrt(I),n=S/a,r=E/a),this.set(n,r,a,e),this}let C=Math.sqrt((m-g)*(m-g)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(C)<.001&&(C=1),this.x=(m-g)/C,this.y=(d-_)/C,this.z=(u-h)/C,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this.w=ne(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this.w=ne(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ja=class extends On{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new _e(0,0,t,e),this.scissorTest=!1,this.viewport=new _e(0,0,t,e);let r={width:t,height:e,depth:n.depth},a=new Be(r);this.textures=[];let s=n.count;for(let o=0;o<s;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:pn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new Ki(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mn=class extends ja{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Lr=class extends Be{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=Xe,this.minFilter=Xe,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Qa=class extends Be{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=Xe,this.minFilter=Xe,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var mn=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(hn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(hn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=hn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let a=n.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let s=0,o=a.count;s<o;s++)t.isMesh===!0?t.getVertexPosition(s,hn):hn.fromBufferAttribute(a,s),hn.applyMatrix4(t.matrixWorld),this.expandByPoint(hn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),wa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),wa.copy(n.boundingBox)),wa.applyMatrix4(t.matrixWorld),this.union(wa)}let r=t.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,hn),hn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(br),Sa.subVectors(this.max,br),Oi.subVectors(t.a,br),Bi.subVectors(t.b,br),ki.subVectors(t.c,br),Wn.subVectors(Bi,Oi),Xn.subVectors(ki,Bi),fi.subVectors(Oi,ki);let e=[0,-Wn.z,Wn.y,0,-Xn.z,Xn.y,0,-fi.z,fi.y,Wn.z,0,-Wn.x,Xn.z,0,-Xn.x,fi.z,0,-fi.x,-Wn.y,Wn.x,0,-Xn.y,Xn.x,0,-fi.y,fi.x,0];return!No(e,Oi,Bi,ki,Sa)||(e=[1,0,0,0,1,0,0,0,1],!No(e,Oi,Bi,ki,Sa))?!1:(Ta.crossVectors(Wn,Xn),e=[Ta.x,Ta.y,Ta.z],No(e,Oi,Bi,ki,Sa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,hn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(hn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(In[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),In[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),In[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),In[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),In[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),In[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),In[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),In[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(In),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},In=[new G,new G,new G,new G,new G,new G,new G,new G],hn=new G,wa=new mn,Oi=new G,Bi=new G,ki=new G,Wn=new G,Xn=new G,fi=new G,br=new G,Sa=new G,Ta=new G,pi=new G;function No(i,t,e,n,r){for(let a=0,s=i.length-3;a<=s;a+=3){pi.fromArray(i,a);let o=r.x*Math.abs(pi.x)+r.y*Math.abs(pi.y)+r.z*Math.abs(pi.z),l=t.dot(pi),c=e.dot(pi),h=n.dot(pi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var jd=new mn,Mr=new G,Fo=new G,ji=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):jd.setFromPoints(t).getCenter(n);let r=0;for(let a=0,s=t.length;a<s;a++)r=Math.max(r,n.distanceToSquared(t[a]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Mr.subVectors(t,this.center);let e=Mr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(Mr,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Fo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Mr.copy(t.center).add(Fo)),this.expandByPoint(Mr.copy(t.center).sub(Fo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Pn=new G,Oo=new G,Ea=new G,qn=new G,Bo=new G,Aa=new G,ko=new G,Dr=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Pn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Pn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Pn.copy(this.origin).addScaledVector(this.direction,e),Pn.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){Oo.copy(t).add(e).multiplyScalar(.5),Ea.copy(e).sub(t).normalize(),qn.copy(this.origin).sub(Oo);let a=t.distanceTo(e)*.5,s=-this.direction.dot(Ea),o=qn.dot(this.direction),l=-qn.dot(Ea),c=qn.lengthSq(),h=Math.abs(1-s*s),d,u,f,g;if(h>0)if(d=s*l-o,u=s*o-l,g=a*h,d>=0)if(u>=-g)if(u<=g){let _=1/h;d*=_,u*=_,f=d*(d+s*u+2*o)+u*(s*d+u+2*l)+c}else u=a,d=Math.max(0,-(s*u+o)),f=-d*d+u*(u+2*l)+c;else u=-a,d=Math.max(0,-(s*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-s*a+o)),u=d>0?-a:Math.min(Math.max(-a,-l),a),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-a,-l),a),f=u*(u+2*l)+c):(d=Math.max(0,-(s*a+o)),u=d>0?a:Math.min(Math.max(-a,-l),a),f=-d*d+u*(u+2*l)+c);else u=s>0?-a:a,d=Math.max(0,-(s*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(Oo).addScaledVector(Ea,u),f}intersectSphere(t,e){Pn.subVectors(t.center,this.origin);let n=Pn.dot(this.direction),r=Pn.dot(Pn)-n*n,a=t.radius*t.radius;if(r>a)return null;let s=Math.sqrt(a-r),o=n-s,l=n+s;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,a,s,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,r=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,r=(t.min.x-u.x)*c),h>=0?(a=(t.min.y-u.y)*h,s=(t.max.y-u.y)*h):(a=(t.max.y-u.y)*h,s=(t.min.y-u.y)*h),n>s||a>r||((a>n||isNaN(n))&&(n=a),(s<r||isNaN(r))&&(r=s),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,Pn)!==null}intersectTriangle(t,e,n,r,a){Bo.subVectors(e,t),Aa.subVectors(n,t),ko.crossVectors(Bo,Aa);let s=this.direction.dot(ko),o;if(s>0){if(r)return null;o=1}else if(s<0)o=-1,s=-s;else return null;qn.subVectors(this.origin,t);let l=o*this.direction.dot(Aa.crossVectors(qn,Aa));if(l<0)return null;let c=o*this.direction.dot(Bo.cross(qn));if(c<0||l+c>s)return null;let h=-o*qn.dot(ko);return h<0?null:this.at(h/s,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},fe=class i{constructor(t,e,n,r,a,s,o,l,c,h,d,u,f,g,_,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,a,s,o,l,c,h,d,u,f,g,_,m)}set(t,e,n,r,a,s,o,l,c,h,d,u,f,g,_,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=r,p[1]=a,p[5]=s,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,r=1/zi.setFromMatrixColumn(t,0).length(),a=1/zi.setFromMatrixColumn(t,1).length(),s=1/zi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*a,e[5]=n[5]*a,e[6]=n[6]*a,e[7]=0,e[8]=n[8]*s,e[9]=n[9]*s,e[10]=n[10]*s,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,r=t.y,a=t.z,s=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(a),d=Math.sin(a);if(t.order==="XYZ"){let u=s*h,f=s*d,g=o*h,_=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+g*c,e[5]=u-_*c,e[9]=-o*l,e[2]=_-u*c,e[6]=g+f*c,e[10]=s*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,g=c*h,_=c*d;e[0]=u+_*o,e[4]=g*o-f,e[8]=s*c,e[1]=s*d,e[5]=s*h,e[9]=-o,e[2]=f*o-g,e[6]=_+u*o,e[10]=s*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,g=c*h,_=c*d;e[0]=u-_*o,e[4]=-s*d,e[8]=g+f*o,e[1]=f+g*o,e[5]=s*h,e[9]=_-u*o,e[2]=-s*c,e[6]=o,e[10]=s*l}else if(t.order==="ZYX"){let u=s*h,f=s*d,g=o*h,_=o*d;e[0]=l*h,e[4]=g*c-f,e[8]=u*c+_,e[1]=l*d,e[5]=_*c+u,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=s*l}else if(t.order==="YZX"){let u=s*l,f=s*c,g=o*l,_=o*c;e[0]=l*h,e[4]=_-u*d,e[8]=g*d+f,e[1]=d,e[5]=s*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+g,e[10]=u-_*d}else if(t.order==="XZY"){let u=s*l,f=s*c,g=o*l,_=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+_,e[5]=s*h,e[9]=f*d-g,e[2]=g*d-f,e[6]=o*h,e[10]=_*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Qd,t,tu)}lookAt(t,e,n){let r=this.elements;return je.subVectors(t,e),je.lengthSq()===0&&(je.z=1),je.normalize(),Yn.crossVectors(n,je),Yn.lengthSq()===0&&(Math.abs(n.z)===1?je.x+=1e-4:je.z+=1e-4,je.normalize(),Yn.crossVectors(n,je)),Yn.normalize(),Ca.crossVectors(je,Yn),r[0]=Yn.x,r[4]=Ca.x,r[8]=je.x,r[1]=Yn.y,r[5]=Ca.y,r[9]=je.y,r[2]=Yn.z,r[6]=Ca.z,r[10]=je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,a=this.elements,s=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],C=n[3],A=n[7],M=n[11],I=n[15],L=r[0],S=r[4],E=r[8],x=r[12],v=r[1],b=r[5],P=r[9],N=r[13],W=r[2],J=r[6],q=r[10],H=r[14],Y=r[3],ut=r[7],xt=r[11],Tt=r[15];return a[0]=s*L+o*v+l*W+c*Y,a[4]=s*S+o*b+l*J+c*ut,a[8]=s*E+o*P+l*q+c*xt,a[12]=s*x+o*N+l*H+c*Tt,a[1]=h*L+d*v+u*W+f*Y,a[5]=h*S+d*b+u*J+f*ut,a[9]=h*E+d*P+u*q+f*xt,a[13]=h*x+d*N+u*H+f*Tt,a[2]=g*L+_*v+m*W+p*Y,a[6]=g*S+_*b+m*J+p*ut,a[10]=g*E+_*P+m*q+p*xt,a[14]=g*x+_*N+m*H+p*Tt,a[3]=C*L+A*v+M*W+I*Y,a[7]=C*S+A*b+M*J+I*ut,a[11]=C*E+A*P+M*q+I*xt,a[15]=C*x+A*N+M*H+I*Tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],r=t[8],a=t[12],s=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+a*l*d-r*c*d-a*o*u+n*c*u+r*o*f-n*l*f)+_*(+e*l*f-e*c*u+a*s*u-r*s*f+r*c*h-a*l*h)+m*(+e*c*d-e*o*f-a*s*d+n*s*f+a*o*h-n*c*h)+p*(-r*o*h-e*l*d+e*o*u+r*s*d-n*s*u+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],a=t[3],s=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],g=t[12],_=t[13],m=t[14],p=t[15],C=d*m*c-_*u*c+_*l*f-o*m*f-d*l*p+o*u*p,A=g*u*c-h*m*c-g*l*f+s*m*f+h*l*p-s*u*p,M=h*_*c-g*d*c+g*o*f-s*_*f-h*o*p+s*d*p,I=g*d*l-h*_*l-g*o*u+s*_*u+h*o*m-s*d*m,L=e*C+n*A+r*M+a*I;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/L;return t[0]=C*S,t[1]=(_*u*a-d*m*a-_*r*f+n*m*f+d*r*p-n*u*p)*S,t[2]=(o*m*a-_*l*a+_*r*c-n*m*c-o*r*p+n*l*p)*S,t[3]=(d*l*a-o*u*a-d*r*c+n*u*c+o*r*f-n*l*f)*S,t[4]=A*S,t[5]=(h*m*a-g*u*a+g*r*f-e*m*f-h*r*p+e*u*p)*S,t[6]=(g*l*a-s*m*a-g*r*c+e*m*c+s*r*p-e*l*p)*S,t[7]=(s*u*a-h*l*a+h*r*c-e*u*c-s*r*f+e*l*f)*S,t[8]=M*S,t[9]=(g*d*a-h*_*a-g*n*f+e*_*f+h*n*p-e*d*p)*S,t[10]=(s*_*a-g*o*a+g*n*c-e*_*c-s*n*p+e*o*p)*S,t[11]=(h*o*a-s*d*a-h*n*c+e*d*c+s*n*f-e*o*f)*S,t[12]=I*S,t[13]=(h*_*r-g*d*r+g*n*u-e*_*u-h*n*m+e*d*m)*S,t[14]=(g*o*r-s*_*r-g*n*l+e*_*l+s*n*m-e*o*m)*S,t[15]=(s*d*r-h*o*r+h*n*l-e*d*l-s*n*u+e*o*u)*S,this}scale(t){let e=this.elements,n=t.x,r=t.y,a=t.z;return e[0]*=n,e[4]*=r,e[8]*=a,e[1]*=n,e[5]*=r,e[9]*=a,e[2]*=n,e[6]*=r,e[10]*=a,e[3]*=n,e[7]*=r,e[11]*=a,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),r=Math.sin(e),a=1-n,s=t.x,o=t.y,l=t.z,c=a*s,h=a*o;return this.set(c*s+n,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+n,h*l-r*s,0,c*l-r*o,h*l+r*s,a*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,a,s){return this.set(1,n,a,0,t,1,s,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){let r=this.elements,a=e._x,s=e._y,o=e._z,l=e._w,c=a+a,h=s+s,d=o+o,u=a*c,f=a*h,g=a*d,_=s*h,m=s*d,p=o*d,C=l*c,A=l*h,M=l*d,I=n.x,L=n.y,S=n.z;return r[0]=(1-(_+p))*I,r[1]=(f+M)*I,r[2]=(g-A)*I,r[3]=0,r[4]=(f-M)*L,r[5]=(1-(u+p))*L,r[6]=(m+C)*L,r[7]=0,r[8]=(g+A)*S,r[9]=(m-C)*S,r[10]=(1-(u+_))*S,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){let r=this.elements,a=zi.set(r[0],r[1],r[2]).length(),s=zi.set(r[4],r[5],r[6]).length(),o=zi.set(r[8],r[9],r[10]).length();this.determinant()<0&&(a=-a),t.x=r[12],t.y=r[13],t.z=r[14],dn.copy(this);let c=1/a,h=1/s,d=1/o;return dn.elements[0]*=c,dn.elements[1]*=c,dn.elements[2]*=c,dn.elements[4]*=h,dn.elements[5]*=h,dn.elements[6]*=h,dn.elements[8]*=d,dn.elements[9]*=d,dn.elements[10]*=d,e.setFromRotationMatrix(dn),n.x=a,n.y=s,n.z=o,this}makePerspective(t,e,n,r,a,s,o=fn,l=!1){let c=this.elements,h=2*a/(e-t),d=2*a/(n-r),u=(e+t)/(e-t),f=(n+r)/(n-r),g,_;if(l)g=a/(s-a),_=s*a/(s-a);else if(o===fn)g=-(s+a)/(s-a),_=-2*s*a/(s-a);else if(o===Ir)g=-s/(s-a),_=-s*a/(s-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,r,a,s,o=fn,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-r),u=-(e+t)/(e-t),f=-(n+r)/(n-r),g,_;if(l)g=1/(s-a),_=s/(s-a);else if(o===fn)g=-2/(s-a),_=-(s+a)/(s-a);else if(o===Ir)g=-1/(s-a),_=-a/(s-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},zi=new G,dn=new fe,Qd=new G(0,0,0),tu=new G(1,1,1),Yn=new G,Ca=new G,je=new G,Ec=new fe,Ac=new Bn,gn=class i{constructor(t=0,e=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let r=t.elements,a=r[0],s=r[4],o=r[8],l=r[1],c=r[5],h=r[9],d=r[2],u=r[6],f=r[10];switch(e){case"XYZ":this._y=Math.asin(ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ne(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,a),this._z=0);break;case"ZXY":this._x=Math.asin(ne(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-ne(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(ne(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,a)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ne(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ec.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ec,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ac.setFromEuler(this),this.setFromQuaternion(Ac,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gn.DEFAULT_ORDER="XYZ";var Qi=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},eu=0,Cc=new G,Vi=new Bn,Ln=new fe,Ra=new G,wr=new G,nu=new G,iu=new Bn,Rc=new G(1,0,0),Ic=new G(0,1,0),Pc=new G(0,0,1),Lc={type:"added"},ru={type:"removed"},Hi={type:"childadded",child:null},zo={type:"childremoved",child:null},Pe=class i extends On{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:eu++}),this.uuid=hr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new G,e=new gn,n=new Bn,r=new G(1,1,1);function a(){n.setFromEuler(e,!1)}function s(){e.setFromQuaternion(n,void 0,!1)}e._onChange(a),n._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new fe},normalMatrix:{value:new jt}}),this.matrix=new fe,this.matrixWorld=new fe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qi,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Vi.setFromAxisAngle(t,e),this.quaternion.multiply(Vi),this}rotateOnWorldAxis(t,e){return Vi.setFromAxisAngle(t,e),this.quaternion.premultiply(Vi),this}rotateX(t){return this.rotateOnAxis(Rc,t)}rotateY(t){return this.rotateOnAxis(Ic,t)}rotateZ(t){return this.rotateOnAxis(Pc,t)}translateOnAxis(t,e){return Cc.copy(t).applyQuaternion(this.quaternion),this.position.add(Cc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Rc,t)}translateY(t){return this.translateOnAxis(Ic,t)}translateZ(t){return this.translateOnAxis(Pc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ln.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ra.copy(t):Ra.set(t,e,n);let r=this.parent;this.updateWorldMatrix(!0,!1),wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ln.lookAt(wr,Ra,this.up):Ln.lookAt(Ra,wr,this.up),this.quaternion.setFromRotationMatrix(Ln),r&&(Ln.extractRotation(r.matrixWorld),Vi.setFromRotationMatrix(Ln),this.quaternion.premultiply(Vi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Lc),Hi.child=t,this.dispatchEvent(Hi),Hi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ru),zo.child=t,this.dispatchEvent(zo),zo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ln.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ln.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ln),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Lc),Hi.child=t,this.dispatchEvent(Hi),Hi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){let s=this.children[n].getObjectByProperty(t,e);if(s!==void 0)return s}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wr,t,nu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wr,iu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];a(t.shapes,d)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(t.materials,this.material[l]));r.material=o}else r.material=a(t.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(a(t.animations,l))}}if(e){let o=s(t.geometries),l=s(t.materials),c=s(t.textures),h=s(t.images),d=s(t.shapes),u=s(t.skeletons),f=s(t.animations),g=s(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=r,n;function s(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let r=t.children[n];this.add(r.clone())}return this}};Pe.DEFAULT_UP=new G(0,1,0);Pe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var un=new G,Dn=new G,Vo=new G,Un=new G,Gi=new G,Wi=new G,Dc=new G,Ho=new G,Go=new G,Wo=new G,Xo=new _e,qo=new _e,Yo=new _e,Jn=class i{constructor(t=new G,e=new G,n=new G){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),un.subVectors(t,e),r.cross(un);let a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(t,e,n,r,a){un.subVectors(r,e),Dn.subVectors(n,e),Vo.subVectors(t,e);let s=un.dot(un),o=un.dot(Dn),l=un.dot(Vo),c=Dn.dot(Dn),h=Dn.dot(Vo),d=s*c-o*o;if(d===0)return a.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,g=(s*h-o*l)*u;return a.set(1-f-g,g,f)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,Un)===null?!1:Un.x>=0&&Un.y>=0&&Un.x+Un.y<=1}static getInterpolation(t,e,n,r,a,s,o,l){return this.getBarycoord(t,e,n,r,Un)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Un.x),l.addScaledVector(s,Un.y),l.addScaledVector(o,Un.z),l)}static getInterpolatedAttribute(t,e,n,r,a,s){return Xo.setScalar(0),qo.setScalar(0),Yo.setScalar(0),Xo.fromBufferAttribute(t,e),qo.fromBufferAttribute(t,n),Yo.fromBufferAttribute(t,r),s.setScalar(0),s.addScaledVector(Xo,a.x),s.addScaledVector(qo,a.y),s.addScaledVector(Yo,a.z),s}static isFrontFacing(t,e,n,r){return un.subVectors(n,e),Dn.subVectors(t,e),un.cross(Dn).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return un.subVectors(this.c,this.b),Dn.subVectors(this.a,this.b),un.cross(Dn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,a){return i.getInterpolation(t,this.a,this.b,this.c,e,n,r,a)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,r=this.b,a=this.c,s,o;Gi.subVectors(r,n),Wi.subVectors(a,n),Ho.subVectors(t,n);let l=Gi.dot(Ho),c=Wi.dot(Ho);if(l<=0&&c<=0)return e.copy(n);Go.subVectors(t,r);let h=Gi.dot(Go),d=Wi.dot(Go);if(h>=0&&d<=h)return e.copy(r);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return s=l/(l-h),e.copy(n).addScaledVector(Gi,s);Wo.subVectors(t,a);let f=Gi.dot(Wo),g=Wi.dot(Wo);if(g>=0&&f<=g)return e.copy(a);let _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Wi,o);let m=h*g-f*d;if(m<=0&&d-h>=0&&f-g>=0)return Dc.subVectors(a,r),o=(d-h)/(d-h+(f-g)),e.copy(r).addScaledVector(Dc,o);let p=1/(m+_+u);return s=_*p,o=u*p,e.copy(n).addScaledVector(Gi,s).addScaledVector(Wi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Fh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zn={h:0,s:0,l:0},Ia={h:0,s:0,l:0};function Zo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var re=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Fe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.colorSpaceToWorking(this,e),this}setRGB(t,e,n,r=ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,ae.colorSpaceToWorking(this,r),this}setHSL(t,e,n,r=ae.workingColorSpace){if(t=Zd(t,1),e=ne(e,0,1),n=ne(n,0,1),e===0)this.r=this.g=this.b=n;else{let a=n<=.5?n*(1+e):n+e-n*e,s=2*n-a;this.r=Zo(s,a,t+1/3),this.g=Zo(s,a,t),this.b=Zo(s,a,t-1/3)}return ae.colorSpaceToWorking(this,r),this}setStyle(t,e=Fe){function n(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let a,s=r[1],o=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,e);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(s===6)return this.setHex(parseInt(a,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Fe){let n=Fh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Nn(t.r),this.g=Nn(t.g),this.b=Nn(t.b),this}copyLinearToSRGB(t){return this.r=Zi(t.r),this.g=Zi(t.g),this.b=Zi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Fe){return ae.workingToColorSpace(Ie.copy(this),t),Math.round(ne(Ie.r*255,0,255))*65536+Math.round(ne(Ie.g*255,0,255))*256+Math.round(ne(Ie.b*255,0,255))}getHexString(t=Fe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.workingToColorSpace(Ie.copy(this),e);let n=Ie.r,r=Ie.g,a=Ie.b,s=Math.max(n,r,a),o=Math.min(n,r,a),l,c,h=(o+s)/2;if(o===s)l=0,c=0;else{let d=s-o;switch(c=h<=.5?d/(s+o):d/(2-s-o),s){case n:l=(r-a)/d+(r<a?6:0);break;case r:l=(a-n)/d+2;break;case a:l=(n-r)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ae.workingColorSpace){return ae.workingToColorSpace(Ie.copy(this),e),t.r=Ie.r,t.g=Ie.g,t.b=Ie.b,t}getStyle(t=Fe){ae.workingToColorSpace(Ie.copy(this),t);let e=Ie.r,n=Ie.g,r=Ie.b;return t!==Fe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(Zn),this.setHSL(Zn.h+t,Zn.s+e,Zn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Zn),t.getHSL(Ia);let n=Io(Zn.h,Ia.h,e),r=Io(Zn.s,Ia.s,e),a=Io(Zn.l,Ia.l,e);return this.setHSL(n,r,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,r=this.b,a=t.elements;return this.r=a[0]*e+a[3]*n+a[6]*r,this.g=a[1]*e+a[4]*n+a[7]*r,this.b=a[2]*e+a[5]*n+a[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ie=new re;re.NAMES=Fh;var au=0,Qn=class extends On{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:au++}),this.uuid=hr(),this.name="",this.type="Material",this.blending=vi,this.side=Fn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xa,this.blendDst=qa,this.blendEquation=jn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new re(0,0,0),this.blendAlpha=0,this.depthFunc=_i,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=al,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xi,this.stencilZFail=xi,this.stencilZPass=xi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==vi&&(n.blending=this.blending),this.side!==Fn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Xa&&(n.blendSrc=this.blendSrc),this.blendDst!==qa&&(n.blendDst=this.blendDst),this.blendEquation!==jn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==_i&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==al&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==xi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==xi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==xi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(a){let s=[];for(let o in a){let l=a[o];delete l.metadata,s.push(l)}return s}if(e){let a=r(t.textures),s=r(t.images);a.length>0&&(n.textures=a),s.length>0&&(n.images=s)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let r=e.length;n=new Array(r);for(let a=0;a!==r;++a)n[a]=e[a].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ti=class extends Qn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=yl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Me=new G,Pa=new Ct,su=0,Oe=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:su++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=sl,this.updateRanges=[],this.gpuType=on,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Pa.fromBufferAttribute(this,e),Pa.applyMatrix3(t),this.setXY(e,Pa.x,Pa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix3(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix4(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyNormalMatrix(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.transformDirection(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=yr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ge(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=yr(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=yr(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=yr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=yr(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),n=Ge(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),n=Ge(n,this.array),r=Ge(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,a){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),n=Ge(n,this.array),r=Ge(r,this.array),a=Ge(a,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==sl&&(t.usage=this.usage),t}};var Ur=class extends Oe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Nr=class extends Oe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var pe=class extends Oe{constructor(t,e,n){super(new Float32Array(t),e,n)}},ou=0,an=new fe,$o=new Pe,Xi=new G,Qe=new mn,Sr=new mn,Ee=new G,ke=class i extends On{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ou++}),this.uuid=hr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Dl(t)?Nr:Ur)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let a=new jt().getNormalMatrix(t);n.applyNormalMatrix(a),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return an.makeRotationFromQuaternion(t),this.applyMatrix4(an),this}rotateX(t){return an.makeRotationX(t),this.applyMatrix4(an),this}rotateY(t){return an.makeRotationY(t),this.applyMatrix4(an),this}rotateZ(t){return an.makeRotationZ(t),this.applyMatrix4(an),this}translate(t,e,n){return an.makeTranslation(t,e,n),this.applyMatrix4(an),this}scale(t,e,n){return an.makeScale(t,e,n),this.applyMatrix4(an),this}lookAt(t){return $o.lookAt(t),$o.updateMatrix(),this.applyMatrix4($o.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xi).negate(),this.translate(Xi.x,Xi.y,Xi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let r=0,a=t.length;r<a;r++){let s=t[r];n.push(s.x,s.y,s.z||0)}this.setAttribute("position",new pe(n,3))}else{let n=Math.min(t.length,e.count);for(let r=0;r<n;r++){let a=t[r];e.setXYZ(r,a.x,a.y,a.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){let a=e[n];Qe.setFromBufferAttribute(a),this.morphTargetsRelative?(Ee.addVectors(this.boundingBox.min,Qe.min),this.boundingBox.expandByPoint(Ee),Ee.addVectors(this.boundingBox.max,Qe.max),this.boundingBox.expandByPoint(Ee)):(this.boundingBox.expandByPoint(Qe.min),this.boundingBox.expandByPoint(Qe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ji);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let n=this.boundingSphere.center;if(Qe.setFromBufferAttribute(t),e)for(let a=0,s=e.length;a<s;a++){let o=e[a];Sr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ee.addVectors(Qe.min,Sr.min),Qe.expandByPoint(Ee),Ee.addVectors(Qe.max,Sr.max),Qe.expandByPoint(Ee)):(Qe.expandByPoint(Sr.min),Qe.expandByPoint(Sr.max))}Qe.getCenter(n);let r=0;for(let a=0,s=t.count;a<s;a++)Ee.fromBufferAttribute(t,a),r=Math.max(r,n.distanceToSquared(Ee));if(e)for(let a=0,s=e.length;a<s;a++){let o=e[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ee.fromBufferAttribute(o,c),l&&(Xi.fromBufferAttribute(t,c),Ee.add(Xi)),r=Math.max(r,n.distanceToSquared(Ee))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,r=e.normal,a=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Oe(new Float32Array(4*n.count),4));let s=this.getAttribute("tangent"),o=[],l=[];for(let E=0;E<n.count;E++)o[E]=new G,l[E]=new G;let c=new G,h=new G,d=new G,u=new Ct,f=new Ct,g=new Ct,_=new G,m=new G;function p(E,x,v){c.fromBufferAttribute(n,E),h.fromBufferAttribute(n,x),d.fromBufferAttribute(n,v),u.fromBufferAttribute(a,E),f.fromBufferAttribute(a,x),g.fromBufferAttribute(a,v),h.sub(c),d.sub(c),f.sub(u),g.sub(u);let b=1/(f.x*g.y-g.x*f.y);isFinite(b)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(b),m.copy(d).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(b),o[E].add(_),o[x].add(_),o[v].add(_),l[E].add(m),l[x].add(m),l[v].add(m))}let C=this.groups;C.length===0&&(C=[{start:0,count:t.count}]);for(let E=0,x=C.length;E<x;++E){let v=C[E],b=v.start,P=v.count;for(let N=b,W=b+P;N<W;N+=3)p(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let A=new G,M=new G,I=new G,L=new G;function S(E){I.fromBufferAttribute(r,E),L.copy(I);let x=o[E];A.copy(x),A.sub(I.multiplyScalar(I.dot(x))).normalize(),M.crossVectors(L,x);let b=M.dot(l[E])<0?-1:1;s.setXYZW(E,A.x,A.y,A.z,b)}for(let E=0,x=C.length;E<x;++E){let v=C[E],b=v.start,P=v.count;for(let N=b,W=b+P;N<W;N+=3)S(t.getX(N+0)),S(t.getX(N+1)),S(t.getX(N+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Oe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let r=new G,a=new G,s=new G,o=new G,l=new G,c=new G,h=new G,d=new G;if(t)for(let u=0,f=t.count;u<f;u+=3){let g=t.getX(u+0),_=t.getX(u+1),m=t.getX(u+2);r.fromBufferAttribute(e,g),a.fromBufferAttribute(e,_),s.fromBufferAttribute(e,m),h.subVectors(s,a),d.subVectors(r,a),h.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)r.fromBufferAttribute(e,u+0),a.fromBufferAttribute(e,u+1),s.fromBufferAttribute(e,u+2),h.subVectors(s,a),d.subVectors(r,a),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ee.fromBufferAttribute(t,e),Ee.normalize(),t.setXYZ(e,Ee.x,Ee.y,Ee.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let p=0;p<h;p++)u[g++]=c[f++]}return new Oe(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=t(l,n);e.setAttribute(o,c)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let c=s[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let r={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(r[l]=h,a=!0)}a&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let r=t.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(e))}let a=t.morphAttributes;for(let c in a){let h=[],d=a[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let s=t.groups;for(let c=0,h=s.length;c<h;c++){let d=s[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Uc=new fe,mi=new Dr,La=new ji,Nc=new G,Da=new G,Ua=new G,Na=new G,Jo=new G,Fa=new G,Fc=new G,Oa=new G,qe=class extends Pe{constructor(t=new ke,e=new ti){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,s=r.length;a<s;a++){let o=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,e){let n=this.geometry,r=n.attributes.position,a=n.morphAttributes.position,s=n.morphTargetsRelative;e.fromBufferAttribute(r,t);let o=this.morphTargetInfluences;if(a&&o){Fa.set(0,0,0);for(let l=0,c=a.length;l<c;l++){let h=o[l],d=a[l];h!==0&&(Jo.fromBufferAttribute(d,t),s?Fa.addScaledVector(Jo,h):Fa.addScaledVector(Jo.sub(e),h))}e.add(Fa)}return e}raycast(t,e){let n=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),La.copy(n.boundingSphere),La.applyMatrix4(a),mi.copy(t.ray).recast(t.near),!(La.containsPoint(mi.origin)===!1&&(mi.intersectSphere(La,Nc)===null||mi.origin.distanceToSquared(Nc)>(t.far-t.near)**2))&&(Uc.copy(a).invert(),mi.copy(t.ray).applyMatrix4(Uc),!(n.boundingBox!==null&&mi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,mi)))}_computeIntersections(t,e,n){let r,a=this.geometry,s=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,d=a.attributes.normal,u=a.groups,f=a.drawRange;if(o!==null)if(Array.isArray(s))for(let g=0,_=u.length;g<_;g++){let m=u[g],p=s[m.materialIndex],C=Math.max(m.start,f.start),A=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let M=C,I=A;M<I;M+=3){let L=o.getX(M),S=o.getX(M+1),E=o.getX(M+2);r=Ba(this,p,t,n,c,h,d,L,S,E),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{let g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let C=o.getX(m),A=o.getX(m+1),M=o.getX(m+2);r=Ba(this,s,t,n,c,h,d,C,A,M),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}else if(l!==void 0)if(Array.isArray(s))for(let g=0,_=u.length;g<_;g++){let m=u[g],p=s[m.materialIndex],C=Math.max(m.start,f.start),A=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let M=C,I=A;M<I;M+=3){let L=M,S=M+1,E=M+2;r=Ba(this,p,t,n,c,h,d,L,S,E),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{let g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let C=m,A=m+1,M=m+2;r=Ba(this,s,t,n,c,h,d,C,A,M),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}}};function lu(i,t,e,n,r,a,s,o){let l;if(t.side===ze?l=n.intersectTriangle(s,a,r,!0,o):l=n.intersectTriangle(r,a,s,t.side===Fn,o),l===null)return null;Oa.copy(o),Oa.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Oa);return c<e.near||c>e.far?null:{distance:c,point:Oa.clone(),object:i}}function Ba(i,t,e,n,r,a,s,o,l,c){i.getVertexPosition(o,Da),i.getVertexPosition(l,Ua),i.getVertexPosition(c,Na);let h=lu(i,t,e,n,Da,Ua,Na,Fc);if(h){let d=new G;Jn.getBarycoord(Fc,Da,Ua,Na,d),r&&(h.uv=Jn.getInterpolatedAttribute(r,o,l,c,d,new Ct)),a&&(h.uv1=Jn.getInterpolatedAttribute(a,o,l,c,d,new Ct)),s&&(h.normal=Jn.getInterpolatedAttribute(s,o,l,c,d,new G),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new G,materialIndex:0};Jn.getNormal(Da,Ua,Na,u.normal),h.face=u,h.barycoord=d}return h}var ei=class i extends ke{constructor(t=1,e=1,n=1,r=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:a,depthSegments:s};let o=this;r=Math.floor(r),a=Math.floor(a),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=0,f=0;g("z","y","x",-1,-1,n,e,t,s,a,0),g("z","y","x",1,-1,n,e,-t,s,a,1),g("x","z","y",1,1,t,n,e,r,s,2),g("x","z","y",1,-1,t,n,-e,r,s,3),g("x","y","z",1,-1,t,e,n,r,a,4),g("x","y","z",-1,-1,t,e,-n,r,a,5),this.setIndex(l),this.setAttribute("position",new pe(c,3)),this.setAttribute("normal",new pe(h,3)),this.setAttribute("uv",new pe(d,2));function g(_,m,p,C,A,M,I,L,S,E,x){let v=M/S,b=I/E,P=M/2,N=I/2,W=L/2,J=S+1,q=E+1,H=0,Y=0,ut=new G;for(let xt=0;xt<q;xt++){let Tt=xt*b-N;for(let O=0;O<J;O++){let dt=O*v-P;ut[_]=dt*C,ut[m]=Tt*A,ut[p]=W,c.push(ut.x,ut.y,ut.z),ut[_]=0,ut[m]=0,ut[p]=L>0?1:-1,h.push(ut.x,ut.y,ut.z),d.push(O/S),d.push(1-xt/E),H+=1}}for(let xt=0;xt<E;xt++)for(let Tt=0;Tt<S;Tt++){let O=u+Tt+J*xt,dt=u+Tt+J*(xt+1),Lt=u+(Tt+1)+J*(xt+1),qt=u+(Tt+1)+J*xt;l.push(O,dt,qt),l.push(dt,Lt,qt),Y+=6}o.addGroup(f,Y,x),f+=Y,u+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ri(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let r=i[e][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone():Array.isArray(r)?t[e][n]=r.slice():t[e][n]=r}}return t}function Le(i){let t={};for(let e=0;e<i.length;e++){let n=Ri(i[e]);for(let r in n)t[r]=n[r]}return t}function cu(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ul(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}var Oh={clone:Ri,merge:Le},hu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,du=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xn=class extends Qn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hu,this.fragmentShader=du,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ri(t.uniforms),this.uniformsGroups=cu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let s=this.uniforms[r].value;s&&s.isTexture?e.uniforms[r]={type:"t",value:s.toJSON(t).uuid}:s&&s.isColor?e.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?e.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?e.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?e.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?e.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?e.uniforms[r]={type:"m4",value:s.toArray()}:e.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Fr=class extends Pe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fe,this.projectionMatrix=new fe,this.projectionMatrixInverse=new fe,this.coordinateSystem=fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},$n=new G,Oc=new Ct,Bc=new Ct,We=class extends Fr{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ja*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ro*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ja*2*Math.atan(Math.tan(Ro*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){$n.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set($n.x,$n.y).multiplyScalar(-t/$n.z),$n.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set($n.x,$n.y).multiplyScalar(-t/$n.z)}getViewSize(t,e){return this.getViewBounds(t,Oc,Bc),e.subVectors(Bc,Oc)}setViewOffset(t,e,n,r,a,s){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ro*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,a=-.5*r,s=this.view;if(this.view!==null&&this.view.enabled){let l=s.fullWidth,c=s.fullHeight;a+=s.offsetX*r/l,e-=s.offsetY*n/c,r*=s.width/l,n*=s.height/c}let o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},qi=-90,Yi=1,ts=class extends Pe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new We(qi,Yi,t,e);r.layers=this.layers,this.add(r);let a=new We(qi,Yi,t,e);a.layers=this.layers,this.add(a);let s=new We(qi,Yi,t,e);s.layers=this.layers,this.add(s);let o=new We(qi,Yi,t,e);o.layers=this.layers,this.add(o);let l=new We(qi,Yi,t,e);l.layers=this.layers,this.add(l);let c=new We(qi,Yi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,r,a,s,o,l]=e;for(let c of e)this.remove(c);if(t===fn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ir)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[a,s,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,r),t.render(e,a),t.setRenderTarget(n,1,r),t.render(e,s),t.setRenderTarget(n,2,r),t.render(e,o),t.setRenderTarget(n,3,r),t.render(e,l),t.setRenderTarget(n,4,r),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,r),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Or=class extends Be{constructor(t=[],e=Ai,n,r,a,s,o,l,c,h){super(t,e,n,r,a,s,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},es=class extends Mn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new Or(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new ei(5,5,5),a=new xn({name:"CubemapFromEquirect",uniforms:Ri(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ze,blending:kn});a.uniforms.tEquirect.value=e;let s=new qe(r,a),o=e.minFilter;return e.minFilter===ri&&(e.minFilter=pn),new ts(1,10,this).update(t,s),e.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(t,e=!0,n=!0,r=!0){let a=t.getRenderTarget();for(let s=0;s<6;s++)t.setRenderTarget(this,s),t.clear(e,n,r);t.setRenderTarget(a)}},sn=class extends Pe{constructor(){super(),this.isGroup=!0,this.type="Group"}},uu={type:"move"},tr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new sn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new sn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new sn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,a=null,s=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){s=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&a!==null&&(r=a),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(uu)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new sn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var Br=class extends Pe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gn,this.environmentIntensity=1,this.environmentRotation=new gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var kr=class extends Be{constructor(t=null,e=1,n=1,r,a,s,o,l,c=Xe,h=Xe,d,u){super(null,s,o,l,c,h,r,a,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ko=new G,fu=new G,pu=new jt,yn=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let r=Ko.subVectors(n,e).cross(fu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Ko),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return a<0||a>1?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||pu.getNormalMatrix(t),r=this.coplanarPoint(Ko).applyMatrix4(t),a=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},gi=new ji,mu=new Ct(.5,.5),ka=new G,er=class{constructor(t=new yn,e=new yn,n=new yn,r=new yn,a=new yn,s=new yn){this.planes=[t,e,n,r,a,s]}set(t,e,n,r,a,s){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(r),o[4].copy(a),o[5].copy(s),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=fn,n=!1){let r=this.planes,a=t.elements,s=a[0],o=a[1],l=a[2],c=a[3],h=a[4],d=a[5],u=a[6],f=a[7],g=a[8],_=a[9],m=a[10],p=a[11],C=a[12],A=a[13],M=a[14],I=a[15];if(r[0].setComponents(c-s,f-h,p-g,I-C).normalize(),r[1].setComponents(c+s,f+h,p+g,I+C).normalize(),r[2].setComponents(c+o,f+d,p+_,I+A).normalize(),r[3].setComponents(c-o,f-d,p-_,I-A).normalize(),n)r[4].setComponents(l,u,m,M).normalize(),r[5].setComponents(c-l,f-u,p-m,I-M).normalize();else if(r[4].setComponents(c-l,f-u,p-m,I-M).normalize(),e===fn)r[5].setComponents(c+l,f+u,p+m,I+M).normalize();else if(e===Ir)r[5].setComponents(l,u,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),gi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),gi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(gi)}intersectsSprite(t){gi.center.set(0,0,0);let e=mu.distanceTo(t.center);return gi.radius=.7071067811865476+e,gi.applyMatrix4(t.matrixWorld),this.intersectsSphere(gi)}intersectsSphere(t){let e=this.planes,n=t.center,r=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let r=e[n];if(ka.x=r.normal.x>0?t.max.x:t.min.x,ka.y=r.normal.y>0?t.max.y:t.min.y,ka.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(ka)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var zr=class extends Be{constructor(t,e,n,r,a,s,o,l,c){super(t,e,n,r,a,s,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Vr=class extends Be{constructor(t,e,n=ai,r,a,s,o=Xe,l=Xe,c,h=$i,d=1){if(h!==$i&&h!==cr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,r,a,s,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ki(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Hr=class extends Be{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Gr=class i extends ke{constructor(t=1,e=1,n=1,r=32,a=1,s=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:r,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),a=Math.floor(a);let h=[],d=[],u=[],f=[],g=0,_=[],m=n/2,p=0;C(),s===!1&&(t>0&&A(!0),e>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new pe(d,3)),this.setAttribute("normal",new pe(u,3)),this.setAttribute("uv",new pe(f,2));function C(){let M=new G,I=new G,L=0,S=(e-t)/n;for(let E=0;E<=a;E++){let x=[],v=E/a,b=v*(e-t)+t;for(let P=0;P<=r;P++){let N=P/r,W=N*l+o,J=Math.sin(W),q=Math.cos(W);I.x=b*J,I.y=-v*n+m,I.z=b*q,d.push(I.x,I.y,I.z),M.set(J,S,q).normalize(),u.push(M.x,M.y,M.z),f.push(N,1-v),x.push(g++)}_.push(x)}for(let E=0;E<r;E++)for(let x=0;x<a;x++){let v=_[x][E],b=_[x+1][E],P=_[x+1][E+1],N=_[x][E+1];(t>0||x!==0)&&(h.push(v,b,N),L+=3),(e>0||x!==a-1)&&(h.push(b,P,N),L+=3)}c.addGroup(p,L,0),p+=L}function A(M){let I=g,L=new Ct,S=new G,E=0,x=M===!0?t:e,v=M===!0?1:-1;for(let P=1;P<=r;P++)d.push(0,m*v,0),u.push(0,v,0),f.push(.5,.5),g++;let b=g;for(let P=0;P<=r;P++){let W=P/r*l+o,J=Math.cos(W),q=Math.sin(W);S.x=x*q,S.y=m*v,S.z=x*J,d.push(S.x,S.y,S.z),u.push(0,v,0),L.x=J*.5+.5,L.y=q*.5*v+.5,f.push(L.x,L.y),g++}for(let P=0;P<r;P++){let N=I+P,W=b+P;M===!0?h.push(W,W+1,N):h.push(W+1,W,N),E+=3}c.addGroup(p,E,M===!0?1:2),p+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var tn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,r=this.getPoint(0),a=0;e.push(0);for(let s=1;s<=t;s++)n=this.getPoint(s/t),a+=n.distanceTo(r),e.push(a),r=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),r=0,a=n.length,s;e?s=e:s=t*n[a-1];let o=0,l=a-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=n[r]-s,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===s)return r/(a-1);let h=n[r],u=n[r+1]-h,f=(s-h)/u;return(r+f)/(a-1)}getTangent(t,e){let r=t-1e-4,a=t+1e-4;r<0&&(r=0),a>1&&(a=1);let s=this.getPoint(r),o=this.getPoint(a),l=e||(s.isVector2?new Ct:new G);return l.copy(o).sub(s).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new G,r=[],a=[],s=[],o=new G,l=new fe;for(let f=0;f<=t;f++){let g=f/t;r[f]=this.getTangentAt(g,new G)}a[0]=new G,s[0]=new G;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),d=Math.abs(r[0].y),u=Math.abs(r[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),a[0].crossVectors(r[0],o),s[0].crossVectors(r[0],a[0]);for(let f=1;f<=t;f++){if(a[f]=a[f-1].clone(),s[f]=s[f-1].clone(),o.crossVectors(r[f-1],r[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(ne(r[f-1].dot(r[f]),-1,1));a[f].applyMatrix4(l.makeRotationAxis(o,g))}s[f].crossVectors(r[f],a[f])}if(e===!0){let f=Math.acos(ne(a[0].dot(a[t]),-1,1));f/=t,r[0].dot(o.crossVectors(a[0],a[t]))>0&&(f=-f);for(let g=1;g<=t;g++)a[g].applyMatrix4(l.makeRotationAxis(r[g],f*g)),s[g].crossVectors(r[g],a[g])}return{tangents:r,normals:a,binormals:s}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},nr=class extends tn{constructor(t=0,e=0,n=1,r=1,a=0,s=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=s,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Ct){let n=e,r=Math.PI*2,a=this.aEndAngle-this.aStartAngle,s=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(s?a=0:a=r),this.aClockwise===!0&&!s&&(a===r?a=-r:a=a-r);let o=this.aStartAngle+t*a,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ns=class extends nr{constructor(t,e,n,r,a,s){super(t,e,n,n,r,a,s),this.isArcCurve=!0,this.type="ArcCurve"}};function Nl(){let i=0,t=0,e=0,n=0;function r(a,s,o,l){i=a,t=o,e=-3*a+3*s-2*o-l,n=2*a-2*s+o+l}return{initCatmullRom:function(a,s,o,l,c){r(s,o,c*(o-a),c*(l-s))},initNonuniformCatmullRom:function(a,s,o,l,c,h,d){let u=(s-a)/c-(o-a)/(c+h)+(o-s)/h,f=(o-s)/h-(l-s)/(h+d)+(l-o)/d;u*=h,f*=h,r(s,o,u,f)},calc:function(a){let s=a*a,o=s*a;return i+t*a+e*s+n*o}}}var za=new G,jo=new Nl,Qo=new Nl,tl=new Nl,is=class extends tn{constructor(t=[],e=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=r}getPoint(t,e=new G){let n=e,r=this.points,a=r.length,s=(a-(this.closed?0:1))*t,o=Math.floor(s),l=s-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:l===0&&o===a-1&&(o=a-2,l=1);let c,h;this.closed||o>0?c=r[(o-1)%a]:(za.subVectors(r[0],r[1]).add(r[0]),c=za);let d=r[o%a],u=r[(o+1)%a];if(this.closed||o+2<a?h=r[(o+2)%a]:(za.subVectors(r[a-1],r[a-2]).add(r[a-1]),h=za),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),jo.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,g,_,m),Qo.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,g,_,m),tl.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(jo.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Qo.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),tl.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(jo.calc(l),Qo.calc(l),tl.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(new G().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function kc(i,t,e,n,r){let a=(n-t)*.5,s=(r-e)*.5,o=i*i,l=i*o;return(2*e-2*n+a+s)*l+(-3*e+3*n-2*a-s)*o+a*i+e}function gu(i,t){let e=1-i;return e*e*t}function xu(i,t){return 2*(1-i)*i*t}function vu(i,t){return i*i*t}function Er(i,t,e,n){return gu(i,t)+xu(i,e)+vu(i,n)}function _u(i,t){let e=1-i;return e*e*e*t}function yu(i,t){let e=1-i;return 3*e*e*i*t}function bu(i,t){return 3*(1-i)*i*i*t}function Mu(i,t){return i*i*i*t}function Ar(i,t,e,n,r){return _u(i,t)+yu(i,e)+bu(i,n)+Mu(i,r)}var Wr=class extends tn{constructor(t=new Ct,e=new Ct,n=new Ct,r=new Ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new Ct){let n=e,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return n.set(Ar(t,r.x,a.x,s.x,o.x),Ar(t,r.y,a.y,s.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},rs=class extends tn{constructor(t=new G,e=new G,n=new G,r=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new G){let n=e,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return n.set(Ar(t,r.x,a.x,s.x,o.x),Ar(t,r.y,a.y,s.y,o.y),Ar(t,r.z,a.z,s.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Xr=class extends tn{constructor(t=new Ct,e=new Ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ct){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},as=class extends tn{constructor(t=new G,e=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new G){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new G){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qr=class extends tn{constructor(t=new Ct,e=new Ct,n=new Ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ct){let n=e,r=this.v0,a=this.v1,s=this.v2;return n.set(Er(t,r.x,a.x,s.x),Er(t,r.y,a.y,s.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ss=class extends tn{constructor(t=new G,e=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new G){let n=e,r=this.v0,a=this.v1,s=this.v2;return n.set(Er(t,r.x,a.x,s.x),Er(t,r.y,a.y,s.y),Er(t,r.z,a.z,s.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Yr=class extends tn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ct){let n=e,r=this.points,a=(r.length-1)*t,s=Math.floor(a),o=a-s,l=r[s===0?s:s-1],c=r[s],h=r[s>r.length-2?r.length-1:s+1],d=r[s>r.length-3?r.length-1:s+2];return n.set(kc(o,l.x,c.x,h.x,d.x),kc(o,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(new Ct().fromArray(r))}return this}},ol=Object.freeze({__proto__:null,ArcCurve:ns,CatmullRomCurve3:is,CubicBezierCurve:Wr,CubicBezierCurve3:rs,EllipseCurve:nr,LineCurve:Xr,LineCurve3:as,QuadraticBezierCurve:qr,QuadraticBezierCurve3:ss,SplineCurve:Yr}),os=class extends tn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ol[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=n){let s=r[a]-n,o=this.curves[a],l=o.getLength(),c=l===0?0:1-s/l;return o.getPointAt(c,e)}a++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,r=this.curves.length;n<r;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let r=0,a=this.curves;r<a.length;r++){let s=a[r],o=s.isEllipseCurve?t*2:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?t*s.points.length:t,l=s.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let r=t.curves[e];this.curves.push(new ol[r.type]().fromJSON(r))}return this}},bi=class extends os{constructor(t){super(),this.type="Path",this.currentPoint=new Ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Xr(this.currentPoint.clone(),new Ct(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,r){let a=new qr(this.currentPoint.clone(),new Ct(t,e),new Ct(n,r));return this.curves.push(a),this.currentPoint.set(n,r),this}bezierCurveTo(t,e,n,r,a,s){let o=new Wr(this.currentPoint.clone(),new Ct(t,e),new Ct(n,r),new Ct(a,s));return this.curves.push(o),this.currentPoint.set(a,s),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Yr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,r,a,s){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,r,a,s),this}absarc(t,e,n,r,a,s){return this.absellipse(t,e,n,n,r,a,s),this}ellipse(t,e,n,r,a,s,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,r,a,s,o,l),this}absellipse(t,e,n,r,a,s,o,l){let c=new nr(t,e,n,r,a,s,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Mi=class extends bi{constructor(t){super(t),this.uuid=hr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,r=this.holes.length;n<r;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let r=t.holes[e];this.holes.push(new bi().fromJSON(r))}return this}};function wu(i,t,e=2){let n=t&&t.length,r=n?t[0]*e:i.length,a=Bh(i,0,r,e,!0),s=[];if(!a||a.next===a.prev)return s;let o,l,c;if(n&&(a=Cu(i,t,a,e)),i.length>80*e){o=1/0,l=1/0;let h=-1/0,d=-1/0;for(let u=e;u<r;u+=e){let f=i[u],g=i[u+1];f<o&&(o=f),g<l&&(l=g),f>h&&(h=f),g>d&&(d=g)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return Zr(a,s,e,o,l,c,0),s}function Bh(i,t,e,n,r){let a;if(r===ku(i,t,e,n)>0)for(let s=t;s<e;s+=n)a=zc(s/n|0,i[s],i[s+1],a);else for(let s=e-n;s>=t;s-=n)a=zc(s/n|0,i[s],i[s+1],a);return a&&ir(a,a.next)&&(Jr(a),a=a.next),a}function wi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ir(e,e.next)||ve(e.prev,e,e.next)===0)){if(Jr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Zr(i,t,e,n,r,a,s){if(!i)return;!s&&a&&Du(i,n,r,a);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(a?Tu(i,n,r,a):Su(i)){t.push(l.i,i.i,c.i),Jr(i),i=c.next,o=c.next;continue}if(i=c,i===o){s?s===1?(i=Eu(wi(i),t),Zr(i,t,e,n,r,a,2)):s===2&&Au(i,t,e,n,r,a):Zr(wi(i),t,e,n,r,a,1);break}}}function Su(i){let t=i.prev,e=i,n=i.next;if(ve(t,e,n)>=0)return!1;let r=t.x,a=e.x,s=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(r,a,s),d=Math.min(o,l,c),u=Math.max(r,a,s),f=Math.max(o,l,c),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=f&&Tr(r,o,a,l,s,c,g.x,g.y)&&ve(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Tu(i,t,e,n){let r=i.prev,a=i,s=i.next;if(ve(r,a,s)>=0)return!1;let o=r.x,l=a.x,c=s.x,h=r.y,d=a.y,u=s.y,f=Math.min(o,l,c),g=Math.min(h,d,u),_=Math.max(o,l,c),m=Math.max(h,d,u),p=ll(f,g,t,e,n),C=ll(_,m,t,e,n),A=i.prevZ,M=i.nextZ;for(;A&&A.z>=p&&M&&M.z<=C;){if(A.x>=f&&A.x<=_&&A.y>=g&&A.y<=m&&A!==r&&A!==s&&Tr(o,h,l,d,c,u,A.x,A.y)&&ve(A.prev,A,A.next)>=0||(A=A.prevZ,M.x>=f&&M.x<=_&&M.y>=g&&M.y<=m&&M!==r&&M!==s&&Tr(o,h,l,d,c,u,M.x,M.y)&&ve(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;A&&A.z>=p;){if(A.x>=f&&A.x<=_&&A.y>=g&&A.y<=m&&A!==r&&A!==s&&Tr(o,h,l,d,c,u,A.x,A.y)&&ve(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;M&&M.z<=C;){if(M.x>=f&&M.x<=_&&M.y>=g&&M.y<=m&&M!==r&&M!==s&&Tr(o,h,l,d,c,u,M.x,M.y)&&ve(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Eu(i,t){let e=i;do{let n=e.prev,r=e.next.next;!ir(n,r)&&zh(n,e,e.next,r)&&$r(n,r)&&$r(r,n)&&(t.push(n.i,e.i,r.i),Jr(e),Jr(e.next),e=i=r),e=e.next}while(e!==i);return wi(e)}function Au(i,t,e,n,r,a){let s=i;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&Fu(s,o)){let l=Vh(s,o);s=wi(s,s.next),l=wi(l,l.next),Zr(s,t,e,n,r,a,0),Zr(l,t,e,n,r,a,0);return}o=o.next}s=s.next}while(s!==i)}function Cu(i,t,e,n){let r=[];for(let a=0,s=t.length;a<s;a++){let o=t[a]*n,l=a<s-1?t[a+1]*n:i.length,c=Bh(i,o,l,n,!1);c===c.next&&(c.steiner=!0),r.push(Nu(c))}r.sort(Ru);for(let a=0;a<r.length;a++)e=Iu(r[a],e);return e}function Ru(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(t.next.y-t.y)/(t.next.x-t.x);e=n-r}return e}function Iu(i,t){let e=Pu(i,t);if(!e)return t;let n=Vh(e,i);return wi(n,n.next),wi(e,e.next)}function Pu(i,t){let e=t,n=i.x,r=i.y,a=-1/0,s;if(ir(i,e))return e;do{if(ir(i,e.next))return e.next;if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){let d=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>a&&(a=d,s=e.x<e.next.x?e:e.next,d===n))return s}e=e.next}while(e!==t);if(!s)return null;let o=s,l=s.x,c=s.y,h=1/0;e=s;do{if(n>=e.x&&e.x>=l&&n!==e.x&&kh(r<c?n:a,r,l,c,r<c?a:n,r,e.x,e.y)){let d=Math.abs(r-e.y)/(n-e.x);$r(e,i)&&(d<h||d===h&&(e.x>s.x||e.x===s.x&&Lu(s,e)))&&(s=e,h=d)}e=e.next}while(e!==o);return s}function Lu(i,t){return ve(i.prev,i,t.prev)<0&&ve(t.next,i,i.next)<0}function Du(i,t,e,n){let r=i;do r.z===0&&(r.z=ll(r.x,r.y,t,e,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,Uu(r)}function Uu(i){let t,e=1;do{let n=i,r;i=null;let a=null;for(t=0;n;){t++;let s=n,o=0;for(let c=0;c<e&&(o++,s=s.nextZ,!!s);c++);let l=e;for(;o>0||l>0&&s;)o!==0&&(l===0||!s||n.z<=s.z)?(r=n,n=n.nextZ,o--):(r=s,s=s.nextZ,l--),a?a.nextZ=r:i=r,r.prevZ=a,a=r;n=s}a.nextZ=null,e*=2}while(t>1);return i}function ll(i,t,e,n,r){return i=(i-e)*r|0,t=(t-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Nu(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function kh(i,t,e,n,r,a,s,o){return(r-s)*(t-o)>=(i-s)*(a-o)&&(i-s)*(n-o)>=(e-s)*(t-o)&&(e-s)*(a-o)>=(r-s)*(n-o)}function Tr(i,t,e,n,r,a,s,o){return!(i===s&&t===o)&&kh(i,t,e,n,r,a,s,o)}function Fu(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Ou(i,t)&&($r(i,t)&&$r(t,i)&&Bu(i,t)&&(ve(i.prev,i,t.prev)||ve(i,t.prev,t))||ir(i,t)&&ve(i.prev,i,i.next)>0&&ve(t.prev,t,t.next)>0)}function ve(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ir(i,t){return i.x===t.x&&i.y===t.y}function zh(i,t,e,n){let r=Ha(ve(i,t,e)),a=Ha(ve(i,t,n)),s=Ha(ve(e,n,i)),o=Ha(ve(e,n,t));return!!(r!==a&&s!==o||r===0&&Va(i,e,t)||a===0&&Va(i,n,t)||s===0&&Va(e,i,n)||o===0&&Va(e,t,n))}function Va(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ha(i){return i>0?1:i<0?-1:0}function Ou(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&zh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function $r(i,t){return ve(i.prev,i,i.next)<0?ve(i,t,i.next)>=0&&ve(i,i.prev,t)>=0:ve(i,t,i.prev)<0||ve(i,i.next,t)<0}function Bu(i,t){let e=i,n=!1,r=(i.x+t.x)/2,a=(i.y+t.y)/2;do e.y>a!=e.next.y>a&&e.next.y!==e.y&&r<(e.next.x-e.x)*(a-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Vh(i,t){let e=cl(i.i,i.x,i.y),n=cl(t.i,t.x,t.y),r=i.next,a=t.prev;return i.next=t,t.prev=i,e.next=r,r.prev=e,n.next=e,e.prev=n,a.next=n,n.prev=a,n}function zc(i,t,e,n){let r=cl(i,t,e);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Jr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function cl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ku(i,t,e,n){let r=0;for(let a=t,s=e-n;a<e;a+=n)r+=(i[s]-i[a])*(i[a+1]+i[s+1]),s=a;return r}var hl=class{static triangulate(t,e,n=2){return wu(t,e,n)}},bn=class i{static area(t){let e=t.length,n=0;for(let r=e-1,a=0;a<e;r=a++)n+=t[r].x*t[a].y-t[a].x*t[r].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],r=[],a=[];Vc(t),Hc(n,t);let s=t.length;e.forEach(Vc);for(let l=0;l<e.length;l++)r.push(s),s+=e[l].length,Hc(n,e[l]);let o=hl.triangulate(n,r);for(let l=0;l<o.length;l+=3)a.push(o.slice(l,l+3));return a}};function Vc(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Hc(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Kr=class i extends ke{constructor(t=new Mi([new Ct(.5,.5),new Ct(-.5,.5),new Ct(-.5,-.5),new Ct(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,r=[],a=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];s(c)}this.setAttribute("position",new pe(r,3)),this.setAttribute("uv",new pe(a,2)),this.computeVertexNormals();function s(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,C=e.UVGenerator!==void 0?e.UVGenerator:zu,A,M=!1,I,L,S,E;p&&(A=p.getSpacedPoints(h),M=!0,u=!1,I=p.computeFrenetFrames(h,!1),L=new G,S=new G,E=new G),u||(m=0,f=0,g=0,_=0);let x=o.extractPoints(c),v=x.shape,b=x.holes;if(!bn.isClockWise(v)){v=v.reverse();for(let ct=0,ot=b.length;ct<ot;ct++){let st=b[ct];bn.isClockWise(st)&&(b[ct]=st.reverse())}}function N(ct){let st=10000000000000001e-36,lt=ct[0];for(let St=1;St<=ct.length;St++){let ft=St%ct.length,wt=ct[ft],Vt=wt.x-lt.x,Ht=wt.y-lt.y,R=Vt*Vt+Ht*Ht,y=Math.max(Math.abs(wt.x),Math.abs(wt.y),Math.abs(lt.x),Math.abs(lt.y)),$=st*y*y;if(R<=$){ct.splice(ft,1),St--;continue}lt=wt}}N(v),b.forEach(N);let W=b.length,J=v;for(let ct=0;ct<W;ct++){let ot=b[ct];v=v.concat(ot)}function q(ct,ot,st){return ot||console.error("THREE.ExtrudeGeometry: vec does not exist"),ct.clone().addScaledVector(ot,st)}let H=v.length;function Y(ct,ot,st){let lt,St,ft,wt=ct.x-ot.x,Vt=ct.y-ot.y,Ht=st.x-ct.x,R=st.y-ct.y,y=wt*wt+Vt*Vt,$=wt*R-Vt*Ht;if(Math.abs($)>Number.EPSILON){let tt=Math.sqrt(y),ht=Math.sqrt(Ht*Ht+R*R),j=ot.x-Vt/tt,Nt=ot.y+wt/tt,gt=st.x-R/ht,Ft=st.y+Ht/ht,It=((gt-j)*R-(Ft-Nt)*Ht)/(wt*R-Vt*Ht);lt=j+wt*It-ct.x,St=Nt+Vt*It-ct.y;let mt=lt*lt+St*St;if(mt<=2)return new Ct(lt,St);ft=Math.sqrt(mt/2)}else{let tt=!1;wt>Number.EPSILON?Ht>Number.EPSILON&&(tt=!0):wt<-Number.EPSILON?Ht<-Number.EPSILON&&(tt=!0):Math.sign(Vt)===Math.sign(R)&&(tt=!0),tt?(lt=-Vt,St=wt,ft=Math.sqrt(y)):(lt=wt,St=Vt,ft=Math.sqrt(y/2))}return new Ct(lt/ft,St/ft)}let ut=[];for(let ct=0,ot=J.length,st=ot-1,lt=ct+1;ct<ot;ct++,st++,lt++)st===ot&&(st=0),lt===ot&&(lt=0),ut[ct]=Y(J[ct],J[st],J[lt]);let xt=[],Tt,O=ut.concat();for(let ct=0,ot=W;ct<ot;ct++){let st=b[ct];Tt=[];for(let lt=0,St=st.length,ft=St-1,wt=lt+1;lt<St;lt++,ft++,wt++)ft===St&&(ft=0),wt===St&&(wt=0),Tt[lt]=Y(st[lt],st[ft],st[wt]);xt.push(Tt),O=O.concat(Tt)}let dt;if(m===0)dt=bn.triangulateShape(J,b);else{let ct=[],ot=[];for(let st=0;st<m;st++){let lt=st/m,St=f*Math.cos(lt*Math.PI/2),ft=g*Math.sin(lt*Math.PI/2)+_;for(let wt=0,Vt=J.length;wt<Vt;wt++){let Ht=q(J[wt],ut[wt],ft);vt(Ht.x,Ht.y,-St),lt===0&&ct.push(Ht)}for(let wt=0,Vt=W;wt<Vt;wt++){let Ht=b[wt];Tt=xt[wt];let R=[];for(let y=0,$=Ht.length;y<$;y++){let tt=q(Ht[y],Tt[y],ft);vt(tt.x,tt.y,-St),lt===0&&R.push(tt)}lt===0&&ot.push(R)}}dt=bn.triangulateShape(ct,ot)}let Lt=dt.length,qt=g+_;for(let ct=0;ct<H;ct++){let ot=u?q(v[ct],O[ct],qt):v[ct];M?(S.copy(I.normals[0]).multiplyScalar(ot.x),L.copy(I.binormals[0]).multiplyScalar(ot.y),E.copy(A[0]).add(S).add(L),vt(E.x,E.y,E.z)):vt(ot.x,ot.y,0)}for(let ct=1;ct<=h;ct++)for(let ot=0;ot<H;ot++){let st=u?q(v[ot],O[ot],qt):v[ot];M?(S.copy(I.normals[ct]).multiplyScalar(st.x),L.copy(I.binormals[ct]).multiplyScalar(st.y),E.copy(A[ct]).add(S).add(L),vt(E.x,E.y,E.z)):vt(st.x,st.y,d/h*ct)}for(let ct=m-1;ct>=0;ct--){let ot=ct/m,st=f*Math.cos(ot*Math.PI/2),lt=g*Math.sin(ot*Math.PI/2)+_;for(let St=0,ft=J.length;St<ft;St++){let wt=q(J[St],ut[St],lt);vt(wt.x,wt.y,d+st)}for(let St=0,ft=b.length;St<ft;St++){let wt=b[St];Tt=xt[St];for(let Vt=0,Ht=wt.length;Vt<Ht;Vt++){let R=q(wt[Vt],Tt[Vt],lt);M?vt(R.x,R.y+A[h-1].y,A[h-1].x+st):vt(R.x,R.y,d+st)}}}it(),at();function it(){let ct=r.length/3;if(u){let ot=0,st=H*ot;for(let lt=0;lt<Lt;lt++){let St=dt[lt];pt(St[2]+st,St[1]+st,St[0]+st)}ot=h+m*2,st=H*ot;for(let lt=0;lt<Lt;lt++){let St=dt[lt];pt(St[0]+st,St[1]+st,St[2]+st)}}else{for(let ot=0;ot<Lt;ot++){let st=dt[ot];pt(st[2],st[1],st[0])}for(let ot=0;ot<Lt;ot++){let st=dt[ot];pt(st[0]+H*h,st[1]+H*h,st[2]+H*h)}}n.addGroup(ct,r.length/3-ct,0)}function at(){let ct=r.length/3,ot=0;bt(J,ot),ot+=J.length;for(let st=0,lt=b.length;st<lt;st++){let St=b[st];bt(St,ot),ot+=St.length}n.addGroup(ct,r.length/3-ct,1)}function bt(ct,ot){let st=ct.length;for(;--st>=0;){let lt=st,St=st-1;St<0&&(St=ct.length-1);for(let ft=0,wt=h+m*2;ft<wt;ft++){let Vt=H*ft,Ht=H*(ft+1),R=ot+lt+Vt,y=ot+St+Vt,$=ot+St+Ht,tt=ot+lt+Ht;Wt(R,y,$,tt)}}}function vt(ct,ot,st){l.push(ct),l.push(ot),l.push(st)}function pt(ct,ot,st){Qt(ct),Qt(ot),Qt(st);let lt=r.length/3,St=C.generateTopUV(n,r,lt-3,lt-2,lt-1);D(St[0]),D(St[1]),D(St[2])}function Wt(ct,ot,st,lt){Qt(ct),Qt(ot),Qt(lt),Qt(ot),Qt(st),Qt(lt);let St=r.length/3,ft=C.generateSideWallUV(n,r,St-6,St-3,St-2,St-1);D(ft[0]),D(ft[1]),D(ft[3]),D(ft[1]),D(ft[2]),D(ft[3])}function Qt(ct){r.push(l[ct*3+0]),r.push(l[ct*3+1]),r.push(l[ct*3+2])}function D(ct){a.push(ct.x),a.push(ct.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Vu(e,n,t)}static fromJSON(t,e){let n=[];for(let a=0,s=t.shapes.length;a<s;a++){let o=e[t.shapes[a]];n.push(o)}let r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new ol[r.type]().fromJSON(r)),new i(n,t.options)}},zu={generateTopUV:function(i,t,e,n,r){let a=t[e*3],s=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[r*3],h=t[r*3+1];return[new Ct(a,s),new Ct(o,l),new Ct(c,h)]},generateSideWallUV:function(i,t,e,n,r,a){let s=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[r*3],f=t[r*3+1],g=t[r*3+2],_=t[a*3],m=t[a*3+1],p=t[a*3+2];return Math.abs(o-h)<Math.abs(s-c)?[new Ct(s,1-l),new Ct(c,1-d),new Ct(u,1-g),new Ct(_,1-p)]:[new Ct(o,1-l),new Ct(h,1-d),new Ct(f,1-g),new Ct(m,1-p)]}};function Vu(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let a=i[n];e.shapes.push(a.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Si=class i extends ke{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};let a=t/2,s=e/2,o=Math.floor(n),l=Math.floor(r),c=o+1,h=l+1,d=t/o,u=e/l,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){let C=p*u-s;for(let A=0;A<c;A++){let M=A*d-a;g.push(M,-C,0),_.push(0,0,1),m.push(A/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let C=0;C<o;C++){let A=C+c*p,M=C+c*(p+1),I=C+1+c*(p+1),L=C+1+c*p;f.push(A,M,L),f.push(M,I,L)}this.setIndex(f),this.setAttribute("position",new pe(g,3)),this.setAttribute("normal",new pe(_,3)),this.setAttribute("uv",new pe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var jr=class i extends ke{constructor(t=new Mi([new Ct(0,.5),new Ct(-.5,-.5),new Ct(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],r=[],a=[],s=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new pe(r,3)),this.setAttribute("normal",new pe(a,3)),this.setAttribute("uv",new pe(s,2));function c(h){let d=r.length/3,u=h.extractPoints(e),f=u.shape,g=u.holes;bn.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){let C=g[m];bn.isClockWise(C)===!0&&(g[m]=C.reverse())}let _=bn.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){let C=g[m];f=f.concat(C)}for(let m=0,p=f.length;m<p;m++){let C=f[m];r.push(C.x,C.y,0),a.push(0,0,1),s.push(C.x,C.y)}for(let m=0,p=_.length;m<p;m++){let C=_[m],A=C[0]+d,M=C[1]+d,I=C[2]+d;n.push(A,M,I),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Hu(e,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let s=e[t.shapes[r]];n.push(s)}return new i(n,t.curveSegments)}};function Hu(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let r=i[e];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t}var rr=class i extends ke{constructor(t=1,e=32,n=16,r=0,a=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:r,phiLength:a,thetaStart:s,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(s+o,Math.PI),c=0,h=[],d=new G,u=new G,f=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){let C=[],A=p/n,M=0;p===0&&s===0?M=.5/e:p===n&&l===Math.PI&&(M=-.5/e);for(let I=0;I<=e;I++){let L=I/e;d.x=-t*Math.cos(r+L*a)*Math.sin(s+A*o),d.y=t*Math.cos(s+A*o),d.z=t*Math.sin(r+L*a)*Math.sin(s+A*o),g.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),m.push(L+M,1-A),C.push(c++)}h.push(C)}for(let p=0;p<n;p++)for(let C=0;C<e;C++){let A=h[p][C+1],M=h[p][C],I=h[p+1][C],L=h[p+1][C+1];(p!==0||s>0)&&f.push(A,M,L),(p!==n-1||l<Math.PI)&&f.push(M,I,L)}this.setIndex(f),this.setAttribute("position",new pe(g,3)),this.setAttribute("normal",new pe(_,3)),this.setAttribute("uv",new pe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Qr=class i extends ke{constructor(t=1,e=.4,n=12,r=48,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:r,arc:a},n=Math.floor(n),r=Math.floor(r);let s=[],o=[],l=[],c=[],h=new G,d=new G,u=new G;for(let f=0;f<=n;f++)for(let g=0;g<=r;g++){let _=g/r*a,m=f/n*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(_),d.y=(t+e*Math.cos(m))*Math.sin(_),d.z=e*Math.sin(m),o.push(d.x,d.y,d.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(g/r),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=r;g++){let _=(r+1)*f+g-1,m=(r+1)*(f-1)+g-1,p=(r+1)*(f-1)+g,C=(r+1)*f+g;s.push(_,m,C),s.push(m,p,C)}this.setIndex(s),this.setAttribute("position",new pe(o,3)),this.setAttribute("normal",new pe(l,3)),this.setAttribute("uv",new pe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var ta=class extends Qn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Il,this.normalScale=new Ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ls=class extends Qn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Sh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},cs=class extends Qn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ga(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Gu(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ti=class{constructor(t,e,n,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,r=e[n],a=e[n-1];n:{t:{let s;e:{i:if(!(t<r)){for(let o=n+2;;){if(r===void 0){if(t<a)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(a=r,r=e[++n],t<r)break t}s=e.length;break e}if(!(t>=a)){let o=e[1];t<o&&(n=2,a=o);for(let l=n-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=a,a=e[--n-1],t>=a)break t}s=n,n=0;break e}break n}for(;n<s;){let o=n+s>>>1;t<e[o]?s=o:n=o+1}if(r=e[n],a=e[n-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,a,r)}return this.interpolate_(n,a,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,r=this.valueSize,a=t*r;for(let s=0;s!==r;++s)e[s]=n[a+s];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},hs=class extends Ti{constructor(t,e,n,r){super(t,e,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nl,endingEnd:nl}}intervalChanged_(t,e,n){let r=this.parameterPositions,a=t-2,s=t+1,o=r[a],l=r[s];if(o===void 0)switch(this.getSettings_().endingStart){case il:a=t,o=2*e-n;break;case rl:a=r.length-2,o=e+r[a]-r[a+1];break;default:a=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case il:s=t,l=2*n-e;break;case rl:s=1,l=n+r[1]-r[0];break;default:s=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=a*h,this._offsetNext=s*h}interpolate_(t,e,n,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(n-e)/(r-e),_=g*g,m=_*g,p=-u*m+2*u*_-u*g,C=(1+u)*m+(-1.5-2*u)*_+(-.5+u)*g+1,A=(-1-f)*m+(1.5+f)*_+.5*g,M=f*m-f*_;for(let I=0;I!==o;++I)a[I]=p*s[h+I]+C*s[c+I]+A*s[l+I]+M*s[d+I];return a}},ds=class extends Ti{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(r-e),d=1-h;for(let u=0;u!==o;++u)a[u]=s[c+u]*d+s[l+u]*h;return a}},us=class extends Ti{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t){return this.copySampleValue_(t-1)}},en=class{constructor(t,e,n,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ga(e,this.TimeBufferType),this.values=Ga(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ga(t.times,Array),values:Ga(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(n.interpolation=r)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new us(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ds(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new hs(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Cr:e=this.InterpolantFactoryMethodDiscrete;break;case $a:e=this.InterpolantFactoryMethodLinear;break;case Wa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Cr;case this.InterpolantFactoryMethodLinear:return $a;case this.InterpolantFactoryMethodSmooth:return Wa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]*=t}return this}trim(t,e){let n=this.times,r=n.length,a=0,s=r-1;for(;a!==r&&n[a]<t;)++a;for(;s!==-1&&n[s]>e;)--s;if(++s,a!==0||s!==r){a>=s&&(s=Math.max(s,1),a=s-1);let o=this.getValueSize();this.times=n.slice(a,s),this.values=this.values.slice(a*o,s*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,r=this.values,a=n.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let s=null;for(let o=0;o!==a;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(s!==null&&s>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,s),t=!1;break}s=l}if(r!==void 0&&Gu(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Wa,a=t.length-1,s=1;for(let o=1;o<a;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(r)l=!0;else{let d=o*n,u=d-n,f=d+n;for(let g=0;g!==n;++g){let _=e[d+g];if(_!==e[u+g]||_!==e[f+g]){l=!0;break}}}if(l){if(o!==s){t[s]=t[o];let d=o*n,u=s*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++s}}if(a>0){t[s]=t[a];for(let o=a*n,l=s*n,c=0;c!==n;++c)e[l+c]=e[o+c];++s}return s!==t.length?(this.times=t.slice(0,s),this.values=e.slice(0,s*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,r=new n(this.name,t,e);return r.createInterpolant=this.createInterpolant,r}};en.prototype.ValueTypeName="";en.prototype.TimeBufferType=Float32Array;en.prototype.ValueBufferType=Float32Array;en.prototype.DefaultInterpolation=$a;var ni=class extends en{constructor(t,e,n){super(t,e,n)}};ni.prototype.ValueTypeName="bool";ni.prototype.ValueBufferType=Array;ni.prototype.DefaultInterpolation=Cr;ni.prototype.InterpolantFactoryMethodLinear=void 0;ni.prototype.InterpolantFactoryMethodSmooth=void 0;var fs=class extends en{constructor(t,e,n,r){super(t,e,n,r)}};fs.prototype.ValueTypeName="color";var ps=class extends en{constructor(t,e,n,r){super(t,e,n,r)}};ps.prototype.ValueTypeName="number";var ms=class extends Ti{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=(n-e)/(r-e),c=t*o;for(let h=c+o;c!==h;c+=4)Bn.slerpFlat(a,0,s,c-o,s,c,l);return a}},ea=class extends en{constructor(t,e,n,r){super(t,e,n,r)}InterpolantFactoryMethodLinear(t){return new ms(this.times,this.values,this.getValueSize(),t)}};ea.prototype.ValueTypeName="quaternion";ea.prototype.InterpolantFactoryMethodSmooth=void 0;var ii=class extends en{constructor(t,e,n){super(t,e,n)}};ii.prototype.ValueTypeName="string";ii.prototype.ValueBufferType=Array;ii.prototype.DefaultInterpolation=Cr;ii.prototype.InterpolantFactoryMethodLinear=void 0;ii.prototype.InterpolantFactoryMethodSmooth=void 0;var gs=class extends en{constructor(t,e,n,r){super(t,e,n,r)}};gs.prototype.ValueTypeName="vector";var xs=class{constructor(t,e,n){let r=this,a=!1,s=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,a===!1&&r.onStart!==void 0&&r.onStart(h,s,o),a=!0},this.itemEnd=function(h){s++,r.onProgress!==void 0&&r.onProgress(h,s,o),s===o&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Hh=new xs,vs=class{constructor(t){this.manager=t!==void 0?t:Hh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(r,a){n.load(t,r,e,a)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};vs.DEFAULT_MATERIAL_NAME="__DEFAULT";var na=class extends Pe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new re(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ia=class extends na{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new re(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},el=new fe,Gc=new G,Wc=new G,dl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ct(512,512),this.mapType=vn,this.map=null,this.mapPass=null,this.matrix=new fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new er,this._frameExtents=new Ct(1,1),this._viewportCount=1,this._viewports=[new _e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Gc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Gc),Wc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Wc),e.updateMatrixWorld(),el.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(el,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(el)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Ei=class extends Fr{constructor(t=-1,e=1,n=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=n-t,s=n+t,o=r+e,l=r-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,s=a+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ul=class extends dl{constructor(){super(new Ei(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ra=class extends na{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.target=new Pe,this.shadow=new ul}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var _s=class extends We{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Fl="\\[\\]\\.:\\/",Wu=new RegExp("["+Fl+"]","g"),Ol="[^"+Fl+"]",Xu="[^"+Fl.replace("\\.","")+"]",qu=/((?:WC+[\/:])*)/.source.replace("WC",Ol),Yu=/(WCOD+)?/.source.replace("WCOD",Xu),Zu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ol),$u=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ol),Ju=new RegExp("^"+qu+Yu+Zu+$u+"$"),Ku=["material","materials","bones","map"],fl=class{constructor(t,e,n){let r=n||ue.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=n.length;r!==a;++r)n[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ue=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Wu,"")}static parseTrackName(t){let e=Ju.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let a=n.nodeName.substring(r+1);Ku.indexOf(a)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=a)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(a){for(let s=0;s<a.length;s++){let o=a[s];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},r=n(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)t[e++]=n[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,r=e.propertyName,a=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let s=t[r];if(s===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ue.Composite=fl;ue.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ue.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ue.prototype.GetterByBindingType=[ue.prototype._getValue_direct,ue.prototype._getValue_array,ue.prototype._getValue_arrayElement,ue.prototype._getValue_toArray];ue.prototype.SetterByBindingTypeAndVersioning=[[ue.prototype._setValue_direct,ue.prototype._setValue_direct_setNeedsUpdate,ue.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_array,ue.prototype._setValue_array_setNeedsUpdate,ue.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_arrayElement,ue.prototype._setValue_arrayElement_setNeedsUpdate,ue.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_fromArray,ue.prototype._setValue_fromArray_setNeedsUpdate,ue.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var xx=new Float32Array(1);var Xc=new fe,aa=class{constructor(t,e,n=0,r=1/0){this.ray=new Dr(t,e),this.near=n,this.far=r,this.camera=null,this.layers=new Qi,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Xc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Xc),this}intersectObject(t,e=!0,n=[]){return pl(t,this,n,e),n.sort(qc),n}intersectObjects(t,e=!0,n=[]){for(let r=0,a=t.length;r<a;r++)pl(t[r],this,n,e);return n.sort(qc),n}};function qc(i,t){return i.distance-t.distance}function pl(i,t,e,n){let r=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(r=!1),r===!0&&n===!0){let a=i.children;for(let s=0,o=a.length;s<o;s++)pl(a[s],t,e,!0)}}function Bl(i,t,e,n){let r=ju(n);switch(e){case El:return i*t;case Cl:return i*t/r.components*r.byteLength;case Ls:return i*t/r.components*r.byteLength;case Rl:return i*t*2/r.components*r.byteLength;case Ds:return i*t*2/r.components*r.byteLength;case Al:return i*t*3/r.components*r.byteLength;case Ye:return i*t*4/r.components*r.byteLength;case Us:return i*t*4/r.components*r.byteLength;case la:case ca:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ha:case da:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Fs:case Bs:return Math.max(i,16)*Math.max(t,8)/4;case Ns:case Os:return Math.max(i,8)*Math.max(t,8)/2;case ks:case zs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Vs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Hs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Gs:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ws:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Xs:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case qs:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ys:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Zs:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case $s:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Js:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ks:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case js:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Qs:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case to:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case eo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case no:case io:case ro:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ao:case so:return Math.ceil(i/4)*Math.ceil(t/4)*8;case oo:case lo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ju(i){switch(i){case vn:case Ml:return{byteLength:1,components:1};case sr:case wl:case or:return{byteLength:2,components:1};case Is:case Ps:return{byteLength:2,components:4};case ai:case Rs:case on:return{byteLength:4,components:1};case Sl:case Tl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function ud(){let i=null,t=!1,e=null,n=null;function r(a,s){e(a,s),n=i.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){i=a}}}function of(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){let g=d[u],_=d[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++u,d[u]=_)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){let _=d[f];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function s(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:r,remove:a,update:s}}var lf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cf=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,hf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,df=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,uf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ff=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,pf=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,mf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gf=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,xf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_f=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yf=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,bf=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Mf=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,wf=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Sf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Tf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ef=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Af=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Cf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Rf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,If=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Pf=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Lf=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Df=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Uf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Nf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ff=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Of=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Bf="gl_FragColor = linearToOutputTexel( gl_FragColor );",kf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Vf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Hf=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Gf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Wf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Xf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Yf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$f=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Jf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Kf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jf=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qf=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,tp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,ep=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,np=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ip=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,rp=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ap=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,sp=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,op=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,cp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,dp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,up=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,xp=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_p=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,bp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Mp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wp=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Sp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Ep=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Ap=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ip=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Pp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Lp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Dp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Up=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Np=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Fp=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Op=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Bp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,kp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Vp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Gp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Wp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Xp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,qp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Yp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zp=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,$p=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Jp=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Kp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tm=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,em=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,nm=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,im=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,rm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,am=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,sm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,om=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,lm=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,um=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,pm=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,mm=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,gm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_m=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,ym=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,bm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Mm=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,wm=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Sm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Tm=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Em=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Am=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Cm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Rm=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Im=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Pm=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Lm=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Dm=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Um=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Nm=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Fm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Om=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Bm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,km=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,zm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,te={alphahash_fragment:lf,alphahash_pars_fragment:cf,alphamap_fragment:hf,alphamap_pars_fragment:df,alphatest_fragment:uf,alphatest_pars_fragment:ff,aomap_fragment:pf,aomap_pars_fragment:mf,batching_pars_vertex:gf,batching_vertex:xf,begin_vertex:vf,beginnormal_vertex:_f,bsdfs:yf,iridescence_fragment:bf,bumpmap_pars_fragment:Mf,clipping_planes_fragment:wf,clipping_planes_pars_fragment:Sf,clipping_planes_pars_vertex:Tf,clipping_planes_vertex:Ef,color_fragment:Af,color_pars_fragment:Cf,color_pars_vertex:Rf,color_vertex:If,common:Pf,cube_uv_reflection_fragment:Lf,defaultnormal_vertex:Df,displacementmap_pars_vertex:Uf,displacementmap_vertex:Nf,emissivemap_fragment:Ff,emissivemap_pars_fragment:Of,colorspace_fragment:Bf,colorspace_pars_fragment:kf,envmap_fragment:zf,envmap_common_pars_fragment:Vf,envmap_pars_fragment:Hf,envmap_pars_vertex:Gf,envmap_physical_pars_fragment:tp,envmap_vertex:Wf,fog_vertex:Xf,fog_pars_vertex:qf,fog_fragment:Yf,fog_pars_fragment:Zf,gradientmap_pars_fragment:$f,lightmap_pars_fragment:Jf,lights_lambert_fragment:Kf,lights_lambert_pars_fragment:jf,lights_pars_begin:Qf,lights_toon_fragment:ep,lights_toon_pars_fragment:np,lights_phong_fragment:ip,lights_phong_pars_fragment:rp,lights_physical_fragment:ap,lights_physical_pars_fragment:sp,lights_fragment_begin:op,lights_fragment_maps:lp,lights_fragment_end:cp,logdepthbuf_fragment:hp,logdepthbuf_pars_fragment:dp,logdepthbuf_pars_vertex:up,logdepthbuf_vertex:fp,map_fragment:pp,map_pars_fragment:mp,map_particle_fragment:gp,map_particle_pars_fragment:xp,metalnessmap_fragment:vp,metalnessmap_pars_fragment:_p,morphinstance_vertex:yp,morphcolor_vertex:bp,morphnormal_vertex:Mp,morphtarget_pars_vertex:wp,morphtarget_vertex:Sp,normal_fragment_begin:Tp,normal_fragment_maps:Ep,normal_pars_fragment:Ap,normal_pars_vertex:Cp,normal_vertex:Rp,normalmap_pars_fragment:Ip,clearcoat_normal_fragment_begin:Pp,clearcoat_normal_fragment_maps:Lp,clearcoat_pars_fragment:Dp,iridescence_pars_fragment:Up,opaque_fragment:Np,packing:Fp,premultiplied_alpha_fragment:Op,project_vertex:Bp,dithering_fragment:kp,dithering_pars_fragment:zp,roughnessmap_fragment:Vp,roughnessmap_pars_fragment:Hp,shadowmap_pars_fragment:Gp,shadowmap_pars_vertex:Wp,shadowmap_vertex:Xp,shadowmask_pars_fragment:qp,skinbase_vertex:Yp,skinning_pars_vertex:Zp,skinning_vertex:$p,skinnormal_vertex:Jp,specularmap_fragment:Kp,specularmap_pars_fragment:jp,tonemapping_fragment:Qp,tonemapping_pars_fragment:tm,transmission_fragment:em,transmission_pars_fragment:nm,uv_pars_fragment:im,uv_pars_vertex:rm,uv_vertex:am,worldpos_vertex:sm,background_vert:om,background_frag:lm,backgroundCube_vert:cm,backgroundCube_frag:hm,cube_vert:dm,cube_frag:um,depth_vert:fm,depth_frag:pm,distanceRGBA_vert:mm,distanceRGBA_frag:gm,equirect_vert:xm,equirect_frag:vm,linedashed_vert:_m,linedashed_frag:ym,meshbasic_vert:bm,meshbasic_frag:Mm,meshlambert_vert:wm,meshlambert_frag:Sm,meshmatcap_vert:Tm,meshmatcap_frag:Em,meshnormal_vert:Am,meshnormal_frag:Cm,meshphong_vert:Rm,meshphong_frag:Im,meshphysical_vert:Pm,meshphysical_frag:Lm,meshtoon_vert:Dm,meshtoon_frag:Um,points_vert:Nm,points_frag:Fm,shadow_vert:Om,shadow_frag:Bm,sprite_vert:km,sprite_frag:zm},Pt={common:{diffuse:{value:new re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new Ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new re(16777215)},opacity:{value:1},center:{value:new Ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},Tn={basic:{uniforms:Le([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:Le([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new re(0)}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:Le([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new re(0)},specular:{value:new re(1118481)},shininess:{value:30}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:Le([Pt.common,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.roughnessmap,Pt.metalnessmap,Pt.fog,Pt.lights,{emissive:{value:new re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:Le([Pt.common,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.gradientmap,Pt.fog,Pt.lights,{emissive:{value:new re(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:Le([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:Le([Pt.points,Pt.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:Le([Pt.common,Pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:Le([Pt.common,Pt.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:Le([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:Le([Pt.sprite,Pt.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distanceRGBA:{uniforms:Le([Pt.common,Pt.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distanceRGBA_vert,fragmentShader:te.distanceRGBA_frag},shadow:{uniforms:Le([Pt.lights,Pt.fog,{color:{value:new re(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};Tn.physical={uniforms:Le([Tn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new Ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new Ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new re(0)},specularColor:{value:new re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new Ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};var co={r:0,b:0,g:0},Ii=new gn,Vm=new fe;function Hm(i,t,e,n,r,a,s){let o=new re(0),l=a===!0?0:1,c,h,d=null,u=0,f=null;function g(A){let M=A.isScene===!0?A.background:null;return M&&M.isTexture&&(M=(A.backgroundBlurriness>0?e:t).get(M)),M}function _(A){let M=!1,I=g(A);I===null?p(o,l):I&&I.isColor&&(p(I,1),M=!0);let L=i.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,s):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(A,M){let I=g(M);I&&(I.isCubeTexture||I.mapping===sa)?(h===void 0&&(h=new qe(new ei(1,1,1),new xn({name:"BackgroundCubeMaterial",uniforms:Ri(Tn.backgroundCube.uniforms),vertexShader:Tn.backgroundCube.vertexShader,fragmentShader:Tn.backgroundCube.fragmentShader,side:ze,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(L,S,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),Ii.copy(M.backgroundRotation),Ii.x*=-1,Ii.y*=-1,Ii.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1&&(Ii.y*=-1,Ii.z*=-1),h.material.uniforms.envMap.value=I,h.material.uniforms.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Vm.makeRotationFromEuler(Ii)),h.material.toneMapped=ae.getTransfer(I.colorSpace)!==oe,(d!==I||u!==I.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,d=I,u=I.version,f=i.toneMapping),h.layers.enableAll(),A.unshift(h,h.geometry,h.material,0,0,null)):I&&I.isTexture&&(c===void 0&&(c=new qe(new Si(2,2),new xn({name:"BackgroundMaterial",uniforms:Ri(Tn.background.uniforms),vertexShader:Tn.background.vertexShader,fragmentShader:Tn.background.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=I,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=ae.getTransfer(I.colorSpace)!==oe,I.matrixAutoUpdate===!0&&I.updateMatrix(),c.material.uniforms.uvTransform.value.copy(I.matrix),(d!==I||u!==I.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,d=I,u=I.version,f=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null))}function p(A,M){A.getRGB(co,Ul(i)),n.buffers.color.setClear(co.r,co.g,co.b,M,s)}function C(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(A,M=1){o.set(A),l=M,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(A){l=A,p(o,l)},render:_,addToRenderList:m,dispose:C}}function Gm(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=u(null),a=r,s=!1;function o(v,b,P,N,W){let J=!1,q=d(N,P,b);a!==q&&(a=q,c(a.object)),J=f(v,N,P,W),J&&g(v,N,P,W),W!==null&&t.update(W,i.ELEMENT_ARRAY_BUFFER),(J||s)&&(s=!1,M(v,b,P,N),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return i.createVertexArray()}function c(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function d(v,b,P){let N=P.wireframe===!0,W=n[v.id];W===void 0&&(W={},n[v.id]=W);let J=W[b.id];J===void 0&&(J={},W[b.id]=J);let q=J[N];return q===void 0&&(q=u(l()),J[N]=q),q}function u(v){let b=[],P=[],N=[];for(let W=0;W<e;W++)b[W]=0,P[W]=0,N[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:P,attributeDivisors:N,object:v,attributes:{},index:null}}function f(v,b,P,N){let W=a.attributes,J=b.attributes,q=0,H=P.getAttributes();for(let Y in H)if(H[Y].location>=0){let xt=W[Y],Tt=J[Y];if(Tt===void 0&&(Y==="instanceMatrix"&&v.instanceMatrix&&(Tt=v.instanceMatrix),Y==="instanceColor"&&v.instanceColor&&(Tt=v.instanceColor)),xt===void 0||xt.attribute!==Tt||Tt&&xt.data!==Tt.data)return!0;q++}return a.attributesNum!==q||a.index!==N}function g(v,b,P,N){let W={},J=b.attributes,q=0,H=P.getAttributes();for(let Y in H)if(H[Y].location>=0){let xt=J[Y];xt===void 0&&(Y==="instanceMatrix"&&v.instanceMatrix&&(xt=v.instanceMatrix),Y==="instanceColor"&&v.instanceColor&&(xt=v.instanceColor));let Tt={};Tt.attribute=xt,xt&&xt.data&&(Tt.data=xt.data),W[Y]=Tt,q++}a.attributes=W,a.attributesNum=q,a.index=N}function _(){let v=a.newAttributes;for(let b=0,P=v.length;b<P;b++)v[b]=0}function m(v){p(v,0)}function p(v,b){let P=a.newAttributes,N=a.enabledAttributes,W=a.attributeDivisors;P[v]=1,N[v]===0&&(i.enableVertexAttribArray(v),N[v]=1),W[v]!==b&&(i.vertexAttribDivisor(v,b),W[v]=b)}function C(){let v=a.newAttributes,b=a.enabledAttributes;for(let P=0,N=b.length;P<N;P++)b[P]!==v[P]&&(i.disableVertexAttribArray(P),b[P]=0)}function A(v,b,P,N,W,J,q){q===!0?i.vertexAttribIPointer(v,b,P,W,J):i.vertexAttribPointer(v,b,P,N,W,J)}function M(v,b,P,N){_();let W=N.attributes,J=P.getAttributes(),q=b.defaultAttributeValues;for(let H in J){let Y=J[H];if(Y.location>=0){let ut=W[H];if(ut===void 0&&(H==="instanceMatrix"&&v.instanceMatrix&&(ut=v.instanceMatrix),H==="instanceColor"&&v.instanceColor&&(ut=v.instanceColor)),ut!==void 0){let xt=ut.normalized,Tt=ut.itemSize,O=t.get(ut);if(O===void 0)continue;let dt=O.buffer,Lt=O.type,qt=O.bytesPerElement,it=Lt===i.INT||Lt===i.UNSIGNED_INT||ut.gpuType===Rs;if(ut.isInterleavedBufferAttribute){let at=ut.data,bt=at.stride,vt=ut.offset;if(at.isInstancedInterleavedBuffer){for(let pt=0;pt<Y.locationSize;pt++)p(Y.location+pt,at.meshPerAttribute);v.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let pt=0;pt<Y.locationSize;pt++)m(Y.location+pt);i.bindBuffer(i.ARRAY_BUFFER,dt);for(let pt=0;pt<Y.locationSize;pt++)A(Y.location+pt,Tt/Y.locationSize,Lt,xt,bt*qt,(vt+Tt/Y.locationSize*pt)*qt,it)}else{if(ut.isInstancedBufferAttribute){for(let at=0;at<Y.locationSize;at++)p(Y.location+at,ut.meshPerAttribute);v.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let at=0;at<Y.locationSize;at++)m(Y.location+at);i.bindBuffer(i.ARRAY_BUFFER,dt);for(let at=0;at<Y.locationSize;at++)A(Y.location+at,Tt/Y.locationSize,Lt,xt,Tt*qt,Tt/Y.locationSize*at*qt,it)}}else if(q!==void 0){let xt=q[H];if(xt!==void 0)switch(xt.length){case 2:i.vertexAttrib2fv(Y.location,xt);break;case 3:i.vertexAttrib3fv(Y.location,xt);break;case 4:i.vertexAttrib4fv(Y.location,xt);break;default:i.vertexAttrib1fv(Y.location,xt)}}}}C()}function I(){E();for(let v in n){let b=n[v];for(let P in b){let N=b[P];for(let W in N)h(N[W].object),delete N[W];delete b[P]}delete n[v]}}function L(v){if(n[v.id]===void 0)return;let b=n[v.id];for(let P in b){let N=b[P];for(let W in N)h(N[W].object),delete N[W];delete b[P]}delete n[v.id]}function S(v){for(let b in n){let P=n[b];if(P[v.id]===void 0)continue;let N=P[v.id];for(let W in N)h(N[W].object),delete N[W];delete P[v.id]}}function E(){x(),s=!0,a!==r&&(a=r,c(a.object))}function x(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:E,resetDefaultState:x,dispose:I,releaseStatesOfGeometry:L,releaseStatesOfProgram:S,initAttributes:_,enableAttribute:m,disableUnusedAttributes:C}}function Wm(i,t,e){let n;function r(c){n=c}function a(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function s(c,h,d){d!==0&&(i.drawArraysInstanced(n,c,h,d),e.update(h,n,d))}function o(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let f=0;for(let g=0;g<d;g++)f+=h[g];e.update(f,n,1)}function l(c,h,d,u){if(d===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)s(c[g],h[g],u[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,d);let g=0;for(let _=0;_<d;_++)g+=h[_]*u[_];e.update(g,n,1)}}this.setMode=r,this.render=a,this.renderInstances=s,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Xm(i,t,e,n){let r;function a(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let S=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function s(S){return!(S!==Ye&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(S){let E=S===or&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(S!==vn&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==on&&!E)}function l(S){if(S==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),C=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=g>0,L=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:C,maxVaryings:A,maxFragmentUniforms:M,vertexTextures:I,maxSamples:L}}function qm(i){let t=this,e=null,n=0,r=!1,a=!1,s=new yn,o=new jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||r;return r=u,n=d.length,f},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let g=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,p=i.get(d);if(!r||g===null||g.length===0||a&&!m)a?h(null):c();else{let C=a?0:n,A=C*4,M=p.clippingState||null;l.value=M,M=h(g,u,A,f);for(let I=0;I!==A;++I)M[I]=e[I];p.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=C}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,g){let _=d!==null?d.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let p=f+_*4,C=u.matrixWorldInverse;o.getNormalMatrix(C),(m===null||m.length<p)&&(m=new Float32Array(p));for(let A=0,M=f;A!==_;++A,M+=4)s.copy(d[A]).applyMatrix4(C,o),s.normal.toArray(m,M),m[M+3]=s.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function Ym(i){let t=new WeakMap;function e(s,o){return o===ar?s.mapping=Ai:o===As&&(s.mapping=Ci),s}function n(s){if(s&&s.isTexture){let o=s.mapping;if(o===ar||o===As)if(t.has(s)){let l=t.get(s).texture;return e(l,s.mapping)}else{let l=s.image;if(l&&l.height>0){let c=new es(l.height);return c.fromEquirectangularTexture(i,s),t.set(s,c),s.addEventListener("dispose",r),e(c.texture,s.mapping)}else return null}}return s}function r(s){let o=s.target;o.removeEventListener("dispose",r);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function a(){t=new WeakMap}return{get:n,dispose:a}}var ur=4,Gh=[.125,.215,.35,.446,.526,.582],Di=20,kl=new Ei,Wh=new re,zl=null,Vl=0,Hl=0,Gl=!1,Li=(1+Math.sqrt(5))/2,dr=1/Li,Xh=[new G(-Li,dr,0),new G(Li,dr,0),new G(-dr,0,Li),new G(dr,0,Li),new G(0,Li,-dr),new G(0,Li,dr),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)],Zm=new G,pr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,r=100,a={}){let{size:s=256,position:o=Zm}=a;zl=this._renderer.getRenderTarget(),Vl=this._renderer.getActiveCubeFace(),Hl=this._renderer.getActiveMipmapLevel(),Gl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(s);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,r,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(zl,Vl,Hl),this._renderer.xr.enabled=Gl,t.scissorTest=!1,ho(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ai||t.mapping===Ci?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),zl=this._renderer.getRenderTarget(),Vl=this._renderer.getActiveCubeFace(),Hl=this._renderer.getActiveMipmapLevel(),Gl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:pn,minFilter:pn,generateMipmaps:!1,type:or,format:Ye,colorSpace:yi,depthBuffer:!1},r=qh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=qh(t,e,n);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=$m(a)),this._blurMaterial=Jm(a,t,e)}return r}_compileMaterial(t){let e=new qe(this._lodPlanes[0],t);this._renderer.compile(e,kl)}_sceneToCubeUV(t,e,n,r,a){let l=new We(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,f=d.toneMapping;d.getClearColor(Wh),d.toneMapping=zn,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(r),d.clearDepth(),d.setRenderTarget(null));let _=new ti({name:"PMREM.Background",side:ze,depthWrite:!1,depthTest:!1}),m=new qe(new ei,_),p=!1,C=t.background;C?C.isColor&&(_.color.copy(C),t.background=null,p=!0):(_.color.copy(Wh),p=!0);for(let A=0;A<6;A++){let M=A%3;M===0?(l.up.set(0,c[A],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x+h[A],a.y,a.z)):M===1?(l.up.set(0,0,c[A]),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y+h[A],a.z)):(l.up.set(0,c[A],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y,a.z+h[A]));let I=this._cubeSize;ho(r,M*I,A>2?I:0,I,I),d.setRenderTarget(r),p&&d.render(m,l),d.render(t,l)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=f,d.autoClear=u,t.background=C}_textureToCubeUV(t,e){let n=this._renderer,r=t.mapping===Ai||t.mapping===Ci;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Yh());let a=r?this._cubemapMaterial:this._equirectMaterial,s=new qe(this._lodPlanes[0],a),o=a.uniforms;o.envMap.value=t;let l=this._cubeSize;ho(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(s,kl)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let r=this._lodPlanes.length;for(let a=1;a<r;a++){let s=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=Xh[(r-a-1)%Xh.length];this._blur(t,a-1,a,s,o)}e.autoClear=n}_blur(t,e,n,r,a){let s=this._pingPongRenderTarget;this._halfBlur(t,s,e,n,r,"latitudinal",a),this._halfBlur(s,t,n,n,r,"longitudinal",a)}_halfBlur(t,e,n,r,a,s,o){let l=this._renderer,c=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new qe(this._lodPlanes[r],c),u=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(a)?Math.PI/(2*f):2*Math.PI/(2*Di-1),_=a/g,m=isFinite(a)?1+Math.floor(h*_):Di;m>Di&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Di}`);let p=[],C=0;for(let S=0;S<Di;++S){let E=S/_,x=Math.exp(-E*E/2);p.push(x),S===0?C+=x:S<m&&(C+=2*x)}for(let S=0;S<p.length;S++)p[S]=p[S]/C;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=s==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:A}=this;u.dTheta.value=g,u.mipInt.value=A-n;let M=this._sizeLods[r],I=3*M*(r>A-ur?r-A+ur:0),L=4*(this._cubeSize-M);ho(e,I,L,3*M,2*M),l.setRenderTarget(e),l.render(d,kl)}};function $m(i){let t=[],e=[],n=[],r=i,a=i-ur+1+Gh.length;for(let s=0;s<a;s++){let o=Math.pow(2,r);e.push(o);let l=1/o;s>i-ur?l=Gh[s-i+ur-1]:s===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,g=6,_=3,m=2,p=1,C=new Float32Array(_*g*f),A=new Float32Array(m*g*f),M=new Float32Array(p*g*f);for(let L=0;L<f;L++){let S=L%3*2/3-1,E=L>2?0:-1,x=[S,E,0,S+2/3,E,0,S+2/3,E+1,0,S,E,0,S+2/3,E+1,0,S,E+1,0];C.set(x,_*g*L),A.set(u,m*g*L);let v=[L,L,L,L,L,L];M.set(v,p*g*L)}let I=new ke;I.setAttribute("position",new Oe(C,_)),I.setAttribute("uv",new Oe(A,m)),I.setAttribute("faceIndex",new Oe(M,p)),t.push(I),r>ur&&r--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function qh(i,t,e){let n=new Mn(i,t,e);return n.texture.mapping=sa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ho(i,t,e,n,r){i.viewport.set(t,e,n,r),i.scissor.set(t,e,n,r)}function Jm(i,t,e){let n=new Float32Array(Di),r=new G(0,1,0);return new xn({name:"SphericalGaussianBlur",defines:{n:Di,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Ql(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:kn,depthTest:!1,depthWrite:!1})}function Yh(){return new xn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ql(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:kn,depthTest:!1,depthWrite:!1})}function Zh(){return new xn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ql(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:kn,depthTest:!1,depthWrite:!1})}function Ql(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Km(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===ar||l===As,h=l===Ai||l===Ci;if(c||h){let d=t.get(o),u=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new pr(i)),d=c?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{let f=o.image;return c&&f&&f.height>0||h&&f&&r(f)?(e===null&&(e=new pr(i)),d=c?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",a),d.texture):null}}}return o}function r(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function a(o){let l=o.target;l.removeEventListener("dispose",a);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function s(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:s}}function jm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let r=e(n);return r===null&&Ji("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function Qm(i,t,e,n){let r={},a=new WeakMap;function s(d){let u=d.target;u.index!==null&&t.remove(u.index);for(let g in u.attributes)t.remove(u.attributes[g]);u.removeEventListener("dispose",s),delete r[u.id];let f=a.get(u);f&&(t.remove(f),a.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(d,u){return r[u.id]===!0||(u.addEventListener("dispose",s),r[u.id]=!0,e.memory.geometries++),u}function l(d){let u=d.attributes;for(let f in u)t.update(u[f],i.ARRAY_BUFFER)}function c(d){let u=[],f=d.index,g=d.attributes.position,_=0;if(f!==null){let C=f.array;_=f.version;for(let A=0,M=C.length;A<M;A+=3){let I=C[A+0],L=C[A+1],S=C[A+2];u.push(I,L,L,S,S,I)}}else if(g!==void 0){let C=g.array;_=g.version;for(let A=0,M=C.length/3-1;A<M;A+=3){let I=A+0,L=A+1,S=A+2;u.push(I,L,L,S,S,I)}}else return;let m=new(Dl(u)?Nr:Ur)(u,1);m.version=_;let p=a.get(d);p&&t.remove(p),a.set(d,m)}function h(d){let u=a.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return a.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function tg(i,t,e){let n;function r(u){n=u}let a,s;function o(u){a=u.type,s=u.bytesPerElement}function l(u,f){i.drawElements(n,f,a,u*s),e.update(f,n,1)}function c(u,f,g){g!==0&&(i.drawElementsInstanced(n,f,a,u*s,g),e.update(f,n,g))}function h(u,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,a,u,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function d(u,f,g,_){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)c(u[p]/s,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,a,u,0,_,0,g);let p=0;for(let C=0;C<g;C++)p+=f[C]*_[C];e.update(p,n,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function eg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,s,o){switch(e.calls++,s){case i.TRIANGLES:e.triangles+=o*(a/3);break;case i.LINES:e.lines+=o*(a/2);break;case i.LINE_STRIP:e.lines+=o*(a-1);break;case i.LINE_LOOP:e.lines+=o*a;break;case i.POINTS:e.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",s);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function ng(i,t,e){let n=new WeakMap,r=new _e;function a(s,o,l){let c=s.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let x=function(){S.dispose(),n.delete(o),o.removeEventListener("dispose",x)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],C=o.morphAttributes.color||[],A=0;f===!0&&(A=1),g===!0&&(A=2),_===!0&&(A=3);let M=o.attributes.position.count*A,I=1;M>t.maxTextureSize&&(I=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let L=new Float32Array(M*I*4*d),S=new Lr(L,M,I,d);S.type=on,S.needsUpdate=!0;let E=A*4;for(let v=0;v<d;v++){let b=m[v],P=p[v],N=C[v],W=M*I*4*v;for(let J=0;J<b.count;J++){let q=J*E;f===!0&&(r.fromBufferAttribute(b,J),L[W+q+0]=r.x,L[W+q+1]=r.y,L[W+q+2]=r.z,L[W+q+3]=0),g===!0&&(r.fromBufferAttribute(P,J),L[W+q+4]=r.x,L[W+q+5]=r.y,L[W+q+6]=r.z,L[W+q+7]=0),_===!0&&(r.fromBufferAttribute(N,J),L[W+q+8]=r.x,L[W+q+9]=r.y,L[W+q+10]=r.z,L[W+q+11]=N.itemSize===4?r.w:1)}}u={count:d,texture:S,size:new Ct(M,I)},n.set(o,u),o.addEventListener("dispose",x)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",s.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:a}}function ig(i,t,e,n){let r=new WeakMap;function a(l){let c=n.render.frame,h=l.geometry,d=t.get(l,h);if(r.get(d)!==c&&(t.update(d),r.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;r.get(u)!==c&&(u.update(),r.set(u,c))}return d}function s(){r=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:a,dispose:s}}var fd=new Be,$h=new Vr(1,1),pd=new Lr,md=new Qa,gd=new Or,Jh=[],Kh=[],jh=new Float32Array(16),Qh=new Float32Array(9),td=new Float32Array(4);function mr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let r=t*e,a=Jh[r];if(a===void 0&&(a=new Float32Array(r),Jh[r]=a),t!==0){n.toArray(a,0);for(let s=1,o=0;s!==t;++s)o+=e,i[s].toArray(a,o)}return a}function Se(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Te(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function po(i,t){let e=Kh[t];e===void 0&&(e=new Int32Array(t),Kh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function rg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function ag(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Se(e,t))return;i.uniform2fv(this.addr,t),Te(e,t)}}function sg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Se(e,t))return;i.uniform3fv(this.addr,t),Te(e,t)}}function og(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Se(e,t))return;i.uniform4fv(this.addr,t),Te(e,t)}}function lg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Se(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Te(e,t)}else{if(Se(e,n))return;td.set(n),i.uniformMatrix2fv(this.addr,!1,td),Te(e,n)}}function cg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Se(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Te(e,t)}else{if(Se(e,n))return;Qh.set(n),i.uniformMatrix3fv(this.addr,!1,Qh),Te(e,n)}}function hg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Se(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Te(e,t)}else{if(Se(e,n))return;jh.set(n),i.uniformMatrix4fv(this.addr,!1,jh),Te(e,n)}}function dg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function ug(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Se(e,t))return;i.uniform2iv(this.addr,t),Te(e,t)}}function fg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Se(e,t))return;i.uniform3iv(this.addr,t),Te(e,t)}}function pg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Se(e,t))return;i.uniform4iv(this.addr,t),Te(e,t)}}function mg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function gg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Se(e,t))return;i.uniform2uiv(this.addr,t),Te(e,t)}}function xg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Se(e,t))return;i.uniform3uiv(this.addr,t),Te(e,t)}}function vg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Se(e,t))return;i.uniform4uiv(this.addr,t),Te(e,t)}}function _g(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let a;this.type===i.SAMPLER_2D_SHADOW?($h.compareFunction=Pl,a=$h):a=fd,e.setTexture2D(t||a,r)}function yg(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||md,r)}function bg(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTextureCube(t||gd,r)}function Mg(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||pd,r)}function wg(i){switch(i){case 5126:return rg;case 35664:return ag;case 35665:return sg;case 35666:return og;case 35674:return lg;case 35675:return cg;case 35676:return hg;case 5124:case 35670:return dg;case 35667:case 35671:return ug;case 35668:case 35672:return fg;case 35669:case 35673:return pg;case 5125:return mg;case 36294:return gg;case 36295:return xg;case 36296:return vg;case 35678:case 36198:case 36298:case 36306:case 35682:return _g;case 35679:case 36299:case 36307:return yg;case 35680:case 36300:case 36308:case 36293:return bg;case 36289:case 36303:case 36311:case 36292:return Mg}}function Sg(i,t){i.uniform1fv(this.addr,t)}function Tg(i,t){let e=mr(t,this.size,2);i.uniform2fv(this.addr,e)}function Eg(i,t){let e=mr(t,this.size,3);i.uniform3fv(this.addr,e)}function Ag(i,t){let e=mr(t,this.size,4);i.uniform4fv(this.addr,e)}function Cg(i,t){let e=mr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Rg(i,t){let e=mr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Ig(i,t){let e=mr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Pg(i,t){i.uniform1iv(this.addr,t)}function Lg(i,t){i.uniform2iv(this.addr,t)}function Dg(i,t){i.uniform3iv(this.addr,t)}function Ug(i,t){i.uniform4iv(this.addr,t)}function Ng(i,t){i.uniform1uiv(this.addr,t)}function Fg(i,t){i.uniform2uiv(this.addr,t)}function Og(i,t){i.uniform3uiv(this.addr,t)}function Bg(i,t){i.uniform4uiv(this.addr,t)}function kg(i,t,e){let n=this.cache,r=t.length,a=po(e,r);Se(n,a)||(i.uniform1iv(this.addr,a),Te(n,a));for(let s=0;s!==r;++s)e.setTexture2D(t[s]||fd,a[s])}function zg(i,t,e){let n=this.cache,r=t.length,a=po(e,r);Se(n,a)||(i.uniform1iv(this.addr,a),Te(n,a));for(let s=0;s!==r;++s)e.setTexture3D(t[s]||md,a[s])}function Vg(i,t,e){let n=this.cache,r=t.length,a=po(e,r);Se(n,a)||(i.uniform1iv(this.addr,a),Te(n,a));for(let s=0;s!==r;++s)e.setTextureCube(t[s]||gd,a[s])}function Hg(i,t,e){let n=this.cache,r=t.length,a=po(e,r);Se(n,a)||(i.uniform1iv(this.addr,a),Te(n,a));for(let s=0;s!==r;++s)e.setTexture2DArray(t[s]||pd,a[s])}function Gg(i){switch(i){case 5126:return Sg;case 35664:return Tg;case 35665:return Eg;case 35666:return Ag;case 35674:return Cg;case 35675:return Rg;case 35676:return Ig;case 5124:case 35670:return Pg;case 35667:case 35671:return Lg;case 35668:case 35672:return Dg;case 35669:case 35673:return Ug;case 5125:return Ng;case 36294:return Fg;case 36295:return Og;case 36296:return Bg;case 35678:case 36198:case 36298:case 36306:case 35682:return kg;case 35679:case 36299:case 36307:return zg;case 35680:case 36300:case 36308:case 36293:return Vg;case 36289:case 36303:case 36311:case 36292:return Hg}}var Xl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=wg(e.type)}},ql=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Gg(e.type)}},Yl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let r=this.seq;for(let a=0,s=r.length;a!==s;++a){let o=r[a];o.setValue(t,e[o.id],n)}}},Wl=/(\w+)(\])?(\[|\.)?/g;function ed(i,t){i.seq.push(t),i.map[t.id]=t}function Wg(i,t,e){let n=i.name,r=n.length;for(Wl.lastIndex=0;;){let a=Wl.exec(n),s=Wl.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&s+2===r){ed(e,c===void 0?new Xl(o,i,t):new ql(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new Yl(o),ed(e,d)),e=d}}}var fr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let a=t.getActiveUniform(e,r),s=t.getUniformLocation(e,a.name);Wg(a,s,this)}}setValue(t,e,n,r){let a=this.map[e];a!==void 0&&a.setValue(t,n,r)}setOptional(t,e,n){let r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let a=0,s=e.length;a!==s;++a){let o=e[a],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,r)}}static seqWithValue(t,e){let n=[];for(let r=0,a=t.length;r!==a;++r){let s=t[r];s.id in e&&n.push(s)}return n}};function nd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Xg=37297,qg=0;function Yg(i,t){let e=i.split(`
`),n=[],r=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let s=r;s<a;s++){let o=s+1;n.push(`${o===t?">":" "} ${o}: ${e[s]}`)}return n.join(`
`)}var id=new jt;function Zg(i){ae._getMatrix(id,ae.workingColorSpace,i);let t=`mat3( ${id.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(i)){case Rr:return[t,"LinearTransferOETF"];case oe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function rd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),a=(i.getShaderInfoLog(t)||"").trim();if(n&&a==="")return"";let s=/ERROR: 0:(\d+)/.exec(a);if(s){let o=parseInt(s[1]);return e.toUpperCase()+`

`+a+`

`+Yg(i.getShaderSource(t),o)}else return a}function $g(i,t){let e=Zg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Jg(i,t){let e;switch(t){case gh:e="Linear";break;case xh:e="Reinhard";break;case vh:e="Cineon";break;case _h:e="ACESFilmic";break;case bh:e="AgX";break;case Mh:e="Neutral";break;case yh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var uo=new G;function Kg(){ae.getLuminanceCoefficients(uo);let i=uo.x.toFixed(4),t=uo.y.toFixed(4),e=uo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ua).join(`
`)}function Qg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function t0(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let a=i.getActiveAttrib(t,r),s=a.name,o=1;a.type===i.FLOAT_MAT2&&(o=2),a.type===i.FLOAT_MAT3&&(o=3),a.type===i.FLOAT_MAT4&&(o=4),e[s]={type:a.type,location:i.getAttribLocation(t,s),locationSize:o}}return e}function ua(i){return i!==""}function ad(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function sd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var e0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zl(i){return i.replace(e0,i0)}var n0=new Map;function i0(i,t){let e=te[t];if(e===void 0){let n=n0.get(t);if(n!==void 0)e=te[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Zl(e)}var r0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function od(i){return i.replace(r0,a0)}function a0(i,t,e,n){let r="";for(let a=parseInt(t);a<parseInt(e);a++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function ld(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function s0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===gl?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===$c?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===wn&&(t="SHADOWMAP_TYPE_VSM"),t}function o0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ai:case Ci:t="ENVMAP_TYPE_CUBE";break;case sa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function l0(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ci:t="ENVMAP_MODE_REFRACTION";break}return t}function c0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case yl:t="ENVMAP_BLENDING_MULTIPLY";break;case ph:t="ENVMAP_BLENDING_MIX";break;case mh:t="ENVMAP_BLENDING_ADD";break}return t}function h0(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function d0(i,t,e,n){let r=i.getContext(),a=e.defines,s=e.vertexShader,o=e.fragmentShader,l=s0(e),c=o0(e),h=l0(e),d=c0(e),u=h0(e),f=jg(e),g=Qg(a),_=r.createProgram(),m,p,C=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ua).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ua).join(`
`),p.length>0&&(p+=`
`)):(m=[ld(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ua).join(`
`),p=[ld(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==zn?"#define TONE_MAPPING":"",e.toneMapping!==zn?te.tonemapping_pars_fragment:"",e.toneMapping!==zn?Jg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,$g("linearToOutputTexel",e.outputColorSpace),Kg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ua).join(`
`)),s=Zl(s),s=ad(s,e),s=sd(s,e),o=Zl(o),o=ad(o,e),o=sd(o,e),s=od(s),o=od(o),e.isRawShaderMaterial!==!0&&(C=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Ll?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ll?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let A=C+m+s,M=C+p+o,I=nd(r,r.VERTEX_SHADER,A),L=nd(r,r.FRAGMENT_SHADER,M);r.attachShader(_,I),r.attachShader(_,L),e.index0AttributeName!==void 0?r.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function S(b){if(i.debug.checkShaderErrors){let P=r.getProgramInfoLog(_)||"",N=r.getShaderInfoLog(I)||"",W=r.getShaderInfoLog(L)||"",J=P.trim(),q=N.trim(),H=W.trim(),Y=!0,ut=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,_,I,L);else{let xt=rd(r,I,"vertex"),Tt=rd(r,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+J+`
`+xt+`
`+Tt)}else J!==""?console.warn("THREE.WebGLProgram: Program Info Log:",J):(q===""||H==="")&&(ut=!1);ut&&(b.diagnostics={runnable:Y,programLog:J,vertexShader:{log:q,prefix:m},fragmentShader:{log:H,prefix:p}})}r.deleteShader(I),r.deleteShader(L),E=new fr(r,_),x=t0(r,_)}let E;this.getUniforms=function(){return E===void 0&&S(this),E};let x;this.getAttributes=function(){return x===void 0&&S(this),x};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=r.getProgramParameter(_,Xg)),v},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=qg++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=I,this.fragmentShader=L,this}var u0=0,$l=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,r=this._getShaderStage(e),a=this._getShaderStage(n),s=this._getShaderCacheForMaterial(t);return s.has(r)===!1&&(s.add(r),r.usedTimes++),s.has(a)===!1&&(s.add(a),a.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Jl(t),e.set(t,n)),n}},Jl=class{constructor(t){this.id=u0++,this.code=t,this.usedTimes=0}};function f0(i,t,e,n,r,a,s){let o=new Qi,l=new $l,c=new Set,h=[],d=r.logarithmicDepthBuffer,u=r.vertexTextures,f=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(x){return c.add(x),x===0?"uv":`uv${x}`}function m(x,v,b,P,N){let W=P.fog,J=N.geometry,q=x.isMeshStandardMaterial?P.environment:null,H=(x.isMeshStandardMaterial?e:t).get(x.envMap||q),Y=H&&H.mapping===sa?H.image.height:null,ut=g[x.type];x.precision!==null&&(f=r.getMaxPrecision(x.precision),f!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",f,"instead."));let xt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Tt=xt!==void 0?xt.length:0,O=0;J.morphAttributes.position!==void 0&&(O=1),J.morphAttributes.normal!==void 0&&(O=2),J.morphAttributes.color!==void 0&&(O=3);let dt,Lt,qt,it;if(ut){let U=Tn[ut];dt=U.vertexShader,Lt=U.fragmentShader}else dt=x.vertexShader,Lt=x.fragmentShader,l.update(x),qt=l.getVertexShaderID(x),it=l.getFragmentShaderID(x);let at=i.getRenderTarget(),bt=i.state.buffers.depth.getReversed(),vt=N.isInstancedMesh===!0,pt=N.isBatchedMesh===!0,Wt=!!x.map,Qt=!!x.matcap,D=!!H,ct=!!x.aoMap,ot=!!x.lightMap,st=!!x.bumpMap,lt=!!x.normalMap,St=!!x.displacementMap,ft=!!x.emissiveMap,wt=!!x.metalnessMap,Vt=!!x.roughnessMap,Ht=x.anisotropy>0,R=x.clearcoat>0,y=x.dispersion>0,$=x.iridescence>0,tt=x.sheen>0,ht=x.transmission>0,j=Ht&&!!x.anisotropyMap,Nt=R&&!!x.clearcoatMap,gt=R&&!!x.clearcoatNormalMap,Ft=R&&!!x.clearcoatRoughnessMap,It=$&&!!x.iridescenceMap,mt=$&&!!x.iridescenceThicknessMap,Et=tt&&!!x.sheenColorMap,zt=tt&&!!x.sheenRoughnessMap,Ut=!!x.specularMap,At=!!x.specularColorMap,Yt=!!x.specularIntensityMap,k=ht&&!!x.transmissionMap,w=ht&&!!x.thicknessMap,F=!!x.gradientMap,z=!!x.alphaMap,V=x.alphaTest>0,B=!!x.alphaHash,nt=!!x.extensions,_t=zn;x.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(_t=i.toneMapping);let Rt={shaderID:ut,shaderType:x.type,shaderName:x.name,vertexShader:dt,fragmentShader:Lt,defines:x.defines,customVertexShaderID:qt,customFragmentShaderID:it,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:f,batching:pt,batchingColor:pt&&N._colorsTexture!==null,instancing:vt,instancingColor:vt&&N.instanceColor!==null,instancingMorph:vt&&N.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:at===null?i.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:yi,alphaToCoverage:!!x.alphaToCoverage,map:Wt,matcap:Qt,envMap:D,envMapMode:D&&H.mapping,envMapCubeUVHeight:Y,aoMap:ct,lightMap:ot,bumpMap:st,normalMap:lt,displacementMap:u&&St,emissiveMap:ft,normalMapObjectSpace:lt&&x.normalMapType===Eh,normalMapTangentSpace:lt&&x.normalMapType===Il,metalnessMap:wt,roughnessMap:Vt,anisotropy:Ht,anisotropyMap:j,clearcoat:R,clearcoatMap:Nt,clearcoatNormalMap:gt,clearcoatRoughnessMap:Ft,dispersion:y,iridescence:$,iridescenceMap:It,iridescenceThicknessMap:mt,sheen:tt,sheenColorMap:Et,sheenRoughnessMap:zt,specularMap:Ut,specularColorMap:At,specularIntensityMap:Yt,transmission:ht,transmissionMap:k,thicknessMap:w,gradientMap:F,opaque:x.transparent===!1&&x.blending===vi&&x.alphaToCoverage===!1,alphaMap:z,alphaTest:V,alphaHash:B,combine:x.combine,mapUv:Wt&&_(x.map.channel),aoMapUv:ct&&_(x.aoMap.channel),lightMapUv:ot&&_(x.lightMap.channel),bumpMapUv:st&&_(x.bumpMap.channel),normalMapUv:lt&&_(x.normalMap.channel),displacementMapUv:St&&_(x.displacementMap.channel),emissiveMapUv:ft&&_(x.emissiveMap.channel),metalnessMapUv:wt&&_(x.metalnessMap.channel),roughnessMapUv:Vt&&_(x.roughnessMap.channel),anisotropyMapUv:j&&_(x.anisotropyMap.channel),clearcoatMapUv:Nt&&_(x.clearcoatMap.channel),clearcoatNormalMapUv:gt&&_(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ft&&_(x.clearcoatRoughnessMap.channel),iridescenceMapUv:It&&_(x.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&_(x.iridescenceThicknessMap.channel),sheenColorMapUv:Et&&_(x.sheenColorMap.channel),sheenRoughnessMapUv:zt&&_(x.sheenRoughnessMap.channel),specularMapUv:Ut&&_(x.specularMap.channel),specularColorMapUv:At&&_(x.specularColorMap.channel),specularIntensityMapUv:Yt&&_(x.specularIntensityMap.channel),transmissionMapUv:k&&_(x.transmissionMap.channel),thicknessMapUv:w&&_(x.thicknessMap.channel),alphaMapUv:z&&_(x.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(lt||Ht),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!J.attributes.uv&&(Wt||z),fog:!!W,useFog:x.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:x.flatShading===!0&&x.wireframe===!1,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:bt,skinning:N.isSkinnedMesh===!0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:Tt,morphTextureStride:O,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&b.length>0,shadowMapType:i.shadowMap.type,toneMapping:_t,decodeVideoTexture:Wt&&x.map.isVideoTexture===!0&&ae.getTransfer(x.map.colorSpace)===oe,decodeVideoTextureEmissive:ft&&x.emissiveMap.isVideoTexture===!0&&ae.getTransfer(x.emissiveMap.colorSpace)===oe,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Sn,flipSided:x.side===ze,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:nt&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(nt&&x.extensions.multiDraw===!0||pt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Rt.vertexUv1s=c.has(1),Rt.vertexUv2s=c.has(2),Rt.vertexUv3s=c.has(3),c.clear(),Rt}function p(x){let v=[];if(x.shaderID?v.push(x.shaderID):(v.push(x.customVertexShaderID),v.push(x.customFragmentShaderID)),x.defines!==void 0)for(let b in x.defines)v.push(b),v.push(x.defines[b]);return x.isRawShaderMaterial===!1&&(C(v,x),A(v,x),v.push(i.outputColorSpace)),v.push(x.customProgramCacheKey),v.join()}function C(x,v){x.push(v.precision),x.push(v.outputColorSpace),x.push(v.envMapMode),x.push(v.envMapCubeUVHeight),x.push(v.mapUv),x.push(v.alphaMapUv),x.push(v.lightMapUv),x.push(v.aoMapUv),x.push(v.bumpMapUv),x.push(v.normalMapUv),x.push(v.displacementMapUv),x.push(v.emissiveMapUv),x.push(v.metalnessMapUv),x.push(v.roughnessMapUv),x.push(v.anisotropyMapUv),x.push(v.clearcoatMapUv),x.push(v.clearcoatNormalMapUv),x.push(v.clearcoatRoughnessMapUv),x.push(v.iridescenceMapUv),x.push(v.iridescenceThicknessMapUv),x.push(v.sheenColorMapUv),x.push(v.sheenRoughnessMapUv),x.push(v.specularMapUv),x.push(v.specularColorMapUv),x.push(v.specularIntensityMapUv),x.push(v.transmissionMapUv),x.push(v.thicknessMapUv),x.push(v.combine),x.push(v.fogExp2),x.push(v.sizeAttenuation),x.push(v.morphTargetsCount),x.push(v.morphAttributeCount),x.push(v.numDirLights),x.push(v.numPointLights),x.push(v.numSpotLights),x.push(v.numSpotLightMaps),x.push(v.numHemiLights),x.push(v.numRectAreaLights),x.push(v.numDirLightShadows),x.push(v.numPointLightShadows),x.push(v.numSpotLightShadows),x.push(v.numSpotLightShadowsWithMaps),x.push(v.numLightProbes),x.push(v.shadowMapType),x.push(v.toneMapping),x.push(v.numClippingPlanes),x.push(v.numClipIntersection),x.push(v.depthPacking)}function A(x,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),v.gradientMap&&o.enable(22),x.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),x.push(o.mask)}function M(x){let v=g[x.type],b;if(v){let P=Tn[v];b=Oh.clone(P.uniforms)}else b=x.uniforms;return b}function I(x,v){let b;for(let P=0,N=h.length;P<N;P++){let W=h[P];if(W.cacheKey===v){b=W,++b.usedTimes;break}}return b===void 0&&(b=new d0(i,v,x,a),h.push(b)),b}function L(x){if(--x.usedTimes===0){let v=h.indexOf(x);h[v]=h[h.length-1],h.pop(),x.destroy()}}function S(x){l.remove(x)}function E(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:M,acquireProgram:I,releaseProgram:L,releaseShaderCache:S,programs:h,dispose:E}}function p0(){let i=new WeakMap;function t(s){return i.has(s)}function e(s){let o=i.get(s);return o===void 0&&(o={},i.set(s,o)),o}function n(s){i.delete(s)}function r(s,o,l){i.get(s)[o]=l}function a(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:a}}function m0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function cd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function hd(){let i=[],t=0,e=[],n=[],r=[];function a(){t=0,e.length=0,n.length=0,r.length=0}function s(d,u,f,g,_,m){let p=i[t];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:g,renderOrder:d.renderOrder,z:_,group:m},i[t]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=_,p.group=m),t++,p}function o(d,u,f,g,_,m){let p=s(d,u,f,g,_,m);f.transmission>0?n.push(p):f.transparent===!0?r.push(p):e.push(p)}function l(d,u,f,g,_,m){let p=s(d,u,f,g,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?r.unshift(p):e.unshift(p)}function c(d,u){e.length>1&&e.sort(d||m0),n.length>1&&n.sort(u||cd),r.length>1&&r.sort(u||cd)}function h(){for(let d=t,u=i.length;d<u;d++){let f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:r,init:a,push:o,unshift:l,finish:h,sort:c}}function g0(){let i=new WeakMap;function t(n,r){let a=i.get(n),s;return a===void 0?(s=new hd,i.set(n,[s])):r>=a.length?(s=new hd,a.push(s)):s=a[r],s}function e(){i=new WeakMap}return{get:t,dispose:e}}function x0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new G,color:new re};break;case"SpotLight":e={position:new G,direction:new G,color:new re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new re,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new re,groundColor:new re};break;case"RectAreaLight":e={color:new re,position:new G,halfWidth:new G,halfHeight:new G};break}return i[t.id]=e,e}}}function v0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var _0=0;function y0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function b0(i){let t=new x0,e=v0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new G);let r=new G,a=new fe,s=new fe;function o(c){let h=0,d=0,u=0;for(let x=0;x<9;x++)n.probe[x].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,C=0,A=0,M=0,I=0,L=0,S=0;c.sort(y0);for(let x=0,v=c.length;x<v;x++){let b=c[x],P=b.color,N=b.intensity,W=b.distance,J=b.shadow&&b.shadow.map?b.shadow.map.texture:null;if(b.isAmbientLight)h+=P.r*N,d+=P.g*N,u+=P.b*N;else if(b.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(b.sh.coefficients[q],N);S++}else if(b.isDirectionalLight){let q=t.get(b);if(q.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let H=b.shadow,Y=e.get(b);Y.shadowIntensity=H.intensity,Y.shadowBias=H.bias,Y.shadowNormalBias=H.normalBias,Y.shadowRadius=H.radius,Y.shadowMapSize=H.mapSize,n.directionalShadow[f]=Y,n.directionalShadowMap[f]=J,n.directionalShadowMatrix[f]=b.shadow.matrix,C++}n.directional[f]=q,f++}else if(b.isSpotLight){let q=t.get(b);q.position.setFromMatrixPosition(b.matrixWorld),q.color.copy(P).multiplyScalar(N),q.distance=W,q.coneCos=Math.cos(b.angle),q.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),q.decay=b.decay,n.spot[_]=q;let H=b.shadow;if(b.map&&(n.spotLightMap[I]=b.map,I++,H.updateMatrices(b),b.castShadow&&L++),n.spotLightMatrix[_]=H.matrix,b.castShadow){let Y=e.get(b);Y.shadowIntensity=H.intensity,Y.shadowBias=H.bias,Y.shadowNormalBias=H.normalBias,Y.shadowRadius=H.radius,Y.shadowMapSize=H.mapSize,n.spotShadow[_]=Y,n.spotShadowMap[_]=J,M++}_++}else if(b.isRectAreaLight){let q=t.get(b);q.color.copy(P).multiplyScalar(N),q.halfWidth.set(b.width*.5,0,0),q.halfHeight.set(0,b.height*.5,0),n.rectArea[m]=q,m++}else if(b.isPointLight){let q=t.get(b);if(q.color.copy(b.color).multiplyScalar(b.intensity),q.distance=b.distance,q.decay=b.decay,b.castShadow){let H=b.shadow,Y=e.get(b);Y.shadowIntensity=H.intensity,Y.shadowBias=H.bias,Y.shadowNormalBias=H.normalBias,Y.shadowRadius=H.radius,Y.shadowMapSize=H.mapSize,Y.shadowCameraNear=H.camera.near,Y.shadowCameraFar=H.camera.far,n.pointShadow[g]=Y,n.pointShadowMap[g]=J,n.pointShadowMatrix[g]=b.shadow.matrix,A++}n.point[g]=q,g++}else if(b.isHemisphereLight){let q=t.get(b);q.skyColor.copy(b.color).multiplyScalar(N),q.groundColor.copy(b.groundColor).multiplyScalar(N),n.hemi[p]=q,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pt.LTC_FLOAT_1,n.rectAreaLTC2=Pt.LTC_FLOAT_2):(n.rectAreaLTC1=Pt.LTC_HALF_1,n.rectAreaLTC2=Pt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let E=n.hash;(E.directionalLength!==f||E.pointLength!==g||E.spotLength!==_||E.rectAreaLength!==m||E.hemiLength!==p||E.numDirectionalShadows!==C||E.numPointShadows!==A||E.numSpotShadows!==M||E.numSpotMaps!==I||E.numLightProbes!==S)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.pointShadow.length=A,n.pointShadowMap.length=A,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=C,n.pointShadowMatrix.length=A,n.spotLightMatrix.length=M+I-L,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=S,E.directionalLength=f,E.pointLength=g,E.spotLength=_,E.rectAreaLength=m,E.hemiLength=p,E.numDirectionalShadows=C,E.numPointShadows=A,E.numSpotShadows=M,E.numSpotMaps=I,E.numLightProbes=S,n.version=_0++)}function l(c,h){let d=0,u=0,f=0,g=0,_=0,m=h.matrixWorldInverse;for(let p=0,C=c.length;p<C;p++){let A=c[p];if(A.isDirectionalLight){let M=n.directional[d];M.direction.setFromMatrixPosition(A.matrixWorld),r.setFromMatrixPosition(A.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(m),d++}else if(A.isSpotLight){let M=n.spot[f];M.position.setFromMatrixPosition(A.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(A.matrixWorld),r.setFromMatrixPosition(A.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(m),f++}else if(A.isRectAreaLight){let M=n.rectArea[g];M.position.setFromMatrixPosition(A.matrixWorld),M.position.applyMatrix4(m),s.identity(),a.copy(A.matrixWorld),a.premultiply(m),s.extractRotation(a),M.halfWidth.set(A.width*.5,0,0),M.halfHeight.set(0,A.height*.5,0),M.halfWidth.applyMatrix4(s),M.halfHeight.applyMatrix4(s),g++}else if(A.isPointLight){let M=n.point[u];M.position.setFromMatrixPosition(A.matrixWorld),M.position.applyMatrix4(m),u++}else if(A.isHemisphereLight){let M=n.hemi[_];M.direction.setFromMatrixPosition(A.matrixWorld),M.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:n}}function dd(i){let t=new b0(i),e=[],n=[];function r(h){c.camera=h,e.length=0,n.length=0}function a(h){e.push(h)}function s(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:a,pushShadow:s}}function M0(i){let t=new WeakMap;function e(r,a=0){let s=t.get(r),o;return s===void 0?(o=new dd(i),t.set(r,[o])):a>=s.length?(o=new dd(i),s.push(o)):o=s[a],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var w0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,S0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function T0(i,t,e){let n=new er,r=new Ct,a=new Ct,s=new _e,o=new ls({depthPacking:Th}),l=new cs,c={},h=e.maxTextureSize,d={[Fn]:ze,[ze]:Fn,[Sn]:Sn},u=new xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ct},radius:{value:4}},vertexShader:w0,fragmentShader:S0}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new ke;g.setAttribute("position",new Oe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new qe(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gl;let p=this.type;this.render=function(L,S,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||L.length===0)return;let x=i.getRenderTarget(),v=i.getActiveCubeFace(),b=i.getActiveMipmapLevel(),P=i.state;P.setBlending(kn),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let N=p!==wn&&this.type===wn,W=p===wn&&this.type!==wn;for(let J=0,q=L.length;J<q;J++){let H=L[J],Y=H.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",H,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;r.copy(Y.mapSize);let ut=Y.getFrameExtents();if(r.multiply(ut),a.copy(Y.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(a.x=Math.floor(h/ut.x),r.x=a.x*ut.x,Y.mapSize.x=a.x),r.y>h&&(a.y=Math.floor(h/ut.y),r.y=a.y*ut.y,Y.mapSize.y=a.y)),Y.map===null||N===!0||W===!0){let Tt=this.type!==wn?{minFilter:Xe,magFilter:Xe}:{};Y.map!==null&&Y.map.dispose(),Y.map=new Mn(r.x,r.y,Tt),Y.map.texture.name=H.name+".shadowMap",Y.camera.updateProjectionMatrix()}i.setRenderTarget(Y.map),i.clear();let xt=Y.getViewportCount();for(let Tt=0;Tt<xt;Tt++){let O=Y.getViewport(Tt);s.set(a.x*O.x,a.y*O.y,a.x*O.z,a.y*O.w),P.viewport(s),Y.updateMatrices(H,Tt),n=Y.getFrustum(),M(S,E,Y.camera,H,this.type)}Y.isPointLightShadow!==!0&&this.type===wn&&C(Y,E),Y.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(x,v,b)};function C(L,S){let E=t.update(_);u.defines.VSM_SAMPLES!==L.blurSamples&&(u.defines.VSM_SAMPLES=L.blurSamples,f.defines.VSM_SAMPLES=L.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new Mn(r.x,r.y)),u.uniforms.shadow_pass.value=L.map.texture,u.uniforms.resolution.value=L.mapSize,u.uniforms.radius.value=L.radius,i.setRenderTarget(L.mapPass),i.clear(),i.renderBufferDirect(S,null,E,u,_,null),f.uniforms.shadow_pass.value=L.mapPass.texture,f.uniforms.resolution.value=L.mapSize,f.uniforms.radius.value=L.radius,i.setRenderTarget(L.map),i.clear(),i.renderBufferDirect(S,null,E,f,_,null)}function A(L,S,E,x){let v=null,b=E.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(b!==void 0)v=b;else if(v=E.isPointLight===!0?l:o,i.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let P=v.uuid,N=S.uuid,W=c[P];W===void 0&&(W={},c[P]=W);let J=W[N];J===void 0&&(J=v.clone(),W[N]=J,S.addEventListener("dispose",I)),v=J}if(v.visible=S.visible,v.wireframe=S.wireframe,x===wn?v.side=S.shadowSide!==null?S.shadowSide:S.side:v.side=S.shadowSide!==null?S.shadowSide:d[S.side],v.alphaMap=S.alphaMap,v.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,v.map=S.map,v.clipShadows=S.clipShadows,v.clippingPlanes=S.clippingPlanes,v.clipIntersection=S.clipIntersection,v.displacementMap=S.displacementMap,v.displacementScale=S.displacementScale,v.displacementBias=S.displacementBias,v.wireframeLinewidth=S.wireframeLinewidth,v.linewidth=S.linewidth,E.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let P=i.properties.get(v);P.light=E}return v}function M(L,S,E,x,v){if(L.visible===!1)return;if(L.layers.test(S.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&v===wn)&&(!L.frustumCulled||n.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,L.matrixWorld);let N=t.update(L),W=L.material;if(Array.isArray(W)){let J=N.groups;for(let q=0,H=J.length;q<H;q++){let Y=J[q],ut=W[Y.materialIndex];if(ut&&ut.visible){let xt=A(L,ut,x,v);L.onBeforeShadow(i,L,S,E,N,xt,Y),i.renderBufferDirect(E,null,N,xt,L,Y),L.onAfterShadow(i,L,S,E,N,xt,Y)}}}else if(W.visible){let J=A(L,W,x,v);L.onBeforeShadow(i,L,S,E,N,J,null),i.renderBufferDirect(E,null,N,J,L,null),L.onAfterShadow(i,L,S,E,N,J,null)}}let P=L.children;for(let N=0,W=P.length;N<W;N++)M(P[N],S,E,x,v)}function I(L){L.target.removeEventListener("dispose",I);for(let E in c){let x=c[E],v=L.target.uuid;v in x&&(x[v].dispose(),delete x[v])}}}var E0={[ys]:bs,[Ms]:Ts,[ws]:Es,[_i]:Ss,[bs]:ys,[Ts]:Ms,[Es]:ws,[Ss]:_i};function A0(i,t){function e(){let k=!1,w=new _e,F=null,z=new _e(0,0,0,0);return{setMask:function(V){F!==V&&!k&&(i.colorMask(V,V,V,V),F=V)},setLocked:function(V){k=V},setClear:function(V,B,nt,_t,Rt){Rt===!0&&(V*=_t,B*=_t,nt*=_t),w.set(V,B,nt,_t),z.equals(w)===!1&&(i.clearColor(V,B,nt,_t),z.copy(w))},reset:function(){k=!1,F=null,z.set(-1,0,0,0)}}}function n(){let k=!1,w=!1,F=null,z=null,V=null;return{setReversed:function(B){if(w!==B){let nt=t.get("EXT_clip_control");B?nt.clipControlEXT(nt.LOWER_LEFT_EXT,nt.ZERO_TO_ONE_EXT):nt.clipControlEXT(nt.LOWER_LEFT_EXT,nt.NEGATIVE_ONE_TO_ONE_EXT),w=B;let _t=V;V=null,this.setClear(_t)}},getReversed:function(){return w},setTest:function(B){B?at(i.DEPTH_TEST):bt(i.DEPTH_TEST)},setMask:function(B){F!==B&&!k&&(i.depthMask(B),F=B)},setFunc:function(B){if(w&&(B=E0[B]),z!==B){switch(B){case ys:i.depthFunc(i.NEVER);break;case bs:i.depthFunc(i.ALWAYS);break;case Ms:i.depthFunc(i.LESS);break;case _i:i.depthFunc(i.LEQUAL);break;case ws:i.depthFunc(i.EQUAL);break;case Ss:i.depthFunc(i.GEQUAL);break;case Ts:i.depthFunc(i.GREATER);break;case Es:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}z=B}},setLocked:function(B){k=B},setClear:function(B){V!==B&&(w&&(B=1-B),i.clearDepth(B),V=B)},reset:function(){k=!1,F=null,z=null,V=null,w=!1}}}function r(){let k=!1,w=null,F=null,z=null,V=null,B=null,nt=null,_t=null,Rt=null;return{setTest:function(U){k||(U?at(i.STENCIL_TEST):bt(i.STENCIL_TEST))},setMask:function(U){w!==U&&!k&&(i.stencilMask(U),w=U)},setFunc:function(U,rt,K){(F!==U||z!==rt||V!==K)&&(i.stencilFunc(U,rt,K),F=U,z=rt,V=K)},setOp:function(U,rt,K){(B!==U||nt!==rt||_t!==K)&&(i.stencilOp(U,rt,K),B=U,nt=rt,_t=K)},setLocked:function(U){k=U},setClear:function(U){Rt!==U&&(i.clearStencil(U),Rt=U)},reset:function(){k=!1,w=null,F=null,z=null,V=null,B=null,nt=null,_t=null,Rt=null}}}let a=new e,s=new n,o=new r,l=new WeakMap,c=new WeakMap,h={},d={},u=new WeakMap,f=[],g=null,_=!1,m=null,p=null,C=null,A=null,M=null,I=null,L=null,S=new re(0,0,0),E=0,x=!1,v=null,b=null,P=null,N=null,W=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,H=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(Y)[1]),q=H>=1):Y.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),q=H>=2);let ut=null,xt={},Tt=i.getParameter(i.SCISSOR_BOX),O=i.getParameter(i.VIEWPORT),dt=new _e().fromArray(Tt),Lt=new _e().fromArray(O);function qt(k,w,F,z){let V=new Uint8Array(4),B=i.createTexture();i.bindTexture(k,B),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let nt=0;nt<F;nt++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(w,0,i.RGBA,1,1,z,0,i.RGBA,i.UNSIGNED_BYTE,V):i.texImage2D(w+nt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,V);return B}let it={};it[i.TEXTURE_2D]=qt(i.TEXTURE_2D,i.TEXTURE_2D,1),it[i.TEXTURE_CUBE_MAP]=qt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),it[i.TEXTURE_2D_ARRAY]=qt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),it[i.TEXTURE_3D]=qt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),s.setClear(1),o.setClear(0),at(i.DEPTH_TEST),s.setFunc(_i),st(!1),lt(ml),at(i.CULL_FACE),ct(kn);function at(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function bt(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function vt(k,w){return d[k]!==w?(i.bindFramebuffer(k,w),d[k]=w,k===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=w),k===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=w),!0):!1}function pt(k,w){let F=f,z=!1;if(k){F=u.get(w),F===void 0&&(F=[],u.set(w,F));let V=k.textures;if(F.length!==V.length||F[0]!==i.COLOR_ATTACHMENT0){for(let B=0,nt=V.length;B<nt;B++)F[B]=i.COLOR_ATTACHMENT0+B;F.length=V.length,z=!0}}else F[0]!==i.BACK&&(F[0]=i.BACK,z=!0);z&&i.drawBuffers(F)}function Wt(k){return g!==k?(i.useProgram(k),g=k,!0):!1}let Qt={[jn]:i.FUNC_ADD,[Kc]:i.FUNC_SUBTRACT,[jc]:i.FUNC_REVERSE_SUBTRACT};Qt[Qc]=i.MIN,Qt[th]=i.MAX;let D={[eh]:i.ZERO,[nh]:i.ONE,[ih]:i.SRC_COLOR,[Xa]:i.SRC_ALPHA,[ch]:i.SRC_ALPHA_SATURATE,[oh]:i.DST_COLOR,[ah]:i.DST_ALPHA,[rh]:i.ONE_MINUS_SRC_COLOR,[qa]:i.ONE_MINUS_SRC_ALPHA,[lh]:i.ONE_MINUS_DST_COLOR,[sh]:i.ONE_MINUS_DST_ALPHA,[hh]:i.CONSTANT_COLOR,[dh]:i.ONE_MINUS_CONSTANT_COLOR,[uh]:i.CONSTANT_ALPHA,[fh]:i.ONE_MINUS_CONSTANT_ALPHA};function ct(k,w,F,z,V,B,nt,_t,Rt,U){if(k===kn){_===!0&&(bt(i.BLEND),_=!1);return}if(_===!1&&(at(i.BLEND),_=!0),k!==Jc){if(k!==m||U!==x){if((p!==jn||M!==jn)&&(i.blendEquation(i.FUNC_ADD),p=jn,M=jn),U)switch(k){case vi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xl:i.blendFunc(i.ONE,i.ONE);break;case vl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case _l:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case vi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case vl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case _l:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}C=null,A=null,I=null,L=null,S.set(0,0,0),E=0,m=k,x=U}return}V=V||w,B=B||F,nt=nt||z,(w!==p||V!==M)&&(i.blendEquationSeparate(Qt[w],Qt[V]),p=w,M=V),(F!==C||z!==A||B!==I||nt!==L)&&(i.blendFuncSeparate(D[F],D[z],D[B],D[nt]),C=F,A=z,I=B,L=nt),(_t.equals(S)===!1||Rt!==E)&&(i.blendColor(_t.r,_t.g,_t.b,Rt),S.copy(_t),E=Rt),m=k,x=!1}function ot(k,w){k.side===Sn?bt(i.CULL_FACE):at(i.CULL_FACE);let F=k.side===ze;w&&(F=!F),st(F),k.blending===vi&&k.transparent===!1?ct(kn):ct(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),s.setFunc(k.depthFunc),s.setTest(k.depthTest),s.setMask(k.depthWrite),a.setMask(k.colorWrite);let z=k.stencilWrite;o.setTest(z),z&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),ft(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?at(i.SAMPLE_ALPHA_TO_COVERAGE):bt(i.SAMPLE_ALPHA_TO_COVERAGE)}function st(k){v!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),v=k)}function lt(k){k!==Yc?(at(i.CULL_FACE),k!==b&&(k===ml?i.cullFace(i.BACK):k===Zc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):bt(i.CULL_FACE),b=k}function St(k){k!==P&&(q&&i.lineWidth(k),P=k)}function ft(k,w,F){k?(at(i.POLYGON_OFFSET_FILL),(N!==w||W!==F)&&(i.polygonOffset(w,F),N=w,W=F)):bt(i.POLYGON_OFFSET_FILL)}function wt(k){k?at(i.SCISSOR_TEST):bt(i.SCISSOR_TEST)}function Vt(k){k===void 0&&(k=i.TEXTURE0+J-1),ut!==k&&(i.activeTexture(k),ut=k)}function Ht(k,w,F){F===void 0&&(ut===null?F=i.TEXTURE0+J-1:F=ut);let z=xt[F];z===void 0&&(z={type:void 0,texture:void 0},xt[F]=z),(z.type!==k||z.texture!==w)&&(ut!==F&&(i.activeTexture(F),ut=F),i.bindTexture(k,w||it[k]),z.type=k,z.texture=w)}function R(){let k=xt[ut];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function y(){try{i.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function $(){try{i.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function tt(){try{i.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ht(){try{i.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function j(){try{i.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Nt(){try{i.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function gt(){try{i.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ft(){try{i.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function It(){try{i.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function mt(){try{i.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Et(k){dt.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),dt.copy(k))}function zt(k){Lt.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),Lt.copy(k))}function Ut(k,w){let F=c.get(w);F===void 0&&(F=new WeakMap,c.set(w,F));let z=F.get(k);z===void 0&&(z=i.getUniformBlockIndex(w,k.name),F.set(k,z))}function At(k,w){let z=c.get(w).get(k);l.get(w)!==z&&(i.uniformBlockBinding(w,z,k.__bindingPointIndex),l.set(w,z))}function Yt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),s.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ut=null,xt={},d={},u=new WeakMap,f=[],g=null,_=!1,m=null,p=null,C=null,A=null,M=null,I=null,L=null,S=new re(0,0,0),E=0,x=!1,v=null,b=null,P=null,N=null,W=null,dt.set(0,0,i.canvas.width,i.canvas.height),Lt.set(0,0,i.canvas.width,i.canvas.height),a.reset(),s.reset(),o.reset()}return{buffers:{color:a,depth:s,stencil:o},enable:at,disable:bt,bindFramebuffer:vt,drawBuffers:pt,useProgram:Wt,setBlending:ct,setMaterial:ot,setFlipSided:st,setCullFace:lt,setLineWidth:St,setPolygonOffset:ft,setScissorTest:wt,activeTexture:Vt,bindTexture:Ht,unbindTexture:R,compressedTexImage2D:y,compressedTexImage3D:$,texImage2D:It,texImage3D:mt,updateUBOMapping:Ut,uniformBlockBinding:At,texStorage2D:gt,texStorage3D:Ft,texSubImage2D:tt,texSubImage3D:ht,compressedTexSubImage2D:j,compressedTexSubImage3D:Nt,scissor:Et,viewport:zt,reset:Yt}}function C0(i,t,e,n,r,a,s){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ct,h=new WeakMap,d,u=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,y){return f?new OffscreenCanvas(R,y):Pr("canvas")}function _(R,y,$){let tt=1,ht=Ht(R);if((ht.width>$||ht.height>$)&&(tt=$/Math.max(ht.width,ht.height)),tt<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let j=Math.floor(tt*ht.width),Nt=Math.floor(tt*ht.height);d===void 0&&(d=g(j,Nt));let gt=y?g(j,Nt):d;return gt.width=j,gt.height=Nt,gt.getContext("2d").drawImage(R,0,0,j,Nt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ht.width+"x"+ht.height+") to ("+j+"x"+Nt+")."),gt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ht.width+"x"+ht.height+")."),R;return R}function m(R){return R.generateMipmaps}function p(R){i.generateMipmap(R)}function C(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(R,y,$,tt,ht=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let j=y;if(y===i.RED&&($===i.FLOAT&&(j=i.R32F),$===i.HALF_FLOAT&&(j=i.R16F),$===i.UNSIGNED_BYTE&&(j=i.R8)),y===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(j=i.R8UI),$===i.UNSIGNED_SHORT&&(j=i.R16UI),$===i.UNSIGNED_INT&&(j=i.R32UI),$===i.BYTE&&(j=i.R8I),$===i.SHORT&&(j=i.R16I),$===i.INT&&(j=i.R32I)),y===i.RG&&($===i.FLOAT&&(j=i.RG32F),$===i.HALF_FLOAT&&(j=i.RG16F),$===i.UNSIGNED_BYTE&&(j=i.RG8)),y===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(j=i.RG8UI),$===i.UNSIGNED_SHORT&&(j=i.RG16UI),$===i.UNSIGNED_INT&&(j=i.RG32UI),$===i.BYTE&&(j=i.RG8I),$===i.SHORT&&(j=i.RG16I),$===i.INT&&(j=i.RG32I)),y===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(j=i.RGB8UI),$===i.UNSIGNED_SHORT&&(j=i.RGB16UI),$===i.UNSIGNED_INT&&(j=i.RGB32UI),$===i.BYTE&&(j=i.RGB8I),$===i.SHORT&&(j=i.RGB16I),$===i.INT&&(j=i.RGB32I)),y===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),$===i.UNSIGNED_INT&&(j=i.RGBA32UI),$===i.BYTE&&(j=i.RGBA8I),$===i.SHORT&&(j=i.RGBA16I),$===i.INT&&(j=i.RGBA32I)),y===i.RGB&&($===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),$===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),y===i.RGBA){let Nt=ht?Rr:ae.getTransfer(tt);$===i.FLOAT&&(j=i.RGBA32F),$===i.HALF_FLOAT&&(j=i.RGBA16F),$===i.UNSIGNED_BYTE&&(j=Nt===oe?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function M(R,y){let $;return R?y===null||y===ai||y===lr?$=i.DEPTH24_STENCIL8:y===on?$=i.DEPTH32F_STENCIL8:y===sr&&($=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===ai||y===lr?$=i.DEPTH_COMPONENT24:y===on?$=i.DEPTH_COMPONENT32F:y===sr&&($=i.DEPTH_COMPONENT16),$}function I(R,y){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==Xe&&R.minFilter!==pn?Math.log2(Math.max(y.width,y.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?y.mipmaps.length:1}function L(R){let y=R.target;y.removeEventListener("dispose",L),E(y),y.isVideoTexture&&h.delete(y)}function S(R){let y=R.target;y.removeEventListener("dispose",S),v(y)}function E(R){let y=n.get(R);if(y.__webglInit===void 0)return;let $=R.source,tt=u.get($);if(tt){let ht=tt[y.__cacheKey];ht.usedTimes--,ht.usedTimes===0&&x(R),Object.keys(tt).length===0&&u.delete($)}n.remove(R)}function x(R){let y=n.get(R);i.deleteTexture(y.__webglTexture);let $=R.source,tt=u.get($);delete tt[y.__cacheKey],s.memory.textures--}function v(R){let y=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(y.__webglFramebuffer[tt]))for(let ht=0;ht<y.__webglFramebuffer[tt].length;ht++)i.deleteFramebuffer(y.__webglFramebuffer[tt][ht]);else i.deleteFramebuffer(y.__webglFramebuffer[tt]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[tt])}else{if(Array.isArray(y.__webglFramebuffer))for(let tt=0;tt<y.__webglFramebuffer.length;tt++)i.deleteFramebuffer(y.__webglFramebuffer[tt]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let tt=0;tt<y.__webglColorRenderbuffer.length;tt++)y.__webglColorRenderbuffer[tt]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[tt]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let $=R.textures;for(let tt=0,ht=$.length;tt<ht;tt++){let j=n.get($[tt]);j.__webglTexture&&(i.deleteTexture(j.__webglTexture),s.memory.textures--),n.remove($[tt])}n.remove(R)}let b=0;function P(){b=0}function N(){let R=b;return R>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+r.maxTextures),b+=1,R}function W(R){let y=[];return y.push(R.wrapS),y.push(R.wrapT),y.push(R.wrapR||0),y.push(R.magFilter),y.push(R.minFilter),y.push(R.anisotropy),y.push(R.internalFormat),y.push(R.format),y.push(R.type),y.push(R.generateMipmaps),y.push(R.premultiplyAlpha),y.push(R.flipY),y.push(R.unpackAlignment),y.push(R.colorSpace),y.join()}function J(R,y){let $=n.get(R);if(R.isVideoTexture&&wt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&$.__version!==R.version){let tt=R.image;if(tt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{it($,R,y);return}}else R.isExternalTexture&&($.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+y)}function q(R,y){let $=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&$.__version!==R.version){it($,R,y);return}e.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+y)}function H(R,y){let $=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&$.__version!==R.version){it($,R,y);return}e.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+y)}function Y(R,y){let $=n.get(R);if(R.version>0&&$.__version!==R.version){at($,R,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+y)}let ut={[Ya]:i.REPEAT,[Kn]:i.CLAMP_TO_EDGE,[Za]:i.MIRRORED_REPEAT},xt={[Xe]:i.NEAREST,[wh]:i.NEAREST_MIPMAP_NEAREST,[oa]:i.NEAREST_MIPMAP_LINEAR,[pn]:i.LINEAR,[Cs]:i.LINEAR_MIPMAP_NEAREST,[ri]:i.LINEAR_MIPMAP_LINEAR},Tt={[Ah]:i.NEVER,[Dh]:i.ALWAYS,[Ch]:i.LESS,[Pl]:i.LEQUAL,[Rh]:i.EQUAL,[Lh]:i.GEQUAL,[Ih]:i.GREATER,[Ph]:i.NOTEQUAL};function O(R,y){if(y.type===on&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===pn||y.magFilter===Cs||y.magFilter===oa||y.magFilter===ri||y.minFilter===pn||y.minFilter===Cs||y.minFilter===oa||y.minFilter===ri)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,ut[y.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,ut[y.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,ut[y.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,xt[y.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,xt[y.minFilter]),y.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Tt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Xe||y.minFilter!==oa&&y.minFilter!==ri||y.type===on&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let $=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,r.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function dt(R,y){let $=!1;R.__webglInit===void 0&&(R.__webglInit=!0,y.addEventListener("dispose",L));let tt=y.source,ht=u.get(tt);ht===void 0&&(ht={},u.set(tt,ht));let j=W(y);if(j!==R.__cacheKey){ht[j]===void 0&&(ht[j]={texture:i.createTexture(),usedTimes:0},s.memory.textures++,$=!0),ht[j].usedTimes++;let Nt=ht[R.__cacheKey];Nt!==void 0&&(ht[R.__cacheKey].usedTimes--,Nt.usedTimes===0&&x(y)),R.__cacheKey=j,R.__webglTexture=ht[j].texture}return $}function Lt(R,y,$){return Math.floor(Math.floor(R/$)/y)}function qt(R,y,$,tt){let j=R.updateRanges;if(j.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,$,tt,y.data);else{j.sort((mt,Et)=>mt.start-Et.start);let Nt=0;for(let mt=1;mt<j.length;mt++){let Et=j[Nt],zt=j[mt],Ut=Et.start+Et.count,At=Lt(zt.start,y.width,4),Yt=Lt(Et.start,y.width,4);zt.start<=Ut+1&&At===Yt&&Lt(zt.start+zt.count-1,y.width,4)===At?Et.count=Math.max(Et.count,zt.start+zt.count-Et.start):(++Nt,j[Nt]=zt)}j.length=Nt+1;let gt=i.getParameter(i.UNPACK_ROW_LENGTH),Ft=i.getParameter(i.UNPACK_SKIP_PIXELS),It=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let mt=0,Et=j.length;mt<Et;mt++){let zt=j[mt],Ut=Math.floor(zt.start/4),At=Math.ceil(zt.count/4),Yt=Ut%y.width,k=Math.floor(Ut/y.width),w=At,F=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Yt),i.pixelStorei(i.UNPACK_SKIP_ROWS,k),e.texSubImage2D(i.TEXTURE_2D,0,Yt,k,w,F,$,tt,y.data)}R.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,gt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ft),i.pixelStorei(i.UNPACK_SKIP_ROWS,It)}}function it(R,y,$){let tt=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(tt=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(tt=i.TEXTURE_3D);let ht=dt(R,y),j=y.source;e.bindTexture(tt,R.__webglTexture,i.TEXTURE0+$);let Nt=n.get(j);if(j.version!==Nt.__version||ht===!0){e.activeTexture(i.TEXTURE0+$);let gt=ae.getPrimaries(ae.workingColorSpace),Ft=y.colorSpace===Vn?null:ae.getPrimaries(y.colorSpace),It=y.colorSpace===Vn||gt===Ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);let mt=_(y.image,!1,r.maxTextureSize);mt=Vt(y,mt);let Et=a.convert(y.format,y.colorSpace),zt=a.convert(y.type),Ut=A(y.internalFormat,Et,zt,y.colorSpace,y.isVideoTexture);O(tt,y);let At,Yt=y.mipmaps,k=y.isVideoTexture!==!0,w=Nt.__version===void 0||ht===!0,F=j.dataReady,z=I(y,mt);if(y.isDepthTexture)Ut=M(y.format===cr,y.type),w&&(k?e.texStorage2D(i.TEXTURE_2D,1,Ut,mt.width,mt.height):e.texImage2D(i.TEXTURE_2D,0,Ut,mt.width,mt.height,0,Et,zt,null));else if(y.isDataTexture)if(Yt.length>0){k&&w&&e.texStorage2D(i.TEXTURE_2D,z,Ut,Yt[0].width,Yt[0].height);for(let V=0,B=Yt.length;V<B;V++)At=Yt[V],k?F&&e.texSubImage2D(i.TEXTURE_2D,V,0,0,At.width,At.height,Et,zt,At.data):e.texImage2D(i.TEXTURE_2D,V,Ut,At.width,At.height,0,Et,zt,At.data);y.generateMipmaps=!1}else k?(w&&e.texStorage2D(i.TEXTURE_2D,z,Ut,mt.width,mt.height),F&&qt(y,mt,Et,zt)):e.texImage2D(i.TEXTURE_2D,0,Ut,mt.width,mt.height,0,Et,zt,mt.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){k&&w&&e.texStorage3D(i.TEXTURE_2D_ARRAY,z,Ut,Yt[0].width,Yt[0].height,mt.depth);for(let V=0,B=Yt.length;V<B;V++)if(At=Yt[V],y.format!==Ye)if(Et!==null)if(k){if(F)if(y.layerUpdates.size>0){let nt=Bl(At.width,At.height,y.format,y.type);for(let _t of y.layerUpdates){let Rt=At.data.subarray(_t*nt/At.data.BYTES_PER_ELEMENT,(_t+1)*nt/At.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,V,0,0,_t,At.width,At.height,1,Et,Rt)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,V,0,0,0,At.width,At.height,mt.depth,Et,At.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,V,Ut,At.width,At.height,mt.depth,0,At.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?F&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,V,0,0,0,At.width,At.height,mt.depth,Et,zt,At.data):e.texImage3D(i.TEXTURE_2D_ARRAY,V,Ut,At.width,At.height,mt.depth,0,Et,zt,At.data)}else{k&&w&&e.texStorage2D(i.TEXTURE_2D,z,Ut,Yt[0].width,Yt[0].height);for(let V=0,B=Yt.length;V<B;V++)At=Yt[V],y.format!==Ye?Et!==null?k?F&&e.compressedTexSubImage2D(i.TEXTURE_2D,V,0,0,At.width,At.height,Et,At.data):e.compressedTexImage2D(i.TEXTURE_2D,V,Ut,At.width,At.height,0,At.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?F&&e.texSubImage2D(i.TEXTURE_2D,V,0,0,At.width,At.height,Et,zt,At.data):e.texImage2D(i.TEXTURE_2D,V,Ut,At.width,At.height,0,Et,zt,At.data)}else if(y.isDataArrayTexture)if(k){if(w&&e.texStorage3D(i.TEXTURE_2D_ARRAY,z,Ut,mt.width,mt.height,mt.depth),F)if(y.layerUpdates.size>0){let V=Bl(mt.width,mt.height,y.format,y.type);for(let B of y.layerUpdates){let nt=mt.data.subarray(B*V/mt.data.BYTES_PER_ELEMENT,(B+1)*V/mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,B,mt.width,mt.height,1,Et,zt,nt)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,mt.width,mt.height,mt.depth,Et,zt,mt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ut,mt.width,mt.height,mt.depth,0,Et,zt,mt.data);else if(y.isData3DTexture)k?(w&&e.texStorage3D(i.TEXTURE_3D,z,Ut,mt.width,mt.height,mt.depth),F&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,mt.width,mt.height,mt.depth,Et,zt,mt.data)):e.texImage3D(i.TEXTURE_3D,0,Ut,mt.width,mt.height,mt.depth,0,Et,zt,mt.data);else if(y.isFramebufferTexture){if(w)if(k)e.texStorage2D(i.TEXTURE_2D,z,Ut,mt.width,mt.height);else{let V=mt.width,B=mt.height;for(let nt=0;nt<z;nt++)e.texImage2D(i.TEXTURE_2D,nt,Ut,V,B,0,Et,zt,null),V>>=1,B>>=1}}else if(Yt.length>0){if(k&&w){let V=Ht(Yt[0]);e.texStorage2D(i.TEXTURE_2D,z,Ut,V.width,V.height)}for(let V=0,B=Yt.length;V<B;V++)At=Yt[V],k?F&&e.texSubImage2D(i.TEXTURE_2D,V,0,0,Et,zt,At):e.texImage2D(i.TEXTURE_2D,V,Ut,Et,zt,At);y.generateMipmaps=!1}else if(k){if(w){let V=Ht(mt);e.texStorage2D(i.TEXTURE_2D,z,Ut,V.width,V.height)}F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Et,zt,mt)}else e.texImage2D(i.TEXTURE_2D,0,Ut,Et,zt,mt);m(y)&&p(tt),Nt.__version=j.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function at(R,y,$){if(y.image.length!==6)return;let tt=dt(R,y),ht=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+$);let j=n.get(ht);if(ht.version!==j.__version||tt===!0){e.activeTexture(i.TEXTURE0+$);let Nt=ae.getPrimaries(ae.workingColorSpace),gt=y.colorSpace===Vn?null:ae.getPrimaries(y.colorSpace),Ft=y.colorSpace===Vn||Nt===gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft);let It=y.isCompressedTexture||y.image[0].isCompressedTexture,mt=y.image[0]&&y.image[0].isDataTexture,Et=[];for(let B=0;B<6;B++)!It&&!mt?Et[B]=_(y.image[B],!0,r.maxCubemapSize):Et[B]=mt?y.image[B].image:y.image[B],Et[B]=Vt(y,Et[B]);let zt=Et[0],Ut=a.convert(y.format,y.colorSpace),At=a.convert(y.type),Yt=A(y.internalFormat,Ut,At,y.colorSpace),k=y.isVideoTexture!==!0,w=j.__version===void 0||tt===!0,F=ht.dataReady,z=I(y,zt);O(i.TEXTURE_CUBE_MAP,y);let V;if(It){k&&w&&e.texStorage2D(i.TEXTURE_CUBE_MAP,z,Yt,zt.width,zt.height);for(let B=0;B<6;B++){V=Et[B].mipmaps;for(let nt=0;nt<V.length;nt++){let _t=V[nt];y.format!==Ye?Ut!==null?k?F&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+B,nt,0,0,_t.width,_t.height,Ut,_t.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+B,nt,Yt,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+B,nt,0,0,_t.width,_t.height,Ut,At,_t.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+B,nt,Yt,_t.width,_t.height,0,Ut,At,_t.data)}}}else{if(V=y.mipmaps,k&&w){V.length>0&&z++;let B=Ht(Et[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,z,Yt,B.width,B.height)}for(let B=0;B<6;B++)if(mt){k?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+B,0,0,0,Et[B].width,Et[B].height,Ut,At,Et[B].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+B,0,Yt,Et[B].width,Et[B].height,0,Ut,At,Et[B].data);for(let nt=0;nt<V.length;nt++){let Rt=V[nt].image[B].image;k?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+B,nt+1,0,0,Rt.width,Rt.height,Ut,At,Rt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+B,nt+1,Yt,Rt.width,Rt.height,0,Ut,At,Rt.data)}}else{k?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+B,0,0,0,Ut,At,Et[B]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+B,0,Yt,Ut,At,Et[B]);for(let nt=0;nt<V.length;nt++){let _t=V[nt];k?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+B,nt+1,0,0,Ut,At,_t.image[B]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+B,nt+1,Yt,Ut,At,_t.image[B])}}}m(y)&&p(i.TEXTURE_CUBE_MAP),j.__version=ht.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function bt(R,y,$,tt,ht,j){let Nt=a.convert($.format,$.colorSpace),gt=a.convert($.type),Ft=A($.internalFormat,Nt,gt,$.colorSpace),It=n.get(y),mt=n.get($);if(mt.__renderTarget=y,!It.__hasExternalTextures){let Et=Math.max(1,y.width>>j),zt=Math.max(1,y.height>>j);ht===i.TEXTURE_3D||ht===i.TEXTURE_2D_ARRAY?e.texImage3D(ht,j,Ft,Et,zt,y.depth,0,Nt,gt,null):e.texImage2D(ht,j,Ft,Et,zt,0,Nt,gt,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),ft(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,tt,ht,mt.__webglTexture,0,St(y)):(ht===i.TEXTURE_2D||ht>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ht<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,tt,ht,mt.__webglTexture,j),e.bindFramebuffer(i.FRAMEBUFFER,null)}function vt(R,y,$){if(i.bindRenderbuffer(i.RENDERBUFFER,R),y.depthBuffer){let tt=y.depthTexture,ht=tt&&tt.isDepthTexture?tt.type:null,j=M(y.stencilBuffer,ht),Nt=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=St(y);ft(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,gt,j,y.width,y.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,gt,j,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,j,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Nt,i.RENDERBUFFER,R)}else{let tt=y.textures;for(let ht=0;ht<tt.length;ht++){let j=tt[ht],Nt=a.convert(j.format,j.colorSpace),gt=a.convert(j.type),Ft=A(j.internalFormat,Nt,gt,j.colorSpace),It=St(y);$&&ft(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,It,Ft,y.width,y.height):ft(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,It,Ft,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Ft,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function pt(R,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let tt=n.get(y.depthTexture);tt.__renderTarget=y,(!tt.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),J(y.depthTexture,0);let ht=tt.__webglTexture,j=St(y);if(y.depthTexture.format===$i)ft(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ht,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ht,0);else if(y.depthTexture.format===cr)ft(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ht,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ht,0);else throw new Error("Unknown depthTexture format")}function Wt(R){let y=n.get(R),$=R.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==R.depthTexture){let tt=R.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),tt){let ht=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,tt.removeEventListener("dispose",ht)};tt.addEventListener("dispose",ht),y.__depthDisposeCallback=ht}y.__boundDepthTexture=tt}if(R.depthTexture&&!y.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");let tt=R.texture.mipmaps;tt&&tt.length>0?pt(y.__webglFramebuffer[0],R):pt(y.__webglFramebuffer,R)}else if($){y.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[tt]),y.__webglDepthbuffer[tt]===void 0)y.__webglDepthbuffer[tt]=i.createRenderbuffer(),vt(y.__webglDepthbuffer[tt],R,!1);else{let ht=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=y.__webglDepthbuffer[tt];i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,j)}}else{let tt=R.texture.mipmaps;if(tt&&tt.length>0?e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),vt(y.__webglDepthbuffer,R,!1);else{let ht=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,j)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Qt(R,y,$){let tt=n.get(R);y!==void 0&&bt(tt.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&Wt(R)}function D(R){let y=R.texture,$=n.get(R),tt=n.get(y);R.addEventListener("dispose",S);let ht=R.textures,j=R.isWebGLCubeRenderTarget===!0,Nt=ht.length>1;if(Nt||(tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture()),tt.__version=y.version,s.memory.textures++),j){$.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(y.mipmaps&&y.mipmaps.length>0){$.__webglFramebuffer[gt]=[];for(let Ft=0;Ft<y.mipmaps.length;Ft++)$.__webglFramebuffer[gt][Ft]=i.createFramebuffer()}else $.__webglFramebuffer[gt]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){$.__webglFramebuffer=[];for(let gt=0;gt<y.mipmaps.length;gt++)$.__webglFramebuffer[gt]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(Nt)for(let gt=0,Ft=ht.length;gt<Ft;gt++){let It=n.get(ht[gt]);It.__webglTexture===void 0&&(It.__webglTexture=i.createTexture(),s.memory.textures++)}if(R.samples>0&&ft(R)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let gt=0;gt<ht.length;gt++){let Ft=ht[gt];$.__webglColorRenderbuffer[gt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[gt]);let It=a.convert(Ft.format,Ft.colorSpace),mt=a.convert(Ft.type),Et=A(Ft.internalFormat,It,mt,Ft.colorSpace,R.isXRRenderTarget===!0),zt=St(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,zt,Et,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,$.__webglColorRenderbuffer[gt])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),vt($.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(j){e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture),O(i.TEXTURE_CUBE_MAP,y);for(let gt=0;gt<6;gt++)if(y.mipmaps&&y.mipmaps.length>0)for(let Ft=0;Ft<y.mipmaps.length;Ft++)bt($.__webglFramebuffer[gt][Ft],R,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Ft);else bt($.__webglFramebuffer[gt],R,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);m(y)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Nt){for(let gt=0,Ft=ht.length;gt<Ft;gt++){let It=ht[gt],mt=n.get(It),Et=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Et=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Et,mt.__webglTexture),O(Et,It),bt($.__webglFramebuffer,R,It,i.COLOR_ATTACHMENT0+gt,Et,0),m(It)&&p(Et)}e.unbindTexture()}else{let gt=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(gt=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(gt,tt.__webglTexture),O(gt,y),y.mipmaps&&y.mipmaps.length>0)for(let Ft=0;Ft<y.mipmaps.length;Ft++)bt($.__webglFramebuffer[Ft],R,y,i.COLOR_ATTACHMENT0,gt,Ft);else bt($.__webglFramebuffer,R,y,i.COLOR_ATTACHMENT0,gt,0);m(y)&&p(gt),e.unbindTexture()}R.depthBuffer&&Wt(R)}function ct(R){let y=R.textures;for(let $=0,tt=y.length;$<tt;$++){let ht=y[$];if(m(ht)){let j=C(R),Nt=n.get(ht).__webglTexture;e.bindTexture(j,Nt),p(j),e.unbindTexture()}}}let ot=[],st=[];function lt(R){if(R.samples>0){if(ft(R)===!1){let y=R.textures,$=R.width,tt=R.height,ht=i.COLOR_BUFFER_BIT,j=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Nt=n.get(R),gt=y.length>1;if(gt)for(let It=0;It<y.length;It++)e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer);let Ft=R.texture.mipmaps;Ft&&Ft.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let It=0;It<y.length;It++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ht|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ht|=i.STENCIL_BUFFER_BIT)),gt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Nt.__webglColorRenderbuffer[It]);let mt=n.get(y[It]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,mt,0)}i.blitFramebuffer(0,0,$,tt,0,0,$,tt,ht,i.NEAREST),l===!0&&(ot.length=0,st.length=0,ot.push(i.COLOR_ATTACHMENT0+It),R.depthBuffer&&R.resolveDepthBuffer===!1&&(ot.push(j),st.push(j),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,st)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ot))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),gt)for(let It=0;It<y.length;It++){e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,Nt.__webglColorRenderbuffer[It]);let mt=n.get(y[It]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.TEXTURE_2D,mt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let y=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function St(R){return Math.min(r.maxSamples,R.samples)}function ft(R){let y=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function wt(R){let y=s.render.frame;h.get(R)!==y&&(h.set(R,y),R.update())}function Vt(R,y){let $=R.colorSpace,tt=R.format,ht=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||$!==yi&&$!==Vn&&(ae.getTransfer($)===oe?(tt!==Ye||ht!==vn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),y}function Ht(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=P,this.setTexture2D=J,this.setTexture2DArray=q,this.setTexture3D=H,this.setTextureCube=Y,this.rebindTextures=Qt,this.setupRenderTarget=D,this.updateRenderTargetMipmap=ct,this.updateMultisampleRenderTarget=lt,this.setupDepthRenderbuffer=Wt,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=ft}function R0(i,t){function e(n,r=Vn){let a,s=ae.getTransfer(r);if(n===vn)return i.UNSIGNED_BYTE;if(n===Is)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ps)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Sl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Tl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ml)return i.BYTE;if(n===wl)return i.SHORT;if(n===sr)return i.UNSIGNED_SHORT;if(n===Rs)return i.INT;if(n===ai)return i.UNSIGNED_INT;if(n===on)return i.FLOAT;if(n===or)return i.HALF_FLOAT;if(n===El)return i.ALPHA;if(n===Al)return i.RGB;if(n===Ye)return i.RGBA;if(n===$i)return i.DEPTH_COMPONENT;if(n===cr)return i.DEPTH_STENCIL;if(n===Cl)return i.RED;if(n===Ls)return i.RED_INTEGER;if(n===Rl)return i.RG;if(n===Ds)return i.RG_INTEGER;if(n===Us)return i.RGBA_INTEGER;if(n===la||n===ca||n===ha||n===da)if(s===oe)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===la)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ca)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ha)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===da)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===la)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ca)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ha)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===da)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ns||n===Fs||n===Os||n===Bs)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===Ns)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Fs)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Os)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Bs)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ks||n===zs||n===Vs)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(n===ks||n===zs)return s===oe?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===Vs)return s===oe?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Hs||n===Gs||n===Ws||n===Xs||n===qs||n===Ys||n===Zs||n===$s||n===Js||n===Ks||n===js||n===Qs||n===to||n===eo)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(n===Hs)return s===oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Gs)return s===oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ws)return s===oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Xs)return s===oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===qs)return s===oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ys)return s===oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Zs)return s===oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===$s)return s===oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Js)return s===oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ks)return s===oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===js)return s===oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Qs)return s===oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===to)return s===oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===eo)return s===oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===no||n===io||n===ro)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(n===no)return s===oe?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===io)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ro)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ao||n===so||n===oo||n===lo)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(n===ao)return a.COMPRESSED_RED_RGTC1_EXT;if(n===so)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===oo)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===lo)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===lr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var I0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,P0=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Kl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Hr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new xn({vertexShader:I0,fragmentShader:P0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new qe(new Si(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},jl=class extends On{constructor(t,e){super();let n=this,r=null,a=1,s=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null,_=typeof XRWebGLBinding<"u",m=new Kl,p={},C=e.getContextAttributes(),A=null,M=null,I=[],L=[],S=new Ct,E=null,x=new We;x.viewport=new _e;let v=new We;v.viewport=new _e;let b=[x,v],P=new _s,N=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(it){let at=I[it];return at===void 0&&(at=new tr,I[it]=at),at.getTargetRaySpace()},this.getControllerGrip=function(it){let at=I[it];return at===void 0&&(at=new tr,I[it]=at),at.getGripSpace()},this.getHand=function(it){let at=I[it];return at===void 0&&(at=new tr,I[it]=at),at.getHandSpace()};function J(it){let at=L.indexOf(it.inputSource);if(at===-1)return;let bt=I[at];bt!==void 0&&(bt.update(it.inputSource,it.frame,c||s),bt.dispatchEvent({type:it.type,data:it.inputSource}))}function q(){r.removeEventListener("select",J),r.removeEventListener("selectstart",J),r.removeEventListener("selectend",J),r.removeEventListener("squeeze",J),r.removeEventListener("squeezestart",J),r.removeEventListener("squeezeend",J),r.removeEventListener("end",q),r.removeEventListener("inputsourceschange",H);for(let it=0;it<I.length;it++){let at=L[it];at!==null&&(L[it]=null,I[it].disconnect(at))}N=null,W=null,m.reset();for(let it in p)delete p[it];t.setRenderTarget(A),f=null,u=null,d=null,r=null,M=null,qt.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(S.width,S.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(it){a=it,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(it){o=it,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function(it){c=it},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(r,e)),d},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(it){if(r=it,r!==null){if(A=t.getRenderTarget(),r.addEventListener("select",J),r.addEventListener("selectstart",J),r.addEventListener("selectend",J),r.addEventListener("squeeze",J),r.addEventListener("squeezestart",J),r.addEventListener("squeezeend",J),r.addEventListener("end",q),r.addEventListener("inputsourceschange",H),C.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(S),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let bt=null,vt=null,pt=null;C.depth&&(pt=C.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,bt=C.stencil?cr:$i,vt=C.stencil?lr:ai);let Wt={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:a};d=this.getBinding(),u=d.createProjectionLayer(Wt),r.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new Mn(u.textureWidth,u.textureHeight,{format:Ye,type:vn,depthTexture:new Vr(u.textureWidth,u.textureHeight,vt,void 0,void 0,void 0,void 0,void 0,void 0,bt),stencilBuffer:C.stencil,colorSpace:t.outputColorSpace,samples:C.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let bt={antialias:C.antialias,alpha:!0,depth:C.depth,stencil:C.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(r,e,bt),r.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Mn(f.framebufferWidth,f.framebufferHeight,{format:Ye,type:vn,colorSpace:t.outputColorSpace,stencilBuffer:C.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,s=await r.requestReferenceSpace(o),qt.setContext(r),qt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function H(it){for(let at=0;at<it.removed.length;at++){let bt=it.removed[at],vt=L.indexOf(bt);vt>=0&&(L[vt]=null,I[vt].disconnect(bt))}for(let at=0;at<it.added.length;at++){let bt=it.added[at],vt=L.indexOf(bt);if(vt===-1){for(let Wt=0;Wt<I.length;Wt++)if(Wt>=L.length){L.push(bt),vt=Wt;break}else if(L[Wt]===null){L[Wt]=bt,vt=Wt;break}if(vt===-1)break}let pt=I[vt];pt&&pt.connect(bt)}}let Y=new G,ut=new G;function xt(it,at,bt){Y.setFromMatrixPosition(at.matrixWorld),ut.setFromMatrixPosition(bt.matrixWorld);let vt=Y.distanceTo(ut),pt=at.projectionMatrix.elements,Wt=bt.projectionMatrix.elements,Qt=pt[14]/(pt[10]-1),D=pt[14]/(pt[10]+1),ct=(pt[9]+1)/pt[5],ot=(pt[9]-1)/pt[5],st=(pt[8]-1)/pt[0],lt=(Wt[8]+1)/Wt[0],St=Qt*st,ft=Qt*lt,wt=vt/(-st+lt),Vt=wt*-st;if(at.matrixWorld.decompose(it.position,it.quaternion,it.scale),it.translateX(Vt),it.translateZ(wt),it.matrixWorld.compose(it.position,it.quaternion,it.scale),it.matrixWorldInverse.copy(it.matrixWorld).invert(),pt[10]===-1)it.projectionMatrix.copy(at.projectionMatrix),it.projectionMatrixInverse.copy(at.projectionMatrixInverse);else{let Ht=Qt+wt,R=D+wt,y=St-Vt,$=ft+(vt-Vt),tt=ct*D/R*Ht,ht=ot*D/R*Ht;it.projectionMatrix.makePerspective(y,$,tt,ht,Ht,R),it.projectionMatrixInverse.copy(it.projectionMatrix).invert()}}function Tt(it,at){at===null?it.matrixWorld.copy(it.matrix):it.matrixWorld.multiplyMatrices(at.matrixWorld,it.matrix),it.matrixWorldInverse.copy(it.matrixWorld).invert()}this.updateCamera=function(it){if(r===null)return;let at=it.near,bt=it.far;m.texture!==null&&(m.depthNear>0&&(at=m.depthNear),m.depthFar>0&&(bt=m.depthFar)),P.near=v.near=x.near=at,P.far=v.far=x.far=bt,(N!==P.near||W!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),N=P.near,W=P.far),P.layers.mask=it.layers.mask|6,x.layers.mask=P.layers.mask&3,v.layers.mask=P.layers.mask&5;let vt=it.parent,pt=P.cameras;Tt(P,vt);for(let Wt=0;Wt<pt.length;Wt++)Tt(pt[Wt],vt);pt.length===2?xt(P,x,v):P.projectionMatrix.copy(x.projectionMatrix),O(it,P,vt)};function O(it,at,bt){bt===null?it.matrix.copy(at.matrixWorld):(it.matrix.copy(bt.matrixWorld),it.matrix.invert(),it.matrix.multiply(at.matrixWorld)),it.matrix.decompose(it.position,it.quaternion,it.scale),it.updateMatrixWorld(!0),it.projectionMatrix.copy(at.projectionMatrix),it.projectionMatrixInverse.copy(at.projectionMatrixInverse),it.isPerspectiveCamera&&(it.fov=Ja*2*Math.atan(1/it.projectionMatrix.elements[5]),it.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(it){l=it,u!==null&&(u.fixedFoveation=it),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=it)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(it){return p[it]};let dt=null;function Lt(it,at){if(h=at.getViewerPose(c||s),g=at,h!==null){let bt=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let vt=!1;bt.length!==P.cameras.length&&(P.cameras.length=0,vt=!0);for(let D=0;D<bt.length;D++){let ct=bt[D],ot=null;if(f!==null)ot=f.getViewport(ct);else{let lt=d.getViewSubImage(u,ct);ot=lt.viewport,D===0&&(t.setRenderTargetTextures(M,lt.colorTexture,lt.depthStencilTexture),t.setRenderTarget(M))}let st=b[D];st===void 0&&(st=new We,st.layers.enable(D),st.viewport=new _e,b[D]=st),st.matrix.fromArray(ct.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray(ct.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(ot.x,ot.y,ot.width,ot.height),D===0&&(P.matrix.copy(st.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),vt===!0&&P.cameras.push(st)}let pt=r.enabledFeatures;if(pt&&pt.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){d=n.getBinding();let D=d.getDepthInformation(bt[0]);D&&D.isValid&&D.texture&&m.init(D,r.renderState)}if(pt&&pt.includes("camera-access")&&_){t.state.unbindTexture(),d=n.getBinding();for(let D=0;D<bt.length;D++){let ct=bt[D].camera;if(ct){let ot=p[ct];ot||(ot=new Hr,p[ct]=ot);let st=d.getCameraImage(ct);ot.sourceTexture=st}}}}for(let bt=0;bt<I.length;bt++){let vt=L[bt],pt=I[bt];vt!==null&&pt!==void 0&&pt.update(vt,at,c||s)}dt&&dt(it,at),at.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:at}),g=null}let qt=new ud;qt.setAnimationLoop(Lt),this.setAnimationLoop=function(it){dt=it},this.dispose=function(){}}},Pi=new gn,L0=new fe;function D0(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Ul(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,C,A,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?a(m,p):p.isMeshToonMaterial?(a(m,p),d(m,p)):p.isMeshPhongMaterial?(a(m,p),h(m,p)):p.isMeshStandardMaterial?(a(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,M)):p.isMeshMatcapMaterial?(a(m,p),g(m,p)):p.isMeshDepthMaterial?a(m,p):p.isMeshDistanceMaterial?(a(m,p),_(m,p)):p.isMeshNormalMaterial?a(m,p):p.isLineBasicMaterial?(s(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,C,A):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function a(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===ze&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===ze&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let C=t.get(p),A=C.envMap,M=C.envMapRotation;A&&(m.envMap.value=A,Pi.copy(M),Pi.x*=-1,Pi.y*=-1,Pi.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Pi.y*=-1,Pi.z*=-1),m.envMapRotation.value.setFromMatrix4(L0.makeRotationFromEuler(Pi)),m.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function s(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,C,A){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*C,m.scale.value=A*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,C){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ze&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=C.texture,m.transmissionSamplerSize.value.set(C.width,C.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let C=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(C.matrixWorld),m.nearDistance.value=C.shadow.camera.near,m.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function U0(i,t,e,n){let r={},a={},s=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(C,A){let M=A.program;n.uniformBlockBinding(C,M)}function c(C,A){let M=r[C.id];M===void 0&&(g(C),M=h(C),r[C.id]=M,C.addEventListener("dispose",m));let I=A.program;n.updateUBOMapping(C,I);let L=t.render.frame;a[C.id]!==L&&(u(C),a[C.id]=L)}function h(C){let A=d();C.__bindingPointIndex=A;let M=i.createBuffer(),I=C.__size,L=C.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,I,L),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,A,M),M}function d(){for(let C=0;C<o;C++)if(s.indexOf(C)===-1)return s.push(C),C;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(C){let A=r[C.id],M=C.uniforms,I=C.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let L=0,S=M.length;L<S;L++){let E=Array.isArray(M[L])?M[L]:[M[L]];for(let x=0,v=E.length;x<v;x++){let b=E[x];if(f(b,L,x,I)===!0){let P=b.__offset,N=Array.isArray(b.value)?b.value:[b.value],W=0;for(let J=0;J<N.length;J++){let q=N[J],H=_(q);typeof q=="number"||typeof q=="boolean"?(b.__data[0]=q,i.bufferSubData(i.UNIFORM_BUFFER,P+W,b.__data)):q.isMatrix3?(b.__data[0]=q.elements[0],b.__data[1]=q.elements[1],b.__data[2]=q.elements[2],b.__data[3]=0,b.__data[4]=q.elements[3],b.__data[5]=q.elements[4],b.__data[6]=q.elements[5],b.__data[7]=0,b.__data[8]=q.elements[6],b.__data[9]=q.elements[7],b.__data[10]=q.elements[8],b.__data[11]=0):(q.toArray(b.__data,W),W+=H.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,P,b.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(C,A,M,I){let L=C.value,S=A+"_"+M;if(I[S]===void 0)return typeof L=="number"||typeof L=="boolean"?I[S]=L:I[S]=L.clone(),!0;{let E=I[S];if(typeof L=="number"||typeof L=="boolean"){if(E!==L)return I[S]=L,!0}else if(E.equals(L)===!1)return E.copy(L),!0}return!1}function g(C){let A=C.uniforms,M=0,I=16;for(let S=0,E=A.length;S<E;S++){let x=Array.isArray(A[S])?A[S]:[A[S]];for(let v=0,b=x.length;v<b;v++){let P=x[v],N=Array.isArray(P.value)?P.value:[P.value];for(let W=0,J=N.length;W<J;W++){let q=N[W],H=_(q),Y=M%I,ut=Y%H.boundary,xt=Y+ut;M+=ut,xt!==0&&I-xt<H.storage&&(M+=I-xt),P.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=M,M+=H.storage}}}let L=M%I;return L>0&&(M+=I-L),C.__size=M,C.__cache={},this}function _(C){let A={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(A.boundary=4,A.storage=4):C.isVector2?(A.boundary=8,A.storage=8):C.isVector3||C.isColor?(A.boundary=16,A.storage=12):C.isVector4?(A.boundary=16,A.storage=16):C.isMatrix3?(A.boundary=48,A.storage=48):C.isMatrix4?(A.boundary=64,A.storage=64):C.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",C),A}function m(C){let A=C.target;A.removeEventListener("dispose",m);let M=s.indexOf(A.__bindingPointIndex);s.splice(M,1),i.deleteBuffer(r[A.id]),delete r[A.id],delete a[A.id]}function p(){for(let C in r)i.deleteBuffer(r[C]);s=[],r={},a={}}return{bind:l,update:c,dispose:p}}var fo=class{constructor(t={}){let{canvas:e=Uh(),context:n=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=s;let g=new Uint32Array(4),_=new Int32Array(4),m=null,p=null,C=[],A=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=zn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,I=!1;this._outputColorSpace=Fe;let L=0,S=0,E=null,x=-1,v=null,b=new _e,P=new _e,N=null,W=new re(0),J=0,q=e.width,H=e.height,Y=1,ut=null,xt=null,Tt=new _e(0,0,q,H),O=new _e(0,0,q,H),dt=!1,Lt=new er,qt=!1,it=!1,at=new fe,bt=new G,vt=new _e,pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Wt=!1;function Qt(){return E===null?Y:1}let D=n;function ct(T,X){return e.getContext(T,X)}try{let T={alpha:!0,depth:r,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",F,!1),e.addEventListener("webglcontextrestored",z,!1),e.addEventListener("webglcontextcreationerror",V,!1),D===null){let X="webgl2";if(D=ct(X,T),D===null)throw ct(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let ot,st,lt,St,ft,wt,Vt,Ht,R,y,$,tt,ht,j,Nt,gt,Ft,It,mt,Et,zt,Ut,At,Yt;function k(){ot=new jm(D),ot.init(),Ut=new R0(D,ot),st=new Xm(D,ot,t,Ut),lt=new A0(D,ot),st.reversedDepthBuffer&&u&&lt.buffers.depth.setReversed(!0),St=new eg(D),ft=new p0,wt=new C0(D,ot,lt,ft,st,Ut,St),Vt=new Ym(M),Ht=new Km(M),R=new of(D),At=new Gm(D,R),y=new Qm(D,R,St,At),$=new ig(D,y,R,St),mt=new ng(D,st,wt),gt=new qm(ft),tt=new f0(M,Vt,Ht,ot,st,At,gt),ht=new D0(M,ft),j=new g0,Nt=new M0(ot),It=new Hm(M,Vt,Ht,lt,$,f,l),Ft=new T0(M,$,st),Yt=new U0(D,St,st,lt),Et=new Wm(D,ot,St),zt=new tg(D,ot,St),St.programs=tt.programs,M.capabilities=st,M.extensions=ot,M.properties=ft,M.renderLists=j,M.shadowMap=Ft,M.state=lt,M.info=St}k();let w=new jl(M,D);this.xr=w,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let T=ot.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=ot.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(T){T!==void 0&&(Y=T,this.setSize(q,H,!1))},this.getSize=function(T){return T.set(q,H)},this.setSize=function(T,X,Q=!0){if(w.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=T,H=X,e.width=Math.floor(T*Y),e.height=Math.floor(X*Y),Q===!0&&(e.style.width=T+"px",e.style.height=X+"px"),this.setViewport(0,0,T,X)},this.getDrawingBufferSize=function(T){return T.set(q*Y,H*Y).floor()},this.setDrawingBufferSize=function(T,X,Q){q=T,H=X,Y=Q,e.width=Math.floor(T*Q),e.height=Math.floor(X*Q),this.setViewport(0,0,T,X)},this.getCurrentViewport=function(T){return T.copy(b)},this.getViewport=function(T){return T.copy(Tt)},this.setViewport=function(T,X,Q,et){T.isVector4?Tt.set(T.x,T.y,T.z,T.w):Tt.set(T,X,Q,et),lt.viewport(b.copy(Tt).multiplyScalar(Y).round())},this.getScissor=function(T){return T.copy(O)},this.setScissor=function(T,X,Q,et){T.isVector4?O.set(T.x,T.y,T.z,T.w):O.set(T,X,Q,et),lt.scissor(P.copy(O).multiplyScalar(Y).round())},this.getScissorTest=function(){return dt},this.setScissorTest=function(T){lt.setScissorTest(dt=T)},this.setOpaqueSort=function(T){ut=T},this.setTransparentSort=function(T){xt=T},this.getClearColor=function(T){return T.copy(It.getClearColor())},this.setClearColor=function(){It.setClearColor(...arguments)},this.getClearAlpha=function(){return It.getClearAlpha()},this.setClearAlpha=function(){It.setClearAlpha(...arguments)},this.clear=function(T=!0,X=!0,Q=!0){let et=0;if(T){let Z=!1;if(E!==null){let Mt=E.texture.format;Z=Mt===Us||Mt===Ds||Mt===Ls}if(Z){let Mt=E.texture.type,Dt=Mt===vn||Mt===ai||Mt===sr||Mt===lr||Mt===Is||Mt===Ps,Bt=It.getClearColor(),Ot=It.getClearAlpha(),Zt=Bt.r,Jt=Bt.g,Gt=Bt.b;Dt?(g[0]=Zt,g[1]=Jt,g[2]=Gt,g[3]=Ot,D.clearBufferuiv(D.COLOR,0,g)):(_[0]=Zt,_[1]=Jt,_[2]=Gt,_[3]=Ot,D.clearBufferiv(D.COLOR,0,_))}else et|=D.COLOR_BUFFER_BIT}X&&(et|=D.DEPTH_BUFFER_BIT),Q&&(et|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",F,!1),e.removeEventListener("webglcontextrestored",z,!1),e.removeEventListener("webglcontextcreationerror",V,!1),It.dispose(),j.dispose(),Nt.dispose(),ft.dispose(),Vt.dispose(),Ht.dispose(),$.dispose(),At.dispose(),Yt.dispose(),tt.dispose(),w.dispose(),w.removeEventListener("sessionstart",K),w.removeEventListener("sessionend",yt),kt.stop()};function F(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function z(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let T=St.autoReset,X=Ft.enabled,Q=Ft.autoUpdate,et=Ft.needsUpdate,Z=Ft.type;k(),St.autoReset=T,Ft.enabled=X,Ft.autoUpdate=Q,Ft.needsUpdate=et,Ft.type=Z}function V(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function B(T){let X=T.target;X.removeEventListener("dispose",B),nt(X)}function nt(T){_t(T),ft.remove(T)}function _t(T){let X=ft.get(T).programs;X!==void 0&&(X.forEach(function(Q){tt.releaseProgram(Q)}),T.isShaderMaterial&&tt.releaseShaderCache(T))}this.renderBufferDirect=function(T,X,Q,et,Z,Mt){X===null&&(X=pt);let Dt=Z.isMesh&&Z.matrixWorld.determinant()<0,Bt=Rn(T,X,Q,et,Z);lt.setMaterial(et,Dt);let Ot=Q.index,Zt=1;if(et.wireframe===!0){if(Ot=y.getWireframeAttribute(Q),Ot===void 0)return;Zt=2}let Jt=Q.drawRange,Gt=Q.attributes.position,ie=Jt.start*Zt,le=(Jt.start+Jt.count)*Zt;Mt!==null&&(ie=Math.max(ie,Mt.start*Zt),le=Math.min(le,(Mt.start+Mt.count)*Zt)),Ot!==null?(ie=Math.max(ie,0),le=Math.min(le,Ot.count)):Gt!=null&&(ie=Math.max(ie,0),le=Math.min(le,Gt.count));let ye=le-ie;if(ye<0||ye===1/0)return;At.setup(Z,et,Bt,Q,Ot);let de,ce=Et;if(Ot!==null&&(de=R.get(Ot),ce=zt,ce.setIndex(de)),Z.isMesh)et.wireframe===!0?(lt.setLineWidth(et.wireframeLinewidth*Qt()),ce.setMode(D.LINES)):ce.setMode(D.TRIANGLES);else if(Z.isLine){let Xt=et.linewidth;Xt===void 0&&(Xt=1),lt.setLineWidth(Xt*Qt()),Z.isLineSegments?ce.setMode(D.LINES):Z.isLineLoop?ce.setMode(D.LINE_LOOP):ce.setMode(D.LINE_STRIP)}else Z.isPoints?ce.setMode(D.POINTS):Z.isSprite&&ce.setMode(D.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)Ji("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ce.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(ot.get("WEBGL_multi_draw"))ce.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let Xt=Z._multiDrawStarts,me=Z._multiDrawCounts,se=Z._multiDrawCount,Je=Ot?R.get(Ot).bytesPerElement:1,Ui=ft.get(et).currentProgram.getUniforms();for(let Ke=0;Ke<se;Ke++)Ui.setValue(D,"_gl_DrawID",Ke),ce.render(Xt[Ke]/Je,me[Ke])}else if(Z.isInstancedMesh)ce.renderInstances(ie,ye,Z.count);else if(Q.isInstancedBufferGeometry){let Xt=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,me=Math.min(Q.instanceCount,Xt);ce.renderInstances(ie,ye,me)}else ce.render(ie,ye)};function Rt(T,X,Q){T.transparent===!0&&T.side===Sn&&T.forceSinglePass===!1?(T.side=ze,T.needsUpdate=!0,cn(T,X,Q),T.side=Fn,T.needsUpdate=!0,cn(T,X,Q),T.side=Sn):cn(T,X,Q)}this.compile=function(T,X,Q=null){Q===null&&(Q=T),p=Nt.get(Q),p.init(X),A.push(p),Q.traverseVisible(function(Z){Z.isLight&&Z.layers.test(X.layers)&&(p.pushLight(Z),Z.castShadow&&p.pushShadow(Z))}),T!==Q&&T.traverseVisible(function(Z){Z.isLight&&Z.layers.test(X.layers)&&(p.pushLight(Z),Z.castShadow&&p.pushShadow(Z))}),p.setupLights();let et=new Set;return T.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let Mt=Z.material;if(Mt)if(Array.isArray(Mt))for(let Dt=0;Dt<Mt.length;Dt++){let Bt=Mt[Dt];Rt(Bt,Q,Z),et.add(Bt)}else Rt(Mt,Q,Z),et.add(Mt)}),p=A.pop(),et},this.compileAsync=function(T,X,Q=null){let et=this.compile(T,X,Q);return new Promise(Z=>{function Mt(){if(et.forEach(function(Dt){ft.get(Dt).currentProgram.isReady()&&et.delete(Dt)}),et.size===0){Z(T);return}setTimeout(Mt,10)}ot.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let U=null;function rt(T){U&&U(T)}function K(){kt.stop()}function yt(){kt.start()}let kt=new ud;kt.setAnimationLoop(rt),typeof self<"u"&&kt.setContext(self),this.setAnimationLoop=function(T){U=T,w.setAnimationLoop(T),T===null?kt.stop():kt.start()},w.addEventListener("sessionstart",K),w.addEventListener("sessionend",yt),this.render=function(T,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),w.enabled===!0&&w.isPresenting===!0&&(w.cameraAutoUpdate===!0&&w.updateCamera(X),X=w.getCamera()),T.isScene===!0&&T.onBeforeRender(M,T,X,E),p=Nt.get(T,A.length),p.init(X),A.push(p),at.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),Lt.setFromProjectionMatrix(at,fn,X.reversedDepth),it=this.localClippingEnabled,qt=gt.init(this.clippingPlanes,it),m=j.get(T,C.length),m.init(),C.push(m),w.enabled===!0&&w.isPresenting===!0){let Mt=M.xr.getDepthSensingMesh();Mt!==null&&ee(Mt,X,-1/0,M.sortObjects)}ee(T,X,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(ut,xt),Wt=w.enabled===!1||w.isPresenting===!1||w.hasDepthSensing()===!1,Wt&&It.addToRenderList(m,T),this.info.render.frame++,qt===!0&&gt.beginShadows();let Q=p.state.shadowsArray;Ft.render(Q,T,X),qt===!0&&gt.endShadows(),this.info.autoReset===!0&&this.info.reset();let et=m.opaque,Z=m.transmissive;if(p.setupLights(),X.isArrayCamera){let Mt=X.cameras;if(Z.length>0)for(let Dt=0,Bt=Mt.length;Dt<Bt;Dt++){let Ot=Mt[Dt];Ve(et,Z,T,Ot)}Wt&&It.render(T);for(let Dt=0,Bt=Mt.length;Dt<Bt;Dt++){let Ot=Mt[Dt];Kt(m,T,Ot,Ot.viewport)}}else Z.length>0&&Ve(et,Z,T,X),Wt&&It.render(T),Kt(m,T,X);E!==null&&S===0&&(wt.updateMultisampleRenderTarget(E),wt.updateRenderTargetMipmap(E)),T.isScene===!0&&T.onAfterRender(M,T,X),At.resetDefaultState(),x=-1,v=null,A.pop(),A.length>0?(p=A[A.length-1],qt===!0&&gt.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,C.pop(),C.length>0?m=C[C.length-1]:m=null};function ee(T,X,Q,et){if(T.visible===!1)return;if(T.layers.test(X.layers)){if(T.isGroup)Q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(X);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Lt.intersectsSprite(T)){et&&vt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(at);let Dt=$.update(T),Bt=T.material;Bt.visible&&m.push(T,Dt,Bt,Q,vt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Lt.intersectsObject(T))){let Dt=$.update(T),Bt=T.material;if(et&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),vt.copy(T.boundingSphere.center)):(Dt.boundingSphere===null&&Dt.computeBoundingSphere(),vt.copy(Dt.boundingSphere.center)),vt.applyMatrix4(T.matrixWorld).applyMatrix4(at)),Array.isArray(Bt)){let Ot=Dt.groups;for(let Zt=0,Jt=Ot.length;Zt<Jt;Zt++){let Gt=Ot[Zt],ie=Bt[Gt.materialIndex];ie&&ie.visible&&m.push(T,Dt,ie,Q,vt.z,Gt)}}else Bt.visible&&m.push(T,Dt,Bt,Q,vt.z,null)}}let Mt=T.children;for(let Dt=0,Bt=Mt.length;Dt<Bt;Dt++)ee(Mt[Dt],X,Q,et)}function Kt(T,X,Q,et){let Z=T.opaque,Mt=T.transmissive,Dt=T.transparent;p.setupLightsView(Q),qt===!0&&gt.setGlobalState(M.clippingPlanes,Q),et&&lt.viewport(b.copy(et)),Z.length>0&&be(Z,X,Q),Mt.length>0&&be(Mt,X,Q),Dt.length>0&&be(Dt,X,Q),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1)}function Ve(T,X,Q,et){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[et.id]===void 0&&(p.state.transmissionRenderTarget[et.id]=new Mn(1,1,{generateMipmaps:!0,type:ot.has("EXT_color_buffer_half_float")||ot.has("EXT_color_buffer_float")?or:vn,minFilter:ri,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ae.workingColorSpace}));let Mt=p.state.transmissionRenderTarget[et.id],Dt=et.viewport||b;Mt.setSize(Dt.z*M.transmissionResolutionScale,Dt.w*M.transmissionResolutionScale);let Bt=M.getRenderTarget(),Ot=M.getActiveCubeFace(),Zt=M.getActiveMipmapLevel();M.setRenderTarget(Mt),M.getClearColor(W),J=M.getClearAlpha(),J<1&&M.setClearColor(16777215,.5),M.clear(),Wt&&It.render(Q);let Jt=M.toneMapping;M.toneMapping=zn;let Gt=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),p.setupLightsView(et),qt===!0&&gt.setGlobalState(M.clippingPlanes,et),be(T,Q,et),wt.updateMultisampleRenderTarget(Mt),wt.updateRenderTargetMipmap(Mt),ot.has("WEBGL_multisampled_render_to_texture")===!1){let ie=!1;for(let le=0,ye=X.length;le<ye;le++){let de=X[le],ce=de.object,Xt=de.geometry,me=de.material,se=de.group;if(me.side===Sn&&ce.layers.test(et.layers)){let Je=me.side;me.side=ze,me.needsUpdate=!0,ln(ce,Q,et,Xt,me,se),me.side=Je,me.needsUpdate=!0,ie=!0}}ie===!0&&(wt.updateMultisampleRenderTarget(Mt),wt.updateRenderTargetMipmap(Mt))}M.setRenderTarget(Bt,Ot,Zt),M.setClearColor(W,J),Gt!==void 0&&(et.viewport=Gt),M.toneMapping=Jt}function be(T,X,Q){let et=X.isScene===!0?X.overrideMaterial:null;for(let Z=0,Mt=T.length;Z<Mt;Z++){let Dt=T[Z],Bt=Dt.object,Ot=Dt.geometry,Zt=Dt.group,Jt=Dt.material;Jt.allowOverride===!0&&et!==null&&(Jt=et),Bt.layers.test(Q.layers)&&ln(Bt,X,Q,Ot,Jt,Zt)}}function ln(T,X,Q,et,Z,Mt){T.onBeforeRender(M,X,Q,et,Z,Mt),T.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),Z.onBeforeRender(M,X,Q,et,T,Mt),Z.transparent===!0&&Z.side===Sn&&Z.forceSinglePass===!1?(Z.side=ze,Z.needsUpdate=!0,M.renderBufferDirect(Q,X,et,Z,T,Mt),Z.side=Fn,Z.needsUpdate=!0,M.renderBufferDirect(Q,X,et,Z,T,Mt),Z.side=Sn):M.renderBufferDirect(Q,X,et,Z,T,Mt),T.onAfterRender(M,X,Q,et,Z,Mt)}function cn(T,X,Q){X.isScene!==!0&&(X=pt);let et=ft.get(T),Z=p.state.lights,Mt=p.state.shadowsArray,Dt=Z.state.version,Bt=tt.getParameters(T,Z.state,Mt,X,Q),Ot=tt.getProgramCacheKey(Bt),Zt=et.programs;et.environment=T.isMeshStandardMaterial?X.environment:null,et.fog=X.fog,et.envMap=(T.isMeshStandardMaterial?Ht:Vt).get(T.envMap||et.environment),et.envMapRotation=et.environment!==null&&T.envMap===null?X.environmentRotation:T.envMapRotation,Zt===void 0&&(T.addEventListener("dispose",B),Zt=new Map,et.programs=Zt);let Jt=Zt.get(Ot);if(Jt!==void 0){if(et.currentProgram===Jt&&et.lightsStateVersion===Dt)return Cn(T,Bt),Jt}else Bt.uniforms=tt.getUniforms(T),T.onBeforeCompile(Bt,M),Jt=tt.acquireProgram(Bt,Ot),Zt.set(Ot,Jt),et.uniforms=Bt.uniforms;let Gt=et.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Gt.clippingPlanes=gt.uniform),Cn(T,Bt),et.needsLights=Ld(T),et.lightsStateVersion=Dt,et.needsLights&&(Gt.ambientLightColor.value=Z.state.ambient,Gt.lightProbe.value=Z.state.probe,Gt.directionalLights.value=Z.state.directional,Gt.directionalLightShadows.value=Z.state.directionalShadow,Gt.spotLights.value=Z.state.spot,Gt.spotLightShadows.value=Z.state.spotShadow,Gt.rectAreaLights.value=Z.state.rectArea,Gt.ltc_1.value=Z.state.rectAreaLTC1,Gt.ltc_2.value=Z.state.rectAreaLTC2,Gt.pointLights.value=Z.state.point,Gt.pointLightShadows.value=Z.state.pointShadow,Gt.hemisphereLights.value=Z.state.hemi,Gt.directionalShadowMap.value=Z.state.directionalShadowMap,Gt.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Gt.spotShadowMap.value=Z.state.spotShadowMap,Gt.spotLightMatrix.value=Z.state.spotLightMatrix,Gt.spotLightMap.value=Z.state.spotLightMap,Gt.pointShadowMap.value=Z.state.pointShadowMap,Gt.pointShadowMatrix.value=Z.state.pointShadowMatrix),et.currentProgram=Jt,et.uniformsList=null,Jt}function Hn(T){if(T.uniformsList===null){let X=T.currentProgram.getUniforms();T.uniformsList=fr.seqWithValue(X.seq,T.uniforms)}return T.uniformsList}function Cn(T,X){let Q=ft.get(T);Q.outputColorSpace=X.outputColorSpace,Q.batching=X.batching,Q.batchingColor=X.batchingColor,Q.instancing=X.instancing,Q.instancingColor=X.instancingColor,Q.instancingMorph=X.instancingMorph,Q.skinning=X.skinning,Q.morphTargets=X.morphTargets,Q.morphNormals=X.morphNormals,Q.morphColors=X.morphColors,Q.morphTargetsCount=X.morphTargetsCount,Q.numClippingPlanes=X.numClippingPlanes,Q.numIntersection=X.numClipIntersection,Q.vertexAlphas=X.vertexAlphas,Q.vertexTangents=X.vertexTangents,Q.toneMapping=X.toneMapping}function Rn(T,X,Q,et,Z){X.isScene!==!0&&(X=pt),wt.resetTextureUnits();let Mt=X.fog,Dt=et.isMeshStandardMaterial?X.environment:null,Bt=E===null?M.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:yi,Ot=(et.isMeshStandardMaterial?Ht:Vt).get(et.envMap||Dt),Zt=et.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,Jt=!!Q.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),Gt=!!Q.morphAttributes.position,ie=!!Q.morphAttributes.normal,le=!!Q.morphAttributes.color,ye=zn;et.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(ye=M.toneMapping);let de=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,ce=de!==void 0?de.length:0,Xt=ft.get(et),me=p.state.lights;if(qt===!0&&(it===!0||T!==v)){let Ne=T===v&&et.id===x;gt.setState(et,T,Ne)}let se=!1;et.version===Xt.__version?(Xt.needsLights&&Xt.lightsStateVersion!==me.state.version||Xt.outputColorSpace!==Bt||Z.isBatchedMesh&&Xt.batching===!1||!Z.isBatchedMesh&&Xt.batching===!0||Z.isBatchedMesh&&Xt.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&Xt.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&Xt.instancing===!1||!Z.isInstancedMesh&&Xt.instancing===!0||Z.isSkinnedMesh&&Xt.skinning===!1||!Z.isSkinnedMesh&&Xt.skinning===!0||Z.isInstancedMesh&&Xt.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Xt.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Xt.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Xt.instancingMorph===!1&&Z.morphTexture!==null||Xt.envMap!==Ot||et.fog===!0&&Xt.fog!==Mt||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==gt.numPlanes||Xt.numIntersection!==gt.numIntersection)||Xt.vertexAlphas!==Zt||Xt.vertexTangents!==Jt||Xt.morphTargets!==Gt||Xt.morphNormals!==ie||Xt.morphColors!==le||Xt.toneMapping!==ye||Xt.morphTargetsCount!==ce)&&(se=!0):(se=!0,Xt.__version=et.version);let Je=Xt.currentProgram;se===!0&&(Je=cn(et,X,Z));let Ui=!1,Ke=!1,_r=!1,ge=Je.getUniforms(),nn=Xt.uniforms;if(lt.useProgram(Je.program)&&(Ui=!0,Ke=!0,_r=!0),et.id!==x&&(x=et.id,Ke=!0),Ui||v!==T){lt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),ge.setValue(D,"projectionMatrix",T.projectionMatrix),ge.setValue(D,"viewMatrix",T.matrixWorldInverse);let He=ge.map.cameraPosition;He!==void 0&&He.setValue(D,bt.setFromMatrixPosition(T.matrixWorld)),st.logarithmicDepthBuffer&&ge.setValue(D,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&ge.setValue(D,"isOrthographic",T.isOrthographicCamera===!0),v!==T&&(v=T,Ke=!0,_r=!0)}if(Z.isSkinnedMesh){ge.setOptional(D,Z,"bindMatrix"),ge.setOptional(D,Z,"bindMatrixInverse");let Ne=Z.skeleton;Ne&&(Ne.boneTexture===null&&Ne.computeBoneTexture(),ge.setValue(D,"boneTexture",Ne.boneTexture,wt))}Z.isBatchedMesh&&(ge.setOptional(D,Z,"batchingTexture"),ge.setValue(D,"batchingTexture",Z._matricesTexture,wt),ge.setOptional(D,Z,"batchingIdTexture"),ge.setValue(D,"batchingIdTexture",Z._indirectTexture,wt),ge.setOptional(D,Z,"batchingColorTexture"),Z._colorsTexture!==null&&ge.setValue(D,"batchingColorTexture",Z._colorsTexture,wt));let rn=Q.morphAttributes;if((rn.position!==void 0||rn.normal!==void 0||rn.color!==void 0)&&mt.update(Z,Q,Je),(Ke||Xt.receiveShadow!==Z.receiveShadow)&&(Xt.receiveShadow=Z.receiveShadow,ge.setValue(D,"receiveShadow",Z.receiveShadow)),et.isMeshGouraudMaterial&&et.envMap!==null&&(nn.envMap.value=Ot,nn.flipEnvMap.value=Ot.isCubeTexture&&Ot.isRenderTargetTexture===!1?-1:1),et.isMeshStandardMaterial&&et.envMap===null&&X.environment!==null&&(nn.envMapIntensity.value=X.environmentIntensity),Ke&&(ge.setValue(D,"toneMappingExposure",M.toneMappingExposure),Xt.needsLights&&vo(nn,_r),Mt&&et.fog===!0&&ht.refreshFogUniforms(nn,Mt),ht.refreshMaterialUniforms(nn,et,Y,H,p.state.transmissionRenderTarget[T.id]),fr.upload(D,Hn(Xt),nn,wt)),et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(fr.upload(D,Hn(Xt),nn,wt),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&ge.setValue(D,"center",Z.center),ge.setValue(D,"modelViewMatrix",Z.modelViewMatrix),ge.setValue(D,"normalMatrix",Z.normalMatrix),ge.setValue(D,"modelMatrix",Z.matrixWorld),et.isShaderMaterial||et.isRawShaderMaterial){let Ne=et.uniformsGroups;for(let He=0,_o=Ne.length;He<_o;He++){let hi=Ne[He];Yt.update(hi,Je),Yt.bind(hi,Je)}}return Je}function vo(T,X){T.ambientLightColor.needsUpdate=X,T.lightProbe.needsUpdate=X,T.directionalLights.needsUpdate=X,T.directionalLightShadows.needsUpdate=X,T.pointLights.needsUpdate=X,T.pointLightShadows.needsUpdate=X,T.spotLights.needsUpdate=X,T.spotLightShadows.needsUpdate=X,T.rectAreaLights.needsUpdate=X,T.hemisphereLights.needsUpdate=X}function Ld(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(T,X,Q){let et=ft.get(T);et.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,et.__autoAllocateDepthBuffer===!1&&(et.__useRenderToTexture=!1),ft.get(T.texture).__webglTexture=X,ft.get(T.depthTexture).__webglTexture=et.__autoAllocateDepthBuffer?void 0:Q,et.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,X){let Q=ft.get(T);Q.__webglFramebuffer=X,Q.__useDefaultFramebuffer=X===void 0};let Dd=D.createFramebuffer();this.setRenderTarget=function(T,X=0,Q=0){E=T,L=X,S=Q;let et=!0,Z=null,Mt=!1,Dt=!1;if(T){let Ot=ft.get(T);if(Ot.__useDefaultFramebuffer!==void 0)lt.bindFramebuffer(D.FRAMEBUFFER,null),et=!1;else if(Ot.__webglFramebuffer===void 0)wt.setupRenderTarget(T);else if(Ot.__hasExternalTextures)wt.rebindTextures(T,ft.get(T.texture).__webglTexture,ft.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Gt=T.depthTexture;if(Ot.__boundDepthTexture!==Gt){if(Gt!==null&&ft.has(Gt)&&(T.width!==Gt.image.width||T.height!==Gt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");wt.setupDepthRenderbuffer(T)}}let Zt=T.texture;(Zt.isData3DTexture||Zt.isDataArrayTexture||Zt.isCompressedArrayTexture)&&(Dt=!0);let Jt=ft.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Jt[X])?Z=Jt[X][Q]:Z=Jt[X],Mt=!0):T.samples>0&&wt.useMultisampledRTT(T)===!1?Z=ft.get(T).__webglMultisampledFramebuffer:Array.isArray(Jt)?Z=Jt[Q]:Z=Jt,b.copy(T.viewport),P.copy(T.scissor),N=T.scissorTest}else b.copy(Tt).multiplyScalar(Y).floor(),P.copy(O).multiplyScalar(Y).floor(),N=dt;if(Q!==0&&(Z=Dd),lt.bindFramebuffer(D.FRAMEBUFFER,Z)&&et&&lt.drawBuffers(T,Z),lt.viewport(b),lt.scissor(P),lt.setScissorTest(N),Mt){let Ot=ft.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+X,Ot.__webglTexture,Q)}else if(Dt){let Ot=X;for(let Zt=0;Zt<T.textures.length;Zt++){let Jt=ft.get(T.textures[Zt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Zt,Jt.__webglTexture,Q,Ot)}}else if(T!==null&&Q!==0){let Ot=ft.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ot.__webglTexture,Q)}x=-1},this.readRenderTargetPixels=function(T,X,Q,et,Z,Mt,Dt,Bt=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=ft.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Dt!==void 0&&(Ot=Ot[Dt]),Ot){lt.bindFramebuffer(D.FRAMEBUFFER,Ot);try{let Zt=T.textures[Bt],Jt=Zt.format,Gt=Zt.type;if(!st.textureFormatReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!st.textureTypeReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=T.width-et&&Q>=0&&Q<=T.height-Z&&(T.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Bt),D.readPixels(X,Q,et,Z,Ut.convert(Jt),Ut.convert(Gt),Mt))}finally{let Zt=E!==null?ft.get(E).__webglFramebuffer:null;lt.bindFramebuffer(D.FRAMEBUFFER,Zt)}}},this.readRenderTargetPixelsAsync=async function(T,X,Q,et,Z,Mt,Dt,Bt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ot=ft.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Dt!==void 0&&(Ot=Ot[Dt]),Ot)if(X>=0&&X<=T.width-et&&Q>=0&&Q<=T.height-Z){lt.bindFramebuffer(D.FRAMEBUFFER,Ot);let Zt=T.textures[Bt],Jt=Zt.format,Gt=Zt.type;if(!st.textureFormatReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!st.textureTypeReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ie=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,ie),D.bufferData(D.PIXEL_PACK_BUFFER,Mt.byteLength,D.STREAM_READ),T.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Bt),D.readPixels(X,Q,et,Z,Ut.convert(Jt),Ut.convert(Gt),0);let le=E!==null?ft.get(E).__webglFramebuffer:null;lt.bindFramebuffer(D.FRAMEBUFFER,le);let ye=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Nh(D,ye,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,ie),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,Mt),D.deleteBuffer(ie),D.deleteSync(ye),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,X=null,Q=0){let et=Math.pow(2,-Q),Z=Math.floor(T.image.width*et),Mt=Math.floor(T.image.height*et),Dt=X!==null?X.x:0,Bt=X!==null?X.y:0;wt.setTexture2D(T,0),D.copyTexSubImage2D(D.TEXTURE_2D,Q,0,0,Dt,Bt,Z,Mt),lt.unbindTexture()};let Ud=D.createFramebuffer(),Nd=D.createFramebuffer();this.copyTextureToTexture=function(T,X,Q=null,et=null,Z=0,Mt=null){Mt===null&&(Z!==0?(Ji("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Mt=Z,Z=0):Mt=0);let Dt,Bt,Ot,Zt,Jt,Gt,ie,le,ye,de=T.isCompressedTexture?T.mipmaps[Mt]:T.image;if(Q!==null)Dt=Q.max.x-Q.min.x,Bt=Q.max.y-Q.min.y,Ot=Q.isBox3?Q.max.z-Q.min.z:1,Zt=Q.min.x,Jt=Q.min.y,Gt=Q.isBox3?Q.min.z:0;else{let rn=Math.pow(2,-Z);Dt=Math.floor(de.width*rn),Bt=Math.floor(de.height*rn),T.isDataArrayTexture?Ot=de.depth:T.isData3DTexture?Ot=Math.floor(de.depth*rn):Ot=1,Zt=0,Jt=0,Gt=0}et!==null?(ie=et.x,le=et.y,ye=et.z):(ie=0,le=0,ye=0);let ce=Ut.convert(X.format),Xt=Ut.convert(X.type),me;X.isData3DTexture?(wt.setTexture3D(X,0),me=D.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(wt.setTexture2DArray(X,0),me=D.TEXTURE_2D_ARRAY):(wt.setTexture2D(X,0),me=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,X.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,X.unpackAlignment);let se=D.getParameter(D.UNPACK_ROW_LENGTH),Je=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Ui=D.getParameter(D.UNPACK_SKIP_PIXELS),Ke=D.getParameter(D.UNPACK_SKIP_ROWS),_r=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,de.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,de.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Zt),D.pixelStorei(D.UNPACK_SKIP_ROWS,Jt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Gt);let ge=T.isDataArrayTexture||T.isData3DTexture,nn=X.isDataArrayTexture||X.isData3DTexture;if(T.isDepthTexture){let rn=ft.get(T),Ne=ft.get(X),He=ft.get(rn.__renderTarget),_o=ft.get(Ne.__renderTarget);lt.bindFramebuffer(D.READ_FRAMEBUFFER,He.__webglFramebuffer),lt.bindFramebuffer(D.DRAW_FRAMEBUFFER,_o.__webglFramebuffer);for(let hi=0;hi<Ot;hi++)ge&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ft.get(T).__webglTexture,Z,Gt+hi),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ft.get(X).__webglTexture,Mt,ye+hi)),D.blitFramebuffer(Zt,Jt,Dt,Bt,ie,le,Dt,Bt,D.DEPTH_BUFFER_BIT,D.NEAREST);lt.bindFramebuffer(D.READ_FRAMEBUFFER,null),lt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(Z!==0||T.isRenderTargetTexture||ft.has(T)){let rn=ft.get(T),Ne=ft.get(X);lt.bindFramebuffer(D.READ_FRAMEBUFFER,Ud),lt.bindFramebuffer(D.DRAW_FRAMEBUFFER,Nd);for(let He=0;He<Ot;He++)ge?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,rn.__webglTexture,Z,Gt+He):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,rn.__webglTexture,Z),nn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ne.__webglTexture,Mt,ye+He):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ne.__webglTexture,Mt),Z!==0?D.blitFramebuffer(Zt,Jt,Dt,Bt,ie,le,Dt,Bt,D.COLOR_BUFFER_BIT,D.NEAREST):nn?D.copyTexSubImage3D(me,Mt,ie,le,ye+He,Zt,Jt,Dt,Bt):D.copyTexSubImage2D(me,Mt,ie,le,Zt,Jt,Dt,Bt);lt.bindFramebuffer(D.READ_FRAMEBUFFER,null),lt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else nn?T.isDataTexture||T.isData3DTexture?D.texSubImage3D(me,Mt,ie,le,ye,Dt,Bt,Ot,ce,Xt,de.data):X.isCompressedArrayTexture?D.compressedTexSubImage3D(me,Mt,ie,le,ye,Dt,Bt,Ot,ce,de.data):D.texSubImage3D(me,Mt,ie,le,ye,Dt,Bt,Ot,ce,Xt,de):T.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,Mt,ie,le,Dt,Bt,ce,Xt,de.data):T.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,Mt,ie,le,de.width,de.height,ce,de.data):D.texSubImage2D(D.TEXTURE_2D,Mt,ie,le,Dt,Bt,ce,Xt,de);D.pixelStorei(D.UNPACK_ROW_LENGTH,se),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Je),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ui),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ke),D.pixelStorei(D.UNPACK_SKIP_IMAGES,_r),Mt===0&&X.generateMipmaps&&D.generateMipmap(me),lt.unbindTexture()},this.initRenderTarget=function(T){ft.get(T).__webglFramebuffer===void 0&&wt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?wt.setTextureCube(T,0):T.isData3DTexture?wt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?wt.setTexture2DArray(T,0):wt.setTexture2D(T,0),lt.unbindTexture()},this.resetState=function(){L=0,S=0,E=null,lt.reset(),At.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}};function _d(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),a={},s={},o=i[0].morphTargetsRelative,l=new ke,c=0;for(let h=0;h<i.length;++h){let d=i[h],u=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in d.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;a[f]===void 0&&(a[f]=[]),a[f].push(d.attributes[f]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in d.morphAttributes){if(!r.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;s[f]===void 0&&(s[f]=[]),s[f].push(d.morphAttributes[f])}if(t){let f;if(e)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0,d=[];for(let u=0;u<i.length;++u){let f=i[u].index;for(let g=0;g<f.count;++g)d.push(f.getX(g)+h);h+=i[u].attributes.position.count}l.setIndex(d)}for(let h in a){let d=vd(a[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in s){let d=s[h][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let _=0;_<s[h].length;++_)f.push(s[h][_][u]);let g=vd(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function vd(i){let t,e,n,r=-1,a=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=h.count*e}let s=new t(a),o=new Oe(s,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let d=l/e;for(let u=0,f=h.count;u<f;u++)for(let g=0;g<e;g++){let _=h.getComponent(u,g);o.setComponent(u+d,g,_)}}else s.set(h.array,l);l+=h.count*e}return r!==void 0&&(o.gpuType=r),o}var Ze=Math.PI,N0=2*Ze,F0=Ct,pa=["星钻镜圈","光栅后盖","影像镜组","无线线圈","双层主板","麒麟芯片","电池与尾板","高亮钛中框","均热与石墨","双层屏幕","昇腾 950DT"],bd=["八边形斜面随角度明暗交替。透过镜窗，能看到三枚大小不同的镜头。","顺着中央脊线转动机身，观察两侧登高纹的方向和底部的金属收口。","主摄、超广角与长焦各自成组。沿侧面看长焦，光路折向机身内部。","一圈圈铜线在平面内盘绕。向下看，有两条焊脚接到柔性线路板。","两层异形板绕开镜头。盾罩、贴片与金色触点分布在正反两面。","以麒麟为灵感的端侧芯片。这里把封装分层放大，展示设计想象中的运算核心。","下沿并排放置了扬声器、振动马达和接口。橙色排线一直通向主板。","细看侧边的天线隔断、按键，翻到底部，可以看见扬声器开口与卡托。","铜色均热板沿机身铺开，把热量从局部摊向更大的面积。深灰色的是石墨层。","从边缘看层叠的显示面板。正面的 12:14，是留给这次模型更新的纪念。","以昇腾为灵感，放大观察云端芯片的散热盖、封装基板与核心。布局是艺术想象。"];function tc(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let r=new zr(n);return r.colorSpace=Fe,r.anisotropy=8,r}function gr(i,t=0){let e=new Mi,n=i.map(r=>new F0(...r));for(let r=0;r<n.length;r++){let a=n[r],s=n[(r+n.length-1)%n.length],o=n[(r+1)%n.length],l=a.clone().lerp(s,Math.min(.49,t/a.distanceTo(s))),c=a.clone().lerp(o,Math.min(.49,t/a.distanceTo(o)));r?e.lineTo(l.x,l.y):e.moveTo(l.x,l.y),e.quadraticCurveTo(a.x,a.y,c.x,c.y)}return e.closePath(),e}function En(i,t,e,n=0,r=0){return gr([[-i/2+n,-t/2+r],[i/2+n,-t/2+r],[i/2+n,t/2+r],[-i/2+n,t/2+r]],e)}function fa(i,t=46.4){let e=i*.4142;return gr([[-e,t-i],[e,t-i],[i,t-e],[i,t+e],[e,t+i],[-e,t+i],[-i,t+e],[-i,t-e]],i*.178)}function O0(i,t,e){let n=new bi;return n.absarc(i,t,e,0,N0,!1),n}function yd(i,t,e,n=0){let r=i.attributes.position,a=i.attributes.uv;for(let s=0;s<r.count;s++)a.setXY(s,r.getX(s)/t+.5,(r.getY(s)-n)/e+.5);return i}function Md(i,t=!1){let e=new sn,n=(w,F)=>{let z=new sn;return z.name=F,w.add(z),z},r=pa.map((w,F)=>n(e,["Crown","Lattice","Optics","Induction","Mainboard","Kirin","Battery_IO","Titanium","Vapour","OLED","Ascend"][F])),[a,s,o,l,c,h,d,u,f,g,_]=r,m=[],p={},C=t?2:1,A=(w,F,z,V=.12,B=.98)=>{let nt=n(w,F);return m.push({obj:nt,vec:z,at:V,end:B}),nt},M=(w,F,z=.65,V=.3,B={})=>p[w]=new ta({color:F,metalness:z,roughness:V,name:w,...B}),I=M("Titanium",15131616,.91,.19),L=M("Nickel",9605272,.82,.28),S=M("Porcelain",16183012,.36,.31),E=M("Gold",16170592,.82,.23),x=M("Copper",14648909,.72,.24),v=M("Brass",9523749,.71,.36),b=M("Gasket",658190,.22,.42),P=M("Graphite",3158329,.49,.48),N=M("Polished",5395545,.91,.16),W=M("Obsidian",1053208,.56,.126),J=M("Onyx",1381658,.36,.32),q=M("Soldermask",1455150,.44,.38),H=M("Optical",1980245,.73,.112),Y=M("Coating",4535663,.62,.16),ut=M("Spine",12391716,.51,.25),xt=M("Ruby",15083314,.65,.17),Tt=M("Garnet",7473430,.57,.23),O=M("Flash",16771012,.28,.32,{emissive:7692615}),dt=M("Flex",14577181,.5,.39),Lt=tc(1024,2150,(w,F,z)=>{let V=w.createLinearGradient(0,0,F*.32,z);["#fff","#cfcfcd","#fff","#bebebe","#eee","#acc0bf"].forEach((B,nt)=>V.addColorStop(nt/5,B)),w.fillStyle=V,w.fillRect(0,0,F,z);for(let B=-550;B<z+550;B+=11)w.lineWidth=4,w.strokeStyle="#1604088a",w.beginPath(),w.moveTo(0,B),w.lineTo(F/2,B-452),w.lineTo(F,B),w.stroke(),w.lineWidth=3,w.strokeStyle="#ffff",w.beginPath(),w.moveTo(0,B+2),w.lineTo(F/2,B-450),w.lineTo(F,B+2),w.stroke()}),qt=M("Grating",15345979,.42,.316,{map:Lt}),it=(w,F,z,V,B=0,nt=0,_t=0)=>{let Rt=new qe(z,V);return Rt.name=F,Rt.position.set(B,nt,_t),w.add(Rt),Rt},at=(w,F,z,V,B,nt,_t,Rt,U)=>it(w,F,new ei(z,V,B),nt,_t,Rt,U),bt=(w,F,z,V,B,nt=0,_t=0,Rt=0,U=.05,rt=6)=>{U=Math.min(U,V*.46);let K=new Kr(z,{depth:V-2*U,curveSegments:rt*C,bevelEnabled:U>0,bevelThickness:U,bevelSize:U,bevelSegments:(U>.13?3:1)*C});return K.translate(0,0,U-V/2),it(w,F,K,B,nt,_t,Rt)},vt=(w,F,z,V,B,nt,_t,Rt,U,rt,K=.05,yt=5)=>(K=Math.min(nt*.46,K),bt(w,F,En(z-2*K,V-2*K,B),nt,_t,Rt,U,rt,K,yt)),pt=(w,F,z,V,B,nt,_t,Rt,U=36)=>it(w,F,new Gr(z,z,V,U*C).rotateX(Ze/2),B,nt,_t,Rt),Wt=(w,F,z,V,B,nt,_t,Rt,U=56)=>it(w,F,new Qr(z,V,6*C,U*C),B,nt,_t,Rt),Qt=(w,F,z,V,B,nt,_t,Rt="#fffbf4",U=0,rt=600,K="",yt=0)=>{let kt=tc(800,Math.max(48,Math.round(800*V/z)),(Kt,Ve,be)=>{K&&(Kt.fillStyle=K,Kt.fillRect(0,0,Ve,be)),Kt.fillStyle=Rt,Kt.font=rt+" "+be*.9+'px Arial, "Microsoft YaHei"',Kt.textAlign="center",Kt.textBaseline="middle",Kt.letterSpacing=yt+"px",Kt.fillText(F,Ve/2,be*.54,Ve*.98)}),ee=it(w,"Etch "+F,new Si(z,V),new ti({map:kt,transparent:!0,depthWrite:!1,name:"Etch "+F}),B,nt,_t);return ee.rotation.z=U,ee};function D(w,F,z,V,B=.89){pt(w,"Thread",B*.56,1.3,P,F,z,V-.74,12),pt(w,"Screw",B,.23,L,F,z,V,20),Wt(w,"Head bevel",B*.9,B*.09,I,F,z,V+.104,18);for(let nt=0;nt<2;nt++)at(w,"Cross drive",B*1.27,.18,.025,b,F,z,V+.123).rotation.z=.4+nt*Ze/2}let ct=(w,F,z,V,B,nt,_t=.061)=>{for(let Rt=1;Rt<z.length;Rt++){let[U,rt]=z[Rt-1],[K,yt]=z[Rt];at(w,F,Math.hypot(K-U,yt-rt)+B*.23,B,_t,nt,(U+K)/2,(rt+yt)/2,V).rotation.z=Math.atan2(yt-rt,K-U)}},ot=fa(28.65),st=En(77.3,163,12.2);st.holes.push(ot),bt(s,"Glazed base",st,.66,S,0,0,3.43,.186,12);let lt=gr([[-38.3,70],[-38.3,-30],[-12.6,-56.1],[12.6,-56.1],[38.3,-30],[38.3,70],[37.8,74],[36,77.4],[32,80.2],[26,81.2],[-26,81.2],[-32,80.2],[-36,77.4],[-37.8,74]],3.9);lt.holes.push(fa(28.59)),yd(bt(s,"Climbing lattice",lt,.34,qt,0,0,3.906,.108,9).geometry,77,163);let St=gr([[-12.5,-56.08],[12.5,-56.08],[12.5,14.5],[14.4,20.25],[-14.4,20.25],[-12.5,14.5]],1.88);bt(s,"Raised spine",St,.28,ut,0,0,4.155,.125);for(let w of[-12.64,12.64])vt(s,"Light line",.27,69,.13,.12,xt,w,-19.6,4.117,.04);Qt(s,"HARMONIA STUDIO",46,3.15,0,-19.3,4.32,"#f7e7de",Ze*.5,500,"",6),Qt(s,"HARMONIA",16.3,3.55,0,-68.6,3.79,"#554f4e",Ze*.5,700,"",3);let ft=(w,F,z,V,B,nt,_t=.07)=>{let Rt=fa(F);return Rt.holes.push(fa(z)),bt(a,w,Rt,V,nt,0,0,B,_t,9)};ft("Seat",28.18,26.8,1.11,3.69,Tt,.11),ft("Star bevel",29.7,27.1,.91,4.57,ut,.27),ft("Milled step",29,26.38,2.43,5.98,xt,.28),ft("Ruby rim",28.47,26.17,1.38,7.19,ut,.39),ft("Diamond cut",27.73,26.57,.31,7.921,xt,.124),ft("Fine cut",27.05,26.54,.15,8.039,I,.058),ft("Seal",26.47,25.75,.36,7.925,b,.08);let wt=[[0,64.54,4.25],[-19.18,46.4,6.34],[19.18,46.4,6.45]],Vt=fa(26.05);for(let[w,F,z]of wt)Vt.holes.push(O0(w,F,z));bt(a,"Camera mask",Vt,.4,W,0,0,7.81,.075,10),Qt(a,"OPTICS",10.9,2.35,0,46.4,8.032,"#e7e3de",Ze/2,600,"",3);for(let w of[-9.52,9.52])pt(a,"IR",1.27,.085,b,w,64.54,8.01),pt(a,"IR lens",.8,.09,H,w,64.54,8.02);for(let w=0;w<2;w++)pt(a,"Microphone",.55,.1,b,-13.8+2.5*w,57.64-w*1.63,8.01,19);vt(a,"Flash rim",2.9,6.39,1.36,.1,L,0,27,8.018,.04),vt(a,"Diffuser",2.37,5.85,1.17,.105,O,0,27,8.069,.05);for(let w of[25.68,28.25])pt(a,"Emitter",.916,.12,S,0,w,8.12,25);for(let w=0;w<3;w++){let[F,z,V]=wt[w],B=A(o,"Camera "+w,[w===1?-5:w===2?5:0,w===0?6:0,0]),nt=w===2?17:V*2+3;vt(B,"Optical base",nt,nt,1.2,3.46,N,F,z,.27,.22),vt(B,"Suspension",nt-.51,nt-.51,1.5,1.06,b,F,z,2.43,.14);for(let K of[-1,1])for(let yt of[-1,1])pt(B,"OIS contact",.41,.31,E,F+K*(nt/2-1.45),z+yt*(nt/2-1.45),3.03,12);pt(B,"Barrel",V+.06,4.29,b,F,z,5.06);for(let K=0;K<5;K++)Wt(B,"Rib",V+.042,.117,K===1?L:N,F,z,3.4+K*.73);pt(B,"Retainer",V-.212,.45,P,F,z,7.085),Wt(B,"Sapphire ring",V*.9,.194,L,F,z,7.37);let _t=A(B,"Lens group "+w,[0,0,8+w*1.4],.39,1),Rt=A(B,"Floating lens "+w,[0,0,4+w*.7],.39,1);for(let K=0;K<3;K++)Wt(Rt,"Optical collar",V*(.76-.035*K),.136,K===1?E:N,F,z,7.2+K*.112);pt(Rt,"Elements",V*.708,.18,Y,F,z,7.28),pt(Rt,"Elements II",V*.611,.162,H,F,z,7.411),pt(B,"Stop",V*.58,.135,b,F,z,7.39),pt(B,"Stop II",V*.4,.139,Y,F,z,7.4),pt(_t,"Lens stack",V*.83,.468,b,F,z,7.416);for(let K=1;K<5;K++)Wt(_t,"AR layer",V*(.85-.113*K),.127,K%2?Y:H,F,z,7.66+K*.038);let U=it(_t,"Aspheric glass",new rr(V*.61,36*C,14*C),H,F,z,7.81);U.scale.z=.109,pt(_t,"Iris",V*.419,.051,b,F,z,8.145),Wt(_t,"Coating",V*.39,.081,Y,F,z,8.205),pt(_t,"Inner glass",V*.196,.065,W,F,z,8.188);let rt=it(_t,"Reflection",new rr(V*.139,14,8),M("Flare"+w,10016511,.47,.15,{emissive:3569616}),F-V*.235,z+V*.252,8.24);if(rt.scale.set(1,.46,.046),rt.rotation.z=.83,pt(_t,"Glint",V*.056,.08,O,F+V*.193,z-V*.18,8.24,16),w===2){vt(B,"Periscope",14.5,17,1.28,4.02,L,F,29.52,.69,.27),vt(B,"Folded light tunnel",11.99,14.8,1.25,.39,b,F,29.7,2.77);for(let K=0;K<5;K++)pt(B,"Relay optic",2.56,1.39,K%2?N:H,F,24.2+K*2.52,1.19).rotation.x=Math.PI/2;for(let K of[-1,1])ct(B,"Slide",[[F+K*4.94,23],[F+K*4.94,37]],3.07,.54,I,.48)}}let Ht=[[-35,70],[-30,78],[24,78],[34,73],[35,49],[32,42],[32,14],[16,14],[13,10],[-14,10],[-18,14],[-35,14]],R=A(c,"Lower PCB",[3,-2,-6]);for(let w=0;w<2;w++){let F=gr(Ht,2);for(let[z,V,B,nt]of[[0,64.54,13.5,13.5],[-19.18,46.4,17.1,17.1],[19.18,38.16,18.2,34.4]])F.holes.push(En(B,nt,1,z,V));bt(w?R:c,"PCB "+(w?"B":"A"),F,.58,w?P:q,0,0,-.12-w*1.05,.045,4)}function y(w,F,z,V,B,nt,_t=0){vt(w,"IC carrier",V,B,.42,.56,_t?N:b,F,z,nt,.086,3),vt(w,"IC package",V-.48,B-.48,.32,.24,_t?L:J,F,z,nt+.39,.052,3);let Rt=Math.floor(V/.88);for(let U of[-1,1])for(let rt=0;rt<Rt;rt++)at(w,"Solder",.36,.75,.15,U<0?I:E,F+(rt-(Rt-1)/2)*.82,z+U*B/2,nt-.128);pt(w,"Pin 1",.27,.054,_t?b:L,F-V/2+.86,z+B/2-.87,nt+.523,10)}function $(w,F,z,V,B,nt=0){for(let _t=0;_t<V;_t++){let Rt=F+_t*(nt?0:1.13),U=z+_t*(nt?1.13:0);at(w,"Ceramic SMD",nt?1.43:.68,nt?.68:1.43,.41,[S,v,b,N][_t%4],Rt,U,B);for(let rt of[-.71,.71])at(w,"Solder cap",nt?.4:.68,nt?.68:.36,.429,_t%3?L:E,Rt+(nt?rt:0),U+(nt?0:rt),B)}}for(let w=0;w<8;w++)ct(c,"Bus",[[6+w*.4,25],[6+w*.4,45+w*.35],[-6+w*.4,57+w*.35],[-6+w*.4,55]],.21,.18,w%3?v:E);for(let w=0;w<9;w++)ct(c,"Bus",[[-32,17+w*.465],[-26+w*.3,17+w*.465],[-20+w*.3,23+w*.465],[-12,23+w*.465]],.21,.155,E);for(let w of[[-21,64,16,9,1],[20,65,18,11,1],[0,43,10,13,0],[-20,31,15,8,0],[21,17.85,12,5,0],[.4,75,12,4,0]])y(c,...w.slice(0,4),.61,w[4]);for(let w of[[-29,71,15],[-27,57.4,14],[-31.8,28,34,1],[-7,34,13],[8,58,19],[30.47,21.4,38,1],[-30,25,11],[-8,28.2,15],[-8,12,15],[11.05,73,14],[-7.65,37,15,1]])$(c,...w.slice(0,3),.5,w[3]);for(let w=0;w<6;w++)D(c,...[[-29,74],[-32,16],[29.67,72],[30.2,16],[-9,65],[9,65]][w],.5,1.23);let tt=A(c,"Shield cans",[0,0,6]);for(let[w,F,z,V]of[[-21,64,17.4,10.7],[20,65,19,12.4],[-20,31,16.3,9.4]]){vt(tt,"EMI",z,V,1,.35,I,w,F,1.42,.14),vt(tt,"Satin panel",z-1,V-1,.75,.111,L,w,F,1.642,.045);for(let B=0;B<4;B++)pt(tt,"Via",.34,.03,P,w-z/2+1.63+B*1.3,F+V/2-1.83,1.712,12)}for(let w of[[-22,65,16,8],[17,66,12,10],[-2,41,9,11],[-21,29,17,9],[0,20,15,8]]){at(R,"Reverse BGA",w[2],w[3],.38,b,w[0],w[1],-1.67);for(let F=-4;F<=4;F++)at(R,"Data line",.18,3,.12,E,w[0]+F*.79,w[1]+w[3]/2,-1.68)}function ht(w,F,z,V,B,nt){let _t=A(w,nt?"Ascend heat spreader":"Kirin lid",nt?[-22,7,32]:[-4.6,1.7,7.4],.44,1),Rt=n(w,"Substrate"),U=nt?70:14;for(let K of[_t,Rt])K.scale.setScalar(B),K.position.set(F,z,V);vt(Rt,"Laminate",U,U,.85,.58,q,0,0,0,.1),vt(Rt,"BGA",U-.65,U-.65,.6,.16,b,0,0,-.35,.04);let rt=nt?24:14;for(let K=0;K<rt;K++)for(let yt=0;yt<rt;yt++){if(yt>rt*.27&&yt<rt*.73&&K>rt*.27&&K<rt*.73)continue;let kt=(U-1)/(rt+1);pt(Rt,"BGA ball",kt*.297,.11,E,(yt-(rt-1)/2)*kt,(K-(rt-1)/2)*kt,-.47,8)}for(let K=0;K<4;K++){let yt=n(Rt,"Carrier "+K);yt.rotation.z=Ze*.5*K;for(let kt=0;kt<17;kt++){let ee=(kt-8)*U/19;at(yt,"Fan out",U*.013,U*.09,.06,kt%3?E:x,ee,U*.437,.335),nt&&at(yt,"Controller",2.68,2.75,.73,kt%2?N:S,ee,U*.417,.625)}}vt(Rt,"Interposer",U*.79,U*.79,.38,.27,J,0,0,.461,.067);for(let K of[-1,1]){at(Rt,"Compute die",U*.305,U*.54,.216,K<0?H:Y,U*.16*K,0,.674);for(let yt=0;yt<6;yt++)for(let kt=0;kt<10;kt++)at(Rt,"Cell",U*.041,U*.044,.048,(kt*5+yt)%7===0?E:(kt+yt)%3?N:H,U*(K*.16+(yt-2.5)*.048),U*(kt-4.5)*.052,.813)}if(vt(_t,"Bevel",U*.77,U*.77,.76,.55,nt?I:N,0,0,1.18,.19),vt(_t,"Polished package",U*.723,U*.723,.52,.32,nt?L:b,0,0,1.54,.15),Qt(_t,nt?"CLOUD":"CORE",U*.5,U*.124,0,.041*U,1.718,"#fff1d9",0,600,"",3),Qt(_t,nt?"1214":"12 PRO",U*.358,U*.061,0,-U*.082,1.719,"#ebc489",0,500,"",6),nt){for(let K of[-1,1])for(let yt of[-1,1])pt(Rt,"Mount",1.78,.63,E,K*32,yt*32,.18),pt(Rt,"Mount core",1.2,.67,b,K*32,yt*32,.19);for(let K of[-1,1])for(let yt=0;yt<6;yt++){let kt=(yt-2.5)*8.05,ee=K*22.65;vt(Rt,"Memory stack",6.54,5.63,.44,.51,N,kt,ee,.8,.132),at(Rt,"Memory window",5.71,4.72,.092,yt%2?H:Y,kt,ee,1.1);for(let Kt=0;Kt<3;Kt++)at(Rt,"Memory bus",.18,3.8,.048,x,kt+(Kt-1)*1.7,ee,1.158)}for(let K of[-1,1])for(let yt=0;yt<12;yt++)at(_t,"Mark",2.26,.3,.035,E,(yt-5.5)*2.97,K*20.4,1.729)}}ht(h,0,20.5,.8,1,!1),ht(_,0,0,0,1,!0),pt(l,"Ferrite",26.55,.2,b,0,-23,2.39,80),pt(l,"Insulator",25.92,.1,P,0,-23,2.54,80);for(let w=0;w<17;w++)Wt(l,"Copper winding",13.66+w*.675,.3,w%4===2?v:x,0,-23,2.82,80);pt(l,"Coil cover",12.65,.14,J,0,-23,2.65),Qt(l,"HARMONIA",11,1.68,0,-23,2.738,"#a7a6aa"),ct(l,"Winding cable",[[1,3],[1,6],[8,13],[8,16]],2.57,3.26,dt,.119);for(let w=-1;w<2;w++)ct(l,"Winding contact",[[1+w*.62,2],[1+w*.62,6],[8+w*.62,13],[8+w*.62,16]],2.66,.263,E);vt(d,"Cell seam",63,68.75,3.03,3.83,L,-1,-25.78,-.074,.45),vt(d,"Pouch",62.51,68.2,3.04,3.87,P,-1,-25.78,-.06,.77),vt(d,"Insulation",59.86,65.2,2.24,.098,J,-1,-25.78,1.904,.029),Qt(d,"HARMONIA",22,3.77,-8,-9,1.996,"#dddde1"),Qt(d,"Li-ion Polymer Battery",27,2.59,-6,-14,1.996,"#999ba2"),Qt(d,"6800",20,6.59,-10,-34,1.998,"#cacae0"),Qt(d,"mAh",8,2.86,5,-35,1.998,"#95959c");for(let w=0;w<9;w++)at(d,"Emboss",w%2?22:25,.17,.049,L,-8,-43-w*.95,1.965);let j=A(d,"Daughterboard",[0,-6,3]);vt(j,"I-O board",63,14.55,3,.64,q,-.5,-69,-1.19),y(j,11,-71,5,5,-.56),$(j,-9,-65.1,11,-.62);for(let w of[-12.5,13.75,30])D(j,w,-65,.13);vt(j,"Speaker cavity",16.8,13.44,2.26,3.55,b,22.85,-69.44,.382,.44),vt(j,"Audio membrane",13.32,8.5,2.38,.396,N,22.85,-69.7,2.159,.165);for(let w=0;w<7;w++)vt(j,"Baffle slot",.88,5.1,.38,.14,b,18.27+w*1.5,-69.7,2.442);pt(j,"LRA",6.42,3.15,I,-23.67,-69.63,.27),pt(j,"Mass",5.71,.4,P,-23.67,-69.63,1.93),Wt(j,"Mass ring",4.39,.24,E,-23.67,-69.63,2.22);for(let w=0;w<6;w++)pt(j,"Winding",.68,.14,x,-23.67+3*Math.cos(w*Ze/3),-69.63+3*Math.sin(w*Ze/3),2.18,14);vt(j,"USB enclosure",11.67,7.25,1.25,3,I,0,-74.05,.83,.344);for(let w of[-1,1]){let F=[[w*12,11],[w*12,7],[w*27,-8],[w*27,-54],[w*16,-65],[w*9,-65]];ct(d,"FPC",F,2.055,4.15,w<0?dt:b,.117);for(let z=-2;z<=2;z++)ct(d,"Flex trace",F.map(([V,B])=>[V+.575*z,B]),2.142,.154,w<0?E:v);at(d,"Connector",6.2,2.83,.42,b,w*12,11,2.144);for(let z=0;z<8;z++)at(d,"Pin",.4,1.99,.27,E,w*12-2.28+z*.64,11,2.33)}let Nt=En(77.78,163.58,12.9);Nt.holes.push(En(74.3,159.4,10.9)),bt(u,"Outer frame",Nt,6.97,I,0,0,0,.45,11);let gt=En(74.4,159.65,10.75);gt.holes.push(En(69.5,153.3,8.3)),bt(u,"Inner rail",gt,2.17,L,0,0,-1.28,.14,9);let Ft=En(72.6,154.9,8.8);for(let[w,F,z,V]of[[0,-25,56,61],[0,41,60,52],[2,-68,23,9]])Ft.holes.push(En(z,V,3,w,F));bt(u,"Skeleton",Ft,.35,P,0,0,-2.234,.1);for(let w of[-35.86,35.86])for(let F of[-69,-42,-14,8,34,61])pt(u,"Boss",1.24,3.48,L,w,F,.36,18),pt(u,"Bore",.76,.067,b,w,F,2.13,16),Wt(u,"Rivet",1.09,.11,E,w,F,2.145,20);for(let w of[-1,1]){for(let F of[-56.2,12,59.7])at(u,"Antenna break",1.984,.95,6.3,N,w*38.39,F,0);for(let F of[-82.25,82.25])at(u,"Insulating gap",.95,1.14,6.13,P,w*16.5,F*.993,0)}for(let[w,F]of[[22,12.27],[47,18.6]])vt(u,"Key recess",3.07,F+.85,1.39,.31,b,-39.345,w,0,.134).rotation.y=-Ze/2,vt(u,"Key cap",2.56,F,1.23,.744,w===22?ut:I,-39.64,w,0,.276).rotation.y=-Ze/2;function It(w,F,z,V,B=0){vt(u,"Port",F,z,z*.452,.129,V,w,-82.252-B,.1,.042).rotation.x=Ze/2}It(0,10.52,3.41,L),It(0,9.47,2.93,b,.057),It(0,7.1,.66,I,.13),It(-17,14,2.55,N),It(-17,13.5,2.18,I,.081),It(-12.34,.82,.82,b,.155),It(-6.7,1.13,1.13,b);for(let w=0;w<7;w++)It(9.33+w*2.11,1.42,1.42,b);for(let w=0;w<5;w++)pt(u,"Top vent",.633,.12,J,-22+w*1.98,82.25,.33,16).rotation.x=Ze/2;bt(f,"Vapour chamber",gr([[-31,67],[-17,75],[26,75],[33,67],[33,27],[26,20],[26,-50],[13,-66],[-22,-66],[-28,-57],[-28,8],[-32,13]],4.7),.33,x,0,0,-2.63,.12);for(let w of[-1,1])for(let F=0;F<8;F++){let z=5+F*2.46;ct(f,"Capillary",[[z*w,63-F*.35],[z*w,31],[w*(z-3),21],[w*(z-3),-44],[w*(z-4),-55+F*.4]],-2.431,.57,F%3?v:E,.06)}vt(f,"Thermal bridge",23,20,3,.16,L,0,22,-2.39);let Et=A(f,"Graphene",[0,.25,-6]);vt(Et,"Graphite foil",65,146,8.5,.127,P,0,0,-2.87);for(let w=-3;w<=3;w++)at(Et,"Film seam",.25,117,.06,N,w*7.5,-2,-2.973);let zt=A(g,"Tandem OLED",[0,0,-5]);vt(g,"OLED backplate",76,161.95,12,.344,P,0,0,-3.162,.121,10),vt(g,"EMI sheet",70,153,9,.085,N,0,0,-2.976,.038,10),ct(g,"Display flex",[[14,-73],[14,-53],[2,-41],[2,-18]],-2.86,10,dt,.084);for(let w=0;w<7;w++)ct(g,"Data",[[11+w,-73],[11+w,-53],[-1+w,-41],[-1+w,-18]],-2.794,.24,E,.035);vt(zt,"Glass bevel",77.47,162.88,12,.738,b,0,0,-3.824,.301,13);let Ut=tc(800,1710,(w,F,z)=>{w.fillStyle="#10070f",w.fillRect(0,0,F,z),i?.naturalWidth&&w.drawImage(i,0,0,F,z),w.textAlign="center",w.fillStyle="white",w.font='154px "Segoe UI Light",Arial',w.fillText("12:14",400,328),w.font='34px "Microsoft YaHei"',w.fillText("12月14日   星期一",400,409),w.fillStyle="#ffffffc4",w.font="25px Arial",w.fillText("H A R M O N Y O S",400,1575),w.fillStyle="white",w.beginPath(),w.roundRect(295,1654,210,8,4),w.fill()}),At=it(zt,"Lockscreen",yd(new jr(En(74.72,159.62,11.1),16),74.72,159.62),new ti({map:Ut,name:"OLED"}),0,0,-4.203);At.rotation.y=Ze;for(let w of[-5.1,0,5.1])pt(zt,"Front camera",1.99,.058,b,w,73,-4.217,28),pt(zt,"Glass cover",1.41,.07,W,w,73,-4.234,24),pt(zt,"Spot",.59,.079,H,w,73,-4.244,18);for(let[w,F,z,V]of[[-16,72,7,4],[1,50,8,5],[-28,18,9,4],[13,52,6,4],[-14,38,5,3]])for(let B=0;B<z;B++)for(let nt=0;nt<V;nt++)B+nt!==2&&pt(c,"Microvia",.16,.04,E,w+B*.62,F+nt*.6,.23,7);for(let w of[-1,1])for(let F=0;F<7;F++){ct(f,"Sinter path",[[27*w,64-F*1.23],[22*w,69-F*1.23],[0,69-F*1.23]],-2.424,.43,F%2?v:E);for(let z=0;z<11;z++)pt(f,"Wick",.38,.061,v,w*(6+z*1.31),-48-F*1.55,-2.425,8)}let Yt={parts:0,draws:0,faces:0};if(e.traverse(w=>{w.isMesh&&Yt.parts++}),!t){let w=[];e.traverse(F=>{F.isGroup&&w.push(F)});for(let F of w){let z=new Map;for(let V of F.children.filter(B=>B.isMesh)){let B=V.geometry;if(!V.material.transparent){if(B.index){let nt=B;B=B.toNonIndexed(),nt.dispose()}V.updateMatrix(),B.applyMatrix4(V.matrix),z.has(V.material)||z.set(V.material,[]),z.get(V.material).push(B),F.remove(V)}}for(let[V,B]of z){let nt=_d(B);for(let _t of B)_t.dispose();it(F,V.name,nt,V)}}}e.traverse(w=>{w.isMesh&&(Yt.draws++,Yt.faces+=(w.geometry.index?.count||w.geometry.attributes.position.count)/3)});function k(w){for(let[z,V]of[[ut,[12390950,16183269,2566190]],[xt,[15480130,16512751,6316649]],[Tt,[7604506,12104099,1119514]],[qt,[14361654,16118764,3750206]],[S,[16183012,14144463,10987692]]])z.color.setHex(V[w]);let F=s.children.find(z=>z.name.includes("HARMONIA STUDIO"));F&&F.material.color.setHex(w===1?6446167:16777215)}return{root:e,nodes:r,sub:m,mats:p,inventory:Yt,finish:k,front:At}}var B0=(i,t,e)=>Math.max(t,Math.min(e,i)),ec=i=>(i=B0(i,0,1),i*i*(3-2*i)),k0=[[0,.32,-77,18,181,.09],[.12,.54,-60,0,138,.052],[.23,.62,-42,8,91,.036],[.28,.69,-42,-6,91,.036],[.37,.77,-16,2,42,.013],[.48,.88,-15,2,63,-.09],[.39,.8,-16,-5,42,.013],[.51,.9,6,0,-12,0],[.59,.97,26,0,-73,-.066],[.66,1,52,0,-139,-.104]];function z0(i,t,e=-1,n=0){let{nodes:r,sub:a}=i;for(let s=0;s<r.length;s++){let o=r[s];if(o.visible=e<0?s!==10&&(t>1e-5||[0,1,2,7,9].includes(s)):e===s,o.position.set(0,0,0),o.rotation.set(0,0,0),e>=0||s===10)continue;let[l,c,h,d,u,f]=k0[s],g=ec((t-l)/(c-l));o.position.set(h*g,d*g+(s===0||s===2?6:0)*Math.sin(g*Math.PI),u*g),o.rotation.y=f*g,s===9&&(o.rotation.y+=Math.PI*ec((t-.88)/.12))}for(let s of a){s.base||(s.base=s.obj.position.clone());let o=e<0?t:n,l=ec((o-s.at)/(s.end-s.at))*(e<0&&s.obj.name==="Kirin lid"?.265:1);s.obj.position.copy(s.base).addScaledVector(new G(...s.vec),l)}}function V0(i){let n=new Float32Array(524288);for(let o=0;o<256;o++)for(let l=0;l<512;l++){let c=l/512,h=o/256,d=(_,m,p,C,A=8)=>Math.exp(-(Math.abs((c-_)/p)**A+Math.abs((h-m)/C)**A)),u=d(.134,.6,.031,.27)+d(.52,.5,.026,.32)+d(.911,.53,.018,.38),f=.051+.135*h+u*3.84+d(.695,.773,.151,.113)*2.63+d(.317,.41,.044,.36)*1.74+d(.81,.42,.031,.26)*.81+d(.49,.306,.093,.018)*2.15+d(.77,.129,.18,.052)*.69+d(.1,.784,.112,.066)*3.8+d(.346,.756,.17,.071)*1.09+d(.938,.837,.093,.087)*2.36,g=(512*o+l)*4;n[g]=f*1.035,n[g+1]=f,n[g+2]=f*(h>.48?.976:1.095),n[g+3]=1}let r=new kr(n,512,256,Ye,on);r.mapping=ar,r.needsUpdate=!0;let a=new pr(i),s=a.fromEquirectangular(r);return r.dispose(),a.dispose(),s}function wd(i,t,e=!1){let n=performance.now(),r=i.getContext("webgl2",{alpha:!0,antialias:!0,preserveDrawingBuffer:!1,powerPreference:"low-power"});if(!r)throw Error("WebGL 2 unavailable");let a=new fo({canvas:i,context:r,alpha:!0,antialias:!0});a.setClearColor(0,0);let s=new Br,o=new Ei(-70,70,90,-90,.01,2400);o.position.z=970;let l=V0(a);s.environment=l.texture,s.environmentIntensity=1;let c=(E,x,v,b,P)=>{let N=new ra(P,b);N.position.set(E,x,v),s.add(N)};c(-3,4,5,1.65,16775407),c(4,1,-4,2.1,13952511),c(1,-4,1,.59,16772846),s.add(new ia(16120063,14670817,.89));let h=new sn;s.add(h);let d=Md(t,e);h.add(d.root);for(let E of Object.values(d.mats)){let[x,v,b]={Spine:[.28,.52,.77],Grating:[.19,.47,.79],Ruby:[.45,.34,.65],Obsidian:[.112,.11,.52],Titanium:[.39,.53,.88],Nickel:[.32,.51,.68],Porcelain:[.2,.22,.82],Copper:[.3,.6,.59],Optical:[.18,.37,.64],Polished:[.3,.65,.73]}[E.name]||[.085,.3,.87];E.onBeforeCompile=P=>{P.uniforms.haLobe={value:new G(x,v,b)},P.fragmentShader=`uniform vec3 haLobe;
`+P.fragmentShader.replace("#include <opaque_fragment>",`
     vec2 pp = -vViewPosition.xy;
     vec2 dir = reflect(vec3(0.,0.,-1.),normal).xy;
     float ax = (pp.x*.87 + pp.y*.55)*.014 + dir.x*.44 + dir.y*.5;
     float az = (pp.y-pp.x*.35)*.009+dir.y*.19-dir.x*.13;
     float l = .42+.48*cos(3.92*ax-.32)+.12*sin(13.0*ax+az);
     float band = abs(sin(ax*2.44+az*.24+.54));
     float edge = abs(sin(az*3.92-ax*.9+.71));
     float key = exp(-9.*band*band)+.32*exp(-94.*edge*edge);
     outgoingLight = outgoingLight*haLobe.z*(1.+haLobe.y*(l-.57)*1.63);
     outgoingLight += haLobe.x*key*(.46*diffuseColor.rgb + vec3(.48,.456,.44));
     #include <opaque_fragment>`)}}let u=new aa,f=0,g=0,_=1,m={p:0,s:-1,d:0,x:.215,y:-.64,z:-.344,zoom:1,dx:0,dy:0},p=new mn,C=new mn,A=new fe,M=new G;function I(E,x,v=1){if(!E||!x)return;(f!==E||g!==x||_!==v)&&(f=E,g=x,_=v,a.setPixelRatio(v),a.setSize(E,x,!1));let b=m;z0(d,b.p,b.s,b.d),h.position.set(0,0,0),h.rotation.set(b.x,b.y,b.z,"ZXY"),h.updateMatrixWorld(!0),p.makeEmpty(),h.traverseVisible(q=>{q.isMesh&&(q.geometry.boundingBox||q.geometry.computeBoundingBox(),C.copy(q.geometry.boundingBox).applyMatrix4(q.matrixWorld),p.union(C))});let P=p.getSize(M),N=Math.max(P.y,P.x*x/E);b.s<0&&(N=Math.max(176,N));let W=N/(b.zoom*(b.s<0?.915:.82)),J=p.getCenter(new G);b.s<0&&b.p===0&&J.multiplyScalar(.32),h.position.copy(J.negate()),h.position.x+=b.dx*W*E/x,h.position.y+=b.dy*W,o.left=-W*E/x/2,o.right=-o.left,o.top=W/2,o.bottom=-o.top,o.updateProjectionMatrix(),a.render(s,o)}function L(E,x){u.setFromCamera({x:E,y:x},o);let v=N=>{for(;N;){if(!N.visible)return!1;N=N.parent}return!0},b=u.intersectObjects(d.nodes.filter(N=>N.visible),!0).find(N=>v(N.object));if(!b)return-1;let P=b.object;for(;P&&P.parent!==d.root;)P=P.parent;return d.nodes.indexOf(P)}function S(){let E=new Set;s.traverse(x=>{x.isMesh&&(E.add(x.geometry),E.add(x.material),x.material.map&&E.add(x.material.map))});for(let x of E)x.dispose();l.dispose(),a.dispose(),a.forceContextLoss()}return{state:m,paint:I,hit:L,dispose:S,asset:d,stats:()=>({...d.inventory,...a.info.render,...a.info.memory,load:Math.round(performance.now()-n)})}}var mo=(i,t,e)=>Math.max(t,Math.min(e,i)),H0=i=>i*i*(3-2*i),$e={x:.215,y:-.64,z:-.344,p:0,d:0,s:-1,zoom:1,dx:0,dy:0},go={x:-.125,y:-.94,z:.131};function Sd(i,t,e,n){let r=i.querySelector("canvas"),a=i.querySelector("img"),s,o=!1,l=0,c=null,h=!1,d,u=!1,f=0,g=!1,_={...$e},m=matchMedia("(prefers-reduced-motion: reduce)").matches,p,C=new Map,A=!1,M=!0,I=0;function L(){let O=_.s<0?_.p>.4?1:g?6:0:[11,7,2,10,3,4,8,9,12,6,5][_.s];a.dataset.i!==String(O)&&(a.src=sc[O],a.dataset.i=O)}let S=new Image;S.src=_a;function E(){o||(u=!0,h=!1,s?.dispose(),s=null,i.dataset.fallback="",delete i.dataset.live,L(),n())}let x=O=>{O.preventDefault(),u||E()};r.addEventListener("webglcontextlost",x),S.decode().catch(()=>{}).then(()=>{if(!o)try{s=wd(r,S),s.asset.finish(f),v()}catch(O){console.warn("Harmonia renderer:",O.message),E()}});function v(){M=!0,!l&&!o&&!document.hidden&&(l=requestAnimationFrame(b))}function b(O){if(l=0,!(o||document.hidden)){if(c){let dt=c,Lt=Math.max(0,Math.min(1,(O-dt.start)/dt.ms));for(let qt in dt.to)_[qt]=dt.from[qt]+(dt.to[qt]-dt.from[qt])*H0(Lt);Lt===1&&(c=null,Object.assign(_,dt.to)),M=!0,Lt===1&&dt.done?.()}if(h&&!u&&(_.y+=Math.min(60,O-(d||O))*52e-5,d=O,M=!0),M){if(s&&i.clientWidth&&i.clientHeight){let dt=!!(p||c||h),Lt=Math.min(dt?1.17:2.2,Math.max(1.3,window.devicePixelRatio*1.6),Math.sqrt((dt?125e4:29e5)/i.clientWidth/i.clientHeight));Object.assign(s.state,_),s.paint(i.clientWidth,i.clientHeight,Lt),i.dataset.live="",I=Lt}else L();e(_,h,!!c),M=!1}(c||h)&&v()}}let P=new ResizeObserver(v);P.observe(i);let N=()=>{document.hidden||(d=0,v())};document.addEventListener("visibilitychange",N);function W(){c=null,h=!1,d=0,v()}function J(O,dt=600,Lt){if(W(),!dt||m||u){Object.assign(_,O),Lt?.(),v();return}c={to:O,from:{..._},start:performance.now(),ms:dt,done:Lt},v()}function q(O,dt=!1){if(W(),g=O===9,Object.assign(_,$e,{s:O}),O<0){Object.assign(_,go,{p:1}),v();return}let Lt={x:-.292,y:-.515,z:-.138,zoom:1};O===2&&Object.assign(Lt,{x:-.22,y:-.91,z:-.18}),(O===5||O===10)&&Object.assign(Lt,{x:-.386,y:-.62,z:.156}),O===9&&Object.assign(Lt,{x:.05,y:Math.PI-.19,z:.095}),O===7&&Object.assign(Lt,{x:.33,y:-.56,z:-.23}),Object.assign(_,Lt,{zoom:dt?1:.82,d:0}),dt?v():J({zoom:1,d:[2,4,5,10].includes(O)?.86:0},520)}function H(O,dt=0,Lt){_.s>=0&&Object.assign(_,$e),g=!1,J({p:O,zoom:1,dx:0,dy:0,x:$e.x+(go.x-$e.x)*O,y:$e.y+(go.y-$e.y)*O,z:$e.z+(go.z-$e.z)*O},dt,Lt)}function Y(O){let dt=mo(_.zoom*O,.55,3.45);J({zoom:dt,dx:dt<=1?0:_.dx,dy:dt<=1?0:_.dy},116)}function ut(){_.s>=0?q(_.s):H(_.p,400)}function xt(){g=!g;let O=g?Math.PI-.105:_.s<0?$e.y:-.48,dt=O+Math.round((_.y-O)/(2*Math.PI))*2*Math.PI;J({x:g?.045:.215,y:dt,z:g?.092:$e.z,zoom:1,dx:0,dy:0},780)}function Tt(){let[O,dt]=[...C.values()];return Math.hypot(O.x-dt.x,O.y-dt.y)||1}return i.onpointerdown=O=>{u||O.button!==0||(W(),i.setPointerCapture(O.pointerId),C.set(O.pointerId,{x:O.clientX,y:O.clientY}),A=C.size>1,p={x:O.clientX,y:O.clientY,m:{..._},pan:O.shiftKey||O.altKey,span:A?Tt():0})},i.onpointermove=O=>{if(!p||!C.has(O.pointerId))return;C.set(O.pointerId,{x:O.clientX,y:O.clientY});let dt=O.clientX-p.x,Lt=O.clientY-p.y;if(C.size>=2){_.zoom=mo(p.m.zoom*Tt()/p.span,.55,3.45),v();return}Math.abs(dt)+Math.abs(Lt)>4&&(A=!0),A&&(p.pan?(_.dx=mo(p.m.dx+dt/i.clientWidth,-1,1),_.dy=mo(p.m.dy-Lt/i.clientHeight,-1,1)):(_.y=p.m.y+dt*.009,_.x=p.m.x+Lt*.008),v())},i.onpointerup=i.onpointercancel=O=>{if(C.delete(O.pointerId),!p)return;let dt=!A&&s&&O.type==="pointerup";if(p=null,v(),dt&&_.s===-1&&_.p>.3){let Lt=i.getBoundingClientRect(),qt=s.hit((O.clientX-Lt.left)*2/Lt.width-1,1-(O.clientY-Lt.top)*2/Lt.height);qt>=0&&t(qt)}},i.ondblclick=ut,i.onwheel=O=>{u||O.ctrlKey||(O.preventDefault(),Y(O.deltaY<0?1.15:1/1.15))},i.onkeydown=O=>{if(u)return;let dt=O.key;["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","+","=","-","Home","Enter"].includes(dt)&&(O.preventDefault(),O.stopPropagation(),W(),dt==="Home"?ut():dt==="Enter"?xt():dt.startsWith("Arrow")?(_.y+=dt==="ArrowLeft"?-.18:dt==="ArrowRight"?.18:0,_.x+=dt==="ArrowDown"?.18:dt==="ArrowUp"?-.18:0,v()):Y(dt==="-"?.86:1.15))},L(),v(),{state:_,spread:H,reset:ut,zoom:Y,focus:q,turn:xt,stop:W,moving:()=>!!c,spinning(){c=null,h=!h&&!u,d=0,v()},color(O){f=O,s?.asset.finish(O),v()},travel(O,dt){J(O,dt)},animateDetail(O){J({d:O},910)},setPartial(O){_.s===-1?H(O):J({d:O},0)},home(O=!1){O?(q(10,!0),_.d=.24):(W(),g=!1,Object.assign(_,$e),!m&&!u&&(_.y-=.25,_.z-=.05,_.zoom=.93,J({y:$e.y,z:$e.z,zoom:1},800))),v()},stats(){return s?.stats()},shot(){if(!s)return a.src;let O=i.clientWidth,dt=i.clientHeight;if(!O||!dt)return"";Object.assign(s.state,_),s.paint(O,dt,Math.min(2600/O,2160/dt,5));let Lt=r.toDataURL("image/png");return v(),Lt},dispose(){o=!0,cancelAnimationFrame(l),P.disconnect(),document.removeEventListener("visibilitychange",N),r.removeEventListener("webglcontextlost",x),i.onpointerup=i.onpointercancel=i.onpointerdown=i.onpointermove=i.onwheel=i.ondblclick=i.onkeydown=null,s?.dispose(),s=null,delete i.dataset.live,delete i.dataset.fallback,r.replaceWith(r.cloneNode())}}}var xr=function(i,t){let r=i,a=ma[t],s=null,o=0,l=null,c=[],h={},d=function(S,E){o=r*4+17,s=(function(x){let v=new Array(x);for(let b=0;b<x;b+=1){v[b]=new Array(x);for(let P=0;P<x;P+=1)v[b][P]=null}return v})(o),u(0,0),u(o-7,0),u(0,o-7),_(),g(),p(S,E),r>=7&&m(S),l==null&&(l=M(r,a,c)),C(l,E)},u=function(S,E){for(let x=-1;x<=7;x+=1)if(!(S+x<=-1||o<=S+x))for(let v=-1;v<=7;v+=1)E+v<=-1||o<=E+v||(0<=x&&x<=6&&(v==0||v==6)||0<=v&&v<=6&&(x==0||x==6)||2<=x&&x<=4&&2<=v&&v<=4?s[S+x][E+v]=!0:s[S+x][E+v]=!1)},f=function(){let S=0,E=0;for(let x=0;x<8;x+=1){d(!0,x);let v=oi.getLostPoint(h);(x==0||S>v)&&(S=v,E=x)}return E},g=function(){for(let S=8;S<o-8;S+=1)s[S][6]==null&&(s[S][6]=S%2==0);for(let S=8;S<o-8;S+=1)s[6][S]==null&&(s[6][S]=S%2==0)},_=function(){let S=oi.getPatternPosition(r);for(let E=0;E<S.length;E+=1)for(let x=0;x<S.length;x+=1){let v=S[E],b=S[x];if(s[v][b]==null)for(let P=-2;P<=2;P+=1)for(let N=-2;N<=2;N+=1)P==-2||P==2||N==-2||N==2||P==0&&N==0?s[v+P][b+N]=!0:s[v+P][b+N]=!1}},m=function(S){let E=oi.getBCHTypeNumber(r);for(let x=0;x<18;x+=1){let v=!S&&(E>>x&1)==1;s[Math.floor(x/3)][x%3+o-8-3]=v}for(let x=0;x<18;x+=1){let v=!S&&(E>>x&1)==1;s[x%3+o-8-3][Math.floor(x/3)]=v}},p=function(S,E){let x=a<<3|E,v=oi.getBCHTypeInfo(x);for(let b=0;b<15;b+=1){let P=!S&&(v>>b&1)==1;b<6?s[b][8]=P:b<8?s[b+1][8]=P:s[o-15+b][8]=P}for(let b=0;b<15;b+=1){let P=!S&&(v>>b&1)==1;b<8?s[8][o-b-1]=P:b<9?s[8][15-b-1+1]=P:s[8][15-b-1]=P}s[o-8][8]=!S},C=function(S,E){let x=-1,v=o-1,b=7,P=0,N=oi.getMaskFunction(E);for(let W=o-1;W>0;W-=2)for(W==6&&(W-=1);;){for(let J=0;J<2;J+=1)if(s[v][W-J]==null){let q=!1;P<S.length&&(q=(S[P]>>>b&1)==1),N(v,W-J)&&(q=!q),s[v][W-J]=q,b-=1,b==-1&&(P+=1,b=7)}if(v+=x,v<0||o<=v){v-=x,x=-x;break}}},A=function(S,E){let x=0,v=0,b=0,P=new Array(E.length),N=new Array(E.length);for(let H=0;H<E.length;H+=1){let Y=E[H].dataCount,ut=E[H].totalCount-Y;v=Math.max(v,Y),b=Math.max(b,ut),P[H]=new Array(Y);for(let dt=0;dt<P[H].length;dt+=1)P[H][dt]=255&S.getBuffer()[dt+x];x+=Y;let xt=oi.getErrorCorrectPolynomial(ut),O=ga(P[H],xt.getLength()-1).mod(xt);N[H]=new Array(xt.getLength()-1);for(let dt=0;dt<N[H].length;dt+=1){let Lt=dt+O.getLength()-N[H].length;N[H][dt]=Lt>=0?O.getAt(Lt):0}}let W=0;for(let H=0;H<E.length;H+=1)W+=E[H].totalCount;let J=new Array(W),q=0;for(let H=0;H<v;H+=1)for(let Y=0;Y<E.length;Y+=1)H<P[Y].length&&(J[q]=P[Y][H],q+=1);for(let H=0;H<b;H+=1)for(let Y=0;Y<E.length;Y+=1)H<N[Y].length&&(J[q]=N[Y][H],q+=1);return J},M=function(S,E,x){let v=Td.getRSBlocks(S,E),b=Ed();for(let N=0;N<x.length;N+=1){let W=x[N];b.put(W.getMode(),4),b.put(W.getLength(),oi.getLengthInBits(W.getMode(),S)),W.write(b)}let P=0;for(let N=0;N<v.length;N+=1)P+=v[N].dataCount;if(b.getLengthInBits()>P*8)throw"code length overflow. ("+b.getLengthInBits()+">"+P*8+")";for(b.getLengthInBits()+4<=P*8&&b.put(0,4);b.getLengthInBits()%8!=0;)b.putBit(!1);for(;!(b.getLengthInBits()>=P*8||(b.put(236,8),b.getLengthInBits()>=P*8));)b.put(17,8);return A(b,v)};h.addData=function(S,E){E=E||"Byte";let x=null;switch(E){case"Numeric":x=G0(S);break;case"Alphanumeric":x=W0(S);break;case"Byte":x=X0(S);break;case"Kanji":x=q0(S);break;default:throw"mode:"+E}c.push(x),l=null},h.isDark=function(S,E){if(S<0||o<=S||E<0||o<=E)throw S+","+E;return s[S][E]},h.getModuleCount=function(){return o},h.make=function(){if(r<1){let S=1;for(;S<40;S++){let E=Td.getRSBlocks(S,a),x=Ed();for(let b=0;b<c.length;b++){let P=c[b];x.put(P.getMode(),4),x.put(P.getLength(),oi.getLengthInBits(P.getMode(),S)),P.write(x)}let v=0;for(let b=0;b<E.length;b++)v+=E[b].dataCount;if(x.getLengthInBits()<=v*8)break}r=S}d(!1,f())},h.createTableTag=function(S,E){S=S||2,E=typeof E>"u"?S*4:E;let x="";x+='<table style="',x+=" border-width: 0px; border-style: none;",x+=" border-collapse: collapse;",x+=" padding: 0px; margin: "+E+"px;",x+='">',x+="<tbody>";for(let v=0;v<h.getModuleCount();v+=1){x+="<tr>";for(let b=0;b<h.getModuleCount();b+=1)x+='<td style="',x+=" border-width: 0px; border-style: none;",x+=" border-collapse: collapse;",x+=" padding: 0px; margin: 0px;",x+=" width: "+S+"px;",x+=" height: "+S+"px;",x+=" background-color: ",x+=h.isDark(v,b)?"#000000":"#ffffff",x+=";",x+='"/>';x+="</tr>"}return x+="</tbody>",x+="</table>",x},h.createSvgTag=function(S,E,x,v){let b={};typeof arguments[0]=="object"&&(b=arguments[0],S=b.cellSize,E=b.margin,x=b.alt,v=b.title),S=S||2,E=typeof E>"u"?S*4:E,x=typeof x=="string"?{text:x}:x||{},x.text=x.text||null,x.id=x.text?x.id||"qrcode-description":null,v=typeof v=="string"?{text:v}:v||{},v.text=v.text||null,v.id=v.text?v.id||"qrcode-title":null;let P=h.getModuleCount()*S+E*2,N,W,J,q,H="",Y;for(Y="l"+S+",0 0,"+S+" -"+S+",0 0,-"+S+"z ",H+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',H+=b.scalable?"":' width="'+P+'px" height="'+P+'px"',H+=' viewBox="0 0 '+P+" "+P+'" ',H+=' preserveAspectRatio="xMinYMin meet"',H+=v.text||x.text?' role="img" aria-labelledby="'+I([v.id,x.id].join(" ").trim())+'"':"",H+=">",H+=v.text?'<title id="'+I(v.id)+'">'+I(v.text)+"</title>":"",H+=x.text?'<description id="'+I(x.id)+'">'+I(x.text)+"</description>":"",H+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',H+='<path d="',J=0;J<h.getModuleCount();J+=1)for(q=J*S+E,N=0;N<h.getModuleCount();N+=1)h.isDark(J,N)&&(W=N*S+E,H+="M"+W+","+q+Y);return H+='" stroke="transparent" fill="black"/>',H+="</svg>",H},h.createDataURL=function(S,E){S=S||2,E=typeof E>"u"?S*4:E;let x=h.getModuleCount()*S+E*2,v=E,b=x-E;return J0(x,x,function(P,N){if(v<=P&&P<b&&v<=N&&N<b){let W=Math.floor((P-v)/S),J=Math.floor((N-v)/S);return h.isDark(J,W)?0:1}else return 1})},h.createImgTag=function(S,E,x){S=S||2,E=typeof E>"u"?S*4:E;let v=h.getModuleCount()*S+E*2,b="";return b+="<img",b+=' src="',b+=h.createDataURL(S,E),b+='"',b+=' width="',b+=v,b+='"',b+=' height="',b+=v,b+='"',x&&(b+=' alt="',b+=I(x),b+='"'),b+="/>",b};let I=function(S){let E="";for(let x=0;x<S.length;x+=1){let v=S.charAt(x);switch(v){case"<":E+="&lt;";break;case">":E+="&gt;";break;case"&":E+="&amp;";break;case'"':E+="&quot;";break;default:E+=v;break}}return E},L=function(S){S=typeof S>"u"?2:S;let x=h.getModuleCount()*1+S*2,v=S,b=x-S,P,N,W,J,q,H={"██":"█","█ ":"▀"," █":"▄","  ":" "},Y={"██":"▀","█ ":"▀"," █":" ","  ":" "},ut="";for(P=0;P<x;P+=2){for(W=Math.floor((P-v)/1),J=Math.floor((P+1-v)/1),N=0;N<x;N+=1)q="█",v<=N&&N<b&&v<=P&&P<b&&h.isDark(W,Math.floor((N-v)/1))&&(q=" "),v<=N&&N<b&&v<=P+1&&P+1<b&&h.isDark(J,Math.floor((N-v)/1))?q+=" ":q+="█",ut+=S<1&&P+1>=b?Y[q]:H[q];ut+=`
`}return x%2&&S>0?ut.substring(0,ut.length-x-1)+Array(x+1).join("▀"):ut.substring(0,ut.length-1)};return h.createASCII=function(S,E){if(S=S||1,S<2)return L(E);S-=1,E=typeof E>"u"?S*2:E;let x=h.getModuleCount()*S+E*2,v=E,b=x-E,P,N,W,J,q=Array(S+1).join("██"),H=Array(S+1).join("  "),Y="",ut="";for(P=0;P<x;P+=1){for(W=Math.floor((P-v)/S),ut="",N=0;N<x;N+=1)J=1,v<=N&&N<b&&v<=P&&P<b&&h.isDark(W,Math.floor((N-v)/S))&&(J=0),ut+=J?q:H;for(W=0;W<S;W+=1)Y+=ut+`
`}return Y.substring(0,Y.length-1)},h.renderTo2dContext=function(S,E){E=E||2;let x=h.getModuleCount();for(let v=0;v<x;v++)for(let b=0;b<x;b++)S.fillStyle=h.isDark(v,b)?"black":"white",S.fillRect(b*E,v*E,E,E)},h};xr.stringToBytes=function(i){let t=[];for(let e=0;e<i.length;e+=1){let n=i.charCodeAt(e);t.push(n&255)}return t};xr.createStringToBytes=function(i,t){let e=(function(){let r=Z0(i),a=function(){let l=r.read();if(l==-1)throw"eof";return l},s=0,o={};for(;;){let l=r.read();if(l==-1)break;let c=a(),h=a(),d=a(),u=String.fromCharCode(l<<8|c),f=h<<8|d;o[u]=f,s+=1}if(s!=t)throw s+" != "+t;return o})(),n=63;return function(r){let a=[];for(let s=0;s<r.length;s+=1){let o=r.charCodeAt(s);if(o<128)a.push(o);else{let l=e[r.charAt(s)];typeof l=="number"?(l&255)==l?a.push(l):(a.push(l>>>8),a.push(l&255)):a.push(n)}}return a}};var De={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},ma={L:1,M:0,Q:3,H:2},si={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},oi=(function(){let i=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],t=1335,e=7973,n=21522,r={},a=function(s){let o=0;for(;s!=0;)o+=1,s>>>=1;return o};return r.getBCHTypeInfo=function(s){let o=s<<10;for(;a(o)-a(t)>=0;)o^=t<<a(o)-a(t);return(s<<10|o)^n},r.getBCHTypeNumber=function(s){let o=s<<12;for(;a(o)-a(e)>=0;)o^=e<<a(o)-a(e);return s<<12|o},r.getPatternPosition=function(s){return i[s-1]},r.getMaskFunction=function(s){switch(s){case si.PATTERN000:return function(o,l){return(o+l)%2==0};case si.PATTERN001:return function(o,l){return o%2==0};case si.PATTERN010:return function(o,l){return l%3==0};case si.PATTERN011:return function(o,l){return(o+l)%3==0};case si.PATTERN100:return function(o,l){return(Math.floor(o/2)+Math.floor(l/3))%2==0};case si.PATTERN101:return function(o,l){return o*l%2+o*l%3==0};case si.PATTERN110:return function(o,l){return(o*l%2+o*l%3)%2==0};case si.PATTERN111:return function(o,l){return(o*l%3+(o+l)%2)%2==0};default:throw"bad maskPattern:"+s}},r.getErrorCorrectPolynomial=function(s){let o=ga([1],0);for(let l=0;l<s;l+=1)o=o.multiply(ga([1,li.gexp(l)],0));return o},r.getLengthInBits=function(s,o){if(1<=o&&o<10)switch(s){case De.MODE_NUMBER:return 10;case De.MODE_ALPHA_NUM:return 9;case De.MODE_8BIT_BYTE:return 8;case De.MODE_KANJI:return 8;default:throw"mode:"+s}else if(o<27)switch(s){case De.MODE_NUMBER:return 12;case De.MODE_ALPHA_NUM:return 11;case De.MODE_8BIT_BYTE:return 16;case De.MODE_KANJI:return 10;default:throw"mode:"+s}else if(o<41)switch(s){case De.MODE_NUMBER:return 14;case De.MODE_ALPHA_NUM:return 13;case De.MODE_8BIT_BYTE:return 16;case De.MODE_KANJI:return 12;default:throw"mode:"+s}else throw"type:"+o},r.getLostPoint=function(s){let o=s.getModuleCount(),l=0;for(let d=0;d<o;d+=1)for(let u=0;u<o;u+=1){let f=0,g=s.isDark(d,u);for(let _=-1;_<=1;_+=1)if(!(d+_<0||o<=d+_))for(let m=-1;m<=1;m+=1)u+m<0||o<=u+m||_==0&&m==0||g==s.isDark(d+_,u+m)&&(f+=1);f>5&&(l+=3+f-5)}for(let d=0;d<o-1;d+=1)for(let u=0;u<o-1;u+=1){let f=0;s.isDark(d,u)&&(f+=1),s.isDark(d+1,u)&&(f+=1),s.isDark(d,u+1)&&(f+=1),s.isDark(d+1,u+1)&&(f+=1),(f==0||f==4)&&(l+=3)}for(let d=0;d<o;d+=1)for(let u=0;u<o-6;u+=1)s.isDark(d,u)&&!s.isDark(d,u+1)&&s.isDark(d,u+2)&&s.isDark(d,u+3)&&s.isDark(d,u+4)&&!s.isDark(d,u+5)&&s.isDark(d,u+6)&&(l+=40);for(let d=0;d<o;d+=1)for(let u=0;u<o-6;u+=1)s.isDark(u,d)&&!s.isDark(u+1,d)&&s.isDark(u+2,d)&&s.isDark(u+3,d)&&s.isDark(u+4,d)&&!s.isDark(u+5,d)&&s.isDark(u+6,d)&&(l+=40);let c=0;for(let d=0;d<o;d+=1)for(let u=0;u<o;u+=1)s.isDark(u,d)&&(c+=1);let h=Math.abs(100*c/o/o-50)/5;return l+=h*10,l},r})(),li=(function(){let i=new Array(256),t=new Array(256);for(let n=0;n<8;n+=1)i[n]=1<<n;for(let n=8;n<256;n+=1)i[n]=i[n-4]^i[n-5]^i[n-6]^i[n-8];for(let n=0;n<255;n+=1)t[i[n]]=n;let e={};return e.glog=function(n){if(n<1)throw"glog("+n+")";return t[n]},e.gexp=function(n){for(;n<0;)n+=255;for(;n>=256;)n-=255;return i[n]},e})(),ga=function(i,t){if(typeof i.length>"u")throw i.length+"/"+t;let e=(function(){let r=0;for(;r<i.length&&i[r]==0;)r+=1;let a=new Array(i.length-r+t);for(let s=0;s<i.length-r;s+=1)a[s]=i[s+r];return a})(),n={};return n.getAt=function(r){return e[r]},n.getLength=function(){return e.length},n.multiply=function(r){let a=new Array(n.getLength()+r.getLength()-1);for(let s=0;s<n.getLength();s+=1)for(let o=0;o<r.getLength();o+=1)a[s+o]^=li.gexp(li.glog(n.getAt(s))+li.glog(r.getAt(o)));return ga(a,0)},n.mod=function(r){if(n.getLength()-r.getLength()<0)return n;let a=li.glog(n.getAt(0))-li.glog(r.getAt(0)),s=new Array(n.getLength());for(let o=0;o<n.getLength();o+=1)s[o]=n.getAt(o);for(let o=0;o<r.getLength();o+=1)s[o]^=li.gexp(li.glog(r.getAt(o))+a);return ga(s,0).mod(r)},n},Td=(function(){let i=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],t=function(r,a){let s={};return s.totalCount=r,s.dataCount=a,s},e={},n=function(r,a){switch(a){case ma.L:return i[(r-1)*4+0];case ma.M:return i[(r-1)*4+1];case ma.Q:return i[(r-1)*4+2];case ma.H:return i[(r-1)*4+3];default:return}};return e.getRSBlocks=function(r,a){let s=n(r,a);if(typeof s>"u")throw"bad rs block @ typeNumber:"+r+"/errorCorrectionLevel:"+a;let o=s.length/3,l=[];for(let c=0;c<o;c+=1){let h=s[c*3+0],d=s[c*3+1],u=s[c*3+2];for(let f=0;f<h;f+=1)l.push(t(d,u))}return l},e})(),Ed=function(){let i=[],t=0,e={};return e.getBuffer=function(){return i},e.getAt=function(n){let r=Math.floor(n/8);return(i[r]>>>7-n%8&1)==1},e.put=function(n,r){for(let a=0;a<r;a+=1)e.putBit((n>>>r-a-1&1)==1)},e.getLengthInBits=function(){return t},e.putBit=function(n){let r=Math.floor(t/8);i.length<=r&&i.push(0),n&&(i[r]|=128>>>t%8),t+=1},e},G0=function(i){let t=De.MODE_NUMBER,e=i,n={};n.getMode=function(){return t},n.getLength=function(s){return e.length},n.write=function(s){let o=e,l=0;for(;l+2<o.length;)s.put(r(o.substring(l,l+3)),10),l+=3;l<o.length&&(o.length-l==1?s.put(r(o.substring(l,l+1)),4):o.length-l==2&&s.put(r(o.substring(l,l+2)),7))};let r=function(s){let o=0;for(let l=0;l<s.length;l+=1)o=o*10+a(s.charAt(l));return o},a=function(s){if("0"<=s&&s<="9")return s.charCodeAt(0)-48;throw"illegal char :"+s};return n},W0=function(i){let t=De.MODE_ALPHA_NUM,e=i,n={};n.getMode=function(){return t},n.getLength=function(a){return e.length},n.write=function(a){let s=e,o=0;for(;o+1<s.length;)a.put(r(s.charAt(o))*45+r(s.charAt(o+1)),11),o+=2;o<s.length&&a.put(r(s.charAt(o)),6)};let r=function(a){if("0"<=a&&a<="9")return a.charCodeAt(0)-48;if("A"<=a&&a<="Z")return a.charCodeAt(0)-65+10;switch(a){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+a}};return n},X0=function(i){let t=De.MODE_8BIT_BYTE,e=i,n=xr.stringToBytes(i),r={};return r.getMode=function(){return t},r.getLength=function(a){return n.length},r.write=function(a){for(let s=0;s<n.length;s+=1)a.put(n[s],8)},r},q0=function(i){let t=De.MODE_KANJI,e=i,n=xr.stringToBytes;(function(s,o){let l=n(s);if(l.length!=2||(l[0]<<8|l[1])!=o)throw"sjis not supported."})("友",38726);let r=n(i),a={};return a.getMode=function(){return t},a.getLength=function(s){return~~(r.length/2)},a.write=function(s){let o=r,l=0;for(;l+1<o.length;){let c=(255&o[l])<<8|255&o[l+1];if(33088<=c&&c<=40956)c-=33088;else if(57408<=c&&c<=60351)c-=49472;else throw"illegal char at "+(l+1)+"/"+c;c=(c>>>8&255)*192+(c&255),s.put(c,13),l+=2}if(l<o.length)throw"illegal char at "+(l+1)},a},Ad=function(){let i=[],t={};return t.writeByte=function(e){i.push(e&255)},t.writeShort=function(e){t.writeByte(e),t.writeByte(e>>>8)},t.writeBytes=function(e,n,r){n=n||0,r=r||e.length;for(let a=0;a<r;a+=1)t.writeByte(e[a+n])},t.writeString=function(e){for(let n=0;n<e.length;n+=1)t.writeByte(e.charCodeAt(n))},t.toByteArray=function(){return i},t.toString=function(){let e="";e+="[";for(let n=0;n<i.length;n+=1)n>0&&(e+=","),e+=i[n];return e+="]",e},t},Y0=function(){let i=0,t=0,e=0,n="",r={},a=function(o){n+=String.fromCharCode(s(o&63))},s=function(o){if(o<0)throw"n:"+o;if(o<26)return 65+o;if(o<52)return 97+(o-26);if(o<62)return 48+(o-52);if(o==62)return 43;if(o==63)return 47;throw"n:"+o};return r.writeByte=function(o){for(i=i<<8|o&255,t+=8,e+=1;t>=6;)a(i>>>t-6),t-=6},r.flush=function(){if(t>0&&(a(i<<6-t),i=0,t=0),e%3!=0){let o=3-e%3;for(let l=0;l<o;l+=1)n+="="}},r.toString=function(){return n},r},Z0=function(i){let t=i,e=0,n=0,r=0,a={};a.read=function(){for(;r<8;){if(e>=t.length){if(r==0)return-1;throw"unexpected end of file./"+r}let l=t.charAt(e);if(e+=1,l=="=")return r=0,-1;if(l.match(/^\s$/))continue;n=n<<6|s(l.charCodeAt(0)),r+=6}let o=n>>>r-8&255;return r-=8,o};let s=function(o){if(65<=o&&o<=90)return o-65;if(97<=o&&o<=122)return o-97+26;if(48<=o&&o<=57)return o-48+52;if(o==43)return 62;if(o==47)return 63;throw"c:"+o};return a},$0=function(i,t){let e=i,n=t,r=new Array(i*t),a={};a.setPixel=function(c,h,d){r[h*e+c]=d},a.write=function(c){c.writeString("GIF87a"),c.writeShort(e),c.writeShort(n),c.writeByte(128),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(255),c.writeByte(255),c.writeByte(255),c.writeString(","),c.writeShort(0),c.writeShort(0),c.writeShort(e),c.writeShort(n),c.writeByte(0);let h=2,d=o(h);c.writeByte(h);let u=0;for(;d.length-u>255;)c.writeByte(255),c.writeBytes(d,u,255),u+=255;c.writeByte(d.length-u),c.writeBytes(d,u,d.length-u),c.writeByte(0),c.writeString(";")};let s=function(c){let h=c,d=0,u=0,f={};return f.write=function(g,_){if(g>>>_)throw"length over";for(;d+_>=8;)h.writeByte(255&(g<<d|u)),_-=8-d,g>>>=8-d,u=0,d=0;u=g<<d|u,d=d+_},f.flush=function(){d>0&&h.writeByte(u)},f},o=function(c){let h=1<<c,d=(1<<c)+1,u=c+1,f=l();for(let C=0;C<h;C+=1)f.add(String.fromCharCode(C));f.add(String.fromCharCode(h)),f.add(String.fromCharCode(d));let g=Ad(),_=s(g);_.write(h,u);let m=0,p=String.fromCharCode(r[m]);for(m+=1;m<r.length;){let C=String.fromCharCode(r[m]);m+=1,f.contains(p+C)?p=p+C:(_.write(f.indexOf(p),u),f.size()<4095&&(f.size()==1<<u&&(u+=1),f.add(p+C)),p=C)}return _.write(f.indexOf(p),u),_.write(d,u),_.flush(),g.toByteArray()},l=function(){let c={},h=0,d={};return d.add=function(u){if(d.contains(u))throw"dup key:"+u;c[u]=h,h+=1},d.size=function(){return h},d.indexOf=function(u){return c[u]},d.contains=function(u){return typeof c[u]<"u"},d};return a},J0=function(i,t,e){let n=$0(i,t);for(let o=0;o<t;o+=1)for(let l=0;l<i;l+=1)n.setPixel(l,o,e(l,o));let r=Ad();n.write(r);let a=Y0(),s=r.toByteArray();for(let o=0;o<s.length;o+=1)a.writeByte(s[o]);return a.flush(),"data:image/gif;base64,"+a},nc=xr,Ry=xr.stringToBytes;var K0={"bg-base":["#fcfbfb","#15151a"],"bg-layer-1":["#fffeff","#1b1b20"],"bg-layer-2":["#ffffff","#222228"],"bg-layer-3":["#ffffff","#2a292e"],"bg-module-platform":["#f6f5f6","#18191d"],"bg-document-selection":["#d43c512d","#fd6c8047"],"appearance-selected-fill":["#fce9eb","#48252d"],"appearance-selected-border":["#d43c50","#fa94a0"],"border-l1":["#21192313","#edeef21f"],"border-l2":["#291a2024","#edeef233"],"border-selected":["#c7213b","#ff8e98"],"brand-primary":["#261e21","#f9f6f6"],"brand-primary-new-colorprimary-new-color":["#b91834","#ff8496"],"brand-text":["#17161b","#fdfcfc"],"button-primary-fill":["#b31831","#ff8496"],"button-primary-hover":["#921127","#ffa6ae"],"button-ghost-active-fill":["#f8e8e9","#48252d"],"button-ghost-active-hover":["#f1d9df","#582e35"],"card-fill":["#fff","#202024"],"card-fill-hover":["#faf6f6","#26262c"],"interactive-bg-active":["#b3173119","#ffbac324"],"interactive-bg-hover":["#4023310e","#ffe6ec13"],"label-primary":["#201d20","#f6f4f3"],"label-primary-dimmed":["#453b3d","#e2dcdf"],"label-secondary":["#625b61","#c8c2c7"],"label-tertiary":["#746c72","#aaa4ab"],link:["#aa1631","#ff98a2"],"state-business-primary":["#b91a35","#ff8796"],"state-business-tertiary":["#ba1b3519","#f052651c"],"markdown-code-block-banner":["#f3edf0","#26252c"],"markdown-code-block":["#f7f4f5","#1c1b20"],"markdown-inline-code":["#f1eaec","#363238"],"scrollbar-bg-l1":["#443c4121","#f5e8ef26"],"scrollbar-hover-l1":["#43262c4c","#f5e8ef4a"],"button-tool-bar-hover":["#33272d10","#ffffff16"],"bg-multi-select":["#f9e8ec","#45292e"]},j0=Object.fromEntries(Object.entries(K0).map(([i,[t,e]])=>["--dsw-alias-"+i,{light:t,dark:e}]));function Cd(i,t){let e="dsh-harmonia-1214",n=new Map,r=new Set,a,s=()=>{};i.effect(()=>i.theme.overrideTokens(e,j0),"Harmonia palette");let{Config:o,Landscape:l,Tools:c}=bc(t,u=>s(u),u=>i.theme.setTheme(u));for(let[u,f,g,_]of[["settings.section","harmonia-room",24,o],["settings.section.icon","harmonia-room",24,l],["conversation.session.header.utilities","harmonia-scenery",-90,c]])i.slots.inject(u,()=>i.slots.register({id:f,name:u,order:g,label:"万象外观"},_));function h({hero:u,children:f}){let g=t.useRef(null);return t.useLayoutEffect(()=>{if(!u||!g.current)return;let _=g.current;return r.add(_),a?.home(_),()=>{r.delete(_),r.size||a?.home(null)}},[u]),t.createElement(t.Fragment,null,u?t.createElement("div",{ref:g,className:"ha-hook"}):null,f)}function d(u){let f=u.useInput(_=>_),g=u.inputActions;return t.useLayoutEffect(()=>{if(g)return n.set(g,f),()=>n.delete(g)},[g,f]),t.createElement("button",{className:"ha-pocket",type:"button",title:"随行码与灵感卡","aria-label":"随行码与灵感卡",onClick:()=>s("qr")},t.createElement("svg",{viewBox:"0 0 24 24",width:18,height:18,fill:"none",stroke:"currentColor",strokeWidth:1.72,strokeLinejoin:"round"},t.createElement("path",{d:"M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zm11 0h3v3h-3zM21 14v7h-7"})))}for(let[u,f,g,_]of[["conversation.hero.frame","frame",h,51],["conversation.input.left","tools",d,71]])i.slots.inject(u,()=>i.slots.register({id:e+"-"+f,name:u,label:"万象之境",order:_},g));return{bind(u){a=u,s=u.open,a.home([...r][0]||null)},unbind(){a=null,s=()=>{}},draft(){if(n.size===1){let u=Array.from(n.values())[0];if(u.phase==="plain")return u.draft}},put(u){if(n.size!==1)return!1;let[[f,g]]=n;if(!f.captureInsertion||!f.insertText||g.phase!=="plain"||g.occurrences?.length)return!1;let _=f.captureInsertion();if(_.draftRev!==g.draftRev)return!1;let m=g.draft.length;return f.insertText((m?`

`:"")+u,{..._,start:m,end:m})},toggle(u){i.theme.setTheme(u)}}}var Pd=new TextEncoder;nc.stringToBytes=i=>Array.from(Pd.encode(i));function _n(i,t,e=""){let n=document.createElement(i);return n.className=t,n.innerHTML=e,n}function An(i,t){try{if(t===void 0)return localStorage.getItem("harmonia2."+i);localStorage.setItem("harmonia2."+i,String(t))}catch{}}var ac=["瑞红","皓白","玄黑"],Ae=(i,t,e)=>xe(i,t,"",e,"ha-round"),Ue=(i,t,e="")=>xe(i,"",t,t,e),$t=(i,t)=>i.querySelector(t),he=(i,t)=>$t(i,'[data-ha="'+t+'"]'),ci=(i,t,e)=>i.querySelectorAll(e).forEach(n=>n.setAttribute("aria-pressed",String(n.dataset.ha===t))),Rd=(i=0)=>'<div class="ha-picker">'+ac.map((t,e)=>'<button type="button" title="'+t+'" aria-label="'+t+'" data-ha="c'+e+'" aria-pressed="'+(e===i)+'"></button>').join("")+"<span>"+ac[i]+"</span></div>";function xa(i,t){let e=document.createElement("a");e.download=t,e.href=i,document.body.append(e),e.click(),e.remove()}var Ce=(i,t)=>'<div class="'+i+'">'+t+"</div>",vr=(...i)=>Ce("ha-line",i.join("")),ic=(i,t)=>xe(i,"save",t,t,"ha-primary");function Q0(i,t){let e=nc(0,"M");e.addData(i,"Byte"),e.make();let n=e.getModuleCount(),r=Math.max(6,Math.floor(950/(n+8)));t.width=t.height=(n+8)*r;let a=t.getContext("2d");a.fillStyle="#ffffff",a.fillRect(0,0,t.width,t.height),a.fillStyle="#101016";for(let s=0;s<n;s++)for(let o=0;o<n;o++)e.isDark(s,o)&&a.fillRect((o+4)*r,(s+4)*r,r,r)}var va=[["松间",So],["星河",To],["初霁",bo],["夜渡",Mo],["赤练",_a]],xo=[0,.2,.38,.58,.75,.9,1],Id=["整机","抬起镜圈","移开背盖","分离镜头与线圈","主板与电池","中框与散热","完整展开"];function rc(i){return xo.reduce((t,e,n)=>Math.abs(e-i)<Math.abs(xo[t]-i)?n:t,0)}function tx(i){let t=!i,e=document.body,n=_n("style","ha-style");n.textContent=oc,document.head.append(n),e.setAttribute("data-harmonia",""),t&&(e.dataset.haOffline="",e.toggleAttribute("data-ds-dark-theme",An("night")==="1"));let r=()=>e.hasAttribute("data-ds-dark-theme"),a=mc(e),s=yc(e),o=[0,1,2].includes(+An("color"))?+An("color"):0,l=An("default")==="chip",c="",h,d,u,f=null,g=!1,_,m=!1,p=!1,C=!1,A="",M=[],I=0,L,S=0,E=1500,x=1500,v=!1,b=0,P=0,N={},W,J,q=0,H=_n("section","ha ha-home",'<div class="ha-scene"><div class="ha-nav"><span class="ha-modeline">'+(t?"离线展厅":"")+"</span>"+Ae("room","landscape","万象外观")+Ae("theme","moon","切换明暗")+Ae("quiet","focus","静心书写")+Ae("help","info","关于万象之境")+'</div><div class="ha-intro"><div class="ha-brand">'+wo+"<b>"+(lc?"HUAWEI":"HARMONIA")+'</b><i></i><button type="button" class="wx-touch" data-ha="room" title="调节时光"><span data-wx-clock="label"></span> <time data-wx-clock="time"></time></button></div><h1>万象之境</h1><div class="ha-quote">松间有时，山外有光。</div><div class="ha-action">'+xe("unfold","layers","空间拆解","空间拆解","ha-primary")+xe("showChip","chip","昇腾","观看昇腾","ha-alternate")+"</div>"+Rd(o)+'</div><div class="ha-landing"></div><div class="ha-hint">'+Ae("turn","flip","翻到另一面")+Ae("reset","reset","复位视角")+Ae("photo","lens","保存当前视角")+'</div><div class="ha-object"><b>概念手机</b><span>拖动旋转</span></div><div class="ha-quiet">'+Ce("ha-remaining","")+Ce("ha-mantra","此刻，只写这一件事。")+xe("quiet","back","回到万象")+"</div></div>");H.setAttribute("aria-label","万象之境");let Y=_n("div","ha-space",'<img alt="手机与芯片立体展品"><canvas aria-hidden="true"></canvas>');Y.tabIndex=0,Y.setAttribute("aria-label","拖动旋转，滚轮缩放，按住 Shift 拖动平移，方向键转动，Home 复位");let ut=$t(H,".ha-landing");ut.append(Y);let xt=_n("div","ha ha-dock",xe("qr","qr","随行码","文字转随行码")+xe("tips","star","灵感卡")+xe("timer","time","专注","专注计时")+xe("wall","album","壁纸","收藏壁纸")),Tt=_n("div","ha ha-badge",'<div class="wx-service"><button class="wx-timecard" type="button" data-ha="room" aria-label="调节山间时光"><i aria-hidden="true"></i><span><span class="wx-sundial"><time data-wx-clock="time"></time><b data-wx-clock="label"></b></span><span class="wx-weather" data-wx-clock="quote"></span></span>'+we("next",15)+'</button></div><button type="button" data-ha="timer"><span class="ha-orb">'+we("time",25)+"</span><span><strong>专注时光</strong><small>留给自己的一刻</small></span><em>25:00</em></button>"),O=_n("dialog","ha ha-sheet"),dt=_n("div","ha ha-toast");dt.setAttribute("role","status"),dt.hidden=!0;let Lt=_n("div","ha ha-paper",'<div class="ha-write"><textarea rows="2" aria-label="本地便笺" placeholder="记下一句话，扫码带到手机上…" maxlength="12000"></textarea>'+xe("noteQR","qr","生成随行码","便笺生成随行码","ha-primary")+'</div><div class="ha-legal">HARMONIA 1214　/　独立创作　 ·　离线便笺仅保留到本页关闭</div>'),qt=_n("div","ha-backdrop"),it=_n("div","ha ha-host"),at=t?()=>{}:cc(e,U=>{if(!U.trim()||U.length>12e3){bt("请选择 1 到 12000 个字符");return}A=U,z("qr")}),bt=U=>{dt.textContent=U,dt.hidden=!1,clearTimeout(W),(O.open?O:e).append(dt),W=setTimeout(()=>dt.hidden=!0,2600)};function vt(){let U=he(H,"theme");U.innerHTML=we(r()?"sun":"moon"),U.title=r()?"切换浅色":"切换深色",U.setAttribute("aria-label",U.title)}let pt=new MutationObserver(vt);pt.observe(e,{attributes:!0,attributeFilter:["data-ds-dark-theme"]}),vt();function Wt(){H.classList.toggle("ha-chip",l),$t(H,"h1").textContent=l?"昇腾之心":"万象之境";let U=$t(H,".ha-quote");l?(U.removeAttribute("data-wx-clock"),U.textContent="从掌中麒麟，到云端昇腾。"):(U.dataset.wxClock="quote",U.textContent=$t(Tt,"[data-wx-clock=quote]").textContent||"松间有时，山外有光。"),Ma(),$t(H,".ha-object b").textContent=l?"昇腾 · 概念展品":"非凡 · 概念展品",he(H,"showChip").innerHTML=we(l?"phone":"chip")+"<span>"+(l?"手机":"昇腾")+"</span>",he(H,"showChip").setAttribute("aria-label",l?"回到手机":"观看昇腾"),he(H,"showChip").title=l?"回到手机":"观看昇腾",$t(H,".ha-object span").textContent=C?"静态展品":"拖动旋转";let rt=he(H,"unfold");rt.innerHTML=we("layers")+"<span>"+(l?"封装细节":"空间拆解")+"</span>",rt.title=l?"封装细节":"空间拆解",rt.setAttribute("aria-label",rt.title),$t(H,".ha-picker").innerHTML=l?xe("pin","pin",An("default")==="chip"?"恢复手机首页":"设为首页"):$t(_n("div","",Rd(o)),".ha-picker").innerHTML,he(H,"turn").hidden=l&&C,he(H,"reset").hidden=C,$t(H,".ha-picker").toggleAttribute("data-fallback",C&&!l)}function Qt(U,rt,K){if(c!=="detail")return;let yt=$t(O,"input[type=range]");if(!yt)return;let kt=U.s<0?U.p:U.d;yt.value=Math.round(kt*100),yt.style.setProperty("--percent",yt.value+"%"),$t(O,".ha-count").textContent=yt.value+"%",he(O,"spin").setAttribute("aria-pressed",String(rt));let ee=he(O,"play"),Kt=K?"暂停":kt>.97?"回装":"展开";ee.title!==Kt&&(ee.innerHTML=we(K?"pause":"play",16)+"<span>"+Kt+"</span>",ee.title=Kt,ee.setAttribute("aria-label",Kt)),U.s<0&&($t(O,".ha-status").textContent=Id[rc(kt)])}function D(){f||!_||m||g||p||(C=!1,Wt(),f=Sd(Y,Vt,Qt,()=>{C=!0,Wt(),c==="detail"&&wt()}),f.color(o),f.home(l))}let ct=()=>{f?.dispose(),f=null};function ot(){if(!_||!h||p)return;let U=h.getBoundingClientRect(),rt=t?Lt:h.querySelector('[data-composer-seat] [class*="_composerHero"]');if(!rt&&!t)return;let K=rt.getBoundingClientRect().top-U.top,yt=Math.floor(K-(t?0:42));g=yt<(t?188:230)||U.width<290,H.style.height=Math.max(yt,0)+"px",h.toggleAttribute("data-ha-tiny",g),H.classList.toggle("ha-rest",m),c!=="detail"&&(m||g?ct():D())}let st=new ResizeObserver(ot);function lt(U){if(p||_===U)return;if(c==="detail"&&j(),st.disconnect(),ct(),h&&(h.removeAttribute("data-ha-scene"),h.removeAttribute("data-ha-tiny")),qt.remove(),H.remove(),xt.remove(),_=U,!U){h=null;return}if(h=t?e:U.closest("[data-phase=hero]"),!h)return;if(h.dataset.haScene="",t)it.append(qt,H,Lt),Lt.prepend(xt),e.append(it);else{let K=h.querySelector("[data-composer-card=true]");U.append(qt,H),K&&K.prepend(xt)}st.observe(h);let rt=t?Lt:h.querySelector('[data-composer-seat] [class*="_composerHero"]');rt&&st.observe(rt),ot(),requestAnimationFrame(ot),Ma()}function St(){let U=document.querySelector('[data-slot="sidebar"] [class*="_footArea"]');if(U&&Tt.nextElementSibling!==U&&(U.before(Tt),Ma()),h&&!t&&!xt.isConnected){let rt=h.querySelector("[data-composer-card=true]");rt&&(rt.prepend(xt),st.observe(rt),ot())}}let ft=new MutationObserver(()=>{(!Tt.isConnected||_&&!xt.isConnected)&&St()});function wt(){let U=f.state.s,rt=U===-1,K=rt||[2,4,5,6,8,9,10].includes(U);O.classList.toggle("ha-static",C),$t(O,".ha-status").textContent=rt?Id[rc(f.state.p)]:pa[U],$t(O,".ha-desc").textContent=rt?"拖动拆解进度，点选零件看细节。内部按公开资料创作。":bd[U],$t(O,".ha-progress").hidden=C||!K,$t(O,".ha-tools").hidden=C,he(O,"tour").hidden=C,$t(O,".ha-direction").textContent=C?"WebGL 2 不可用，正在浏览预渲染图。":"拖动旋转　滚轮缩放　按住 Shift 拖动平移",he(O,"jump").hidden=![4,5,10].includes(U),he(O,"jump").innerHTML=we("chip")+"<span>"+({4:"走近麒麟",5:"走向云端昇腾",10:"返回手机"}[U]||"切换")+"</span>",he(O,"jump").title=he(O,"jump").innerText,he(O,"jump").setAttribute("aria-label",he(O,"jump").innerText),ci(O,"part"+U,".ha-index button"),he(O,"part"+U)?.scrollIntoView({block:"nearest",inline:"nearest"}),Qt(f.state,!1,!1)}function Vt(U){!f||c!=="detail"||(f.focus(U),wt())}let Ht=!1,R;function y(){if(!Ht)return;clearTimeout(R),Ht=!1,f?.stop();let U=he(O,"tour");U&&(U.innerHTML=we("play")+"<span>导览</span>",U.title="播放拆解导览",U.setAttribute("aria-label",U.title))}function $(){if(Ht){y();return}Ht=!0;let U=he(O,"tour");U.innerHTML=we("pause")+"<span>停止</span>",U.title="停止导览",U.setAttribute("aria-label",U.title);let rt=[[1100,()=>{f.home(!1),wt()}],[2700,()=>f.spread(1,2100)],[950,()=>Vt(2)],[1620,()=>f.travel({y:-1.26,d:1,x:-.05},1450)],[1080,()=>Vt(4)],[1490,()=>f.travel({y:-.175,x:-.08,d:.1,zoom:1.25},1250)],[920,()=>Vt(5)],[1430,()=>f.travel({y:-.91,d:1,x:-.15,z:.06},1280)],[1e3,()=>Vt(10)],[1650,()=>f.travel({y:-.29,z:.05,d:1,x:-.14},1440)],[800,()=>Vt(-1)],[2400,()=>f.spread(0,2100)],[1300,()=>f.turn()],[1100,()=>f.turn()]],K=0;function yt(){if(!Ht||c!=="detail"||!f||K>=rt.length){y();return}let[kt,ee]=rt[K++];ee(),R=setTimeout(yt,kt)}yt()}for(let U of["pointerdown","wheel","keydown"])O.addEventListener(U,rt=>{rt.target.closest("[data-ha=tour]")||y()},{capture:!0,passive:!0});function tt(){if(!f)return;let U='<div class="ha-modalbar">'+xe("close","back","返回")+"<b>精工拆解</b><span>概念拆解</span>"+xe("tour","play","导览","播放拆解导览")+Ae("photo","lens","保存当前视角")+"</div>",rt='<div class="ha-tools">'+Ae("out","minus","缩小")+Ae("in","plus","放大")+Ae("turn","flip","翻面")+Ae("spin","spin","自动旋转")+Ae("reset","reset","复位")+"</div>",K='<div class="ha-index">'+["整机",...pa].map((kt,ee)=>Ue("part"+(ee-1),kt)).join("")+"</div>",yt='<div class="ha-progress">'+xe("play","play","展开")+Ae("prev","back","上一步")+'<input type="range" aria-label="拆解进度" min="0" max="100" value="0" step="1">'+Ae("next","next","下一步")+'<span class="ha-count"></span></div>';ht("detail",U+'<div class="ha-machine">'+Ce("ha-show",rt+Ce("ha-direction",""))+Ce("ha-notes",'<h2 class="ha-status"></h2><p class="ha-desc"></p>'+xe("jump","chip","查看芯片","查看芯片","ha-primary")+K)+"</div>"+yt),$t(O,".ha-show").prepend(Y),wt(),l?f.focus(10):f.spread(1,1620),$t(O,"input").oninput=kt=>f.setPartial(+kt.target.value/100)}function ht(U,rt){c=U,O.dataset.screen=U,O.replaceChildren(),O.setAttribute("aria-label",{detail:"精工拆解",tips:"灵感卡",qr:"随行码",wall:"壁纸",timer:"专注计时",room:"万象外观",help:"主题信息"}[U]),U==="detail"?O.innerHTML=rt:(f?.stop(),O.innerHTML='<div class="ha-title"><h2>'+O.getAttribute("aria-label")+"</h2>"+Ae("close","x","关闭")+"</div>"+rt),O.open||O.showModal()}function j(){y(),c==="detail"&&(ut.append(Y),f?.home(l)),A="",M=[],I=0,N={},dt.hidden=!0,Ut=!1,At="山高路远，慢慢来。",c="",O.open&&O.close(),O.replaceChildren(),O.classList.remove("ha-static"),ot()}function Nt(){return t?$t(Lt,"textarea").value:i.draft()}let gt=()=>'<div class="ha-subnav">'+Ue("qr","随行码")+Ue("tips","灵感卡")+Ue("timer","专注")+Ue("wall","壁纸")+"</div>";function Ft(){ht("qr",gt()+'<p>相机扫码带走文字，或保存一张山水摘记。</p><textarea rows="4" placeholder="粘贴文字或链接…" aria-label="随行码内容" maxlength="12000"></textarea><div class="ha-editline">'+Ue("take","取用草稿")+Ue("clear","清空")+'<span></span></div><div class="ha-code"><canvas aria-label="本地生成的二维码"></canvas>'+Ce("ha-placeholder",we("qr",48)+"<p>输入内容后在这里生成二维码</p>")+'</div><div class="wx-pages" hidden>'+Ae("qrBack","back","上一段")+"<span></span>"+Ae("qrNext","next","下一段")+"</div>"+Ce("ha-safe","仅在本机生成。请逐段扫码，看到二维码的人都能读取本段。")+vr(xe("card","album","保存摘记","把当前段保存为山水摘记"),ic("downloadQR","保存二维码")));let U=$t(O,"textarea");U.value=A,U.oninput=()=>It(),U.focus(),It()}function It(U=0){let rt=$t(O,"textarea"),K=$t(O,"canvas");A=rt.value,M=A.trim()?uc(A):[];let yt=M.length>0;I=Math.max(0,Math.min(M.length-1,U));let kt=$t(O,".wx-pages");kt.hidden=M.length<2,$t(kt,"span").textContent="第 "+(I+1)+" 段 / 共 "+M.length+" 段",he(O,"qrBack").disabled=I===0,he(O,"qrNext").disabled=I>=M.length-1,$t(O,".ha-editline>span").textContent=Pd.encode(A).length+" 字节",K.hidden=!yt,he(O,"downloadQR").disabled=he(O,"card").disabled=!yt,$t(O,".ha-placeholder").hidden=yt,$t(O,".ha-placeholder p").textContent="输入或取用草稿后生成二维码",yt&&Q0(M[I],K)}function mt(){let U=Eo[b][1];ht("tips",gt()+Ce("ha-cats",Eo.map(([yt],kt)=>Ue("g"+kt,yt)).join(""))+Ce("ha-rows",U.map(([yt],kt)=>Ue("t"+kt,yt)).join(""))+'<textarea aria-label="可编辑指令" rows="6" spellcheck="false"></textarea>'+Ce("ha-safe","可直接改写。加入草稿后由你决定是否发送。")+vr(xe("copy","copy","复制"),xe("put","plus","加入草稿","加入草稿","ha-primary"))),ci(O,"g"+b,".ha-cats button"),ci(O,"t"+P,".ha-rows button");let rt=$t(O,"textarea"),K=b+"-"+P;rt.value=N[K]??U[P][1],rt.oninput=()=>N[K]=rt.value}function Et(){S&&(x=Math.max(0,Math.ceil((S-Date.now())/1e3)),x||(S=0,v=!1,clearInterval(L),m=!1,ot(),bt("这一段写完了，望望远处吧。")));let U=K=>("0"+K).slice(-2),rt=U(Math.floor(x/60))+":"+U(x%60);if($t(Tt,"em").textContent=rt,$t(Tt,"strong").textContent=S?"专注中":v?"已暂停":x?"专注时光":"已完成",$t(Tt,"small").textContent=S?"轻触管理计时":x?"留给自己的一刻":"望望远处吧",Tt.style.setProperty("--arc",100*(1-x/E)+"%"),he(xt,"timer").querySelector("span").textContent=S||v?rt:"专注",$t(H,".ha-remaining").textContent=S||v?rt:"",c==="timer"){$t(O,".ha-clock").textContent=rt,$t(O,".ha-dial").style.setProperty("--arc",100*(1-x/E)+"%");let K=he(O,"begin"),yt=S?"暂停":v?"继续":"开始专注";K.innerHTML=we(S?"pause":"play")+"<span>"+yt+"</span>",K.setAttribute("aria-label",yt),K.title=yt,ci(O,"minutes"+E/60,".ha-period button")}}function zt(){ht("timer",gt()+'<div class="ha-dial"><div class="ha-clock"></div></div>'+Ce("ha-period",[5,15,25,45].map(U=>Ue("minutes"+U,U+" 分钟")).join(""))+Ce("ha-safe","计时期间可以继续聊天。关闭或重载窗口会结束本次计时。")+vr(xe("zero","reset","重置"),xe("begin","play","开始专注","开始专注","ha-primary"))),Et()}let Ut=!1,At="山高路远，慢慢来。",Yt=0;async function k(){let U=$t(O,".ha-lock");if(!U||!Ut)return;let rt=++Yt,K=new Image;K.src=va[q][1];let yt=he(O,"saveLock");if(yt.disabled=!0,await K.decode(),c!=="wall"||!Ut||rt!==Yt||!U.isConnected)return;let kt=1320,ee=2848;U.width=kt,U.height=ee;let Kt=U.getContext("2d"),Ve=Math.max(kt/K.width,ee/K.height);Kt.drawImage(K,(kt-K.width*Ve)*(q===4?.5:.858),0,K.width*Ve,K.height*Ve);let be=At.trim();if(be){let ln=Kt.createLinearGradient(0,ee*.51,0,ee);ln.addColorStop(0,"#05061300"),ln.addColorStop(.62,"#0a08128a"),ln.addColorStop(1,"#0a060a95"),Kt.fillStyle=ln,Kt.fillRect(0,ee*.51,kt,ee*.49),Kt.fillStyle="#fff",Kt.textBaseline="middle",Kt.textAlign="center",Kt.font='500 64px "Harmonia SC","HarmonyOS Sans SC","Microsoft YaHei",sans-serif';let cn=typeof Intl.Segmenter=="function"?Array.from(new Intl.Segmenter("zh",{granularity:"grapheme"}).segment(be),Rn=>Rn.segment):Array.from(be),Hn=[],Cn="";for(let Rn of cn)Kt.measureText(Cn+Rn).width>1e3&&!/[，。！、；？,.!?]/.test(Rn)&&(Hn.push(Cn),Cn=""),Cn+=Rn;Cn&&Hn.push(Cn),Kt.shadowColor="#10061466",Kt.shadowBlur=13,Kt.shadowOffsetY=3,Hn.forEach((Rn,vo)=>Kt.fillText(Rn,kt*.5,ee*.783+(vo-(Hn.length-1)/2)*103,1100)),Kt.beginPath(),Kt.roundRect(kt/2-30,ee*.783+Hn.length*55+49,60,4,2),Kt.fill()}yt.disabled=!1}function w(){let[U,rt]=va[q];if(Ut){ht("wall",gt()+'<div class="ha-preview ha-signed"><canvas class="ha-lock" aria-label="手机锁屏预览"></canvas></div>'+Ce("ha-period",va.map(([yt],kt)=>Ue("w"+kt,yt)).join(""))+'<input class="ha-sentence" type="text" placeholder="给自己留一句话" aria-label="锁屏寄语" maxlength="28">'+Ce("ha-safe","锁屏签　·　1320 × 2848　·　上方留给系统时钟")+vr(Ue("plain","返回原画"),ic("saveLock","保存锁屏")));let K=$t(O,".ha-sentence");K.value=At,K.oninput=()=>{At=K.value,k()},ci(O,"w"+q,".ha-period button"),k();return}ht("wall",gt()+'<div class="ha-preview"><img alt="'+U+'" src="'+rt+'"></div>'+Ce("ha-period",va.map(([K],yt)=>Ue("w"+yt,K)).join(""))+Ce("ha-safe",q===4?"手机锁屏原画　·　无字版":"电脑桌面原画　·　无字版")+vr(xe("sign","star","写锁屏签"),ic("downloadWall","保存壁纸"))),ci(O,"w"+q,".ha-period button")}function F(){ht("help",'<div class="ha-about"><b>万象之境</b><p>Harmonia · 鸿蒙非凡　/　1.0.0</p></div><p>'+(ya?"本主题使用 HarmonyOS Sans。© 2021 Huawei Device Co., Ltd.":"本构建使用系统字体。")+"</p><p>让 DeepSeek，也有鸿蒙的美。「万象之境」是 Harmonia 为 DeepSeek Harness 打造的首款主题。</p><p>拖动山间时光，预览一日的光线。点击「随本地时间」恢复自动变化，明暗外观可独立切换。</p><p>展品可以拖动、滚轮缩放和双击复位。打开「空间拆解」，点部件名称或直接点展开的零件。可用左右方向键旋转，按 Home 复位。</p><p>"+(t?"这是离线展厅。便笺与灵感卡只在本页使用，真实对话请安装皮肤。":"随行码只处理手动输入或主动取用的草稿。切换明暗会同步 DSH 外观。")+"</p>"+vr(t?Ue("theme","切换明暗"):Ue("system","跟随系统外观"),Ue("close","知道了","ha-primary")))}function z(U){if(U==="room"){ht("room",'<div class="hr-wall-panel"></div>'),Co($t(O,".hr-wall-panel"));return}let rt={detail:tt,qr:Ft,tips:mt,timer:zt,wall:w,help:F}[U];rt&&(rt(),ci(O,U,".ha-subnav button"))}async function V(){if(!f)return;f.stop();let U=f.shot();if(!U)return;let rt=new Image;rt.src=U,await rt.decode();let K=document.createElement("canvas"),yt=K.getContext("2d"),kt=f?.state.s===-1&&f?.state.p>.28;K.width=kt?2560:1500,K.height=kt?1536:2e3;let ee=K.width,Kt=K.height,Ve=r(),be=new Image;be.src=Ve?Mo:bo,await be.decode();let ln=Math.max(ee/be.width,Kt/be.height);yt.drawImage(be,(ee-be.width*ln)*.58,0,be.width*ln,be.height*ln),yt.fillStyle=Ve?"#0c0c14aa":"#f9f4f1ab",yt.fillRect(0,0,ee,Kt);let cn=Math.min(ee*.987/rt.width,Kt*.841/rt.height);yt.shadowColor="#05051d44",yt.shadowOffsetY=34,yt.shadowBlur=42,yt.drawImage(rt,(ee-rt.width*cn)/2,(Kt-rt.height*cn)/2,rt.width*cn,rt.height*cn),yt.shadowColor="transparent",yt.fillStyle=Ve?"#eee":"#33262a",yt.font='600 35px "Segoe UI"',yt.fillText("HARMONIA   1214",64,89),yt.textAlign="right",yt.font='30px "Microsoft YaHei"',yt.fillText((f?.state.s>=0?pa[f.state.s]:"概念手机")+"    /    概念展品",ee-64,88),xa(K.toDataURL("image/png"),"万象之境-取景.png")}let B={tour:$,theme(){t?(e.toggleAttribute("data-ds-dark-theme",!r()),An("night",r()?1:0)):i.toggle(r()?"light":"dark")},system(){i?.toggle("system"),j()},showChip(){l=!l,Wt(),f?.home(l)},pin(){An("default",An("default")==="chip"?"phone":"chip"),Wt(),bt(An("default")==="chip"?"新窗口将展示昇腾":"新窗口将展示手机")},quiet(){m=!m,ot()},unfold:tt,photo:V,reset(){f?.reset()},turn(){f?.turn()},spin(){f?.spinning()},out(){f?.zoom(.8)},in(){f?.zoom(1.25)},jump(){Vt(f.state.s===4?5:f.state.s===5?10:-1)},play(){let{s:U,p:rt,d:K}=f.state;if(f.moving())return f.stop();if(U<0)f.spread(rt>.97?0:1,1900);else{let yt=K>.97?0:1;f.animateDetail(yt)}},prev(){nt(-1)},next(){nt(1)},noteQR(){A=Nt(),z("qr")},take(){let U=Nt();if(!U)return bt("没有可取用的纯文字草稿");if(U.length>12e3)return bt("请分次粘贴，每次最多 12000 个字符");$t(O,"textarea").value=U,It()},clear(){$t(O,"textarea").value="",It()},qrBack(){It(I-1)},qrNext(){It(I+1)},async card(){let U=I,rt=M;if(rt[U])try{let K=await fc(rt[U],U,rt.length,r()?To:So,r());c==="qr"&&rt===M&&xa(K,"山水摘记-"+(U+1)+".png")}catch{bt("本段换行过多或图片不可用，请减少空行后重试")}},downloadQR(){$t(O,"canvas").hidden||xa($t(O,"canvas").toDataURL(),"随行码-"+(I+1)+".png")},sign(){Ut=!0,z("wall")},plain(){Ut=!1,z("wall")},saveLock(){xa($t(O,".ha-lock").toDataURL("image/png"),"万象之境-锁屏签.png")},downloadWall(){let[U,rt]=va[q];xa(rt,U+".webp")},async copy(){let U=$t(O,"textarea");try{await navigator.clipboard.writeText(U.value),bt("指令已复制")}catch{U.select(),bt("已选中，请按 Ctrl + C 复制")}},put(){let U=$t(O,"textarea").value.trim();if(!U)return bt("先写一条指令");if(t){let rt=$t(Lt,"textarea");if(rt.value.length+U.length+2>12e3)return bt("便笺空间不足，请先复制指令");j(),rt.focus(),rt.setSelectionRange(rt.value.length,rt.value.length);let K=(rt.value?`

`:"")+U;document.execCommand("insertText",!1,K)||(rt.value+=K)}else i.put(U)?(j(),h?.querySelector("[data-composer-input]")?.focus({preventScroll:!0}),bt("已加入草稿，Ctrl + Z 可撤销")):bt("草稿含附件或暂时不可编辑，请使用复制")},zero(){clearInterval(L),S=0,x=E,v=m=!1,ot(),Et()},begin(){if(S){clearInterval(L),S=0,v=!0,Et();return}x||(x=E),S=Date.now()+x*1e3,v=!1,m=!0,clearInterval(L),L=setInterval(Et,400),Et(),j(),ot(),(t?$t(Lt,"textarea"):document.querySelector("[data-composer-input]"))?.focus({preventScroll:!0})},close:j};function nt(U){if(f.state.s!==-1)return f.setPartial(Math.max(0,Math.min(1,f.state.d+U*.25)));let rt=Math.max(0,Math.min(xo.length-1,rc(f.state.p)+U));f.spread(xo[rt],550)}function _t(U){let rt=U.target.closest?.("[data-ha]");if(!rt||rt.disabled)return;let K=rt.dataset.ha;if(U.preventDefault(),U.stopPropagation(),K.startsWith("part"))Vt(+K.slice(4));else if(/^c\d$/.test(K))o=+K[1],An("color",o),f?.color(o),ci(H,K,".ha-picker button"),$t(H,".ha-picker span").textContent=ac[o];else if(/^g\d$/.test(K))b=+K[1],P=0,z("tips");else if(/^t\d$/.test(K))P=+K[1],z("tips");else if(/^w\d$/.test(K))q=+K[1],z("wall");else if(K.startsWith("minutes")){if(S||v)return bt("请先重置当前计时");x=E=+K.slice(7)*60,Et()}else B[K]?B[K]():z(K)}for(let U of[H,Lt,O,Tt,xt])U.addEventListener("click",_t);O.addEventListener("cancel",U=>{U.preventDefault(),j()}),O.addEventListener("click",U=>{if(U.target===O){let rt=O.getBoundingClientRect();(U.clientX<rt.left||U.clientX>rt.right||U.clientY<rt.top||U.clientY>rt.bottom)&&j()}});let Rt=U=>{O.open&&U.key==="Escape"&&(U.preventDefault(),U.stopPropagation(),j())};return window.addEventListener("keydown",Rt,!0),e.append(O,dt),t?lt(it):(ft.observe(document.querySelector("#root")||e,{subtree:!0,childList:!0}),St(),i.bind({home:lt,open:z})),()=>{if(!p){y(),p=!0,at(),s(),a(),i?.unbind(),st.disconnect(),ft.disconnect(),pt.disconnect(),clearInterval(L),clearTimeout(W),ct(),window.removeEventListener("keydown",Rt,!0),O.open&&O.close();for(let U of[O,Tt,H,qt,xt,dt,n,it])U.remove();h&&(h.removeAttribute("data-ha-scene"),h.removeAttribute("data-ha-tiny")),e.removeAttribute("data-harmonia")}}}return Vd(ex);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
