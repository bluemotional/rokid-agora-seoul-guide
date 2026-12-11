# Rokid × 声网 Shenzhen Guide

Talk to a Chinese-speaking Shenzhen guide through Rokid glasses. Follow a detail that catches your eye, ask a practical question, or have the guide help you explain something in Chinese. Share a photo when you want to ask about something in front of you. The glasses use Rokid’s native WHIP session for audio. The backend sends photos and receives live captions through Agora Signaling.

To build the guide with a coding agent, give it the [developer init prompt](docs/init-prompt.md).

Choose your own app name and purpose. To customize what the wearer hears, edit the greeting and role in [shenzhen-guide-prompt.js](examples/server/shenzhen-guide-prompt.js). Restart the backend and start a new call to hear the change.

## Start the backend

You need Node.js 22+, Google Chrome on the backend computer, and a Shengwang China project with Conversational AI, Signaling and duplex WHIP enabled. The glasses must be able to reach the backend.

1. Install dependencies and create local configuration files.

   ```sh
   npm ci
   cp examples/server/.env.example examples/server/.env.shengwang
   cp examples/agent/configuration.js examples/agent/configuration.local.js
   ```

2. Select the project with the [Agora Skills and CLI](https://github.com/AgoraIO/skills).

   ```sh
   agora login --region cn
   agora project list
   agora project use <project-name>
   agora project doctor
   ```

3. Set `AGORA_APP_ID` and `AGORA_APP_CERTIFICATE` in `examples/server/.env.shengwang`. Generate a demo token with `openssl rand -hex 24` and set `BACKEND_API_TOKEN` to it. The `shenzhen-guide` profile selects Fengming Chinese ASR, MiniMax-M3 with thinking disabled, and MiniMax TTS in [guide-models.js](examples/server/guide-models.js). Register your own [MiniMax account](https://platform.minimax.cn), claim the new-user RMB 15 trial credit subject to the account conditions, and create your own API key. Fill `MINIMAX_LLM_API_KEY` and `MINIMAX_TTS_API_KEY` only in the local env file; the same key can be used when it has both permissions. It works without an AI Studio pipeline ID. Set `CAPTION_CHROME_PATH` if Chrome is installed in a custom location.
4. In `examples/agent/configuration.local.js`, set `backendURL` to the backend’s reachable address, including port `8787`. Put the same demo token after `Bearer ` in `authorization()`. Keep the App Certificate on the backend. Treat a configured AIX as private because it contains the demo token.
5. Run `npm run example:server:cn` and leave it running.

## Sync and try it

1. Run `npm run example:pack`. The script prepares the glasses SDK and builds `shenzhen-guide.aix` with Rokid’s AIX CLI. To choose an output path, run `npm run example:pack -- /path/to/shenzhen-guide.aix`.
   Keep `examples/agent/.aix/agent-id` for updates to the same app. When updating a previously installed build from a fresh checkout, copy its `agent_id` from `META-INF/aix/manifest.json` in the previous AIX into that file before packing.
2. Open [Rokid AIUI Studio China](https://aiui.rokid.com/). Upload the AIX to your agent and build the test version. Sign in to the Rokid AI App with the same China account and sync the agent to your paired glasses.
3. Open 深圳导游 and activate **开始聊天**. Allow microphone access and wait for the greeting. The label beside Shenzhen tower shows when the guide is listening or speaking.
   Ask a question in Chinese. Captions follow the conversation automatically. To review them, swipe until the `>` cursor points to **字幕**, then tap. Swipe to turn pages. Tap once anywhere in the reader to return to the latest words and follow new replies.
4. During the call, face a sign or menu. With the cursor on **拍照**, tap the temple touchpad once. Keep the subject in view while the glasses show **正在拍照…**. Allow camera access if prompted.
5. When **照片已收到，请提问** appears, ask about the subject. If **照片太暗，请重拍** appears, face a well-lit subject and tap again.
6. Double-tap the temple touchpad to exit 深圳导游. To finish the call and keep reading its captions, swipe to **结束** and tap once.

The glasses template uses Rokid's native camera context. To run the earlier Web ImageCapture flow, select `cameraCapture: 'image-capture'` in the local glasses configuration and rebuild. To compare that flow before and during audio, also set `photoFirstTrial: true` before rebuilding.

Run `npm run check` to validate the source. The glasses app is based on [Lily’s Rokid integration](https://github.com/qiuyanli1990/rokid-agora) and uses the [Rokid AIUI skill](https://github.com/yodaos-project/AIUI/tree/main/skills/aiui-dev).
