# 🤖 ROS2 机器人仿真 — 电气工程师学习路线

> 面向电气工程师的 ROS2 + Gazebo 仿真课程，从零基础到能独立在仿真环境中驱动机器人。
>
> 📅 创建日期：2026-05-28
> 🔗 远程仓库：https://gitee.com/tydfgt/ros2learning

---

## 🖥️ 开发环境

| 项目 | 配置 |
|------|------|
| 操作系统 | Ubuntu 22.04 LTS (x86_64) |
| ROS2 发行版 | **Humble Hawksbill** (LTS) |
| Python 版本 | 3.10.12 |
| 仿真平台 | Gazebo Classic / Ignition |
| 工作空间 | `~/ros2_ws` |

---

## 📋 课程总览

| 章节 | 主题 | 预计学时 | 核心技能 |
|------|------|----------|----------|
| [00](00-environment-setup/) | 基础环境搭建 | 4h | ROS2安装确认、工作空间、colcon构建、Gazebo安装 |
| [01](01-ros2-core-concepts/) | ROS2核心概念 | 6h | 节点/话题/服务/动作、DDS通信 |
| [02](02-tools-and-debugging/) | 常用工具与调试 | 4h | rqt、rviz2、ros2 bag、launch文件 |
| [03](03-robot-modeling-and-simulation/) | 机器人建模与仿真 | 6h | URDF/Xacro、Gazebo仿真 |
| [04](04-sensors-and-data-acquisition/) | 传感器与数据采集 | 6h | Gazebo传感器插件、激光雷达/IMU/编码器数据 |
| [05](05-motor-drive-and-control/) | 电机驱动与控制 | 8h | 差速驱动、PID控制、ros2_control |
| [06](06-navigation-and-path-planning/) | 导航与路径规划 | 8h | Navigation2、SLAM、路径规划 |
| [07](07-integrated-project-robot-car/) | 综合项目-小车实战 | 10h+ | 仿真环境全栈集成、参数调优 |

---

## 🎯 学习目标

完成本课程后，你将能够：
- ✅ 独立搭建 ROS2 + Gazebo 仿真开发环境
- ✅ 理解 ROS2 的通信机制（话题/服务/动作）
- ✅ 在 Gazebo 中创建并仿真自己的机器人模型
- ✅ 使用 Gazebo 传感器插件（激光雷达、IMU、相机、编码器）
- ✅ 实现差速小车的运动控制与 PID 调速
- ✅ 使用 Navigation2 在仿真中实现自主导航
- ✅ 在 Gazebo 中完成完整的机器人仿真项目

---

## 🗺️ 学习路线图

```mermaid
graph TD
    A[00-environment-setup] --> B[01-ros2-core-concepts]
    B --> C[02-tools-and-debugging]
    B --> D[03-robot-modeling-and-simulation]
    D --> E[04-sensors-and-data-acquisition]
    E --> F[05-motor-drive-and-control]
    C --> F
    F --> G[06-navigation-and-path-planning]
    G --> H[07-integrated-project-robot-car]

    style A fill:#4CAF50,color:#fff
    style H fill:#FF5722,color:#fff
```

## 🏗️ 系统架构（Gazebo 仿真环境）

```
┌──────────────────────────────────────────────────────┐
│                  Gazebo 仿真环境                       │
│                                                      │
│  ┌──────────┐   /cmd_vel    ┌──────────────────────┐ │
│  │ 遥控节点  │──────────────▶│   diff_drive_controller│ │
│  │(键盘/手柄)│              │   (差速驱动插件)       │ │
│  └──────────┘              └──────────┬───────────┘ │
│                                       │              │
│  ┌──────────┐              ┌──────────▼───────────┐ │
│  │ 激光雷达  │              │     机器人模型         │ │
│  │ Gazebo插件│              │  (URDF/Xacro 描述)    │ │
│  └────┬─────┘              └──────────┬───────────┘ │
│       │ /scan                         │              │
│       ▼                              ▼              │
│  ┌──────────┐              ┌──────────────────────┐ │
│  │  Nav2    │              │  IMU / 编码器         │ │
│  │  导航栈  │              │  Gazebo 插件          │ │
│  └──────────┘              └──────────────────────┘ │
│                                                      │
│  ┌──────────────────────────────────────────────┐    │
│  │            rviz2 可视化 & 调试                 │    │
│  └──────────────────────────────────────────────┘    │
└──────────────────────────────────────────────────────┘
```

作为电气工程师，你的优势在于对**控制理论、信号处理、电机模型**的理解。在仿真环境中，你可以专注于算法和控制逻辑，无需担心硬件损坏或接线问题 — 验证通过后再迁移到真实硬件。

---

## 📦 软件版本（本机已确认）

| 软件 | 版本 | 状态 |
|------|------|------|
| Ubuntu | 22.04 LTS (Jammy) | ✅ 已安装 |
| ROS2 | Humble Hawksbill | ✅ 已安装 |
| Python | 3.10.12 | ✅ 已安装 |
| Gazebo | 待安装 | ⬜ 待安装 |
| colcon | 待确认 | ⬜ 待确认 |

---

## 📂 目录结构

```
ros2learning/
├── README.md                      ← 你在这里（总文档）
├── index.html                     ← Gitee Pages 首页
├── 00-environment-setup/          ← 环境搭建笔记
├── 01-ros2-core-concepts/         ← 核心概念笔记
├── 02-tools-and-debugging/        ← 调试工具笔记
├── 03-robot-modeling-and-simulation/ ← 建模与仿真笔记
├── 04-sensors-and-data-acquisition/ ← 传感器数据采集笔记
├── 05-motor-drive-and-control/    ← 电机驱动控制笔记
├── 06-navigation-and-path-planning/ ← 导航规划笔记
└── 07-integrated-project-robot-car/ ← 综合项目笔记
```

---

## 🚀 快速开始

```bash
# 1. 确认 ROS2 环境已 source（每次新终端都要执行）
source /opt/ros/humble/setup.bash

# 2. 将 source 命令写入 ~/.bashrc，自动生效
echo "source /opt/ros/humble/setup.bash" >> ~/.bashrc
echo "source ~/ros2_ws/install/setup.bash" >> ~/.bashrc

# 3. 验证 ROS2
ros2 run demo_nodes_cpp talker

# 4. 安装 Gazebo（如未安装）
sudo apt install ros-humble-gazebo-ros-pkgs

# 5. 启动 Gazebo + ROS2 集成测试
ros2 launch gazebo_ros gazebo.launch.py
```

---

> 💡 **学习建议**: 按照章节编号顺序学习，每个章节的 README 是该章节的详细内容。建议边学边写代码，在 Gazebo 中跑通每个示例后再进入下一章。
>
> 🔗 **Gitee 仓库**: [https://gitee.com/tydfgt/ros2learning](https://gitee.com/tydfgt/ros2learning)
