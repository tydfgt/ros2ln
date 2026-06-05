# 00 - 基础环境搭建

> 确认 ROS2 环境、安装 Gazebo、创建工作空间、理解 colcon 构建系统

## 📝 学习内容

- [ ] 确认 ROS2 Humble 安装完整性
- [ ] source 环境变量原理
- [ ] 安装 Gazebo 仿真环境
- [ ] 下载 AGV 和工业机械臂仿真模型
- [ ] 创建 ros2_ws 工作空间
- [ ] colcon build 构建流程
- [ ] package 的创建与结构
- [ ] 在 Gazebo 中运行第一个仿真场景

## 🖥️ 当前环境状态

| 项目 | 状态 |
|------|:---:|
| ROS2 Humble | ✅ 已安装并 source |
| Gazebo Classic 11 | ✅ 已安装并验证 |
| `~/.bashrc` 自动 source | ✅ 已配置 |
| Gazebo 模型路径 | ✅ `GAZEBO_MODEL_PATH` 已设置 |

### 已安装的仿真模型

| 类别 | 模型 | 安装方式 |
|------|------|:---:|
| AGV 小车 | TurtleBot3 (Burger/Waffle/Pi) | apt |
| AGV 小车 | Dolly | apt |
| 机械臂 | FANUC M-10iA | apt |
| 机械臂 | KUKA Agilus | apt |
| 机械臂 | KUKA Cybertech | apt |
| 机械臂 | UR3 / UR5 / UR10 | apt |
| 机械臂 | ABB IRB 系列 | ⚠️ 待下载 |

## 📂 文件清单

| 文件 | 说明 |
|------|------|
| [练习文档.md](练习文档.md) | 📝 交互式练习指导（6 个练习 + 检查点） |
| [ROS发展历程与为什么用ROS.md](ROS发展历程与为什么用ROS.md) | 📖 ROS 历史背景与学习动机 |
| [Gazebo历史与演进.md](Gazebo历史与演进.md) | 📖 Gazebo 发展历程与两代对比 |
| `.markdownlint.json` | Markdown 语法检查配置 |

## 🔧 关键步骤

### 安装 Gazebo

```bash
# 安装 Gazebo 与 ROS2 集成包
sudo apt install ros-humble-gazebo-ros-pkgs

# 验证安装
gazebo --version
```

### 下载仿真模型

```bash
# AGV / 小车模型
sudo apt install -y ros-humble-turtlebot3-gazebo ros-humble-turtlebot3-description ros-humble-turtlebot3-bringup
sudo apt install -y ros-humble-dolly-gazebo

# 工业机械臂模型
sudo apt install -y ros-humble-moveit-resources-fanuc-description ros-humble-moveit-resources-fanuc-moveit-config
sudo apt install -y ros-humble-kuka-agilus-support ros-humble-kuka-cybertech-support
sudo apt install -y ros-humble-ur-description ros-humble-ur

# 配置 Gazebo 模型路径
echo 'export GAZEBO_MODEL_PATH=$GAZEBO_MODEL_PATH:/opt/ros/humble/share/turtlebot3_gazebo/models' >> ~/.bashrc
```

### 创建工作空间

```bash
mkdir -p ~/ros2_ws/src
cd ~/ros2_ws
colcon build --symlink-install
```

### ABB 模型（待完成）

```bash
# 网络稳定后执行
cd ~/ros2_ws/src
git clone --depth 1 https://github.com/ros-industrial/abb.git
```

## 📝 学习笔记

> 2026-06-05: 完成练习一~练习三，环境全部就绪。AGV 和机械臂模型已安装。
