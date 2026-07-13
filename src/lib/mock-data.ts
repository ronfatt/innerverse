import {
  Activity,
  AudioWaveform,
  BadgeCheck,
  BriefcaseBusiness,
  CloudMoon,
  Compass,
  Droplets,
  Gauge,
  HeartPulse,
  Home,
  Lock,
  LucideIcon,
  MessageCircleHeart,
  Music2,
  PersonStanding,
  Settings2,
  ShieldAlert,
  Sparkles,
  TimerReset,
  UsersRound
} from "lucide-react";
import type { ExplorationTheme, Mood, PalaceRoom, PalaceTheme, ThemeMode } from "./palace-types";

export type { Mood, ThemeMode } from "./palace-types";
export type CompanionStyle = "温柔倾听型" | "理性分析型" | "灵性引导型" | "幽默朋友型" | "教练行动型" | "睡前陪伴型";

export type QuickAction = {
  title: string;
  subtitle: string;
  href: string;
  icon: LucideIcon;
  tint: string;
};

export const moods: Mood[] = ["平静", "疲惫", "焦虑", "松弛", "闪光", "敏感"];

export const quickActions: QuickAction[] = [
  {
    title: "心境扫描",
    subtitle: "30 秒语音",
    href: "/scan",
    icon: AudioWaveform,
    tint: "from-cyan-300 to-blue-500"
  },
  {
    title: "灵魂天气",
    subtitle: "AI 洞察",
    href: "/weather",
    icon: CloudMoon,
    tint: "from-fuchsia-300 to-violet-500"
  },
  {
    title: "疗愈音乐",
    subtitle: "专注声景",
    href: "/music",
    icon: Music2,
    tint: "from-emerald-300 to-cyan-500"
  },
  {
    title: "修复仪式",
    subtitle: "每日练习",
    href: "/ritual",
    icon: Sparkles,
    tint: "from-pink-300 to-orange-400"
  }
];

export const bottomNav = [
  { label: "发现", href: "/dashboard", icon: Home },
  { label: "记录", href: "/memory", icon: Activity },
  { label: "倾诉", href: "/scan", icon: HeartPulse },
  { label: "社区", href: "/community", icon: UsersRound },
  { label: "我的", href: "/profile", icon: Compass }
];

export const palaceThemes: PalaceTheme[] = [
  { id: "courtyard", name: "东方庭院", description: "月门、竹影与安静水庭" },
  { id: "forest", name: "山林木屋", description: "林间微光与木质温度" },
  { id: "ocean", name: "海上宫殿", description: "潮汐、长廊与开阔视野" },
  { id: "future", name: "未来神殿", description: "全息光线与极简秩序" },
  { id: "stars", name: "星空庭院", description: "漂浮台阶与深空花园" },
  { id: "minimal", name: "极简现代住宅", description: "留白、自然光与清晰边界" },
  { id: "crystal", name: "水晶宫", description: "折射光、透明感与内在回声" },
  { id: "desert", name: "沙漠神殿", description: "日落石廊与稳定大地" }
];

export const guidePersonas = [
  { id: "guardian", name: "温柔守护者", role: "先接住感受", description: "用温和提问陪你慢慢说清楚" },
  { id: "observer", name: "理性观察者", role: "整理线索", description: "帮助区分事实、感受和需要" },
  { id: "spiritual", name: "灵性向导", role: "象征与意义", description: "在获得许可后使用冥想与灵性语言" },
  { id: "coach", name: "行动教练", role: "回到现实行动", description: "把洞察转为轻量、可执行的下一步" },
  { id: "friend", name: "幽默伙伴", role: "松开压力", description: "以轻松但不轻忽的方式陪伴" },
  { id: "night", name: "睡前陪伴者", role: "安稳收尾", description: "适合夜间降速、呼吸和放松" }
];

export const explorationThemes: ExplorationTheme[] = [
  "整体状态", "事业与方向", "财富与安全感", "感情与关系", "家庭", "健康与身体", "情绪压力", "灵性成长", "重复出现的问题", "我说不上来，只觉得很累"
];

export const soulWeatherMock = {
  sky: "多云转晴",
  flame: "微弱但稳定",
  water: "轻微堵塞",
  garden: "需要照顾",
  gate: "半开",
  keywords: ["边界", "恢复", "重新选择"],
  note: "这些象征用于辅助观察，不代表命运预测或诊断。"
};

const commonThemes: ExplorationTheme[] = ["整体状态", "情绪压力", "我说不上来，只觉得很累"];
export const palaceRooms: PalaceRoom[] = [
  { id: "gate", name: "宫门", domain: "机会、边界、人生方向", description: "观察你如何靠近外界，也如何保护自己的界线。", icon: "door", status: "稳定", access: "完成今日扫描", questions: ["这扇门现在是打开、半开，还是紧闭？", "你站在门前时，身体有什么感觉？"], observations: ["半开着", "紧闭着", "门外很亮", "道路模糊", "有人在等待", "我看到其他画面"], symbolicActions: ["轻轻推开一扇窗", "清理门前道路", "为门加上一道舒适的边界"], emotionalPractices: ["六轮缓慢呼吸", "写下我可以拒绝的一件事"], realWorldActions: ["回复一件拖延的小事", "拒绝一个过度消耗的请求", "为明天确定一个优先事项"], recommendedFor: [...commonThemes, "事业与方向", "感情与关系"] },
  { id: "hall", name: "主殿", domain: "整体生命状态", description: "从光线、秩序与空间感看见此刻的整体状态。", icon: "landmark", status: "明亮", access: "始终可访问", questions: ["大厅里最吸引你注意的是什么？", "这里让你想停留还是离开？"], observations: ["光线柔和", "空间空旷", "有些杂乱", "很安静", "灯光不足", "我看到其他画面"], symbolicActions: ["点亮主灯", "整理中央区域", "打开通风口"], emotionalPractices: ["一分钟身体扫描", "为当下状态命名"], realWorldActions: ["整理眼前一平方米", "吃一顿正常的饭", "把今天任务减少一项"], recommendedFor: [...commonThemes, "家庭"] },
  { id: "bedroom", name: "卧室", domain: "安全感、亲密关系、休息", description: "探索休息、信任与亲密边界的感受。", icon: "bed", status: "待探索", access: "选择关系或休息主题", questions: ["这间房让你感到安全吗？", "你希望谁靠近，又希望谁保持距离？"], observations: ["床很整齐", "窗帘紧闭", "空间温暖", "无法休息", "门没有锁", "我看到其他画面"], symbolicActions: ["拉开窗帘", "整理床铺", "关上一扇需要边界的门"], emotionalPractices: ["睡前呼吸", "写下未说出口的需要"], realWorldActions: ["提前十五分钟放下手机", "向重要的人表达一个真实需要", "为休息保留一小时"], recommendedFor: ["感情与关系", "家庭", "健康与身体", ...commonThemes] },
  { id: "kitchen", name: "厨房", domain: "滋养、资源、生活基础", description: "留意被照顾、资源与日常稳定感，不等同于财运判断。", icon: "cooking", status: "需要照顾", access: "选择安全感主题", questions: ["厨房里有什么气味和温度？", "这里的画面让你想到现实中的哪种匮乏或满足？"], observations: ["食物充足", "桌面空荡", "灯光昏暗", "很有生活气息", "需要清理", "我看到其他画面"], symbolicActions: ["添置一份食物", "擦亮灶台", "打开一盏暖灯"], emotionalPractices: ["喝水并感受吞咽", "写下我已经拥有的支持"], realWorldActions: ["准备一顿正常的饭", "查看本周支出", "完成一项拖延的生活安排"], recommendedFor: ["财富与安全感", "家庭", "健康与身体", ...commonThemes] },
  { id: "study", name: "书房", domain: "思维、学习、事业规划", description: "观察注意力、方向感和未完成事项。", icon: "book", status: "稳定", access: "完成今日扫描", questions: ["书桌上最显眼的东西是什么？", "你想开始、继续，还是暂时放下什么？"], observations: ["桌面清晰", "文件堆积", "窗外有路", "找不到笔", "灵感很多", "我看到其他画面"], symbolicActions: ["清出一块桌面", "翻开一本书", "标记一条道路"], emotionalPractices: ["三分钟自由书写", "把担忧分成可控与不可控"], realWorldActions: ["完成十分钟最小任务", "写下一个职业问题", "预约一次需要的沟通"], recommendedFor: ["事业与方向", "重复出现的问题", "整体状态"] },
  { id: "garden", name: "花园", domain: "人际、成长、生命力", description: "借由植物与路径观察关系和成长空间。", icon: "flower", status: "需要照顾", access: "完成一次探索", questions: ["哪一株植物最吸引你？", "花园里有什么需要靠近或修剪？"], observations: ["正在发芽", "有些枯萎", "路径杂乱", "阳光充足", "没人照顾", "我看到其他画面"], symbolicActions: ["为植物浇水", "修剪枯枝", "清理一条小径"], emotionalPractices: ["想起一个支持你的人", "到户外看天空两分钟"], realWorldActions: ["联系一个信任的人", "结束一次持续消耗的互动", "安排十分钟户外时间"], recommendedFor: ["感情与关系", "家庭", "灵性成长", ...commonThemes] },
  { id: "pool", name: "水池", domain: "情绪流动", description: "水的清澈、速度与深度可作为情绪流动的隐喻。", icon: "waves", status: "需要照顾", access: "完成今日扫描", questions: ["水是静止、流动，还是起伏？", "这片水让你联想到哪一种情绪？"], observations: ["清澈流动", "轻微浑浊", "几乎静止", "水位很高", "有柔和波纹", "我看到其他画面"], symbolicActions: ["清理水面", "打开一条水道", "让水慢慢沉淀"], emotionalPractices: ["为情绪命名", "跟随水声呼吸"], realWorldActions: ["写下一句真实感受", "暂停一次冲动回复", "连续七天记录情绪起伏"], recommendedFor: ["情绪压力", "感情与关系", "重复出现的问题", ...commonThemes] },
  { id: "flame", name: "灯火", domain: "希望、行动力、精神状态", description: "观察光的强弱，探索动力与希望如何被照顾。", icon: "flame", status: "稳定", access: "完成今日扫描", questions: ["灯火现在是什么颜色和强度？", "什么会让它更稳定，而不是更猛烈？"], observations: ["微弱稳定", "忽明忽暗", "温暖明亮", "几乎熄灭", "太过刺眼", "我看到其他画面"], symbolicActions: ["添一盏小灯", "调低过强的光", "保护火苗不被风吹散"], emotionalPractices: ["一句温柔肯定", "回想一个已经做到的瞬间"], realWorldActions: ["完成一个五分钟动作", "取消一项非必要任务", "记录一周恢复能量的时段"], recommendedFor: ["事业与方向", "灵性成长", "情绪压力", ...commonThemes] },
  { id: "storage", name: "储物间", domain: "旧记忆、压抑、未处理事件", description: "在可承受范围内观察被暂时收起的经验。", icon: "archive", status: "待探索", access: "完成两次基础房间探索", questions: ["你愿意先看哪一个角落？", "什么可以只被看见，而不必立刻处理？"], observations: ["箱子很多", "门很重", "有旧物", "空间整齐", "不想靠近", "我看到其他画面"], symbolicActions: ["给箱子贴标签", "只打开一条缝", "把不属于你的东西归还"], emotionalPractices: ["安全地写下一个标题", "确认此刻可以停止"], realWorldActions: ["与可信任的人约一次谈话", "整理一件旧物", "需要时寻找专业支持"], recommendedFor: ["重复出现的问题", "家庭", "情绪压力"] },
  { id: "mirror", name: "镜厅", domain: "自我认知、信念", description: "辨认你如何看待自己，以及哪些声音并不属于你。", icon: "scan-face", status: "待探索", access: "完成一次基础房间探索", questions: ["镜中的你最想说什么？", "哪一句评价让你最想反驳？"], observations: ["看得很清楚", "镜面有雾", "看见多个自己", "不想直视", "感到平静", "我看到其他画面"], symbolicActions: ["擦去一小块雾", "转动镜面角度", "写下一句自己的定义"], emotionalPractices: ["自我同情练习", "区分事实与评价"], realWorldActions: ["停止一次自我羞辱", "记录一个真实优点", "向可信任的人求证一个担忧"], recommendedFor: ["感情与关系", "重复出现的问题", "灵性成长", ...commonThemes] },
  { id: "calm", name: "静心室", domain: "情绪急救", description: "当下先稳定呼吸、身体与安全感。", icon: "heart", status: "明亮", access: "始终可访问", questions: ["此刻的难受有多强？", "你现在最需要陪伴、空间还是实际帮助？"], observations: ["胸口很紧", "思绪停不下来", "想被听见", "需要安静", "需要联系别人", "我说不上来"], symbolicActions: ["调暗灯光", "坐到安全的位置", "让门保持可离开的状态"], emotionalPractices: ["30 秒呼吸", "五感 grounding"], realWorldActions: ["联系可信任的人", "离开危险环境", "必要时联系当地紧急支持"], recommendedFor: ["情绪压力", "健康与身体", "我说不上来，只觉得很累"] },
  { id: "sound", name: "灵音阁", domain: "声音疗愈", description: "把今日天象、元素和情绪转成一段元辰之音。", icon: "music", status: "明亮", access: "生成元辰天象", questions: ["今天哪一种声音最能承接你？", "你希望音乐帮助你稳定、流动还是行动？"], observations: ["水声", "古琴", "呼吸节奏", "钵音", "低频氛围", "我想自定义"], symbolicActions: ["敲响一枚音钵", "让水声流过房间", "调低节奏"], emotionalPractices: ["声音呼吸同步", "闭眼聆听三分钟"], realWorldActions: ["保存今日元辰之音", "睡前播放一次", "记录听前听后感受"], recommendedFor: ["情绪压力", "灵性成长", "健康与身体", ...commonThemes] },
  { id: "time", name: "时光阁", domain: "过去与未来", description: "保存此刻的画面、担忧和想交给未来的话。", icon: "clock", status: "稳定", access: "完成一次探索", questions: ["你想让未来的自己记得什么？", "有什么担忧可以暂时交给时间？"], observations: ["一封信", "一段声音", "一幅宫殿画面", "一个未完成目标", "想放下的情绪", "我看到其他画面"], symbolicActions: ["封存一封信", "放下一件象征物", "设定开启日期"], emotionalPractices: ["给未来的自己一句祝福", "记录现在的身体感受"], realWorldActions: ["创建 30 天胶囊", "写下一个可衡量目标", "设定温和提醒"], recommendedFor: ["灵性成长", "重复出现的问题", ...commonThemes] },
  { id: "body", name: "身体殿", domain: "身体觉察", description: "通过发光轮廓留意身体信号，不构成医疗诊断。", icon: "body", status: "稳定", access: "始终可访问", questions: ["身体哪里最需要被注意？", "这种感觉是紧绷、疼痛、冷热、麻木还是压迫？"], observations: ["肩颈紧绷", "胸口压迫", "胃部不适", "喉咙发紧", "双腿沉重", "其他感觉"], symbolicActions: ["让光停留在不适部位", "松开肩膀", "把双脚放回地面"], emotionalPractices: ["渐进式放松", "温和伸展"], realWorldActions: ["喝水并休息", "记录症状变化", "持续或严重不适时寻求医疗帮助"], recommendedFor: ["健康与身体", "情绪压力", ...commonThemes] }
];

export const secondaryNav = [
  { label: "急救", href: "/rescue", icon: ShieldAlert },
  { label: "身体", href: "/body", icon: PersonStanding },
  { label: "音乐", href: "/music", icon: Music2 },
  { label: "胶囊", href: "/capsule", icon: TimerReset },
  { label: "设置", href: "/companion", icon: Settings2 },
  { label: "方案", href: "/business", icon: BriefcaseBusiness },
  { label: "社区", href: "/community", icon: UsersRound }
];

export const trends = [
  { tag: "晚间松弛", value: "82%", note: "更多人选择低频呼吸" },
  { tag: "关系边界", value: "+18", note: "匿名倾诉热度上升" },
  { tag: "睡前仪式", value: "9.4k", note: "收藏次数最高" }
];

export const musicTracks = [
  { title: "月光漂浮", mood: "睡前", duration: "12:40", gradient: "from-cyan-300 to-violet-500" },
  { title: "粉紫星云", mood: "修复", duration: "08:18", gradient: "from-fuchsia-300 to-pink-500" },
  { title: "海底呼吸", mood: "专注", duration: "16:05", gradient: "from-emerald-300 to-cyan-500" }
];

export const rituals = [
  "写下一个今天已经足够好的瞬间",
  "做 6 轮 4-7-8 呼吸",
  "给身体一个不被评价的伸展",
  "选择一句温柔的话发给明天的自己"
];

export const microHealings = [
  { title: "喝一杯水", note: "让身体先被照顾到", icon: Droplets },
  { title: "离开手机 3 分钟", note: "给神经系统一小段空白", icon: TimerReset },
  { title: "深呼吸 5 次", note: "慢慢数，不用完美", icon: HeartPulse },
  { title: "感谢一个人", note: "发一句真诚但轻的感谢", icon: MessageCircleHeart },
  { title: "写下想放下的事", note: "只写一句也可以", icon: Sparkles },
  { title: "看天空 2 分钟", note: "把视线交还给远方", icon: CloudMoon }
];

export const memoryPoints = [
  { day: "周一", value: 44 },
  { day: "周二", value: 58 },
  { day: "周三", value: 51 },
  { day: "周四", value: 68 },
  { day: "周五", value: 76 },
  { day: "周六", value: 64 },
  { day: "周日", value: 83 }
];

export const stateDimensions = [
  { key: "emotion", label: "情绪", value: 76, note: "柔和但有轻微波动" },
  { key: "energy", label: "精力", value: 58, note: "适合低刺激安排" },
  { key: "stress", label: "压力", value: 42, note: "可被呼吸练习缓冲" },
  { key: "sleep", label: "睡眠", value: 64, note: "今晚建议提前降噪" },
  { key: "body", label: "身体紧绷", value: 46, note: "肩颈信号较明显" },
  { key: "social", label: "社交意愿", value: 52, note: "小范围连接即可" },
  { key: "focus", label: "专注度", value: 69, note: "适合一件小任务" },
  { key: "spirit", label: "灵性状态", value: 81, note: "适合静心或祷告式音乐" }
];

export const voiceSignals = [
  { label: "语速", value: "偏快", score: 72 },
  { label: "停顿", value: "中等", score: 58 },
  { label: "音量", value: "稳定", score: 66 },
  { label: "疲惫度", value: "轻微", score: 44 },
  { label: "紧张程度", value: "可调节", score: 61 }
];

export const healingPlan = [
  { period: "现在 1 分钟", task: "跟随 6 次缓慢呼吸，然后喝一口水。", done: false },
  { period: "今晚", task: "播放 12 分钟低频声景，写下一个想放下的念头。", done: false },
  { period: "未来 7 天", task: "每天选择一张微疗愈卡，观察睡眠和肩颈变化。", done: false }
];

export const companionStyles: CompanionStyle[] = [
  "温柔倾听型",
  "理性分析型",
  "灵性引导型",
  "幽默朋友型",
  "教练行动型",
  "睡前陪伴型"
];

export const themeModes = [
  { id: "night" as ThemeMode, title: "星空夜间", note: "深蓝宇宙、粉紫青色霓虹" },
  { id: "morning" as ThemeMode, title: "晨光浅色", note: "柔和晨雾、低压浅色界面" },
  { id: "forest" as ThemeMode, title: "自然绿色", note: "植物绿、舒缓自然感" }
];

export const generatedTracks = [
  { title: "今晚的柔软回声", mood: "松弛", style: "自然音", duration: "10:00", gradient: "from-emerald-300 to-cyan-500" },
  { title: "焦虑转晴练习曲", mood: "焦虑", style: "冥想式", duration: "07:30", gradient: "from-fuchsia-300 to-violet-500" }
];

export const memoryInsights = [
  { title: "反复触发事件", value: "临时变动、未回复消息", icon: ShieldAlert },
  { title: "关系线索", value: "亲密关系中的边界感会影响胸口紧绷", icon: UsersRound },
  { title: "睡眠影响", value: "睡少于 6.5 小时后，次日下午更容易敏感", icon: CloudMoon },
  { title: "有效疗愈方式", value: "低频音乐、写一句放下、短时间散步", icon: BadgeCheck },
  { title: "最佳恢复时段", value: "21:30 后进行声音疗愈，稳定度平均 +18%", icon: Gauge }
];

export const bodyParts = [
  { id: "head", label: "头部", top: "8%", left: "50%", note: "思绪密度、太阳穴紧绷" },
  { id: "eyes", label: "眼睛", top: "13%", left: "37%", note: "视觉疲劳与刺激负荷" },
  { id: "throat", label: "喉咙", top: "23%", left: "50%", note: "表达困难或吞咽般的紧张" },
  { id: "neck", label: "肩颈", top: "28%", left: "50%", note: "压力和边界议题常在这里出现" },
  { id: "chest", label: "胸口", top: "39%", left: "50%", note: "呼吸、压迫感与情绪变化" },
  { id: "stomach", label: "胃部", top: "52%", left: "50%", note: "不确定感与身体反应" },
  { id: "waist", label: "腰背", top: "64%", left: "50%", note: "疲惫、支撑感不足" },
  { id: "hands", label: "双手", top: "56%", left: "18%", note: "用力、发冷或麻木感" },
  { id: "legs", label: "双腿", top: "82%", left: "50%", note: "沉重、行动能量与落地感" }
];

export const capsules = [
  { title: "30 天前的自己", then: "我不知道自己能不能稳定下来。", now: "你已经完成 8 次微疗愈，也更会求助。", opensIn: "已开启" },
  { title: "写给 90 天后", then: "希望那时的我更温柔地生活。", now: "等待未来的你回来读取。", opensIn: "63 天后" }
];

export const premiumFeatures = [
  "无限 AI 陪伴",
  "长期记忆",
  "专属音乐",
  "深度报告",
  "睡前陪伴",
  "多人格模式",
  "时间胶囊"
];

export const b2bTargets = ["企业", "学校", "大学", "月子中心", "疗愈中心", "教会", "NGO", "保险公司"];

export const crisisKeywords = ["自伤", "轻生", "活不下去", "伤害自己", "结束生命"];

export const communityPosts = [
  { name: "匿名星球 07", mood: "松弛", text: "今天没有逼自己立刻变好，只是认真吃了一顿饭。", hearts: 128 },
  { name: "匿名星球 21", mood: "敏感", text: "原来承认我累了，并不会让世界塌下来。", hearts: 96 },
  { name: "匿名星球 42", mood: "闪光", text: "完成了一件拖了很久的小事，像打开了一扇窗。", hearts: 173 }
];

export const privacyItems = [
  { title: "匿名社区默认隐藏身份", icon: Lock },
  { title: "语音扫描仅保留情绪摘要", icon: HeartPulse },
  { title: "长期记忆可随时清除", icon: Sparkles }
];
