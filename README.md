# Tetris Game

一个使用 **Vite + TypeScript + HTML Canvas** 开发的网页版俄罗斯方块游戏。

## 功能特性

- 使用 Canvas 绘制游戏区域
- 支持七种标准俄罗斯方块：`I`、`O`、`T`、`S`、`Z`、`J`、`L`
- 支持键盘操作
- 支持完整行消除
- 支持分数、等级、已消除行数显示
- 支持游戏结束判断
- 支持街机风格短音效
- 支持静音/取消静音
- 模块化代码结构，便于后续扩展音效、排行榜、移动端按钮等功能

## 在线操作说明

| 按键 | 功能 |
| --- | --- |
| ← / → | 左右移动 |
| ↓ | 软降 |
| ↑ | 旋转 |
| Space | 硬降 |
| P | 暂停 / 继续 |
| R | 重新开始 |
| M | 静音 / 取消静音 |

## 本地运行

安装依赖：

```bash
npm install
```

启动开发服务器：

```bash
npm run dev
```

构建生产版本：

```bash
npm run build
```

预览生产构建：

```bash
npm run preview
```

直接执行 TypeScript 类型检查：

```bash
npx tsc --noEmit
```

## 项目结构

```text
src/
  main.ts              # 页面入口，创建 UI、初始化游戏、绑定输入和渲染循环
  style.css            # 页面布局、HUD、Canvas 外观样式
  game/
    audio.ts           # Web Audio API 音效管理
    board.ts           # 棋盘创建和消行逻辑
    collision.ts       # 方块碰撞和边界检测
    config.ts          # 棋盘尺寸、颜色、分数和速度配置
    engine.ts          # 游戏主状态机和核心规则
    input.ts           # 键盘输入到游戏动作的映射
    piece.ts           # 七种方块形状、旋转和生成逻辑
    renderer.ts        # Canvas 渲染和 HUD 更新
    scoring.ts         # 分数、等级和下落速度计算
    types.ts           # 核心类型定义
```

## 技术栈

- [Vite](https://vite.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- HTML Canvas
- Web Audio API

## 后续可扩展方向

- 下一块图形预览
- Hold 方块功能
- 移动端触控按钮
- 排行榜
- 主题切换
- 背景音乐和音量控制
- 更标准的 SRS 旋转规则
