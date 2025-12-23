// 玩家枚举
export enum Player {
  X = 'x',
  O = 'o'
}

// 判赢数组
export const winsArr = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],  // 横
  [0, 3, 6], [1, 4, 7], [2, 5, 8],  // 竖
  [0, 4, 8], [2, 4, 6]	            // 斜
]

// 封装 hasClass 函数:判断 DOM 元素是否包含某个类名
export const hasClass = (el: Element, name: string): boolean => {
  return el.classList.contains(name)
}

// 封装判赢函数 - 使用箭头函数
export const checkWin = (cells: NodeListOf<Element>, player: Player): boolean => {
  return winsArr.some((item) => {
    const cellIndex1 = item[0]
    const cellIndex2 = item[1]
    const cellIndex3 = item[2]

    if (
      hasClass(cells[cellIndex1], player) &&
      hasClass(cells[cellIndex2], player) &&
      hasClass(cells[cellIndex3], player)
    ) {
      return true
    }
    return false
  })
}