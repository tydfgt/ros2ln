# 03 - Robot Modeling and Simulation

> URDF/Xacro 机器人模型 + Gazebo 物理仿真

## �️ 双平台说明

| 平台 | 用途 | 笔记目录 |
|------|------|----------|
| [arm/](arm/) | 模型编写 + 轻量仿真（Webots 等） | 模型文件 + 交叉编译 |
| [x86/](x86/) | 完整 Gazebo 仿真 | URDF + Gazebo + 传感器插件 |

## 📝 学习内容

- [ ] URDF：统一机器人描述格式
- [ ] Xacro：URDF 的宏增强版
- [ ] 两轮差速小车建模
- [ ] Gazebo 仿真环境搭建
- [ ] 在 Gazebo 中加载自己的机器人
- [ ] 仿真中的传感器插件（LiDAR、Camera、IMU）

### 平台差异要点
- **x86** 优先：Gazebo 对 ARM 支持较差，仿真主要在 x86 上做
- **ARM** 可选：Webots 对 ARM 支持较好，或直接用 ROS2 + rviz2 做可视化
- 模型文件（URDF/Xacro）两个平台通用

> 📌 学习笔记将在此记录...
