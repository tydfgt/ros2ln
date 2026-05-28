# 06 - Navigation and Path Planning

> Navigation2 框架 — 让小车自主移动

## �️ 双平台说明

| 平台 | 用途 | 笔记目录 |
|------|------|----------|
| [arm/](arm/) | 实车导航部署 | Nav2 在机器人上运行 |
| [x86/](x86/) | 仿真验证 + 建图 | Gazebo 中先跑通再迁移 |

## 📝 学习内容

- [ ] Navigation2 架构概览
- [ ] 地图服务（map_server）
- [ ] 定位：AMCL 自适应蒙特卡洛定位
- [ ] 全局路径规划（Planner）
- [ ] 局部路径规划（Controller）
- [ ] 行为树（Behavior Tree）
- [ ] SLAM 建图（slam_toolbox）

### 平台差异要点
- **x86 先跑仿真**：Gazebo 中验证 Nav2 参数后再迁移
- **ARM 实车部署**：注意算力，适当降低地图分辨率/更新频率
- Nav2 配置文件两个平台通用

> 📌 学习笔记将在此记录...
