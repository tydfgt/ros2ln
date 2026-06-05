# Gazebo 仿真平台 · 历史与演进

> 了解 Gazebo 的前世今生，理解为什么它成为机器人仿真的行业标准。

> 📚 **配套阅读**：
> - 回到动手练习 → [练习文档](练习文档.md)
> - 了解 ROS 发展 → [ROS 发展历程与为什么用 ROS](ROS发展历程与为什么用ROS.md)

---

## 一、Gazebo 是什么？

**Gazebo** 是一个开源的高保真 3D 机器人仿真平台，能够在虚拟世界中精确模拟机器人运动、传感器反馈和物理交互。

简单说：**Gazebo = 物理引擎 + 3D 渲染 + 传感器仿真 + 机器人模型**。不需要真实硬件，就能在电脑里"造"一个机器人和它的工作环境。

```mermaid
graph TD
    A["Gazebo 仿真平台"]
    A --> B["物理引擎<br/>ODE | Bullet | DART | Simbody"]
    A --> C["传感器仿真<br/>LiDAR | 深度相机 | IMU | GPS | 编码器"]
    A --> D["3D 渲染<br/>OGRE 引擎 | 光照 | 阴影 | 纹理"]
    A --> E["机器人模型<br/>URDF/SDF | 关节 | 连杆 | 碰撞"]
    A --> F["与 ROS 通信<br/>话题 | 服务 | 仿真时钟"]
```

---

## 二、发展历程

```mermaid
graph TD
    A["2002<br/>USC 博士生 Nate Koenig 启动<br/>最初叫 Gazebo Classic"]
    A --> B["2009<br/>成为 ROS 官方仿真平台<br/>ROS + Gazebo 黄金组合"]
    B --> C["2012<br/>迁入 Willow Garage"]
    C --> D["2013<br/>迁入 Open Robotics<br/>持续迭代到 Gazebo 11"]
    D --> E["2019<br/>启动 Ignition 项目<br/>全新重写"]
    E --> F["2021<br/>Ignition 更名回 Gazebo<br/>首个新版 LTS"]
    F --> G["2022<br/>Gazebo Fortress LTS<br/>对应 ROS 2 Humble"]
    G --> H["2025<br/>经典版维护模式<br/>新版成主力"]
```

### 2.1 起源：博士课题到开源项目（2002–2009）

| 时间 | 事件 |
|------|------|
| 2002 | 南加州大学（USC）博士生 **Nate Koenig** 开始编写仿真平台，用于机器人算法验证 |
| 2004 | 项目命名为 **Gazebo**（意为"凉亭/观景台"，暗示从中观察机器人世界） |
| 2005 | 首个公开版本发布，仅支持简单的刚体物理 |
| 2009 | **成为 ROS 官方仿真平台**，与 ROS 深度集成，从此 ROS + Gazebo 成为标配 |

> 🎓 学术界驱动：Gazebo 从一开始就是"研究人员为研究人员"开发的，因此在算法验证方面的能力远超商业软件。

### 2.2 ROS 1 时代的黄金组合（2010–2018）

| 版本 | 年份 | 重要特性 |
|------|------|----------|
| Gazebo 1.x | 2012 | 从 ROS 中独立出来，成为独立项目 |
| Gazebo 4.x | 2014 | 大幅改进传感器仿真（激光雷达、相机） |
| Gazebo 7.x | 2016 | 与 ROS Kinetic 配套，成为教学标准 |
| **Gazebo 9.x** | 2018 | 与 ROS Melodic 配套，工业界广泛使用 |
| Gazebo 10.x | 2019 | 性能大幅提升，支持更多机器人模型 |

此时的 Gazebo 被称为 **Gazebo Classic（经典版）**，核心架构：

```
Gazebo Classic
├── Gazebo Server (gzserver)    ← 物理计算 + 传感器仿真（后端）
├── Gazebo Client (gzclient)    ← 3D 渲染界面（前端）
└── ROS 插件                    ← 与 ROS 通信的桥梁
```

### 2.3 经典版的架构问题（为什么又要重写？）

Gazebo Classic 取得了巨大成功，但随着需求增长，一些架构问题变得无法回避：

| 问题 | 描述 | 影响 |
|------|------|------|
| **紧耦合** | 物理引擎、渲染、传感器仿真绑在一起 | 难以替换组件、无法灵活定制 |
| **渲染老旧** | 基于 OGRE 1.x，不支持现代 PBR 材质 | 显示效果落后于游戏引擎 |
| **性能瓶颈** | 单线程架构，大量模型时帧率暴降 | 复杂场景卡顿严重 |
| **ROS 强绑定** | 最初为 ROS 1 设计，难以独立使用 | 限制了非 ROS 用户 |
| **代码债务** | 10 年积累的遗留代码，维护困难 | 改一个 Bug 可能引入三个 |

### 2.4 Ignition 重生（2019–2021）

Open Robotics 决定**从头重写**，项目代号 **Ignition**（点火/重启）：

```
2019  ── Ignition Citadel  ── 首个 LTS 长期支持版
2020  ── Ignition Dome      ── 改进渲染、粒子效果
2021  ── Ignition Edifice   ── 增强物理、水模拟
```

核心变化：

- 🧩 **完全模块化**：物理引擎、渲染、传感器、GUI 全可替换
- 🎮 **现代化渲染**：支持 PBR（物理基础渲染）、HDR、实时光照
- ⚡ **多线程架构**：渲染和物理计算分离，性能大幅提升
- 🌍 **独立于 ROS**：可作为独立仿真器使用，也可与 ROS 1/2 集成

### 2.5 回归 Gazebo 之名（2021–至今）

Ignition 这个名字造成了品牌混淆（很多人以为 Ignition 和 Gazebo 是两个不同项目），2021 年 Open Robotics 决定将 Ignition 更名为 **Gazebo**（版本命名沿用 Ignition 的代号传统）：

| 版本 | 代号 | 发布时间 | 对应 ROS |
|------|------|----------|----------|
| Ignition Citadel → **Gazebo LTS** | 城堡 | 2019 | ROS 2 Foxy |
| Ignition Fortress → **Gazebo LTS** | 堡垒 | 2022 | **ROS 2 Humble** ✅ |
| **Gazebo Garden** | 花园 | 2022 | ROS 2 Humble |
| **Gazebo Harmonic** | 和谐 | 2023 | ROS 2 Iron |

---

## 三、经典版 vs 新版（两代对比）

| 特性 | Gazebo Classic (11) | 新版 Gazebo (Fortress+) |
|------|:---:|:---:|
| 别名 | `gazebo` | `gz sim` |
| 架构 | 单体架构 | 模块化架构 |
| 物理引擎 | ODE（默认） | Bullet / DART / TPE 可选 |
| 渲染引擎 | OGRE 1.x | OGRE 2.x + PBR |
| ROS 集成 | `gazebo_ros_pkgs` | `ros_gz` 桥接 |
| 模型格式 | SDF / URDF | SDF（支持 URDF 转换） |
| 插件系统 | C++ 插件 | C++ + Python 插件 |
| GUI | `gzclient` | Qt + OGRE 2 现代化界面 |
| 性能 | 单线程为主 | 多线程，大幅提升 |
| 上手难度 | ⭐（文档多，示例多） | ⭐⭐（较新，资料相对少） |
| 社区生态 | 🔥 最成熟、最多教程 | 📈 快速成长中 |

---

## 四、我们的选择与学习路径

### 本项目选择：Gazebo Classic 11 + ROS 2 Humble

| 原因 | 说明 |
|------|------|
| 📚 **资料最多** | 网上 90% 的教程都是 Classic 版本 |
| 🔧 **集成最成熟** | `ros-humble-gazebo-ros-pkgs` 开箱即用 |
| 🏭 **工业验证** | 大量工业项目仍在用 Classic |
| 🎓 **学习友好** | 概念更简单，更适合入门 |

### 学习路线

```mermaid
graph LR
    A[Gazebo Classic 11] -->|掌握基础后| B[新版 Gazebo]
    A -->|理解 SDF/URDF| C[机器人建模]
    A -->|理解插件| D[传感器仿真]
    A -->|理解世界文件| E[导航仿真]
    B -->|进阶| F[多机器人集群]
    B -->|进阶| G[高性能仿真]
```

> 💡 **建议**：先用 Classic 11 打好基础（概念是相通的），学到后面如果需要更现代的渲染效果或更好的性能，再切到新版 Gazebo。底层的 SDF 格式、物理原理、插件机制两代是通用的。

---

## 五、Gazebo 与同类软件对比

| 平台 | 类型 | 特点 | ROS 集成 | 适合场景 |
|------|------|------|:---:|------|
| **Gazebo Classic** | 开源 | 资料最多，社区最大 | ✅✅✅ | 学习入门、学术研究 |
| **新版 Gazebo** | 开源 | 现代化、高性能 | ✅✅ | 工业级仿真 |
| **Isaac Sim (NVIDIA)** | 部分开源 | 光线追踪、AI 训练 | ✅ | 强化学习、视觉算法 |
| **Webots** | 开源 | 跨平台，Python 友好 | ✅✅ | 快速原型、教育 |
| **CoppeliaSim (V-REP)** | 商用/教育免费 | 功能最全，界面友好 | ✅✅ | 工业项目、复杂仿真 |
| **MuJoCo** | 开源（Google） | 速度快，强化学习首选 | 🔗 间接 | AI 训练、灵活关节 |
| **PyBullet** | 开源 | 纯 Python，轻量 | 🔗 间接 | 快速验证算法 |

> 结论：**Gazebo Classic 是 ROS 学习者的最佳起点**，其他平台按需进阶。

---

## 六、版本号与命令速查

由于 Gazebo 经历了两次改名，你可能会看到这些命令混用：

| 命令 | 含义 | 出现场景 |
|------|------|----------|
| `gazebo` | 启动 Gazebo Classic | **我们用的** ✅ |
| `gz sim` | 启动新版 Gazebo | 新版教材 |
| `gzserver` | Classic 的后端（无 GUI 模式） | 服务器/CI 中 |
| `gzclient` | Classic 的前端（仅 GUI） | 远程连接时 |
| `ign gazebo` | Ignition 时期命令 | 老版文档（已废弃） |

本项目只需记住：`gazebo --verbose` 即可。

---

> 📅 创建日期：2026-06-05
>
> 🔜 下一步：回到 [练习文档](练习文档.md) 练习三 —— 安装并验证 Gazebo
