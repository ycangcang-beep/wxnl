const TEXTS = [
  "小马我想你了",
  "小马别焦虑",
  "小马笑一个",
  "小马要早点休息",
  "天冷要加衣",
  "小马你超棒！",
  "小马今天开心吗",
  "一切顺顺利利",
  "小马好好爱自己",
  "小马加油！",
  "小马的烦恼都消失",
  "多喝水哦",
  "小马要保持好心情",
  "知行合一",
  "一切会好的",
  "小马要自信哦",
  "小马你很特别",
  "小马不准熬夜",
  "摸鱼快乐~",
  "期待见面"
];

const COLORS = [
  "#9ed8ff",
  "#b8f0b2",
  "#efc1f3",
  "#f9e7be",
  "#8ce9d8",
  "#ffd4a8",
  "#d4f4c8",
  "#d6d2ff",
  "#ffccb7",
  "#c7f3ef"
];

const TITLES = ["阿颜~", "阿颜提示~", "嘿嘿~", "收到~", "窗口~"];

const mainWindow = document.getElementById("main-window");
const startBtn = document.getElementById("start-btn");
const layer = document.getElementById("window-layer");

const WINDOW_WIDTH_MIN = 180;
const WINDOW_WIDTH_MAX = 260;
const WINDOW_HEIGHT_MIN = 68;
const WINDOW_HEIGHT_MAX = 92;

const TOTAL_WINDOWS = 520;
const INTERVAL_MS = 13;

let zCounter = 20;

function randomItem(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randomBetween(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function createWindow() {
  const win = document.createElement("div");
  win.className = "window burst-window";

  const width = randomBetween(WINDOW_WIDTH_MIN, WINDOW_WIDTH_MAX);
  const height = randomBetween(WINDOW_HEIGHT_MIN, WINDOW_HEIGHT_MAX);

  const titleBar = document.createElement("div");
  titleBar.className = "title-bar";

  const titleLeft = document.createElement("div");
  titleLeft.className = "title-left";

  const icon = document.createElement("span");
  icon.className = "title-icon";

  const titleText = document.createElement("span");
  titleText.className = "title-text";
  titleText.textContent = randomItem(TITLES);

  titleLeft.appendChild(icon);
  titleLeft.appendChild(titleText);

  const titleButtons = document.createElement("div");
  titleButtons.className = "title-buttons";
  titleButtons.innerHTML = `
    <span class="tb-btn">—</span>
    <span class="tb-btn">□</span>
    <span class="tb-btn">×</span>
  `;

  titleBar.appendChild(titleLeft);
  titleBar.appendChild(titleButtons);

  const body = document.createElement("div");
  body.className = "window-body";
  body.textContent = randomItem(TEXTS);
  body.style.background = randomItem(COLORS);
  body.style.minHeight = `${height}px`;

  win.appendChild(titleBar);
  win.appendChild(body);

  win.style.width = `${width}px`;

  const maxX = window.innerWidth - width;
  const maxY = window.innerHeight - (height + 28);

  const x = Math.max(0, Math.random() * maxX);
  const y = Math.max(0, Math.random() * maxY);

  win.style.left = `${x}px`;
  win.style.top = `${y}px`;
  win.style.zIndex = zCounter++;

  layer.appendChild(win);
}

function startBurst() {
  let count = 0;

  const timer = setInterval(() => {
    createWindow();
    count++;

    if (count >= TOTAL_WINDOWS) {
      clearInterval(timer);
    }
  }, INTERVAL_MS);
}

startBtn.addEventListener("click", () => {
  mainWindow.classList.add("hide");

  setTimeout(() => {
    mainWindow.style.display = "none";
    startBurst();
  }, 450);
});