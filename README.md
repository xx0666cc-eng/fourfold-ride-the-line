# 四形态鹈鹕测试 / FOURFOLD: Ride the Line

**中文**

这是「四形态鹈鹕测试」——《FOURFOLD · Ride the Line》，一部可以交互、也可以自动播放的纯代码三维短片：一只鹈鹕骑着自行车，画面被三条竖线分成四个同时运动的世界（墨 INK、铜 BRASS、潮 TIDE、弦 STRINGS），最后鹈鹕把分隔线拆下来铺成路，骑过去。

- `outputs/FOURFOLD.html`：最终成品，双击用浏览器打开即可（离线、单文件，需要支持 WebGL 2 的浏览器）。`work/standalone.html` 是同一个单文件入口。
- `outputs/FOURFOLD-Guide.txt`：作品说明，含玩法、按键和制作札记。
- `outputs/FOURFOLD-Source.zip`：完整源码包。
- `outputs/Frames/`：最终成片的 8 张实帧。
- `work/`：源码。入口 `work/src/entry.js`；`work/project/` 是源码包内的对应副本；`work/review/` 是几何、交互、演出与媒体核验的截图和数据。
- `PROMPT.md`：生成这个作品所用的提示词。

**玩法**：拖三条亮线改边界；单击一格或按 1–4 进入四个世界；右上角 FILM 或按 A 开始自动演出；空格暂停；M 开关声音；BACK 或 Esc 返回。主画面右下角保留半透明 @Elliot 署名。

**未包含**：成片视频 `outputs/FOURFOLD-1080p60.mp4`（约 116 MB）、`outputs/FOURFOLD-2160p60.mp4`（约 750 MB），原声 `outputs/FOURFOLD-Score.wav`、`work/score.wav`（各约 8.8 MB），以及 `work/node_modules/`，因为文件过大或可由 `npm ci` 重新安装，没有放进仓库。

---

**English**

Pelican Test — Four-Form Edition: *FOURFOLD · Ride the Line*, an interactive and auto-playing code-generated 3D short. One pelican rides a bicycle across a frame split by three vertical lines into four worlds (INK, BRASS, TIDE, STRINGS); in the finale the pelican pulls the divider lines down and rides across them.

- `outputs/FOURFOLD.html`: the final build; double-click to open in a browser (offline single file, WebGL 2 required). `work/standalone.html` is the same single-file entry.
- `outputs/FOURFOLD-Guide.txt`: guide with controls, play modes and production notes.
- `outputs/FOURFOLD-Source.zip`: full source package.
- `outputs/Frames/`: 8 frames from the final film.
- `work/`: source. Entry `work/src/entry.js`; `work/project/` mirrors the source package; `work/review/` holds review screenshots and verification data.
- `PROMPT.md`: the prompt used to generate this project.

**Not included**: the films `outputs/FOURFOLD-1080p60.mp4` (~116 MB) and `outputs/FOURFOLD-2160p60.mp4` (~750 MB), the soundtrack `outputs/FOURFOLD-Score.wav` / `work/score.wav` (~8.8 MB each), and `work/node_modules/`.
