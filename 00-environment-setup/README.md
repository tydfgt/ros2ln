# 00 - 基础环境搭建

> 确认 ROS2 环境、安装 Gazebo、创建工作空间、理解 colcon 构建系统

## 📝 学习内容

- [ ] 确认 ROS2 Humble 安装完整性
- [ ] source 环境变量原理
- [ ] 安装 Gazebo 仿真环境
- [ ] 创建 ros2_ws 工作空间
- [ ] colcon build 构建流程
- [ ] package 的创建与结构
- [ ] 在 Gazebo 中运行第一个仿真场景

## 🔧 关键步骤

### 安装 Gazebo

```bash
# 安装 Gazebo 与 ROS2 集成包
sudo apt install ros-humble-gazebo-ros-pkgs

# 验证安装
gazebo --version
```

### 创建工作空间

```bash
mkdir -p ~/ros2_ws/src
cd ~/ros2_ws
colcon build --symlink-install
```

> 📌 学习笔记将在此记录...
