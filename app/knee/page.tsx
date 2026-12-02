import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: '护膝小课堂' }

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || ''

type KneeLesson = {
  img: string
  alt: string
  title: string
  point: string
  script: string
}

/** 五张教育图 + 家长可照读的话术（理解「想跪」的好奇心，替代动作收尾） */
const LESSONS: KneeLesson[] = [
  {
    img: '/knee/knee-shield.jpg',
    alt: '小女孩蹲下摸自己的膝盖，放大图里膝盖画成一面粉色小盾牌，中间是圆圆的膝盖骨，黑猫警长拿小教鞭讲解',
    title: '第 1 图 · 膝盖是随身的小盾牌',
    point:
      '膝盖骨是小腿上的「小盾牌」：帮你蹲下、爬高、蹦跳落地时稳稳接住全身。可盾牌外面只有薄薄一层皮，没有软软的肉垫，直接磕在硬地上最疼。',
    script:
      '「宝贝，你的膝盖上有一块小盾牌（一起摸一摸），它帮你蹲下来看蚂蚁、帮你蹦蹦跳跳。可是盾牌外面只有薄薄一层皮，磕在硬地上会特别疼。我们一起保护好它，好不好？」',
  },
  {
    img: '/knee/knee-thorn.jpg',
    alt: '小女孩正要跪下，木地板缝里冒出蓝色小水滴、灰色毛刺球、小石子三个地面小刺客，小女孩吓得缩腿，黑猫警长跳出来挡在前面',
    title: '第 2 图 · 地上有看不见的「小刺客」',
    point:
      '地板和地面看着干净，其实藏着三种小刺客：凉气小兵（钻进膝盖不舒服）、脏脏小刺（细菌和灰）、小石子（硌得生疼）。一跪下去，它们就一起欺负小盾牌。',
    script:
      '「地板上住着三个小刺客：凉凉的小冰兵、脏脏的小刺球、硬硬的小石子。膝盖一跪下去，它们就来捣乱——膝盖会疼、会青、还会着凉。我们先看清地面，别让小刺客偷袭小盾牌，好不好？」',
  },
  {
    img: '/knee/knee-cold.jpg',
    alt: '秋冬室内地砖泛着蓝光像一条冰凉魔毯，飘着雪花和寒气小兵，小女孩抱着膝盖发抖，黑猫警长搬来粉色毛绒软垫铺上',
    title: '第 3 图 · 秋冬的地面是「冰凉魔毯」',
    point:
      '天一凉，地砖和石板就变成「冰凉魔毯」，凉气顺着膝盖往骨头里钻，跪久了腿又麻又不舒服。早春、深秋和冬天尤其要留心：宁可坐在垫子上，也别让膝盖直接挨地。',
    script:
      '「天凉了，地板就变成冰凉魔毯，凉气小兵会顺着膝盖往上爬，膝盖冻得难受。咱们找块软软的垫子当铠甲，或者坐在小椅子上，别让膝盖直接碰冰凉魔毯，好不好？」',
  },
  {
    img: '/knee/knee-moves.jpg',
    alt: '三格画面：小青蛙蹲下来看蚂蚁、粉色软垫上盘腿小蝴蝶坐、小椅子上搭积木，每格都有黑猫警长竖大拇指',
    title: '第 4 图 · 想跪就「变招」，一样酷',
    point:
      '想跪着玩不用忍着：小青蛙蹲（蹲下来看蚂蚁，膝盖不落地）、小蝴蝶坐（盘腿坐在垫子上）、小椅子坐（稳稳当当）——三个招式轮着用，膝盖零负担。',
    script:
      '「想看地上小蚂蚁的时候，学小青蛙蹲一蹲，膝盖不落地；想安安稳稳玩，就做小蝴蝶，盘腿坐在软垫上；家里还有小椅子请你就座。这三个招式哪个都帅，膝盖一点不疼，选一个试试？」',
  },
  {
    img: '/knee/knee-steps.jpg',
    alt: '三格连环画：低头认真看地面、铺开粉色软垫、跪坐垫上安心搭积木，黑猫警长在小女孩额头贴小红花',
    title: '第 5 图 · 护膝三步，骑士认证',
    point:
      '想跪/想坐地上时，护膝三步：① 先看地面（凉的？硬的？脏的？）；② 找铠甲（小垫子、小椅子或盘腿坐）；③ 铺好再跪——软软的垫子上，小骑士才出发。做到三步，警长给你贴小红花。',
    script:
      '「小骑士出发前要三步：第一步看看地面凉不凉、硬不硬；第二步找铠甲——小垫子或者小椅子；第三步铺好再坐下。做到这三步，你的小盾牌就安全啦，黑猫警长给你贴小红花！」',
  },
]

export default function KneePage() {
  return (
    <main>
      <div className="date-row">
        <span className="wd">护膝小课堂</span>
        <span className="full">护膝五图 · 话术可照读 · 适合 4 岁</span>
      </div>

      <section
        className="glass page-block"
        style={{
          borderColor: 'rgba(255,45,149,0.28)',
          background: 'linear-gradient(135deg, rgba(255,255,255,0.74), rgba(255,107,157,0.14))',
        }}
      >
        <h3 style={{ color: 'var(--pink-deep)' }}>🦵 为什么要开这堂课</h3>
        <p>
          她喜欢跪在地上玩——那是她对世界的好奇，不是「不乖」。只是膝盖骨外面只有薄薄一层皮，
          跪在又硬、又凉、又脏的地上，会硌疼、淤青，凉气还会钻进关节；秋冬的凉地板、户外的水泥地更要留心。
          用「膝盖小盾牌 + 地面小刺客」的故事讲一遍，替她把「不许跪」变成「换个姿势一样酷」。
        </p>
        <div className="guide-tag">
          家长原则：不说「地上脏不许跪」吓她，而是蹲下来帮她找垫子；出门在包里备一块可折叠小软垫，比讲十遍都管用
        </div>
      </section>

      <div className="section-title">
        <h2>五张图讲故事</h2>
        <span className="hint">边看图 · 边照读 · 一次一张</span>
      </div>

      <div className="cards">
        {LESSONS.map((l) => (
          <article className="glass card open" key={l.img}>
            <div className="card-head" style={{ cursor: 'default' }}>
              <div className="orb-lg" style={{ ['--orb-color' as string]: 'var(--pink-deep)' }}>
                <span>🩷</span>
              </div>
              <div className="card-body">
                <h3 className="card-title">{l.title}</h3>
                <p className="card-guide">{l.point}</p>
              </div>
            </div>
            <ul className="card-steps open-list">
              <li>
                <img
                  src={`${basePath}${l.img}`}
                  alt={l.alt}
                  style={{ width: '100%', borderRadius: 14, display: 'block' }}
                />
              </li>
              <li>
                <strong>照读话术</strong>
                {l.script}
              </li>
            </ul>
          </article>
        ))}
      </div>

      <section className="glass page-block" style={{ marginTop: 8 }}>
        <h3>家长提示</h3>
        <p>
          看图节奏：一次只看一张就够了，讲完带她当场「变一次招」收尾；她正玩得高兴时别硬拉来看，睡前或安静时讲效果最好。
          五张图的故事线：小盾牌 → 小刺客 → 冰凉魔毯 → 变招小骑士 → 护膝三步。
        </p>
        <p style={{ marginTop: 8 }}>
          替代动作比禁止更管用：她要跪 → 先递垫子，再说「小盾牌需要铠甲」。出门常备一块可折叠小坐垫，草地、游乐场、公共场所都用得上；
          深秋冬天地板凉，给她穿厚一点的小裤子，或在游戏区铺爬行垫。如果膝盖反复淤青、她总说膝盖疼、走路姿势变了或疼得不爱动，
          及时看儿科/骨科（排查滑膜炎等问题），别只当成习惯问题。
        </p>
        <div style={{ marginTop: 12, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <Link href="/" className="guide-tag">
            回到今日计划
          </Link>
          <Link href="/nose/" className="guide-tag">
            小鼻子课堂
          </Link>
          <Link href="/mission/" className="guide-tag">
            防诱拐演练任务页
          </Link>
        </div>
      </section>
    </main>
  )
}
