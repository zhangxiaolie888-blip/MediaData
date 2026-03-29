import type {
  ActivePlatform,
  ContentDay,
  DailyReport,
  MonitorCategory,
  MonitorContentItem,
  TopicInsight
} from "@/lib/types";

const platforms: ActivePlatform[] = ["抖音", "小红书", "微博", "B站"];
const weekLabels = ["周六", "周五", "周四", "周三", "周二", "周一", "周日"];

const authorPool: Record<ActivePlatform, string[]> = {
  抖音: ["增长黑盒", "普通人做 AI 产品", "工具猎人阿泽"],
  小红书: ["Mia 做产品", "AI 产品黄叔", "内容策略局"],
  微博: ["Agent 研究社", "科技行业观察", "产品观察笔记"],
  B站: ["代码之外", "独立开发实验室", "AI 实战频道"]
};

function contentItem(
  prefix: string,
  date: string,
  index: number,
  platform: ActivePlatform,
  title: string,
  summary: string,
  matchedKeywords: string[],
  heat: number,
  isTrending: boolean
): MonitorContentItem {
  return {
    id: `${prefix}-${date}-${index}`,
    title,
    summary,
    platform,
    author: authorPool[platform][index % authorPool[platform].length],
    publishedAt: `${9 + (index % 7)}:${index % 2 === 0 ? "15" : "40"}`,
    heat,
    matchedKeywords,
    isTrending,
    url: `https://example.com/${prefix}/${date}/${index}`
  };
}

function topic(
  id: string,
  title: string,
  summary: string,
  reason: string,
  growthPotential: string,
  platforms: ActivePlatform[],
  keywords: string[],
  sourceHeat: number
): TopicInsight {
  return {
    id,
    title,
    summary,
    reason,
    growthPotential,
    platforms,
    keywords,
    sourceHeat
  };
}

const claudecodeContentDays: ContentDay[] = [
  {
    date: "03-29",
    weekLabel: weekLabels[0],
    totalCount: 28,
    heatLabel: "高热峰值",
    hasReport: true,
    items: [
      contentItem("claude", "03-29", 0, "B站", "3 小时复盘 Claude Code 工作流，为什么团队协作效率更高", "从需求澄清、上下文共享到最终交付完整拆解 Agent 协作链路，评论区集中讨论团队提效。", ["Claude Code", "Agent 开发"], 97, true),
      contentItem("claude", "03-29", 1, "小红书", "Vibe Coding 到底是不是伪命题？为什么 PM 也该学 prompt review", "从产品经理视角切入代码生成，强调先审任务再审代码的协作方式。", ["AI 编程", "开发提效"], 94, true),
      contentItem("claude", "03-29", 2, "微博", "一张图看懂 Cursor、Claude Code、Windsurf 的定位差异", "图解型内容传播很快，用户更想知道不同团队规模该怎么选。", ["Cursor 替代", "Claude Code"], 89, true),
      contentItem("claude", "03-29", 3, "抖音", "90 秒看懂 Agent 如何帮运营写日报、提周报、拉选题", "真实办公场景演示 Agent 协同，评论里大量用户在追问模板和知识库接法。", ["Agent 开发", "开发提效"], 92, true),
      contentItem("claude", "03-29", 4, "小红书", "AI 代码审查没有那么神，但这 4 个场景真的省时间", "用户更买账的是具体场景和踩坑总结，而不是泛泛而谈的工具吹捧。", ["代码审查自动化"], 85, false),
      contentItem("claude", "03-29", 5, "抖音", "一个人做项目时，什么时候该把任务交给多个 Agent", "强调串行思维和并行拆解的差异，适合被转化成方法论选题。", ["Agent 开发"], 84, false)
    ]
  },
  {
    date: "03-28",
    weekLabel: weekLabels[1],
    totalCount: 24,
    heatLabel: "热度上升",
    hasReport: true,
    items: [
      contentItem("claude", "03-28", 0, "小红书", "Claude Code 上手第一周，我整理了 7 个最容易踩的坑", "内容情绪真实、收藏率高，说明新手避坑型内容需求旺盛。", ["Claude Code"], 91, true),
      contentItem("claude", "03-28", 1, "B站", "为什么 AI 编程没有替代开发，反而放大了需求理解能力", "从需求、测试和评审三个阶段讲清楚 AI 工具的边界。", ["AI 编程"], 88, true),
      contentItem("claude", "03-28", 2, "微博", "今天最火的 Agent 讨论不是技术，而是管理方式", "话题焦点从模型能力转向团队流程，适合延展成管理视角内容。", ["Agent 开发"], 83, false),
      contentItem("claude", "03-28", 3, "抖音", "开发提效不是让你写更快，而是让返工更少", "短视频切中了管理者和执行者共同痛点。", ["开发提效"], 86, true),
      contentItem("claude", "03-28", 4, "B站", "实测 5 种 prompt 结构，哪种最适合代码重构任务", "实验对比型视频解释清晰，容易沉淀为模板内容。", ["AI 编程", "开发提效"], 84, false)
    ]
  },
  {
    date: "03-27",
    weekLabel: weekLabels[2],
    totalCount: 21,
    heatLabel: "稳定高位",
    hasReport: true,
    items: [
      contentItem("claude", "03-27", 0, "微博", "为什么说 AI Coding 的下一阶段是协作协议，而不是更大模型", "观点强、争议大，适合延展成趋势判断型选题。", ["Agent 开发"], 88, true),
      contentItem("claude", "03-27", 1, "小红书", "把运营需求翻译成 Agent 可执行任务，我用这个模板最顺手", "贴近非技术用户，评论区对模板和案例非常感兴趣。", ["Claude Code", "Agent 开发"], 87, true),
      contentItem("claude", "03-27", 2, "抖音", "三步教你把选题分析任务交给 AI 跑通", "内容示例清晰，适合被拆成方法论轮播图。", ["开发提效"], 82, false),
      contentItem("claude", "03-27", 3, "B站", "AI 真的能做 code review 吗？从 12 个 case 说结论", "结构完整、证据充分，用户对边界讨论非常集中。", ["代码审查自动化"], 90, true)
    ]
  },
  {
    date: "03-26",
    weekLabel: weekLabels[3],
    totalCount: 18,
    heatLabel: "热点分散",
    hasReport: true,
    items: [
      contentItem("claude", "03-26", 0, "小红书", "个人开发者用 Claude Code，最应该先搭哪 3 个工作流", "以工作流组合切入，比单点功能介绍更容易引发收藏。", ["Claude Code"], 84, false),
      contentItem("claude", "03-26", 1, "微博", "管理者为什么开始关心 AI 编程工具的过程可见性", "从管理和合规角度切题，适合做 B 端向话题。", ["AI 编程"], 80, false),
      contentItem("claude", "03-26", 2, "抖音", "别再只对比速度了，AI 开发真正拉开差距的是返工率", "抓住结果指标，让讨论更落到业务价值。", ["开发提效"], 81, false),
      contentItem("claude", "03-26", 3, "B站", "Agent 工具越来越多，团队到底该怎么选", "评论中出现大量不同团队阶段对应方案的提问。", ["Cursor 替代", "Agent 开发"], 85, true)
    ]
  },
  {
    date: "03-25",
    weekLabel: weekLabels[4],
    totalCount: 19,
    heatLabel: "热度回升",
    hasReport: true,
    items: [
      contentItem("claude", "03-25", 0, "微博", "今天最受关注的不是模型，而是上下文工程", "用户开始接受上下文管理是新的基本功。", ["Claude Code"], 83, false),
      contentItem("claude", "03-25", 1, "小红书", "AI 编程工具选型：个人博主和 10 人团队完全不是一回事", "细分人群视角明确，适合延展出系列内容。", ["Cursor 替代", "AI 编程"], 86, true),
      contentItem("claude", "03-25", 2, "抖音", "运营也能用 Agent 做分析，但前提是先定义任务边界", "界定边界的说法很抓人，评论偏理性讨论。", ["Agent 开发"], 82, false),
      contentItem("claude", "03-25", 3, "B站", "我把 code review 流程交给 AI 后，最意外的是沟通成本下降", "从沟通提效而非单纯代码质量切入，有差异化。", ["代码审查自动化"], 87, true)
    ]
  },
  {
    date: "03-24",
    weekLabel: weekLabels[5],
    totalCount: 16,
    heatLabel: "长尾观察",
    hasReport: false,
    items: [
      contentItem("claude", "03-24", 0, "B站", "别神化 Claude Code，它更像一个严格的协作型实习生", "比喻鲜明，适合做认知纠偏类内容。", ["Claude Code"], 82, false),
      contentItem("claude", "03-24", 1, "小红书", "从 0 到 1 配出自己的 Agent 任务卡，我踩过的 5 个坑", "强经验感内容，适合沉淀为模板。", ["Agent 开发"], 80, false),
      contentItem("claude", "03-24", 2, "微博", "AI 编程赛道最缺的不是教程，而是任务拆解范式", "观点型短内容，容易做图文二创。", ["AI 编程"], 79, false),
      contentItem("claude", "03-24", 3, "抖音", "一分钟看懂为什么你的 AI 工具总在胡说八道", "把问题归因到上下文质量，观众反馈积极。", ["开发提效"], 78, false)
    ]
  },
  {
    date: "03-23",
    weekLabel: weekLabels[6],
    totalCount: 15,
    heatLabel: "周末蓄水",
    hasReport: false,
    items: [
      contentItem("claude", "03-23", 0, "小红书", "这周最值得收藏的 5 个 AI 编程提示词结构", "结构化表达强，适合作为合集内容。", ["AI 编程"], 81, false),
      contentItem("claude", "03-23", 1, "微博", "为什么越来越多人把 Agent 看成新型协作者而不是工具", "认知升级视角明确，适合观点延展。", ["Agent 开发"], 80, false),
      contentItem("claude", "03-23", 2, "B站", "周末实测：用 Claude Code 做一个小工具到底快多少", "实测体验带动讨论，适合做案例拆解。", ["Claude Code", "开发提效"], 83, true),
      contentItem("claude", "03-23", 3, "抖音", "怎么让 AI 帮你先把任务问清楚", "聚焦需求澄清，适合做日常办公场景视频。", ["开发提效"], 79, false)
    ]
  }
];

const claudecodeReports: DailyReport[] = [
  {
    date: "03-29",
    summary: "用户对“AI 编程如何真正进入团队协作流”关注度显著上升，真实工作流拆解比单纯工具对比更能引发互动。",
    sampleCount: 10,
    topicCount: 4,
    hotSignals: ["团队协作流", "Prompt Review", "Agent 任务拆解", "过程可见性"],
    audienceFocus: ["非技术角色如何参与 AI 开发", "AI 编程到底适合哪些团队", "如何降低返工率"],
    aiInsights: [
      "高热内容几乎都在强调把 AI 放进真实流程，而不是强调单次生成能力。",
      "运营和产品角色对如何写出好任务的兴趣明显高于如何写出好代码。",
      "图解对比和真实流程复盘两种内容形式最容易形成收藏。"
    ],
    topics: [
      topic("claude-r1", "AI 编程进入团队协作后，真正改变的是哪一步", "从需求澄清、上下文同步到结果复盘，拆解 AI 编程工具进入团队后的真实协作链路。", "用户已经不满足于工具介绍，更关心团队实际怎么用、流程怎么改。", "适合延展为系列内容，覆盖产品、运营、开发和管理者四类角色视角。", ["B站", "小红书"], ["Claude Code", "Agent 开发"], 97),
      topic("claude-r2", "Prompt Review 为什么会成为新的协作能力", "围绕先审任务再审代码的方法，解释为什么 Prompt Review 可能是 AI 时代新的协作节点。", "评论区大量用户都在问怎么判断 prompt 好不好，说明方法论型内容有明确需求。", "可衍生模板、清单、案例拆解和岗位视角系列，具备持续输出空间。", ["小红书", "微博"], ["AI 编程", "开发提效"], 94),
      topic("claude-r3", "个人提效和团队提效之间，差的不是工具而是协议", "聚焦多人协作时的交接规则、上下文记录方式和任务分发标准。", "这类选题具备认知升级属性，容易在中高阶用户中形成讨论与转发。", "适合做行业观点长文，也适合做场景型短视频切片。", ["微博", "B站"], ["Agent 开发", "Claude Code"], 89),
      topic("claude-r4", "运营如何借 Agent 做日报、复盘和选题分析", "用内容运营场景举例，让非开发角色看到 AI 协作的直接收益。", "这类内容能扩大受众面，把 AI 编程从技术人群拓展到业务团队。", "后续可扩展为工作流模版、任务卡模版和权限协作说明。", ["抖音", "小红书"], ["开发提效", "Agent 开发"], 92)
    ]
  },
  {
    date: "03-28",
    summary: "新手避坑和工具边界成为昨日主轴，用户更愿意收藏基于实际案例的经验整理，而不是泛泛而谈的模型宣传。",
    sampleCount: 10,
    topicCount: 3,
    hotSignals: ["新手避坑", "工具边界", "需求理解能力"],
    audienceFocus: ["AI 编程常见误区", "个人和团队的使用差异", "什么时候不该用 AI"],
    aiInsights: [
      "经验盘点类内容在小红书平台表现最稳定。",
      "强调边界感的内容能提升信任，不会让用户产生被营销的排斥感。"
    ],
    topics: [
      topic("claude-r5", "Claude Code 新手最容易踩的 7 个坑", "从需求表达、上下文堆叠、结果校验三部分做避坑整理。", "新工具导入阶段，用户最想知道的是怎么少走弯路。", "适合做高收藏图文和 checklist 下载内容。", ["小红书", "B站"], ["Claude Code"], 91),
      topic("claude-r6", "为什么 AI 编程不会替代开发，反而抬高了需求理解门槛", "通过真实案例解释需求理解、测试与评审能力为何更加重要。", "这个角度可以帮助品牌建立理性可信的专业人设。", "可持续延展到产品经理、运营、开发三类岗位分支选题。", ["B站", "微博"], ["AI 编程"], 88),
      topic("claude-r7", "开发提效不是更快写完，而是更少返工", "把关注点从速度转到返工率和协作成本，强化结果导向。", "管理者和执行者都能共鸣，便于打通更广受众。", "适合做短视频观点表达和信息图内容。", ["抖音", "微博"], ["开发提效"], 86)
    ]
  },
  {
    date: "03-27",
    summary: "用户对协作协议和任务模板的讨论升温，说明内容方向可以从工具技巧转向流程设计。",
    sampleCount: 8,
    topicCount: 3,
    hotSignals: ["协作协议", "任务模板", "Code Review"],
    audienceFocus: ["如何写 Agent 任务", "流程标准化", "AI review 可用范围"],
    aiInsights: [
      "模板和协议类内容有很强的二次传播潜力。",
      "从工具能力切到工作流资产会更容易形成系列。"
    ],
    topics: [
      topic("claude-r8", "AI Coding 的下一阶段，是协作协议而不是更大模型", "从组织协作角度解释为什么大家开始关注规则、接口和交接。", "观点有张力，适合做引发讨论的主张型内容。", "可衍生为协议模版、案例复盘和团队实践专题。", ["微博", "B站"], ["Agent 开发"], 88),
      topic("claude-r9", "把运营需求翻译成 Agent 任务的万能模板", "通过具体案例展示如何把模糊诉求转成可执行任务卡。", "非技术用户的需求仍然很大，模板内容具备很强收藏价值。", "适合轮播图、可下载模版和直播拆解。", ["小红书", "抖音"], ["Claude Code", "Agent 开发"], 87),
      topic("claude-r10", "AI Code Review 到底能抓到哪些问题，哪些抓不到", "利用 case 对比形成高信任的边界认知内容。", "这类内容有助于建立专业度，也适合承接企业用户关注。", "适合延展为行业案例拆解系列。", ["B站"], ["代码审查自动化"], 90)
    ]
  },
  {
    date: "03-26",
    summary: "昨日热度虽分散，但个人工作流搭建和团队选型是两个可继续累积的长期方向。",
    sampleCount: 7,
    topicCount: 3,
    hotSignals: ["个人工作流", "团队选型", "结果指标"],
    audienceFocus: ["先搭什么流程", "团队怎么选工具", "如何量化收益"],
    aiInsights: ["用户对从 0 到 1 怎么配始终有稳定需求。", "B 端向决策内容热度不高，但决策价值更高。"],
    topics: [
      topic("claude-r11", "个人开发者应该先搭哪 3 个 Claude Code 工作流", "聚焦最容易见效的三类工作流，让入门更有抓手。", "比泛泛介绍功能更有行动指引。", "适合做入门系列第一篇。", ["小红书", "B站"], ["Claude Code"], 84),
      topic("claude-r12", "管理者开始关心 AI 编程工具的过程可见性，背后在担心什么", "从风险、协作和交付稳定性解释管理者的新关注点。", "这是一个差异化的 B 端切口。", "后续可拓展到企业实践、权限机制和协作规范。", ["微博"], ["AI 编程"], 80),
      topic("claude-r13", "比较 AI 工具时，为什么返工率比速度更重要", "用业务结果视角替代工具参数视角，让讨论更接地气。", "这会帮助内容跳出参数党讨论，走向真实业务价值。", "适合短视频、图文和直播话题三种形式。", ["抖音", "B站"], ["开发提效"], 85)
    ]
  },
  {
    date: "03-25",
    summary: "用户对上下文工程与人群细分选型兴趣明显，说明具体情境下如何决策比宏观判断更受欢迎。",
    sampleCount: 8,
    topicCount: 4,
    hotSignals: ["上下文工程", "人群细分", "任务边界"],
    audienceFocus: ["不同团队怎么选", "怎么写上下文", "运营场景如何落地"],
    aiInsights: ["情境化决策内容比抽象对比更容易引发收藏。", "运营场景仍是破圈的重要入口。"],
    topics: [
      topic("claude-r14", "为什么上下文工程会成为 AI 编程的新基本功", "帮助用户理解结果质量与上下文质量之间的直接关系。", "具备认知升级效果，适合做高密度知识内容。", "可拓展成写法模版、上下文层级设计和错误案例分析。", ["微博", "B站"], ["Claude Code"], 83),
      topic("claude-r15", "个人博主和 10 人团队，AI 编程工具选型为什么完全不同", "用人群切片讲清决策依据，增强内容针对性。", "选型问题天然具备搜索和收藏价值。", "适合做系列化内容矩阵。", ["小红书", "微博"], ["Cursor 替代", "AI 编程"], 86),
      topic("claude-r16", "运营用 Agent 做分析，第一步不是提问，而是定义任务边界", "通过业务场景强调任务定义的重要性。", "容易被业务角色共鸣，并形成认知转折。", "适合做培训型内容或工作坊导流内容。", ["抖音", "小红书"], ["Agent 开发"], 82),
      topic("claude-r17", "把 Code Review 交给 AI 后，为什么沟通成本反而下降了", "从跨角色沟通角度切入，比单纯技术效率更有新意。", "适合触达管理者和协作型团队。", "可拓展到协作流程优化专题。", ["B站"], ["代码审查自动化"], 87)
    ]
  }
];

const vibecodingContentDays: ContentDay[] = [
  {
    date: "03-29",
    weekLabel: weekLabels[0],
    totalCount: 31,
    heatLabel: "情绪高峰",
    hasReport: true,
    items: [
      contentItem("vibe", "03-29", 0, "抖音", "我用 1 小时做出一个可上线小工具，Vibe Coding 到底改变了什么", "内容集中强调以前做不了、现在敢开始，评论区围绕门槛降低展开。", ["Vibe Coding", "独立开发"], 95, true),
      contentItem("vibe", "03-29", 1, "小红书", "不会写代码的人，怎么和 AI 一起把产品想法跑出来", "对非技术用户特别友好，收藏率很高。", ["Vibe Coding", "产品原型"], 93, true),
      contentItem("vibe", "03-29", 2, "微博", "今天最火的一句话：别问会不会写代码，先问能不能把需求说清楚", "观点高度概括，传播性强。", ["Vibe Coding", "产品思维"], 89, true),
      contentItem("vibe", "03-29", 3, "B站", "7 个真实项目告诉你，Vibe Coding 最适合做什么、不适合做什么", "案例密度高，容易沉淀为系列。", ["独立开发", "AI 建站"], 91, true),
      contentItem("vibe", "03-29", 4, "抖音", "为什么很多人做了 Demo 却做不出产品", "从产品验证和场景闭环切入，有很强讨论度。", ["产品原型"], 87, false)
    ]
  },
  {
    date: "03-28",
    weekLabel: weekLabels[1],
    totalCount: 27,
    heatLabel: "高热持续",
    hasReport: true,
    items: [
      contentItem("vibe", "03-28", 0, "小红书", "我把灵感直接丢给 AI，结果最难的竟然不是代码", "内容强调用户研究和场景定义的重要性。", ["Vibe Coding", "产品思维"], 90, true),
      contentItem("vibe", "03-28", 1, "B站", "独立开发者用 Vibe Coding 做 MVP，最该看的不是 UI 而是留存", "从业务指标切入更成熟。", ["独立开发", "MVP"], 89, true),
      contentItem("vibe", "03-28", 2, "微博", "Vibe Coding 热门背后，本质是表达型创作在变简单", "偏趋势解读，适合观点内容。", ["Vibe Coding"], 84, false),
      contentItem("vibe", "03-28", 3, "抖音", "3 个最适合普通人试水的 AI 产品方向", "实操导向强，易引发评论咨询。", ["AI 建站", "产品原型"], 88, true)
    ]
  },
  {
    date: "03-27",
    weekLabel: weekLabels[2],
    totalCount: 22,
    heatLabel: "趋势稳步",
    hasReport: true,
    items: [
      contentItem("vibe", "03-27", 0, "抖音", "做产品不是把页面堆出来，为什么 Vibe Coding 反而更考验你会不会做取舍", "观点鲜明，适合认知类内容。", ["产品思维"], 86, false),
      contentItem("vibe", "03-27", 1, "小红书", "Vibe Coding 不是偷懒，而是换了一种表达能力", "把能力定义从 coding 转向表达和组织。", ["Vibe Coding"], 88, true),
      contentItem("vibe", "03-27", 2, "微博", "今天用户最关注的，是不会技术能不能真的做出能卖的东西", "用户围绕商业化与验证展开讨论。", ["独立开发"], 83, false),
      contentItem("vibe", "03-27", 3, "B站", "我用 AI 一周做了 3 个 MVP，最后真正值得继续做的只有 1 个", "强调验证和取舍，很适合案例拆解。", ["MVP", "产品原型"], 89, true)
    ]
  },
  {
    date: "03-26",
    weekLabel: weekLabels[3],
    totalCount: 20,
    heatLabel: "中高热",
    hasReport: true,
    items: [
      contentItem("vibe", "03-26", 0, "小红书", "不会代码也能做产品，但你得先会问对问题", "把提问能力当成核心能力来讲。", ["Vibe Coding"], 87, true),
      contentItem("vibe", "03-26", 1, "抖音", "产品原型为什么总停在炫技，缺的是验证闭环", "从闭环角度讲产品方法，适合进阶用户。", ["产品原型", "MVP"], 85, false),
      contentItem("vibe", "03-26", 2, "B站", "独立开发的速度是快了，可为什么还是赚不到钱", "将商业化问题摆上台面，容易引发深度讨论。", ["独立开发"], 88, true),
      contentItem("vibe", "03-26", 3, "微博", "AI 建站工具越来越多，真正决定结果的是定位不是模板", "适合品牌做观点表达。", ["AI 建站"], 81, false)
    ]
  },
  {
    date: "03-25",
    weekLabel: weekLabels[4],
    totalCount: 18,
    heatLabel: "集中讨论",
    hasReport: true,
    items: [
      contentItem("vibe", "03-25", 0, "B站", "从灵感到 MVP，普通人做产品最容易卡在哪一步", "高度贴合新手痛点。", ["MVP", "产品原型"], 87, true),
      contentItem("vibe", "03-25", 1, "小红书", "Vibe Coding 适合做哪些赛道，不适合做哪些赛道", "方向判断强，收藏价值高。", ["Vibe Coding", "独立开发"], 86, true),
      contentItem("vibe", "03-25", 2, "微博", "用户并不缺工具，他们缺的是判断题目值不值得做", "适合连到选题和需求验证。", ["产品思维"], 82, false),
      contentItem("vibe", "03-25", 3, "抖音", "为什么会做 Demo 的人很多，能把用户留下的人很少", "把焦点拉回真实用户价值。", ["MVP"], 84, false)
    ]
  },
  {
    date: "03-24",
    weekLabel: weekLabels[5],
    totalCount: 15,
    heatLabel: "长尾蓄水",
    hasReport: false,
    items: [
      contentItem("vibe", "03-24", 0, "小红书", "普通人想试做 AI 产品，先别急着学代码", "帮助用户从方向和场景先入手。", ["Vibe Coding"], 80, false),
      contentItem("vibe", "03-24", 1, "B站", "我为什么不建议新手一上来就做复杂 AI 产品", "聚焦认知纠偏。", ["产品原型"], 81, false),
      contentItem("vibe", "03-24", 2, "微博", "Vibe Coding 的魅力，是让表达冲动变成可验证产物", "概念凝练，适合观点卡片。", ["Vibe Coding"], 79, false),
      contentItem("vibe", "03-24", 3, "抖音", "不会技术的人怎么做出第一版 landing page", "入门操作型内容稳定。", ["AI 建站"], 78, false)
    ]
  },
  {
    date: "03-23",
    weekLabel: weekLabels[6],
    totalCount: 14,
    heatLabel: "周末探索",
    hasReport: false,
    items: [
      contentItem("vibe", "03-23", 0, "抖音", "一个周末做完 MVP，这件事为什么会让更多人开始创业", "情绪价值和行动激励都很强。", ["MVP", "独立开发"], 82, false),
      contentItem("vibe", "03-23", 1, "小红书", "不懂技术也能做产品，核心不是工具而是场景感", "适合做认知升级内容。", ["产品思维"], 81, false),
      contentItem("vibe", "03-23", 2, "B站", "Vibe Coding 入门后，下一步该学什么", "承接型内容，利于搭建内容系列。", ["Vibe Coding"], 83, true),
      contentItem("vibe", "03-23", 3, "微博", "普通人做 AI 产品最值钱的能力，可能是需求判断", "观点型内容适合做短平快传播。", ["产品思维"], 80, false)
    ]
  }
];

const vibecodingReports: DailyReport[] = [
  {
    date: "03-29",
    summary: "昨日最强信号是门槛降低和表达能力替代编码能力的讨论升温，内容方向适合从工具炫技转向普通人也能理解的产品实践。",
    sampleCount: 10,
    topicCount: 4,
    hotSignals: ["门槛降低", "表达能力", "从 Demo 到产品", "普通人做产品"],
    audienceFocus: ["不会代码能否做产品", "如何把灵感变成 MVP", "做完 Demo 之后怎么办"],
    aiInsights: [
      "普通人也能做仍然是最强传播钩子，但要避免过度夸大。",
      "高互动内容都在回答同一个问题：做出来之后，怎么验证它值不值得继续。"
    ],
    topics: [
      topic("vibe-r1", "Vibe Coding 真正改变的不是编码，而是开始做产品的勇气", "用普通人的视角解释为什么门槛降低会带来更大的人群破圈。", "传播钩子强，容易形成广泛讨论。", "适合做故事化短视频、观点图文与直播开场话题。", ["抖音", "小红书"], ["Vibe Coding", "产品原型"], 95),
      topic("vibe-r2", "不会写代码的人，怎样和 AI 一起把想法跑出来", "从任务表达、功能优先级和验证闭环三步搭建入门心智。", "这类内容具备极强的新手吸引力和收藏价值。", "可以延展为模板、清单和案例拆解系列。", ["小红书", "B站"], ["Vibe Coding", "产品思维"], 93),
      topic("vibe-r3", "为什么很多人做出了 Demo，却做不出真正的产品", "从用户需求、验证节奏和取舍能力切入，纠正做出来就等于做成了的误区。", "这类认知纠偏内容容易形成深度互动。", "适合做长文、视频复盘和案例直播。", ["抖音", "B站"], ["产品原型", "MVP"], 91),
      topic("vibe-r4", "普通人最适合试水的 3 类 AI 产品方向", "基于热门内容归纳低门槛、强反馈、易验证的方向选择。", "可直接承接用户行动，转化为具体尝试。", "适合持续更新成周榜或月榜内容。", ["抖音", "微博"], ["AI 建站", "产品原型"], 88)
    ]
  },
  {
    date: "03-28",
    summary: "从灵感到验证成为核心需求，用户开始意识到 Vibe Coding 的瓶颈往往不是工具，而是产品判断。",
    sampleCount: 9,
    topicCount: 3,
    hotSignals: ["从灵感到验证", "MVP 留存", "表达型创作"],
    audienceFocus: ["怎么验证方向", "MVP 做多大合适", "普通人做产品是否值得"],
    aiInsights: [
      "业务指标视角的内容能显著提高成熟用户的停留和讨论深度。",
      "趋势解读类内容适合作为热点补充，但不应成为主输出。"
    ],
    topics: [
      topic("vibe-r5", "灵感交给 AI 之后，真正难的是产品判断", "帮助用户从做得出转向做得对的思维升级。", "这类内容能提升账号专业度和可信度。", "适合与真实案例联动，形成高价值内容线。", ["小红书", "B站"], ["产品思维", "Vibe Coding"], 90),
      topic("vibe-r6", "做 MVP 最该盯的不是 UI，而是留存和反馈", "把普通用户从页面炫技拉回真实业务指标。", "适合吸引更成熟的独立开发和产品人群。", "可拓展到留存指标、验证指标和访谈流程。", ["B站"], ["MVP", "独立开发"], 89),
      topic("vibe-r7", "为什么说 Vibe Coding 本质上是表达型创作能力的放大器", "把概念说透，有利于建立鲜明观点标签。", "适合作为高传播观点内容。", "适合短平快传播与海报化表达。", ["微博", "小红书"], ["Vibe Coding"], 84)
    ]
  },
  {
    date: "03-27",
    summary: "用户开始把注意力从会不会做转向做什么值得做，验证、取舍与商业化是下一阶段关注点。",
    sampleCount: 8,
    topicCount: 3,
    hotSignals: ["取舍能力", "商业化", "MVP 案例"],
    audienceFocus: ["做哪些题目更可能跑通", "新手如何验证需求", "如何减少无效开发"],
    aiInsights: ["案例复盘比抽象教学更受欢迎。", "只保留 1 个值得做的项目这类表达容易形成记忆点。"],
    topics: [
      topic("vibe-r8", "Vibe Coding 反而更考验你会不会做取舍", "让用户看到能做很多与做对一件之间的差别。", "能有效提高内容的思考深度。", "适合做认知型轮播图和视频开场观点。", ["抖音", "小红书"], ["产品思维"], 88),
      topic("vibe-r9", "一周做 3 个 MVP，最后为什么只值得继续做 1 个", "用案例说明产品验证不是做得多，而是筛得准。", "案例叙事强，天然有观看完成度优势。", "适合做复盘式视频和长文。", ["B站"], ["MVP", "产品原型"], 89),
      topic("vibe-r10", "不会技术的人，真的能做出能卖的东西吗", "聚焦普通用户最真实的疑问，回答商业化可能性与边界。", "这类问题有持续搜索和讨论需求。", "可延展到变现案例和失败案例对比。", ["微博", "小红书"], ["独立开发"], 83)
    ]
  },
  {
    date: "03-26",
    summary: "昨日高价值内容主要集中在提问能力、验证闭环和商业化现实三条线上，适合往更成熟的产品话题延展。",
    sampleCount: 7,
    topicCount: 3,
    hotSignals: ["提问能力", "验证闭环", "商业化现实"],
    audienceFocus: ["如何问对问题", "做产品如何闭环", "为什么赚钱难"],
    aiInsights: ["强调现实约束的内容反而更容易建立信任。", "商业化问题会吸引更高质量的讨论，但需要案例支撑。"],
    topics: [
      topic("vibe-r11", "不会代码也能做产品，但前提是会问对问题", "把提问能力视为新的核心门槛，帮助用户建立正确预期。", "和市场上的零门槛叙事形成差异，能提高可信度。", "适合做方法论与案例结合内容。", ["小红书", "抖音"], ["Vibe Coding"], 87),
      topic("vibe-r12", "产品原型为什么总停在炫技，缺的是验证闭环", "从用户反馈、指标跟踪和下一步迭代解释闭环的重要性。", "可以帮助受众从炫技型内容切回产品思维。", "适合作为训练营、社群活动的内容入口。", ["抖音", "B站"], ["产品原型", "MVP"], 85),
      topic("vibe-r13", "独立开发速度变快了，为什么赚钱还是难", "把讨论延展到定价、渠道和需求匹配等商业化现实问题。", "更贴近高价值受众的真正关切。", "适合做深度访谈、案例分析和直播讨论。", ["B站", "微博"], ["独立开发"], 88)
    ]
  },
  {
    date: "03-25",
    summary: "用户开始追问题目值不值得做，说明选题与需求验证方法本身可以成为强内容方向。",
    sampleCount: 7,
    topicCount: 3,
    hotSignals: ["赛道判断", "需求验证", "留住用户"],
    audienceFocus: ["该做什么方向", "怎么判断有没有需求", "为什么用户留不住"],
    aiInsights: ["方向判断类内容拥有很强收藏性。", "从用户留存切回产品价值，是内容升级的好机会。"],
    topics: [
      topic("vibe-r14", "Vibe Coding 适合做哪些赛道，不适合做哪些赛道", "帮助用户筛选方向，避免一开始就踩进高门槛领域。", "赛道判断天然具备高收藏价值。", "适合做月度盘点、行业拆解与趋势对比。", ["小红书", "B站"], ["Vibe Coding", "独立开发"], 86),
      topic("vibe-r15", "普通人做 AI 产品，最难的其实是判断题目值不值得做", "把验证焦点从工具能力转向需求价值判断。", "能把流量导向更高质量的产品讨论。", "适合做需求验证方法和访谈模板内容。", ["微博", "小红书"], ["产品思维"], 82),
      topic("vibe-r16", "会做 Demo 的人很多，能把用户留下的人很少", "解释留存和复访为何是产品真正的分水岭。", "这类内容能帮助账号建立更成熟的产品视角。", "适合做案例对比和复盘内容。", ["抖音", "B站"], ["MVP"], 84)
    ]
  }
];

function metric(label: string, value: string, hint: string) {
  return { label, value, hint };
}

export const monitorCategories: MonitorCategory[] = [
  {
    id: "claudecode",
    name: "ClaudeCode 的选题监控",
    description: "重点追踪 AI 编码工作流、Agent 协作、代码审查自动化与团队提效相关热点，帮助内容团队快速判断哪些方向值得跟进。",
    lastRunAt: "今天 09:00 完成",
    runSchedule: "系统已配置为每日 09:00 自动运行，并基于前一日热门内容生成日报。",
    platforms,
    keywords: [
      { label: "核心关键词", items: ["Claude Code", "AI 编程", "Agent 开发"] },
      { label: "延展关键词", items: ["Cursor 替代", "代码审查自动化", "开发提效"] }
    ],
    creators: [
      { id: "creator-claude-1", name: "AI 产品黄叔", platform: "小红书", niche: "AI 工具拆解", lastUpdated: "2 小时前", enabled: true },
      { id: "creator-claude-2", name: "代码之外", platform: "B站", niche: "工程实践", lastUpdated: "5 小时前", enabled: true },
      { id: "creator-claude-3", name: "Agent 研究社", platform: "微博", niche: "Agent 观察", lastUpdated: "昨天", enabled: true },
      { id: "creator-claude-4", name: "增长黑盒", platform: "抖音", niche: "效率方法", lastUpdated: "昨天", enabled: false }
    ],
    summaryMetrics: [
      metric("监控平台", "4", "覆盖短视频、图文与长视频平台"),
      metric("关键词", "6", "核心 3 个，延展 3 个"),
      metric("对标博主", "4", "其中 3 个账号保持日更"),
      metric("最近运行", "09:00", "今日已完成一次自动监控"),
      metric("新增内容", "28", "较昨日提升 18%"),
      metric("产出选题", "7", "3 个建议优先进入本周排期")
    ],
    contentDays: claudecodeContentDays,
    reports: claudecodeReports
  },
  {
    id: "vibecoding",
    name: "VibeCoding 的选题监控",
    description: "围绕 Vibe Coding、普通人做产品、独立开发与 AI 建站方向持续监控，帮助内容运营快速捕捉新手友好又具传播性的选题。",
    lastRunAt: "今天 09:00 完成",
    runSchedule: "系统已配置为每日 09:00 自动运行，优先分析前 10 条热度最高内容。",
    platforms,
    keywords: [
      { label: "核心关键词", items: ["Vibe Coding", "独立开发", "产品原型"] },
      { label: "延展关键词", items: ["MVP", "AI 建站", "产品思维"] }
    ],
    creators: [
      { id: "creator-vibe-1", name: "Mia 做产品", platform: "小红书", niche: "产品入门", lastUpdated: "1 小时前", enabled: true },
      { id: "creator-vibe-2", name: "独立开发实验室", platform: "B站", niche: "MVP 复盘", lastUpdated: "4 小时前", enabled: true },
      { id: "creator-vibe-3", name: "普通人做 AI 产品", platform: "抖音", niche: "新手教程", lastUpdated: "今天", enabled: true },
      { id: "creator-vibe-4", name: "产品观察笔记", platform: "微博", niche: "趋势评论", lastUpdated: "昨天", enabled: false }
    ],
    summaryMetrics: [
      metric("监控平台", "4", "覆盖高传播内容平台"),
      metric("关键词", "6", "偏新手产品化与独立开发"),
      metric("对标博主", "4", "2 个账号高频贡献爆款"),
      metric("最近运行", "09:00", "今日已完成分析"),
      metric("新增内容", "31", "比上周同期高 22%"),
      metric("产出选题", "8", "4 个方向适合做入门爆款")
    ],
    contentDays: vibecodingContentDays,
    reports: vibecodingReports
  }
];
