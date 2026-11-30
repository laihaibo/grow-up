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

/** 五张教育图 + 家长可照读的话术（危害在前，正确做法收尾） */
const LESSONS: NoseLesson[] = [
  {
    img: '/nose/nose-hurt.jpg',
    alt: '抠鼻孔会让鼻子里的血管受伤、细菌趁机钻进去，黑猫警长提示不可以',
    title: '第 1 图 · 手指是鼻子的「捣蛋鬼」',
    point:
      '鼻孔里有细细的血管和「鼻毛卫兵」。手指抠来抠去，会把卫兵和小血管弄伤 → 流鼻血；伤口一开，绿色细菌坏蛋就趁机钻进去 → 红肿发炎。',
    script:
      '「你看，手指挖鼻孔的时候，鼻子里面的小血管破了，会流血；细菌坏蛋还从破口钻进去捣乱。所以手指不能进鼻孔，它是鼻子的捣蛋鬼。」',
  },
  {
    img: '/nose/nose-guards.jpg',
    alt: '戴小头盔的鼻毛小卫兵被手指戳得东倒西歪、贴着创可贴掉眼泪，细菌趁机溜进来，黑猫警长举手制止',
    title: '第 2 图 · 鼻毛卫兵受伤了',
    point:
      '戴小头盔的「鼻毛卫兵」们本来站得好好的，专门挡住灰尘和细菌。手指一抠，卫兵们被戳得东倒西歪、贴上创可贴、眼泪汪汪——卫兵一倒，细菌坏蛋就偷笑着溜进来。',
    script:
      '「鼻孔里住着好多鼻毛小卫兵，它们帮你挡住坏蛋细菌。手指伸进去，就把小卫兵戳疼了，它们都委屈得哭了。卫兵受伤，细菌就跑进去捣乱。我们不当戳卫兵的捣蛋鬼，好不好？」',
  },
  {
    img: '/nose/germs-tummy.jpg',
    alt: '鼻屎像细菌的城堡，吃下去细菌排队进肚子里开派对，肚子疼；正确做法是纸巾包起来扔垃圾桶',
    title: '第 3 图 · 鼻屎是「细菌的城堡」',
    point:
      '鼻屎裹着灰尘和细菌，一点都不「有营养」。吃下去，细菌排着队进肚子开派对 → 肚子疼、想吐、拉肚子。正确的处理方式只有一个：纸巾包起来，扔进垃圾桶。',
    script:
      '「鼻屎是细菌的城堡，里面住满了坏蛋细菌。吃进肚子里，细菌就在肚子里开派对，小肚子就疼了。鼻涕鼻屎的正确去处：纸巾包起来，扔进垃圾桶。」',
  },
  {
    img: '/nose/mucus-trap.jpg',
    alt: '鼻涕像金色胶水粘住灰尘和细菌，吃下去细菌滑进肚子里开派对；正确做法是纸巾接住扔进垃圾桶',
    title: '第 4 图 · 鼻涕是「粘虫胶水」',
    point:
      '鼻涕是鼻子的魔法胶水，专门粘住吸进来的灰尘和细菌坏蛋。把鼻涕吃下去，等于把粘住的细菌统统送进肚子开派对 → 肚子疼、想吐。鼻涕的正确去处：纸巾接住，扔进垃圾桶。',
    script:
      '「鼻涕是鼻子的粘虫胶水，把灰尘和细菌都粘住啦。要是吃下去，细菌就连人带胶水滑进肚子里开派对，小肚子就疼了。流鼻涕的时候，用纸巾接住、包好、扔进垃圾桶。」',
  },
  {
    img: '/nose/nose-care.jpg',
    alt: '正确三步：纸巾擤鼻涕、扔垃圾桶、洗手，黑猫警长点赞奖励小红花',
    title: '第 5 图 · 护鼻三步，警长点赞',
    point:
      '鼻子痒或有鼻涕时：① 纸巾轻轻擤（按住一边、擤另一边，不许两边同时使劲）；② 用过的纸巾扔进垃圾桶；③ 洗手搓泡泡。做到三步就是鼻子小卫士。',
    script:
      '「鼻子不舒服，先拿纸巾轻轻擤；用过的纸巾扔进垃圾桶；最后把小手洗得香香的。做到这三步，黑猫警长就给你贴小红旗！」',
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
          4 岁左右探索自己的身体很正常，抠鼻孔、吃鼻屎不是「坏」也不是「羞」，但确实会：
          弄伤鼻黏膜反复流鼻血、把细菌带进肠胃引发腹痛腹泻，还容易在幼儿园被同伴笑话。
          用「鼻毛卫兵 + 细菌城堡」的故事讲一遍，比反复说教有效。
        </p>
        <div className="guide-tag">
          家长原则：不斥责「恶心」、不当众提醒；发现了就平静递纸巾，说「卫兵在受伤，我们去救它」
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
          不强迫看完——目标是「卫兵故事」而不是心理负担。五张图的故事线：手指捣蛋鬼 → 卫兵受伤 → 细菌城堡 → 粘虫胶水 → 护鼻三步。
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
          <Link href="/mission/" className="guide-tag">
            防诱拐演练任务页
          </Link>
        </div>
      </section>
    </main>
  )
}
