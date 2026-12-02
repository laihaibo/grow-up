/** 千字文：1000 字、250 组（4 字/组），按通行简化字本顺序。
 *  原文本无重字；简化字归并后 发／云／昆／并 各出现 2 次（周发·身发、云腾·云亭、昆冈·昆池、秦并·并皆），
 *  数据按文本位置存储，注音与小注区分两次出现。
 *  变体取舍按通行儿童读本：律吕调阳、露结为霜、鸣凤在竹、墨悲丝染、岳宗泰岱、梧桐早凋、落叶飘摇、并皆佳妙。
 */

export type QzwItem = {
  char: string
  /** 拼音（含声调） */
  py: string
  /** 常用词，给孩子可感的语境 */
  word: string
  /** 一句话小注（4 岁能懂） */
  note: string
}

export const QIANZIWEN: QzwItem[] = [
  /* 天地玄黄 */
  { char: '天', py: 'tiān', word: '天空', note: '「大」头顶加一横，比大还高' },
  { char: '地', py: 'dì', word: '草地', note: '大地上有土有草' },
  { char: '玄', py: 'xuán', word: '玄色', note: '很深很深的黑' },
  { char: '黄', py: 'huáng', word: '黄色', note: '香蕉和菊花的颜色' },
  /* 宇宙洪荒 */
  { char: '宇', py: 'yǔ', word: '宇宙', note: '屋顶四方，天地间的家' },
  { char: '宙', py: 'zhòu', word: '宇宙', note: '从古到今所有的时间' },
  { char: '洪', py: 'hóng', word: '洪水', note: '好大好大的水' },
  { char: '荒', py: 'huāng', word: '荒野', note: '没人住、长满野草的地' },
  /* 日月盈昃 */
  { char: '日', py: 'rì', word: '日出', note: '太阳中间一道光' },
  { char: '月', py: 'yuè', word: '月亮', note: '弯弯的两瓣月牙' },
  { char: '盈', py: 'yíng', word: '盈满', note: '装得满满的' },
  { char: '昃', py: 'zè', word: '日昃', note: '太阳偏西，快下山了' },
  /* 辰宿列张 */
  { char: '辰', py: 'chén', word: '星辰', note: '天上的星星；也是时辰' },
  { char: '宿', py: 'xiù', word: '星宿', note: '星星一组一组住在一起' },
  { char: '列', py: 'liè', word: '列队', note: '一排一排站整齐' },
  { char: '张', py: 'zhāng', word: '张开', note: '把弓拉满、把网撑开' },
  /* 寒来暑往 */
  { char: '寒', py: 'hán', word: '寒冷', note: '冷得缩手缩脚' },
  { char: '来', py: 'lái', word: '过来', note: '甲骨文像一株麦子，借指过来' },
  { char: '暑', py: 'shǔ', word: '暑假', note: '热得冒汗的日子' },
  { char: '往', py: 'wǎng', word: '往前', note: '朝一个方向走过去' },
  /* 秋收冬藏 */
  { char: '秋', py: 'qiū', word: '秋天', note: '甲骨文像蟋蟀，秋虫叫了' },
  { char: '收', py: 'shōu', word: '收获', note: '把熟了的庄稼收回家' },
  { char: '冬', py: 'dōng', word: '冬天', note: '绳头打结，一年到头了' },
  { char: '藏', py: 'cáng', word: '藏起来', note: '躲起来不被找到' },
  /* 闰余成岁 */
  { char: '闰', py: 'rùn', word: '闰月', note: '日历里多补出来的日子' },
  { char: '余', py: 'yú', word: '多余', note: '剩下的' },
  { char: '成', py: 'chéng', word: '成功', note: '做成了、变好了' },
  { char: '岁', py: 'suì', word: '岁数', note: '过一年长一岁，甲骨文像大斧' },
  /* 律吕调阳 */
  { char: '律', py: 'lǜ', word: '律动', note: '大家都守的规矩' },
  { char: '吕', py: 'lǚ', word: '律吕', note: '两节金属管拼的定音乐器' },
  { char: '调', py: 'tiáo', word: '调音', note: '把声音调得刚刚好' },
  { char: '阳', py: 'yáng', word: '阳光', note: '太阳照过来暖洋洋' },
  /* 云腾致雨 */
  { char: '云', py: 'yún', word: '白云', note: '甲骨文像天上打卷的云' },
  { char: '腾', py: 'téng', word: '腾起', note: '往上飞升' },
  { char: '致', py: 'zhì', word: '送达', note: '送到、带来' },
  { char: '雨', py: 'yǔ', word: '下雨', note: '框里四点是雨滴' },
  /* 露结为霜 */
  { char: '露', py: 'lù', word: '露水', note: '清晨草叶上的小水珠' },
  { char: '结', py: 'jié', word: '结成', note: '凝成一块' },
  { char: '为', py: 'wéi', word: '变成', note: '变成、成为' },
  { char: '霜', py: 'shuāng', word: '霜花', note: '白色冰晶铺在地上' },
  /* 金生丽水 */
  { char: '金', py: 'jīn', word: '金子', note: '土里埋着闪光的金属粒' },
  { char: '生', py: 'shēng', word: '出生', note: '一棵芽从土里冒出来' },
  { char: '丽', py: 'lì', word: '美丽', note: '漂亮好看' },
  { char: '水', py: 'shuǐ', word: '喝水', note: '水流淌出小波纹' },
  /* 玉出昆冈 */
  { char: '玉', py: 'yù', word: '玉石', note: '一串温润的玉石片' },
  { char: '出', py: 'chū', word: '出门', note: '脚从洞口走出来' },
  { char: '昆', py: 'kūn', word: '昆仑山', note: '昆冈是昆仑山，高大的山' },
  { char: '冈', py: 'gāng', word: '山冈', note: '不高的山脊' },
  /* 剑号巨阙 */
  { char: '剑', py: 'jiàn', word: '宝剑', note: '细长的宝剑' },
  { char: '号', py: 'hào', word: '号令', note: '吹号下命令' },
  { char: '巨', py: 'jù', word: '巨大', note: '特别特别大' },
  { char: '阙', py: 'què', word: '宫阙', note: '宫门两边的高台楼' },
  /* 珠称夜光 */
  { char: '珠', py: 'zhū', word: '珍珠', note: '圆圆亮亮的珍珠' },
  { char: '称', py: 'chēng', word: '称赞', note: '夸奖、说好' },
  { char: '夜', py: 'yè', word: '夜晚', note: '天黑了' },
  { char: '光', py: 'guāng', word: '光亮', note: '人顶着火把亮堂堂' },
  /* 果珍李柰 */
  { char: '果', py: 'guǒ', word: '水果', note: '树上结满圆圆的果' },
  { char: '珍', py: 'zhēn', word: '珍贵', note: '特别宝贵' },
  { char: '李', py: 'lǐ', word: '李子', note: '木下结子，李子树' },
  { char: '柰', py: 'nài', word: '柰子', note: '像小苹果的水果' },
  /* 菜重芥姜 */
  { char: '菜', py: 'cài', word: '蔬菜', note: '能吃的青菜' },
  { char: '重', py: 'zhòng', word: '重要', note: '把…看得很重要' },
  { char: '芥', py: 'jiè', word: '芥菜', note: '有点辣的芥菜' },
  { char: '姜', py: 'jiāng', word: '生姜', note: '弯弯的姜块，汤里放一片' },
  /* 海咸河淡 */
  { char: '海', py: 'hǎi', word: '大海', note: '天边好大好大的水' },
  { char: '咸', py: 'xián', word: '咸咸的', note: '海水是咸的' },
  { char: '河', py: 'hé', word: '河流', note: '大河哗啦啦' },
  { char: '淡', py: 'dàn', word: '淡淡的', note: '味道不浓' },
  /* 鳞潜羽翔 */
  { char: '鳞', py: 'lín', word: '鱼鳞', note: '鱼身上一片片的小甲' },
  { char: '潜', py: 'qián', word: '潜水', note: '藏进水底下' },
  { char: '羽', py: 'yǔ', word: '羽毛', note: '小鸟的羽毛' },
  { char: '翔', py: 'xiáng', word: '翱翔', note: '张开翅膀飞' },
  /* 龙师火帝 */
  { char: '龙', py: 'lóng', word: '龙', note: '甲骨文像大口长身的龙' },
  { char: '师', py: 'shī', word: '老师', note: '教你本领的人' },
  { char: '火', py: 'huǒ', word: '小火', note: '火苗噼啪往上蹿' },
  { char: '帝', py: 'dì', word: '帝王', note: '最大的首领' },
  /* 鸟官人皇 */
  { char: '鸟', py: 'niǎo', word: '小鸟', note: '甲骨文像鸟的侧影' },
  { char: '官', py: 'guān', word: '官员', note: '管事做事的人' },
  { char: '人', py: 'rén', word: '大人', note: '两条腿站着的就是人' },
  { char: '皇', py: 'huáng', word: '皇', note: '灯火煌煌的大首领' },
  /* 始制文字 */
  { char: '始', py: 'shǐ', word: '开始', note: '第一步、开头' },
  { char: '制', py: 'zhì', word: '制造', note: '做出来' },
  { char: '文', py: 'wén', word: '文字', note: '甲骨文像身上有花纹的人' },
  { char: '字', py: 'zì', word: '汉字', note: '屋里的孩子，会生字的字' },
  /* 乃服衣裳 */
  { char: '乃', py: 'nǎi', word: '于是', note: '就是、于是' },
  { char: '服', py: 'fú', word: '衣服', note: '穿在身上的' },
  { char: '衣', py: 'yī', word: '上衣', note: '甲骨文画着领子和袖子' },
  { char: '裳', py: 'cháng', word: '衣裳', note: '下身穿的裙裳，古读 cháng' },
  /* 推位让国 */
  { char: '推', py: 'tuī', word: '推门', note: '往外推' },
  { char: '位', py: 'wèi', word: '座位', note: '站的位置' },
  { char: '让', py: 'ràng', word: '让给', note: '让给别人' },
  { char: '国', py: 'guó', word: '国家', note: '甲骨文像用戈守护的疆土' },
  /* 有虞陶唐 */
  { char: '有', py: 'yǒu', word: '有', note: '手里提着肉就是有' },
  { char: '虞', py: 'yú', word: '有虞氏', note: '舜的部落叫有虞' },
  { char: '陶', py: 'táo', word: '陶罐', note: '捏泥烧出陶器' },
  { char: '唐', py: 'táng', word: '唐朝', note: '陶唐氏就是尧' },
  /* 吊民伐罪 */
  { char: '吊', py: 'diào', word: '吊唁', note: '安慰受苦的人' },
  { char: '民', py: 'mín', word: '人民', note: '老百姓' },
  { char: '伐', py: 'fá', word: '讨伐', note: '甲骨文像戈砍向人' },
  { char: '罪', py: 'zuì', word: '罪过', note: '做错的事' },
  /* 周发殷汤 */
  { char: '周', py: 'zhōu', word: '周朝', note: '四面围起来，周全' },
  { char: '发', py: 'fā', word: '出发', note: '周武王名叫姬发，读 fā' },
  { char: '殷', py: 'yīn', word: '殷商', note: '殷商王朝' },
  { char: '汤', py: 'tāng', word: '商汤', note: '商朝开国的王；也指热汤' },
  /* 坐朝问道 */
  { char: '坐', py: 'zuò', word: '坐下', note: '人坐在土台上' },
  { char: '朝', py: 'cháo', word: '朝廷', note: '早晨上朝议事' },
  { char: '问', py: 'wèn', word: '问题', note: '门里开口就是问' },
  { char: '道', py: 'dào', word: '道路', note: '路，也是道理' },
  /* 垂拱平章 */
  { char: '垂', py: 'chuí', word: '垂下', note: '往下挂着' },
  { char: '拱', py: 'gǒng', word: '拱手', note: '双手合起来行礼' },
  { char: '平', py: 'píng', word: '平安', note: '平平的、公平' },
  { char: '章', py: 'zhāng', word: '文章', note: '完整的一段文字' },
  /* 爱育黎首 */
  { char: '爱', py: 'ài', word: '爱护', note: '心疼、喜欢' },
  { char: '育', py: 'yù', word: '养育', note: '培养长大' },
  { char: '黎', py: 'lí', word: '黎明', note: '天刚亮；黎民是百姓' },
  { char: '首', py: 'shǒu', word: '首领', note: '甲骨文像带头发的头' },
  /* 臣伏戎羌 */
  { char: '臣', py: 'chén', word: '大臣', note: '竖目低头的样子' },
  { char: '伏', py: 'fú', word: '伏下', note: '人带着犬趴下' },
  { char: '戎', py: 'róng', word: '戎马', note: '兵器，也指西部部族' },
  { char: '羌', py: 'qiāng', word: '羌人', note: '头戴羊角饰的放羊部族' },
  /* 遐迩一体 */
  { char: '遐', py: 'xiá', word: '遐想', note: '很远很远' },
  { char: '迩', py: 'ěr', word: '迩', note: '近近的' },
  { char: '一', py: 'yī', word: '一个', note: '一个、第一' },
  { char: '体', py: 'tǐ', word: '身体', note: '人是根本' },
  /* 率宾归王 */
  { char: '率', py: 'shuài', word: '率领', note: '带领大家' },
  { char: '宾', py: 'bīn', word: '宾客', note: '屋里来的客人' },
  { char: '归', py: 'guī', word: '回家', note: '甲骨文像回来到家' },
  { char: '王', py: 'wáng', word: '国王', note: '大斧头，最有权力' },
  /* 鸣凤在竹 */
  { char: '鸣', py: 'míng', word: '鸣叫', note: '口加鸟，张嘴叫' },
  { char: '凤', py: 'fèng', word: '凤凰', note: '华美的神鸟' },
  { char: '在', py: 'zài', word: '在', note: '草木长在土地上' },
  { char: '竹', py: 'zhú', word: '竹子', note: '两枝带叶的竹' },
  /* 白驹食场 */
  { char: '白', py: 'bái', word: '白色', note: '米粒的颜色' },
  { char: '驹', py: 'jū', word: '马驹', note: '小马驹' },
  { char: '食', py: 'shí', word: '吃饭', note: '食物送进嘴里' },
  { char: '场', py: 'cháng', word: '场院', note: '打谷晒粮的空地' },
  /* 化被草木 */
  { char: '化', py: 'huà', word: '变化', note: '一正一倒两个人在变' },
  { char: '被', py: 'bèi', word: '被子', note: '盖在身上的' },
  { char: '草', py: 'cǎo', word: '小草', note: '甲骨文像两棵小草' },
  { char: '木', py: 'mù', word: '木头', note: '一棵树，上有枝下有根' },
  /* 赖及万方 */
  { char: '赖', py: 'lài', word: '依赖', note: '依靠、倚仗' },
  { char: '及', py: 'jí', word: '及时', note: '甲骨文像手抓住了人' },
  { char: '万', py: 'wàn', word: '一万', note: '甲骨文像一只大蝎子' },
  { char: '方', py: 'fāng', word: '方向', note: '四四方方的方向' },
  /* 盖此身发 */
  { char: '盖', py: 'gài', word: '盖子', note: '遮盖、盖子' },
  { char: '此', py: 'cǐ', word: '这里', note: '脚站的地方就是这里' },
  { char: '身', py: 'shēn', word: '身体', note: '甲骨文像挺着的大肚子' },
  { char: '发', py: 'fà', word: '头发', note: '头上的发，读 fà' },
  /* 四大五常 */
  { char: '四', py: 'sì', word: '四个', note: '口里分四份' },
  { char: '大', py: 'dà', word: '大小', note: '张开手臂就是大' },
  { char: '五', py: 'wǔ', word: '五个', note: '交错成五' },
  { char: '常', py: 'cháng', word: '常常', note: '恒常不变的' },
  /* 恭惟鞠养 */
  { char: '恭', py: 'gōng', word: '恭敬', note: '认真有礼' },
  { char: '惟', py: 'wéi', word: '惟有', note: '心里想着' },
  { char: '鞠', py: 'jū', word: '鞠养', note: '抚养照顾' },
  { char: '养', py: 'yǎng', word: '养育', note: '喂养长大' },
  /* 岂敢毁伤 */
  { char: '岂', py: 'qǐ', word: '岂敢', note: '哪里敢' },
  { char: '敢', py: 'gǎn', word: '勇敢', note: '大胆去做' },
  { char: '毁', py: 'huǐ', word: '毁坏', note: '弄坏、损伤' },
  { char: '伤', py: 'shāng', word: '受伤', note: '破了疼了' },
  /* 女慕贞洁 */
  { char: '女', py: 'nǚ', word: '女孩', note: '甲骨文像双手交叠跪坐的人' },
  { char: '慕', py: 'mù', word: '羡慕', note: '心里向往' },
  { char: '贞', py: 'zhēn', word: '贞洁', note: '坚定不变的好品行' },
  { char: '洁', py: 'jié', word: '洁白', note: '干干净净' },
  /* 男效才良 */
  { char: '男', py: 'nán', word: '男孩', note: '田加力，田里出力的人' },
  { char: '效', py: 'xiào', word: '效仿', note: '学着做' },
  { char: '才', py: 'cái', word: '才能', note: '本领' },
  { char: '良', py: 'liáng', word: '良好', note: '好、很好' },
  /* 知过必改 */
  { char: '知', py: 'zhī', word: '知道', note: '口加矢，脱口而出' },
  { char: '过', py: 'guò', word: '过错', note: '做错了' },
  { char: '必', py: 'bì', word: '必须', note: '一定要' },
  { char: '改', py: 'gǎi', word: '改正', note: '把错的改对' },
  /* 得能莫忘 */
  { char: '得', py: 'dé', word: '得到', note: '甲骨文像手拿到宝贝' },
  { char: '能', py: 'néng', word: '能够', note: '可以做到' },
  { char: '莫', py: 'mò', word: '莫要', note: '不要；日落草丛中' },
  { char: '忘', py: 'wàng', word: '忘记', note: '心里丢失了' },
  /* 罔谈彼短 */
  { char: '罔', py: 'wǎng', word: '罔', note: '像网，表示不要' },
  { char: '谈', py: 'tán', word: '谈话', note: '说话聊天' },
  { char: '彼', py: 'bǐ', word: '彼此', note: '那个、对方' },
  { char: '短', py: 'duǎn', word: '短处', note: '箭矢不长就是短' },
  /* 靡恃己长 */
  { char: '靡', py: 'mǐ', word: '靡', note: '不、没有' },
  { char: '恃', py: 'shì', word: '恃', note: '依赖、仗着' },
  { char: '己', py: 'jǐ', word: '自己', note: '自己' },
  { char: '长', py: 'cháng', word: '长处', note: '读 cháng；也指长处' },
  /* 信使可覆 */
  { char: '信', py: 'xìn', word: '信任', note: '人言为信' },
  { char: '使', py: 'shǐ', word: '使用', note: '派、让' },
  { char: '可', py: 'kě', word: '可以', note: '可以' },
  { char: '覆', py: 'fù', word: '覆盖', note: '盖住' },
  /* 器欲难量 */
  { char: '器', py: 'qì', word: '器皿', note: '装东西的器物' },
  { char: '欲', py: 'yù', word: '想要', note: '心里想要' },
  { char: '难', py: 'nán', word: '难得', note: '不容易' },
  { char: '量', py: 'liáng', word: '衡量', note: '称一称、估一估' },
  /* 墨悲丝染 */
  { char: '墨', py: 'mò', word: '墨水', note: '写字的墨' },
  { char: '悲', py: 'bēi', word: '悲伤', note: '心里难过' },
  { char: '丝', py: 'sī', word: '蚕丝', note: '甲骨文像两束丝线' },
  { char: '染', py: 'rǎn', word: '染色', note: '染了色就变不回来' },
  /* 诗赞羔羊 */
  { char: '诗', py: 'shī', word: '诗歌', note: '押韵的句子' },
  { char: '赞', py: 'zàn', word: '赞美', note: '夸奖' },
  { char: '羔', py: 'gāo', word: '羔羊', note: '小羊羔' },
  { char: '羊', py: 'yáng', word: '小羊', note: '两只角加山羊胡' },
  /* 景行维贤 */
  { char: '景', py: 'jǐng', word: '景色', note: '阳光照在高楼上' },
  { char: '行', py: 'xíng', word: '行走', note: '十字路口，走路' },
  { char: '维', py: 'wéi', word: '维持', note: '系住、保持' },
  { char: '贤', py: 'xián', word: '贤人', note: '有德有才的人' },
  /* 克念作圣 */
  { char: '克', py: 'kè', word: '克服', note: '能做到、扛得住' },
  { char: '念', py: 'niàn', word: '想念', note: '心里一直想着' },
  { char: '作', py: 'zuò', word: '动手做', note: '人开始做事' },
  { char: '圣', py: 'shèng', word: '圣人', note: '最有智慧的人' },
  /* 德建名立 */
  { char: '德', py: 'dé', word: '品德', note: '心正行直' },
  { char: '建', py: 'jiàn', word: '建设', note: '立起来、盖起来' },
  { char: '名', py: 'míng', word: '名字', note: '天黑看不见，开口报名' },
  { char: '立', py: 'lì', word: '站立', note: '甲骨文像人站在地上' },
  /* 形端表正 */
  { char: '形', py: 'xíng', word: '形状', note: '样子、形状' },
  { char: '端', py: 'duān', word: '端正', note: '站得直直的' },
  { char: '表', py: 'biǎo', word: '外表', note: '外面、表明' },
  { char: '正', py: 'zhèng', word: '正确', note: '一脚站定不歪斜' },
  /* 空谷传声 */
  { char: '空', py: 'kōng', word: '天空', note: '洞里什么都没有' },
  { char: '谷', py: 'gǔ', word: '山谷', note: '甲骨文像水流山谷' },
  { char: '传', py: 'chuán', word: '传递', note: '一个传一个' },
  { char: '声', py: 'shēng', word: '声音', note: '耳朵听见的响动' },
  /* 虚堂习听 */
  { char: '虚', py: 'xū', word: '虚心', note: '空的；虚心才装得下' },
  { char: '堂', py: 'táng', word: '课堂', note: '高高的厅堂' },
  { char: '习', py: 'xí', word: '习惯', note: '甲骨文像小鸟练飞' },
  { char: '听', py: 'tīng', word: '听话', note: '耳朵认真听' },
  /* 祸因恶积 */
  { char: '祸', py: 'huò', word: '祸事', note: '不好的事' },
  { char: '因', py: 'yīn', word: '因为', note: '缘故、原因' },
  { char: '恶', py: 'è', word: '坏行为', note: '心坏了做坏事' },
  { char: '积', py: 'jī', word: '积攒', note: '一点一点攒起来' },
  /* 福缘善庆 */
  { char: '福', py: 'fú', word: '祝福', note: '甲骨文像敬酒祈福' },
  { char: '缘', py: 'yuán', word: '缘故', note: '缘分、缘故' },
  { char: '善', py: 'shàn', word: '善良', note: '好好说话做好事' },
  { char: '庆', py: 'qìng', word: '庆祝', note: '开心地庆祝' },
  /* 尺璧非宝 */
  { char: '尺', py: 'chǐ', word: '尺子', note: '量长短的尺' },
  { char: '璧', py: 'bì', word: '玉璧', note: '中间有孔的圆玉' },
  { char: '非', py: 'fēi', word: '不是', note: '甲骨文像两翅相背' },
  { char: '宝', py: 'bǎo', word: '宝贝', note: '屋里藏着玉和贝' },
  /* 寸阴是竞 */
  { char: '寸', py: 'cùn', word: '寸', note: '手指下一点点长度' },
  { char: '阴', py: 'yīn', word: '阴天', note: '月牙在天边' },
  { char: '是', py: 'shì', word: '是的', note: '日正当头，对' },
  { char: '竞', py: 'jìng', word: '竞赛', note: '你追我赶' },
  /* 资父事君 */
  { char: '资', py: 'zī', word: '资助', note: '拿出东西来供给' },
  { char: '父', py: 'fù', word: '爸爸', note: '手拿石斧的大人' },
  { char: '事', py: 'shì', word: '事情', note: '把事做成' },
  { char: '君', py: 'jūn', word: '君子', note: '发号施令的人' },
  /* 曰严与敬 */
  { char: '曰', py: 'yuē', word: '曰', note: '口里吐出话来说' },
  { char: '严', py: 'yán', word: '严格', note: '严肃认真' },
  { char: '与', py: 'yǔ', word: '和', note: '跟、和' },
  { char: '敬', py: 'jìng', word: '敬爱', note: '认真又尊重' },
  /* 孝当竭力 */
  { char: '孝', py: 'xiào', word: '孝顺', note: '孩子扶着老人' },
  { char: '当', py: 'dāng', word: '应当', note: '应该' },
  { char: '竭', py: 'jié', word: '竭力', note: '用尽全力' },
  { char: '力', py: 'lì', word: '力气', note: '甲骨文像使力的农具' },
  /* 忠则尽命 */
  { char: '忠', py: 'zhōng', word: '忠心', note: '心放在正中间' },
  { char: '则', py: 'zé', word: '规则', note: '规矩、准则' },
  { char: '尽', py: 'jìn', word: '尽力', note: '全部用完' },
  { char: '命', py: 'mìng', word: '生命', note: '口下的命令；生命' },
  /* 临深履薄 */
  { char: '临', py: 'lín', word: '来到', note: '从高处低头看' },
  { char: '深', py: 'shēn', word: '深水', note: '水很深看不见底' },
  { char: '履', py: 'lǚ', word: '履行', note: '穿上鞋走' },
  { char: '薄', py: 'bó', word: '薄纸', note: '很薄、不厚' },
  /* 夙兴温凊 */
  { char: '夙', py: 'sù', word: '夙愿', note: '早早的' },
  { char: '兴', py: 'xīng', word: '兴起', note: '起身、起来' },
  { char: '温', py: 'wēn', word: '温暖', note: '暖洋洋的' },
  { char: '凊', py: 'qìng', word: '凊', note: '两点水加青，凉凉的' },
  /* 似兰斯馨 */
  { char: '似', py: 'sì', word: '相似', note: '像、好像' },
  { char: '兰', py: 'lán', word: '兰花', note: '香香的兰花' },
  { char: '斯', py: 'sī', word: '斯', note: '这、这里' },
  { char: '馨', py: 'xīn', word: '馨香', note: '香气飘得很远' },
  /* 如松之盛 */
  { char: '如', py: 'rú', word: '如果', note: '像' },
  { char: '松', py: 'sōng', word: '松树', note: '松树四季绿油油' },
  { char: '之', py: 'zhī', word: '之', note: '走去的脚；的' },
  { char: '盛', py: 'shèng', word: '茂盛', note: '长得旺' },
  /* 川流不息 */
  { char: '川', py: 'chuān', word: '山川', note: '甲骨文像河两岸流水' },
  { char: '流', py: 'liú', word: '流水', note: '水往前跑' },
  { char: '不', py: 'bù', word: '不要', note: '甲骨文像花萼，借作不' },
  { char: '息', py: 'xī', word: '休息', note: '自己的呼吸；停下' },
  /* 渊澄取映 */
  { char: '渊', py: 'yuān', word: '深渊', note: '深深的水潭' },
  { char: '澄', py: 'chéng', word: '澄清', note: '水清得能见底' },
  { char: '取', py: 'qǔ', word: '取', note: '耳朵加手，拿过来' },
  { char: '映', py: 'yìng', word: '倒映', note: '水面照出影子' },
  /* 容止若思 */
  { char: '容', py: 'róng', word: '容貌', note: '神情、面容' },
  { char: '止', py: 'zhǐ', word: '停止', note: '甲骨文像脚趾，停住' },
  { char: '若', py: 'ruò', word: '若是', note: '像、好像；梳理头发' },
  { char: '思', py: 'sī', word: '思考', note: '脑袋加心，用心想' },
  /* 言辞安定 */
  { char: '言', py: 'yán', word: '说话', note: '舌上加一横，言' },
  { char: '辞', py: 'cí', word: '言辞', note: '词句；告辞' },
  { char: '安', py: 'ān', word: '平安', note: '屋里有女孩就安心' },
  { char: '定', py: 'dìng', word: '安定', note: '定下来不动' },
  /* 笃初诚美 */
  { char: '笃', py: 'dǔ', word: '笃定', note: '稳稳当当' },
  { char: '初', py: 'chū', word: '第一次', note: '裁衣的第一刀' },
  { char: '诚', py: 'chéng', word: '诚实', note: '说话算数' },
  { char: '美', py: 'měi', word: '美丽', note: '甲骨文像大大的羊很美' },
  /* 慎终宜令 */
  { char: '慎', py: 'shèn', word: '慎重', note: '小心认真' },
  { char: '终', py: 'zhōng', word: '终于', note: '丝线打结到头' },
  { char: '宜', py: 'yí', word: '适宜', note: '合适、正好' },
  { char: '令', py: 'lìng', word: '口令', note: '口上发令；美好' },
  /* 荣业所基 */
  { char: '荣', py: 'róng', word: '光荣', note: '草木开满花' },
  { char: '业', py: 'yè', word: '事业', note: '做成的大事' },
  { char: '所', py: 'suǒ', word: '场所', note: '处所；斧头砍的地方' },
  { char: '基', py: 'jī', word: '基础', note: '墙脚地基' },
  /* 籍甚无竟 */
  { char: '籍', py: 'jí', word: '书籍', note: '竹简上记名声' },
  { char: '甚', py: 'shèn', word: '甚至', note: '很、特别' },
  { char: '无', py: 'wú', word: '没有', note: '什么都没有' },
  { char: '竟', py: 'jìng', word: '竟然', note: '乐曲结尾；竟然' },
  /* 学优登仕 */
  { char: '学', py: 'xué', word: '学习', note: '屋里双手学算数' },
  { char: '优', py: 'yōu', word: '优秀', note: '特别好' },
  { char: '登', py: 'dēng', word: '登高', note: '双脚踩台阶上去' },
  { char: '仕', py: 'shì', word: '仕', note: '出去做官做事' },
  /* 摄职从政 */
  { char: '摄', py: 'shè', word: '拍照', note: '拿取、代理' },
  { char: '职', py: 'zhí', word: '职业', note: '分内要做的事' },
  { char: '从', py: 'cóng', word: '跟从', note: '一人跟着一人走' },
  { char: '政', py: 'zhèng', word: '政治', note: '把事管正' },
  /* 存以甘棠 */
  { char: '存', py: 'cún', word: '存放', note: '留着、保存' },
  { char: '以', py: 'yǐ', word: '以后', note: '手提着东西，用' },
  { char: '甘', py: 'gān', word: '甘甜', note: '口里含着甜' },
  { char: '棠', py: 'táng', word: '海棠', note: '棠梨树，甘棠' },
  /* 去而益咏 */
  { char: '去', py: 'qù', word: '回去', note: '人离开洞口走了' },
  { char: '而', py: 'ér', word: '而且', note: '像胡须，而且' },
  { char: '益', py: 'yì', word: '益处', note: '水漫出来，更多' },
  { char: '咏', py: 'yǒng', word: '歌咏', note: '唱着说' },
  /* 乐殊贵贱 */
  { char: '乐', py: 'lè', word: '快乐', note: '甲骨文像乐器，奏乐快乐' },
  { char: '殊', py: 'shū', word: '特殊', note: '不一样' },
  { char: '贵', py: 'guì', word: '贵重', note: '贝多就贵' },
  { char: '贱', py: 'jiàn', word: '贱', note: '贝少就贱' },
  /* 礼别尊卑 */
  { char: '礼', py: 'lǐ', word: '礼貌', note: '敬神前的礼器' },
  { char: '别', py: 'bié', word: '分别', note: '分开、另外' },
  { char: '尊', py: 'zūn', word: '尊敬', note: '双手捧酒器敬奉' },
  { char: '卑', py: 'bēi', word: '谦卑', note: '低下、谦虚' },
  /* 上和下睦 */
  { char: '上', py: 'shàng', word: '上面', note: '高处一横' },
  { char: '和', py: 'hé', word: '和气', note: '禾加口，有饭同吃就和' },
  { char: '下', py: 'xià', word: '下面', note: '低处一横' },
  { char: '睦', py: 'mù', word: '和睦', note: '和睦相处' },
  /* 夫唱妇随 */
  { char: '夫', py: 'fū', word: '夫妻', note: '扎发簪的大人' },
  { char: '唱', py: 'chàng', word: '唱歌', note: '张口歌唱' },
  { char: '妇', py: 'fù', word: '妇女', note: '拿扫帚的人→妇女' },
  { char: '随', py: 'suí', word: '跟随', note: '跟着走' },
  /* 外受傅训 */
  { char: '外', py: 'wài', word: '外面', note: '占卜在外' },
  { char: '受', py: 'shòu', word: '接受', note: '甲骨文像两手交接' },
  { char: '傅', py: 'fù', word: '师傅', note: '教本领的老师' },
  { char: '训', py: 'xùn', word: '训练', note: '教导的话' },
  /* 入奉母仪 */
  { char: '入', py: 'rù', word: '进入', note: '尖尖地进去' },
  { char: '奉', py: 'fèng', word: '奉献', note: '双手恭敬捧着' },
  { char: '母', py: 'mǔ', word: '妈妈', note: '女子加两点，哺育的母亲' },
  { char: '仪', py: 'yí', word: '仪式', note: '站得端端正正' },
  /* 诸姑伯叔 */
  { char: '诸', py: 'zhū', word: '诸位', note: '各个、大家' },
  { char: '姑', py: 'gū', word: '姑姑', note: '爸爸的姐妹' },
  { char: '伯', py: 'bó', word: '大伯', note: '爸爸的哥哥' },
  { char: '叔', py: 'shū', word: '叔叔', note: '爸爸的弟弟' },
  /* 犹子比儿 */
  { char: '犹', py: 'yóu', word: '犹如', note: '像猴子一样灵活' },
  { char: '子', py: 'zǐ', word: '孩子', note: '婴儿挥着小手' },
  { char: '比', py: 'bǐ', word: '比一比', note: '两人并肩靠' },
  { char: '儿', py: 'ér', word: '儿子', note: '娃娃头顶囟门没长好' },
  /* 孔怀兄弟 */
  { char: '孔', py: 'kǒng', word: '孔雀', note: '小小的孔；很' },
  { char: '怀', py: 'huái', word: '怀抱', note: '心里装着' },
  { char: '兄', py: 'xiōng', word: '兄长', note: '张口祷告的哥哥' },
  { char: '弟', py: 'dì', word: '弟弟', note: '缠绕次序在后是弟' },
  /* 同气连枝 */
  { char: '同', py: 'tóng', word: '同学', note: '一口同声' },
  { char: '气', py: 'qì', word: '空气', note: '云气升起来' },
  { char: '连', py: 'lián', word: '连接', note: '车车相连' },
  { char: '枝', py: 'zhī', word: '树枝', note: '树上分出的杈' },
  /* 交友投分 */
  { char: '交', py: 'jiāo', word: '交朋友', note: '两腿交叉' },
  { char: '友', py: 'yǒu', word: '朋友', note: '两只手相握' },
  { char: '投', py: 'tóu', word: '投掷', note: '手把东西抛出去' },
  { char: '分', py: 'fēn', word: '分开', note: '八加刀，分开' },
  /* 切磨箴规 */
  { char: '切', py: 'qiē', word: '切菜', note: '用刀切' },
  { char: '磨', py: 'mó', word: '磨练', note: '石磨反复研磨' },
  { char: '箴', py: 'zhēn', word: '箴言', note: '像针一样提醒的话' },
  { char: '规', py: 'guī', word: '规矩', note: '画圆的规尺' },
  /* 仁慈隐恻 */
  { char: '仁', py: 'rén', word: '仁爱', note: '二人相亲相爱' },
  { char: '慈', py: 'cí', word: '慈爱', note: '心疼孩子' },
  { char: '隐', py: 'yǐn', word: '隐藏', note: '靠着躲起来' },
  { char: '恻', py: 'cè', word: '恻隐', note: '心里疼惜别人' },
  /* 造次弗离 */
  { char: '造', py: 'zào', word: '制造', note: '到、做出来' },
  { char: '次', py: 'cì', word: '次数', note: '第二、次序' },
  { char: '弗', py: 'fú', word: '弗', note: '甲骨文像箭捆起来，不' },
  { char: '离', py: 'lí', word: '离开', note: '分开、离开' },
  /* 节义廉退 */
  { char: '节', py: 'jié', word: '节日', note: '竹节；节日' },
  { char: '义', py: 'yì', word: '正义', note: '公道、义气' },
  { char: '廉', py: 'lián', word: '廉洁', note: '干干净净不贪心' },
  { char: '退', py: 'tuì', word: '退后', note: '脚往后走' },
  /* 颠沛匪亏 */
  { char: '颠', py: 'diān', word: '颠倒', note: '头顶倒下就跌倒' },
  { char: '沛', py: 'pèi', word: '充沛', note: '水流又大又快' },
  { char: '匪', py: 'fěi', word: '匪徒', note: '「非」的借字，不是' },
  { char: '亏', py: 'kuī', word: '亏损', note: '缺了、少了' },
  /* 性静情逸 */
  { char: '性', py: 'xìng', word: '性格', note: '心里生出来的本性' },
  { char: '静', py: 'jìng', word: '安静', note: '青色加争，静下来' },
  { char: '情', py: 'qíng', word: '心情', note: '心里的感觉' },
  { char: '逸', py: 'yì', word: '安逸', note: '兔子跑掉，自在' },
  /* 心动神疲 */
  { char: '心', py: 'xīn', word: '爱心', note: '甲骨文像一颗心脏' },
  { char: '动', py: 'dòng', word: '运动', note: '使劲动起来' },
  { char: '神', py: 'shén', word: '神奇', note: '示加申，奇妙' },
  { char: '疲', py: 'pí', word: '疲惫', note: '累了' },
  /* 守真志满 */
  { char: '守', py: 'shǒu', word: '守护', note: '屋子里看好东西' },
  { char: '真', py: 'zhēn', word: '真的', note: '真心、原样' },
  { char: '志', py: 'zhì', word: '志向', note: '心往哪里去' },
  { char: '满', py: 'mǎn', word: '满满', note: '水装满了' },
  /* 逐物意移 */
  { char: '逐', py: 'zhú', word: '追逐', note: '甲骨文像追小猪' },
  { char: '物', py: 'wù', word: '动物', note: '牛加勿，东西' },
  { char: '意', py: 'yì', word: '意思', note: '心里的声音' },
  { char: '移', py: 'yí', word: '移动', note: '禾苗挪个窝' },
  /* 坚持雅操 */
  { char: '坚', py: 'jiān', word: '坚强', note: '土硬抱得紧' },
  { char: '持', py: 'chí', word: '坚持', note: '手里拿住不放' },
  { char: '雅', py: 'yǎ', word: '优雅', note: '牙加鸟，正鸟为雅' },
  { char: '操', py: 'cāo', word: '体操', note: '心里拿着不动摇' },
  /* 好爵自縻 */
  { char: '好', py: 'hǎo', word: '好看', note: '女子加子，美好' },
  { char: '爵', py: 'jué', word: '爵位', note: '古代三足酒杯；官位' },
  { char: '自', py: 'zì', word: '自己', note: '甲骨文画的是鼻子' },
  { char: '縻', py: 'mí', word: '縻', note: '拴住、系牢' },
  /* 都邑华夏 */
  { char: '都', py: 'dū', word: '首都', note: '大城市' },
  { char: '邑', py: 'yì', word: '都邑', note: '甲骨文像人围着城' },
  { char: '华', py: 'huá', word: '华夏', note: '像花开的样子' },
  { char: '夏', py: 'xià', word: '华夏', note: '大大的中国；夏天' },
  /* 东西二京 */
  { char: '东', py: 'dōng', word: '东西', note: '太阳升上树梢是东方' },
  { char: '西', py: 'xī', word: '西瓜', note: '鸟窝→西方' },
  { char: '二', py: 'èr', word: '两个', note: '一加一' },
  { char: '京', py: 'jīng', word: '北京', note: '高台上筑高楼' },
  /* 背邙面洛 */
  { char: '背', py: 'bèi', word: '背后', note: '月加背，背后' },
  { char: '邙', py: 'máng', word: '邙山', note: '北邙山在洛阳城北' },
  { char: '面', py: 'miàn', word: '脸面', note: '圆圆的一张脸' },
  { char: '洛', py: 'luò', word: '洛阳', note: '洛水边的城' },
  /* 浮渭据泾 */
  { char: '浮', py: 'fú', word: '浮起来', note: '漂在水面上' },
  { char: '渭', py: 'wèi', word: '渭河', note: '渭河，黄河支流' },
  { char: '据', py: 'jù', word: '根据', note: '手靠着、依据' },
  { char: '泾', py: 'jīng', word: '泾河', note: '泾河' },
  /* 宫殿盘郁 */
  { char: '宫', py: 'gōng', word: '宫殿', note: '甲骨文像相连的房屋' },
  { char: '殿', py: 'diàn', word: '大殿', note: '高大的殿堂' },
  { char: '盘', py: 'pán', word: '盘子', note: '圆圆的器皿' },
  { char: '郁', py: 'yù', word: '郁郁葱葱', note: '草木繁茂' },
  /* 楼观飞惊 */
  { char: '楼', py: 'lóu', word: '楼房', note: '多层的木楼' },
  { char: '观', py: 'guān', word: '观察', note: '登上楼台看远处' },
  { char: '飞', py: 'fēi', word: '飞翔', note: '鸟儿张开翅膀飞' },
  { char: '惊', py: 'jīng', word: '惊奇', note: '心里吓一跳' },
  /* 图写禽兽 */
  { char: '图', py: 'tú', word: '图画', note: '画出的一张图' },
  { char: '写', py: 'xiě', word: '写字', note: '描画、写' },
  { char: '禽', py: 'qín', word: '家禽', note: '长毛的鸟兽总称' },
  { char: '兽', py: 'shòu', word: '野兽', note: '带犬打猎的对象' },
  /* 画彩仙灵 */
  { char: '画', py: 'huà', word: '画画', note: '手执笔描绘天地' },
  { char: '彩', py: 'cǎi', word: '彩色', note: '花纹色彩' },
  { char: '仙', py: 'xiān', word: '仙子', note: '人住上山就成了仙' },
  { char: '灵', py: 'líng', word: '灵巧', note: '拿玉祈雨→灵验' },
  /* 丙舍傍启 */
  { char: '丙', py: 'bǐng', word: '丙', note: '第三位的丙' },
  { char: '舍', py: 'shè', word: '房舍', note: '住的房子' },
  { char: '傍', py: 'bàng', word: '旁边', note: '靠着、挨着' },
  { char: '启', py: 'qǐ', word: '开启', note: '开门' },
  /* 甲帐对楹 */
  { char: '甲', py: 'jiǎ', word: '第一', note: '铠甲；第一' },
  { char: '帐', py: 'zhàng', word: '帐篷', note: '布做的帐篷' },
  { char: '对', py: 'duì', word: '对面', note: '两个面对面' },
  { char: '楹', py: 'yíng', word: '楹柱', note: '堂前的大柱子' },
  /* 肆筵设席 */
  { char: '肆', py: 'sì', word: '肆', note: '摆开、铺陈' },
  { char: '筵', py: 'yán', word: '筵席', note: '铺在地上的竹垫' },
  { char: '设', py: 'shè', word: '设计', note: '摆放好' },
  { char: '席', py: 'xí', word: '座席', note: '草编的垫子' },
  /* 鼓瑟吹笙 */
  { char: '鼓', py: 'gǔ', word: '打鼓', note: '拿鼓槌敲鼓' },
  { char: '瑟', py: 'sè', word: '瑟', note: '弹拨的大琴' },
  { char: '吹', py: 'chuī', word: '吹泡泡', note: '口里吹气' },
  { char: '笙', py: 'shēng', word: '笙', note: '一捆竹管做的乐器' },
  /* 升阶纳陛 */
  { char: '升', py: 'shēng', word: '升高', note: '一级级往上去' },
  { char: '阶', py: 'jiē', word: '台阶', note: '一级一级的台阶' },
  { char: '纳', py: 'nà', word: '接纳', note: '接进来' },
  { char: '陛', py: 'bì', word: '陛下', note: '宫殿的高台阶' },
  /* 弁转疑星 */
  { char: '弁', py: 'biàn', word: '弁', note: '古代的一种帽子' },
  { char: '转', py: 'zhuǎn', word: '转圈', note: '车轮骨转起来' },
  { char: '疑', py: 'yí', word: '疑问', note: '拿不准' },
  { char: '星', py: 'xīng', word: '星星', note: '天上发光的星' },
  /* 右通广内 */
  { char: '右', py: 'yòu', word: '右边', note: '右手这一边' },
  { char: '通', py: 'tōng', word: '通过', note: '走得通' },
  { char: '广', py: 'guǎng', word: '宽广', note: '屋子宽敞' },
  { char: '内', py: 'nèi', word: '里面', note: '里头' },
  /* 左达承明 */
  { char: '左', py: 'zuǒ', word: '左边', note: '左手这一边' },
  { char: '达', py: 'dá', word: '到达', note: '走到了' },
  { char: '承', py: 'chéng', word: '承接', note: '双手捧接' },
  { char: '明', py: 'míng', word: '明亮', note: '日加月，亮' },
  /* 既集坟典 */
  { char: '既', py: 'jì', word: '既然', note: '吃完饭回头看' },
  { char: '集', py: 'jí', word: '集合', note: '鸟落在树上' },
  { char: '坟', py: 'fén', word: '三坟', note: '上古的大书' },
  { char: '典', py: 'diǎn', word: '经典', note: '郑重摆着的大册子' },
  /* 亦聚群英 */
  { char: '亦', py: 'yì', word: '亦', note: '也' },
  { char: '聚', py: 'jù', word: '聚集', note: '一堆人聚拢' },
  { char: '群', py: 'qún', word: '羊群', note: '好多羊在一起' },
  { char: '英', py: 'yīng', word: '英雄', note: '草中开的花，最精华' },
  /* 杜稿钟隶 */
  { char: '杜', py: 'dù', word: '杜鹃', note: '杜树；堵住' },
  { char: '稿', py: 'gǎo', word: '稿子', note: '秸秆；文章草稿' },
  { char: '钟', py: 'zhōng', word: '钟声', note: '金属大钟' },
  { char: '隶', py: 'lì', word: '隶书', note: '跟随；隶书字体' },
  /* 漆书壁经 */
  { char: '漆', py: 'qī', word: '油漆', note: '树汁做的涂料' },
  { char: '书', py: 'shū', word: '图书', note: '手执笔在写' },
  { char: '壁', py: 'bì', word: '墙壁', note: '土墙' },
  { char: '经', py: 'jīng', word: '经书', note: '织布的竖线→经典' },
  /* 府罗将相 */
  { char: '府', py: 'fǔ', word: '官府', note: '收藏文书的地方' },
  { char: '罗', py: 'luó', word: '罗列', note: '网罗、排开' },
  { char: '将', py: 'jiàng', word: '将军', note: '带兵的大将' },
  { char: '相', py: 'xiàng', word: '丞相', note: '手搭树上远看；丞相' },
  /* 路侠槐卿 */
  { char: '路', py: 'lù', word: '马路', note: '脚走出来的路' },
  { char: '侠', py: 'xiá', word: '大侠', note: '见义勇为的人' },
  { char: '槐', py: 'huái', word: '槐树', note: '官署前种的大槐树' },
  { char: '卿', py: 'qīng', word: '公卿', note: '朝廷的大官' },
  /* 户封八县 */
  { char: '户', py: 'hù', word: '户口', note: '单扇的门' },
  { char: '封', py: 'fēng', word: '封赏', note: '栽树划出地界' },
  { char: '八', py: 'bā', word: '八个', note: '分开成八' },
  { char: '县', py: 'xiàn', word: '县城', note: '行政区划' },
  /* 家给千兵 */
  { char: '家', py: 'jiā', word: '家', note: '屋里有豕（猪）就是家' },
  { char: '给', py: 'jǐ', word: '供给', note: '充足、供应，读 jǐ' },
  { char: '千', py: 'qiān', word: '一千', note: '人上加一横' },
  { char: '兵', py: 'bīng', word: '士兵', note: '双手举着斧子' },
  /* 高冠陪辇 */
  { char: '高', py: 'gāo', word: '高山', note: '高高的楼台' },
  { char: '冠', py: 'guān', word: '帽子', note: '手把帽子戴头上' },
  { char: '陪', py: 'péi', word: '陪伴', note: '陪在一旁' },
  { char: '辇', py: 'niǎn', word: '辇车', note: '人拉的车' },
  /* 驱毂振缨 */
  { char: '驱', py: 'qū', word: '驱赶', note: '挥鞭赶马' },
  { char: '毂', py: 'gǔ', word: '车毂', note: '车轮中心的圆木' },
  { char: '振', py: 'zhèn', word: '振动', note: '手一抖动起来' },
  { char: '缨', py: 'yīng', word: '红缨', note: '系下巴的帽带' },
  /* 世禄侈富 */
  { char: '世', py: 'shì', word: '世界', note: '三十年为一世' },
  { char: '禄', py: 'lù', word: '俸禄', note: '官家的俸钱' },
  { char: '侈', py: 'chǐ', word: '奢侈', note: '用得太多太浪费' },
  { char: '富', py: 'fù', word: '富有', note: '屋里酒坛满满的' },
  /* 车驾肥轻 */
  { char: '车', py: 'chē', word: '汽车', note: '甲骨文像车轮车厢' },
  { char: '驾', py: 'jià', word: '驾车', note: '马拉车' },
  { char: '肥', py: 'féi', word: '肥胖', note: '月半多肉，胖' },
  { char: '轻', py: 'qīng', word: '轻轻', note: '小小巧巧不重' },
  /* 策功茂实 */
  { char: '策', py: 'cè', word: '策略', note: '竹鞭赶马；谋划' },
  { char: '功', py: 'gōng', word: '功夫', note: '用力做成大事' },
  { char: '茂', py: 'mào', word: '茂盛', note: '草木长得旺' },
  { char: '实', py: 'shí', word: '果实', note: '屋里有货真富裕' },
  /* 勒碑刻铭 */
  { char: '勒', py: 'lè', word: '勒', note: '马缰勒住；雕刻' },
  { char: '碑', py: 'bēi', word: '石碑', note: '刻字的大石头' },
  { char: '刻', py: 'kè', word: '刻画', note: '用刀刻' },
  { char: '铭', py: 'míng', word: '铭记', note: '在金属上刻字记功' },
  /* 磻溪伊尹 */
  { char: '磻', py: 'pán', word: '磻溪', note: '姜太公钓鱼的溪水' },
  { char: '溪', py: 'xī', word: '小溪', note: '山里的小河' },
  { char: '伊', py: 'yī', word: '伊尹', note: '伊水；伊尹是贤相' },
  { char: '尹', py: 'yǐn', word: '伊尹', note: '手握权杖治理' },
  /* 佐时阿衡 */
  { char: '佐', py: 'zuǒ', word: '辅佐', note: '手在一旁帮忙' },
  { char: '时', py: 'shí', word: '时间', note: '太阳走的时刻' },
  { char: '阿', py: 'ē', word: '阿衡', note: '官名，这里读 ē' },
  { char: '衡', py: 'héng', word: '平衡', note: '秤杆，保持平衡' },
  /* 奄宅曲阜 */
  { char: '奄', py: 'yǎn', word: '奄', note: '覆盖下来' },
  { char: '宅', py: 'zhái', word: '住宅', note: '住的地方' },
  { char: '曲', py: 'qū', word: '歌曲', note: '弯弯曲曲' },
  { char: '阜', py: 'fù', word: '曲阜', note: '土山；曲阜是孔子家乡' },
  /* 微旦孰营 */
  { char: '微', py: 'wēi', word: '微笑', note: '小小的、细小' },
  { char: '旦', py: 'dàn', word: '元旦', note: '太阳从地平线升起' },
  { char: '孰', py: 'shú', word: '孰', note: '「熟」的借字，谁' },
  { char: '营', py: 'yíng', word: '经营', note: '围起来营造' },
  /* 桓公匡合 */
  { char: '桓', py: 'huán', word: '桓公', note: '齐桓公' },
  { char: '公', py: 'gōng', word: '公园', note: '公平；大家共有的' },
  { char: '匡', py: 'kuāng', word: '匡正', note: '用筐纠正→匡扶' },
  { char: '合', py: 'hé', word: '合作', note: '口闭起来；聚合' },
  /* 济弱扶倾 */
  { char: '济', py: 'jì', word: '济水', note: '渡水；帮助' },
  { char: '弱', py: 'ruò', word: '弱小', note: '两张弓都不有力' },
  { char: '扶', py: 'fú', word: '扶助', note: '手扶住人' },
  { char: '倾', py: 'qīng', word: '倾斜', note: '人歪了要倒' },
  /* 绮回汉惠 */
  { char: '绮', py: 'qǐ', word: '绮丽', note: '有花纹的丝织品' },
  { char: '回', py: 'huí', word: '回家', note: '大圈回旋，转回去' },
  { char: '汉', py: 'hàn', word: '汉水', note: '大河；汉朝' },
  { char: '惠', py: 'huì', word: '恩惠', note: '心细又仁慈' },
  /* 说感武丁 */
  { char: '说', py: 'yuè', word: '傅说', note: '傅说，读 yuè；说话读 shuō' },
  { char: '感', py: 'gǎn', word: '感动', note: '心被触动' },
  { char: '武', py: 'wǔ', word: '武术', note: '脚步加戈，出征' },
  { char: '丁', py: 'dīng', word: '丁', note: '竹钉；人丁' },
  /* 俊乂密勿 */
  { char: '俊', py: 'jùn', word: '俊俏', note: '特别出众' },
  { char: '乂', py: 'yì', word: '俊乂', note: '治理；指贤才' },
  { char: '密', py: 'mì', word: '茂密', note: '山里安静细密' },
  { char: '勿', py: 'wù', word: '勿', note: '旗子飘；不要' },
  /* 多士寔宁 */
  { char: '多', py: 'duō', word: '很多', note: '两块肉叠起来，多' },
  { char: '士', py: 'shì', word: '士兵', note: '士兵；读书人' },
  { char: '寔', py: 'shí', word: '寔', note: '同「实」，实在' },
  { char: '宁', py: 'níng', word: '安宁', note: '屋里有饭就安心' },
  /* 晋楚更霸 */
  { char: '晋', py: 'jìn', word: '晋国', note: '晋国，春秋大国' },
  { char: '楚', py: 'chǔ', word: '楚国', note: '荆条丛丛的楚国' },
  { char: '更', py: 'gēng', word: '更换', note: '更换、轮流' },
  { char: '霸', py: 'bà', word: '霸主', note: '威风的首领' },
  /* 赵魏困横 */
  { char: '赵', py: 'zhào', word: '赵国', note: '赵国' },
  { char: '魏', py: 'wèi', word: '魏国', note: '魏国' },
  { char: '困', py: 'kùn', word: '困难', note: '树长在围里出不来' },
  { char: '横', py: 'héng', word: '横着', note: '左右横着' },
  /* 假途灭虢 */
  { char: '假', py: 'jiǎ', word: '假装', note: '借来的、不是真的' },
  { char: '途', py: 'tú', word: '途中', note: '路' },
  { char: '灭', py: 'miè', word: '灭火', note: '把火压熄' },
  { char: '虢', py: 'guó', word: '虢国', note: '周朝的诸侯国' },
  /* 践土会盟 */
  { char: '践', py: 'jiàn', word: '实践', note: '脚踩上去' },
  { char: '土', py: 'tǔ', word: '泥土', note: '地上一横是土' },
  { char: '会', py: 'huì', word: '开会', note: '盖子合上，会合' },
  { char: '盟', py: 'méng', word: '盟誓', note: '皿中血誓，结盟' },
  /* 何遵约法 */
  { char: '何', py: 'hé', word: '什么', note: '人扛锄头去问' },
  { char: '遵', py: 'zūn', word: '遵守', note: '沿着路走' },
  { char: '约', py: 'yuē', word: '约定', note: '绳子缠束→约定' },
  { char: '法', py: 'fǎ', word: '办法', note: '像水一样平的法' },
  /* 韩弊烦刑 */
  { char: '韩', py: 'hán', word: '韩国', note: '战国七雄之一' },
  { char: '弊', py: 'bì', word: '弊端', note: '弄坏、坏处' },
  { char: '烦', py: 'fán', word: '烦心', note: '发烧头疼，烦' },
  { char: '刑', py: 'xíng', word: '刑罚', note: '刀加罚' },
  /* 起翦颇牧 */
  { char: '起', py: 'qǐ', word: '起床', note: '人起步走' },
  { char: '翦', py: 'jiǎn', word: '王翦', note: '剪羽；战国名将王翦' },
  { char: '颇', py: 'pō', word: '偏颇', note: '偏；廉颇' },
  { char: '牧', py: 'mù', word: '放牧', note: '手拿鞭赶牛；李牧' },
  /* 用军最精 */
  { char: '用', py: 'yòng', word: '用处', note: '甲骨文像木桶，用' },
  { char: '军', py: 'jūn', word: '军队', note: '车围成军营' },
  { char: '最', py: 'zuì', word: '最', note: '禾最饱满' },
  { char: '精', py: 'jīng', word: '精彩', note: '挑出最亮的好米' },
  /* 宣威沙漠 */
  { char: '宣', py: 'xuān', word: '宣布', note: '屋里传出声音' },
  { char: '威', py: 'wēi', word: '威风', note: '大斧一立有威' },
  { char: '沙', py: 'shā', word: '沙子', note: '水边的细沙' },
  { char: '漠', py: 'mò', word: '沙漠', note: '大漠沙海' },
  /* 驰誉丹青 */
  { char: '驰', py: 'chí', word: '奔驰', note: '马儿快跑' },
  { char: '誉', py: 'yù', word: '荣誉', note: '大家夸奖' },
  { char: '丹', py: 'dān', word: '丹青', note: '朱砂的红色' },
  { char: '青', py: 'qīng', word: '青色', note: '草木初生的颜色' },
  /* 九州禹迹 */
  { char: '九', py: 'jiǔ', word: '九个', note: '九，最大的阳数' },
  { char: '州', py: 'zhōu', word: '九州', note: '水中陆地→州' },
  { char: '禹', py: 'yǔ', word: '大禹', note: '治水的大禹' },
  { char: '迹', py: 'jì', word: '足迹', note: '走过的脚印' },
  /* 百郡秦并 */
  { char: '百', py: 'bǎi', word: '一百', note: '一加白，一百' },
  { char: '郡', py: 'jùn', word: '郡城', note: '行政区域' },
  { char: '秦', py: 'qín', word: '秦朝', note: '秦国、秦朝' },
  { char: '并', py: 'bìng', word: '合并', note: '这里指吞并' },
  /* 岳宗泰岱 */
  { char: '岳', py: 'yuè', word: '山岳', note: '高大的山' },
  { char: '宗', py: 'zōng', word: '祖宗', note: '屋里供祖宗牌位' },
  { char: '泰', py: 'tài', word: '泰山', note: '又大又安' },
  { char: '岱', py: 'dài', word: '岱山', note: '岱就是泰山' },
  /* 禅主云亭 */
  { char: '禅', py: 'shàn', word: '封禅', note: '祭天大典，读 shàn' },
  { char: '主', py: 'zhǔ', word: '主人', note: '灯芯是灯火的主' },
  { char: '云', py: 'yún', word: '云亭', note: '云云、亭亭两座山' },
  { char: '亭', py: 'tíng', word: '亭子', note: '有顶的歇脚处' },
  /* 雁门紫塞 */
  { char: '雁', py: 'yàn', word: '大雁', note: '排成人字南飞' },
  { char: '门', py: 'mén', word: '大门', note: '双扇的门' },
  { char: '紫', py: 'zǐ', word: '紫色', note: '紫草染出的颜色' },
  { char: '塞', py: 'sài', word: '边塞', note: '边关，读 sài' },
  /* 鸡田赤城 */
  { char: '鸡', py: 'jī', word: '小鸡', note: '被拴住的鸟→鸡' },
  { char: '田', py: 'tián', word: '田野', note: '方块稻田分四块' },
  { char: '赤', py: 'chì', word: '赤色', note: '大火的红色' },
  { char: '城', py: 'chéng', word: '城市', note: '用戈守卫的地方' },
  /* 昆池碣石 */
  { char: '昆', py: 'kūn', word: '昆明池', note: '这里指昆明池' },
  { char: '池', py: 'chí', word: '水池', note: '一汪池水' },
  { char: '碣', py: 'jié', word: '碣石', note: '圆顶石碑；碣石山' },
  { char: '石', py: 'shí', word: '石头', note: '山崖下的一块石头' },
  /* 钜野洞庭 */
  { char: '钜', py: 'jù', word: '钜野', note: '钜野泽，古代大湖' },
  { char: '野', py: 'yě', word: '田野', note: '土上有林是野' },
  { char: '洞', py: 'dòng', word: '山洞', note: '快通的水道' },
  { char: '庭', py: 'tíng', word: '庭院', note: '厅堂前的空地' },
  /* 旷远绵邈 */
  { char: '旷', py: 'kuàng', word: '空旷', note: '开阔、旷远' },
  { char: '远', py: 'yuǎn', word: '远方', note: '甲骨文像人走远路' },
  { char: '绵', py: 'mián', word: '海绵', note: '丝绵一样软而长' },
  { char: '邈', py: 'miǎo', word: '邈远', note: '遥远' },
  /* 岩岫杳冥 */
  { char: '岩', py: 'yán', word: '岩石', note: '山上的大石头' },
  { char: '岫', py: 'xiù', word: '山岫', note: '山洞、山峰' },
  { char: '杳', py: 'yǎo', word: '杳', note: '太阳落在树下，幽暗' },
  { char: '冥', py: 'míng', word: '冥想', note: '幽暗深远' },
  /* 治本于农 */
  { char: '治', py: 'zhì', word: '治理', note: '治水把事管好' },
  { char: '本', py: 'běn', word: '根本', note: '树根是本' },
  { char: '于', py: 'yú', word: '于是', note: '气往前走，在于' },
  { char: '农', py: 'nóng', word: '农民', note: '在田间干活的人' },
  /* 务兹稼穑 */
  { char: '务', py: 'wù', word: '任务', note: '努力做事' },
  { char: '兹', py: 'zī', word: '兹', note: '这个、这里' },
  { char: '稼', py: 'jià', word: '庄稼', note: '田里种谷子' },
  { char: '穑', py: 'sè', word: '稼穑', note: '收割谷物' },
  /* 俶载南亩 */
  { char: '俶', py: 'chù', word: '俶载', note: '开始耕作' },
  { char: '载', py: 'zài', word: '载', note: '耕种；装载读 zài' },
  { char: '南', py: 'nán', word: '南方', note: '太阳晒多的一面' },
  { char: '亩', py: 'mǔ', word: '田亩', note: '一块块田地' },
  /* 我艺黍稷 */
  { char: '我', py: 'wǒ', word: '我们', note: '甲骨文像带齿的兵器' },
  { char: '艺', py: 'yì', word: '文艺', note: '双手种苗，技艺' },
  { char: '黍', py: 'shǔ', word: '黍子', note: '黄米，能酿酒' },
  { char: '稷', py: 'jì', word: '稷', note: '小米，谷神' },
  /* 税熟贡新 */
  { char: '税', py: 'shuì', word: '纳税', note: '收谷子作税' },
  { char: '熟', py: 'shú', word: '熟了', note: '饭做熟了' },
  { char: '贡', py: 'gòng', word: '贡献', note: '把好东西送上去' },
  { char: '新', py: 'xīn', word: '新的', note: '斧头砍柴，新柴' },
  /* 劝赏黜陟 */
  { char: '劝', py: 'quàn', word: '劝说', note: '劝勉、鼓励' },
  { char: '赏', py: 'shǎng', word: '欣赏', note: '奖赏' },
  { char: '黜', py: 'chù', word: '黜退', note: '退掉、降职' },
  { char: '陟', py: 'zhì', word: '陟', note: '登高升级' },
  /* 孟轲敦素 */
  { char: '孟', py: 'mèng', word: '孟', note: '兄弟中最大的；孟子' },
  { char: '轲', py: 'kē', word: '孟轲', note: '孟子名叫孟轲' },
  { char: '敦', py: 'dūn', word: '敦厚', note: '厚道老实' },
  { char: '素', py: 'sù', word: '素雅', note: '没染色的白绢，朴素' },
  /* 史鱼秉直 */
  { char: '史', py: 'shǐ', word: '历史', note: '手持简册记事' },
  { char: '鱼', py: 'yú', word: '小鱼', note: '头身尾，真像鱼' },
  { char: '秉', py: 'bǐng', word: '秉持', note: '手里抓着禾' },
  { char: '直', py: 'zhí', word: '直', note: '十目看着，不歪' },
  /* 庶几中庸 */
  { char: '庶', py: 'shù', word: '庶几', note: '众多' },
  { char: '几', py: 'jǐ', word: '几乎', note: '小桌几；几乎' },
  { char: '中', py: 'zhōng', word: '中间', note: '旗杆立在正中' },
  { char: '庸', py: 'yōng', word: '中庸', note: '平常不变的道理' },
  /* 劳谦谨敕 */
  { char: '劳', py: 'láo', word: '劳动', note: '用力干活' },
  { char: '谦', py: 'qiān', word: '谦虚', note: '说话虚心不吹牛' },
  { char: '谨', py: 'jǐn', word: '谨慎', note: '小心认真' },
  { char: '敕', py: 'chì', word: '敕', note: '整饬、告诫' },
  /* 聆音察理 */
  { char: '聆', py: 'líng', word: '聆听', note: '侧着耳朵细听' },
  { char: '音', py: 'yīn', word: '音乐', note: '舌上加一横的声音' },
  { char: '察', py: 'chá', word: '观察', note: '仔细看' },
  { char: '理', py: 'lǐ', word: '道理', note: '顺着玉的纹理治玉' },
  /* 鉴貌辨色 */
  { char: '鉴', py: 'jiàn', word: '借鉴', note: '大水盆照影→镜子' },
  { char: '貌', py: 'mào', word: '面貌', note: '人的相貌' },
  { char: '辨', py: 'biàn', word: '分辨', note: '两部分分开看清' },
  { char: '色', py: 'sè', word: '颜色', note: '人脸上的气色' },
  /* 贻厥嘉猷 */
  { char: '贻', py: 'yí', word: '贻', note: '赠送、留给' },
  { char: '厥', py: 'jué', word: '厥', note: '他的、他们的' },
  { char: '嘉', py: 'jiā', word: '嘉奖', note: '鼓乐赞美' },
  { char: '猷', py: 'yóu', word: '嘉猷', note: '好谋划' },
  /* 勉其祗植 */
  { char: '勉', py: 'miǎn', word: '勉励', note: '加把劲' },
  { char: '其', py: 'qí', word: '其中', note: '他的、那个' },
  { char: '祗', py: 'zhī', word: '祗', note: '恭恭敬敬' },
  { char: '植', py: 'zhí', word: '植树', note: '种树立身' },
  /* 省躬讥诫 */
  { char: '省', py: 'xǐng', word: '反省', note: '看看自己，读 xǐng' },
  { char: '躬', py: 'gōng', word: '鞠躬', note: '身子弯下来' },
  { char: '讥', py: 'jī', word: '讥讽', note: '察看；讥笑' },
  { char: '诫', py: 'jiè', word: '告诫', note: '提醒警告' },
  /* 宠增抗极 */
  { char: '宠', py: 'chǒng', word: '宠爱', note: '屋里供着龙，宠' },
  { char: '增', py: 'zēng', word: '增加', note: '土堆越加越高' },
  { char: '抗', py: 'kàng', word: '抵抗', note: '抵住、顶到头' },
  { char: '极', py: 'jí', word: '极点', note: '屋顶最高的横木' },
  /* 殆辱近耻 */
  { char: '殆', py: 'dài', word: '危险', note: '差不多要坏事' },
  { char: '辱', py: 'rǔ', word: '屈辱', note: '被欺负、丢脸' },
  { char: '近', py: 'jìn', word: '近处', note: '距离小' },
  { char: '耻', py: 'chǐ', word: '羞耻', note: '羞得耳朵发红' },
  /* 林皋幸即 */
  { char: '林', py: 'lín', word: '树林', note: '两棵树成林' },
  { char: '皋', py: 'gāo', word: '江皋', note: '水边的高地' },
  { char: '幸', py: 'xìng', word: '幸运', note: '大吉、幸好' },
  { char: '即', py: 'jí', word: '立即', note: '走近食物就吃' },
  /* 两疏见机 */
  { char: '两', py: 'liǎng', word: '两个', note: '一对、一双' },
  { char: '疏', py: 'shū', word: '疏通', note: '通导；疏广疏受是叔侄' },
  { char: '见', py: 'jiàn', word: '看见', note: '人加眼睛' },
  { char: '机', py: 'jī', word: '机器', note: '弩机，关键时机' },
  /* 解组谁逼 */
  { char: '解', py: 'jiě', word: '解开', note: '用刀分牛角' },
  { char: '组', py: 'zǔ', word: '小组', note: '丝绳系印；官印' },
  { char: '谁', py: 'shuí', word: '谁', note: '开口问是谁' },
  { char: '逼', py: 'bī', word: '逼近', note: '越走越近' },
  /* 索居闲处 */
  { char: '索', py: 'suǒ', word: '绳子', note: '屋里搓绳，独居' },
  { char: '居', py: 'jū', word: '居住', note: '人待的地方' },
  { char: '闲', py: 'xián', word: '休闲', note: '门里看月亮，悠闲' },
  { char: '处', py: 'chù', word: '到处', note: '住处；到处' },
  /* 沉默寂寥 */
  { char: '沉', py: 'chén', word: '沉下去', note: '掉进水里往下沉' },
  { char: '默', py: 'mò', word: '沉默', note: '黑犬不叫，不出声' },
  { char: '寂', py: 'jì', word: '寂静', note: '屋里安安静静' },
  { char: '寥', py: 'liáo', word: '寥落', note: '屋里空空的' },
  /* 求古寻论 */
  { char: '求', py: 'qiú', word: '请求', note: '皮衣保暖→寻求' },
  { char: '古', py: 'gǔ', word: '古老', note: '十口相传的老事' },
  { char: '寻', py: 'xún', word: '寻找', note: '量了又量，找' },
  { char: '论', py: 'lùn', word: '讨论', note: '讲道理' },
  /* 散虑逍遥 */
  { char: '散', py: 'sàn', word: '散步', note: '分散开' },
  { char: '虑', py: 'lǜ', word: '考虑', note: '心里想得周全' },
  { char: '逍', py: 'xiāo', word: '逍遥', note: '走走停停真自在' },
  { char: '遥', py: 'yáo', word: '遥远', note: '远远地走' },
  /* 欣奏累遣 */
  { char: '欣', py: 'xīn', word: '欣喜', note: '开开心心' },
  { char: '奏', py: 'zòu', word: '演奏', note: '双手捧花献上' },
  { char: '累', py: 'lěi', word: '积累', note: '田里堆土成累' },
  { char: '遣', py: 'qiǎn', word: '派遣', note: '派走、放下' },
  /* 戚谢欢招 */
  { char: '戚', py: 'qī', word: '亲戚', note: '原是斧子；亲戚' },
  { char: '谢', py: 'xiè', word: '感谢', note: '辞谢、凋谢' },
  { char: '欢', py: 'huān', word: '欢乐', note: '大家开心' },
  { char: '招', py: 'zhāo', word: '招手', note: '手来相招' },
  /* 渠荷的历 */
  { char: '渠', py: 'qú', word: '水渠', note: '引水的沟' },
  { char: '荷', py: 'hé', word: '荷花', note: '荷叶荷花' },
  { char: '的', py: 'dì', word: '的历', note: '明亮，读 dì' },
  { char: '历', py: 'lì', word: '日历', note: '经过、经历' },
  /* 园莽抽条 */
  { char: '园', py: 'yuán', word: '花园', note: '围起来种花木' },
  { char: '莽', py: 'mǎng', word: '草莽', note: '草长得密密' },
  { char: '抽', py: 'chōu', word: '抽出', note: '抽出新芽' },
  { char: '条', py: 'tiáo', word: '枝条', note: '细长的枝条' },
  /* 枇杷晚翠 */
  { char: '枇', py: 'pí', word: '枇杷', note: '枇杷树' },
  { char: '杷', py: 'pá', word: '枇杷', note: '枇杷果' },
  { char: '晚', py: 'wǎn', word: '晚上', note: '日落得晚了' },
  { char: '翠', py: 'cuì', word: '翠绿', note: '翠鸟羽毛的绿' },
  /* 梧桐早凋 */
  { char: '梧', py: 'wú', word: '梧桐', note: '梧桐树' },
  { char: '桐', py: 'tóng', word: '梧桐', note: '桐木做琴' },
  { char: '早', py: 'zǎo', word: '早上', note: '日在上面，早' },
  { char: '凋', py: 'diāo', word: '凋谢', note: '草木枯落' },
  /* 陈根委翳 */
  { char: '陈', py: 'chén', word: '陈列', note: '摆出来' },
  { char: '根', py: 'gēn', word: '树根', note: '草木的根' },
  { char: '委', py: 'wěi', word: '委', note: '禾苗弯下来' },
  { char: '翳', py: 'yì', word: '遮翳', note: '遮住、枯萎' },
  /* 落叶飘摇 */
  { char: '落', py: 'luò', word: '落叶', note: '叶子掉下来' },
  { char: '叶', py: 'yè', word: '叶子', note: '树叶' },
  { char: '飘', py: 'piāo', word: '飘起来', note: '风一吹飘起来' },
  { char: '摇', py: 'yáo', word: '摇动', note: '摆来摆去' },
  /* 游鹍独运 */
  { char: '游', py: 'yóu', word: '游泳', note: '水边举旗游玩' },
  { char: '鹍', py: 'kūn', word: '鹍', note: '大鹏鸟' },
  { char: '独', py: 'dú', word: '独自', note: '一只狗→单独' },
  { char: '运', py: 'yùn', word: '运动', note: '云走、运转' },
  /* 凌摩绛霄 */
  { char: '凌', py: 'líng', word: '凌空', note: '冰面高出→凌驾' },
  { char: '摩', py: 'mó', word: '摩擦', note: '手在屋里摩擦' },
  { char: '绛', py: 'jiàng', word: '绛紫', note: '深红色' },
  { char: '霄', py: 'xiāo', word: '云霄', note: '高高天空' },
  /* 耽读玩市 */
  { char: '耽', py: 'dān', word: '耽', note: '沉下来，沉浸' },
  { char: '读', py: 'dú', word: '读书', note: '看着书念出来' },
  { char: '玩', py: 'wán', word: '玩具', note: '手里把玩' },
  { char: '市', py: 'shì', word: '超市', note: '买卖东西的地方' },
  /* 寓目囊箱 */
  { char: '寓', py: 'yù', word: '公寓', note: '屋下住着→寄住' },
  { char: '目', py: 'mù', word: '目光', note: '甲骨文画一只眼睛' },
  { char: '囊', py: 'náng', word: '口袋', note: '装东西的大口袋' },
  { char: '箱', py: 'xiāng', word: '箱子', note: '竹箱子' },
  /* 易輶攸畏 */
  { char: '易', py: 'yì', word: '容易', note: '日出 interchange→容易' },
  { char: '輶', py: 'yóu', word: '輶车', note: '轻便的小车' },
  { char: '攸', py: 'yōu', word: '攸', note: '水流平稳，所' },
  { char: '畏', py: 'wèi', word: '敬畏', note: '戴甲而跪，敬畏' },
  /* 属耳垣墙 */
  { char: '属', py: 'zhǔ', word: '属于', note: '这里读 zhǔ，专注' },
  { char: '耳', py: 'ěr', word: '耳朵', note: '甲骨文画一只耳朵' },
  { char: '垣', py: 'yuán', word: '墙垣', note: '矮墙' },
  { char: '墙', py: 'qiáng', word: '墙壁', note: '隔开的高墙' },
  /* 具膳餐饭 */
  { char: '具', py: 'jù', word: '工具', note: '双手捧着备好' },
  { char: '膳', py: 'shàn', word: '膳食', note: '准备的饭食' },
  { char: '餐', py: 'cān', word: '吃饭', note: '顿顿吃饭' },
  { char: '饭', py: 'fàn', word: '米饭', note: '端碗吃饭' },
  /* 适口充肠 */
  { char: '适', py: 'shì', word: '合适', note: '走对路正合适' },
  { char: '口', py: 'kǒu', word: '开口', note: '方方一张嘴' },
  { char: '充', py: 'chōng', word: '充满', note: '装得满满的' },
  { char: '肠', py: 'cháng', word: '肠子', note: '肚子里弯弯的肠' },
  /* 饱饫烹宰 */
  { char: '饱', py: 'bǎo', word: '吃饱', note: '肚里食物满满' },
  { char: '饫', py: 'yù', word: '饫', note: '吃得太饱' },
  { char: '烹', py: 'pēng', word: '烹调', note: '烧火煮饭' },
  { char: '宰', py: 'zǎi', word: '宰', note: '在屋里做事；主管' },
  /* 饥厌糟糠 */
  { char: '饥', py: 'jī', word: '饥饿', note: '肚子饿' },
  { char: '厌', py: 'yàn', word: '满足', note: '吃腻了→满足' },
  { char: '糟', py: 'zāo', word: '糟糕', note: '酿酒剩下的渣' },
  { char: '糠', py: 'kāng', word: '米糠', note: '谷子的外壳' },
  /* 亲戚故旧 */
  { char: '亲', py: 'qīn', word: '亲人', note: '亲近的人' },
  { char: '戚', py: 'qī', word: '亲戚', note: '斧形→亲戚' },
  { char: '故', py: 'gù', word: '故事', note: '老朋友、从前的事' },
  { char: '旧', py: 'jiù', word: '旧', note: '鸟窝→老地方' },
  /* 老少异粮 */
  { char: '老', py: 'lǎo', word: '老人', note: '弯腰驼背的长发人' },
  { char: '少', py: 'shào', word: '年少', note: '一撇是小小的' },
  { char: '异', py: 'yì', word: '不同', note: '不一样' },
  { char: '粮', py: 'liáng', word: '粮食', note: '量好的谷米' },
  /* 妾御绩纺 */
  { char: '妾', py: 'qiè', word: '妾', note: '有罪的女子' },
  { char: '御', py: 'yù', word: '驾驭', note: '迎着做事；驾车' },
  { char: '绩', py: 'jì', word: '成绩', note: '搓麻成线' },
  { char: '纺', py: 'fǎng', word: '纺线', note: '把线纺成布' },
  /* 侍巾帷房 */
  { char: '侍', py: 'shì', word: '侍候', note: '在旁伺候' },
  { char: '巾', py: 'jīn', word: '毛巾', note: '一块擦手布' },
  { char: '帷', py: 'wéi', word: '帷帐', note: '围在四周的布' },
  { char: '房', py: 'fáng', word: '房子', note: '侧屋、房间' },
  /* 纨扇圆洁 */
  { char: '纨', py: 'wán', word: '纨扇', note: '细白的绢' },
  { char: '扇', py: 'shàn', word: '扇子', note: '羽毛做扇，扇风' },
  { char: '圆', py: 'yuán', word: '圆形', note: '圆圆一圈' },
  { char: '洁', py: 'jié', word: '洁白', note: '干干净净' },
  /* 银烛炜煌 */
  { char: '银', py: 'yín', word: '银色', note: '白亮的金属' },
  { char: '烛', py: 'zhú', word: '蜡烛', note: '火虫照明' },
  { char: '炜', py: 'wěi', word: '炜', note: '火光明亮' },
  { char: '煌', py: 'huáng', word: '辉煌', note: '火光煌煌' },
  /* 昼眠夕寐 */
  { char: '昼', py: 'zhòu', word: '白昼', note: '太阳在手的白天' },
  { char: '眠', py: 'mián', word: '睡眠', note: '闭上眼睛睡' },
  { char: '夕', py: 'xī', word: '夕阳', note: '半边月亮是傍晚' },
  { char: '寐', py: 'mèi', word: '入寐', note: '屋里睡着了' },
  /* 蓝笋象床 */
  { char: '蓝', py: 'lán', word: '蓝天', note: '蓝草染出的颜色' },
  { char: '笋', py: 'sǔn', word: '竹笋', note: '竹子的小芽' },
  { char: '象', py: 'xiàng', word: '大象', note: '甲骨文画一头大象' },
  { char: '床', py: 'chuáng', word: '床', note: '靠墙安放睡具' },
  /* 弦歌酒宴 */
  { char: '弦', py: 'xián', word: '琴弦', note: '弓上细线→琴弦' },
  { char: '歌', py: 'gē', word: '唱歌', note: '唱出来的诗' },
  { char: '酒', py: 'jiǔ', word: '喝酒', note: '酒坛里飘香' },
  { char: '宴', py: 'yàn', word: '宴席', note: '屋里请客' },
  /* 接杯举觞 */
  { char: '接', py: 'jiē', word: '接着', note: '手把手相接' },
  { char: '杯', py: 'bēi', word: '水杯', note: '盛水的杯子' },
  { char: '举', py: 'jǔ', word: '举手', note: '手往上抬' },
  { char: '觞', py: 'shāng', word: '觞', note: '古代的酒杯' },
  /* 矫手顿足 */
  { char: '矫', py: 'jiǎo', word: '矫正', note: '抬手把箭摆正' },
  { char: '手', py: 'shǒu', word: '小手', note: '五根手指头' },
  { char: '顿', py: 'dùn', word: '停顿', note: '脚跺地，停一下' },
  { char: '足', py: 'zú', word: '足球', note: '下面是脚趾头' },
  /* 悦豫且康 */
  { char: '悦', py: 'yuè', word: '喜悦', note: '心里乐开了' },
  { char: '豫', py: 'yù', word: '犹预', note: '大象慢悠悠，安闲' },
  { char: '且', py: 'qiě', word: '而且', note: '而且、并且' },
  { char: '康', py: 'kāng', word: '健康', note: '平平安安' },
  /* 嫡后嗣续 */
  { char: '嫡', py: 'dí', word: '嫡亲', note: '正房生的子女' },
  { char: '后', py: 'hòu', word: '后面', note: '落在后面' },
  { char: '嗣', py: 'sì', word: '嗣', note: '继承家业' },
  { char: '续', py: 'xù', word: '继续', note: '接下去' },
  /* 祭祀烝尝 */
  { char: '祭', py: 'jì', word: '祭祖', note: '手捧肉在祭台前' },
  { char: '祀', py: 'sì', word: '祭祀', note: '祭祀祖先' },
  { char: '烝', py: 'zhēng', word: '烝尝', note: '冬祭叫烝' },
  { char: '尝', py: 'cháng', word: '尝一尝', note: '秋祭叫尝；用嘴试' },
  /* 稽颡再拜 */
  { char: '稽', py: 'qǐ', word: '稽首', note: '叩头，读 qǐ' },
  { char: '颡', py: 'sǎng', word: '颡', note: '额头' },
  { char: '再', py: 'zài', word: '再来', note: '又一次' },
  { char: '拜', py: 'bài', word: '拜年', note: '双手下拜' },
  /* 悚惧恐惶 */
  { char: '悚', py: 'sǒng', word: '悚然', note: '心里一紧' },
  { char: '惧', py: 'jù', word: '惧怕', note: '心里害怕' },
  { char: '恐', py: 'kǒng', word: '恐龙', note: '心里慌怕' },
  { char: '惶', py: 'huáng', word: '惶恐', note: '心慌不安' },
  /* 笺牒简要 */
  { char: '笺', py: 'jiān', word: '信笺', note: '写小字的竹片' },
  { char: '牒', py: 'dié', word: '牒', note: '木片做的文书' },
  { char: '简', py: 'jiǎn', word: '简单', note: '竹简，简单' },
  { char: '要', py: 'yào', word: '重要', note: '重要；要点' },
  /* 顾答审详 */
  { char: '顾', py: 'gù', word: '照顾', note: '回头看' },
  { char: '答', py: 'dá', word: '回答', note: '开口回应' },
  { char: '审', py: 'shěn', word: '审题', note: '屋下细细看' },
  { char: '详', py: 'xiáng', word: '详细', note: '说得周全' },
  /* 骸垢想浴 */
  { char: '骸', py: 'hái', word: '身骸', note: '骨头' },
  { char: '垢', py: 'gòu', word: '污垢', note: '身上的脏东西' },
  { char: '想', py: 'xiǎng', word: '想念', note: '心里想着样子' },
  { char: '浴', py: 'yù', word: '沐浴', note: '人在盆里洗澡' },
  /* 执热愿凉 */
  { char: '执', py: 'zhí', word: '执行', note: '甲骨文像人被铐住' },
  { char: '热', py: 'rè', word: '热水', note: '手举火把，热' },
  { char: '愿', py: 'yuàn', word: '心愿', note: '心里的愿望' },
  { char: '凉', py: 'liáng', word: '凉凉', note: '水太凉了' },
  /* 驴骡犊特 */
  { char: '驴', py: 'lǘ', word: '毛驴', note: '长耳朵的马' },
  { char: '骡', py: 'luó', word: '骡子', note: '马和驴生的' },
  { char: '犊', py: 'dú', word: '牛犊', note: '小牛' },
  { char: '特', py: 'tè', word: '特别', note: '原是公牛，特别' },
  /* 骇跃超骧 */
  { char: '骇', py: 'hài', word: '惊骇', note: '马受惊了' },
  { char: '跃', py: 'yuè', word: '跳跃', note: '脚一蹦跳起来' },
  { char: '超', py: 'chāo', word: '超越', note: '跑步超过' },
  { char: '骧', py: 'xiāng', word: '骧', note: '马昂首奔跑' },
  /* 诛斩贼盗 */
  { char: '诛', py: 'zhū', word: '诛', note: '责罚罪行' },
  { char: '斩', py: 'zhǎn', word: '斩断', note: '车裂之刑→斩' },
  { char: '贼', py: 'zéi', word: '贼', note: '毁坏东西的坏人' },
  { char: '盗', py: 'dào', word: '盗贼', note: '偷东西的人' },
  /* 捕获叛亡 */
  { char: '捕', py: 'bǔ', word: '捕捉', note: '手把人捉住' },
  { char: '获', py: 'huò', word: '收获', note: '打猎捉到' },
  { char: '叛', py: 'pàn', word: '叛变', note: '反着来' },
  { char: '亡', py: 'wáng', word: '逃亡', note: '甲骨文像人躲藏' },
  /* 布射僚丸 */
  { char: '布', py: 'bù', word: '布料', note: '织出的布' },
  { char: '射', py: 'shè', word: '射击', note: '身体拉弓放箭' },
  { char: '僚', py: 'liáo', word: '宜僚', note: '楚人宜僚会弄丸' },
  { char: '丸', py: 'wán', word: '弹丸', note: '小圆球' },
  /* 嵇琴阮啸 */
  { char: '嵇', py: 'jī', word: '嵇康', note: '竹林名士嵇康' },
  { char: '琴', py: 'qín', word: '弹琴', note: '古琴' },
  { char: '阮', py: 'ruǎn', word: '阮籍', note: '竹林名士阮籍' },
  { char: '啸', py: 'xiào', word: '长啸', note: '撮口发出长声' },
  /* 恬笔伦纸 */
  { char: '恬', py: 'tián', word: '恬静', note: '心里安静' },
  { char: '笔', py: 'bǐ', word: '毛笔', note: '手拿竹管写字' },
  { char: '伦', py: 'lún', word: '蔡伦', note: '蔡伦造纸；辈分' },
  { char: '纸', py: 'zhǐ', word: '纸张', note: '写画的纸' },
  /* 钧巧任钓 */
  { char: '钧', py: 'jūn', word: '钧', note: '三十斤为钧；马钧' },
  { char: '巧', py: 'qiǎo', word: '巧妙', note: '手艺灵巧' },
  { char: '任', py: 'rén', word: '任公子', note: '这里指任公子，读 rén' },
  { char: '钓', py: 'diào', word: '钓鱼', note: '拿竿钓鱼' },
  /* 释纷利俗 */
  { char: '释', py: 'shì', word: '解释', note: '解开、放下' },
  { char: '纷', py: 'fēn', word: '纷乱', note: '乱丝一团' },
  { char: '利', py: 'lì', word: '锋利', note: '禾加刀，割得快' },
  { char: '俗', py: 'sú', word: '风俗', note: '大家习惯的做法' },
  /* 并皆佳妙 */
  { char: '并', py: 'bìng', word: '并', note: '这里指全都、一并' },
  { char: '皆', py: 'jiē', word: '皆是', note: '都是' },
  { char: '佳', py: 'jiā', word: '最佳', note: '又好又美' },
  { char: '妙', py: 'miào', word: '奇妙', note: '妙极了' },
  /* 毛施淑姿 */
  { char: '毛', py: 'máo', word: '毛笔', note: '毛发、毛' },
  { char: '施', py: 'shī', word: '施展', note: '施行；西施' },
  { char: '淑', py: 'shū', word: '淑女', note: '温柔又美好' },
  { char: '姿', py: 'zī', word: '姿势', note: '姿态' },
  /* 工颦妍笑 */
  { char: '工', py: 'gōng', word: '工人', note: '拿着工具做工' },
  { char: '颦', py: 'pín', word: '颦', note: '皱眉头' },
  { char: '妍', py: 'yán', word: '妍丽', note: '美丽' },
  { char: '笑', py: 'xiào', word: '大笑', note: '笑起来眼睛弯弯' },
  /* 年矢每催 */
  { char: '年', py: 'nián', word: '过年', note: '人背着成熟的禾' },
  { char: '矢', py: 'shǐ', word: '飞矢', note: '箭' },
  { char: '每', py: 'měi', word: '每天', note: '每、每一' },
  { char: '催', py: 'cuī', word: '催促', note: '催着快些' },
  /* 曦晖朗曜 */
  { char: '曦', py: 'xī', word: '晨曦', note: '清晨的阳光' },
  { char: '晖', py: 'huī', word: '光辉', note: '太阳的光' },
  { char: '朗', py: 'lǎng', word: '晴朗', note: '月亮明亮' },
  { char: '曜', py: 'yào', word: '曜', note: '日光照耀' },
  /* 璇玑悬斡 */
  { char: '璇', py: 'xuán', word: '璇玑', note: '美玉；北斗星名' },
  { char: '玑', py: 'jī', word: '玑', note: '不圆的珍珠' },
  { char: '悬', py: 'xuán', word: '悬挂', note: '系着吊起来' },
  { char: '斡', py: 'wò', word: '斡旋', note: '转动' },
  /* 晦魄环照 */
  { char: '晦', py: 'huì', word: '晦日', note: '月尽，农历月末' },
  { char: '魄', py: 'pò', word: '月魄', note: '月亮不发光的部分' },
  { char: '环', py: 'huán', word: '圆环', note: '绕一圈' },
  { char: '照', py: 'zhào', word: '照亮', note: '火光照过来' },
  /* 指薪修祜 */
  { char: '指', py: 'zhǐ', word: '手指', note: '手加旨，指出' },
  { char: '薪', py: 'xīn', word: '柴薪', note: '柴火' },
  { char: '修', py: 'xiū', word: '修好', note: '修理、修养' },
  { char: '祜', py: 'hù', word: '福祜', note: '大福气' },
  /* 永绥吉劭 */
  { char: '永', py: 'yǒng', word: '永远', note: '水流长长久久' },
  { char: '绥', py: 'suí', word: '绥', note: '安抚、安好' },
  { char: '吉', py: 'jí', word: '吉祥', note: '士放祭台，吉' },
  { char: '劭', py: 'shào', word: '劭', note: '美好' },
  /* 矩步引领 */
  { char: '矩', py: 'jǔ', word: '规矩', note: '画方的曲尺' },
  { char: '步', py: 'bù', word: '跑步', note: '两只脚一前一后' },
  { char: '引', py: 'yǐn', word: '引导', note: '张开弓，引' },
  { char: '领', py: 'lǐng', word: '领子', note: '衣领；带领' },
  /* 俯仰廊庙 */
  { char: '俯', py: 'fǔ', word: '俯下', note: '低头向下' },
  { char: '仰', py: 'yǎng', word: '仰望', note: '抬头向上看' },
  { char: '廊', py: 'láng', word: '走廊', note: '长长的走廊' },
  { char: '庙', py: 'miào', word: '庙宇', note: '供奉祖先的殿堂' },
  /* 束带矜庄 */
  { char: '束', py: 'shù', word: '束缚', note: '绳子把木捆起来' },
  { char: '带', py: 'dài', word: '腰带', note: '束在腰上的带子' },
  { char: '矜', py: 'jīn', word: '矜持', note: '自重、郑重' },
  { char: '庄', py: 'zhuāng', word: '村庄', note: '庄稼；庄重' },
  /* 徘徊瞻眺 */
  { char: '徘', py: 'pái', word: '徘徊', note: '走来走去' },
  { char: '徊', py: 'huái', word: '徘徊', note: '来回地走' },
  { char: '瞻', py: 'zhān', word: '瞻望', note: '认真往前看' },
  { char: '眺', py: 'tiào', word: '眺望', note: '站高处望远处' },
  /* 孤陋寡闻 */
  { char: '孤', py: 'gū', word: '孤单', note: '小小的一个' },
  { char: '陋', py: 'lòu', word: '简陋', note: '窄小不周' },
  { char: '寡', py: 'guǎ', word: '寡', note: '屋下少人，少' },
  { char: '闻', py: 'wén', word: '新闻', note: '耳朵听见的消息' },
  /* 愚蒙等诮 */
  { char: '愚', py: 'yú', word: '愚公', note: '心里想得直，不懂变通' },
  { char: '蒙', py: 'méng', word: '蒙蒙细雨', note: '草盖住眼睛，不明白' },
  { char: '等', py: 'děng', word: '等待', note: '竹简整齐排列' },
  { char: '诮', py: 'qiào', word: '讥诮', note: '被笑话' },
  /* 谓语助者 */
  { char: '谓', py: 'wèi', word: '所谓', note: '开口评说' },
  { char: '语', py: 'yǔ', word: '语言', note: '说的话' },
  { char: '助', py: 'zhù', word: '帮助', note: '且加力，帮一把' },
  { char: '者', py: 'zhě', word: '者', note: '的人、的东西' },
  /* 焉哉乎也 */
  { char: '焉', py: 'yān', word: '焉', note: '文言里的助词' },
  { char: '哉', py: 'zāi', word: '哉', note: '文言感叹词' },
  { char: '乎', py: 'hū', word: '几乎', note: '文言的问句气' },
  { char: '也', py: 'yě', word: '也许', note: '文言的句尾字' },
]
