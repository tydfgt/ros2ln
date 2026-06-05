#!/usr/bin/env python3
import rclpy                     # 导入 ROS2 Python 客户端库
from rclpy.node import Node      # 导入 Node 基类

class HelloNode(Node):
    """我的第一个 ROS2 Python 节点"""

    def __init__(self):
        super().__init__('hello_node')           # 初始化节点，命名为 "hello_node"
        self.get_logger().info('🎉 你好，ROS2！我的第一个节点启动了！')
        self.timer = self.create_timer(1.0, self.timer_callback)  # 1 秒定时器
        self.count = 0

    def timer_callback(self):
        self.count += 1
        self.get_logger().info(f'心跳 {self.count}: 节点运行中...')

def main(args=None):
    rclpy.init(args=args)       # 初始化 ROS2
    node = HelloNode()          # 创建节点实例
    rclpy.spin(node)            # 让节点持续运行（死循环等待回调）
    rclpy.shutdown()            # 退出时清理

if __name__ == '__main__':
    main()