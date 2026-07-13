# 心镜 MindMirror

面向年轻用户的 AI 情绪陪伴 mobile web app。外层产品聚焦语音倾诉、灵魂天气、疗愈音乐、每日修复、长期记忆与隐私安全。

内部保留一套东方象征式映射引擎，用于把情绪、身体、睡眠、关系与压力信号组织成开放式隐喻和行动建议；该模型不会以宫殿、房间或命运解释呈现在用户界面中，也不能用于诊断或预测。

## 运行

```bash
npm install
npm run dev
```

生产检查：

```bash
npm run build
```

## 技术栈

- Next.js 15 App Router、React 19、TypeScript
- Tailwind CSS、Framer Motion、Lucide Icons
- React Context + localStorage 体验版状态
- 星空夜间、晨光浅色、自然绿色主题

## 用户流程

`表达情绪 → AI 倾听与澄清 → 多维状态摘要 → 灵魂天气 → 疗愈音乐/每日修复 → 长期趋势与记忆`

底部导航：发现、记录、倾诉、社区、我的。

主要路由：

- `/`：MindMirror 品牌启动页
- `/onboarding`：陪伴人格、关注主题、年龄与安全同意
- `/dashboard`：情绪陪伴首页
- `/scan`：30 秒语音对话体验
- `/weather`：灵魂天气与状态摘要
- `/music`：疗愈音乐生成体验
- `/ritual`：每日微修复
- `/memory`：7/30/90 天情绪趋势、记忆与洞察
- `/body`：身体觉察
- `/capsule`：情绪时间胶囊
- `/rescue`：呼吸、Grounding 与危机求助
- `/profile`：陪伴人格、主题、隐私、导出与清除

`/palace`、`/gate` 与 `/explore/*` 为旧兼容路由，现已重定向到用户正常流程。

## 安全与隐私

- 高风险文字会停止普通 AI 回复和状态生成。
- 马来西亚体验配置提供 MERS 999 与 Talian HEAL 15555。
- 用户可关闭本地存储、清除记录、导出 JSON、控制导师授权。
- 体验版在全站明确标记 AI、语音、音乐与购买流程的 mock 边界。
- 正式上线必须使用服务端安全分类、地区资源配置、审计记录和人工升级机制。

## 正式 AI 架构

建议增加 `/api/conversation`、`/api/safety`、`/api/weather` 与 `/api/music`。先由安全服务判断风险，再由对话模型输出结构化的倾听、澄清、身体稳定、需要识别与行动建议。象征映射仅作为内部特征层，最终文案必须使用开放表达，并禁止医学、财务、命运或关系结果断言。

语音使用 `MediaRecorder` / Web Audio API 与转写服务；默认不保存原始音频。音乐生成采用异步任务，返回音频 URL、授权状态和审核结果。

## 数据库与合规

正式版建议使用 PostgreSQL / Supabase，区分账号、同意记录、会话摘要、状态、行动、音乐、时间胶囊、安全事件与导师授权。敏感字段加密，提供完整导出、删除、保留期限与审计记录。上线前按市场评估 GDPR、CCPA、PDPA、HIPAA 和未成年人保护要求。

## 部署

```bash
vercel deploy . -y
```

生产发布应在安全、隐私与专业内容评审完成后执行。
