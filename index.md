# 🤖 ROS2 机器人仿真 — 电气工程师学习路线

> 面向电气工程师的 ROS2 + Gazebo 仿真课程，从零基础到能独立在仿真环境中驱动机器人。

---

## 🖥️ 开发环境

| 项目 | 详情 |
|------|------|
| 操作系统 | Ubuntu 22.04 LTS (Jammy) |
| ROS2 | Humble Hawksbill (LTS) |
| Python | 3.10.12 |
| 仿真平台 | Gazebo Classic 11 |

---

## 📋 课程总览

| 章节 | 主题 | 核心技能 |
|------|------|----------|
| [00 基础环境搭建](00-environment-setup/练习文档.md) | 环境搭建 | ROS2 安装、工作空间、Gazebo |
| [01 ROS2 核心概念](01-ros2-core-concepts/README.md) | 核心概念 | 节点/话题/服务/动作 |
| [02 常用工具与调试](02-tools-and-debugging/README.md) | 工具调试 | rqt、rviz2、ros2 bag |
| [03 机器人建模与仿真](03-robot-modeling-and-simulation/README.md) | 建模仿真 | URDF/Xacro、Gazebo |
| [04 传感器与数据采集](04-sensors-and-data-acquisition/README.md) | 传感器 | Gazebo 传感器插件 |
| [05 电机驱动与控制](05-motor-drive-and-control/README.md) | 驱动控制 | 差速驱动、PID |
| [06 导航与路径规划](06-navigation-and-path-planning/README.md) | 导航规划 | Navigation2、SLAM |
| [07 综合项目-小车实战](07-integrated-project-robot-car/README.md) | 综合实战 | 全栈集成 |

---

## 🚀 快速开始

```bash
# 确认 ROS2 环境
echo $ROS_DISTRO   # 应输出 humble

# 进入课程第一章
cd 00-environment-setup/

# 开始练习
cat 练习文档.md
```
