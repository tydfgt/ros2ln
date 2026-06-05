# 03 - 机器人建模与仿真

> URDF/Xacro 机器人模型 + Gazebo 物理仿真

## 📝 学习内容

- [ ] URDF：统一机器人描述格式
- [ ] Xacro：URDF 的宏增强版
- [ ] 两轮差速小车建模
- [ ] Gazebo 仿真环境搭建
- [ ] 在 Gazebo 中加载自己的机器人
- [ ] 仿真中的传感器插件（LiDAR、Camera、IMU）

## 💡 建模要点

- URDF 描述机器人的几何形状、质量、关节、碰撞体积
- Xacro 用宏和变量减少重复代码，复杂的机器人模型推荐用 Xacro
- Gazebo 需要额外的 `<gazebo>` 标签来定义仿真属性（摩擦力、阻尼等）
- 模型文件做好后在 Gazebo 中 spawn，用 rviz2 对比可视化

> 📌 学习笔记将在此记录...
