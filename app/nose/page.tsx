import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: '小鼻子课堂' }

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || ''

type NoseLesson = {
  img: string
  alt: string
  title: string
  point: string
  script: string
}

/** 五张教育图 + 家长可照读的话术（心疼与感谢的语气，正确做法收尾） */
const LESSONS: NoseLesson[] = [
  {
    img: '/nose/nose-hurt.jpg',
    alt: '小女孩照镜子抠鼻孔，镜中放大鼻腔内景：手指戳得戴头盔的鼻毛小卫兵东倒西歪、小血管受伤，细菌探头偷笑，黑猫警长举手提醒',
    title: '第 1 图 · 手指别去打扰小鼻子',
    point:
      '鼻孔里有细细的血管和站岗的「鼻毛卫兵」。手指伸进去抠来抠去，会把小血管碰破——鼻子会流血、会疼；破口一开，细菌坏蛋也趁机溜进去捣乱。',
    script:
      '「宝贝，小鼻子天天帮你闻饭菜香、闻花香，多辛苦呀。手指伸进去，会把它细细的血管碰破，鼻子疼了、流血了；细菌小坏蛋还从破口钻进去捣乱。我们跟手指约好：不去打扰小鼻子，好不好？」',
  },
  {
    img: '/nose/nose-guards.jpg',
    alt: '戴粉色头盔的鼻毛小卫兵们有的贴着创可贴、有的眼泪汪汪互相搀扶，细菌坏蛋在门口排队想溜进来，黑猫警长挥手指挥救助',
    title: '第 2 图 · 卫兵辛苦了，我们心疼它',
    point:
      '戴小头盔的「鼻毛卫兵」日夜站岗，帮你挡住灰尘和细菌。手指一抠，卫兵们就被戳得东倒西歪、贴上创可贴、眼泪汪汪——卫兵一倒，细菌就偷笑着溜进来。',
    script:
      '「你看，鼻孔里住着好多鼻毛小卫兵，它们天天帮你挡住灰尘和细菌，站了一整天的岗，多累呀。手指伸进去，就把它们戳疼了，它们委屈得哭了。我们心疼心疼卫兵，别让手指进去捣乱，好不好？」',
  },
  {
    img: '/nose/germs-tummy.jpg',
    alt: '鼻屎画成细菌的小城堡，细菌在里面开派对；小女孩捂着肚子不舒服，黑猫警长用大纸巾把城堡包起来扔进垃圾桶',
    title: '第 3 图 · 细菌的城堡，交给纸巾',
    point:
      '鼻屎裹着灰尘和细菌，一点都不「有营养」。把它吃下去，细菌就排着队溜进肚子里开派对 → 肚子疼、想吐。对城堡最温柔的处理：纸巾包起来，送进垃圾桶。',
    script:
      '「鼻屎是细菌的小城堡，里面住满了坏蛋细菌。吃进肚子，细菌就在你肚子里开派对，小肚子会疼得呜呜叫。我们对身体温柔一点：用纸巾把城堡包起来，轻轻送进垃圾桶，好吗？」',
  },
  {
    img: '/nose/mucus-trap.jpg',
    alt: '金色鼻涕像蜂蜜胶水从上方流下，粘住灰尘小坏蛋和绿色细菌动弹不得；小女孩用纸巾轻轻接住鼻涕，黑猫警长竖大拇指',
    title: '第 4 图 · 鼻涕是小鼻子的魔法胶水',
    point:
      '鼻涕是小鼻子的魔法胶水，把吸进来的灰尘和细菌统统粘住——这是鼻子在保护你呀。连胶水带细菌一起吞下肚，细菌就滑进肚子里开派对 → 肚子疼、想吐。流下来时，用纸巾温柔地接住它。',
    script:
      '「鼻涕是小鼻子的魔法胶水，把灰尘和细菌都粘住啦，它在辛苦保护你呢。要是连胶水带细菌一起吞下肚，细菌就滑进肚子里开派对，小肚子就疼了。流下来的时候，用纸巾轻轻接住它，跟它说声谢谢，好不好？」',
  },
  {
    img: '/nose/nose-care.jpg',
    alt: '三格连环画：纸巾按住一边轻轻擤鼻涕、用过的纸巾包好扔进粉色垃圾桶、水池边搓泡泡洗手，黑猫警长贴小红花',
    title: '第 5 图 · 护鼻三步，谢谢小鼻子',
    point:
      '鼻子不舒服时，温柔三步：① 纸巾轻轻擤（按住一边、擤另一边，不许两边同时使劲）；② 用过的纸巾包好，扔进垃圾桶；③ 洗手搓泡泡。做完三步，就是帮小鼻子舒服起来的小恩人。',
    script:
      '「鼻子不舒服，先拿纸巾轻轻擤——按住一边、擤另一边，轻轻的；用过的纸巾包好，送进垃圾桶；最后把小手洗得香香的。做到这三步，小鼻子会偷偷谢谢你，黑猫警长也给你贴小红花！」',
  },
]

export default function NosePage() {
  return (
    <main>
      <div className="date-row">
        <span className="wd">小鼻子课堂</span>
        <span className="full">护鼻五图 · 话术可照读 · 适合 4 岁</span>
      </div>

      <section
        className="glass page-block"
        style={{
          borderColor: 'rgba(255,45,149,0.28)',
          background: 'linear-gradient(135deg, rgba(255,255,255,0.74), rgba(255,107,157,0.14))',
        }}
      >
        <h3 style={{ color: 'var(--pink-deep)' }}>👃 为什么要开这堂课</h3>
        <p>
          小鼻子是辛苦的小功臣：它每天帮你闻到妈妈做的饭菜香、春天的花香、雨后泥土的味道。
          4 岁左右探索自己的身体很正常，抠鼻孔、吃鼻屎不是「坏」也不是「羞」；只是鼻黏膜又薄又嫩，
          反复抠会弄伤血管、把细菌带进肠胃，还容易在幼儿园被同伴笑话。用「鼻毛卫兵 + 细菌城堡」的故事温柔讲一遍，比反复说教有效。
        </p>
        <div className="guide-tag">
          家长原则：不斥责「恶心」、不当众提醒；发现了就平静递纸巾，把「不许抠」换成「卫兵累了，我们去帮帮它」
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
          看图节奏：一次只看一张就够了，讲完就带她做一遍「正确动作」收尾；她表现出害怕或抵触就先跳过、改天再讲，
          不强迫看完——目标是让她觉得「我在心疼小鼻子」，而不是「我又做错了」。五张图的故事线：手指捣蛋鬼 → 卫兵辛苦 → 细菌城堡 → 魔法胶水 → 护鼻三步。
        </p>
        <p style={{ marginTop: 8 }}>
          替代动作比禁止更管用：手往鼻孔去 → 握拳数 5 下 / 找纸巾 / 找大人抱抱。白天穿开衫太多、空气干燥时鼻子更容易痒，
          可以在卧室放一盆水或用生理盐水喷雾润一润。如果出现频繁流鼻血、单侧鼻塞流血或总说鼻子疼，及时带去看耳鼻喉科
          （排除过敏、鼻炎或鼻腔异物），不要只当成习惯问题。
        </p>
        <div style={{ marginTop: 12, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <Link href="/" className="guide-tag">
            回到今日计划
          </Link>
          <Link href="/knee/" className="guide-tag">
            护膝小课堂
          </Link>
          <Link href="/mission/" className="guide-tag">
            防诱拐演练任务页
          </Link>
        </div>
      </section>
    </main>
  )
}
