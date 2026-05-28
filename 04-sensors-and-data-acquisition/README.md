# 04 - Sensors and Data Acquisition

> 激光雷达、IMU、编码器 — 将物理传感器接入 ROS2

## �️ 双平台说明

| 平台 | 用途 | 笔记目录 |
|------|------|----------|
| [arm/](arm/) | 真实传感器驱动 | 直连硬件：GPIO/I2C/SPI/串口 |
| [x86/](x86/) | 仿真传感器 + 数据回放 | Gazebo 插件 / ros2 bag 回放 |

## 📝 学习内容

- [ ] 激光雷达 ROS2 驱动（RPLIDAR/LD19）
- [ ] IMU 数据读取与发布（sensor_msgs/Imu）
- [ ] 电机编码器 → 里程计（nav_msgs/Odometry）
- [ ] TF2 坐标变换基础
- [ ] 传感器数据融合（robot_localization）
- [ ] 串口通信：ROS2 ↔ STM32/Arduino

### 平台差异要点
- **ARM** 天然优势：GPIO、I2C、SPI 直连传感器
- **x86** 用仿真传感器或 USB 转串口连接
- 串口通信协议两个平台完全一致

> 📌 学习笔记将在此记录...
