// playWinAnimation.ts

/** 播放获胜彩带动画（持续 30 秒） */
export function playWinAnimation(): void {
  const duration = 30 * 1000;
  const end = Date.now() + duration;

  (function frame() {
    // 左侧发射
    (window as any).confetti({
      particleCount: 7,
      angle: 60,
      spread: 55,
      origin: { x: 0 }
    });
    // 右侧发射
    (window as any).confetti({
      particleCount: 7,
      angle: 120,
      spread: 55,
      origin: { x: 1 }
    });

    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  })();
}
