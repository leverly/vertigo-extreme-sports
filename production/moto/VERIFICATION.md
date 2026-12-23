# 越野摩托车 · 实机画面与验证

打开同目录项目中的 VERTIGO.app，在首页按 5，左右键选场，回车进入，按住 W 发车。

## Mac 比赛画面

下表的截图来自使用独立存档的 Mac 测试窗口，比赛资源与签名应用逐文件一致。键盘事件由脚本驱动，记录的是游戏内计时，不能据此推算实际帧率或普通玩家用时。

| 赛道 | 实测时间 | 平稳落地 | 顺利绕障 | 画面 |
|---|---:|---:|---:|---|
| [松湖林道](home-timber.jpg) | 59.89 秒 | 6 / 6 | 6 / 6 | [跟随](native-race-timber.jpg) · [飞坡](native-jump-timber.jpg) · [第一人称](native-cockpit-timber.jpg) · [结算](native-result-timber.jpg) |
| [赤沙飞坡](home-badlands.jpg) | 81.56 秒 | 11 / 11 | 11 / 11 | [跟随](native-race-badlands.jpg) · [飞坡](native-jump-badlands.jpg) · [第一人称](native-cockpit-badlands.jpg) · [结算](native-result-badlands.jpg) |
| [雪脊速降](home-summit.jpg) | 95.13 秒 | 13 / 13 | 17 / 17 | [跟随](native-race-summit.jpg) · [飞坡](native-jump-summit.jpg) · [第一人称](native-cockpit-summit.jpg) · [结算](native-result-summit.jpg) |

### 松湖林道 · 飞越湖畔

![湖面和远山](native-jump-timber.jpg)

### 赤沙飞坡 · 逆光入弯

![朝左绕行](native-cockpit-badlands.jpg)

### 雪脊速降 · 窄路绕障

![雪脊压车](native-race-summit.jpg)

## 复验

1. 在项目根目录运行 `npm test`。本次共通过 65 项，其中 7 项专门检查摩托的转向与抓地力、压簧窗口、空中调姿、碰撞与复位、超时、三场完赛和逐步重放。对照测试全程只按油门，赤沙飞坡与雪脊速降均超时。
2. 运行 `npm run mac`，再用 `codesign --verify --deep --strict VERTIGO.app` 验证本地签名，用 `diff -qr dist VERTIGO.app/Contents/Resources/Game` 检查资源一致性。可用 `open -n VERTIGO.app --args --moto` 直接进入越野摩托车选场。
3. 运行 `bash mac/moto-smoke.sh`，再运行 `.build/MotoSmoke.app/Contents/MacOS/Vertigo --moto`。测试用独立的应用标识，按 100 毫秒间隔驱动画面，发送 WASD、空格和 C，模拟每场发车后 2.2 秒失焦。游戏暂停时会清除按键，测试继续时重新按下之前的方向键和油门。三场均完成并取得 S 级，结算后进入即时回放，再从历史记录拖至终点，逐场核对时间和里程。正式应用中不包含测试控制器。
4. 已安装 Playwright 的 Chromium 时运行 `node tools/moto-check.mjs`，读取签名应用内的页面，用独立浏览器数据检查首页、最小窗口导航、指南、发车、暂停、重试、回放及五项运动切换。

### 回放画面

| 赛道 | 跟随 | 第一人称 | 环绕 |
|---|---|---|---|
| 松湖林道 | [林间加速](follow-timber.jpg) | [落地](pov-timber.jpg) | [腾空](orbit-timber.jpg) |
| 赤沙飞坡 | [上坡](follow-badlands.jpg) | [计时门](pov-badlands.jpg) | [腾空](orbit-badlands.jpg) |
| 雪脊速降 | [弯前](follow-summit.jpg) | [绕障](pov-summit.jpg) | [腾空](orbit-summit.jpg) |

[发车前](ready.jpg) · [转向操作](ride.jpg) · [控制与规则](../../README.md) · [封面美术](../../design/moto-art.md)
