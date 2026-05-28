// ===== 元气满满 · 心魔 Boss 系统 v3（支线任务模式） =====

const BOSS_DEFS = {
  anxiety: {
    id: 'anxiety', name: '焦虑龙', emoji: '🐉',
    title: '脑内停不下来，越想越慌',
    color: '#9B59B6', bgGrad: 'linear-gradient(135deg, #9B59B6, #6C3483)',
    hp: 150,
    weakTo: ['mindset', 'body'],
    dailyDrain: 4,
    drainMsg: '🐉 焦虑龙在你脑中盘旋 · 元晶 -4',
    spawnHint: '当你连续焦虑、脑内小剧场停不下来时，焦虑龙就会现身。',
    scenarios: [
      '明天有重要汇报，翻来覆去睡不着',
      '刷到别人年薪百万的消息，瞬间觉得自己不行',
      '等一个结果，坐立不安什么都做不了',
      '脑子里反复 replay 白天说错的一句话',
      '看到工作群消息就心慌'
    ],
    difficulty: '⭐⭐⭐',
    advice: '静心、呼吸、回到当下。焦虑不是敌人，它是你太在乎的信号。',
    sideQuest: {
      title: '焦虑龙 · 静心支线',
      intro: '你感到一股不安的气息在空气中弥漫。焦虑龙在你脑中盘旋，越是想停下来，它越是喧嚣。',
      outro: '🌈 焦虑龙化作一缕轻烟。你没有消灭焦虑，你学会了不被它带走。',
      phases: [
        { name: '停', story: '你找到一个安静的地方，坐下来。焦虑龙在你头顶盘旋。', bossTalk: '"你想太多了……根本停不下来……"', reward: 8 },
        { name: '观', story: '你闭上眼睛，观察自己的呼吸。焦虑龙的风暴弱了一些。', bossTalk: '"你不怕我吗？"', reward: 10 },
        { name: '放', story: '你让念头来来去去，不抓取，不抗拒。', bossTalk: '"你……你居然……"', reward: 15 }
      ]
    },
    questChain: [
      { taskId: 't11', text: '1 分钟呼吸', bonusDmg: 25, phaseIndex: 0 },
      { taskId: 't12', text: '3 分钟静心', bonusDmg: 40, phaseIndex: 1 },
      { taskId: 't21', text: '写 3 行「我看见自己」', bonusDmg: 30, phaseIndex: 2 }
    ],
    quotes: {
      spawn: '🐉 焦虑龙嗅到了你的不安……它在你脑中盘旋。',
      attack: '🐉 焦虑龙吐出一团迷雾："你想太多了。"',
      damage: '你找到一个安静角落，稳住呼吸。迷雾散了一些。',
      hit: d => `💥 心态之力命中！ -${d} HP`,
      weak: d => `💫 轻轻擦过…… -${d} HP`,
      defeat: '🌈 焦虑龙化作一缕轻烟。你没有被它带走。',
      enrage: '🔥 焦虑龙双眼发红！风暴更猛烈了……',
      halfHp: '🐉 焦虑龙的气息弱了一些……',
      lowHp: '💪 它快撑不住了！',
      day2: '🐉 它还在。但你已经比昨天更稳了。',
      day3: '⚡ 第三天了。坚持本身就是最大的攻击。'
    },
    defeatTitle: '焦虑驯服者',
    defeatBuff: '遇事不慌 · 焦虑龙再出现时 HP -20%',
    defeatBonus: 35,
    missions: [
      { text: '✍️ 写下脑中最担心的 3 件事', damage: 25, phaseIndex: 0, reward: 5 },
      { text: '🔢 给每个担心标出实际发生的概率', damage: 20, phaseIndex: 0, reward: 5 },
      { text: '🌬️ 4-7-8 呼吸法（吸气4→屏7→呼8）×3次', damage: 35, phaseIndex: 1, reward: 8 },
      { text: '👀 54321 grounding：5个看到的·4个摸到的·3个听到的', damage: 25, phaseIndex: 1, reward: 8 },
      { text: '📝 写下最坏情况发生时的 3 个应对方案', damage: 30, phaseIndex: 2, reward: 10 },
      { text: '💗 对自己说："我已经做得够好了"', damage: 25, phaseIndex: 2, reward: 10 }
    ],
    freeAttacks: [
      { text: '🌬️ 4-7-8 呼吸法 × 5 轮（吸气4→屏7→呼8）', damage: 16, source: '安德鲁·韦尔博士 · 放松反应训练' },
      { text: '👀 54321 感官锚定：说出看到的 5 样物体', damage: 14, source: '正念减压 MBSR · 感官落地技术' },
      { text: '✋ 把手放在心口感受心跳，数 10 个呼吸', damage: 12, source: '生物反馈疗法 · 自主神经调节' },
      { text: '🧊 用冷水轻拍手腕和脸后颈', damage: 10, source: 'DS-Schreber · 应急情绪调节' },
      { text: '📝 把焦虑的事写在纸上然后撕碎扔掉', damage: 18, source: '认知行为疗法 CBT · 焦虑外化技术' },
      { text: '🪑 坐直身体，感受脚踩在地面的踏实感', damage: 12, source: '躯体心理学 · 身体锚定法' }
    ]
  },
  insomnia: {
    id: 'insomnia', name: '夜猫子', emoji: '🦉',
    title: '夜里翻来覆去，白天醒不过来',
    color: '#5DADE2', bgGrad: 'linear-gradient(135deg, #5DADE2, #1A5276)',
    hp: 100,
    weakTo: ['body'],
    dailyDrain: 3,
    drainMsg: '🦉 夜猫子蹲在窗台上 · 元晶 -3',
    spawnHint: '当你熬夜、作息混乱时，夜猫子就会悄悄靠近。',
    scenarios: [
      '躺下 1 小时了，脑子还在放电影',
      '凌晨 3 点醒了再也睡不着',
      '说好 11 点睡，刷手机到 2 点',
      '白天困到崩溃，晚上精神到飞起',
      '睡了 8 小时醒来还是累'
    ],
    difficulty: '⭐⭐',
    advice: '放下手机，呼吸。睡眠不是任务，是礼物。',
    sideQuest: {
      title: '夜猫子 · 安眠支线',
      intro: '夜深了，一只发着微光的猫头鹰停在你的窗台上。它每叫一声，你的困意就散一分……',
      outro: '🌅 阳光透过窗帘照在脸上。你睡了一个好觉。夜猫子已不见踪影。',
      phases: [
        { name: '放下', story: '你放下手机，让眼睛休息。夜猫子扑棱了一下翅膀。', bossTalk: '"再刷五分钟……再刷五分钟……"', reward: 8 },
        { name: '静心', story: '你做了三次深呼吸，脑中的杂音在减少。', bossTalk: '"你睡不着吧……我也睡不着……"', reward: 10 },
        { name: '安眠', story: '睡意终于来了。你闭上眼睛，不再挣扎。', bossTalk: '"天亮了……我……走了……"', reward: 15 }
      ]
    },
    questChain: [
      { taskId: 't14', text: '提前关机 15 分钟', bonusDmg: 30, phaseIndex: 0 },
      { taskId: 't15', text: '喝一杯温水', bonusDmg: 15, phaseIndex: 0 },
      { taskId: 't11', text: '1 分钟呼吸', bonusDmg: 35, phaseIndex: 1 },
      { taskId: 't20', text: '早睡 15 分钟', bonusDmg: 45, phaseIndex: 2 }
    ],
    quotes: {
      spawn: '🦉 夜深了，夜猫子睁着发光的眼睛看着你……',
      attack: '🦉 夜猫子扑棱着翅膀："再刷五分钟……再刷五分钟……"',
      damage: '你放下手机，做了三次深呼吸。夜猫子安静了一些。',
      hit: d => `💥 身体之力驱散困意！ -${d} HP`,
      weak: d => `💫 眼皮还在打架…… -${d} HP`,
      defeat: '🌅 天亮了。夜猫子消失在晨光中。你终于睡了一个好觉。',
      enrage: '🌪️ 夜猫子刮起一阵困意旋风……',
      halfHp: '🦉 它的翅膀耷拉下来了，继续！',
      lowHp: '🌙 天快亮了，再加把劲！',
      day2: '🦉 它还赖着不走。今晚一定打败它。',
      day3: '⚡ 睡眠债该还了。'
    },
    defeatTitle: '安眠守护者',
    defeatBuff: '安眠祝福 · 每晚结算附加 +5 元晶',
    defeatBonus: 25,
    missions: [
      { text: '📵 把手机放远/开飞行模式', damage: 30, phaseIndex: 0, reward: 5 },
      { text: '💡 关掉主灯只留暖光小夜灯', damage: 20, phaseIndex: 0, reward: 5 },
      { text: '🧘 身体扫描：从脚趾到头顶逐部位放松', damage: 35, phaseIndex: 1, reward: 8 },
      { text: '🎵 听一段白噪音/自然声音频', damage: 25, phaseIndex: 1, reward: 8 },
      { text: '📖 读 5 分钟纸质书（不刷手机）', damage: 30, phaseIndex: 2, reward: 10 },
      { text: '🌙 调暗所有灯光，做最后一次深呼吸', damage: 25, phaseIndex: 2, reward: 10 }
    ],
    freeAttacks: [
      { text: '🧘 身体扫描放松：从脚趾到头顶逐部位放松', damage: 16, source: '正念减压 MBSR · 身体扫描冥想' },
      { text: '🌙 关掉主灯只留一盏暖光小夜灯', damage: 12, source: '睡眠医学 · 光照与褪黑素节律' },
      { text: '📖 读纸质书 5 分钟（不看电子屏幕）', damage: 14, source: '哈佛医学院 · 蓝光抑制睡眠研究' },
      { text: '☕ 喝一杯温热的饮品（牛奶/花茶）', damage: 10, source: '睡眠卫生 · 体温调节助眠' },
      { text: '💤 478 呼吸法：吸气4→屏7→呼8 × 5 轮', damage: 18, source: '安德鲁·韦尔博士 · 神经镇静呼吸' },
      { text: '🧦 穿上袜子让脚部保持温暖', damage: 8, source: '睡眠医学 · 远端血管舒张效应' }
    ]
  },
  innerDrain: {
    id: 'innerDrain', name: '内耗鹦鹉', emoji: '🦜',
    title: '一句话反复回放，越回味越自责',
    color: '#58D68D', bgGrad: 'linear-gradient(135deg, #58D68D, #1E8449)',
    hp: 120,
    weakTo: ['relationship', 'mindset'],
    dailyDrain: 3,
    drainMsg: '🦜 内耗鹦鹉在耳边重复着那句话 · 元晶 -3',
    spawnHint: '当你苛责自己、反复回想一件事时，内耗鹦鹉就出现了。',
    scenarios: [
      '说错一句话，一整天都在心里重播',
      '看到别人做得好，觉得自己差劲',
      '犯错之后反复复盘，"我当时应该……"',
      '对自己说"你怎么这么没用"',
      '不敢开始新尝试，怕做不好被嘲笑'
    ],
    difficulty: '⭐⭐⭐',
    advice: '你不需要完美才值得被爱。对自己温柔一点。',
    sideQuest: {
      title: '内耗鹦鹉 · 和解支线',
      intro: '那只鹦鹉又来了。它站在你肩上，一遍遍重复着那句让你难受的话。',
      outro: '🌟 内耗鹦鹉化作一根羽毛飘落。你终于放过了自己。',
      phases: [
        { name: '看见', story: '你注意到它在说什么——那句话不是事实，只是一个回声。', bossTalk: '"你看你，又搞砸了……又搞砸了……"', reward: 8 },
        { name: '对话', story: '你对自己说："我需要完美才值得被爱吗？"鹦鹉停了一下。', bossTalk: '"你……你不反驳吗？"', reward: 10 },
        { name: '放手', story: '你轻轻摸了摸自己的心口："辛苦了，够了。"', bossTalk: '"我……我可以走了……"', reward: 12 }
      ]
    },
    questChain: [
      { taskId: 't21', text: '写 3 行「我看见自己」', bonusDmg: 30, phaseIndex: 0 },
      { taskId: 't10', text: '原谅一个人（在心里或直接）', bonusDmg: 25, phaseIndex: 1 },
      { taskId: 't23', text: '写一句「今天最想感谢自己的是」', bonusDmg: 25, phaseIndex: 2 }
    ],
    quotes: {
      spawn: '🦜 内耗鹦鹉站在你肩上，重复着那句让你难受的话……',
      attack: '🦜 内耗鹦鹉尖声道："你看你，又搞砸了。"',
      damage: '你对自己说："没关系，我还在路上。"鹦鹉停了一下。',
      hit: d => `💥 关系之力温暖了内心！ -${d} HP`,
      weak: d => `💫 它还在嘴硬…… -${d} HP`,
      defeat: '🌟 内耗鹦鹉化作一根羽毛飘落。你终于放过了自己。',
      enrage: '😈 内耗鹦鹉分裂出无数回声……',
      halfHp: '🦜 它的声音小了一些。',
      lowHp: '💪 再对自己说一句温柔的话。',
      day2: '🦜 它还在重复，但你已经不想听了。',
      day3: '⚡ 你的内心正在变强。'
    },
    defeatTitle: '自我和解者',
    defeatBuff: '自我慈悲 · 事件惩罚减半',
    defeatBonus: 28,
    missions: [
      { text: '✍️ 写下鹦鹉重复的那句话，标注"这不是事实"', damage: 20, phaseIndex: 0, reward: 5 },
      { text: '💭 问自己：好朋友遇到同样的事我会怎么安慰TA', damage: 25, phaseIndex: 0, reward: 5 },
      { text: '🌟 写下今天值得认可的 3 件事', damage: 30, phaseIndex: 1, reward: 8 },
      { text: '🫂 双手放在心口说："辛苦了，你尽力了"', damage: 25, phaseIndex: 1, reward: 8 },
      { text: '📄 把自责的话写在纸上撕碎扔掉', damage: 35, phaseIndex: 2, reward: 10 },
      { text: '💗 写下："我不需要完美才值得被爱"', damage: 25, phaseIndex: 2, reward: 10 }
    ],
    freeAttacks: [
      { text: '💭 问自己：这个想法是事实还是我编的故事', damage: 16, source: '认知行为疗法 CBT · 认知重构' },
      { text: '✍️ 写下「我注意到我在想____，但这不代表事实」', damage: 14, source: '接纳承诺疗法 ACT · 认知解离' },
      { text: '🫂 把手放在心口轻声说：辛苦了，你已经尽力了', damage: 12, source: 'Kristin Neff · 自我慈悲核心练习' },
      { text: '👥 想象好朋友遇到同样的事，我会怎么安慰 TA', damage: 18, source: '认知重构 · 视角转换技术' },
      { text: '📄 把自责的话写在纸上，撕碎扔进垃圾桶', damage: 20, source: '象征性释放 · 行为激活' },
      { text: '🌟 写下今天值得认可的一件小事', damage: 12, source: '积极心理学 · 每日三件好事' }
    ]
  },
  procrastination: {
    id: 'procrastination', name: '拖延兽', emoji: '🐗',
    title: '越拖越耗，越耗越拖',
    color: '#E67E22', bgGrad: 'linear-gradient(135deg, #E67E22, #A04000)',
    hp: 180,
    weakTo: ['dream', 'experience'],
    dailyDrain: 5,
    drainMsg: '🐗 拖延兽趴在你任务上 · 元晶 -5',
    spawnHint: '当你连续拖延、任务积压时，拖延兽就会赖着不走。',
    scenarios: [
      '知道该做了，身体就是不动',
      'deadline 就在眼前还在刷手机',
      '想做一件事很久了，一直"明天开始"',
      '打开电脑 2 小时了，什么事都没干',
      '越拖越焦虑，越焦虑越拖'
    ],
    difficulty: '⭐⭐⭐⭐',
    advice: '先做一分钟。动起来，气就回来了。',
    sideQuest: {
      title: '拖延兽 · 行动支线',
      intro: '一只厚重的野兽趴在你今天的任务上，打着哈欠。你越看它越不想动。',
      outro: '🏆 拖延兽轰然倒下。你重新拿回了自己的时间。',
      phases: [
        { name: '启动', story: '你告诉自己：只做一分钟。拖延兽抬了抬眼皮。', bossTalk: '"一分钟有什么用……不如躺着……"', reward: 10 },
        { name: '推进', story: '你开始做了，发现没有那么难。拖延兽的呼吸急促起来。', bossTalk: '"你……你真的要做？"', reward: 12 },
        { name: '突破', story: '你进入了状态。拖延兽在角落里缩成一团。', bossTalk: '"我……我走了……"', reward: 18 }
      ]
    },
    questChain: [
      { taskId: 't24', text: '今日小目标完成', bonusDmg: 40, phaseIndex: 0 },
      { taskId: 't29', text: '完成一件拖了很久的小事', bonusDmg: 35, phaseIndex: 1 },
      { taskId: 't28', text: '写下本周小成就', bonusDmg: 20, phaseIndex: 2 }
    ],
    quotes: {
      spawn: '🐗 拖延兽懒洋洋地趴在你今天的任务上。"明天再说吧。"',
      attack: '🐗 拖延兽打了个哈欠："有什么好急的，先歇着吧。"',
      damage: '你告诉自己："先做一分钟。"拖延兽动了一下。',
      hit: d => `💥 梦想之力穿透装甲！ -${d} HP`,
      weak: d => `💫 皮太厚了…… -${d} HP`,
      defeat: '🏆 拖延兽轰然倒下。你重新拿回了自己的时间。',
      enrage: '💀 拖延兽站起来，体型暴增一倍……"你休想动我！"',
      halfHp: '🐗 它开始喘粗气了。',
      lowHp: '⚡ 就差最后一击！',
      day2: '🐗 它还在，但你已经动起来了。',
      day3: '🔥 三天了，它快撑不住了。'
    },
    defeatTitle: '行动破局者',
    defeatBuff: '行动加速 · 每日任务 +1 额外掉落',
    defeatBonus: 40,
    missions: [
      { text: '⏱️ 设 2 分钟计时器，先做 2 分钟', damage: 30, phaseIndex: 0, reward: 5 },
      { text: '✍️ 写下做完这件事我会感觉怎么样', damage: 20, phaseIndex: 0, reward: 5 },
      { text: '📋 把任务拆成 3 小步，只做第 1 步', damage: 35, phaseIndex: 1, reward: 8 },
      { text: '🔇 关掉所有通知专注 10 分钟', damage: 25, phaseIndex: 1, reward: 8 },
      { text: '✅ 做完后站起来伸展 + 给自己一个小奖励', damage: 30, phaseIndex: 2, reward: 10 },
      { text: '📝 写下拖延时我在逃避什么', damage: 25, phaseIndex: 2, reward: 10 }
    ],
    freeAttacks: [
      { text: '⏱️ 设 2 分钟计时器，先做 2 分钟', damage: 20, source: '行为激活 · 五分钟起步原则' },
      { text: '✍️ 写下：做完这件事我会感觉______', damage: 14, source: '未来自我连接 · 时间贴现干预' },
      { text: '🚶 站起来走 1 分钟再回来重新坐下', damage: 10, source: '运动唤醒理论 · 状态切换' },
      { text: '📋 把任务拆成 3 小步，只做第 1 小步', damage: 18, source: '执行功能训练 · 任务分解策略' },
      { text: '🔇 把手机翻面/开勿扰模式 10 分钟', damage: 12, source: '环境设计 · 减少决策疲劳' },
      { text: '💪 站起来做 5 个伸展动作激活身体', damage: 12, source: '躯体唤醒 · 网状激活系统激活' }
    ]
  },
  relationship: {
    id: 'relationship', name: '关系刺客', emoji: '🦂',
    title: '误解翻旧账，边界模糊心好累',
    color: '#E74C3C', bgGrad: 'linear-gradient(135deg, #E74C3C, #922B21)',
    hp: 130,
    weakTo: ['relationship'],
    dailyDrain: 4,
    drainMsg: '🦂 关系刺客挑拨着你与他人的连接 · 元晶 -4',
    spawnHint: '当你在关系中感到受伤、误解时，关系刺客就会出现。',
    scenarios: [
      '跟家人吵架了，心里堵得慌',
      '发现被朋友误解，解释不清',
      '被领导批评，委屈但不敢说',
      '看到伴侣的消息不想回',
      '翻旧账，越想越气'
    ],
    difficulty: '⭐⭐⭐',
    advice: '真诚的连接是最好的解药。先开口的人不是输了，是更勇敢。',
    sideQuest: {
      title: '关系刺客 · 连接支线',
      intro: '你感觉到一道寒意。你和某个人之间，好像隔了一堵透明的墙。',
      outro: '🌸 关系刺客化作一缕青烟。你主动迈出的一步，照亮了彼此。',
      phases: [
        { name: '察觉', story: '你意识到这堵墙的存在。它不是一天建成的。', bossTalk: '"他/她根本不理解你……别自讨没趣了……"', reward: 8 },
        { name: '伸手', story: '你编辑了一条消息，又删掉，又重新写。最后按下了发送。', bossTalk: '"你……你真的要联系他/她？"', reward: 12 },
        { name: '连接', story: '对方回复了。原来那堵墙，只是彼此都不敢先开口。', bossTalk: '"不可能……怎么会这样……"', reward: 15 }
      ]
    },
    questChain: [
      { taskId: 't01', text: '给亲人打电话 3 分钟', bonusDmg: 35, phaseIndex: 0 },
      { taskId: 't04', text: '给朋友发一条真诚祝福', bonusDmg: 25, phaseIndex: 1 },
      { taskId: 't08', text: '主动跟很久没联系的朋友问好', bonusDmg: 25, phaseIndex: 2 }
    ],
    quotes: {
      spawn: '🦂 关系刺客在你和重要的人之间投下阴影……',
      attack: '🦂 关系刺客低语："他/她根本不理解你。"',
      damage: '你主动发了一条消息。阴影淡了一些。',
      hit: d => `💥 关系之力击穿隔阂！ -${d} HP`,
      weak: d => `💫 隔阂还在…… -${d} HP`,
      defeat: '🌸 关系刺客化作一缕青烟。你主动迈出的一步，照亮了彼此。',
      enrage: '🦂 关系刺客竖起毒尾，释放出更多的误解……',
      halfHp: '🦂 它的动作变慢了。',
      lowHp: '💪 再连接一次，它就消失了！',
      day2: '🦂 关系需要时间修复，但你已经在路上了。',
      day3: '⚡ 每一次主动连接都是一次暴击。'
    },
    defeatTitle: '关系修复师',
    defeatBuff: '关系护盾 · 负面事件中关系相关惩罚减半',
    defeatBonus: 30,
    missions: [
      { text: '✍️ 写下那堵墙是怎么建起来的（客观描述）', damage: 20, phaseIndex: 0, reward: 5 },
      { text: '💭 问自己：我真正想要的是什么（被理解/被尊重）', damage: 25, phaseIndex: 0, reward: 5 },
      { text: '💬 编辑一条表达感受不带指责的消息', damage: 35, phaseIndex: 1, reward: 8 },
      { text: '🫂 给自己一个拥抱：不管结果如何你都没做错', damage: 20, phaseIndex: 1, reward: 8 },
      { text: '📞 主动打一个电话或用语音消息', damage: 35, phaseIndex: 2, reward: 10 },
      { text: '🌟 写下：今天我比昨天更勇敢', damage: 25, phaseIndex: 2, reward: 10 }
    ],
    freeAttacks: [
      { text: '💬 写一句「我感到____，因为我需要____」句式', damage: 18, source: 'Marshall Rosenberg · 非暴力沟通 NVC' },
      { text: '✍️ 客观写下事实（不带评价）和我的感受（分开写）', damage: 14, source: '认知行为疗法 CBT · 情绪区分技术' },
      { text: '🫂 给自己一个拥抱：不管结果如何，我已足够勇敢', damage: 12, source: '自我慈悲 · 情绪安全感建立' },
      { text: '🌊 深呼吸 3 次，把想说的和会伤人的话分开', damage: 12, source: '情绪调节 · 前额叶激活呼吸法' },
      { text: '📝 写下这段关系对我来说最重要的 3 件事', damage: 16, source: '关系心理学 · 核心价值澄清' },
      { text: '🧘 试着从对方的角度看这件事，TA 的感受会是什么', damage: 14, source: '心智化理论 · 心理视角转换' }
    ]
  },
  depression: {
    id: 'depression', name: '抑郁熊', emoji: '🐻',
    title: '躲进洞里不想动，对什么都没兴趣',
    color: '#5D6D7E', bgGrad: 'linear-gradient(135deg, #5D6D7E, #2C3E50)',
    hp: 160,
    weakTo: ['body', 'experience'],
    dailyDrain: 4,
    drainMsg: '🐻 抑郁熊压在你身上 · 元晶 -4',
    spawnHint: '当你长期低能量、缺乏动力时，抑郁熊就会悄悄靠近。',
    scenarios: [
      '醒来就觉得很累，什么都不想做',
      '对以前喜欢的事也没兴趣了',
      '不想见人，不想说话',
      '觉得什么都没意义',
      '躺着刷了一天手机，更空虚了'
    ],
    difficulty: '⭐⭐⭐⭐',
    advice: '动一小步就好。太阳、走路、做一件小事——气会慢慢回来。',
    sideQuest: {
      title: '抑郁熊 · 破晓支线',
      intro: '一只巨大的熊蜷缩在你胸口，重重的，让你喘不过气。天是灰的。',
      outro: '🌻 抑郁熊站起来，慢慢走开了。阳光重新照在你脸上。',
      phases: [
        { name: '微光', story: '你拉开窗帘，让阳光照进来。熊眯了眯眼。', bossTalk: '"……有什么用呢……反正都一样……"', reward: 8 },
        { name: '挪动', story: '你站起来，走了几步。胸口好像轻了一点。', bossTalk: '"你……你要去哪里……"', reward: 12 },
        { name: '破晓', story: '你做了今天的第一件小事。洞口有光了。', bossTalk: '"我……我该走了……"', reward: 15 }
      ]
    },
    questChain: [
      { taskId: 't17', text: '晒 5 分钟太阳', bonusDmg: 30, phaseIndex: 0 },
      { taskId: 't13', text: '走路 6 分钟', bonusDmg: 35, phaseIndex: 1 },
      { taskId: 't25', text: '写下 3 件今天顺利的事', bonusDmg: 25, phaseIndex: 2 }
    ],
    quotes: {
      spawn: '🐻 抑郁熊蜷缩在你胸口，重重的，不想动……',
      attack: '🐻 抑郁熊闷声道："有什么用呢……反正都一样。"',
      damage: '你拉开窗帘，让阳光照进来。熊眯了眯眼。',
      hit: d => `💥 身体之力激活！ -${d} HP`,
      weak: d => `💫 步子虽小，气在回来…… -${d} HP`,
      defeat: '🌻 抑郁熊站起来，慢慢走开了。阳光重新照在你脸上。',
      enrage: '🐻 抑郁熊咆哮着，把洞口封得更死了……',
      halfHp: '🐻 熊动了一下，你的努力在累积。',
      lowHp: '☀️ 洞口有光了！再走一步！',
      day2: '🐻 今天比昨天多动了5分钟，这就是胜利。',
      day3: '🔥 你在一点点拿回自己的能量。'
    },
    defeatTitle: '破晓者',
    defeatBuff: '黎明祝福 · 每日起床自动获得 +5 元晶',
    defeatBonus: 35,
    missions: [
      { text: '☀️ 拉开窗帘让阳光照进来，坐 2 分钟', damage: 25, phaseIndex: 0, reward: 5 },
      { text: '🚶 站起来走 5 步，再走 5 步', damage: 20, phaseIndex: 0, reward: 5 },
      { text: '🚿 去洗一把脸或用温水泡脚', damage: 30, phaseIndex: 1, reward: 8 },
      { text: '🎵 放一首以前喜欢的歌听 1 分钟', damage: 25, phaseIndex: 1, reward: 8 },
      { text: '✅ 做一件最简单的事（叠被子/倒杯水/扔垃圾）', damage: 35, phaseIndex: 2, reward: 10 },
      { text: '📝 写下刚才那件事："我做到了"', damage: 25, phaseIndex: 2, reward: 10 }
    ],
    freeAttacks: [
      { text: '☀️ 拉开窗帘站在窗边感受自然光 1 分钟', damage: 16, source: '光照疗法 · 昼夜节律调节' },
      { text: '🚶 站起来走 10 步（可以到窗边或门口）', damage: 12, source: '行为激活 · 运动抗抑郁机制' },
      { text: '💧 喝一杯温水，感受温度流过身体的路线', damage: 10, source: '正念禅修 · 深度感官觉知' },
      { text: '🎵 播放一首以前喜欢过的歌，只听前奏 30 秒', damage: 14, source: '音乐疗法 · 自传体记忆唤醒' },
      { text: '🫂 双臂交叉给自己一个用力的拥抱', damage: 12, source: '本体感觉 · 自我安抚技术' },
      { text: '✍️ 写下「我今天做了____，这算数」', damage: 16, source: '行为激活 · 自我效能感重建' }
    ]
  },
  desire: {
    id: 'desire', name: '欲望蛇', emoji: '🐍',
    title: '冲动上头，追短期爽感',
    color: '#F1C40F', bgGrad: 'linear-gradient(135deg, #F1C40F, #B7950B)',
    hp: 110,
    weakTo: ['mindset', 'dream'],
    dailyDrain: 4,
    drainMsg: '🐍 欲望蛇吐着信子诱惑你 · 元晶 -4',
    spawnHint: '当你容易被冲动消费、短期诱惑带走时，欲望蛇就会出现。',
    scenarios: [
      '深夜刷直播，冲动下单了',
      '说好减肥，又点了奶茶',
      '本来要工作，打开了游戏',
      '看到限时折扣就忍不住',
      '明早要早起，还是熬夜追剧了'
    ],
    difficulty: '⭐⭐⭐',
    advice: '停下来问自己：我真正想要的是什么？欲望是信号，不是敌人。',
    sideQuest: {
      title: '欲望蛇 · 清醒支线',
      intro: '一条闪着金色光泽的蛇从角落滑出，它的眼睛里有你想要的任何东西。',
      outro: '🕊️ 欲望蛇化作一颗智慧的石子。你学会了辨别真正的需要。',
      phases: [
        { name: '停', story: '你停下来，看着那条蛇。它很美，但你不需要它。', bossTalk: '"就一次……没关系的……试试看……"', reward: 8 },
        { name: '问', story: '你问自己：我现在真正需要的是什么？蛇的光暗了一些。', bossTalk: '"你不想要吗？真的不想要吗？"', reward: 10 },
        { name: '择', story: '你做了一个不一样的选择。不是因为不能，而是因为不想。', bossTalk: '"你……你变了……"', reward: 12 }
      ]
    },
    questChain: [
      { taskId: 't22', text: '给自己一个小奖励（不伤身）', bonusDmg: 25, phaseIndex: 0 },
      { taskId: 't18', text: '吃水果代替零食一次', bonusDmg: 20, phaseIndex: 1 },
      { taskId: 't27', text: '学习一个感兴趣的新知识', bonusDmg: 30, phaseIndex: 2 }
    ],
    quotes: {
      spawn: '🐍 欲望蛇从角落滑出，闪着诱人的光……',
      attack: '🐍 欲望蛇吐出信子："就一次……没关系的……"',
      damage: '你停下来深呼吸，问自己：我真的需要吗？蛇缩了一下。',
      hit: d => `💥 清醒之力！ -${d} HP`,
      weak: d => `💫 诱惑还在…… -${d} HP`,
      defeat: '🕊️ 欲望蛇化作一颗智慧的石子。你学会了辨别真正的需要。',
      enrage: '🐍 欲望蛇竖起身体，散发出更强烈的诱惑……',
      halfHp: '🐍 它的光芒暗了一些。',
      lowHp: '⚡ 快清醒了！',
      day2: '🐍 你比昨天多抵抗了一次。',
      day3: '🔥 你正在拿回选择权。'
    },
    defeatTitle: '清醒者',
    defeatBuff: '觉察之眼 · 冲动消费类事件惩罚减半',
    defeatBonus: 28,
    missions: [
      { text: '⏸️ 停下来深呼吸3次，问自己：我真的需要吗', damage: 25, phaseIndex: 0, reward: 5 },
      { text: '⏱️ 设 10 分钟冷静期：10 分钟后还想再决定', damage: 20, phaseIndex: 0, reward: 5 },
      { text: '✍️ 写下我真正想要的是什么（不只是表面的）', damage: 30, phaseIndex: 1, reward: 8 },
      { text: '💭 问自己：1 小时后我还会为这个决定高兴吗', damage: 25, phaseIndex: 1, reward: 8 },
      { text: '🔄 做一个不一样的选择（温水代替奶茶/走路代替打车）', damage: 35, phaseIndex: 2, reward: 10 },
      { text: '🌟 写下：今天我选择了对自己更好的那一个', damage: 25, phaseIndex: 2, reward: 10 }
    ],
    freeAttacks: [
      { text: '⏸️ 停下来深呼吸 5 次，不要立刻行动', damage: 16, source: '冲动控制 · STOP 技术' },
      { text: '❓ 问自己：1 小时后我还会为这个决定高兴吗', damage: 18, source: '未来自我连接 · 延迟满足训练' },
      { text: '💰 算一下：这个相当于______小时的劳动', damage: 14, source: '认知重构 · 真实成本计算' },
      { text: '🚶 离开当前环境，走动 2 分钟换个空间', damage: 12, source: '环境设计 · 冲动消退机制' },
      { text: '✍️ 写下我真正想要的是什么（不只是表面欲望）', damage: 14, source: '接纳承诺疗法 ACT · 价值澄清' },
      { text: '🧠 问自己：长期来看哪个选择更靠近我想要的生活', damage: 20, source: '自我决定理论 · 自主调节' }
    ]
  },
  fear: {
    id: 'fear', name: '恐惧狼', emoji: '🐺',
    title: '不敢开始，不敢暴露，不敢面对',
    color: '#AAB7B8', bgGrad: 'linear-gradient(135deg, #AAB7B8, #566573)',
    hp: 170,
    weakTo: ['experience', 'relationship'],
    dailyDrain: 5,
    drainMsg: '🐺 恐惧狼在远处盯着你 · 元晶 -5',
    spawnHint: '当你面临新挑战、需要勇气时，恐惧狼就会出现。',
    scenarios: [
      '有一个想法很久了，不敢开始',
      '害怕在众人面前表达自己',
      '担心被别人评价和拒绝',
      '看到机会不敢抓住',
      '害怕失败，所以选择不开始'
    ],
    difficulty: '⭐⭐⭐⭐',
    advice: '勇气不是不害怕，而是害怕了还敢迈出一步。',
    sideQuest: {
      title: '恐惧狼 · 勇气支线',
      intro: '一双发光的眼睛在暗处注视着你。你感到寒意顺着脊背爬上来。',
      outro: '🌟 恐惧狼化作一件温暖的披风。勇气不是没有恐惧，是带着恐惧往前。',
      phases: [
        { name: '面对', story: '你看着那双眼睛，没有逃。恐惧狼低吼了一声。', bossTalk: '"你不行……会搞砸的……"', reward: 10 },
        { name: '迈步', story: '你深吸一口气，迈出了第一步。狼后退了半步。', bossTalk: '"你……你真的要试？"', reward: 12 },
        { name: '超越', story: '你发现，恐惧的另一边是自由。狼的身影越来越淡。', bossTalk: '"我……我拦不住你了……"', reward: 18 }
      ]
    },
    questChain: [
      { taskId: 't24', text: '今日小目标完成', bonusDmg: 35, phaseIndex: 0 },
      { taskId: 't29', text: '完成一件拖了很久的小事', bonusDmg: 30, phaseIndex: 1 },
      { taskId: 't27', text: '学习一个感兴趣的新知识', bonusDmg: 25, phaseIndex: 2 }
    ],
    quotes: {
      spawn: '🐺 恐惧狼在远处盯着你，你感到一股寒意……',
      attack: '🐺 恐惧狼低吼："你不行……会搞砸的……"',
      damage: '你深吸一口气，迈出了第一步。狼后退了半步。',
      hit: d => `💥 经验之力！你曾经做到过！ -${d} HP`,
      weak: d => `💫 恐惧还在…… -${d} HP`,
      defeat: '🌟 恐惧狼化作一件温暖的披风。勇气不是没有恐惧，是带着恐惧往前。',
      enrage: '🐺 恐惧狼仰天长啸，召唤出你内心最深的恐惧……',
      halfHp: '🐺 它不那么可怕了，你在变强。',
      lowHp: '⚡ 就差一步！',
      day2: '🐺 今天再迈一步。',
      day3: '🔥 你在用行动告诉它：我不怕了。'
    },
    defeatTitle: '勇者',
    defeatBuff: '勇者之心 · 每日首次任务收益翻倍',
    defeatBonus: 38,
    missions: [
      { text: '✍️ 写下那个恐惧：你在害怕什么具体结果', damage: 25, phaseIndex: 0, reward: 5 },
      { text: '📊 评估风险 1-10：实际发生几率有多大', damage: 20, phaseIndex: 0, reward: 5 },
      { text: '👣 做一件很小但一直因为害怕没做的事', damage: 35, phaseIndex: 1, reward: 8 },
      { text: '📝 写下过去你害怕但做到了的事（哪怕一件）', damage: 25, phaseIndex: 1, reward: 8 },
      { text: '💬 对信任的人说出你的恐惧', damage: 35, phaseIndex: 2, reward: 10 },
      { text: '🌟 对自己说："勇气不是不害怕，是害怕了还敢"', damage: 25, phaseIndex: 2, reward: 10 }
    ],
    freeAttacks: [
      { text: '👣 写下最小的第一步是什么（再小都可以）', damage: 20, source: '行为激活 · 渐进暴露疗法' },
      { text: '✍️ 最坏结果______，实际发生概率______%', damage: 16, source: '认知行为疗法 CBT · 概率估计' },
      { text: '💭 问自己：1 年后回头看，后悔做还是后悔没做', damage: 18, source: '时间透视 · 后悔预防策略' },
      { text: '🫂 对自己说：带着害怕，也可以往前走一步', damage: 12, source: '接纳承诺疗法 ACT · 扩展觉察' },
      { text: '🎭 想象已经有勇气的人会怎么做，然后模仿那个动作', damage: 14, source: '社会学习理论 · 榜样模仿' },
      { text: '🌟 写下过去一次克服恐惧的经历，提醒自己：我可以', damage: 18, source: '自我效能感 · 成功经验提取' }
    ]
  }
};

// ---------- 默认状态 ----------
function defaultBossState() {
  const bs = {};
  Object.keys(BOSS_DEFS).forEach(key => {
    bs[key] = {
      active: false,
      hp: 0,
      maxHp: BOSS_DEFS[key].hp,
      daysActive: 0,
      defeatedCount: 0,
      lastDefeated: null,
      enraged: false,
      completedPhases: [],
      phaseRewardsGiven: [],
      completedMissions: []
    };
  });
  return bs;
}

// ---------- 推荐引擎 ----------
function checkBossSpawn(state) {
  if (!state.bossRecommendations) state.bossRecommendations = {};
  let recommended = null;
  Object.keys(BOSS_DEFS).forEach(key => {
    if (state.bossRecommendations[key]) return;
    const def = BOSS_DEFS[key];
    let shouldRecommend = false;
    switch (key) {
      case 'anxiety':
        shouldRecommend = (state.todayEvents || []).length >= 2 || (state.streak === 0 && state.totalDaysActive > 2);
        break;
      case 'insomnia':
        shouldRecommend = (state.todayEvents || []).some(eId => {
          const evt = EVENTS.find(e => e.id === eId);
          return evt && evt.text === '熬夜了';
        }) || (state.streak === 0 && state.totalDaysActive > 3);
        break;
      case 'innerDrain':
        shouldRecommend = (state.todayEvents || []).some(eId => {
          const evt = EVENTS.find(e => e.id === eId);
          return evt && (evt.text === '自己骂自己了' || evt.text === '过度自我批评');
        });
        break;
      case 'procrastination':
        shouldRecommend = (state.todayTasksDone || []).length === 0 && state.totalDaysActive > 2;
        break;
      case 'relationship':
        shouldRecommend = (state.todayEvents || []).some(eId => {
          const evt = EVENTS.find(e => e.id === eId);
          return evt && (evt.text === '说过头话伤人了' || evt.text === '发脾气了');
        });
        break;
      case 'depression':
        shouldRecommend = state.streak <= 1 && state.totalDaysActive >= 3;
        break;
      case 'desire':
        shouldRecommend = (state.todayEvents || []).some(eId => {
          const evt = EVENTS.find(e => e.id === eId);
          return evt && evt.text === '冲动消费了';
        });
        break;
      case 'fear':
        shouldRecommend = state.totalDaysActive >= 5 && (state.todayTasksDone || []).length === 0;
        break;
    }
    if (shouldRecommend && state.totalDaysActive >= 2) {
      state.bossRecommendations[key] = true;
      if (!recommended) recommended = key;
    }
  });
  if (recommended) saveState();
  return recommended;
}

// ---------- 每日成长 & 消耗 ----------
function processBossDaily(state) {
  const bosses = state.bosses || defaultBossState();
  let bossDrain = 0;
  let drainMsg = '';
  Object.keys(BOSS_DEFS).forEach(key => {
    const b = bosses[key];
    if (!b || !b.active) return;
    const def = BOSS_DEFS[key];
    b.daysActive = (b.daysActive || 0) + 1;
    if ((state.todayTasksDone || []).length === 0) {
      b.hp = Math.min(b.hp + 8, b.maxHp);
    }
    if (b.daysActive >= 3 && !b.enraged) {
      b.enraged = true;
      b.maxHp = Math.floor(def.hp * 1.3);
      b.hp = Math.min(b.hp + Math.floor(def.hp * 0.2), b.maxHp);
    }
    const drain = b.enraged ? def.dailyDrain * 2 : def.dailyDrain;
    state.heartCoinTotal -= drain;
    state.todayCoinDelta -= drain;
    bossDrain += drain;
    drainMsg = def.drainMsg + (b.enraged ? ' 🔥暴怒加倍！' : '');
  });
  state.bosses = bosses;
  saveState();
  return { drain: bossDrain > 0 ? bossDrain : 0, msg: drainMsg };
}

// ---------- 伤害计算 ----------
function calcTaskDamage(task, bossId) {
  const boss = BOSS_DEFS[bossId];
  if (!boss) return 0;
  let dmg = 0;
  Object.entries(task.mines || {}).forEach(([mine, val]) => {
    if (boss.weakTo.includes(mine)) dmg += val * 2.5;
    else dmg += val * 0.4;
  });
  const quest = boss.questChain.find(q => q.taskId === task.id);
  if (quest) dmg += quest.bonusDmg;
  return Math.max(2, Math.round(dmg));
}

function calcReboundDamage(eventText, bossId) {
  const boss = BOSS_DEFS[bossId];
  if (!boss) return 0;
  const rebound = REBOUND[eventText];
  if (!rebound) return 0;
  let dmg = 0;
  Object.entries(rebound.mines || {}).forEach(([mine, val]) => {
    if (boss.weakTo.includes(mine)) dmg += val * 2.5;
    else dmg += val * 0.5;
  });
  return Math.max(3, Math.round(dmg));
}

// ---------- 执行攻击（含暴击） ----------
function applyBossDamage(damage, bossId) {
  const bosses = state.bosses || defaultBossState();
  const b = bosses[bossId];
  if (!b || !b.active) return null;
  const streakMult = state.streak >= 7 ? 1.5 : state.streak >= 3 ? 1.2 : 1.0;
  const isCrit = Math.random() < 0.2;
  const critMult = isCrit ? 1.8 : 1.0;
  const finalDmg = Math.round(damage * streakMult * critMult);
  b.hp = Math.max(0, b.hp - finalDmg);
  state.bosses = bosses;
  saveState();
  return { dmg: finalDmg, remaining: b.hp, maxHp: b.maxHp, defeated: b.hp <= 0, isCrit, streakMult };
}

// ---------- 阶段完成检测 ----------
function checkPhaseCompletion(bossId) {
  const boss = BOSS_DEFS[bossId];
  const bState = (state.bosses || {})[bossId];
  if (!boss || !bState || !bState.active) return -1;

  const tasksDone = state.todayTasksDone || [];

  for (let pIdx = 0; pIdx < boss.sideQuest.phases.length; pIdx++) {
    const phaseTasks = boss.questChain.filter(q => q.phaseIndex === pIdx);
    const allDone = phaseTasks.length > 0 && phaseTasks.every(q => tasksDone.includes(q.taskId));
    const alreadyGiven = (bState.phaseRewardsGiven || []).includes(pIdx);

    if (allDone && !alreadyGiven) {
      // Give reward
      const reward = boss.sideQuest.phases[pIdx].reward;
      state.heartCoinTotal += reward;
      state.todayCoinDelta += reward;
      state.totalCoinsEarned += reward;
      if (!bState.phaseRewardsGiven) bState.phaseRewardsGiven = [];
      bState.phaseRewardsGiven.push(pIdx);
      if (!bState.completedPhases) bState.completedPhases = [];
      if (!bState.completedPhases.includes(pIdx)) bState.completedPhases.push(pIdx);
      state.bosses[bossId] = bState;
      saveState();
      return pIdx; // Return which phase was just completed
    }
  }
  return -1;
}

// ---------- 击败奖励 ----------
function defeatBoss(bossId) {
  const boss = BOSS_DEFS[bossId];
  const bosses = state.bosses;
  const b = bosses[bossId];
  state.heartCoinTotal += boss.defeatBonus;
  state.todayCoinDelta += boss.defeatBonus;
  state.totalCoinsEarned += boss.defeatBonus;
  if (!state.earnedTitles) state.earnedTitles = [];
  if (!state.earnedTitles.includes(boss.defeatTitle)) {
    state.earnedTitles.push(boss.defeatTitle);
  }
  b.active = false;
  b.hp = 0;
  b.daysActive = 0;
  b.defeatedCount = (b.defeatedCount || 0) + 1;
  b.lastDefeated = dateKey();
  b.enraged = false;
  b.maxHp = Math.floor(BOSS_DEFS[bossId].hp * (1 + (b.defeatedCount || 0) * 0.25));
  b.completedPhases = [];
  b.phaseRewardsGiven = [];
  b.completedMissions = [];
  state.bosses = bosses;
  saveState();
  return { title: boss.defeatTitle, buff: boss.defeatBuff, bonus: boss.defeatBonus, totalDefeats: b.defeatedCount };
}

// ---------- 查询 ----------
function getRecommendedBoss(state) {
  if (!state.bossRecommendations) return null;
  for (const key of Object.keys(state.bossRecommendations)) {
    if (state.bossRecommendations[key] && BOSS_DEFS[key]) return { id: key, def: BOSS_DEFS[key] };
  }
  return null;
}

function getActiveBoss(state) {
  const bosses = state.bosses || defaultBossState();
  for (const key of Object.keys(BOSS_DEFS)) {
    if (bosses[key] && bosses[key].active) return { id: key, def: BOSS_DEFS[key], state: bosses[key] };
  }
  return null;
}

function getActiveBossCount(state) {
  const bosses = state.bosses || defaultBossState();
  return Object.values(bosses).filter(b => b.active).length;
}

// ---------- 渲染入口 ----------
function renderBossPage() {
  const active = getActiveBoss(state);
  const container = document.getElementById('boss-main');
  if (active) renderBossBattle(active, container);
  else renderBossSelection(container);
}

// ---------- Boss 选择 ----------
function renderBossSelection(container) {
  var titles = state.earnedTitles || [];
  var html = `
    <div class="boss-select-intro">
      <p style="font-size:14px;color:var(--text-dim);margin-bottom:12px">
        每一个心魔，都是一个化了妆的成长机会。点击快速进入战场 ⚔️
      </p>
    </div>
    <div class="boss-grid">
  `;
  Object.keys(BOSS_DEFS).forEach(function(key) {
    var def = BOSS_DEFS[key];
    var bState = (state.bosses || {})[key] || {};
    var defeated = bState.defeatedCount || 0;
    var isRec = state.bossRecommendations && state.bossRecommendations[key];
    html += '<div class="boss-grid-card" onclick="challengeBoss(\'' + key + '\')">';
    html += '  <div class="boss-grid-emoji">' + def.emoji + '</div>';
    html += '  <div class="boss-grid-name">' + def.name + '</div>';
    html += '  <div class="boss-grid-diff">' + def.difficulty + '</div>';
    if (isRec) html += '  <div class="boss-grid-badge">🔥</div>';
    if (defeated > 0) html += '  <div class="boss-grid-defeated">✓' + defeated + '</div>';
    html += '</div>';
  });
  html += '</div>';

  // Defeated records
  html += '<div class="boss-defeated-list" style="margin-top:12px"><h4 style="margin-bottom:10px;font-size:14px">🏆 讨伐记录</h4>';
  var hasDefeated = false;
  Object.keys(BOSS_DEFS).forEach(function(key) {
    var b = (state.bosses || {})[key];
    var def = BOSS_DEFS[key];
    if (b && b.defeatedCount > 0) {
      hasDefeated = true;
      html += '<div class="boss-defeated-item"><span>' + def.emoji + ' ' + def.name + '</span><span>击败 ' + b.defeatedCount + ' 次' + ((titles||[]).includes(def.defeatTitle) ? ' · 👑' + def.defeatTitle : '') + '</span></div>';
    }
  });
  if (!hasDefeated) {
    html += '<p style="font-size:14px;color:var(--text-dim)">尚未击败任何心魔。心魔不是敌人，它们是化了妆的成长机会。</p>';
  }
  html += '</div>';

  // Update header with name display
  var header = container.parentElement ? container.parentElement.querySelector('.page-header') : null;
  if (header) {
    var nameSpan = header.querySelector('.page-user-name');
    var nameHtml = '';
    if (state.playerName) {
      nameHtml = (state.playerAvatar || '💎') + ' ' + state.playerName;
    }
    header.innerHTML = '<button class="btn btn-ghost btn-sm" onclick="goTo(\'page-dashboard\')">← 返回</button>'
      + '<span class="page-user-name" style="font-size:12px;color:var(--text-dim)">' + nameHtml + '</span>'
      + '<span style="font-size:13px;color:var(--text-dim)">⚔️ 挑战心魔</span>';
  }
  container.innerHTML = html;
}

// ---------- 挑战 ----------
function challengeBoss(bossId) {
  const def = BOSS_DEFS[bossId];
  if (!def) return;
  const active = getActiveBoss(state);
  if (active && active.id === bossId) { showToast(`已经在挑战 ${def.emoji} ${def.name} 了！`); renderBossPage(); return; }
  if (active) {
    if (!confirm(`当前正在挑战 ${active.def.emoji} ${active.def.name}，确定换成 ${def.emoji} ${def.name} 吗？`)) return;
    const bosses = state.bosses || {};
    if (bosses[active.id]) bosses[active.id].active = false;
  }
  const bosses = state.bosses || defaultBossState();
  const b = bosses[bossId];
  const newHp = b && b.defeatedCount > 0 ? Math.floor(def.hp * (1 + b.defeatedCount * 0.25)) : def.hp;
  // Preserve existing progress if re-entering
  bosses[bossId] = {
    active: true,
    hp: (b && b.hp > 0) ? b.hp : newHp,
    maxHp: b?.maxHp || newHp,
    daysActive: b?.daysActive || 1,
    defeatedCount: b?.defeatedCount || 0,
    lastDefeated: b?.lastDefeated || null,
    enraged: b?.enraged || false,
    completedPhases: b?.completedPhases || [],
    phaseRewardsGiven: b?.phaseRewardsGiven || [],
    completedMissions: b?.completedMissions || []
  };
  state.bosses = bosses;
  saveState();
  SFX.click();
  showToast(`⚔️ 开始 ${def.emoji} ${def.name} 支线！`);
  renderBossPage();
}

// ---------- 战斗界面（支线任务模式） ----------
function renderBossBattle(active, container) {
  const bossId = active.id, boss = active.def, bState = active.state;
  const hpPct = Math.max(0, Math.min(100, (bState.hp / bState.maxHp) * 100));
  const sq = boss.sideQuest;

  // Determine current phase
  const completedPhases = bState.completedPhases || [];
  const currentPhaseIdx = completedPhases.length;
  const allPhasesComplete = currentPhaseIdx >= sq.phases.length;

  // Build phase progress visuals
  let phaseHTML = '';
  sq.phases.forEach((p, idx) => {
    const isDone = completedPhases.includes(idx);
    const isCurrent = idx === currentPhaseIdx;
    const cls = isDone ? 'done' : isCurrent ? 'current' : 'locked';
    phaseHTML += `
      <div class="boss-phase-item ${cls}">
        <div class="boss-phase-dot ${cls}">${isDone ? '✓' : isCurrent ? '◉' : '○'}</div>
        <div class="boss-phase-name">${p.name}</div>
        ${isDone ? '<span class="boss-phase-check">✨</span>' : isCurrent ? `<span class="boss-phase-reward">💎+${p.reward}</span>` : ''}
      </div>
    `;
  });

  // Phase connector
  const connectorHTML = `<div class="boss-phase-connector"></div>`;

  // Current narrative
  let narrativeHTML = '';
  if (allPhasesComplete) {
    narrativeHTML = `
      <div class="boss-narrative">
        <div class="boss-narrative-text">${sq.outro}</div>
      </div>`;
  } else {
    const p = sq.phases[currentPhaseIdx];
    narrativeHTML = `
      <div class="boss-narrative">
        <div class="boss-narrative-label">📖 第 ${currentPhaseIdx + 1} 阶段 · ${p.name}</div>
        <div class="boss-narrative-text">${p.story}</div>
        <div class="boss-narrative-boss">💬 ${p.bossTalk}</div>
      </div>`;
  }

    // Phase missions (effective, targeted actions for bosses)
  const completedMissions = bState.completedMissions || [];
  const missions = boss.missions || [];
  let phaseMissionsHTML = '';
  if (!allPhasesComplete) {
    const phaseMissions = missions.filter(m => m.phaseIndex === currentPhaseIdx);
    const phaseAllDone = phaseMissions.length > 0 && phaseMissions.every(m => completedMissions.includes(m.text));
    const phaseReward = sq.phases[currentPhaseIdx].reward;
    if (phaseMissions.length > 0) {
      phaseMissionsHTML = '<div class="boss-phase-tasks"><div class="boss-phase-tasks-title">🎯 ' + sq.phases[currentPhaseIdx].name + '阶段 · 这样做</div>';
      if (!phaseAllDone) {
        phaseMissionsHTML += '<div class="boss-phase-reward-hint" style="font-size:12px;color:var(--gold);margin-bottom:8px">✨ 全部完成奖励 💎+' + phaseReward + '</div>';
      }
      phaseMissions.forEach((m, mi) => {
        const isDone = completedMissions.includes(m.text);
        phaseMissionsHTML += '<div class="boss-mission-item ' + (isDone ? 'done' : '') + '"';
        if (!isDone) phaseMissionsHTML += ' onclick="useBossMission(' + mi + ',\'' + bossId + '\')"';
        phaseMissionsHTML += '>';
        phaseMissionsHTML += '<span class="boss-mission-icon">' + (isDone ? '✅' : '🎯') + '</span>';
        phaseMissionsHTML += '<span class="boss-mission-text">' + m.text + '</span>';
        phaseMissionsHTML += '<span class="boss-mission-dmg">💥 ' + m.damage + '</span>';
        phaseMissionsHTML += '</div>';
      });
      if (phaseAllDone) {
        phaseMissionsHTML += '<div style="text-align:center;padding:8px;color:var(--gold);font-size:14px">🎉 阶段完成！进入下一阶段</div>';
      }
      phaseMissionsHTML += '</div>';
    }
  }

  // Free attacks (boss-specific professional techniques)
  const freeAttacks = boss.freeAttacks || [];
  const freeKey = dateKey() + '_fa_' + bossId;
  if (!state.bossFreeAttacks) state.bossFreeAttacks = {};
  const freeUsed = state.bossFreeAttacks[freeKey] || [];
  let attacksHTML = '';

  // Boss-specific free techniques — professional, actionable, click to confirm
  freeAttacks.forEach(function(attack, idx) {
    const isUsed = freeUsed.includes(idx);
    attacksHTML += '<div class="boss-attack-item ' + (isUsed ? 'used' : 'available') + '"';
    if (!isUsed) attacksHTML += ' onclick="useFreeAttack(' + idx + ',\'' + bossId + '\')"';
    attacksHTML += '>';
    attacksHTML += '<span class="boss-attack-name">' + attack.text + '</span>';
    attacksHTML += '<span class="boss-attack-dmg" style="color:var(--cyan)">💥 ' + attack.damage + '</span>';
    attacksHTML += '</div>';
  });

  // Rebounds
  (state.todayRebounds || []).forEach(function (eId) {
    const evt = EVENTS.find(function (e) { return e.id === eId; });
    if (!evt) return;
    const dmg = calcReboundDamage(evt.text, bossId);
    attacksHTML += '<div class="boss-attack-item used"><span class="boss-attack-name">🔄 觉察回气：' + evt.text + '</span><span class="boss-attack-dmg" style="color:var(--cyan)">💥 ' + dmg + '</span></div>';
  });

  // Basic attack
  const basicsKey = dateKey() + '_' + bossId;
  const basicsUsed = (state.bossBasics || {})[basicsKey] || 0;
  const basicsLeft = Math.max(0, 5 - basicsUsed);
  if (basicsLeft > 0) {
    attacksHTML += '<div class="boss-attack-item available" onclick="basicAttack(\'' + bossId + '\')" style="border-color:rgba(0,229,255,0.25);background:rgba(0,229,255,0.06)"><span class="boss-attack-name">🧘 静心一击</span><span class="boss-attack-dmg" style="color:var(--cyan)">💥 5-8 · 剩余 ' + basicsLeft + ' 次</span></div>';
  }

  if (attacksHTML === '') {
    attacksHTML = '<div class="boss-no-attacks"><p>今日自由技用完了，试试其他方式 😊</p></div>';
  }

  const hpDisplay = Math.max(0, Math.round(bState.hp));
  const barColor = hpPct > 50 ? boss.color : hpPct > 25 ? '#F39C12' : '#E74C3C';

  // Update header: change back button to go to selection
  var header = container.parentElement ? container.parentElement.querySelector('.page-header') : null;
  if (header) {
    var nameHtml2 = state.playerName ? (state.playerAvatar || '💎') + ' ' + state.playerName : '';
    header.innerHTML = '<button class="btn btn-ghost btn-sm" onclick="exitBossBattle()">← 返回选择</button>'
      + '<span class="page-user-name" style="font-size:12px;color:var(--text-dim)">' + nameHtml2 + '</span>'
      + '<span style="font-size:13px;color:var(--text-dim)">⚔️ ' + boss.emoji + ' ' + boss.name + '</span>';
  }

  container.innerHTML = '<div class="boss-battle">' +
    '<div class="boss-sidequest-header"><span class="boss-sidequest-icon">⚔️</span><span class="boss-sidequest-title">' + sq.title + '</span>' + (bState.enraged ? '<span class="boss-enraged" style="margin-left:auto">🔥 暴怒</span>' : '') + '</div>' +
    '<div class="boss-phase-progress">' + phaseHTML + '</div>' +
    narrativeHTML +
    '<div class="boss-hp-section"><div class="boss-hp-header"><span>' + boss.emoji + ' <span class="boss-name-inline">' + boss.name + '</span></span><span>' + hpDisplay + ' / ' + bState.maxHp + '</span></div>' +
    '<div class="boss-hp-track"><div class="boss-hp-fill" style="width:' + hpPct + '%;background:' + barColor + '"></div></div>' +
    '<div class="boss-drain-info">📅 第 ' + bState.daysActive + ' 天 · 每日消耗 -' + (bState.enraged ? boss.dailyDrain * 2 : boss.dailyDrain) + ' 元晶</div></div>' +
    phaseMissionsHTML +
    ((freeAttacks.length > 0 || attacksHTML.length > 40) ? '<div class="boss-attacks-section"><div class="boss-attacks-title">🎯 自由技 · 即刻有效</div><div class="boss-attacks-hint">点击你刚才做到的动作，每个每天可用一次</div>' + attacksHTML + '</div>' : '') +
    (!allPhasesComplete && bState.daysActive >= 2 ? '<div class="boss-days-notice">⚡ 第 ' + bState.daysActive + ' 天了，尽快完成 3 阶段！</div>' : '') +
    '</div>';

  // Victory safety: show claim button if HP <= 0
  if (bState.hp <= 0) {
    container.innerHTML += '<button class="btn btn-gold btn-block" onclick="showBossVictory(\'' + bossId + '\')">🏆 领取胜利奖励</button>';
  }
}

// ---------- 退出战斗（保留进度，回到选择页） ----------
function exitBossBattle() {
  const active = getActiveBoss(state);
  if (active && state.bosses && state.bosses[active.id]) {
    state.bosses[active.id].active = false;
    saveState();
  }
  renderBossPage();
}

// ---------- 使用支线任务攻击 ----------
function useBossMission(missionIdx, bossId) {
  const boss = BOSS_DEFS[bossId];
  if (!boss || !boss.missions) return;
  const mission = boss.missions[missionIdx];
  if (!mission) return;
  const bState = (state.bosses || {})[bossId];
  if (!bState || !bState.active) return;

  const completedMissions = bState.completedMissions || [];
  if (completedMissions.includes(mission.text)) {
    showMiniToast('⛔ 这个任务已经完成过了');
    return;
  }

  // Mark mission as done
  if (!bState.completedMissions) bState.completedMissions = [];
  bState.completedMissions.push(mission.text);
  state.bosses[bossId] = bState;
  saveState();

  // Apply boss damage
  const result = applyBossDamage(mission.damage, bossId);
  if (!result) return;

  // Show feedback
  showMiniToast('🎯 ' + mission.text + ' · 💥 -' + result.dmg);
  showDamageNumber(result.dmg, true, result.isCrit);
  showHitFeedback(result, bossId, true);

  // Check phase completion (missions-based)
  const phases = boss.sideQuest.phases;
  const allMissions = boss.missions || [];
  for (var pIdx = 0; pIdx < phases.length; pIdx++) {
    var pMissions = allMissions.filter(function (m) { return m.phaseIndex === pIdx; });
    var pAllDone = pMissions.length > 0 && pMissions.every(function (m) { return completedMissions.includes(m.text); });
    var alreadyGiven = (bState.phaseRewardsGiven || []).includes(pIdx);
    if (pAllDone && !alreadyGiven) {
      var reward = phases[pIdx].reward;
      state.heartCoinTotal += reward;
      state.todayCoinDelta += reward;
      state.totalCoinsEarned += reward;
      if (!bState.phaseRewardsGiven) bState.phaseRewardsGiven = [];
      bState.phaseRewardsGiven.push(pIdx);
      if (!bState.completedPhases) bState.completedPhases = [];
      if (!bState.completedPhases.includes(pIdx)) bState.completedPhases.push(pIdx);
      state.bosses[bossId] = bState;
      saveState();
      showMiniToast('🎉 「' + phases[pIdx].name + '」阶段完成！💎+' + reward);
      SFX.success();
    }
  }

  // Check victory
  if (result.defeated) {
    setTimeout(function () { showBossVictory(bossId); }, 1000);
    renderBossPage();
    return;
  }
  renderBossPage();
}

// ---------- 已击败列表 ----------
function renderDefeatedBosses() {
  const bosses = state.bosses || defaultBossState();
  const titles = state.earnedTitles || [];
  let html = '';
  Object.keys(BOSS_DEFS).forEach(key => {
    const b = bosses[key];
    const def = BOSS_DEFS[key];
    if (b && b.defeatedCount > 0) {
      html += `<div class="boss-defeated-item"><span>${def.emoji} ${def.name}</span><span>击败 ${b.defeatedCount} 次 · ${titles.includes(def.defeatTitle) ? '👑'+def.defeatTitle : ''}</span></div>`;
    }
  });
  if (!html) html = '<p style="font-size:14px;color:var(--text-dim)">尚未击败任何心魔</p>';
  return html;
}

// ---------- 任务攻击（支持直接从 Boss 页面执行任务） ----------
function useTaskAsBossAttack(taskId, bossId) {
  const task = state.todayTasks.find(t => t.id === taskId);
  if (!task) return;
  const boss = BOSS_DEFS[bossId];
  if (!boss) return;

  const alreadyDone = state.todayTasksDone.includes(taskId);
  if (alreadyDone) {
    showMiniToast('⛔ 这个招式已经用过了，选其他的吧');
    return;
  }

  // Auto-complete the task (single-click attack!)
  state.todayTasksDone.push(taskId);
  state.heartCoinTotal += task.reward;
  state.todayCoinDelta += task.reward;
  state.totalCoinsEarned += task.reward;
  Object.entries(task.mines || {}).forEach(([k, v]) => {
    if (state.mines[k] !== undefined) state.mines[k] += v / 10;
  });
  saveState();
  showMiniToast(`✅ ${task.text} · 💎+${task.reward}`);
  SFX.coin();

  // Apply boss damage
  const dmg = calcTaskDamage(task, bossId);
  const result = applyBossDamage(dmg, bossId);
  if (!result) return;

  const isQuest = boss.questChain.some(q => q.taskId === taskId);

  // Check phase completion
  const completedPhase = checkPhaseCompletion(bossId);
  if (completedPhase >= 0) {
    const reward = boss.sideQuest.phases[completedPhase].reward;
    showMiniToast(`🎉 「${boss.sideQuest.phases[completedPhase].name}」阶段完成！💎+${reward}`);
    SFX.success();
  }

  // Floating damage
  showDamageNumber(result.dmg, isQuest, result.isCrit);

  // Hit feedback
  showHitFeedback(result, bossId, isQuest);

  // Check victory (HP <= 0 is enough!)
  if (result.defeated) {
    setTimeout(() => showBossVictory(bossId), 1000);
    renderBossPage();
    return;
  }

  renderBossPage();
}

// ---------- 基础攻击（无任务也能打） ----------
function basicAttack(bossId) {
  const boss = BOSS_DEFS[bossId];
  if (!boss) return;
  const bState = (state.bosses || {})[bossId];
  if (!bState || !bState.active) return;

  // Check daily usage limit
  if (!state.bossBasics) state.bossBasics = {};
  const key = dateKey() + '_' + bossId;
  const used = state.bossBasics[key] || 0;
  if (used >= 5) {
    showMiniToast('⛔ 今日静心已达上限（5次），明天再来');
    return;
  }

  state.bossBasics[key] = used + 1;
  const dmg = 5 + Math.floor(Math.random() * 4); // 5-8 damage
  const result = applyBossDamage(dmg, bossId);
  if (!result) return;

  showMiniToast(`🧘 静心一击 · 💥 -${result.dmg}`);
  showDamageNumber(result.dmg, false, result.isCrit);
  showHitFeedback(result, bossId, false);

  if (result.defeated) {
    setTimeout(() => showBossVictory(bossId), 1000);
  }
  renderBossPage();
}

// ---------- 自由技攻击（Boss 专属 · 专业针对性技巧） ----------
function useFreeAttack(attackIdx, bossId) {
  const boss = BOSS_DEFS[bossId];
  if (!boss || !boss.freeAttacks) return;
  const attack = boss.freeAttacks[attackIdx];
  if (!attack) return;
  const bState = (state.bosses || {})[bossId];
  if (!bState || !bState.active) return;

  // Check daily usage (each free attack usable once per day)
  if (!state.bossFreeAttacks) state.bossFreeAttacks = {};
  const freeKey = dateKey() + '_fa_' + bossId;
  const used = state.bossFreeAttacks[freeKey] || [];
  if (used.includes(attackIdx)) {
    showMiniToast('⛔ 这个技巧今天已经用过了，明天再来');
    return;
  }

  // Show confirmation dialog before applying
  showActionConfirm(attackIdx, bossId);
}

// 确认弹窗 —— 确保玩家是真的做了，而不是随便点
function showActionConfirm(attackIdx, bossId) {
  const boss = BOSS_DEFS[bossId];
  const attack = boss.freeAttacks[attackIdx];
  const overlay = document.createElement('div');
  overlay.className = 'action-confirm-overlay';
  overlay.innerHTML =
    '<div class="action-confirm-modal">' +
    '<div class="action-confirm-icon">🎯</div>' +
    '<h3 class="action-confirm-title">你真的完成了这个动作吗？</h3>' +
    '<div class="action-confirm-text">' + attack.text + '</div>' +
    (attack.source ? '<div class="action-confirm-source">📚 ' + attack.source + '</div>' : '') +
    '<div class="action-confirm-nudge">自欺欺人消耗的是你自己的元气。<br>诚实的行动，才有真实的改变。</div>' +
    '<div class="action-confirm-buttons">' +
    '<button class="btn btn-primary" onclick="executeFreeAttack(' + attackIdx + ',\'' + bossId + '\')">✅ 我真的做了</button>' +
    '<button class="btn btn-ghost" style="margin-top:8px" onclick="this.closest(\'.action-confirm-overlay\').remove()">⏸ 先不做</button>' +
    '</div>' +
    '</div>';
  document.body.appendChild(overlay);
}

// 确认后执行攻击
function executeFreeAttack(attackIdx, bossId) {
  const boss = BOSS_DEFS[bossId];
  const attack = boss.freeAttacks[attackIdx];
  const bState = (state.bosses || {})[bossId];
  if (!boss || !bState || !bState.active || !attack) return;

  // Remove confirmation overlay
  var overlay = document.querySelector('.action-confirm-overlay');
  if (overlay) overlay.remove();

  // Mark as used
  if (!state.bossFreeAttacks) state.bossFreeAttacks = {};
  const freeKey = dateKey() + '_fa_' + bossId;
  const used = state.bossFreeAttacks[freeKey] || [];
  if (used.includes(attackIdx)) {
    showMiniToast('⛔ 已经用过了');
    return;
  }
  used.push(attackIdx);
  state.bossFreeAttacks[freeKey] = used;
  saveState();

  // Apply boss damage + 元晶奖励
  const crystalReward = Math.round(attack.damage * 0.6);
  state.heartCoinTotal += crystalReward;
  state.todayCoinDelta += crystalReward;
  state.totalCoinsEarned += crystalReward;
  saveState();

  const result = applyBossDamage(attack.damage, bossId);
  if (!result) return;

  showMiniToast('🎯 ' + attack.text + ' · 💥 -' + result.dmg + ' · 💎+' + crystalReward);
  showDamageNumber(result.dmg, true, result.isCrit);
  showHitFeedback(result, bossId, true);

  if (result.defeated) {
    setTimeout(function () { showBossVictory(bossId); }, 1000);
  }
  renderBossPage();
}

// ---------- 命中反馈 ----------
function showHitFeedback(result, bossId, isQuest) {
  const hitEl = document.getElementById('boss-hit-feedback');
  if (!hitEl) return;
  const label = result.isCrit ? '💥 暴击！' : isQuest ? '⭐ 克制技！' : '👊 命中！';
  hitEl.innerHTML = `<div class="boss-hit ${result.isCrit || isQuest ? 'super' : ''}">${label} -${result.dmg}</div>`;
  hitEl.style.display = 'block';
  const hpSection = document.querySelector('.boss-hp-section');
  if (hpSection) { hpSection.style.animation = 'none'; void hpSection.offsetHeight; hpSection.style.animation = 'shake 0.3s ease'; }
  setTimeout(() => { hitEl.style.display = 'none'; }, 1500);
  SFX.pop();
  if (result.isCrit || isQuest) SFX.coin();
}

// Mini toast (doesn't block, auto-dismisses fast)
function showMiniToast(msg) {
  const el = document.createElement('div');
  el.style.cssText = 'position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);background:rgba(13,13,36,0.92);backdrop-filter:blur(16px);border:1px solid rgba(0,229,255,0.15);color:#E0E0FF;padding:14px 24px;border-radius:12px;font-size:15px;font-weight:600;z-index:200;animation:fadeIn 0.2s ease;text-align:center;max-width:85%;line-height:1.5;box-shadow:0 8px 30px rgba(0,0,0,0.4);';
  el.textContent = msg;
  document.body.appendChild(el);
  setTimeout(() => { el.style.transition = 'opacity 0.3s'; el.style.opacity = '0'; setTimeout(() => el.remove(), 400); }, 1200);
}

// ---------- 浮动伤害数字 ----------
function showDamageNumber(dmg, isSuper, isCrit) {
  const el = document.createElement('div');
  el.textContent = `-${dmg}`;
  el.style.cssText = `position:fixed;top:40%;left:50%;transform:translateX(-50%);font-size:${isCrit?'56px':'40px'};font-weight:900;color:${isCrit?'#FFD700':isSuper?'#00E5FF':'#FFFFFF'};text-shadow:0 0 20px ${isCrit?'rgba(255,215,0,0.5)':'rgba(0,229,255,0.4)'};pointer-events:none;z-index:100;animation:floatUp 1.2s ease-out forwards;font-family:-apple-system,'PingFang SC',sans-serif;`;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 1300);
}

// ---------- 击败庆祝 ----------
function showBossVictory(bossId) {
  const boss = BOSS_DEFS[bossId];
  const result = defeatBoss(bossId);
  const overlay = document.createElement('div');
  overlay.className = 'boss-victory-overlay';

  let phaseTotal = 0;
  if (boss.sideQuest) {
    boss.sideQuest.phases.forEach(p => { phaseTotal += p.reward; });
  }

  overlay.innerHTML = `
    <div class="boss-victory-modal">
      <div class="boss-victory-emoji">🏆</div>
      <h2 style="margin-bottom:4px;font-size:24px">🎉 ${boss.emoji} ${boss.name} · 讨伐成功！</h2>
      <p style="font-size:14px;color:var(--text-dim);margin-bottom:4px">${boss.sideQuest ? boss.sideQuest.outro : boss.quotes.defeat}</p>
      <p style="font-size:13px;color:var(--text-dim);margin-bottom:16px">第 ${result.totalDefeats} 次讨伐</p>
      <div class="boss-victory-rewards">
        <div class="boss-victory-reward">
          <span style="font-size:32px">💎</span>
          <span style="font-weight:700;color:var(--cyan);font-size:24px">+${result.bonus}</span>
          <span style="font-size:13px;color:var(--text-dim)">击败奖励</span>
        </div>
        <div class="boss-victory-reward">
          <span style="font-size:32px">👑</span>
          <span style="font-weight:700;font-size:14px">${result.title}</span>
          <span style="font-size:13px;color:var(--text-dim)">称号</span>
        </div>
        <div class="boss-victory-reward">
          <span style="font-size:32px">✨</span>
          <span style="font-weight:700;font-size:13px">${result.buff}</span>
          <span style="font-size:13px;color:var(--text-dim)">Buff</span>
        </div>
      </div>
      ${phaseTotal > 0 ? `<p style="font-size:13px;color:var(--text-dim);margin-top:8px">含阶段奖励 💎+${phaseTotal} 元晶</p>` : ''}
      <button class="btn btn-primary btn-block mt-16" onclick="this.closest('.boss-victory-overlay').remove(); goTo('page-dashboard')">
        🏠 带着战利品回去
      </button>
    </div>
  `;
  document.body.appendChild(overlay);
  fireConfetti(80);
  SFX.success();
  setTimeout(() => SFX.lucky(), 300);
  const rewards = overlay.querySelectorAll('.boss-victory-reward');
  rewards.forEach((r, i) => {
    r.style.opacity = '0'; r.style.transform = 'scale(0)';
    setTimeout(() => { r.style.transition = 'all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)'; r.style.opacity = '1'; r.style.transform = 'scale(1)'; }, 400 + i * 250);
  });
}

// ---------- 初始化 ----------
function ensureBossState() {
  // Reset all bosses to inactive so user always sees the selection page first
  const oldIds = Object.keys(state.bosses || {});
  if (!state.bosses) state.bosses = defaultBossState();
  Object.keys(BOSS_DEFS).forEach(key => {
    if (!state.bosses[key]) {
      state.bosses[key] = defaultBossState()[key];
    } else {
      // Reset active state — show selection page, not old battle
      state.bosses[key].active = false;
    }
  });
  // Clean up old boss IDs that no longer exist
  const validIds = Object.keys(BOSS_DEFS);
  Object.keys(state.bosses).forEach(key => {
    if (!validIds.includes(key) && key !== 'bossRecommendations') {
      delete state.bosses[key];
    }
  });
}

// ---------- 暴露 ----------
window.renderBossPage = renderBossPage;
window.useTaskAsBossAttack = useTaskAsBossAttack;
window.basicAttack = basicAttack;
window.useFreeAttack = useFreeAttack;
window.executeFreeAttack = executeFreeAttack;
window.useBossMission = useBossMission;
window.exitBossBattle = exitBossBattle;
window.getActiveBoss = getActiveBoss;
window.checkBossSpawn = checkBossSpawn;
window.processBossDaily = processBossDaily;
window.ensureBossState = ensureBossState;
window.getActiveBossCount = getActiveBossCount;
window.getRecommendedBoss = getRecommendedBoss;
window.challengeBoss = challengeBoss;
window.BOSS_DEFS = BOSS_DEFS;
