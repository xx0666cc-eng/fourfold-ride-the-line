FOURFOLD  /  Ride the Line
一只鹈鹕、一辆车、三根弦。  46 秒  ·  16∶9  ·  @Elliot

打开作品
直接双击 FOURFOLD.html。源码包内同一入口名为 standalone.html。首次加载会在本机生成纸张、山脊、海水、表盘和夜空，需支持 WebGL 2 的浏览器。建议横屏，开启硬件加速。成片、原声和源码包均可与此文件分开放置，播放器不读取任何外部素材。无需联网、账户或后台服务。

看完整故事
右上角 FILM 或键盘 A 开始 46 秒演出。初次打开时画面静音，进入世界、拖线放手或开始演出会在用户手势下启用声音。M 切换声音，明确静音后不会自动重开。演出中控件会淡出，移动指针或轻触可唤回。结尾可点 REPLAY，或点 BACK 返回。

自己骑
· 拖三根亮线改边界，松开会回弹。拖其他位置可以绕到另一面。滚轮或双指捏合缩放。
· 单击一格，或按 1 至 4 进入。静候即可看该格的自动动作，也可以直接上手。
· INK 在路前画一条弧。高低和收笔会影响桥面，轻点使用默认弧。可重画。
· BRASS 按住展开机芯，松开装回。近处可看旋转中的齿轮和肩部连杆。
· TIDE 轻扫水翼，看鱼群分开、波和水滴回落。STRINGS 从羽尖滑过多根弦，或在同一根弦的不同位置弹拨。
· BACK 或 Esc 退回原分区。看过四格后，左下角出现 RIDE THE LINE，点它或轻点第一根线开启结局。
· 空格暂停或继续。暂停时仍能绕视、缩放，在四分屏里可拖线。独立世界播放时也可按住 Shift 或按鼠标右键拖动绕视。
· R 恢复初始分区、角度和缩放。S 在原速与 0.35 倍之间切换。H 隐藏或显示控件，触屏轻点恢复。D 显示骨骼、轮轴、足部、喙尖和朱羽锚点。

在源码包内研究
入口为 src/entry.js。src/scoreboard.js 计算姿态、导演镜头、车程与桥面，src/loom.js 生成扫掠网格，src/bike.js、src/pelican.js 分别建车和鸟。
src/stage.js 只在每次绘制时求解一套姿态。src/light.js 是 GLSL，src/land.js 生成远近景。src/story.js 处理分界和弦桥，src/gestures.js 处理墨笔、鱼、水滴、弦波及激励。
src/music.js 生成音符和音色，src/sound.js 调度实时声音，events.json 可直接核对 451 个事件。src/letter.js 与 src/marks.js 绘制字形、署名和调试标记。
review/ 保存几何、交互、演出与媒体核验数据。DIRECTOR.txt 说明叙事、解法和边界。

离线改源码
安装有 Node.js 时，在源码包根目录运行 node tools/serve.cjs，打开 http://127.0.0.1:8077/ 。此入口直接使用 src/ 与 vendor/three-math.js，改完刷新。按 Ctrl+C 停止。无需下载包。独立文件仍可直接双击。
vendor/ 中收录从 Three.js 0.180.0 裁出的向量、矩阵和正交相机代码及 MIT 许可。渲染器、网格、材质、动作、特效和合成器在 src/ 内。

重建与导出
需要 Node.js、npm 和锁文件列出的构建工具。首次准备构建工具可运行 npm ci，启动和查看作品没有这一步。
1. npm run build 更新 fourfold.js、standalone.html。index.html 使用同目录的四合一脚本。
2. npm run score 更新 score.wav 和 events.json。
3. npm run check 和 npm run walk 检查几何、相机与交互。npm run review 正常播放一遍。默认使用本机 Edge，环境变量 BROWSER 可选已安装的 Chrome 通道 chrome。
4. npm run export 调用本机 FFmpeg，按 frame / 60 逐帧绘制。需要支持 h264_qsv 的硬件，或在 PowerShell 先运行 $env:CPU='1' 选择 libx264。默认生成 export/ 下的两版视频。若已有同名文件，请设置 $env:OUT='export2' 等其他目录。导出器只在运行期间监听随机本机回环端口，结束即关闭。
5. node tools/verify.cjs export 会核对完整文件、抽取实帧。若修改过片长，请同步调整导出总帧数和验证脚本。
本机验证环境为 Windows、Node.js 24、Edge、WebGL 2 和 FFmpeg。其他系统可能要调整 tools/check.cjs 中的图形后端参数。