# 05 - 电机驱动与控制

> 差速驱动模型、PID 控制 — 在 Gazebo 中驱动机器人 ⚡

## 📝 学习内容

- [ ] 两轮差速运动学模型
- [ ] Twist 消息 → 轮速转换
- [ ] PID 速度闭环控制
- [ ] Gazebo 差速驱动插件（libgazebo_ros_diff_drive）
- [ ] ros2_control 框架入门
- [ ] 在仿真中调试控制器参数

## 💡 仿真驱动要点

- Gazebo 的 `libgazebo_ros_diff_drive.so` 插件接收 `/cmd_vel`，自动计算左右轮速并更新 joint 位置
- 差速插件同时发布 `/odom` 里程计话题，供导航使用
- ros2_control 是 ROS2 的控制器框架，负责将控制指令转化为执行器信号
- 仿真中可以无风险地测试极限参数（大速度、高增益 PID），找到合理范围后再迁移

> 📌 学习笔记将在此记录...
