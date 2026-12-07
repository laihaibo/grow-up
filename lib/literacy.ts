/** 每日识字（千字文）& 英语小课堂：确定性轮换，同一天 → 同一份内容（不读墙钟随机，规则同 plan.ts） */

import { QIANZIWEN, type QzwItem } from './qianziwen'

export type { QzwItem }

export type EnglishWord = { en: string; cn: string }
export type EnglishTheme = {
  name: string
  emoji: string
  words: EnglishWord[]
  sentence: string
  sentenceCn: string
}

export type ReviewGroup = {
  /** 距今几天学过（艾宾浩斯间隔） */
  offset: 1 | 2 | 4 | 7
  /** 来源标签，如「昨天学的」 */
  label: string
  /** 该组四字句 */
  phrase: string
  chars: QzwItem[]
}

export type EnReview = {
  /** 来源标签，如「1 天前主题」 */
  label: string
  theme: EnglishTheme
}

export type LiteracyDay = {
  /** 今日千字文四字句，如「天地玄黄」 */
  phrase: string
  /** 今日组序号（1-based，1..250） */
  groupNo: number
  /** 今日新字（4 个，千字文原文顺序） */
  newChars: QzwItem[]
  /** 艾宾浩斯复习组（+1/+2/+4/+7 天前的四字句） */
  reviewGroups: ReviewGroup[]
  /** 千字文上一句 / 下一句（带读用，组序回绕） */
  prevPhrase: string
  nextPhrase: string
  /** 今日英语主题（3 词 + 1 句） */
  theme: EnglishTheme
  /** 英语复习主题（+1/+4 天前，各 3 词） */
  enReview: EnReview[]
  /** 轮换进度提示 */
  cycleNote: string
}

export const ENGLISH_THEMES: EnglishTheme[] = [
  { name: '颜色 Colors', emoji: '🌈', words: [{ en: 'red', cn: '红色' }, { en: 'yellow', cn: '黄色' }, { en: 'blue', cn: '蓝色' }], sentence: 'Touch something red!', sentenceCn: '摸一摸红色的东西！' },
  { name: '动物 Animals', emoji: '🐾', words: [{ en: 'cat', cn: '小猫' }, { en: 'dog', cn: '小狗' }, { en: 'duck', cn: '鸭子' }], sentence: 'I like the cat.', sentenceCn: '我喜欢小猫。' },
  { name: '身体 Body', emoji: '🧍', words: [{ en: 'eyes', cn: '眼睛' }, { en: 'nose', cn: '鼻子' }, { en: 'mouth', cn: '嘴巴' }], sentence: 'Clap your hands!', sentenceCn: '拍拍你的小手！' },
  { name: '家人 Family', emoji: '👨‍👩‍👧', words: [{ en: 'mama', cn: '妈妈' }, { en: 'papa', cn: '爸爸' }, { en: 'baby', cn: '宝宝' }], sentence: 'I love my family.', sentenceCn: '我爱我的家。' },
  { name: '水果 Fruits', emoji: '🍎', words: [{ en: 'apple', cn: '苹果' }, { en: 'banana', cn: '香蕉' }, { en: 'grape', cn: '葡萄' }], sentence: 'The apple is sweet.', sentenceCn: '苹果甜甜的。' },
  { name: '天气 Weather', emoji: '☀️', words: [{ en: 'sun', cn: '太阳' }, { en: 'rain', cn: '下雨' }, { en: 'wind', cn: '风' }], sentence: 'Look at the sun!', sentenceCn: '看太阳！' },
  { name: '动作 Actions', emoji: '🤸', words: [{ en: 'jump', cn: '跳' }, { en: 'run', cn: '跑' }, { en: 'sleep', cn: '睡觉' }], sentence: 'Can you jump?', sentenceCn: '你能跳一下吗？' },
  { name: '数字 Numbers', emoji: '🔢', words: [{ en: 'one', cn: '一' }, { en: 'two', cn: '二' }, { en: 'three', cn: '三' }], sentence: 'Show me two fingers.', sentenceCn: '伸出两根手指。' },
  { name: '食物 Food', emoji: '🍚', words: [{ en: 'rice', cn: '米饭' }, { en: 'egg', cn: '鸡蛋' }, { en: 'milk', cn: '牛奶' }], sentence: 'Yummy yummy!', sentenceCn: '真好吃！' },
  { name: '玩具 Toys', emoji: '🧸', words: [{ en: 'ball', cn: '皮球' }, { en: 'doll', cn: '娃娃' }, { en: 'car', cn: '小汽车' }], sentence: 'Roll the ball.', sentenceCn: '把球滚过来。' },
  { name: '情绪 Feelings', emoji: '😊', words: [{ en: 'happy', cn: '开心' }, { en: 'sad', cn: '难过' }, { en: 'angry', cn: '生气' }], sentence: 'I am happy!', sentenceCn: '我很开心！' },
  { name: '自然 Nature', emoji: '🌳', words: [{ en: 'tree', cn: '大树' }, { en: 'flower', cn: '花' }, { en: 'grass', cn: '小草' }], sentence: 'The tree is tall.', sentenceCn: '大树高高的。' },
  { name: '交通 Transport', emoji: '🚌', words: [{ en: 'bus', cn: '公交车' }, { en: 'train', cn: '火车' }, { en: 'bike', cn: '自行车' }], sentence: 'The bus is coming!', sentenceCn: '公交车来啦！' },
  { name: '好习惯 Habits', emoji: '🧼', words: [{ en: 'wash', cn: '洗' }, { en: 'brush', cn: '刷' }, { en: 'hug', cn: '抱抱' }], sentence: 'Wash your hands, please.', sentenceCn: '请洗洗小手。' },
]

/** 距 1970-01-01 的天数（与 plan.ts 同口径），用于按日轮换 */
function dayNumber(d: Date) {
  return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000)
}

/** 千字文 4 字/组，全书 250 组 = 250 天一轮 */
export const QZW_GROUPS = Math.floor(QIANZIWEN.length / 4)

function charsAtGroup(dayNo: number): QzwItem[] {
  const g = ((dayNo % QZW_GROUPS) + QZW_GROUPS) % QZW_GROUPS
  return QIANZIWEN.slice(g * 4, g * 4 + 4)
}

/** 艾宾浩斯复习间隔（天）：每组新字在这些节点各复习一次 */
export const REVIEW_OFFSETS = [1, 2, 4, 7] as const

const REVIEW_LABELS: Record<(typeof REVIEW_OFFSETS)[number], string> = {
  1: '昨天学的',
  2: '2 天前学的',
  4: '4 天前学的',
  7: '一周前学的',
}

function themeAtDay(dayNo: number): EnglishTheme {
  return ENGLISH_THEMES[((dayNo % ENGLISH_THEMES.length) + ENGLISH_THEMES.length) % ENGLISH_THEMES.length]
}

/** 当日识字 + 英语内容：纯函数，只依赖日期 */
export function literacyForDate(d: Date): LiteracyDay {
  const dayNo = dayNumber(d)
  const theme = themeAtDay(dayNo)
  const g = ((dayNo % QZW_GROUPS) + QZW_GROUPS) % QZW_GROUPS
  const newChars = charsAtGroup(dayNo)
  const reviewGroups: ReviewGroup[] = REVIEW_OFFSETS.map((off) => {
    const chars = charsAtGroup(dayNo - off)
    return { offset: off, label: REVIEW_LABELS[off], phrase: chars.map((c) => c.char).join(''), chars }
  })
  return {
    phrase: newChars.map((c) => c.char).join(''),
    groupNo: g + 1,
    newChars,
    reviewGroups,
    prevPhrase: charsAtGroup(dayNo - 1).map((c) => c.char).join(''),
    nextPhrase: charsAtGroup(dayNo + 1).map((c) => c.char).join(''),
    theme,
    enReview: [
      { label: '1 天前主题', theme: themeAtDay(dayNo - 1) },
      { label: '4 天前主题', theme: themeAtDay(dayNo - 4) },
    ],
    cycleNote: `千字文第 ${g + 1}/${QZW_GROUPS} 天 · 英语第 ${((dayNo % ENGLISH_THEMES.length) + ENGLISH_THEMES.length) % ENGLISH_THEMES.length + 1}/${ENGLISH_THEMES.length} 天`,
  }
}
