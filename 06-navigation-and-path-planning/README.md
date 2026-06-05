# 06 - 导航与路径规划

> Navigation2 框架 — 在 Gazebo 中让小车自主移动

## 📝 学习内容

- [ ] Navigation2 架构概览
- [ ] 地图服务（map_server）
- [ ] 定位：AMCL 自适应蒙特卡洛定位
- [ ] 全局路径规划（Planner）
- [ ] 局部路径规划（Controller）
- [ ] 行为树（Behavior Tree）
- [ ] SLAM 建图（slam_toolbox）

## 💡 仿真导航要点

- 先在 Gazebo 中跑通完整的 Nav2 仿真流程，再调整参数
- slam_toolbox 可以在仿真中实时建图，无需真实传感器
- AMCL 需要激光雷达数据和里程计 — 都由 Gazebo 插件提供
- 在 rviz2 中可视化全局/局部代价地图和规划路径，直观调试
- Nav2 参数可在 YAML 文件中调整，仿真中可以大胆试探极端值

> 📌 学习笔记将在此记录...
