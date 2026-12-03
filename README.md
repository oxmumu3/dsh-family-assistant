<h1 align="center">乐乐家庭助手 · 让爸妈在微信里各有一个自己的助手</h1>

<p align="center"><b>长辈不用装新 App、不用学新界面；你在一个工作台里照看，在自己的微信收每日简报。</b></p>

<p align="center">
  <a href="https://www.npmjs.com/package/@oxmumu3/dsh-family-assistant"><img alt="npm" src="https://img.shields.io/npm/v/@oxmumu3/dsh-family-assistant?style=flat-square&color=cb3837"></a>
  <a href="https://github.com/oxmumu3/dsh-family-assistant/stargazers"><img alt="GitHub stars" src="https://img.shields.io/github/stars/oxmumu3/dsh-family-assistant?style=flat-square&color=eab308"></a>
  <a href="LICENSE"><img alt="MIT" src="https://img.shields.io/badge/License-MIT-blue.svg?style=flat-square"></a>
  <img alt="DeepSeek Harness 0.2.x" src="https://img.shields.io/badge/DeepSeek%20Harness-0.2.x-111?style=flat-square">
  <img alt="WeChat" src="https://img.shields.io/badge/%E5%85%A5%E5%8F%A3-%E5%BE%AE%E4%BF%A1-111?style=flat-square">
</p>

作者：牛村木木山 · MIT · 社区开源项目，非官方产品。

## 三步开通

1. 在 DeepSeek Harness 新建会话，点顶部「标准模式」下拉，切到「创造模式」。
2. 复制下面这句话发给 Agent，弹出授权时点「允许」：

```text
请通过插件管理器，从 npm 官方源安装并启用 @oxmumu3/dsh-family-assistant@latest。完成后请核对版本和启用状态，再带我打开左侧「家庭助手」。
```

（也可以在「插件 -> 添加插件」直接填入 `@oxmumu3/dsh-family-assistant@latest` 安装并启用。）

开源仓库与图文说明（觉得有帮助欢迎点个 Star）：  
<https://github.com/oxmumu3/dsh-family-assistant>

装好后打开左侧「家庭助手」：点「+ 接家人」用大白话介绍家人，每一位成员本人用手机微信扫码确认，选好模型后点「开始服务」即可。新安装默认暂停、成员为空——不会自动扫码、不会给任何人发消息、也不会自动开日报。

## 实机工作台预览

<table>
  <tr>
    <td align="center" width="50%"><img src=".github/images/home-live.png" alt="乐乐家庭助手实机：家里总览与 24 小时家人触达" width="100%"><br><sub>「家里」：待转告行动单 + 24 小时微信触达时间线</sub></td>
    <td align="center" width="50%"><img src=".github/images/members-live.png" alt="乐乐家庭助手实机：家人独立沙箱与守护设置" width="100%"><br><sub>「家人」：每人独立满血沙箱与防诈 / 问候守则</sub></td>
  </tr>
</table>

## 为什么不是拉一个家庭群

- **长辈在熟悉的微信里说话。** 不装新 App，不换聊天对象，不学新界面。
- **每个人是自己的助手。** 各自的记忆、时区、日报时间、提醒队列互相隔离，不会串收件人。
- **你不需要接管他们的微信。** 电脑在你这里，服务在后台；家里人只负责说话。

它是一个 DeepSeek Harness Host：长辈各自在微信里聊天、设提醒、收个性化日报；Owner 在工作台管理，并接收每日服务简报。

## 家人能做什么

- 在微信里聊天、问答案，让助手写稿、解释、改自己的材料。
- 一句话设一次性或每日提醒，查询、改期、取消；记一条便条，之后查询或删除。
- 收自己的每日简报和城市天气；需要时做可编辑的 PPTX，下一句继续改。
- 对收到的日报直接评价、继续改稿；只有明确说「以后都这样」才保存为偏好。
- 长任务先接收再异步处理，可以发「进度」或「停止刚才的任务」；结果不清楚的操作不会自动重跑。

## 你能做什么（Owner）

- **一个工作台看全部**：顶栏三页签（`家里` / `家人` / `微信与守则`）集中呈现「待你转告 / 待你定夺」行动单、24 小时家人触达时间线、家人档案与习惯、连接状态与防诈/勿扰守则；也可以直接查看已登记家人的本地聊天记录与成果。
- **随时唤起全局「乐乐」管家**：底部常驻「乐乐管家」悬浮入口与主动轻提醒气泡，点开右侧「和乐乐聊」原生面板或在自己微信里直接吩咐——说「给妈妈发今天的日报」「明早八点提醒爸爸浇花」，一次发送不改变每日推送开关。
- **每日服务简报**：实际服务条数、提醒投递状态、连接问题，以及已获分享授权的当天话题小结；先预览，再决定是否定时发送。
- **处理家人的转告**：家人在微信请助手转告一件事后，首页「家里」行动单会优先聚焦呈现；你在行动单或「和乐乐聊」确认回复后，助手署明代为转达，只带这一件事。
- **把事交回项目**：在控制台或微信查询已登记项目、派发原生任务并继续同一件事；可以指定另一位家人接收结果，但不会因此给他项目权限。

## 它怎么保护边界

- **每人独立**：账号、轮询、记忆、context token 和发送队列分别隔离，绝不回退到第一个收件人。
- **授权分开**：安装、绑定、来源启用、读取、定时推送是五件事；安装不等于开启，登录不等于扫描。
- **不假装送达**：「接口已接收」只代表微信 API 接受，不代表手机收到或已读；发送结果不确定时先核对，不自动重发。
- **暂停就真的暂停**：暂停后不主动处理或发送；暂停期间收到的来信只归档。
- **失败有说法**：网络不明、会话过期、来源未连接都会给出明确原因，不把保存配置当成已投递。

## 安装与版本

支持官方 Harness **0.2.1-rc.2 / rc.3 / rc.4 / rc.5 / 0.2.2-rc.1 / 0.2.2-rc.2 / 0.2.2-rc.3** 的 Web 或桌面宿主；三个 0.2.2 RC 按官方要求使用 Node.js 24.9+，旧宿主沿用 22.13+。0.2.2-rc.2 与 rc.3 以签名桌面包和对应精确 npm SDK 验证。

固定发行入口是 npm 的 [`@oxmumu3/dsh-family-assistant`](https://www.npmjs.com/package/@oxmumu3/dsh-family-assistant)，分享 `latest` 即可，不必记版本号。GitHub Release 里的 tgz 固定指向对应历史版本，不要拿它猜新包。

默认私有数据目录 `~/.local/share/dsh-family-assistant`，可用 composition 的 `storageDir` 指定独立目录；两个 Host 不要共用同一个目录。已有旧版升级见[安装与升级说明](docs/install.md)。

## 第一次使用

1. 添加自己，身份选「我自己（简报接收人）」。
2. 添加家人：介绍情况，核对资料卡，补充后确认创建。
3. 在每位成员的连接区分别生成二维码，由本人扫码确认。
4. 选择简报分享范围：「不纳入简报 / 仅服务摘要 / 服务摘要与聊天摘录」；默认不纳入。
5. 选模型、点「开始服务」，让长辈发一句「你好」测试，再设置提醒和日报时间。

工作台支持真实语音输入：点「说话」录音，停止后转成可编辑文字，由你检查再发送；识别在本机完成，不自动发送。默认音频最长 2 分钟。

## 边界与验证

Host 和电脑必须在线。发送依赖微信会话有效性与平台限制，过期需本人重新扫码。定时任务最多补触发最近两小时内的内容，过期事项会明确标记，不保证离线准点。网络结果不明的发送不自动重试。

代码测试、三路模拟联调、宿主挂载和工作台验收，与真实扫码、真实模型调用、定时实机投递及手机显示是不同的验证状态，详见[验收记录](docs/public-verification.md)。

## 开发与本地验证

```sh
npm ci --ignore-scripts
npm test
npm run demo
npm pack --pack-destination dist
```

`demo` 用真实业务、通道和协议模块，以 fakeFetch 拦截全部网络，跑 Owner + 两位长辈的登录、回复、提醒、简报与失败路径；每次临时目录、用后清理。它不是实机微信送达测试。

```sh
npm start -- --port 3891 --state /absolute/private/review-directory
```

本地工作台只监听 loopback，用一次性启动链接建立 HttpOnly cookie；单独启动不带模型，AI 对话应在 Harness 插件里使用。

## 更新日志、问题反馈与支持

- **更新日志与安装包**：查看 [GitHub Releases](https://github.com/oxmumu3/dsh-family-assistant/releases)
- **问题排查与功能建议**：欢迎附宿主版本与最小复现到 [GitHub Issues](https://github.com/oxmumu3/dsh-family-assistant/issues) 留言
- **收藏关注**：如果乐乐帮上了忙，欢迎点右上角 **Star** 收藏并追踪后续更新

## oxmumu3 · DSH 生态开源矩阵

| 项目 | 定位 | 核心能力 |
| :--- | :--- | :--- |
| **DSH Dot（桌面 + 手机桥）** | [`oxmumu3/dsh-project-companion`](https://github.com/oxmumu3/dsh-project-companion) | 私人参谋与项目助手：今天首屏、原生会话推进、微信/iOS/Android 全端同步 |
| **发现好插件** | [`oxmumu3/dsh-plugin-finder`](https://github.com/oxmumu3/dsh-plugin-finder) | 按任务目标拼装 14,000+ 社区插件，缺口自动带避坑经验进创造模式补齐 |
| **Dot 记忆总线** | [`oxmumu3/dot-memory`](https://github.com/oxmumu3/dot-memory) | 跨 6 端本机 Agent（Claude/Codex/Antigravity/DSH 等）共享 4KB 活体记忆与实体 Wiki |
| **乐乐家庭助手**（当前项目） | [`oxmumu3/dsh-family-assistant`](https://github.com/oxmumu3/dsh-family-assistant) | 让爸妈在微信里各自拥有专属助手，统一工作台看顾提醒与每日简报 |
| **AI 分身工作台** | [`oxmumu3/ai-twin-starter`](https://github.com/oxmumu3/ai-twin-starter) | 把本机项目与经验提炼成可控数字分身，支持网页扫码体验与敏感越权拦截 |
| **顺带私教** | [`oxmumu3/dsh-incidental-learn`](https://github.com/oxmumu3/dsh-incidental-learn) | 平时干活不打断，只在关键决策点顺手沉淀可复盘的经验手账 |
| **iPhone 系统能力 MCP** | [`oxmumu3/dot-iphone-mcp`](https://github.com/oxmumu3/dot-iphone-mcp) | 零中心服务器让电脑 AI Agent 直连 iPhone 日历/提醒/健康/捷径与灵动岛审批 |
| **DSH 插件避坑经验库** | [`oxmumu3/dsh-plugin-lessons`](https://github.com/oxmumu3/dsh-plugin-lessons) | 公开可核对的 DeepSeek Harness 插件踩坑记录与最佳实践速查库 |
| **DSH 生态精选与客观雷达** | [`oxmumu3/dsh-ecosystem-feed`](https://github.com/oxmumu3/dsh-ecosystem-feed) | 每日自动刷新的 DeepSeek Harness 生态快照与社区精选公共信源 |

## 发布

通过 `.github/workflows/npm-release.yml` 手动发布：先验证源码与实际打包字节，再由 npm Trusted Publisher 发布并更新 `latest`，发布后回读 exact 版本、`dist-tags.latest`、integrity 与 provenance。仅创建 GitHub Release 不会触发发布，也不会更新 `latest`。

MIT，作者：牛村木木山。
