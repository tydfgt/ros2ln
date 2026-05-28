# 02 - Tools and Debugging

> rqt、rviz2、ros2 bag、launch — 开发调试必备工具

## �️ 双平台说明

| 平台 | 用途 | 笔记目录 |
|------|------|----------|
| [arm/](arm/) | 命令行调试为主（无头模式） | 轻量级工具 |
| [x86/](x86/) | 完整 GUI 工具链 + 可视化 | rviz2 / rqt 全功能 |

## 📝 学习内容

- [ ] ros2 CLI 命令行工具（topic/list/echo/pub 等）
- [ ] rqt_graph：可视化节点-话题关系图
- [ ] rqt_plot：实时数据绘图
- [ ] rviz2：3D 可视化工具
- [ ] ros2 bag：数据录制与回放
- [ ] launch 文件：批量启动节点

### 平台差异要点
- **ARM 无屏幕**时可 SSH + X11 转发到 x86 显示 rviz2
- **x86** 优先使用图形工具调试，ARM 侧重命令行工具

> 📌 学习笔记将在此记录...
