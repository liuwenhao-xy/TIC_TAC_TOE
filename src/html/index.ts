
export const index_html = `
<!-- 游戏面板（棋盘） -->
<div id="bord" class="game-board x">
  <div class="row">
    <div class="cell"></div>
    <div class="cell"></div>
    <div class="cell"></div>
  </div>
  <div class="row">
    <div class="cell"></div>
    <div class="cell"></div>
    <div class="cell"></div>
  </div>
  <div class="row">
    <div class="cell"></div>
    <div class="cell"></div>
    <div class="cell"></div>
  </div>

</div>



<!-- 游戏获胜信息面板 -->
<div id="message" class="game-message">
  <p id="winner">X赢了!</p >
  <button id="restart">重新开始</button>
</div>
`