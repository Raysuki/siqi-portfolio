// 作品内容和外部链接。每组图片按文件名、说明排列。
const categories = ['全部','影像创作','视觉设计','游戏设计','AI 产品','品牌策划','广告投放','摄影作品'];
const projects = [
{
 id:'canva', name:'让创意游出天际', cat:1, type:'AI 实景合成视频', cover:'whale', page:5,
 link:['小红书观看原片','https://xhslink.com/o/5QasPqCdez2'],
 summary:'为 Canva 可画企业赛题创作的广告短片。镜头从人物身边游过的小鱼开始，逐渐展开一个漂浮着鲸和水母的想象世界。',
 panels:[
 ['实拍与合成','人物采用实拍，鱼群、水母、鲸和音乐由 AI 生成。两组镜头分别展现人物反应和想象中的场景。',['whale|鲸与水母','fish|实拍人物与鱼群合成'],'第 17 届大广赛国家优秀奖'],
 ['作品发布','2025 年 6 月完成创作，发布于小红书个人账号 Raysuki。',['canva|小红书作品截图']]
 ]
},
{
 id:'quixote',name:'堂吉诃德的旅途',cat:3,type:'AI 叙事绘画冒险游戏',cover:'windmill',page:9,
 repo:'don-quixote-journey-webgl',
 link:['在 PlayKit 试玩','https://space.playkit.ai/games/don-quixote-journey'],
 summary:'我在清华大学 Agentland Fortnight Agent 游戏开发工作坊用两周独立完成了这款游戏的 WebGL 试玩版。玩家不用点选对话选项，只要画出一件物品，就能改变骑士接下来的旅程。',
 panels:[
 ['从手绘到剧情','玩家用画笔给堂吉诃德送去一件物品。本地模型识别画作，输出物品标签和置信度。AI 根据当前章节的目标和骑士的精神值（SAN），决定他看到的是眼前的实物，还是幻想中的东西。',['books|故事开场','sketch|玩家画出一颗星','study|识别画作','windmill|推进到新的故事节点']],
 ['三种结局','我用精神值和章节进度共同控制剧情。同一幅画在不同状态下会触发不同的台词和行动，最终走向清醒、疯狂或继续旅途三种结局。',['knight|角色形象','workshop|清华大学 Agentland Fortnight Agent 游戏开发工作坊 Vol. 6'],'工作坊优秀作品奖']
 ]
},
{
 id:'shining',name:'《以闪亮之名》',cat:6,type:'游戏广告投放与数据分析',cover:'life',point:'50% 43%',page:4,
 role:'祖龙娱乐 · 发行组 · 游戏广告发行实习生',period:'2026.06 – 2026.11',
 summary:'我负责《以闪亮之名》国服投放日报，参与巨量引擎自投和 B 站代理投放管理。除了分析账户数据，我也参与广告搭建、创意提案、素材审核和版本更新时的广告设计。',
 analysis:[
  ['国服四端投放日报','每天在 BI 中核对 iOS、安卓、鸿蒙和 PC 四端的广告消耗与新增用户数，跟踪获客成本（CPA）、付费率和 7 日广告投入回报率（ROI7）。我将各端的投放量和回收表现与目标对照，汇总成日报，供团队调整预算时参考。'],
  ['巨量引擎自投','我在指导下使用创量和巨量引擎搭建广告，核对应用包、优化目标、排除人群和监测配置，选择投放账号并推送素材。广告上线后，我跟踪消耗、CPA 和付费表现，协助团队调整出价、启停素材。'],
  ['B 站代理投放','排查账户波动时，我先按日期和投放端定位异常，再看各代理商如何分配预算。例如，两家代理商的获客成本有差异时，我会先核对双方优化的是首次付费还是每次付费，再在同一目标下比较素材形式、上线时间和付费表现。']
 ],
 panels:[
  ['跨渠道素材分析','2026 年 7 月 20 日至 24 日，我复盘了当年 1 月在今日头条、广点通和小红书投放的素材。每个平台选取消耗最高的 15 条，逐条记录玩法卖点、内容形式和对应版本，结合数据分析各渠道的内容偏好。',[]],
  ['素材筛选与投放潜力判断','我把单条素材的 CPA、首日付费率和回收表现与渠道整体水平对照。投放不足一周时，先看累计回收。投放满两周后，再结合 7 日 ROI 和累计 ROI 评估。对于消耗还不高、付费表现较好的新素材，我会保留在候选清单中，供下一轮投放测试。',[]],
  ['达人与用户投稿的审核和授权','我从抖音筛选近期表现较好的达人作品，跟进审核和投放授权。在小红书初审时，我会检查内容是否涉及敏感信息、活动是否已过期。B 站用户投稿和商单通过审核后，我与代理商核对授权状态，并把广告搭建、审核和授权步骤整理成操作文档。',[]],
  ['版本更新与 KOOK 广告设计','我用新版本的主视觉制作了 7 个广告位的素材。客户端开屏和专题页保留角色、套装与活动信息，服务器横幅突出角色和版本标题。全站顶部横幅高度有限，我重新安排了标题和角色的位置，让文字缩小后依然清晰。',['kook|KOOK 任务中心、客户端开屏、服务器中控台、服务器横幅、私信推送、全站顶部横幅和专题页']],
  ['海外广告创意提案','每周参加海外广告创意会，提出创意方案，并和团队一起投票选出进入制作的方向。',[]]
 ]
},
{
 id:'model',name:'人物、校园场景与自行车',cat:2,type:'三维建模与 3D 打印',cover:'model',point:'50% 43%',page:6,
 summary:'用 Blender 完成人物、物品和场景的基础建模。人物练习从头部灰模开始，逐步细化五官，再为表情调整添加控制器。',
 panels:[
 ['面部结构与绑定','先看眉骨、鼻梁、嘴唇和下颌的体块关系。添加材质后，分别检查眼周、嘴角和下巴的控制器位置。',['sculpt|基础灰模','model|材质与面部控制器'],'手工建模，未使用 AI'],
 ['从场景到实物','校园场景练习关注室内空间和陈设。自行车模型则通过 3D 打印制作成实物。',['lobby|场景建模','bike|自行车 3D 打印作品']]
 ]
},
{
 id:'colink',repo:'CoLink',name:'CoLink',cat:4,type:'AI 达人协同分发平台',cover:'dashboard',page:13,
 summary:'我在利欧数字与中国传媒大学的 AI 产品新锐养成企划中担任项目负责人。品牌方选定达人后，需要反复解释需求、跟进交稿和核对版本。我们把任务分发和审核放进同一个后台，达人在飞书里就能完成投稿和修改。',
 panels:[
 ['品牌方工作台','品牌方上传 Word 或 PDF 文档，Dify 提取目标人群、产品卖点和交付要求。核对信息后，选择 KOL 或 KOC 并下发任务。',['dashboard|活动与任务看板','brief|需求文档解析']],
 ['达人投稿与审核','OpenClaw 通过飞书机器人发送任务。达人可以直接咨询和投稿。AI 初审后，审核员复核，机器人回传修改意见。发布后，平台记录链接并更新履约状态。',['bot|飞书机器人对话','colink|平台功能与流程']],
 ['开发与交付','我们用 Next.js、TypeScript 和 Tailwind 搭建品牌方后台，用状态机记录每位达人的交稿与审核进度。项目最终交付了可演示的产品原型、产品文档和业务方案，并完成竞标路演。',[]]
 ]
},
{
 id:'chando',name:'自然堂小紫瓶 · 喜“焕”你，做“紫”己',cat:5,type:'整合营销策划',cover:'runway',page:16,
 summary:'作为项目第二负责人，我参与了市场分析、消费者调研、竞品研究和传播策略设计。我们从熬夜、压力和作息不规律等日常体验入手，帮助年轻消费者理解“疲老”，再介绍小紫瓶中的喜默因®。',
 panels:[
 ['消费者访谈与竞品调研','调研聚焦学生、职场女性和新手妈妈。消费者很熟悉熬夜后的疲惫，却不容易把它与皮肤老化联系起来，也不清楚“抗疲老”与常规抗老的区别。',['chando|项目背景与目标','audience|消费者画像','insights|需求与认知障碍','compare|竞品对比'],'第十届中国大学生公共关系策划创业大赛二等奖'],
 ['看见紫己，焕新紫己','第一阶段用 AI 肌肤照相馆、门店面诊和科普视频解释“疲老”。第二阶段设计地铁“喜马拉雅能量隧道”和紫瓶焕颜季体验展，让消费者了解喜默因®，现场体验产品。',['subway|地铁体验','exhibition|展馆动线','expo-a|视觉与声音体验','expo-b|互动与购买体验']],
 ['紫在掌控','第三阶段策划用户共创表情包和《闪耀暖暖》跨界云走秀，让消费者参与品牌内容的创作。方案以搜索量、品牌关联度、互动和销售转化评估传播效果。',['runway|跨界云走秀策划']]
 ]
},
{
 id:'earth',name:'《流浪地球 2》3D 版重映',cat:1,type:'电影宣发与短视频策划',cover:'earth-still',page:3,
 role:'北京达岸文化 · 内容营销实习生',period:'2024.06 – 2024.08',
 summary:'我参与制作了电影《流浪地球》抖音官方账号的 4 条重映宣发作品。我们把太空电梯比作“跳楼机”，把 3D 观影体验比作逛游乐场，让观众从熟悉的电影场景里看到重返影院的理由。',
 releases:[
  ['还记得那些震撼你的奇观吗？','视频','9.1 万','earth-still','https://v.douyin.com/OMsrtiHM46Y/'],
  ['3D 游乐场，中秋开园','视频','2.5 万','earth-park','https://v.douyin.com/EFH3hXEFqyA/'],
  ['太空电梯“跳楼机”已就绪','视频','1.8 万','earth-elevator','https://v.douyin.com/UD0AyeSPG4o/'],
  ['戴上 3D 眼镜，开启游乐场模式','图文','6,855','earth-3d','https://v.douyin.com/AAdJ85mWmbY/']
 ],
 panels:[
  ['选题与复盘','在达岸文化实习期间，我整理电影拍摄花絮，跟踪平台热点和观众讨论，为《流浪地球 2》《蛟龙行动》《大场面》等项目平均每天写出至少 3 份短视频策划案。发布后，我对比点赞、评论和涨粉情况，判断哪些选题值得继续做。',['earth-still|《流浪地球 2》重映宣传片段','earth|红心标记的是我参与制作的 4 条作品']],
  ['官方账号','截图记录时，电影《流浪地球》抖音官方账号有 154.7 万粉丝，累计获赞 8,590.4 万次。',[]]
 ]
},
{
 id:'brand-life',name:'品牌养成计划',cat:3,type:'回合制模拟经营游戏',cover:'brand',page:11,
 repo:'brand-growth-sim',
 summary:'玩家成为初创品牌的创始人，每个月都要决定把有限的资金和行动力用在哪里。游戏把广告课上的经营决策转化为角色成长和市场反馈。',
 panels:[
 ['一个月，一个回合','查看品牌状态，在市场调研、产品研发与营销推广之间安排本月行动。回合结束，市场反馈和突发事件会改变下一轮的选择。',['brand|品牌主界面','actions|本月行动计划']],
 ['选择带来的代价','一次“社媒种草”消耗 10 点资金和 1 点行动力，知名度增加 12 点。“碰瓷营销”带来的知名度更高，也会降低忠诚度、增加风险。',['map|经营流程与角色关系','glossary|可解锁的广告知识图鉴','girl|品牌拟人化角色','life-pitch|创意与教学目标']]
 ]
},
{
 id:'wild',name:'卡士乳业 WILD 系列',cat:2,type:'饮品包装设计',cover:'wild',point:'50% 51%',page:8,
 summary:'将风味原液单独装进瓶盖，饮用前再与牛奶混合。围绕这一动作设计旋转瓶盖、单手可握的 330 mL 瓶身和三款风味包装。',
 panels:[
 ['旋转、摇匀、开启','顺时针旋转上盖，风味原液落入牛奶中。摇匀瓶身后，逆时针旋开下盖即可饮用。',['mix|分离式瓶盖、瓶身结构与使用步骤']],
 ['三种风味','晨间拿铁搭配冷萃咖啡，蜜源轻甜搭配蜂蜜，莓莓心情搭配树莓果酱。',['wild|露营场景与家庭装陈列']]
 ]
},
{
 id:'gala',name:'众神归位，萝卜开会！这才是春晚！',cat:1,type:'春晚小品混剪',cover:'gala',page:3,
 link:['哔哩哔哩观看原片','https://b23.tv/3ALeAlP'],
 summary:'与 B 站账号“小Ming不是明”合作，受平台官方邀请创作春晚小品混剪。把历年春晚舞台上的熟悉面孔剪进同一支短片。',
 panels:[['这才是春晚！','视频时长 2 分 08 秒，发布于 2025 年 1 月 27 日。合作账号有 3.2 万粉丝，20 条投稿累计获赞 41.6 万。',['gala|哔哩哔哩作品截图'],'代表作品播放量 13.6 万次']]
},
{
 id:'ads',name:'Tiles Survivor（点点大作战）',cat:6,type:'海外游戏广告创意',cover:'tiles-b',page:4,
 role:'FunPlus · 海外创意广告发行实习生',period:'2025.06 – 2025.09',
 summary:'在 FunPlus 的 SSD 项目组，我为《Tiles Survivor》制作海外投放广告。每天完成 2 至 3 条素材，尝试了 AI 口播、AI 视频和 Unity 试玩广告等形式。',
 panels:[
  ['从竞品研究到广告脚本','我对比目标市场玩家的偏好、竞品广告中反复出现的情节和热门叙事结构，把适合这款游戏的切入点写成脚本和制作需求。',['tiles-a|场景展示','tiles-b|竖屏素材','tiles-c|游戏画面'],'入职首周产出 1 条 S 级广告创意'],
  ['投放后的素材调整','广告上线后，我跟踪单次安装成本（CPI）和投资回报率（ROI），对比不同脚本的投放表现，再调整下一批素材的内容。',[],'三个月内平均每周有 3.7 条素材达标']
 ]
},
{
 id:'breakfast',name:'满分早餐，冠军之选',cat:1,type:'全 AI 生成广告片',cover:'breakfast',page:5,
 link:['微信视频号观看原片','https://weixin.qq.com/sph/AL0Ca7FgeD'],
 summary:'为正大食品全国 AIGC 视频大赛创作的早餐短片。2026 年 2 月完成，使用可灵和 Seedance 2.0 生成全部镜头。',
 panels:[['从冰箱到餐桌','用打开冰箱、选取食材和空气炸锅加热等日常动作串起早餐制作过程。',['fridge|选取早餐食材','breakfast|空气炸锅中的香肠'],'全国 AIGC 视频大赛三等奖'],['作品发布','作品收录在正大食品活动视频中。',['cp|微信视频号作品截图']]]
},
{
 id:'characters',name:'马小闹和猪耙耙的一天 · 双子创星',cat:2,type:'文创与赛事 IP 设计',cover:'twins',point:'50% 16%',page:7,
 summary:'两组角色设定。一组把三星堆文物带到今天的成都，另一组把广告创作中的灵感和策略画成一对搭档。',
 panels:[
 ['马小闹和猪耙耙的一天','从青铜马与陶猪出发，设计角色三视图、色彩和纹样。两个角色喝早茶、看川剧、逛市集，故事延伸到提袋、杯子和文具。',['museum|角色原型与文创应用']],
 ['双子创星','赛艺和广策分别代表创意与策略。角色共享红黑配色，用服装轮廓、眼镜和发色区分个性。',['twins|赛事 IP 设定及三视图']]
 ]
},
{
 id:'stitch',name:'缝线',cat:3,type:'科幻叙事策略桌游',cover:'stitch',page:20,
 summary:'在近未来城市，人们通过脑机接口调用专业技能。玩家担任幕后统筹官，招募队员、配置技能，带领团队处理公共事件。',
 panels:[
 ['行动与残留','沿地图节点前进，触发事件后选择角色和技能，掷两枚骰子决定结果。行动留下的“残留”会持续改变后续回合。',['stitch|行动地图、角色卡和事件卡'],'首届全国大学生科幻游戏创意大赛优胜奖'],
 ['两种模式','标准合作模式支持 3 至 5 人，一人指挥，其余玩家控制队员。休闲搜打撤模式支持 2 至 4 人，玩家搜集资源，成功撤离后才能保留收获。',['rules|合作模式与搜打撤规则']]
 ]
},
{
 id:'profileflow',name:'简流 ProfileFlow',cat:4,type:'AI 简历解析与自动填表',cover:'profileflow',page:15,
 repo:'personal-knowledge-parser',
 summary:'把分散在简历和证书中的信息整理到一个资料库，求职者、职业顾问和招聘人员可以反复使用已核对的内容。',
 panels:[['解析与整理','上传文件或粘贴文字，系统提取个人基本信息、教育经历、实习项目、技能和语言证书。用户校对后，用标签管理各条资料。',['profileflow|上传资料与个人简历库']],['模板填充','选择申请表模板，自动匹配可用字段，核对填表结果并导出。',['form|自动填表示例']]]
},
{
 id:'lafuma',name:'乐飞叶 Lafuma · 这一刻，入镜自然',cat:5,type:'年度品牌策划',cover:'autumn',page:18,
 summary:'乐飞叶与中国传媒大学校企合作项目。2026 年整合营销方案以“这一刻，入镜自然”为主题，用法式画报的构图展示轻户外穿搭。',
 panels:[['从通勤到徒步','分析北面、狼爪和骆驼的价格带、产品技术和传播方式。关注 25 至 40 岁都市女性、轻户外爱好者及县域女性消费者的功能和穿搭需求。',['outdoors|四种消费场景','customers|人群分析','brands|竞品对比','style|品牌定位']],
 ['四季产品与传播','四个季度依次主推三合一冲锋衣、春日 Polo 衫、空气感风衣防晒衣和 GORE-TEX 冲锋衣。微博做品牌公关，小红书分享穿搭，抖音直播，微信服务会员。',['calendar|季度安排','kfs|内容与渠道分工','summer|夏季推广','autumn|秋季策划']]]
},
{
 id:'personal',name:'不摘面具牛战士',cat:1,type:'B 站个人创作',cover:'bilibili',page:3,
 link:['访问 B 站主页','https://space.bilibili.com/28331371'],
 summary:'我的个人兴趣账号，平时用来尝试游戏二创、影视混剪、MMD 和 AE 动态漫。',
 panels:[['个人作品精选','《边狱巴士》奶蛙 PV 播放约 1.9 万次，诺兰电影混剪 9,192 次，中秋主题 MMD 2,159 次，左右声道动态漫 1,713 次。',['bilibili|个人账号视频与播放量'],'四条视频合计约 3.2 万次播放']]
},
{
 id:'you',name:'友U邦',cat:2,type:'职业咨询应用界面设计',cover:'you',page:21,
 summary:'从搜索结果到个人主页，帮助用户选择合适的职业咨询对象。',
 panels:[['搜索与个人主页','关键词和标签用于筛选，资料卡展示年龄、职位和薪资。进入主页后，可以了解对方的在校经历、工作经历与专长。',['you|搜索结果、个人主页、动态和评价']],['动态、评价与文章','用户可以浏览咨询对象的近期分享、已有咨询评价以及更完整的职业经历。',[]]]
},
{
 id:'photography',name:'旅途与日常',type:'摄影作品',cat:7,cover:'photography',panels:[],
 // File, location, original width, original height, descriptive alt text.
 rows:[
  [['12.png','武汉',1975,796,'横跨江面的长桥，两岸的城市在云层下延伸']],
  [['10.jpg','札幌 · 天狗山',3376,6000,'山上俯瞰入夜的海岸和城市灯光'],['11.jpg','武功山',3060,4590,'三幅山间光影和帐篷组成的竖幅'],['14.jpg','河北',3548,5332,'树林边的风机和草地上的人影']],
  [['08.png','广西阳朔 · 遇龙河',1296,864,'树影下的河道和停靠在岸边的黄伞竹筏'],['13.png','江西樟树 · 阁皂山',486,864,'树荫下的石阶和灯笼']],
  [['02.jpg','内蒙古科右前旗',5909,3325,'黑白照片，栏杆后探头的牛'],['03.jpg','内蒙古科右前旗',6000,3376,'黑白照片，羊群挤在一起']],
  [['04.jpg','内蒙古科右前旗',3590,2019,'一只羊从羊群中看向镜头']],
  [['07.jpg','埃及',3318,2279,'沙地上的输电塔和车辆'],['09.jpg','开罗',2279,3318,'街边一位坐着的男子和脚边的猫'],['06.jpg','卢克索',3318,2279,'棕榈树旁的石柱、门廊和游人']],
  [['05.jpg','北京 · 中国传媒大学',2433,3578,'走过绿色廊架的学生'],['01.jpg','中国传媒大学',3578,2433,'夕阳下的校园建筑和连廊']]
 ]
}
];
const honors = [
 ['2026',[
 ['首届全国大学生科幻游戏创意大赛','优胜奖'],
 ['清华大学 Agentland Fortnight Agent 游戏开发工作坊','优秀作品奖'],
 ['“耕读北疆·科右前旗乡村振兴”劳动数创实践大赛','二等奖','ChuanmenGo'],
 ['正大食品《满分早餐，冠军之选》全国 AIGC 视频大赛','三等奖']]],
 ['2025',[
 ['第 17 届全国大学生广告艺术大赛','国家优秀奖、省二等奖 2 项'],
 ['第十届中国大学生公共关系策划创业大赛','二等奖'],
 ['中国大学生广告艺术节学院奖 2025 秋季征集大赛','优秀奖'],
 ['第八届“创业北京”创业创新大赛东城区选拔赛','新锐设计风尚奖']]]
];

// WEB PREVIEWS (generated by optimize.cjs)
const previews = {"photos":{"12.png":[[512,800,1152,1975],"UklGRn4AAABXRUJQVlA4IHIAAADwAwCdASoaAAoAPtFUo0uoJKMhsAgBABoJYwCdAB8v95GjVdQyutAAAPjkCDSpc65m9IrgYuU9fAnkq9uAOpbkB7Z+Z5syLLGjw1EEnuC32qk+6iTRiipJoznznl/OqTHR/fHQ8iLiPV7iQMlhjxvAAAA="],"10.jpg":[[512,800,1152,1632],"UklGRiABAABXRUJQVlA4IBQBAABQBwCdASoaAC4APtFYoUuoJSMhsBVdUQAaCWYAnTLwE/s/+CnjouD0M7wmdDhfk9qz+b1/UQgGgxmllfv/iVaKCM2AAP7xDVm0sDkt8d/fyS4s97Lq9cTfyqQHMYNA0HP2rWhoYY3XEkGyVxhw5uydnp+kbkbrIXXzDuFwE+dCi0OjmPT8SkoqaKQbRSFEVthqaSqK8MrCqBVwb3BXk/aWyVF76uFtLB/JQPhPqlMEDm0YjmNXgbNoQKnBxBoay/ZBlqZJsaVu/ZguMsv/exIZu0VFQuFVIfdLipgSQAFrvigNWAEkcI9TRJ87ga8gwS76FsWtdLalH8UQV0XYDQ/VsLxkRBzD+ihtGHH3YdWN5jQAAAA="],"11.jpg":[[512,800,1152,1933],"UklGRlYBAABXRUJQVlA4IEoBAADQBwCdASoaACcAPslQoUunpKMhsBqtUPAZCWYAnTLHAr/dtsM/YzVQWg+dSTH7xqETw+WJdNMADATz8GFKQ1+Z5kp2flrq8AD+YWQBVYwmrWwflyuslXQSHKo7ga1SCh2hgsSd18W61lNXcDK5dtGXCzNVpzqkPwJqBaDnCfs22/paIrozkyhPPt4lqkM3+1HtawVQhEDh0HQNqR/CMGh/VluAnnH+kFy6oCF9li2loahfmldNexy82wVL3q9g9GsXkd72fO07BeL0BIA7jhckGmS14k4fgCGGl+xZlOtXeZfl8jfmPCFugfHBkm0LML/sbMDcsDJpe/p97M7qsFz2n65tfj2KOgO4Z7ZHiJOPeFL5SGUS+kIbX2Q6TW5en25s0JV8B5h9AsdR3BXEeawAxQsNES6Lwf7GAFC3kqyEn3yEdVKRfgi4AAA="],"14.jpg":[[512,800,1152,1930],"UklGRqoAAABXRUJQVlA4IJ4AAABwBQCdASoaACcAPsVQoEunpKMhurM4APAYiWUAxlH/4JmIChsuDKuXhEXhh3NpzwDVoUKAAP71pYAgrd3m82th1bbvt/ZG6QoiCvf1uJ5HMdMkOiayx3gFbrhs3zmUtdtQHHstqqX1QXuzh2k/9aXz7wo8LzhcVCF80SiLpqS9mE47Wp0IVu5tX8d0XaJ0BZgMdkgmrHoSCjgQwAAAAA=="],"08.png":[[512,800,1296],"UklGRuwAAABXRUJQVlA4IOAAAACQBQCdASoaABEAPtFYpE0oJSOiMBgIAQAaCUAWI9vl6CaGCc3DJOlXzofsvEMWtTxiaB3YAAD0bJ/IINcrsZbAX4nqxJhbQWbRVts0Q0LOzBEUVrLVZPOfORj4QuTJSGbKzo2auapKbiHL8d3Tq6yDlWoKalLL3NXcewtmAkYDG29p+Bu31jqKoonmtBa2mnmHV4n+0dV4W/wFdxduJXZNX0MSffshcPBkrOMaUjZA8L7SurNvWKPozq6brVk7t+aMeEgKK2q/Ak/qzhimNyiXRSZD6CQriFjjLlIDeHgAAA=="],"13.png":[[486],"UklGRv4AAABXRUJQVlA4IPIAAABwBgCdASoaAC4APtFWpk2oJCOiKrgMAQAaCWMAyKn/4BTpuD4xcPMym7ijDTdN4i6DZbB1A6Olr5NADgAA/sKioXj1DZ/BRHm9IsJKpmFKJUnYvJB6ObW82krPgoCDyqrcrEpAoQO3Y0MPCReFanIcZVOnLs9+LDZq/gSL9Uwf835XR0ElvOV7PsZpon3AFIX8+zRgSX2tlMgJRNT0tAktCHGdF93wFKZLhFouzc+UltabzlP61fgqA//1xKuhk5VXsYwH0Lk1xKNL5szLnmz0BvWJ09BTcEbQYNkDkfD1vkvs2YJ3ODs80mtOHVr4bMIAAA=="],"02.jpg":[[512,800,1152,1728,2560],"UklGRowAAABXRUJQVlA4IIAAAABQBACdASoaAA8APtFUo0uoJKMhsAgBABoJaQAARdxUJvijceCx5ISfUwsAAP7y3PyblfQnQymYjl8oLd4Ar5FAuqRC+UT/uFeteN/BEXMyhCy8SGkMc4xuEwZU1yRlQSYyXmw3wh+/tkqsnssj54tCQ/FCg9PYB0+FXjRdRvyAAA=="],"03.jpg":[[512,800,1152,1728,2560],"UklGRogAAABXRUJQVlA4IHwAAADwAwCdASoaAA8APtFWpUwoJKOiMAgBABoJaQAAXh/59V/Hc9VnDnAAAP2aHgA1LRgiWiJ+D4V1/dxdXfsMrJ1Wyatgjhbz6u/93qo91QZnARRLUTTiuKkCIpB/wKiZk9KU6h0O7V1Udp2Q/ty7+5qP/o7OzzacAUW7YRQA"],"04.jpg":[[512,800,1152,1728,2560],"UklGRq4AAABXRUJQVlA4IKIAAABQBACdASoaAA8APtFUo0uoJKMhsAgBABoJYwCdMoACsXVppLdkX2BkbjlgAM3wC1ZqSxWZ2y2timI6pqrZkMx7dCTznJ8xkJKRJRr5GVRX5BNPmIgfbYAULKvXk5HUlPbnxXz2foj0OQnzn0iKlMp/0BllOB9uuBe6uMme/2Xfr6NR81IUyHubLdw4hucmvJ51zZcxDNtCHodUHjMCNxhkAAA="],"07.jpg":[[512,800,1152,1728,2560],"UklGRoIAAABXRUJQVlA4IHYAAABwBACdASoaABIAPtFYpEuoJSOhsAgBABoJYgC7M47C+y1TaR1nwnIubI8LxAD3HuM29spegCd/2hcHgs7J14NpWb38m9fd7DWb2ToH7H71io6lUqu2BQgNK0zax7mn/dkgRwJtm5dkeU/mt4sQuXPqEpp8kAAA"],"09.jpg":[[512,800,1152,1728,1992],"UklGRhABAABXRUJQVlA4IAQBAABwBgCdASoaACYAPslWn0unpSKhtVgIAPAZCWIAveH1WmAAqgKedFMTR35nuXb96JC444wkr7zCTDq7PoAA/nkwYogc6LpzBYoLWc52KH+ATUiC3d7FkIVuD9Q9sJqeL5EyyxA+8iPc5F64DtPC8rVBAiT4ZsAq8M6yxdtS93CO4JPDFORLPdLKkkIZbxh6Fsn+ux5eE/WZbAHJEXHtKacs07aPFunCvvsrkxvGCpsu9DxTToYXbXIz/ClME2oI7fP6UKkl8JXZBrJlKS6EaYfNh47G1diCxkL+KFD0QIsNuTLfJtiSHMm4ICHtgFTeH8ChYZh4cQ8t5Zwjg3X5VmUZisAAAA=="],"06.jpg":[[512,800,1152,1728,2560],"UklGRt4AAABXRUJQVlA4INIAAACQBQCdASoaABIAPtFcp04oJSOiKAqpABoJYwC7ABDl/YRUbO9OuCYGQXnBu4GXhXqBnFJLAAD+8dXov79MP0lgQSzMnt7AOdILOO9Bsyqi/zpMVyYdr9hesc819GNzgnM+04S6IjGrdB/KKUy3peAJZtRX0FZX8hGXx8j21lW25wgD56q8wNTi20g7F97YctWKIsb4cPEvwxZL3bYcLymmWBq+jxAiliPdfhuZSE1lDcfMV8zofBa1NA/aKLZxAgpHX4/YxCGbRJwlkVzjhEGDLAA="],"05.jpg":[[512,800,1152,1972],"UklGRrABAABXRUJQVlA4IKQBAADQCQCdASoaACYAPtFQpE0oJCOiMBqoAQAaCWYAuzMmAsAKKjc/QplVVM76cfK/u94fv/s1Tvbqqra0lT0wBzHAj5LOvUQXip5gjjmDCKHudJNry5UgqAAA/uwIF6hLzqb5hLxDrGK184CdPEuSoQ6+8Ogb6jkwM87QErfhGs8mTTFAIb9KL5rQiWF4GdCl83h00qraI84ilZQagd6hVVm+ApjS7efWrwauPo2UrMQhvJYSQfQzaorL+s5wXal+RW9f+gQoyDM6HmioIF1mMN45XqNLz/xfKcSiacY+II++kPjz1bpyDZc5kqWcj8PxQe5UOTqqynXBPoPAwKA3fJSel9CpMPIlmH+79XK5P74JsuZ5dGC3yrjc2aW0xldW/276DnkYmZASuC8ifFpCKHgGWT9FNPeI5XS5nxpljjJSWSmZ8qoWlvC0SNVAsH6HFHvAGIJmEOlCicwgGXFAVAZqJ4+oPWp5wZAVkmk3WK0nUkXZDYkYkmtjCcNbMYTKTPV6B8wayg2z+XS8VQnfUhhJOxY+5JL/2zipXQv+pPjBOiKAAAA="],"01.jpg":[[512,800,1152,1728,2560],"UklGRrwAAABXRUJQVlA4ILAAAABQBQCdASoaABIAPtFcpU6oJKMiKAqpABoJYgCdG06tuAA6TSSoigw7H10BrfJJrdYI+QAA+T03KK6EPstoOEmncxOai4Ge5HIDz3oZ436YyK0P3YpPcqr6q+Zxs634AMnM5QD6FV5wlF78nGnBm164jzo9yxYZnpk2M36xnxtyTmTudDOu4TO+eXuduZ0Wp+zj6bpEz1DkKk6GsVgTQqPpnkIadqLWYmJI/BxsMoAAAA=="]},"panels":{"whale":[850,476],"fish":[430,240],"books":[1023,639],"sketch":[988,550],"study":[794,446],"windmill":[1023,639],"knight":[747,558],"workshop":[906,512],"kook":[540,896],"model":[658,603],"lobby":[960,540],"dashboard":[1171,659],"bot":[797,462],"colink":[831,468],"chando":[779,434],"audience":[773,428],"insights":[770,434],"compare":[863,483],"subway":[771,434],"exhibition":[720,407],"expo-a":[397,450],"expo-b":[339,391],"runway":[772,434],"brand":[1028,576],"actions":[1028,576],"map":[1203,597],"glossary":[1264,711],"girl":[538,717],"life-pitch":[890,501],"mix":[1728,972],"wild":[720,960],"gala":[343,286],"tiles-a":[315,472],"tiles-b":[329,500],"tiles-c":[300,406],"fridge":[502,283],"breakfast":[904,509],"museum":[2643,3328],"twins":[2632,3322],"stitch":[1171,659],"rules":[1144,535],"profileflow":[836,575],"outdoors":[777,437],"customers":[774,443],"brands":[823,458],"style":[771,418],"calendar":[742,414],"kfs":[776,432],"summer":[725,408],"autumn":[776,432],"bilibili":[1024,576],"you":[1219,753]}};
