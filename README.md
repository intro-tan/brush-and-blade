# 画笔与利刃 · 中文练习版

[在线试玩](https://intro-tan.github.io/brush-and-blade/) · [Play in English](https://intro-tan.github.io/brush-and-blade/?lang=en)

本分支由 intro-tan 在 [emollick/brush-and-blade](https://github.com/emollick/brush-and-blade) 基础上开发，保留原作的 MIT 许可和署名。下方英文试玩链接指向上游版本。中文分支增加本地化界面、自由练习和连击统计。

## 运行中文版

使用 Node.js 22 或更新版本，无需安装依赖。

```sh
git clone https://github.com/intro-tan/brush-and-blade.git
cd brush-and-blade
npm start
```

打开终端显示的本地地址。运行 `node --test tests/practice.test.cjs` 验证练习规则，运行 `npm test` 执行所有测试。

## 跳跃战斗 · Air combat

玩家一按 **W**，玩家二按 **↑**，手机点 **跳跃**，标准手柄按 **RB** 或十字键上。按住左右方向能调整落点。跳跃消耗 12 点体力，长按不会连续起跳。

- 起跳后按 J 快速轻击，或在接近最高点时按 K 下劈。玩家二使用 1 和 2。每次起跳只能空中出招一次。
- 在高处可以越过低位波浪与地面轻击。重击仍可对空，持续伤害区会在下降时命中。空中无法格挡、闪避或释放必杀。
- 空跳落地需恢复 0.07 秒，空中出招后需恢复 0.14 秒。建议在自由练习中选站立陪练，先练原地跳重击。

Jump with W (P1), ↑ (P2), Jump on touch, or RB / D-pad up. Steer left or right. Tap light shortly after takeoff or heavy near the apex for a diving strike. Each jump costs 12 stamina and allows one attack. Ground heavies can intercept you.

## 中英文与手柄

右上角的 EN / 中文 按钮会重新加载游戏并结束当前对局。也可以直接打开 [本地英文版](http://127.0.0.1:5198/?lang=en) 或 [本地中文版](http://127.0.0.1:5198/?lang=zh)。请先运行 `npm start`。

标准映射手柄在本机或 HTTPS 页面上按键激活。左摇杆或方向键移动，A 轻击、X 重击、Y 必杀、B 闪避、LB 防御、Start 暂停。按浏览器检测顺序分配，第二支只用于本地双人。断开设备可能改变玩家顺序。非标准映射可改用键盘。

## 连击教学

在自由练习中选「站立」，再选「轻击 → 轻击」或「轻击 → 重击」。以克里姆特为例，近身短按 J，等收招后短按 K。被击退拉开距离时先走近。长按会连续出招。只有命中才推进教学，格挡、打空不计。超时后从第一击开始，完成后按 R 重练。

## 自由练习

选好双方骑士，切换到「自由练习」再点「开始对战」。默认近身开局。双方生命值不变，必杀能量自动补满，体力、防御值、击退和硬直仍然生效。

| 陪练 | 练习方法 |
| --- | --- |
| 站立 | 用两次轻击观察伤害。击退后先走近再攻击。 |
| 持续防御 | 用重击削减防御，观察格挡和破防。 |
| 反复轻击 | 接近对手，尝试在命中前按 S 弹反。 |

统计栏显示最近一击伤害、当前连击、本组累计伤害和最高连击。连击按游戏内 1.35 秒命中窗口计数，不能据此判断对手能否反击。窗口结束后保留本组伤害供复盘，下次命中重新累计。按 R 或点「复位」清空数据并回到近身位置。选择其他模式后点「开始对战」退出练习。

## English

Switch languages with EN / 中文 (restarts the match). Standard gamepads use D-pad or left stick to move, A light, X heavy, Y special, B dodge, LB guard and Start pause. In Practice, pick Stand and try Light → Heavy. Tap J then K after recovery. Only hits count.

This bilingual fork adds a practice mode (自由练习) with a stationary, guarding or light-attacking partner. Both fighters have infinite health and replenishing special meter. Stamina, guard and knockback still matter. Press R to reset. The combo counter tracks hits within a rolling 1.35-second window, without guaranteeing an uninterrupted string.

## Feedback / 反馈

请在[本分支所属仓库](https://github.com/intro-tan/brush-and-blade)反馈中文版问题，附上浏览器版本、设备、双方骑士、陪练动作、复现步骤与预期结果。请勿提交账号或个人信息。

## Brush & Blade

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

## Upstream validation (original release only)

The combat test suite covers range, single-hit resolution, meter and stamina costs, guard, parry, guard break, dodge, interruption, wave travel, field lifetime, returning circles, movement, rounds, timeouts, and seeded AI completion. The final balance pass ran 1,792 standard-AI matches across every pairing and both sides. Overall roster win rates ranged from 41% to 56%; all matches completed. This measures the supplied AI’s performance, not human tournament balance. Hokusai has a difficult matchup against O’Keeffe.

Rendered browser checks covered the roster, player special damage, knockout/result screens, both players’ attack inputs, pause/resume, gallery-run initialization, and a 390×844 phone layout. Physical phone performance and human multiplayer feedback have not been verified.
