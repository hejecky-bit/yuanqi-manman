// ===== 元气满满 · 游戏数据 =====

// 5 座宝藏矿定义
const MINES = {
  body:     { id: 'body',     label: '身体矿', icon: '🫀', color: '#FF6B6B', desc: '健康资产' },
  relationship: { id: 'relationship', label: '关系矿', icon: '🏠', color: '#FFB347', desc: '温暖资产' },
  dream:   { id: 'dream',   label: '梦想矿', icon: '⭐', color: '#FFD700', desc: '愿景资产' },
  mindset: { id: 'mindset', label: '心态矿', icon: '🧠', color: '#9B59B6', desc: '稳定资产' },
  experience: { id: 'experience', label: '经验矿', icon: '🏆', color: '#2ECC71', desc: '经历资产' }
};

// 10 题测评
const QUIZ = [
  {
    id: 1, mine: 'body', question: '此刻的你更接近哪种状态？',
    options: [
      { score: 1,  text: '最近身体不舒服，小病不断' },
      { score: 3,  text: '状态起伏大，需要修复' },
      { score: 5,  text: '身体一般，能扛日常' },
      { score: 7,  text: '身体还不错，能吃能睡' },
      { score: 9,  text: '身体健康，精力稳定' },
      { score: 10, text: '非常健康，活力十足' }
    ]
  },
  {
    id: 2, mine: 'body', question: '过去 7 天，你的「有电程度」更像？',
    options: [
      { score: 1,  text: '大多数时候没电' },
      { score: 3,  text: '偶尔有电但很快耗光' },
      { score: 5,  text: '一半有电一半断电' },
      { score: 7,  text: '多数时候够用' },
      { score: 9,  text: '精力很稳，专注能跟上' },
      { score: 10, text: '醒来就有电，恢复很快' }
    ]
  },
  {
    id: 3, mine: 'relationship', question: '你是否有至少 1 个「低谷时也敢找 TA」的人？',
    options: [
      { score: 1,  text: '几乎没有，我习惯自己扛' },
      { score: 3,  text: '可能有，但我不敢开口' },
      { score: 5,  text: '有一个人，但联系不稳定' },
      { score: 7,  text: '有一个稳定的人，能说真话' },
      { score: 9,  text: '有两个及以上稳定支持者' },
      { score: 10, text: '我有稳定支持系统，也能接住别人' }
    ]
  },
  {
    id: 4, mine: 'relationship', question: '过去 7 天你是否有过一次温暖连接？',
    options: [
      { score: 1,  text: '没有，基本处在断联状态' },
      { score: 3,  text: '有，但偏事务沟通' },
      { score: 5,  text: '有一次简短连接，还可以' },
      { score: 7,  text: '有一次真诚交流' },
      { score: 9,  text: '有两次以上温暖连接' },
      { score: 10, text: '这一周我被爱滋养，也让别人好受了' }
    ]
  },
  {
    id: 5, mine: 'dream', question: '你是否有一个「想成为的自己」的画面？',
    options: [
      { score: 1,  text: '没有，走一步算一步' },
      { score: 3,  text: '有点想法，但非常模糊' },
      { score: 5,  text: '大概知道方向，但不稳定' },
      { score: 7,  text: '比较清晰，有几个关键词' },
      { score: 9,  text: '很清晰，能说出我想成为什么样的人' },
      { score: 10, text: '非常清晰，愿意为它长期投入' }
    ]
  },
  {
    id: 6, mine: 'dream', question: '当你低落时，你是否仍能找到「继续往前的理由」？',
    options: [
      { score: 1,  text: '很难找到，只想躺平' },
      { score: 3,  text: '偶尔找得到，但很快又被冲走' },
      { score: 5,  text: '有时想得起，但需要外力拉一把' },
      { score: 7,  text: '多数时候想得起为什么更好' },
      { score: 9,  text: '我有北极星，能把我拉回来' },
      { score: 10, text: '我很笃定：再难也不丢方向' }
    ]
  },
  {
    id: 7, mine: 'mindset', question: '遇到压力时，你的「回气速度」一般是？',
    options: [
      { score: 1,  text: '好几天都缓不过来' },
      { score: 3,  text: '一天以上，情绪会反复' },
      { score: 5,  text: '半天到一天' },
      { score: 7,  text: '几小时内能慢慢稳住' },
      { score: 9,  text: '很快能稳住，不太被带跑' },
      { score: 10, text: '能快速回到当下，做出更好选择' }
    ]
  },
  {
    id: 8, mine: 'mindset', question: '你平时对自己说话更像哪一种？',
    options: [
      { score: 1,  text: '很狠，经常骂自己' },
      { score: 3,  text: '很焦虑，容易否定自己' },
      { score: 5,  text: '嘴上不骂，但心里不放过自己' },
      { score: 7,  text: '基本中性，偶尔能鼓励自己' },
      { score: 9,  text: '大多数时候能善待自己' },
      { score: 10, text: '犯错也不抛弃自己，能稳定支持自己' }
    ]
  },
  {
    id: 9, mine: 'experience', question: '过去一年，你完成过至少一件你自己认可的事吗？',
    options: [
      { score: 1,  text: '想不起来' },
      { score: 3,  text: '可能有，但我不太承认' },
      { score: 5,  text: '有一件小事' },
      { score: 7,  text: '有一件明确的事' },
      { score: 9,  text: '有两件以上' },
      { score: 10, text: '有多件，那是我一步步做出来的' }
    ]
  },
  {
    id: 10, mine: 'experience', question: '过去一年，你经历挫折但最终走出来了吗？',
    options: [
      { score: 1,  text: '没有，我还陷在里面' },
      { score: 3,  text: '正在经历，偶尔能透气' },
      { score: 5,  text: '走出来过一次，但还会反复' },
      { score: 7,  text: '走出来一次，恢复能力变强了' },
      { score: 9,  text: '走出来两次以上，我更耐打了' },
      { score: 10, text: '我把挫折炼成了经验' }
    ]
  }
];

// 每日任务库（30 条）
const TASK_POOL = [
  { id: 't01', text: '给亲人打电话 3 分钟',     reward: 20, mines: { relationship: 15, mindset: 5 } },
  { id: 't02', text: '夸奖/感谢爱人一句真话',   reward: 15, mines: { relationship: 15 } },
  { id: 't03', text: '主动抱抱/牵手 10 秒',     reward: 10, mines: { relationship: 10 } },
  { id: 't04', text: '给朋友发一条真诚祝福',     reward: 10, mines: { relationship: 8, experience: 2 } },
  { id: 't05', text: '和同事/同学说一句暖心话',  reward: 8,  mines: { relationship: 8 } },
  { id: 't06', text: '给家人做一件小事（倒水/盛饭）', reward: 10, mines: { relationship: 10 } },
  { id: 't07', text: '发一条感谢朋友圈/动态',    reward: 15, mines: { relationship: 12, mindset: 3 } },
  { id: 't08', text: '主动跟很久没联系的朋友问好', reward: 12, mines: { relationship: 12 } },
  { id: 't09', text: '为家人准备一个小惊喜',     reward: 20, mines: { relationship: 18, dream: 2 } },
  { id: 't10', text: '原谅一个人（在心里或直接）', reward: 15, mines: { mindset: 10, relationship: 5 } },
  { id: 't11', text: '1 分钟呼吸',               reward: 10, mines: { body: 6, mindset: 4 } },
  { id: 't12', text: '3 分钟静心',               reward: 20, mines: { mindset: 12, body: 8 } },
  { id: 't13', text: '走路 6 分钟',              reward: 15, mines: { body: 15 } },
  { id: 't14', text: '提前关机 15 分钟',         reward: 20, mines: { body: 20 } },
  { id: 't15', text: '喝一杯温水',               reward: 5,  mines: { body: 5 } },
  { id: 't16', text: '做 3 个深蹲/拉伸',        reward: 8,  mines: { body: 8 } },
  { id: 't17', text: '晒 5 分钟太阳',            reward: 8,  mines: { body: 6, mindset: 2 } },
  { id: 't18', text: '吃水果代替零食一次',       reward: 8,  mines: { body: 8 } },
  { id: 't19', text: '好好吃一顿饭（不刷手机）', reward: 10, mines: { body: 7, mindset: 3 } },
  { id: 't20', text: '早睡 15 分钟',             reward: 15, mines: { body: 12, mindset: 3 } },
  { id: 't21', text: '写 3 行「我看见自己」',     reward: 20, mines: { mindset: 12, dream: 8 } },
  { id: 't22', text: '给自己一个小奖励（不伤身）', reward: 10, mines: { dream: 10 } },
  { id: 't23', text: '写一句「我今天最想感谢自己的是」', reward: 15, mines: { experience: 10, mindset: 5 } },
  { id: 't24', text: '今日小目标完成',           reward: 30, mines: { dream: 15, experience: 15 } },
  { id: 't25', text: '写下 3 件今天顺利的事',    reward: 12, mines: { mindset: 7, experience: 5 } },
  { id: 't26', text: '整理/打扫一个角落',        reward: 10, mines: { dream: 6, body: 4 } },
  { id: 't27', text: '学习一个感兴趣的新知识',    reward: 12, mines: { dream: 8, experience: 4 } },
  { id: 't28', text: '写下本周小成就',           reward: 10, mines: { experience: 10 } },
  { id: 't29', text: '完成一件拖了很久的小事',    reward: 18, mines: { experience: 10, dream: 8 } },
  { id: 't30', text: '复盘今天的一个小进步',     reward: 10, mines: { experience: 6, mindset: 4 } }
];

// 负面事件
const EVENTS = [
  { id: 'e1', text: '发脾气了',     penalty: -15 },
  { id: 'e2', text: '熬夜了',       penalty: -10 },
  { id: 'e3', text: '冲动消费了',   penalty: -12 },
  { id: 'e4', text: '自己骂自己了', penalty: -10 },
  { id: 'e5', text: '逃避重要任务', penalty: -8 },
  { id: 'e6', text: '沉迷刷手机',   penalty: -8 },
  { id: 'e7', text: '说过头话伤人了', penalty: -15 },
  { id: 'e8', text: '过度自我批评', penalty: -10 }
];

// 觉察返还规则
const REBOUND = {
  '发脾气了':     { text: '30 秒深呼吸 + 写一句"我现在很累/很怕"', reward: 10, mines: { experience: 10 } },
  '熬夜了':       { text: '明天回气补救包（走路6分钟+早睡计划）', reward: 8,  mines: { body: 5, mindset: 3 } },
  '冲动消费了':   { text: '写下刚才那一刻真正想要的是什么',        reward: 8,  mines: { mindset: 5, experience: 3 } },
  '自己骂自己了': { text: '对自己说一遍"我接受现在的我"',         reward: 8,  mines: { mindset: 8 } },
  '逃避重要任务': { text: '写下逃避背后的那个担忧',               reward: 6,  mines: { mindset: 4, experience: 2 } },
  '沉迷刷手机':   { text: '关掉屏幕，闭上眼睛 10 秒',              reward: 6,  mines: { mindset: 4, body: 2 } },
  '说过头话伤人了': { text: '真诚道歉一句（当面或发消息）',        reward: 12, mines: { relationship: 10, experience: 2 } },
  '过度自我批评': { text: '写下你今天做得好的 1 件事',            reward: 8,  mines: { mindset: 6, experience: 2 } }
};

// 好运彩蛋奖池
const LUCKY_POOL = [
  { type: '护符碎片',   text: '获得「静心护符」碎片 ×1',    emoji: '🔮' },
  { type: '点灯',       text: '点亮「勇气灯」—— 明天勇敢一点', emoji: '💡' },
  { type: '好运语',     text: '你比自己想的更强大，今天也是', emoji: '✨' },
  { type: '称号',       text: '获得称号「温暖的人」',        emoji: '👑' },
  { type: '护符碎片',   text: '获得「关系护符」碎片 ×1',    emoji: '🔮' },
  { type: '点灯',       text: '点亮「专注灯」—— 今天效率 UP', emoji: '💡' },
  { type: '好运语',     text: '好事正在靠近你，保持相信',     emoji: '✨' },
  { type: '护符碎片',   text: '获得「元气护符」碎片 ×1',     emoji: '🔮' },
  { type: '点灯',       text: '点亮「睡眠灯」—— 今晚好眠',   emoji: '💡' },
  { type: '好运语',     text: '今天会有一个让你微笑的小瞬间', emoji: '✨' },
  { type: '称号',       text: '获得称号「回气高手」',        emoji: '👑' },
  { type: '好运语',     text: '你正在变成那个你想成为的人',   emoji: '✨' }
];

// 高能量欢迎语（入场文案）
const GREETINGS = [
  '早安，宝藏矿主。新的一天，新的元晶。',
  '你也在这里。真好，今天又见面了。',
  '今天也有好事在等你，先进来领任务。',
  '你的元晶正在等你把它们赚回来。',
  '你一来，元气就满了三分。',
  '不管昨天怎么样，今天你又来了——这本身就值得加分。',
  '你知道今天最值得做的 3 件事是什么吗？',
  '你不是一个人走进来的，你的宝藏也是。',
  '别急，先看看今天的心力矿脉长什么样。',
  '嘘——今天的好运彩蛋还没开呢。'
];

// 结算文案（按净增元晶分档）
const SETTLEMENT_QUOTES = [
  { min: -100, max: -10, text: '今天不太容易，但你还是来了。看见自己，就是最大的回气。' },
  { min: -9, max: 0, text: '今天是平局。没关系，明天的第一颗元晶正在等你。' },
  { min: 1, max: 15, text: '你今天做了一些好事，元晶在慢慢长大。' },
  { min: 16, max: 30, text: '不错哦！今天的你用心照顾了自己。' },
  { min: 31, max: 50, text: '你今天把自己照顾得很好。真的。' },
  { min: 51, max: 100, text: '你今天大丰收！你的宝藏矿在发光。' },
  { min: 101, max: 9999, text: '不可思议的一天！你正在成为自己的宝藏。' }
];

// 分享卡文案
const SHARE_TEXTS = [
  '今天我把自己照顾回来了：元晶 +{delta}',
  '我给家里打了个电话，关系矿涨了',
  '我看见自己发脾气了，然后回气了（这叫升级）',
  '今天做了 3 件好事，心里暖暖的',
  '原来我不是从零开始，我有自己的宝藏矿'
];

// 天气/心境
const WEATHERS = [
  { emoji: '☀️', label: '大晴天' },
  { emoji: '⛅', label: '多云转晴' },
  { emoji: '🌤️', label: '渐渐放晴' },
  { emoji: '🌈', label: '雨后天晴' },
  { emoji: '🌙', label: '宁静月夜' },
  { emoji: '🕊️', label: '微风和煦' },
  { emoji: '🌺', label: '春暖花开' }
];

// 连续登陆奖励
const STREAK_REWARDS = [
  { day: 1,  text: '你来了，这就是最好的开始', bonus: 3 },
  { day: 3,  text: '连续 3 天！你已经赢了很多人', bonus: 10 },
  { day: 5,  text: '5 天！你的心力在悄悄变强', bonus: 20 },
  { day: 7,  text: '一周了！你值得一个大彩蛋', bonus: 30 },
  { day: 14, text: '两周！你已经形成了新习惯', bonus: 50 },
  { day: 21, text: '21 天！你正在变成另一个版本', bonus: 80 },
  { day: 30, text: '一个月！你是真正的宝藏矿主', bonus: 120 }
];

// 能量卡牌（35 张：5 座矿 × 7 张）
const ENERGY_CARDS = [
  // 身体矿
  { text: '你的身体不是你的敌人，它是你活到今天的战友', mine: 'body', emoji: '🫀' },
  { text: '累的时候休息，不是偷懒，是在充电', mine: 'body', emoji: '🛌' },
  { text: '走几步路，气血就通了，气就回来了', mine: 'body', emoji: '🚶' },
  { text: '一口一口吃饭，一天一天变好，别急', mine: 'body', emoji: '🍚' },
  { text: '睡一个好觉，比什么补品都强', mine: 'body', emoji: '🌙' },
  { text: '你不需要完美身材，你需要一个舒服的身体', mine: 'body', emoji: '💆' },
  { text: '深呼吸一下，你此刻就比上一秒更放松', mine: 'body', emoji: '🌬️' },
  // 关系矿
  { text: '你不是一个人走进来的，你的宝藏也是', mine: 'relationship', emoji: '🏠' },
  { text: '主动连接的人不是输了，是更勇敢', mine: 'relationship', emoji: '🤝' },
  { text: '被爱不需要你表现好，你存在就好了', mine: 'relationship', emoji: '💗' },
  { text: '今天对一个人说一句真心话', mine: 'relationship', emoji: '💬' },
  { text: '原谅不是放过别人，是放过自己', mine: 'relationship', emoji: '🕊️' },
  { text: '温暖的关系不是没有冲突，而是冲突后还能在一起', mine: 'relationship', emoji: '🌱' },
  { text: '你值得被善待，不需要理由', mine: 'relationship', emoji: '🌟' },
  // 梦想矿
  { text: '你每天做的小事，正在堆成你未来的样子', mine: 'dream', emoji: '⭐' },
  { text: '你不是在等待机会，你是在准备接住它', mine: 'dream', emoji: '🎯' },
  { text: '哪怕只是一厘米，今天也比昨天更近', mine: 'dream', emoji: '📏' },
  { text: '你想要的未来，不是幻想，是导航', mine: 'dream', emoji: '🧭' },
  { text: '你比你想象的更有创造力', mine: 'dream', emoji: '✨' },
  { text: '写下你的目标，它就有了形状', mine: 'dream', emoji: '✍️' },
  { text: '梦想不需要很大，是你愿不愿意往前走', mine: 'dream', emoji: '🚀' },
  // 心态矿
  { text: '你不等于你的情绪，你是看着情绪的那个人', mine: 'mindset', emoji: '🧠' },
  { text: '犯错不是失败，是收集数据', mine: 'mindset', emoji: '📊' },
  { text: '你不需要完美才值得被爱', mine: 'mindset', emoji: '💎' },
  { text: '允许自己慢慢来，快不是目的，到才是', mine: 'mindset', emoji: '🐢' },
  { text: '你如何对待自己，就是在教别人如何对待你', mine: 'mindset', emoji: '🪞' },
  { text: '停下来，不是后退，是在等灵魂跟上来', mine: 'mindset', emoji: '⏸️' },
  { text: '你已经做得很好了，真的', mine: 'mindset', emoji: '🌈' },
  // 经验矿
  { text: '你走过的每一步都算数', mine: 'experience', emoji: '🏆' },
  { text: '那些没有打倒你的，正在成为你的铠甲', mine: 'experience', emoji: '🛡️' },
  { text: '你的过去不是包袱，是你的资源库', mine: 'experience', emoji: '📚' },
  { text: '你从每一次挫折中都带走了什么？', mine: 'experience', emoji: '🔍' },
  { text: '你不是从零开始的，你是有故事的人', mine: 'experience', emoji: '📖' },
  { text: '你的经历就是你的超能力', mine: 'experience', emoji: '⚡' },
  { text: '回头看，你比想象中更强大', mine: 'experience', emoji: '🦅' }
];

// ---------- 习惯养成建议池 ----------
const HABIT_POOL = [
  // 身体矿
  { text: '每天喝一杯温水', category: 'body', emoji: '💧', icon: '💧' },
  { text: '走 6000 步', category: 'body', emoji: '🚶', icon: '🚶' },
  { text: '做 5 分钟拉伸', category: 'body', emoji: '🤸', icon: '🤸' },
  { text: '23:00 前放下手机', category: 'body', emoji: '📵', icon: '📵' },
  { text: '吃一份水果蔬菜', category: 'body', emoji: '🥗', icon: '🥗' },
  // 关系矿
  { text: '对家人说一句暖心话', category: 'relationship', emoji: '💬', icon: '💬' },
  { text: '给朋友发一条问候', category: 'relationship', emoji: '💌', icon: '💌' },
  { text: '主动夸一个人', category: 'relationship', emoji: '🌟', icon: '🌟' },
  { text: '和家人一起吃饭不刷手机', category: 'relationship', emoji: '🍽️', icon: '🍽️' },
  // 心态矿
  { text: '写 3 件感恩的事', category: 'mindset', emoji: '🙏', icon: '🙏' },
  { text: '1 分钟静心呼吸', category: 'mindset', emoji: '🧘', icon: '🧘' },
  { text: '对自己说一句"我很好"', category: 'mindset', emoji: '🪞', icon: '🪞' },
  { text: '记录一个今天的进步', category: 'mindset', emoji: '📝', icon: '📝' },
  // 梦想矿
  { text: '为梦想项目花 10 分钟', category: 'dream', emoji: '🚀', icon: '🚀' },
  { text: '学习一个感兴趣的新知识', category: 'dream', emoji: '📖', icon: '📖' },
  { text: '写下一个小目标', category: 'dream', emoji: '🎯', icon: '🎯' },
  // 经验矿
  { text: '复盘今天的一个小进步', category: 'experience', emoji: '🔄', icon: '🔄' },
  { text: '整理/打扫一个角落', category: 'experience', emoji: '🧹', icon: '🧹' },
  { text: '写下明天最重要的 1 件事', category: 'experience', emoji: '✍️', icon: '✍️' },
];
