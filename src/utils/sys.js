/**
 * 禁用快捷键F5
 */
export const forbiddenF5 = () => {
  // 禁用F5
  if (import.meta.env.MODE === "development") return;
  document.addEventListener("keydown", function (event) {
    // 检测是否按下 F5（keyCode 116）
    if (event.keyCode === 116) {
      event.preventDefault(); // 阻止 F5 的默认刷新行为
    }
  });
};
