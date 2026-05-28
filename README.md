# 🚗 ROS2 小车驱动 — 电气工程师学习路线

> 面向电气工程师的 ROS2 实战课程，从零基础到能独立驱动小车。
>
> 📅 创建日期：2026-05-28
> 🔗 远程仓库：https://gitee.com/tydfgt/ros2learning

---

## 🖥️ 双平台开发环境

| 项目 | x86 (当前机器) | ARM (另一台机器) |
|------|----------------|------------------|
| 操作系统 | Ubuntu 22.04 LTS (x86_64) | Ubuntu 22.04 LTS (ARM64) |
| ROS2 发行版 | **Humble Hawksbill** (LTS) | **Humble Hawksbill** (LTS) |
| Python 版本 | 3.10.12 | 3.10.12 |
| 架构 | x86_64 (PC/虚拟机) | aarch64 (树莓派/Jetson) |
| 工作空间 | `~/ros2_ws`（待创建） | `~/ros2_ws`（待创建） |
| 当前状态 | ✅ 当前在此操作 | ⬜ 交替切换 |

---

## 📋 课程总览

| 章节 | 主题 | 预计学时 | 核心技能 |
|------|------|----------|----------|
| [00](00-environment-setup/) | 基础环境搭建 | 4h | ROS2安装确认、工作空间、colcon构建 |
| [01](01-ros2-core-concepts/) | ROS2核心概念 | 6h | 节点/话题/服务/动作、DDS通信 |
| [02](02-tools-and-debugging/) | 常用工具与调试 | 4h | rqt、rviz2、ros2 bag、launch文件 |
| [03](03-robot-modeling-and-simulation/) | 机器人建模与仿真 | 6h | URDF/Xacro、Gazebo仿真 |
| [04](04-sensors-and-data-acquisition/) | 传感器与数据采集 | 6h | 激光雷达/IMU/编码器ROS2驱动 |
| [05](05-motor-drive-and-control/) | 电机驱动与控制 | 8h | 差速驱动、PID控制、PWM/串口通信 |
| [06](06-navigation-and-path-planning/) | 导航与路径规划 | 8h | Navigation2、SLAM、路径规划 |
| [07](07-integrated-project-robot-car/) | 综合项目-小车实战 | 10h+ | 全栈集成、实车调试、参数调优 |

---

## 🎯 学习目标

完成本课程后，你将能够：
- ✅ 独立搭建 ROS2 开发环境
- ✅ 理解 ROS2 的通信机制（话题/服务/动作）
- ✅ 在 Gazebo 中仿真自己的机器人模型
- ✅ 编写传感器驱动节点（激光雷达、IMU、编码器）
- ✅ 实现差速小车的底层电机控制
- ✅ 使用 Navigation2 实现自主导航
- ✅ 将整套系统部署到真实小车上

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

## 🏗️ 推荐硬件架构

```
┌─────────────────────────────────────────────┐
│              上位机 (Raspberry Pi)            │
│  ┌──────────────────────────────────────┐   │
│  │        ROS2 Humble (Ubuntu)          │   │
│  │  • 传感器驱动  • 导航算法  • 决策层   │   │
│  └──────────────┬───────────────────────┘   │
│                 │ USB/串口                    │
└─────────────────┼───────────────────────────┘
                  │
┌─────────────────┼───────────────────────────┐
│    下位机 (STM32/Arduino)                    │
│  ┌──────────────┴───────────────────────┐   │
│  │       电机驱动 & 传感器采集            │   │
│  │  • PWM控制  • 编码器读取  • PID闭环   │   │
│  └──────────────────────────────────────┘   │
└─────────────────────────────────────────────┘
```

作为电气工程师，你的优势在于对**底层硬件、电机驱动、信号采集**的理解。ROS2 负责上层通信与算法，你需要重点掌握的是**软硬件之间的桥梁**——即如何将硬件数据接入 ROS2 的话题/服务体系中。

---

## 🔧 推荐硬件

| 部件 | 型号推荐 | 用途 |
|------|----------|------|
| 小车底盘 | Yahboom / Waveshare 差速底盘 | 平台基础 |
| 上位机 | Raspberry Pi 4B/5 (已有 ARM64) | 运行 ROS2 |
| 下位机 | STM32F103 / Arduino Mega | 电机/传感器底层 |
| 激光雷达 | RPLIDAR A1/A2 或 LD19 | 建图导航 |
| IMU | MPU6050 / MPU9250 / ICM-20948 | 姿态感知 |
| 电机驱动 | TB6612 / L298N / ODrive | 电机功率驱动 |
| 编码器 | 霍尔编码器（通常随底盘附带） | 里程计 |

## 📦 软件版本（本机已确认）

| 软件 | 版本 | 状态 |
|------|------|------|
| Ubuntu | 22.04 LTS (Jammy) | ✅ 已安装 |
| ROS2 | Humble Hawksbill | ✅ 已安装 |
| Python | 3.10.12 | ✅ 已安装 |
| Gazebo | 待安装 | ⬜ 待安装 |
| colcon | 待确认 | ⬜ 待确认 |

---

## 📂 目录结构（arm / x86 双平台）

```
ros2/
├── README.md                      ← 你在这里（总文档）
├── 00-environment-setup/
│   ├── README.md                  ← 章节说明（平台差异）
│   ├── arm/                       ← 树莓派/Jetson 实车部署笔记
│   └── x86/                       ← PC/虚拟机 开发仿真笔记
├── 01-ros2-core-concepts/
│   ├── README.md
│   ├── arm/                       ← 实车验证概念
│   └── x86/                       ← PC 上跑示例 + 可视化
├── 02-tools-and-debugging/
│   ├── README.md
│   ├── arm/                       ← 命令行工具为主
│   └── x86/                       ← 完整 GUI 工具链
├── 03-robot-modeling-and-simulation/
│   ├── README.md
│   ├── arm/                       ← 模型文件 + 轻量仿真
│   └── x86/                       ← Gazebo 完整仿真
├── 04-sensors-and-data-acquisition/
│   ├── README.md
│   ├── arm/                       ← 直连硬件 GPIO/I2C/SPI
│   └── x86/                       ← 仿真传感器 + 数据回放
├── 05-motor-drive-and-control/
│   ├── README.md
│   ├── arm/                       ← 真实电机 PWM/串口控制
│   └── x86/                       ← Gazebo 仿真驱动
├── 06-navigation-and-path-planning/
│   ├── README.md
│   ├── arm/                       ← 实车 Nav2 部署
│   └── x86/                       ← Gazebo 仿真验证
└── 07-integrated-project-robot-car/
    ├── README.md
    ├── arm/                       ← 实车集成部署笔记
    └── x86/                       ← 开发调试笔记
```

### 🧭 学习策略
- **x86 先跑通**：仿真环境下快速迭代，代码写好后 → arm 部署
- **arm 验真实**：连接硬件传感器和电机，验证实际效果
- **双向同步**：代码在两个平台通用，只需注意硬件接口差异

---

## 🚀 快速开始

```bash
# 1. 确认 ROS2 环境已 source（每次新终端都要执行）
source /opt/ros/humble/setup.bash

# 2. 将 source 命令写入 ~/.bashrc，自动生效
echo "source /opt/ros/humble/setup.bash" >> ~/.bashrc
echo "source ~/ros2_ws/install/setup.bash" >> ~/.bashrc

# 3. 验证
ros2 run demo_nodes_cpp talker
```

---

> 💡 **学习建议**: 按照章节编号顺序学习，每个子文件夹中的 README 是该章节的详细内容。建议边学边写代码，每个章节至少完成一个可运行的示例。
>
> 🔗 **Gitee 仓库**: [https://gitee.com/tydfgt/ros2learning](https://gitee.com/tydfgt/ros2learning)
