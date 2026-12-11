Use [Agora Skills](https://github.com/AgoraIO/skills) and the Agora CLI to connect Shengwang ConvoAI to Rokid Glasses. Use my app name and purpose, with **深圳导游** as the default example. I want to say “嗨 Rokid，打开深圳导游” and see the app open in Chinese.

Start from the Shenzhen Guide recipe in this repository. It uses the glasses call flow from [Lily’s Rokid example](https://github.com/qiuyanli1990/rokid-agora). Follow the ConvoAI example in Agora Skills to configure the agent in code. Use Fengming Chinese ASR, MiniMax-M3 with thinking disabled, and MiniMax TTS as configured in examples/server/guide-models.js. Use Chinese for the interface and the conversation with the wearer. Caption each utterance in the language spoken. When I ask how to say something, give me a polite Chinese phrase. When I ask you to speak to someone for me, say just the Chinese message and pause.

Customize the guide’s runtime system prompt and greeting in `examples/server/shenzhen-guide-prompt.js`. Use a short greeting that lets me choose the topic. Make the guide curious about what catches my attention in Shenzhen. If I am interested in ceramics, for example, help me look more closely or ask the maker a question. Speak in one or two short sentences at a time. Follow a change of subject immediately. When I correct a plan, use the new detail and keep the parts that still apply. [Recipe role definition](../examples/server/shenzhen-guide-prompt.js)

Let me start with voice alone. During a call, I can choose “拍照” to share what I am looking at. Enable text and image input for the agent. Acknowledge the photo on the glasses after it reaches the agent. Use the photo my question refers to. If I move to a new place or object, use a previous photo only when I refer back to it. If the answer depends on a detail you cannot read, ask what it says or invite a closer photo.

Use the session service provided by the organizers if one is available. The service holds the App Certificate, issues temporary credentials, and starts and stops calls. When setting up the service, use the Agora CLI to sign in to the cn region and bind the test project. Start one real agent, verify that its status is RUNNING, then end the session. Use the inline ConvoAI configuration without a Studio pipeline ID. Have me register my own MiniMax account at https://platform.minimax.cn and claim the new-user RMB 15 trial credit subject to account conditions. I will create my own API key and fill MINIMAX_LLM_API_KEY and MINIMAX_TTS_API_KEY in examples/server/.env.shengwang locally; the same key can be used with both permissions. Do not request or print the key in chat. Start the backend with npm run example:server:cn after I fill it in.

From the Ready screen, one tap on the glasses temple should start exactly one call. Verify the simulator’s temple Tap control and the on-screen button separately. On the glasses, confirm that you hear the greeting.

Show live captions on the lens during the call. Identify which words I said and which words the guide said. Have the session service subscribe to Agora Signaling and relay partial and final text for each turn. The glasses should keep one caption request open and request the next update as soon as the service replies. If live text is unavailable, keep the audio running and show completed turns from the session history. Say “我喜欢现场音乐” slowly. Check that the first words appear before I finish, then check the guide’s reply.

Package the project with the [Rokid AIUI Skill](https://github.com/yodaos-project/AIUI/tree/main/skills/aiui-dev). Check that the package downloaded from Rokid Studio still contains the glasses SDK.

Use any of these checks, in any order. Replace the object, person, or plans with something from the room. For the correction, keep both turns in the same call.

- Face a poster and tap “拍照”. Wait for “照片已收到，请提问”. Then ask, “这张海报上哪些字说明了作者是谁？” Check the answer against what you can actually read.
- Say, “我喜欢手工陶瓷。怎么礼貌地问作者能不能试试拉坯？” Listen for a short Chinese phrase you could say aloud.
- Say, “帮我告诉朋友，我们三点在入口见。” While the guide is speaking, say “改成四点，地点不变。” Listen for four o’clock and the same entrance in the revised message.
