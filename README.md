# Brush & Blade

An eight-character fighting game with original image-generated knights inspired by Klimt, Hokusai, Van Gogh, Mondrian, Rothko, Georgia O’Keeffe, Matisse, and Kandinsky.

**[在线试玩英文原版](https://brush-and-blade.netlify.app)** · [MIT license](LICENSE)

![Klimt, Hokusai, Van Gogh, and O’Keeffe](media/Artist-Knights-preview.png)

[First four knights: GIF](media/Artist-Knights.gif) · [MP4](media/Artist-Knights.mp4)
[Rothko, Mondrian, Matisse, and Kandinsky: GIF](media/Artist-Knights-II.gif) · [MP4](media/Artist-Knights-II.mp4)

## 玩法与操作

开场会自动演示电脑对战。点「我方骑士」选择角色，再点「对手」选择对阵角色，最后点「开始对战」。每场先赢两回合者获胜。

- **单人对决**　与电脑交手，简单、标准、困难三档会影响对手的防御选择和战斗节奏。
- **画廊闯关**　依次挑战另外七名骑士。每场恢复全部生命值，落败可以重试当前关卡。
- **本地双人**　两人共用一把键盘对战。
- **电脑观战**　选择双方骑士，观看电脑自动对战。

手机上用左手控制方向和闪避，右手控制防御与攻击。按住方向再点闪避可指定方向，直接点闪避则向前闪避。点「暂停」可中断对战。

| 动作 | 玩家一 | 玩家二 |
|---|---|---|
| 左右移动 | A / D | ← / → |
| 轻击 | J | 1 |
| 重击 | K | 2 |
| 必杀技 | L | 3 |
| 防御 / 弹反 | S | ↓ |
| 闪避 | 空格键 | 0 |
| 暂停 / 继续 | Esc | Esc |

## 对战技巧

每招分为起手、判定生效和收招三个阶段。游戏会短暂缓存快速按下的攻击指令。生命条下的两条细条分别显示体力和防御值。攻击、闪避和持续防御都会消耗体力，移动或休息时可恢复体力。

按住防御可以格挡，在攻击命中前一刻按下可以弹反。连续格挡会消耗防御值，破防后会短暂眩晕。梵高和罗斯科在重击蓄力后段有霸体，此时受伤也能继续出招。闪避有短暂的无敌时间。

开局能量够放一次必杀技。每次消耗 60 点能量，命中和防御可以补充能量。

| 骑士 | 必杀技 | 应对方法 |
|---|---|---|
| 克里姆特 | 碎金冲锋，举盾冲撞 | 容易破防，闪避后趁收招反击 |
| 葛饰北斋 | 神奈川巨浪，沿地面推进 | 格挡或闪避穿过浪头 |
| 梵高 | 向日葵之轮，大范围横扫 | 等挥击结束后反击 |
| 蒙德里安 | 赤线突袭，快速直线突进 | 先挡住突进再出手 |
| 罗斯科 | 灼热色域，延迟生效并持续一段时间 | 在色域成形前离开标记区域 |
| 欧姬芙 | 沙漠绽放，突刺时短暂无敌 | 拉开距离，等收招时反击 |
| 马蒂斯 | 飞叶乱舞，跃起交叉斩击 | 利用攻击距离阻止对方近身 |
| 康定斯基 | 回旋构图，圆环飞出后折返 | 留意去程和回程的两次攻击 |

## Run locally

With Node.js 22 or newer installed:

```sh
git clone https://github.com/emollick/brush-and-blade.git
cd brush-and-blade
npm start
```

Open http://127.0.0.1:5198. Run `npm test` for the combat and animation tests. Run `npm run build` to collect only the public game files into `dist`. The app has no runtime library dependencies, remote font requests, accounts, or server-side game logic. On Windows PowerShell, use `npm.cmd` if execution policy blocks `npm`.

To deploy your own copy on Netlify, import the repository: `netlify.toml` sets the build command and `dist` publish directory. No API keys are required by the game.

## Assets

There are 128 generated poses across eight source sheets. The source PNGs stay unchanged; WebP copies are lossless. The renderer removes border-connected backdrop pixels and masks reviewed neighboring-cell fragments, preserving detached blade and tassel details. `assets/sprite-layout.js` shares corrected crops and foot anchors between the game and animation exporter. `assets/fighter-motion.js` adds eased visual movement using the existing combat timing. The gallery background also came from built-in image generation. Artist-specific effects are drawn by the game renderer and can move beyond pixel art. Original prompts are in [tools/generation-prompts.json](tools/generation-prompts.json).

## Export animations

Optional media tools use Canvas, Sharp, and FFmpeg. Their dependencies are separate from the game:

```sh
npm ci --prefix tools/media-runtime
node tools/smooth-sprites.cjs --social-only
node tools/smooth-sprites.cjs --social-only --second-quartet
```

Outputs appear in `share/smooth`: square GIFs and MP4 videos, 800×800, 25 fps, eight-second loops. Omit `--social-only` to also render all eight individual knight GIFs. The source frames stay crisp and opaque while movement and effects animate continuously.

`node tools/review-game-sprites.cjs` renders contact sheets for checking all 128 game crops. `node tools/prepare.cjs` rebuilds lossless WebPs and base crop metadata from the original PNGs; reviewed corrections remain in `assets/sprite-layout.js`.

## License

The project's original code, documentation, generated artwork, and included animations are released under the [MIT license](LICENSE). The historical artists inspire the fictional knights; this project is not affiliated with their estates or museums. Optional third-party media tools retain their own licenses.

## Validation

The combat test suite covers range, single-hit resolution, meter and stamina costs, guard, parry, guard break, dodge, interruption, wave travel, field lifetime, returning circles, movement, rounds, timeouts, and seeded AI completion. The final balance pass ran 1,792 standard-AI matches across every pairing and both sides. Overall roster win rates ranged from 41% to 56%; all matches completed. This measures the supplied AI’s performance, not human tournament balance. Hokusai has a difficult matchup against O’Keeffe.

Rendered browser checks covered the roster, player special damage, knockout/result screens, both players’ attack inputs, pause/resume, gallery-run initialization, and a 390×844 phone layout. Physical phone performance and human multiplayer feedback have not been verified.
