// 在导航栏显示北京时间
document.addEventListener("DOMContentLoaded", function () {
  function updateTime() {
    const now = new Date();
    const options = {
      timeZone: "Asia/Shanghai",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    };
    const beijingTime = now.toLocaleString("zh-CN", options);

    let el = document.getElementById("beijing-time");
    if (!el) {
      // 在顶部导航栏右侧插入时间
      const header = document.querySelector(".md-header__inner");
      if (header) {
        el = document.createElement("div");
        el.id = "beijing-time";
        el.style.cssText =
          "margin-left:auto;margin-right:0.6rem;font-size:0.8rem;white-space:nowrap;opacity:0.85;";
        header.appendChild(el);
      }
    }
    if (el) {
      el.textContent = "🕐 北京时间 " + beijingTime;
    }
  }
  updateTime();
  setInterval(updateTime, 1000);
});
