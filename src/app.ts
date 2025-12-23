

import { checkWin, Player } from "./utils/check.ts"
import { index_html } from "./html/index.ts"
import { playWinAnimation } from "./utils/playWinAnimation.ts"

//定义全局状态接口
interface GlobalInfo {
  steps: number;
  currentPlayer: Player;
  cells: string[];
}

// 初始化全局状态
(globalThis as any).GlobalInfo = {
  steps: 0,
  currentPlayer: Player.X,
  cells: Array(9).fill('')
};

//获取全局状态
const getGlobalInfo = (): GlobalInfo => (globalThis as any).GlobalInfo;


// 初始化页面
const document_app = document.getElementById("app") as HTMLElement;
document_app.innerHTML = index_html

// 绑定点击事件
const cellElements = document.querySelectorAll<HTMLElement>('.cell');
const restartBtn = document.getElementById('restart') as unknown as  HTMLButtonElement;
const message = document.getElementById('message') as unknown as HTMLDivElement;
const winner = document.getElementById('winner') as unknown as HTMLParagraphElement;
const gameBord = document.getElementById('bord') as unknown as HTMLDivElement;

// 更新棋盘提示
function updateBoardHint(): void {
  const { currentPlayer } = getGlobalInfo();
  gameBord?.classList.remove(Player.X, Player.O);
  gameBord?.classList.add(currentPlayer);
}


// 处理单元格点击
function handleCellClick(event: Event): void {
  const target = event.target as HTMLElement;
  const globalInfo = getGlobalInfo();
  
  // 如果单元格已经有内容或者是游戏结束，直接返回
  if (target.classList.contains(Player.X) || 
      target.classList.contains(Player.O) || 
      message.style.display === 'block') {
    return;
  }

  // 添加当前玩家的类名
  target.classList.add(globalInfo.currentPlayer);
  
  // 更新全局状态
  const index = Array.from(cellElements).indexOf(target);
  globalInfo.cells[index] = globalInfo.currentPlayer;
  globalInfo.steps++;

  // 执行获胜检测
  const isWin = checkWin(cellElements, globalInfo.currentPlayer);
  if (isWin) {
    message.style.display = 'block';
    winner.innerText = `${globalInfo.currentPlayer.toUpperCase()} 赢了！`;
    playWinAnimation();  // ✅ 播放动画
    return;
  }

  // 判断平局
  if (globalInfo.steps === 9) {
    message.style.display = 'block';
    winner.innerText = '平局';
    return;
  }



  // 切换玩家
  globalInfo.currentPlayer = globalInfo.currentPlayer === Player.X ? Player.O : Player.X;
  updateBoardHint();
}

// 重新开始游戏
function restartGame(): void {
  const globalInfo = getGlobalInfo();
  
  // 隐藏获胜信息面板
  message.style.display = 'none';
  
  // 重置全局状态
  globalInfo.steps = 0;
  globalInfo.currentPlayer = Player.X;
  globalInfo.cells = Array(9).fill('');
  
  // 重置棋盘提示
  updateBoardHint();
  
  // 清空棋盘
  cellElements.forEach((cell: HTMLElement) => {
    cell.classList.remove(Player.X, Player.O);
  });
}

// 初始化事件绑定
function initEventListeners(): void {
  // 给单元格绑定点击事件
  cellElements.forEach((item: HTMLElement) => {
    item.addEventListener('click', handleCellClick);
  });

  // 绑定重新开始按钮事件
  restartBtn.addEventListener('click', restartGame);
}

// 初始化游戏
function initGame(): void {
  initEventListeners();
  updateBoardHint();
  console.log("游戏初始化完成!");
}

// 当DOM加载完成后初始化游戏
document.addEventListener('DOMContentLoaded', initGame);


// //动画纸屑效果
// confetti();
// // do this for 100 seconds
// var duration = 100 * 1000;
// var end = Date.now() + duration;

// (function frame() {
//   // launch a few confetti from the left edge
//   confetti({
//     particleCount: 7,
//     angle: 60,
//     spread: 55,
//     origin: { x: 0 }
//   });
//   // and launch a few from the right edge
//   confetti({
//     particleCount: 7,
//     angle: 120,
//     spread: 55,
//     origin: { x: 1 }
//   });

//   // keep going until we are out of time
//   if (Date.now() < end) {
//     requestAnimationFrame(frame);
//   }
// }());