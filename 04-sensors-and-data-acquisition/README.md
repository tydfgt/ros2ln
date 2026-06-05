# 04 - 传感器与数据采集

> 激光雷达、IMU、编码器 — Gazebo 仿真传感器插件与数据流

## 📝 学习内容

- [ ] Gazebo 激光雷达插件（Ray Sensor）
- [ ] Gazebo IMU 插件
- [ ] Gazebo 相机插件
- [ ] 编码器 → 里程计（nav_msgs/Odometry）
- [ ] TF2 坐标变换基础
- [ ] 传感器数据融合（robot_localization）

## 💡 仿真传感器要点

- Gazebo 传感器插件在 URDF/Xacro 的 `<gazebo>` 标签中配置
- 仿真 LiDAR 输出 `sensor_msgs/LaserScan`，与真实雷达格式一致
- IMU 输出 `sensor_msgs/Imu`，可在 rviz2 中可视化姿态
- `robot_localization` 包用 EKF/UKF 融合多传感器数据，提升里程计精度

> 📌 学习笔记将在此记录...
