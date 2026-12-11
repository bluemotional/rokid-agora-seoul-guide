# 交给编程助手的深圳站提示词

这是配合本 fork 的可复制提示词。应用名称、用途和开场白由参与者填写；默认深圳导游只是示例。模型接入已经实现，现场无需重写。

## 会前：准备环境

```text
从当前空目录开始，为 Rokid × 声网活动准备环境。
1. 检查 Git、Node.js 22 或以上、npm、Google Chrome。Chrome 用于实时字幕和照片传输。
2. 克隆 https://github.com/bluemotional/rokid-agora-seoul-guide.git，使用默认 main 分支，不需要指定提交号。从 main 创建并切换到 my-agent 工作分支。阅读 README.zh-CN.md，运行 npm ci。
3. 安装并加载 Agora Skills（https://github.com/AgoraIO/skills），按 https://github.com/AgoraIO/cli#install-the-cli 准备 Agora CLI，加载 Rokid aiui-dev Skill：https://github.com/yodaos-project/AIUI/tree/main/skills/aiui-dev 。
4. 使用 agora login --region cn 登录声网中国站，保持 cn。协助我选择自己的项目，并用 agora project doctor --feature convoai 检查服务状态。
5. 告诉我项目目录、需要完成的登录操作和项目缺少的服务。不要切换 global，不需要声网 AI Studio 或 pipeline ID。
```

## 现场：定制、配置和打包

填写用途等信息。真实 Key 不要放进这段提示词，在本机 `.env.shengwang` 填写。

```text
基于会前下载的 bluemotional 深圳站活动仓库，为 Rokid 眼镜定制中文助手。
应用名称：【自己填写】
助手用途：【自己填写】
开场白：【自己填写，或请助手生成】
对话语言：中文。

1. 阅读 README.zh-CN.md。沿用仓库已实现的凤鸣中文 ASR、MiniMax-M3 LLM 和 MiniMax TTS，保留照片问答、实时字幕、插话。不要重新实现模型适配，不使用国际站托管预设、声网 AI Studio 或 pipeline ID。
2. 按我的用途修改 examples/server/seoul-guide-prompt.js 中的角色和开场白；保留眼镜短句回复、用户可插话和单张照片能力边界。不要将所有用途固定为导游。
3. 从 examples/server/.env.example 创建本机 .env.shengwang，保持 AGORA_AGENT_PROFILE=seoul-guide、AGORA_AREA=CN、AGORA_AGENTS_API_BASE_URL=https://api.sd-rtn.com、HOST=0.0.0.0、PORT=8787。用 CLI 安全写入本组声网项目的 App ID 和 App Certificate，不在聊天中输出凭证。
4. 为本组生成 BACKEND_API_TOKEN。AGORA_WHIP_BASE_URL 使用本次活动指定的 https://ap-webrtc-whip.ap.sd-rtn.com（AP 地址），确认项目已开通权限。提示我自行注册 https://platform.minimax.cn，按平台要求领取新用户 15 元体验额度（条件、适用范围和有效期以账户页面为准），创建自己的 API Key。MINIMAX_LLM_API_KEY、MINIMAX_TTS_API_KEY 留在本机供我填写；同一 Key 具备两种权限时可填相同值。不使用共享活动 Key，不索取或输出真实 Key，不将 Key 写入 Git 或共享文档。保留已预置的模型、接口和中文音色，除非有明确的权限或兼容性错误。
5. 复制 examples/agent/configuration.js 为 configuration.local.js，自动获取电脑局域网 IPv4，设置 provider=shengwang、name=我的应用名称、backendURL=http://<电脑局域网IPv4>:8787、authorization() 返回本组 Bearer 令牌。保留其余字段。眼镜配置内不写 App Certificate 或 MiniMax Key。
6. 告诉我本机配置文件的位置，等我确认 Key 填好后，运行 npm run example:server:cn 并保持运行。用本组 Bearer 令牌依次 POST /voice/sessions（无请求体）、POST /voice/sessions/<id>/start、POST /voice/sessions/<id>/stop。无论启动是否成功都清理已创建的会话；报告失败步骤和错误码，不输出凭证。HTTP 成功不代表眼镜音频已验证。
7. 运行 npm run check、npm run example:pack，默认生成 shenzhen-guide.aix，给我文件路径和 Rokid Studio 应填写的应用名称。沿用现有 .aix/agent-id 更新同一个应用，不随意重建身份。
8. 指导我在 Rokid AIUI Studio 中国站上传并保存 AIX，在同账号的 Rokid AI App 更新眼镜资源包。真机依次验收中文对话、插话、实时字幕、拍照问答和退出清理。
```

## 第一轮体验

- 问一个与你定制用途有关的问题，听中文回复并看字幕。
- 在回答中直接说“等一下，我换个问题”，确认能插话。
- 拍一张清晰的物品或标识照片，看到“照片已收到，请提问”后追问。
- 进入字幕回看、返回实时字幕、结束通话、双击退出。

只改角色和开场白时，重启后端并开启新通话即可；改眼镜名称、UI、网络地址或后端令牌后，需要重新打包同步。模型或账号故障应先检查错误码和官方文档，不以删除拍照作为默认处理方法。
