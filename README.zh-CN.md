# Rokid × 声网：中文语音助手（深圳站）

戴上 Rokid 眼镜，用中文和自己定制的助手对话，随时插话、阅读实时字幕，也可以拍照后提问。默认示例是「深圳导游」，**应用名称、助手用途、角色和开场白都由参与者自行定制**，也可以做展馆讲解、学习伙伴或其他中文助手。

本 fork 已预置声网中国站的 **凤鸣中文 ASR + MiniMax LLM + MiniMax TTS**。不需要声网 AI Studio 或 pipeline ID；上传眼镜应用仍需要 **Rokid AIUI Studio 中国站**。

[English overview](README.md) · [直接交给编程助手的提示词](docs/init-prompt.md)

## 与深圳站手册配合使用

请从 **bluemotional 的本仓库**获取深圳版，使用默认的 `main` 分支，不需要指定提交号。

```sh
git clone https://github.com/bluemotional/rokid-agora-seoul-guide.git
cd rokid-agora-seoul-guide
git switch -c my-agent
npm ci
cp examples/server/.env.example examples/server/.env.shengwang
cp examples/agent/configuration.js examples/agent/configuration.local.js
```

上面的命令从 `main` 创建自己的 `my-agent` 工作分支，之后直接在该分支定制助手。

为兼容手册，以下名称和步骤保留：

- `AGORA_AGENT_PROFILE=seoul-guide`：历史配置名，**现在启用中文 MiniMax 模板**；也接受 `shenzhen-guide`。
- `examples/server/seoul-guide-prompt.js`：历史文件名，仍是修改中文角色和开场白的实际位置。
- `examples/server/.env.shengwang`、`examples/agent/configuration.local.js`。
- `npm run example:server:cn` 和 `npm run example:pack`。

模型接入已在本仓库完成。使用本版时，先自行注册 MiniMax 并创建 API Key，再填写本机配置，无需重写模型接入。照片功能保留。

## 1. 会前准备

准备 Git、Node.js 22 或以上版本、npm、Google Chrome 和编程助手。Chrome 运行在电脑上，用于接收字幕和传送照片。眼镜和电脑需要连接可互访的局域网。

按手册安装 [Agora Skills](https://github.com/AgoraIO/skills)、[Agora CLI](https://github.com/AgoraIO/cli#install-the-cli)，并加载 [Rokid aiui-dev Skill](https://github.com/yodaos-project/AIUI/tree/main/skills/aiui-dev)。登录和检查项目：

```sh
agora login --region cn
agora project list
agora project use <项目名称>
agora project doctor --feature convoai
```

保持中国站登录。选用通用项目，确认已开通对话式 AI、Signaling（RTM）和双向 WHIP。本次活动使用 `https://ap-webrtc-whip.ap.sd-rtn.com`（AP 地址），需确认当前项目已开通使用权限。

## 2. 在本机填写配置

编辑 `examples/server/.env.shengwang`：

| 配置项                                  | 如何填写                                                            |
| --------------------------------------- | ------------------------------------------------------------------- |
| `AGORA_APP_ID`、`AGORA_APP_CERTIFICATE` | 当前声网中国站项目的凭证；可让编程助手通过 CLI 安全写入本机文件     |
| `AGORA_AREA`                            | 保持 `CN`                                                           |
| `AGORA_AGENTS_API_BASE_URL`             | 保持 `https://api.sd-rtn.com`；仅填 origin，SDK 会追加国内 API 路径 |
| `AGORA_WHIP_BASE_URL`                   | 声网提供且为项目开通的双向 WHIP origin，不能用控制面 API 地址替代   |
| `MINIMAX_LLM_API_KEY`                   | 本人注册 MiniMax 后创建的、可调用默认视觉模型的 API Key             |
| `MINIMAX_TTS_API_KEY`                   | 本人 MiniMax 账号的语音 API Key；同一 Key 有两种权限时可填相同值    |
| `BACKEND_API_TOKEN`                     | 用 `openssl rand -hex 24` 生成的本组令牌                            |

按以下顺序完成 MiniMax 配置：

1. 自行注册并登录 [MiniMax 开放平台](https://platform.minimax.cn)。
2. 按平台要求领取新用户 **15 元体验额度**，在账户页面确认到账、适用范围和有效期；领取条件以平台显示为准。
3. 在控制台创建自己的 API Key，确认账号可调用本示例的 LLM 和 TTS。
4. 仅在本机 `examples/server/.env.shengwang` 填写 `MINIMAX_LLM_API_KEY` 和 `MINIMAX_TTS_API_KEY`；同一 Key 具备两种权限时可填相同值。
5. 保存文件后再启动后端。使用编程助手时，只告诉助手“已填好”，不要把 Key 发进聊天。

**活动不提供共享 Key，手册和仓库不保存真实 Key。**

模型参数已填好：LLM 为 `MiniMax-M3`，仅该型号发送 `thinking: { type: 'disabled' }` 关闭思考；其他型号不发送此参数。接口 `https://api.minimax.cn/v1/chat/completions`；TTS 为 `speech-2.8-turbo`、音色 `female-shaonv`。参与者不必先做模型选型。若自己的账号使用其他型号，可通过 `MINIMAX_LLM_MODEL`、`MINIMAX_LLM_URL`、`MINIMAX_TTS_MODEL`、`MINIMAX_TTS_VOICE_ID` 调整；保留拍照时必须选择支持图片输入、兼容 OpenAI Chat Completions 的 LLM。`MINIMAX_GROUP_ID` 仅在自己的账号要求时填写。

密钥只填本机文件，不贴进聊天、不提交到 Git。模板会在缺少 MiniMax Key 时提前报出变量名，不会回退到国际站托管模型。缺少活动 WHIP 地址也会停止启动。

编辑 `examples/agent/configuration.local.js`：

- `provider` 保持 `shengwang`，启用中文界面。
- `name` 填自己想做的应用名称，默认「深圳导游」。
- `backendURL` 填 `http://<电脑局域网IPv4>:8787`。
- `authorization()` 返回 `Bearer ` 加同一个 `BACKEND_API_TOKEN`。
- 保留其他字段，尤其是原生拍照和麦克风配置。

App Certificate 和 MiniMax Key 只放在电脑后端，不能放到眼镜配置里。配置过的 AIX 包含本组后端令牌，不要公开分发。

## 3. 定制你自己的助手

将这三个信息交给编程助手：

```text
应用名称：［自己填写］
助手用途：［自己填写］
开场白：［自己填写，或让助手生成］
对话语言：中文
```

让它修改：

1. `examples/server/seoul-guide-prompt.js` 中的角色和开场白。
2. `examples/agent/configuration.local.js` 的 `name`，与 Rokid Studio 应用名保持一致。

这里只提供深圳导游作为默认示例，并不限定所有人都做导游。保留眼镜短句回复、插话和照片能力边界：收到单张照片不等于拥有实时视频、GPS 或联网搜索。

## 4. 启动与同步到眼镜

填写好 Key 后启动：

```sh
npm run example:server:cn
```

保持后端运行。另开终端打包：

```sh
npm run example:pack
```

默认生成仓库根目录的 `shenzhen-guide.aix`。也可指定输出路径：

```sh
npm run example:pack -- /path/to/my-agent.aix
```

1. 登录 [Rokid AIUI Studio 中国站](https://aiui.rokid.com/)，创建智能体，名称填自己的应用名称。
2. 进入真机调试，上传 AIX 并保存。
3. 手机 Rokid AI App 使用同一账号，按官方流程更新眼镜资源包。
4. 在眼镜上打开应用，选择「开始聊天」。首次允许麦克风，听到开场白后说话。
5. 回答过程中插话，检查它是否停止播报并听取新请求。
6. 滑动选择「字幕」查看历史，轻点返回实时字幕；选择「拍照」，首次允许相机，看到「照片已收到，请提问」后开口。
7. 选择「结束」结束通话并保留字幕供阅读，双击镜腿退出应用。

[官方真机调试说明](https://open.rokid.com/aiui/guide/debug/real_device_debug?lang=zh-CN&version=latest)。本仓库不会自动替你上传或同步。

更新同一个眼镜应用时，请保留 `examples/agent/.aix/agent-id`。从新 checkout 更新已安装应用时，按旧包 `META-INF/aix/manifest.json` 的 `agent_id` 恢复该文件后再打包。

只修改角色、开场白或后端模型配置：重启后端，结束旧通话，再开一通即可。修改应用名、眼镜 UI、电脑地址或令牌：重新打包并同步。

## 5. 检查和排错

```sh
npm run check
npm run example:prepare
```

测试使用本机模拟 HTTP/RTM，不调用付费模型。测试通过不代表国内云端或眼镜真机已验证。

| 现象                           | 检查                                                       |
| ------------------------------ | ---------------------------------------------------------- |
| 提示 `Set MINIMAX_…`           | 在 `.env.shengwang` 填好相应 Key，不要复制空模板后直接启动 |
| 提示 `Set AGORA_WHIP_BASE_URL` | 填写项目已开通的活动指定的双向 WHIP origin                 |
| 云端启动失败                   | 检查 Key、模型权限和余额、项目服务开通情况；用错误码排查   |
| 一直连接中                     | 检查局域网互访、电脑 IPv4、8787 端口、后端是否运行         |
| 语音正常但没字幕               | 检查 Chrome、RTM 开通状态及实时字幕日志                    |
| 拍照失败或不理解照片           | 检查相机权限、光线、RTM 图片传输和 LLM 图片输入权限        |
| 仍显示旧名称或旧版本           | 重新上传 AIX、保存并更新眼镜资源包                         |

上线活动前需使用真实凭证完成：创建→启动→停止会话、中文语音、插话、实时字幕、拍照问答和真机同步。活动 WHIP 地址已预填，活动凭证需要在本机填写。

## 技术来源

- [声网创建对话式智能体](https://docs.shengwang.cn/zh-CN/api-reference/api-ref/conversational-ai/join/)
- [声网视觉理解](https://docs.shengwang.cn/zh-CN/ai/user-guides/visual-understanding)
- [声网实时字幕](https://docs.shengwang.cn/zh-CN/ai/build/transcripts/)
- [声网 Token 鉴权](https://docs.shengwang.cn/zh-CN/ai/build/http-basic-auth)
- [MiniMax 图片输入与流式 Chat Completions](https://platform.minimax.cn/docs/api-reference/text-chat-openai)
- [MiniMax TTS](https://platform.minimax.cn/docs/api-reference/speech-t2a-http)

配置依据以上公开文档（2026-12-11 核对）。默认模型的声网端到端效果仍以活动前实测为准。

底层 SDK 来自 [yodaos-project/agora-aiui-sdk](https://github.com/yodaos-project/agora-aiui-sdk)，眼镜调用流程参考 [Lily 的 Rokid 集成](https://github.com/qiuyanli1990/rokid-agora)，首尔活动版本来自 [shczhen/rokid-agora-seoul-guide](https://github.com/shczhen/rokid-agora-seoul-guide)。`docs/zh/` 中保留的通用 SDK / pipeline 文档供高级集成参考；本活动使用上面的无 pipeline 流程。
