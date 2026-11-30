/** 每日识字 & 英语小课堂：确定性轮换，同一天 → 同一份内容（不读墙钟随机，规则同 plan.ts） */

export type HanziItem = { char: string; py: string; word: string; note: string }
export type EnglishWord = { en: string; cn: string }
export type EnglishTheme = {
  name: string
  emoji: string
  words: EnglishWord[]
  sentence: string
  sentenceCn: string
}

export type LiteracyDay = {
  /** 今日新字（2 个） */
  newChars: HanziItem[]
  /** 昨日复习（2 个） */
  reviewChars: HanziItem[]
  /** 今日英语主题（3 词 + 1 句） */
  theme: EnglishTheme
  /** 轮换进度提示 */
  cycleNote: string
}

/** 60 个高频基础字：2 字/天，30 天一轮 */
export const HANZI_CURRICULUM: HanziItem[] = [
  { char: '大', py: 'dà', word: '大小', note: '张开手臂就是「大」' },
  { char: '小', py: 'xiǎo', word: '小小', note: '缩成一团就是「小」' },
  { char: '人', py: 'rén', word: '大人', note: '两条腿站着的就是人' },
  { char: '口', py: 'kǒu', word: '开口', note: '方方一张嘴' },
  { char: '手', py: 'shǒu', word: '小手', note: '看看自己的五根手指' },
  { char: '目', py: 'mù', word: '目光', note: '「眼」的古老写法，有两道眼皮' },
  { char: '足', py: 'zú', word: '足球', note: '下面是脚趾头' },
  { char: '日', py: 'rì', word: '日出', note: '太阳中间一道光' },
  { char: '月', py: 'yuè', word: '月亮', note: '弯弯的两瓣月牙' },
  { char: '水', py: 'shuǐ', word: '喝水', note: '水流淌出小波纹' },
  { char: '火', py: 'huǒ', word: '小火', note: '火苗噼啪往上蹿' },
  { char: '山', py: 'shān', word: '大山', note: '三个尖尖的山峰' },
  { char: '石', py: 'shí', word: '石头', note: '山崖下的一块石头' },
  { char: '田', py: 'tián', word: '田野', note: '方块稻田分成四块' },
  { char: '土', py: 'tǔ', word: '泥土', note: '地上一横是土，下面一长是地' },
  { char: '天', py: 'tiān', word: '天空', note: '「大」上面加一横，比大还高的是天' },
  { char: '云', py: 'yún', word: '白云', note: '天上软软一团' },
  { char: '雨', py: 'yǔ', word: '下雨', note: '框里四点是雨滴' },
  { char: '电', py: 'diàn', word: '闪电', note: '一道弯弯的闪电' },
  { char: '风', py: 'fēng', word: '大风', note: '里面一撇一捺是被吹动的旗' },
  { char: '木', py: 'mù', word: '木头', note: '一棵树，上有枝下有根' },
  { char: '花', py: 'huā', word: '花朵', note: '草字头下面开出一朵花' },
  { char: '草', py: 'cǎo', word: '小草', note: '草字头，早早长出来' },
  { char: '虫', py: 'chóng', word: '虫子', note: '一条小虫在爬' },
  { char: '鱼', py: 'yú', word: '小鱼', note: '头、身体，最后一撇是尾巴' },
  { char: '鸟', py: 'niǎo', word: '小鸟', note: '那一横是鸟的翅膀' },
  { char: '牛', py: 'niú', word: '小牛', note: '头上两只牛角' },
  { char: '羊', py: 'yáng', word: '小羊', note: '两只角 + 山羊胡' },
  { char: '马', py: 'mǎ', word: '小马', note: '最后一笔是马尾巴' },
  { char: '米', py: 'mǐ', word: '大米', note: '四面八方都是米粒' },
  { char: '豆', py: 'dòu', word: '豆子', note: '上面一横是豆荚盖' },
  { char: '果', py: 'guǒ', word: '水果', note: '树上结出一个太阳般的果' },
  { char: '瓜', py: 'guā', word: '西瓜', note: '瓜藤下垂挂着圆瓜' },
  { char: '门', py: 'mén', word: '开门', note: '两扇门板' },
  { char: '窗', py: 'chuāng', word: '窗户', note: '洞里一格一格是窗棂' },
  { char: '车', py: 'chē', word: '小车', note: '轮子转呀转' },
  { char: '舟', py: 'zhōu', word: '小舟', note: '一条小船，几点是船桨' },
  { char: '飞', py: 'fēi', word: '飞翔', note: '斜钩上两个小翅膀' },
  { char: '走', py: 'zǒu', word: '走路', note: '下面一撇一捺迈开腿' },
  { char: '立', py: 'lì', word: '站立', note: '一点一站稳' },
  { char: '坐', py: 'zuò', word: '坐好', note: '两人坐在土堆上' },
  { char: '来', py: 'lái', word: '来啦', note: '木字加两点，走来啦' },
  { char: '去', py: 'qù', word: '回去', note: '走了就「去」' },
  { char: '上', py: 'shàng', word: '上面', note: '一横上边有点，往上' },
  { char: '下', py: 'xià', word: '下面', note: '一横下边有点，往下' },
  { char: '中', py: 'zhōng', word: '中间', note: '口字中间插一根旗杆' },
  { char: '前', py: 'qián', word: '前面', note: '月儿照亮前方' },
  { char: '后', py: 'hòu', word: '后面', note: '跟在后面的短短一撇' },
  { char: '左', py: 'zuǒ', word: '左边', note: '左手帮忙，工字在下' },
  { char: '右', py: 'yòu', word: '右边', note: '右手拿口令，工字在下' },
  { char: '一', py: 'yī', word: '一个', note: '一根小棍摆摆平' },
  { char: '二', py: 'èr', word: '两个', note: '上下两横' },
  { char: '三', py: 'sān', word: '三个', note: '三横层层叠' },
  { char: '四', py: 'sì', word: '四个', note: '口里住着数字四' },
  { char: '五', py: 'wǔ', word: '五个', note: '像有趣的五角星骨架' },
  { char: '六', py: 'liù', word: '六个', note: '一点一横，两脚分开' },
  { char: '七', py: 'qī', word: '七个', note: '一横加竖弯钩' },
  { char: '八', py: 'bā', word: '八个', note: '两撇分开像八字胡' },
  { char: '九', py: 'jiǔ', word: '九个', note: '撇加横折弯钩' },
  { char: '十', py: 'shí', word: '十个', note: '一横一竖十字架' },
]

/** 14 个英语主题：每天 1 个，两周一轮；听说先行，只求敢开口 */
export const ENGLISH_THEMES: EnglishTheme[] = [
  { name: '颜色 Colors', emoji: '🌈', words: [{ en: 'red', cn: '红色' }, { en: 'yellow', cn: '黄色' }, { en: 'blue', cn: '蓝色' }], sentence: 'Touch something red!', sentenceCn: '摸一摸红色的东西！' },
  { name: '动物 Animals', emoji: '🐾', words: [{ en: 'cat', cn: '小猫' }, { en: 'dog', cn: '小狗' }, { en: 'duck', cn: '鸭子' }], sentence: 'I like the cat.', sentenceCn: '我喜欢小猫。' },
  { name: '身体 Body', emoji: '🧍', words: [{ en: 'eyes', cn: '眼睛' }, { en: 'nose', cn: '鼻子' }, { en: 'mouth', cn: '嘴巴' }], sentence: 'Clap your hands!', sentenceCn: '拍拍你的小手！' },
  { name: '水果 Fruits', emoji: '🍎', words: [{ en: 'apple', cn: '苹果' }, { en: 'banana', cn: '香蕉' }, { en: 'grape', cn: '葡萄' }], sentence: 'I want an apple.', sentenceCn: '我想吃苹果。' },
  { name: '家人 Family', emoji: '👨‍👩‍👧', words: [{ en: 'daddy', cn: '爸爸' }, { en: 'mommy', cn: '妈妈' }, { en: 'baby', cn: '宝宝' }], sentence: 'I love mommy.', sentenceCn: '我爱妈妈。' },
  { name: '动作 Actions', emoji: '🤸', words: [{ en: 'jump', cn: '跳' }, { en: 'run', cn: '跑' }, { en: 'stop', cn: '停' }], sentence: "Let's jump!", sentenceCn: '一起跳！' },
  { name: '问候 Greetings', emoji: '👋', words: [{ en: 'hello', cn: '你好' }, { en: 'bye-bye', cn: '再见' }, { en: 'thank you', cn: '谢谢' }], sentence: 'Hello, teacher!', sentenceCn: '老师好！' },
  { name: '数字 Numbers', emoji: '🔢', words: [{ en: 'one', cn: '一' }, { en: 'two', cn: '二' }, { en: 'three', cn: '三' }], sentence: 'Give me three!', sentenceCn: '给我三个！' },
  { name: '衣服 Clothes', emoji: '👕', words: [{ en: 'shirt', cn: '上衣' }, { en: 'shoes', cn: '鞋子' }, { en: 'hat', cn: '帽子' }], sentence: 'Put on your shoes.', sentenceCn: '穿上你的鞋子。' },
  { name: '天气 Weather', emoji: '☀️', words: [{ en: 'sunny', cn: '晴天' }, { en: 'rainy', cn: '雨天' }, { en: 'windy', cn: '刮风' }], sentence: "It's sunny today!", sentenceCn: '今天是晴天！' },
  { name: '玩具 Toys', emoji: '🧸', words: [{ en: 'ball', cn: '皮球' }, { en: 'doll', cn: '娃娃' }, { en: 'car', cn: '小汽车' }], sentence: 'Roll the ball.', sentenceCn: '把球滚过来。' },
  { name: '食物 Food', emoji: '🍚', words: [{ en: 'rice', cn: '米饭' }, { en: 'egg', cn: '鸡蛋' }, { en: 'milk', cn: '牛奶' }], sentence: 'Yummy yummy!', sentenceCn: '真好吃！' },
  { name: '情绪 Feelings', emoji: '😊', words: [{ en: 'happy', cn: '开心' }, { en: 'sad', cn: '难过' }, { en: 'angry', cn: '生气' }], sentence: 'I am happy!', sentenceCn: '我很开心！' },
  { name: '交通 Transport', emoji: '🚌', words: [{ en: 'bus', cn: '公交车' }, { en: 'train', cn: '火车' }, { en: 'bike', cn: '自行车' }], sentence: 'The bus is coming!', sentenceCn: '公交车来啦！' },
]

/** 距 1970-01-01 的天数（与 plan.ts 同口径），用于按日轮换 */
function dayNumber(d: Date) {
  return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000)
}

export const HANZI_PAIRS = Math.floor(HANZI_CURRICULUM.length / 2)

function charsAt(dayNo: number): HanziItem[] {
  const pair = ((dayNo % HANZI_PAIRS) + HANZI_PAIRS) % HANZI_PAIRS
  return [HANZI_CURRICULUM[pair * 2], HANZI_CURRICULUM[pair * 2 + 1]]
}

/** 当日识字 + 英语内容：纯函数，只依赖日期 */
export function literacyForDate(d: Date): LiteracyDay {
  const dayNo = dayNumber(d)
  const theme = ENGLISH_THEMES[((dayNo % ENGLISH_THEMES.length) + ENGLISH_THEMES.length) % ENGLISH_THEMES.length]
  const pair = ((dayNo % HANZI_PAIRS) + HANZI_PAIRS) % HANZI_PAIRS
  return {
    newChars: charsAt(dayNo),
    reviewChars: charsAt(dayNo - 1),
    theme,
    cycleNote: `识字第 ${pair + 1}/${HANZI_PAIRS} 天 · 英语第 ${((dayNo % ENGLISH_THEMES.length) + ENGLISH_THEMES.length) % ENGLISH_THEMES.length + 1}/${ENGLISH_THEMES.length} 天`,
  }
}
