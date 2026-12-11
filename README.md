# Rokid × Shengwang — Shenzhen Chinese Assistant

Build a Chinese-speaking assistant on Rokid glasses, with interruption, live captions and photo questions. **Shenzhen Guide is the default example, not a fixed use case.** Workshop participants choose their own app name, purpose and greeting.

**Start with the [Chinese workshop guide](README.zh-CN.md)** or give your coding assistant the [workshop prompts](docs/init-prompt.md).

This fork configures Shengwang China with Fengming Chinese ASR, MiniMax-M3 vision-capable LLM and MiniMax speech-2.8-turbo TTS. MiniMax-M3 uses thinking disabled; other models omit that parameter. Each participant registers their own [MiniMax account](https://platform.minimax.cn) and creates their own API key for LLM and TTS. Claim the new-user RMB 15 trial credit according to the platform requirements; eligibility, coverage and expiry are subject to the account page. No shared workshop key is provided. Store the key only in the local server env file, never in Git or shared documents. The workshop WHIP origin is https://ap-webrtc-whip.ap.sd-rtn.com (AP); project access must be enabled. No Shengwang AI Studio pipeline is required. Rokid AIUI Studio China is still used to upload the glasses application.

## Setup

Use Node.js 22+, npm and Google Chrome. Clone this fork and use its default `main` branch. No commit ID is needed.

```sh
git clone https://github.com/bluemotional/rokid-agora-seoul-guide.git
cd rokid-agora-seoul-guide
git switch -c my-agent
npm ci
cp examples/server/.env.example examples/server/.env.shengwang
cp examples/agent/configuration.js examples/agent/configuration.local.js
```

Register your own MiniMax account, claim the new-user trial credit subject to the account requirements, and create an API key. Confirm access to both LLM and TTS. Fill `MINIMAX_LLM_API_KEY` and `MINIMAX_TTS_API_KEY` in `examples/server/.env.shengwang`; the same key can be used for both when it has both permissions. Only then start the backend. Also fill the CN project's App ID/Certificate, WHIP origin and a random backend token. Set the glasses configuration's LAN backend URL and matching Bearer token. Keep vendor keys and the App Certificate on the server.

```sh
npm run example:server:cn
# In another terminal:
npm run example:pack
```

The output is `shenzhen-guide.aix`. Follow the Chinese guide to upload it to [Rokid AIUI Studio China](https://aiui.rokid.com/) and sync through the Rokid AI App. Configured AIX packages contain the group's backend token and should remain private.

## Customize

- Edit the Chinese role and greeting in `examples/server/seoul-guide-prompt.js`.
- Set `name` in `examples/agent/configuration.local.js` to match the name in Rokid Studio.
- Keep `provider: 'shengwang'` for the fully Chinese UI.
- Restart the backend and start a new call after prompt/model changes; rebuild and sync after glasses configuration/UI changes.

The historical prompt filename and `AGORA_AGENT_PROFILE=seoul-guide` are intentionally retained so the workshop handout continues to work. Both `seoul-guide` and `shenzhen-guide` select this Chinese BYOK template. The optional upstream `pipeline` profile remains available for advanced integrations.

## Validation

```sh
npm run check
npm run example:prepare
```

Local tests simulate cloud boundaries and do not prove CN service availability or physical glasses operation. Before the workshop, verify a real CN call, interruption, captions, photo Q&A and device sync with your own account credentials. Model capabilities follow the public documentation linked in the Chinese guide; account access and end-to-end latency still require live validation.

Based on [Chen's Seoul recipe](https://github.com/shczhen/rokid-agora-seoul-guide), [Lily's Rokid integration](https://github.com/qiuyanli1990/rokid-agora), and the [upstream AIUI SDK](https://github.com/yodaos-project/agora-aiui-sdk). The SDK API and pipeline references remain in `docs/`; the workshop entry point is `README.zh-CN.md`.
