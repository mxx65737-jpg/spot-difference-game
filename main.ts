// 牡丹沪礼 · 国潮找茬 — make.fun entry program (Node.js 22.18+)
// Run: node main.ts   (writes /output/entry.txt when writable, always prints)
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY: string = `牡丹沪礼·国潮找茬 (Spot the Difference)
原创国潮插画找茬游戏，单文件 index.html，桌面浏览器离线可玩，无需联网、无外部素材。
三关：牡丹街（老上海街景、绅士兔、牡丹、灯笼）/ 牡丹庭院（亭台、黄鹂、锦鲤）/ 甜心糖果铺（糖罐、棒棒糖）。
每关两张近似插画并排，各藏7处差异：变色、消失、移位、文字与时间变化。
玩法：点击任意一张图的不同之处，金圈同时标记两图；顶部实时显示剩余差异、已找到、用时、得分、点错数；进度圆点同步点亮。
计分：点对+100，点错-10并抖动提示，提示按钮-30并以绿圈闪烁一处未找到差异，过关按用时给时间奖励，三关总分累计。
音效为WebAudio合成可开关；响应式布局，手机亦可玩。全部场景由代码内SVG元件原创绘制（牡丹、灯笼、绅士兔、黄鹂、锦鲤、糖罐），MIT许可。
打开 index.html 即可开始；截图见 screenshots/。`;

console.log(ENTRY);
try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", ENTRY, "utf8");
} catch {
  // Local run without /output permission: printed entry above is the deliverable.
}
