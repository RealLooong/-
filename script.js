// 扩充题库系统 - 超有趣超有梗的性格测试题库（30题）
const questions = [
    {
        id: 1,
        text: "外卖突然超时，你会？",
        options: [
            { text: "先查配送路线，估算时间后再决定", weight: { cpu: 3, motherboard: 2, case: 1, monitor: 1 } },
            { text: "直接打电话催，我的胃等不了！", weight: { gpu: 3, cpu: 2, cooler: 1, soundcard: 1 } },
            { text: "算了，配送员也不容易，再等等", weight: { motherboard: 3, networkcard: 2, psu: 1, webcam: 1 } },
            { text: "早有准备，已经泡好了方便面", weight: { ssd: 3, ram: 2, networkcard: 1, printer: 1 } }
        ]
    },
    {
        id: 2,
        text: "朋友圈发照片，你必做的是？",
        options: [
            { text: "只发原图，真实最重要", weight: { cpu: 3, motherboard: 2, case: 1, keyboard: 1 } },
            { text: "加滤镜调亮度，必须美到发光", weight: { gpu: 3, monitor: 2, ram: 1, soundcard: 1 } },
            { text: "配温暖文字，传递积极能量", weight: { motherboard: 3, networkcard: 2, soundcard: 1, webcam: 1 } },
            { text: "检查细节，确保没有纰漏", weight: { psu: 3, cooler: 2, ssd: 1, mouse: 1 } }
        ]
    },
    {
        id: 3,
        text: "突然断电，你的第一反应？",
        options: [
            { text: "找出蜡烛和手电筒，有序应对", weight: { cpu: 3, cooler: 2, ram: 1, keyboard: 1 } },
            { text: "正好可以放下手机，早点睡觉", weight: { psu: 3, motherboard: 2, cooler: 1, monitor: 1 } },
            { text: "赶紧给朋友发消息，看看他们那怎样", weight: { networkcard: 3, webcam: 2, cpu: 1, soundcard: 1 } },
            { text: "趁机研究家里的电路，说不定能修好", weight: { gpu: 3, ram: 2, ssd: 1, mouse: 1 } }
        ]
    },
    {
        id: 4,
        text: "如果有10分钟超能力，你选？",
        options: [
            { text: "过目不忘，背完所有知识点", weight: { cpu: 3, ssd: 2, case: 1, monitor: 1 } },
            { text: "瞬间移动，环游世界拍美照", weight: { gpu: 3, soundcard: 2, ram: 1, keyboard: 1 } },
            { text: "心灵感应，知道暗恋的人在想什么", weight: { webcam: 3, networkcard: 2, psu: 1, motherboard: 1 } },
            { text: "分身术，同时完成所有待办事项", weight: { ssd: 3, cooler: 2, psu: 1, mouse: 1 } }
        ]
    },
    {
        id: 5,
        text: "刷到好玩的梗，你会？",
        options: [
            { text: "研究梗的来源和逻辑", weight: { cpu: 3, ssd: 2, ram: 1, monitor: 1 } },
            { text: "立刻做表情包，分享给朋友", weight: { gpu: 3, ram: 2, cpu: 1, soundcard: 1 } },
            { text: "点赞评论，表达共鸣", weight: { webcam: 3, motherboard: 2, soundcard: 1, networkcard: 1 } },
            { text: "保存下来，以后可能用得上", weight: { printer: 3, cpu: 2, case: 1, mouse: 1 } }
        ]
    },
    {
        id: 6,
        text: "聚餐时发现没带钱包，你会？",
        options: [
            { text: "坦诚说明，转账给同伴", weight: { keyboard: 3, ssd: 2, motherboard: 1, cpu: 1 } },
            { text: "开玩笑化解尴尬，下次请大家", weight: { monitor: 3, cpu: 2, networkcard: 1, gpu: 1 } },
            { text: "感到很不好意思，一直道歉", weight: { webcam: 3, cooler: 2, cpu: 1, motherboard: 1 } },
            { text: "默默记住，以后加倍偿还", weight: { printer: 3, motherboard: 2, ssd: 1, psu: 1 } }
        ]
    },
    {
        id: 7,
        text: "追剧时最讨厌？",
        options: [
            { text: "剧情拖沓，节奏太慢", weight: { cpu: 3, ram: 2, networkcard: 1, mouse: 1 } },
            { text: "画面模糊，特效五毛", weight: { gpu: 3, soundcard: 2, ram: 1, monitor: 1 } },
            { text: "角色人设崩塌，强行煽情", weight: { webcam: 3, networkcard: 2, soundcard: 1, keyboard: 1 } },
            { text: "突然断网，加载失败", weight: { psu: 3, ssd: 2, case: 1, printer: 1 } }
        ]
    },
    {
        id: 8,
        text: "遇到难题时，你通常？",
        options: [
            { text: "冷静分析，拆解问题各个击破", weight: { cooler: 3, cpu: 2, psu: 1, mouse: 1 } },
            { text: "先放一放，说不定灵感突然就来了", weight: { soundcard: 3, cooler: 2, ram: 1, monitor: 1 } },
            { text: "找朋友讨论，集思广益", weight: { webcam: 3, networkcard: 2, motherboard: 1, keyboard: 1 } },
            { text: "不断尝试，直到解决为止", weight: { printer: 3, psu: 2, ssd: 1, cpu: 1 } }
        ]
    },
    {
        id: 9,
        text: "如果可以养一只神奇宠物，你要？",
        options: [
            { text: "会说话的猫，帮我分析问题", weight: { keyboard: 3, ssd: 2, case: 1, printer: 1 } },
            { text: "会飞的狗，带我环游世界", weight: { mouse: 3, motherboard: 2, networkcard: 1, ram: 1 } },
            { text: "治愈系兔子，陪我放松心情", weight: { monitor: 3, cooler: 2, ssd: 1, psu: 1 } },
            { text: "会喷火的龙，超酷超有面子", weight: { gpu: 3, soundcard: 2, ram: 1, webcam: 1 } }
        ]
    },
    {
        id: 10,
        text: "朋友眼中的你是？",
        options: [
            { text: "行走的百科全书，啥都知道", weight: { monitor: 3, networkcard: 2, ssd: 1, cpu: 1 } },
            { text: "点子大王，总能想出新花样", weight: { soundcard: 3, gpu: 2, cooler: 1, keyboard: 1 } },
            { text: "暖心树洞，最懂倾听和安慰", weight: { webcam: 3, motherboard: 2, case: 1, psu: 1 } },
            { text: "行动小马达，说干就干超靠谱", weight: { printer: 3, ram: 2, networkcard: 1, mouse: 1 } }
        ]
    },
    {
        id: 11,
        text: "排队时有人插队，你会？",
        options: [
            { text: "礼貌提醒：'请排队，谢谢'", weight: { keyboard: 3, motherboard: 2, cpu: 1, monitor: 1 } },
            { text: "直接大声指责，维护公平", weight: { gpu: 3, soundcard: 2, mouse: 1, keyboard: 1 } },
            { text: "算了，多一事不如少一事", weight: { psu: 3, cooler: 2, case: 1, webcam: 1 } },
            { text: "拍照记录，准备投诉", weight: { printer: 3, ssd: 2, networkcard: 1, cpu: 1 } }
        ]
    },
    {
        id: 12,
        text: "收到一条重要消息，你会？",
        options: [
            { text: "立即回复，生怕耽误事", weight: { ssd: 3, ram: 2, keyboard: 1, mouse: 1 } },
            { text: "仔细思考后再回复，确保准确", weight: { cpu: 3, cooler: 2, motherboard: 1, monitor: 1 } },
            { text: "先标记，等有空再处理", weight: { psu: 3, case: 2, ram: 1, printer: 1 } },
            { text: "转发给相关朋友一起讨论", weight: { networkcard: 3, webcam: 2, soundcard: 1, gpu: 1 } }
        ]
    },
    {
        id: 13,
        text: "周末计划被打乱，你会？",
        options: [
            { text: "迅速调整，制定新计划", weight: { ram: 3, cpu: 2, mouse: 1, keyboard: 1 } },
            { text: "感到焦虑，半天缓不过来", weight: { soundcard: 3, cooler: 2, webcam: 1, monitor: 1 } },
            { text: "随遇而安，正好休息一下", weight: { psu: 3, motherboard: 2, case: 1, printer: 1 } },
            { text: "把打乱计划的人约出来聊聊", weight: { networkcard: 3, keyboard: 2, soundcard: 1, gpu: 1 } }
        ]
    },
    {
        id: 14,
        text: "网购收到次品，你会？",
        options: [
            { text: "拍照留证，申请退货退款", weight: { printer: 3, ssd: 2, cpu: 1, monitor: 1 } },
            { text: "直接给差评，发泄不满", weight: { gpu: 3, soundcard: 2, mouse: 1, keyboard: 1 } },
            { text: "联系客服，希望妥善解决", weight: { networkcard: 3, motherboard: 2, webcam: 1, cpu: 1 } },
            { text: "自认倒霉，以后不去这家店", weight: { psu: 3, cooler: 2, case: 1, ram: 1 } }
        ]
    },
    {
        id: 15,
        text: "看到好看的风景，你会？",
        options: [
            { text: "多角度拍照，选择最佳角度", weight: { gpu: 3, monitor: 2, keyboard: 1, mouse: 1 } },
            { text: "静静欣赏，记在脑海里", weight: { soundcard: 3, cooler: 2, psu: 1, webcam: 1 } },
            { text: "分享给朋友，一起感受美好", weight: { networkcard: 3, webcam: 2, motherboard: 1, soundcard: 1 } },
            { text: "研究风景形成原因和背景", weight: { cpu: 3, ssd: 2, ram: 1, printer: 1 } }
        ]
    },
    {
        id: 16,
        text: "朋友向你借钱，你会？",
        options: [
            { text: "了解用途后再决定借多少", weight: { cpu: 3, motherboard: 2, monitor: 1, keyboard: 1 } },
            { text: "二话不说直接转账", weight: { psu: 3, networkcard: 2, webcam: 1, soundcard: 1 } },
            { text: "找借口婉拒，避免麻烦", weight: { cooler: 3, case: 2, ram: 1, mouse: 1 } },
            { text: "立下字据，明码标价", weight: { printer: 3, ssd: 2, cpu: 1, ram: 1 } }
        ]
    },
    {
        id: 17,
        text: "深夜饿了，你会？",
        options: [
            { text: "翻冰箱找食材自己做", weight: { gpu: 3, ram: 2, mouse: 1, keyboard: 1 } },
            { text: "点外卖，快速解决", weight: { ssd: 3, networkcard: 2, cpu: 1, monitor: 1 } },
            { text: "忍一忍，睡着就不饿了", weight: { psu: 3, cooler: 2, motherboard: 1, case: 1 } },
            { text: "叫上朋友一起吃夜宵", weight: { webcam: 3, soundcard: 2, networkcard: 1, gpu: 1 } }
        ]
    },
    {
        id: 18,
        text: "学习新技能时，你偏好？",
        options: [
            { text: "看教程系统性学习", weight: { cpu: 3, monitor: 2, ssd: 1, printer: 1 } },
            { text: "直接动手实践，边做边学", weight: { mouse: 3, gpu: 2, ram: 1, keyboard: 1 } },
            { text: "请教有经验的人", weight: { networkcard: 3, webcam: 2, motherboard: 1, soundcard: 1 } },
            { text: "收集资料，慢慢来", weight: { psu: 3, cooler: 2, case: 1, ram: 1 } }
        ]
    },
    {
        id: 19,
        text: "遇到喜欢的人，你会？",
        options: [
            { text: "主动接近，创造机会", weight: { mouse: 3, gpu: 2, keyboard: 1, soundcard: 1 } },
            { text: "默默关注，不敢表白", weight: { webcam: 3, soundcard: 2, cooler: 1, psu: 1 } },
            { text: "分析可行性，制定追求计划", weight: { cpu: 3, ssd: 2, ram: 1, monitor: 1 } },
            { text: "让朋友帮忙牵线搭桥", weight: { networkcard: 3, motherboard: 2, printer: 1, case: 1 } }
        ]
    },
    {
        id: 20,
        text: "被朋友放鸽子，你会？",
        options: [
            { text: "表示理解，改约时间", weight: { motherboard: 3, psu: 2, cooler: 1, webcam: 1 } },
            { text: "很生气，需要对方道歉", weight: { soundcard: 3, gpu: 2, keyboard: 1, mouse: 1 } },
            { text: "自己找点别的事做", weight: { cpu: 3, ram: 2, ssd: 1, monitor: 1 } },
            { text: "记录下来，下次也放他鸽子", weight: { printer: 3, ssd: 2, case: 1, mouse: 1 } }
        ]
    },
    {
        id: 21,
        text: "收到不喜欢的礼物，你会？",
        options: [
            { text: "礼貌感谢，悄悄收起来", weight: { motherboard: 3, webcam: 2, soundcard: 1, monitor: 1 } },
            { text: "直接说不喜欢，要求退换", weight: { gpu: 3, keyboard: 2, mouse: 1, soundcard: 1 } },
            { text: "努力找到它的用处", weight: { cpu: 3, cooler: 2, ram: 1, ssd: 1 } },
            { text: "转送给可能喜欢的人", weight: { networkcard: 3, printer: 2, psu: 1, case: 1 } }
        ]
    },
    {
        id: 22,
        text: "做选择时，你更倾向于？",
        options: [
            { text: "理性分析，权衡利弊", weight: { cpu: 3, monitor: 2, ssd: 1, keyboard: 1 } },
            { text: "跟随直觉，喜欢最重要", weight: { gpu: 3, soundcard: 2, webcam: 1, mouse: 1 } },
            { text: "听取他人建议", weight: { networkcard: 3, motherboard: 2, ram: 1, psu: 1 } },
            { text: "保守选择，避免风险", weight: { cooler: 3, case: 2, printer: 1, psu: 1 } }
        ]
    },
    {
        id: 23,
        text: "旅行时，你会？",
        options: [
            { text: "制定详细行程，严格执行", weight: { cpu: 3, ssd: 2, printer: 1, monitor: 1 } },
            { text: "随心而行，走到哪算哪", weight: { gpu: 3, soundcard: 2, ram: 1, mouse: 1 } },
            { text: "和朋友一起规划", weight: { networkcard: 3, motherboard: 2, webcam: 1, keyboard: 1 } },
            { text: "提前预订好所有事项", weight: { psu: 3, cooler: 2, case: 1, ssd: 1 } }
        ]
    },
    {
        id: 24,
        text: "被人误解时，你会？",
        options: [
            { text: "耐心解释，澄清事实", weight: { keyboard: 3, cpu: 2, motherboard: 1, monitor: 1 } },
            { text: "很委屈，需要时间平复", weight: { webcam: 3, soundcard: 2, cooler: 1, psu: 1 } },
            { text: "无所谓，清者自清", weight: { cooler: 3, psu: 2, case: 1, ram: 1 } },
            { text: "找出证据，证明自己", weight: { printer: 3, ssd: 2, cpu: 1, mouse: 1 } }
        ]
    },
    {
        id: 25,
        text: "听到别人说你坏话，你会？",
        options: [
            { text: "反思自己是否有问题", weight: { cpu: 3, cooler: 2, monitor: 1, ram: 1 } },
            { text: "找对方理论，问个明白", weight: { gpu: 3, keyboard: 2, mouse: 1, soundcard: 1 } },
            { text: "假装不知道，避免冲突", weight: { psu: 3, motherboard: 2, case: 1, webcam: 1 } },
            { text: "告诉共同朋友，寻求支持", weight: { networkcard: 3, webcam: 2, soundcard: 1, gpu: 1 } }
        ]
    },
    {
        id: 26,
        text: "团队合作中，你通常是？",
        options: [
            { text: "出谋划策，提供想法", weight: { cpu: 3, gpu: 2, monitor: 1, keyboard: 1 } },
            { text: "默默做事，完成分配任务", weight: { ssd: 3, psu: 2, case: 1, printer: 1 } },
            { text: "协调各方，促进沟通", weight: { motherboard: 3, networkcard: 2, webcam: 1, soundcard: 1 } },
            { text: "监督进度，确保质量", weight: { cooler: 3, mouse: 2, ram: 1, monitor: 1 } }
        ]
    },
    {
        id: 27,
        text: "面临压力时，你会？",
        options: [
            { text: "制定计划，逐步解决", weight: { cpu: 3, ssd: 2, ram: 1, keyboard: 1 } },
            { text: "通过运动释放压力", weight: { gpu: 3, cooler: 2, soundcard: 1, mouse: 1 } },
            { text: "找朋友倾诉", weight: { webcam: 3, networkcard: 2, motherboard: 1, soundcard: 1 } },
            { text: "独自冷静，思考应对", weight: { psu: 3, monitor: 2, case: 1, printer: 1 } }
        ]
    },
    {
        id: 28,
        text: "学习/工作环境，你更喜欢？",
        options: [
            { text: "整洁有序，一尘不染", weight: { cpu: 3, cooler: 2, case: 1, monitor: 1 } },
            { text: "创意十足，个性鲜明", weight: { gpu: 3, soundcard: 2, keyboard: 1, mouse: 1 } },
            { text: "舒适放松，有家的感觉", weight: { psu: 3, motherboard: 2, webcam: 1, printer: 1 } },
            { text: "社交活跃，随时交流", weight: { networkcard: 3, ram: 2, ssd: 1, soundcard: 1 } }
        ]
    },
    {
        id: 29,
        text: "收到表扬时，你会？",
        options: [
            { text: "谦虚回应，继续努力", weight: { motherboard: 3, psu: 2, cooler: 1, case: 1 } },
            { text: "欣然接受，感到自豪", weight: { gpu: 3, soundcard: 2, webcam: 1, monitor: 1 } },
            { text: "归功于团队合作", weight: { networkcard: 3, cpu: 2, ram: 1, keyboard: 1 } },
            { text: "记录下来，激励自己", weight: { printer: 3, ssd: 2, mouse: 1, ram: 1 } }
        ]
    },
    {
        id: 30,
        text: "制定目标时，你倾向于？",
        options: [
            { text: "设定具体可衡量的目标", weight: { cpu: 3, monitor: 2, ssd: 1, printer: 1 } },
            { text: "跟随感觉，走一步看一步", weight: { gpu: 3, soundcard: 2, ram: 1, mouse: 1 } },
            { text: "听取他人建议后决定", weight: { networkcard: 3, motherboard: 2, webcam: 1, keyboard: 1 } },
            { text: "设定保守目标，确保完成", weight: { psu: 3, cooler: 2, case: 1, cpu: 1 } }
        ]
    }
];

// 硬件性格映射 - 优化描述文本，确保显示完整
const hardwareMapping = {
    cpu: {
        name: "中央处理器 (CPU)",
        icon: `<svg viewBox="0 0 24 24" width="100%" height="100%"><rect x="4" y="4" width="16" height="16" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M7 8h10M7 12h10M7 16h10" stroke="currentColor" stroke-width="2"/></svg>`,
        tags: ["决策者", "高效", "逻辑思维", "多任务"],
        description: "你如电脑大脑，是系统核心。擅长分析决策，高效处理多任务，是推动团队前进的关键人物。"
    },
    gpu: {
        name: "图形处理器 (GPU)",
        icon: `<svg viewBox="0 0 24 24" width="100%" height="100%"><rect x="4" y="5" width="16" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 9l2 2l-2 2M16 9l-2 2l2 2" stroke="currentColor" stroke-width="2"/></svg>`,
        tags: ["创造力", "视觉思维", "高性能", "创新"],
        description: "你拥有强大视觉思维和创造力，善于解决复杂问题，面对挑战总能提出新颖解决方案。"
    },
    motherboard: {
        name: "主板 (Motherboard)",
        icon: `<svg viewBox="0 0 24 24" width="100%" height="100%"><rect x="3" y="3" width="18" height="18" rx="1" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M5 12h2M17 12h2M12 5v2M12 17v2" stroke="currentColor" stroke-width="2"/><circle cx="7" cy="7" r="1" fill="currentColor"/><circle cx="17" cy="7" r="1" fill="currentColor"/><circle cx="7" cy="17" r="1" fill="currentColor"/><circle cx="17" cy="17" r="1" fill="currentColor"/></svg>`,
        tags: ["协调者", "连接者", "稳定", "组织力"],
        description: "你是连接协调各种资源的核心，擅长组织不同人和事，确保系统顺畅运行，促进团队高效协作。"
    },
    ram: {
        name: "随机存取内存 (RAM)",
        icon: `<svg viewBox="0 0 24 24" width="100%" height="100%"><rect x="7" y="4" width="10" height="16" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 7h8M8 10h8M8 13h8M8 16h8" stroke="currentColor" stroke-width="2"/></svg>`,
        tags: ["快速思考", "灵活", "适应性强", "信息处理"],
        description: "你思维敏捷灵活，能快速处理信息，短时间内吸收大量内容并反应，适应力强，切换思维模式快。"
    },
    ssd: {
        name: "固态硬盘 (SSD)",
        icon: `<svg viewBox="0 0 24 24" width="100%" height="100%"><rect x="4" y="6" width="16" height="12" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><rect x="6" y="8" width="3" height="8" fill="currentColor" opacity="0.2"/><rect x="11" y="8" width="3" height="8" fill="currentColor" opacity="0.2"/><rect x="16" y="8" width="2" height="8" fill="currentColor" opacity="0.2"/></svg>`,
        tags: ["高效", "可靠", "快速响应", "注重实效"],
        description: "你做事高效响应迅速，关键时刻提供支持，注重实效不拖延，以直接有效方式解决问题。"
    },
    psu: {
        name: "电源 (Power Supply)",
        icon: `<svg viewBox="0 0 24 24" width="100%" height="100%"><rect x="5" y="4" width="14" height="16" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M9 8h6M9 12h6M9 16h6M12 2v2" stroke="currentColor" stroke-width="2"/></svg>`,
        tags: ["稳定", "可靠", "持久", "支持者"],
        description: "你是团队稳定能量来源，可靠持久，需要时提供支持，压力下保持稳定，是团队不可或缺的基石。"
    },
    cooler: {
        name: "散热器 (Cooler)",
        icon: `<svg viewBox="0 0 24 24" width="100%" height="100%"><circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 4v-2M19.07 6.07l1.41-1.41M19.07 17.93l1.41 1.41M12 20v2M4.93 17.93l-1.41 1.41M4.93 6.07l-1.41-1.41M17.66 12h2M6.34 12h-2" stroke="currentColor" stroke-width="2"/></svg>`,
        tags: ["冷静", "平衡", "抗压", "调节者"],
        description: "你在高压环境中保持冷静高效，擅长调节状态和气氛，紧张情况下维持平衡，防止局面失控。"
    },
    case: {
        name: "机箱 (PC Case)",
        icon: `<svg viewBox="0 0 24 24" width="100%" height="100%"><rect x="5" y="3" width="14" height="18" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><rect x="7" y="5" width="10" height="2" rx="1" fill="none" stroke="currentColor" stroke-width="2"/><path d="M15 12l2 2M15 16l2 2M7 12l-2 2M7 16l-2 2" stroke="currentColor" stroke-width="2"/></svg>`,
        tags: ["保护者", "组织者", "框架", "结构性"],
        description: "你为团队提供结构和保护，建立框架和边界，守护团队免受干扰，注重结构安全，是稳定运行的保障。"
    },
    soundcard: {
        name: "声卡 (Audio Card)",
        icon: `<svg viewBox="0 0 24 24" width="100%" height="100%"><path d="M12 18V16M12 12V10M12 6V4M19 9l-2 2-2-2M5 9l2 2 2-2" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/></svg>`,
        tags: ["感性", "艺术", "沟通", "表达力"],
        description: "你擅长处理表达情感，富有艺术细胞，善于沟通，捕捉传递细微情感变化，让团队更有温度凝聚力。"
    },
    networkcard: {
        name: "网络适配器 (Network Adapter)",
        icon: `<svg viewBox="0 0 24 24" width="100%" height="100%"><rect x="4" y="13" width="16" height="6" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 13v-2a4 4 0 0 0-4-4v0a4 4 0 0 0-4 4v6a4 4 0 0 0 4 4h12a4 4 0 0 0 4-4v-6a4 4 0 0 0-4-4v0a4 4 0 0 0-4 4v2z" fill="none" stroke="currentColor" stroke-width="2"/></svg>`,
        tags: ["连接者", "信息传递", "开放", "沟通"],
        description: "你是连接不同世界的桥梁，擅长获取传递信息，在不同人群想法间建立连接，是团队对外联系纽带。"
    },
    monitor: {
        name: "显示器 (Monitor)",
        icon: `<svg viewBox="0 0 24 24" width="100%" height="100%"><rect x="2" y="4" width="20" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><line x1="8" y1="22" x2="16" y2="22" stroke="currentColor" stroke-width="2"/><line x1="12" y1="18" x2="12" y2="22" stroke="currentColor" stroke-width="2"/></svg>`,
        tags: ["视野开阔", "直观", "展示力", "洞察力"],
        description: "你拥有开阔视野和洞察力，善于展示想法，直观理解问题本质，给团队带来清晰方向和启发。"
    },
    keyboard: {
        name: "键盘 (Keyboard)",
        icon: `<svg viewBox="0 0 24 24" width="100%" height="100%"><rect x="2" y="8" width="20" height="12" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M4 12h4M10 12h4M16 12h4M4 16h4M10 16h4M16 16h4M6 14h12" stroke="currentColor" stroke-width="2"/></svg>`,
        tags: ["表达力", "沟通", "输入", "创造力"],
        description: "你擅长通过表达和沟通传递思想，是想法的有力传播者，能将抽象概念转化为具体行动，促进团队交流。"
    },
    mouse: {
        name: "鼠标 (Mouse)",
        icon: `<svg viewBox="0 0 24 24" width="100%" height="100%"><path d="M15 12c0-1.65-1.35-3-3-3s-3 1.35-3 3c0 1.65 1.35 3 3 3s3-1.35 3-3zm0-1c0-.55-.45-1-1-1s-1 .45-1 1 .45 1 1 1 1-.45 1-1zM6 11c0 1.66 1.34 3 3 3h4c1.66 0 3-1.34 3-3s-1.34-3-3-3H9C7.34 8 6 9.34 6 11z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M4 12v6h16v-6" stroke="currentColor" stroke-width="2"/></svg>`,
        tags: ["精准", "灵活", "高效", "行动派"],
        description: "你是精准灵活的行动派，善于把握关键机会，迅速做出决策并执行，以高效率著称，为团队带来执行力。"
    },
    webcam: {
        name: "摄像头 (Webcam)",
        icon: `<svg viewBox="0 0 24 24" width="100%" height="100%"><circle cx="12" cy="10" r="5" fill="none" stroke="currentColor" stroke-width="2"/><rect x="7" y="15" width="10" height="6" rx="2" fill="none" stroke="currentColor" stroke-width="2"/></svg>`,
        tags: ["观察力", "连接", "表达", "真实"],
        description: "你拥有敏锐观察力，善于捕捉细节，展现真实自我，通过独特视角连接团队成员，促进坦诚交流。"
    },
    printer: {
        name: "打印机 (Printer)",
        icon: `<svg viewBox="0 0 24 24" width="100%" height="100%"><rect x="2" y="6" width="20" height="12" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><rect x="6" y="16" width="12" height="4" rx="1" fill="none" stroke="currentColor" stroke-width="2"/><line x1="16" y1="8" x2="16" y2="11" stroke="currentColor" stroke-width="2"/><line x1="8" y1="8" x2="8" y2="11" stroke="currentColor" stroke-width="2"/></svg>`,
        tags: ["实用主义", "输出", "可靠", "精准"],
        description: "你注重实用性和结果导向，善于将想法转化为实际成果，精准执行，为团队提供可靠的输出和支持。"
    }
};

// SVG图标样式已在主CSS中定义，移除重复样式创建

// 应用状态
const state = {
    currentQuestionIndex: 0,
    selectedOptions: [],
    shuffledQuestions: [],
    results: {},
    totalScore: 0,
    nickname: ''
};

// 增强型随机数生成器，基于时间戳确保不同会话的随机性
function enhancedRandom() {
    // 获取当前时间戳的微秒级精度
    const now = new Date().getTime() + performance.now();
    // 使用更复杂的数学运算来生成更随机的结果
    return (Math.sin(now) * 10000 + Math.cos(now * 1.1) * 10000) % 1;
}

// 从题库中随机抽取指定数量的问题，确保不重复且每次抽取结果不同
function getRandomQuestions(questionBank, count = 10) {
    // 创建问题索引数组
    const indices = Array.from({ length: questionBank.length }, (_, i) => i);
    const selected = [];
    
    // 使用Fisher-Yates洗牌算法的变体，配合增强型随机数
    for (let i = 0; i < count && indices.length > 0; i++) {
        // 使用增强型随机数生成索引
        const randomIndex = Math.floor(Math.abs(enhancedRandom()) * indices.length);
        // 获取并移除选中的索引
        const selectedIndex = indices.splice(randomIndex, 1)[0];
        // 添加到选中数组
        selected.push(questionBank[selectedIndex]);
    }
    
    return selected;
}

// DOM 元素
let nicknameInput, nicknameError, startScreen, questionScreen, resultScreen, startBtn, restartBtn;
let shareBtn, questionNumber, questionText, optionsContainer, progressBar, resultSummary;
let hardwareResults, screenshotGuide, guideCloseBtn, loading;

// 初始化DOM元素引用
function initDOMElements() {
    nicknameInput = document.getElementById('nickname-input');
    nicknameError = document.getElementById('nickname-error');
    startScreen = document.querySelector('.start-screen');
    questionScreen = document.querySelector('.question-screen');
    resultScreen = document.querySelector('.result-screen');
    startBtn = document.getElementById('start-btn');
    restartBtn = document.getElementById('restart-btn');
    shareBtn = document.getElementById('share-btn');
    questionNumber = document.getElementById('question-number');
    questionText = document.getElementById('question-text');
    optionsContainer = document.getElementById('options-container');
    progressBar = document.getElementById('progress-bar');
    resultSummary = document.getElementById('result-summary');
    hardwareResults = document.getElementById('hardware-results');
    screenshotGuide = document.getElementById('screenshot-guide');
    guideCloseBtn = document.getElementById('guide-close-btn');
    loading = document.getElementById('loading');
}

// 初始化事件监听
function initEventListeners() {
    if (startBtn) startBtn.addEventListener('click', startTest);
    
    // 初始化重新开始按钮样式
    if (restartBtn) {
        restartBtn.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
        restartBtn.style.opacity = '0';
        restartBtn.style.transform = 'translateY(20px)';
        restartBtn.addEventListener('click', restartTest);
    }
    
    if (shareBtn) shareBtn.addEventListener('click', showScreenshotGuide);
    if (guideCloseBtn) guideCloseBtn.addEventListener('click', hideScreenshotGuide);
    
    // 添加昵称输入验证
    if (nicknameInput) {
        nicknameInput.addEventListener('input', () => {
            if (nicknameError) {
                nicknameError.style.display = 'none';
            }
            // 清理输入内容
            nicknameInput.value = nicknameInput.value.trim();
        });
    }
}

// 显示加载状态
function showLoading(message = '正在处理...') {
    // 确保loading元素存在
    if (!loading) {
        console.warn('loading元素未找到');
        return;
    }
    
    // 更新加载消息
    const loadingText = loading.querySelector('.loading-text');
    if (loadingText) {
        loadingText.textContent = message;
    }
    
    // 显示加载界面
    loading.style.display = 'flex';
    
    // 重置并添加淡入动画
    loading.style.opacity = '0';
    setTimeout(() => {
        loading.style.transition = 'opacity 0.3s ease';
        loading.style.opacity = '1';
    }, 10);
}

// 隐藏加载状态
function hideLoading() {
    // 确保loading元素存在
    if (!loading) {
        console.warn('loading元素未找到');
        return;
    }
    
    // 添加淡出动画
    loading.style.transition = 'opacity 0.3s ease';
    loading.style.opacity = '0';
    
    // 动画完成后隐藏元素
    setTimeout(() => {
        loading.style.display = 'none';
    }, 300);
}

// 开始测试
function startTest() {
    // 重新初始化DOM元素引用，确保所有元素引用是最新的
    initDOMElements();
    
    // 获取并验证昵称
    const nickname = nicknameInput ? nicknameInput.value.trim() : '';
    
    if (!nickname) {
        if (nicknameError) {
            nicknameError.textContent = '请输入昵称';
            nicknameError.style.display = 'block';
        }
        return;
    }
    
    if (nickname.length < 2) {
        if (nicknameError) {
            nicknameError.textContent = '昵称至少需要2个字符';
            nicknameError.style.display = 'block';
        }
        return;
    }
    
    if (nickname.length > 20) {
        if (nicknameError) {
            nicknameError.textContent = '昵称不能超过20个字符';
            nicknameError.style.display = 'block';
        }
        return;
    }
    
    // 保存昵称到状态
    state.nickname = nickname;
    
    showLoading('准备测试题目...');
    
    // 减少延迟时间，加快加载速度
    setTimeout(() => {
        // 从扩展题库中随机抽取10个不重复的问题
        state.shuffledQuestions = getRandomQuestions(questions, 10);
        state.currentQuestionIndex = 0;
        state.selectedOptions = [];
        state.results = {};
        state.totalScore = 0;
        
        // 添加退出动画
        if (startScreen) startScreen.classList.add('transitioning');
        
        setTimeout(() => {
            if (startScreen) startScreen.style.display = 'none';
            if (questionScreen) questionScreen.style.display = 'flex';
            
            // 添加进入动画
            setTimeout(() => {
                if (questionScreen) questionScreen.classList.add('active');
                renderQuestion();
            }, 50);
            
            hideLoading();
        }, 300);
    }, 500);
}

// 渲染当前问题
function renderQuestion() {
    const question = state.shuffledQuestions[state.currentQuestionIndex];
    
    if (questionNumber) questionNumber.textContent = `问题 ${state.currentQuestionIndex + 1}/${state.shuffledQuestions.length}`;
    if (questionText) questionText.textContent = question.text;
    
    // 更新进度条
    if (progressBar) progressBar.style.width = `${((state.currentQuestionIndex + 1) / state.shuffledQuestions.length) * 100}%`;
    
    // 渲染选项
    if (optionsContainer) optionsContainer.innerHTML = '';
    question.options.forEach((option, index) => {
        const optionElement = document.createElement('div');
        optionElement.className = 'option';
        optionElement.textContent = option.text;
        
        // 添加选中动画效果和自动跳转
        optionElement.addEventListener('click', () => {
            // 标记当前选择
            state.selectedOptions[state.currentQuestionIndex] = index;
            
            // 添加选中状态
            optionElement.classList.add('selected');
            
            // 禁用所有选项，防止重复点击
            document.querySelectorAll('.option').forEach(opt => {
                opt.style.pointerEvents = 'none';
            });
            
            // 添加选中动画效果
            optionElement.style.transform = 'scale(0.98)';
            setTimeout(() => {
                optionElement.style.transform = '';
                
                // 添加过渡动画
                if (questionScreen) questionScreen.classList.add('transitioning');
                
                setTimeout(() => {
                    if (state.currentQuestionIndex < state.shuffledQuestions.length - 1) {
                        // 进入下一题
                        state.currentQuestionIndex++;
                        if (questionScreen) questionScreen.classList.remove('transitioning');
                        renderQuestion();
                        if (questionScreen) questionScreen.scrollTop = 0;
                    } else {
                        // 显示结果
                        showLoading();
                        if (questionScreen) questionScreen.classList.remove('transitioning');
                        if (questionScreen) questionScreen.style.display = 'none';
                        if (questionScreen) questionScreen.classList.remove('active');
                        calculateResults();
                        showResults();
                        if (resultScreen) resultScreen.style.display = 'flex';
                        if (resultScreen) resultScreen.scrollTop = 0;
                        setTimeout(() => {
                            if (resultScreen) resultScreen.classList.add('active');
                        }, 50);
                        hideLoading();
                    }
                }, 300);
            }, 150);
        });
        
        // 添加进入动画延迟
        optionElement.style.opacity = '0';
        optionElement.style.transform = 'translateY(10px)';
        optionElement.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
        
        if (optionsContainer) optionsContainer.appendChild(optionElement);
        
        // 触发动画
        setTimeout(() => {
            optionElement.style.opacity = '1';
            optionElement.style.transform = '';
        }, 100 + index * 80);
    });
}

// 优化后的结果匹配算法
function calculateResults() {
    try {
        showLoading('正在计算你的硬件性格匹配度...');
        
        // 初始化结果对象
        const results = {};
        Object.keys(hardwareMapping).forEach(key => {
            results[key] = 0;
        });
        
        // 验证必要的数据结构
        if (!Array.isArray(state.shuffledQuestions) || state.shuffledQuestions.length === 0) {
            throw new Error('问题数据未正确加载');
        }
        
        if (!Array.isArray(state.selectedOptions) || state.selectedOptions.length === 0) {
            throw new Error('未找到选择的选项数据');
        }
        
        // 重置总分
        state.totalScore = 0;
        
        // 计算每个硬件的得分
        state.shuffledQuestions.forEach((question, qIndex) => {
            // 安全检查
            if (!question || !Array.isArray(question.options)) {
                console.warn(`问题索引 ${qIndex} 的数据不完整`);
                return;
            }
            
            const selectedOptionIndex = state.selectedOptions[qIndex];
            
            // 检查选项索引是否有效
            if (typeof selectedOptionIndex !== 'number' || selectedOptionIndex < 0 || selectedOptionIndex >= question.options.length) {
                console.warn(`问题 ${qIndex + 1} 的选项索引无效: ${selectedOptionIndex}`);
                return;
            }
            
            const selectedOption = question.options[selectedOptionIndex];
            
            // 检查选项和权重数据
            if (!selectedOption || typeof selectedOption.weight !== 'object') {
                console.warn(`问题 ${qIndex + 1} 的选项权重数据无效`);
                return;
            }
            
            // 添加权重影响因子 - 后面的问题权重稍高
            const questionWeightFactor = 1 + (qIndex * 0.1);
            
            try {
                Object.keys(selectedOption.weight).forEach(hardware => {
                    const weightValue = Number(selectedOption.weight[hardware]) || 0;
                    const weightedScore = weightValue * questionWeightFactor;
                    results[hardware] += weightedScore;
                    state.totalScore += weightedScore;
                });
            } catch (weightError) {
                console.warn(`处理问题 ${qIndex + 1} 的权重时出错:`, weightError);
            }
        });
        
        // 检查是否有有效的结果数据
        let hasValidScores = false;
        Object.values(results).forEach(score => {
            if (score > 0) hasValidScores = true;
        });
        
        if (!hasValidScores) {
            throw new Error('无法生成有效的结果，可能是因为问题数据或选择数据不完整');
        }
        
        try {
            // 添加个性化随机因子，避免结果过于固定
            Object.keys(results).forEach(key => {
                // 添加±8%的随机波动，增加结果多样性
                const randomFactor = 0.96 + Math.random() * 0.16;
                results[key] *= randomFactor;
            });
            
            // 优化分数分布 - 增强差异度和提高匹配度
            const maxScore = Math.max(...Object.values(results));
            
            // 重新计算分数，确保最高分在合适范围内
            Object.keys(results).forEach(key => {
                if (results[key] === maxScore) {
                    // 最高分调整在较高水平
                    results[key] *= 1.5;
                } else if (results[key] > maxScore * 0.8) {
                    // 第二高分数调整
                    results[key] *= 1.3;
                } else if (results[key] > maxScore * 0.6) {
                    // 第三高分数调整
                    results[key] *= 1.2;
                }
                // 其余分数保持相对比例
            });
            
            // 重新计算总分
            state.totalScore = Object.values(results).reduce((sum, score) => sum + score, 0);
        } catch (scoringError) {
            console.error('优化分数分布时出错:', scoringError);
            // 即使优化失败，仍然使用原始结果
        }
        
        state.results = results;
        
        // 确保在计算完成后隐藏加载状态
        hideLoading();
        
    } catch (error) {
        console.error('计算结果时出错:', error);
        hideLoading();
        showError('计算结果时出现错误，请重新开始测试');
    }
}

// 显示测试结果 - 优化显示逻辑，确保文字完整显示
function showResults() {
    try {
        // 排序结果
        // 第一步：创建初始结果数组，保持浮点精度
        const sortedResults = Object.entries(state.results)
            .sort((a, b) => b[1] - a[1])
            .map((entry, index) => {
                // 计算精确的百分比，不进行四舍五入
                let percentage = (entry[1] / state.totalScore) * 100;
                
                // 强制调整匹配度范围并保持浮点精度
                if (index === 0) {
                    // 第一个匹配度在80-100之间，增加随机小数部分
                    percentage = Math.min(Math.max(percentage, 80), 100) + (Math.random() * 2 - 1);
                } else if (index === 1) {
                    // 第二个匹配度在70-80之间，增加随机小数部分
                    percentage = Math.min(Math.max(percentage, 70), 80) + (Math.random() * 2 - 1);
                } else if (index === 2) {
                    // 第三个匹配度在60-70之间，增加随机小数部分
                    percentage = Math.min(Math.max(percentage, 60), 70) + (Math.random() * 2 - 1);
                }
                
                return {
                    key: entry[0],
                    score: entry[1],
                    percentage: percentage
                };
            });
            
        // 第二步：调整分数差，确保合理的差异并保持小数点精度
        if (sortedResults.length >= 2) {
            // 确保第一个和第二个结果有明显差异，精确到小数点后一位
            const minDifference = 4.5 + Math.random(); // 4.5-5.5之间的随机差值
            if (sortedResults[0].percentage - sortedResults[1].percentage < minDifference) {
                sortedResults[1].percentage = sortedResults[0].percentage - minDifference;
            }
        }
        if (sortedResults.length >= 3) {
            // 确保第二个和第三个结果有适当差异，精确到小数点后一位
            const minDifference = 2.5 + Math.random(); // 2.5-3.5之间的随机差值
            if (sortedResults[1].percentage - sortedResults[2].percentage < minDifference) {
                sortedResults[2].percentage = sortedResults[1].percentage - minDifference;
            }
        }
        
        // 生成结果摘要
        const topHardware = hardwareMapping[sortedResults[0].key];
        // 使用用户名替换"你"，并将硬件名称用锤子红颜色突出显示
        const userNickname = state.nickname || '你';
        if (resultSummary) {
            resultSummary.innerHTML = `${userNickname}的性格最像<span style="color: #FF5722; font-weight: bold;">${topHardware.name}</span>（匹配度${sortedResults[0].percentage.toFixed(1)}%），同时也具备其他硬件的特质。以下是与你性格最匹配的三种硬件：`;
        }
        
        // 显示结果并更新标题为包含用户昵称的版本
        const resultTitle = document.getElementById('result-title');
        if (resultTitle) {
            const userNickname = state.nickname || '你';
            resultTitle.textContent = `${userNickname}的硬件性格测试结果`;
        }
        
        if (hardwareResults) hardwareResults.innerHTML = '';
        
        // 添加加载动画
        const loadingElement = document.createElement('div');
        loadingElement.classList.add('loading');
        loadingElement.innerHTML = '<div class="loading-spinner"></div><p>正在分析你的硬件性格...</p>';
        if (hardwareResults) hardwareResults.appendChild(loadingElement);
        
        // 设置加载超时处理
        const loadingTimeout = setTimeout(() => {
            showError('加载超时，请重试');
        }, 10000); // 10秒超时
        
        // 减少模拟分析延迟，提升性能
        setTimeout(() => {
            // 清除超时定时器
            clearTimeout(loadingTimeout);
            
            if (hardwareResults) hardwareResults.innerHTML = '';
            
            // 验证sortedResults数据有效性
            if (!sortedResults || sortedResults.length === 0) {
                throw new Error('没有有效的结果数据');
            }
            
            // 确保我们只处理有效的硬件数据
            const maxDisplayCount = Math.min(3, sortedResults.length);
            
            // 创建所有硬件卡片，但默认只显示第一个
            const hardwareElements = [];
            
            for (let i = 0; i < maxDisplayCount; i++) {
                const hardwareData = sortedResults[i];
                const hardware = hardwareMapping[hardwareData.key];
                
                if (!hardware) {
                    console.warn(`缺少硬件映射数据: ${hardwareData.key}`);
                    continue;
                }
                
                const hardwareElement = document.createElement('div');
                hardwareElement.className = 'hardware-card';
                hardwareElement.dataset.index = i;
                
                // 安全处理硬件属性
                const icon = hardware.icon || '💻';
                const name = hardware.name || '未知硬件';
                const tags = Array.isArray(hardware.tags) ? hardware.tags : [];
                const description = hardware.description || '暂无描述';
                
                hardwareElement.innerHTML = `
                    <div class="hardware-icon">${icon}</div>
                    <div class="hardware-info">
                        <div class="hardware-header">
                            <h3 class="hardware-name">${name}</h3>
                            <span class="hardware-match">
                                <span class="percentage-value">0</span>%
                            </span>
                        </div>
                        <div class="hardware-tags">
                            ${tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                        </div>
                        <p class="hardware-description">${description}</p>
                    </div>
                `;
                
                hardwareElements.push({element: hardwareElement, data: hardwareData});
                
                if (hardwareResults) hardwareResults.appendChild(hardwareElement);
            }
            
            // 显示第一个结果
            if (hardwareElements.length > 0) {
                const firstElement = hardwareElements[0];
                setTimeout(() => {
                    firstElement.element.classList.add('visible');
                    
                    // 添加数字动画（精确到小数点后一位）
                    const percentageElement = firstElement.element.querySelector('.percentage-value');
                    if (percentageElement) {
                        let currentPercentage = 0;
                        const targetPercentage = firstElement.data.percentage || 0;
                        const interval = setInterval(() => {
                            currentPercentage += 0.2;
                            if (currentPercentage >= targetPercentage) {
                                currentPercentage = targetPercentage;
                                clearInterval(interval);
                            }
                            if (percentageElement.parentNode) {
                                percentageElement.textContent = currentPercentage.toFixed(1);
                            } else {
                                clearInterval(interval);
                            }
                        }, 5);
                    }
                }, 100);
            }
            
            // 如果有多个结果，添加"查看更多结果"按钮
            if (hardwareElements.length > 1) {
                // 创建按钮容器
                const buttonContainer = document.createElement('div');
                buttonContainer.className = 'results-button-container';
                
                const moreResultsBtn = document.createElement('button');
                moreResultsBtn.className = 'more-results-btn';
                moreResultsBtn.textContent = '查看更多结果';
                
                // 将按钮添加到容器中
                buttonContainer.appendChild(moreResultsBtn);
                
                // 将容器添加到第一个结果之后
                if (hardwareResults && hardwareElements[0]) {
                    hardwareResults.insertBefore(buttonContainer, hardwareElements[1].element);
                }
                
                // 按钮点击事件
                moreResultsBtn.addEventListener('click', function() {
                    // 显示所有结果
                    for (let i = 1; i < hardwareElements.length; i++) {
                        const elementData = hardwareElements[i];
                        setTimeout(() => {
                            elementData.element.classList.add('visible');
                            
                            // 添加数字动画（精确到小数点后一位）
                            const percentageElement = elementData.element.querySelector('.percentage-value');
                            if (percentageElement) {
                                let currentPercentage = 0;
                                const targetPercentage = elementData.data.percentage || 0;
                                const interval = setInterval(() => {
                                    currentPercentage += 0.2;
                                    if (currentPercentage >= targetPercentage) {
                                        currentPercentage = targetPercentage;
                                        clearInterval(interval);
                                    }
                                    if (percentageElement.parentNode) {
                                        percentageElement.textContent = currentPercentage.toFixed(1);
                                    } else {
                                        clearInterval(interval);
                                    }
                                }, 5);
                            }
                        }, 100 + (i - 1) * 300);
                    }
                    
                    // 移除按钮容器，避免占用空间
                    if (buttonContainer && buttonContainer.parentNode) {
                        buttonContainer.parentNode.removeChild(buttonContainer);
                    }
                });
            }
            
            // 减少延迟时间，更快显示重新开始按钮
            setTimeout(() => {
                if (restartBtn) {
                    restartBtn.style.opacity = '1';
                    restartBtn.style.transform = 'translateY(0)';
                }
            }, 500);
            
            // 滚动到顶部
            window.scrollTo(0, 0);
        }, 1500);
    } catch (error) {
        console.error('显示结果时出错:', error);
        showError('处理结果时出现错误，请尝试重新测试');
    }
}

// 显示错误信息
function showError(message) {
    hideLoading();
    if (hardwareResults) {
        hardwareResults.innerHTML = `
            <div class="error-message">
                <div class="error-icon">⚠️</div>
                <p>${message}</p>
                <button class="btn btn-accent" onclick="restartTest()">重新测试</button>
            </div>
        `;
    }
    
    // 立即显示重新开始按钮
    if (restartBtn) {
        restartBtn.style.opacity = '1';
        restartBtn.style.transform = 'translateY(0)';
    }
}

// 重新测试
function restartTest() {
    // 添加退出动画
    if (resultScreen) resultScreen.classList.add('transitioning');
    
    showLoading();
    
    // 重置状态
    state.currentQuestionIndex = 0;
    state.selectedOptions = [];
    state.results = {};
    state.totalScore = 0;
    state.nickname = '';
    
    // 重新初始化DOM元素引用，确保所有元素引用是最新的
    initDOMElements();
    
    setTimeout(() => {
        // 重置UI显示
        if (questionScreen) {
            questionScreen.style.display = 'none';
            questionScreen.classList.remove('active', 'transitioning');
        }
        
        if (resultScreen) {
            resultScreen.style.display = 'none';
            resultScreen.classList.remove('active', 'transitioning');
        }
        
        // 重置进度条
        if (progressBar) progressBar.style.width = '0%';
        
        // 重置输入框和错误提示
        if (nicknameInput) {
            nicknameInput.value = '';
        }
        if (nicknameError) {
            nicknameError.style.display = 'none';
        }
        
        // 显示开始屏幕
        if (startScreen) {
            startScreen.style.display = 'flex';
            startScreen.scrollTop = 0;
            setTimeout(() => {
                if (startScreen) startScreen.classList.add('active');
            }, 50);
        }
        
        // 重置重新开始按钮
        if (restartBtn) {
            restartBtn.style.opacity = '0';
            restartBtn.style.transform = 'translateY(20px)';
        }
        
        // 先确保开始屏幕显示出来，然后再隐藏加载状态
        setTimeout(() => {
            hideLoading();
        }, 50);
    }, 300);
}

// 显示截图指南
function showScreenshotGuide() {
    if (screenshotGuide) screenshotGuide.style.display = 'flex';
}

// 隐藏截图指南
function hideScreenshotGuide() {
    if (screenshotGuide) screenshotGuide.style.display = 'none';
}

// 初始化应用
function init() {
    initDOMElements();
    initEventListeners();
    
    // 添加初始活动类
    if (startScreen) startScreen.classList.add('active');
}

// 确保DOM加载完成后初始化
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// 暴露restartTest函数到全局，以便在错误信息中调用
window.restartTest = restartTest;