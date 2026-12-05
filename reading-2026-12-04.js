(function () {
  "use strict";
  if (readings.some((reading) => reading.date === "2026-12-04")) return;
  readings.push({
    date: "2026-12-04",
    type: "part6",
    exerciseType: "gapped-text",
    title: "A Centre for Ordinary Days",
    level: "Cambridge B2 First / FCE",
    pointsPerQuestion: 2,
    totalScore: 12,
    vocabulary: [
      ["favour","n.","偏袒；恩惠"],["disposable","adj.","一次性的"],["deputy","n.","副职；副手"],["extra","adj.","额外的"],["assign","v.","分配；指派"],
      ["basic","adj.","基本的"],["child","n.","孩子"],["strategy","n.","策略"],["pepper","n.","胡椒"],["isolated","adj.","偏远的；孤立的"],
      ["tire","v.","疲倦"],["army","n.","大批；军队"],["boutique","n.","精品店"],["permanent","adj.","永久的"],["approve","v.","批准"],
      ["critic","n.","评论者；批评者"],["jet","n.","喷射流"],["item","n.","物品"],["pillow","n.","枕头"],["ankle","n.","脚踝"],
      ["check on","phr. v.","查看；检查"],["phone","n./v.","电话；打电话"],["problem","n.","问题"],["jog","v.","慢跑"],["normal","adj.","普通的；正常的"],
      ["stress","n.","压力"],["sheltered","adj.","有遮蔽的；受庇护的"],["examination","n.","检查；考试"],["satisfied","adj.","满意的"],["traditional","adj.","传统的"],
      ["disease","n.","疾病"],["hope","v./n.","希望"],["lump","n.","块；团"],["scent","n.","气味；香味"],["tube","n.","管；软管"],
      ["possibility","n.","可能性"],["nearby","adj./adv.","附近的"],["overworked","adj.","工作过度的"],["be mad about","phr.","迷上；非常喜欢"],["fill up","phr. v.","填满；排满"]
    ].map(([word,partOfSpeech,meaning])=>({word,partOfSpeech,meaning,example:`The article uses “${word}” in context.`})),
    passage: `In Brackenby, a group of villages separated by hills, reaching the nearest town can take half a day, especially for older residents without a car. Last year, the deputy mayor proposed turning an empty bus depot into a shared centre. A local critic questioned whether the council should approve a permanent commitment; others called it a favour to campaigners. A short trial was approved, provided the building served more than one group. During repairs, a damaged pipe sent a jet of water across the entrance.

[37]

The first request was a weekly health desk. A nurse from a nearby clinic offered basic checks and a short examination. Disposable gloves and covers were used for each visitor. Anyone needing further tests was told where to go; the nurse stressed that a brief visit could not diagnose a disease. She showed how a sample tube was used, but nobody was tested simply because equipment was available.

[38]

At the far end, a quiet room held a sofa, a pillow and soft lighting. A sheltered corner allowed parents to sit with a child who needed a break. Some rested after a long journey; others came when work or family duties became too much.

[39]

Elsewhere, the old ticket office became a kitchen for traditional recipes, including vegetable soup seasoned with black pepper. A nearby fashion boutique donated fabric for a sewing group; a craft teacher gave each child a tube of paint and a lump of clay. The children were soon mad about making models, while the earthy scent of clay and homemade soap made the building feel more like a home. Staff listed every donated item to check what remained available.

The programme also included a gentle jogging group. One morning, a child twisted an ankle trying to keep up with a cousin. A volunteer stopped the session, checked on the injury and used a phone to contact the family. It was minor, but showed that even relaxed activities needed clear responsibilities.

An army of volunteers joined the project, but enthusiasm did not guarantee fair sharing. At first, the same people accepted every extra shift. Some were overworked and said the pressure increased their stress. The deputy manager began to assign tasks more carefully, reminding people they could say no. The aim was to make helping sustainable, not to expect volunteers never to tire.

[40]

A small film club brought residents together. A film critic from a nearby town introduced one screening each month, but organisers wanted discussion, not a lecture. After each film, people shared details they had noticed. The deputy manager said a normal evening should leave room for different opinions.

The council is now considering a longer lease. The team's strategy is simple: protect basic services, add extra sessions only when enough helpers are available, and review the timetable regularly. Most disposable cups have been replaced with washable ones, and a phone number is available for people unable to use the online noticeboard. The calendar is beginning to fill up, but event numbers are not the only measure.

[41]

Some residents are already satisfied; others in the most isolated parts of the district remain uncertain. Organisers hope to arrange a small transport service if funding allows. A permanent centre cannot solve every problem, but it has created the possibility of making daily life easier.

[42]

In a district where distance once kept neighbours apart, that may be enough to make the centre worth keeping.`,
    options: {
      A: "The service was intended to help people decide when to seek professional advice, not to replace the clinic.",
      B: "Rather than begin with an impressive list of events, organisers asked residents what would make an ordinary week easier.",
      C: "The real test is whether people can rely on the centre on an ordinary Tuesday, not just during a special event.",
      D: "For many, having somewhere they could rest without explaining themselves proved as valuable as any organised session.",
      E: "The deputy mayor believes the project's success will be measured less by the building itself than by the connections it helps create.",
      F: "The organisers had learned that a full timetable was no achievement if it depended on a few exhausted people.",
      G: "At one stage, the council considered renting the depot to a private gym, but the proposal would have limited access for local residents."
    },
    answers: {"37":"B","38":"A","39":"D","40":"F","41":"C","42":"E"},
    explanations: {
      "37":"答案B。组织者先询问居民怎样让普通的一周更轻松，后文的每周健康咨询正是具体需求。B承接服务目标并引出首项请求，体现“服务要求—调查需求—设计服务”。",
      "38":"答案A。The service指每周健康咨询。前文说明短暂检查不能诊断疾病，A进一步界定服务边界：帮助判断何时求医，而非取代诊所。",
      "39":"答案D。D总结安静休息室的作用；somewhere to rest对应沙发、枕头和有遮蔽的角落。后文Elsewhere转向建筑的另一处功能。",
      "40":"答案F。前文提到志愿者过劳、压力增加并开始重新分配工作。F概括：依赖少数疲惫者的满档日程不算成功，强调可持续性。",
      "41":"答案C。前句说活动数量不是唯一标准；C说明真正标准是平日也能依赖中心。后文居民满意度不一、偏远地区仍不确定，延续日常可及性主题。",
      "42":"答案E。E从副市长角度总结项目价值在于建立联系；后句邻居曾被距离分隔，that承接这种连接所带来的价值。"
    },
    extraOptionExplanation: "多余选项G看似符合社区设施改造背景，但正文没有提及私人健身房方案，缺乏指代和语篇线索，属于主题相关但无文本依据的干扰项。",
    translation: `一个服务于日常生活的中心

在布拉肯比，一群被山丘分隔开来的村庄中，居民要到达最近的城镇可能需要花上半天时间，尤其是对于没有汽车的老年居民而言。

去年，副市长提出将一座废弃的汽车站改造成一个共享社区中心。一位当地评论人士质疑，市议会是否应该批准这样一项长期投入；另一些人则认为，这不过是对少数活动人士的一种偏袒。市议会批准了一个短期试运行项目，但前提是这座建筑必须能够服务不止一个群体。维修期间，一根损坏的管道突然向入口处喷出一道水柱。

［37］组织者没有一开始就列出一长串吸引人的活动，而是询问居民，什么事情能够让他们普通的一周过得更轻松。

第一个需求是每周设置一次健康咨询服务。一名来自附近诊所的护士提供基本健康检查和简单的身体检查。每位来访者都会使用一次性手套和防护用品。对于需要进一步检查的人，护士会告知他们应该去哪里就诊；护士强调，短暂的访问并不能诊断疾病。她还展示了采集样本时使用的小试管，但不会仅仅因为设备可以使用，就要求每个人都接受检测。

［38］这项服务旨在帮助人们判断什么时候应该寻求专业医疗建议，而不是取代诊所。

在建筑的另一端，有一间安静的休息室，里面放着沙发、枕头，并配有柔和的灯光。一个有遮蔽的角落允许父母陪着需要休息的孩子坐一会儿。一些人在长途旅行后到这里休息；另一些人则是在工作或家庭责任变得过于沉重时来到这里。

［39］对许多人而言，有一个不必解释任何事情就能休息的地方，其价值并不亚于任何有组织的活动。

在建筑的另一处，旧售票处被改造成了一个教授传统食谱的厨房，其中包括一道用黑胡椒调味的蔬菜汤。附近一家时装精品店捐赠了布料，供缝纫小组使用；一位手工艺教师给每个孩子提供了一管颜料和一块黏土。孩子们很快就迷上了制作模型，而黏土和自制肥皂散发出的泥土气息，也让这座建筑感觉更像一个家。工作人员将每一件捐赠物品都登记下来，以核查还有哪些物品可以使用。

活动安排中还包括一个轻松的慢跑小组。一天早晨，一个孩子在努力跟上一位表兄弟时扭伤了脚踝。一名志愿者立即停止活动，检查孩子的伤情，并使用电话联系了他的家人。伤势并不严重，却提醒组织者，即使是轻松的活动，也需要明确的责任分工。

一大批志愿者加入了这个项目，但热情本身并不能保证工作分配公平。起初，同样一批人总是接受每一项额外的值班任务。一些人工作过度，并表示这种压力增加了自己的精神负担。副经理开始更加仔细地分配任务，并提醒大家可以拒绝。目标是让志愿服务能够持续下去，而不是要求志愿者永远不会疲倦。

［40］组织者已经认识到，如果一份排得满满的活动日程依赖少数疲惫不堪的人来维持，那么这样的安排并不算成功。

一个小型电影俱乐部也把居民们聚集到了一起。一位来自附近城镇的电影评论家每个月都会介绍一部影片，但组织者希望大家进行讨论，而不是单纯听讲。每次电影放映结束后，人们都可以分享自己注意到的细节。副经理表示，一个普通的夜晚应该为不同观点留出空间。

市议会目前正在考虑延长租赁期限。团队的策略很简单：保障基本服务，只有在有足够志愿者的情况下才增加额外活动，并定期检查活动安排。大多数一次性杯子已经被可重复使用的杯子取代，同时，组织者还提供了一个电话号码，方便那些无法使用在线公告栏的人联系中心。活动日程开始排满，但活动数量并不是唯一的衡量标准。

［41］真正的检验标准是，人们是否能够在一个普通的星期二依赖这个社区中心，而不仅仅是在举办特别活动的时候使用它。

一些居民已经感到满意，但居住在该地区最偏远地带的其他居民仍然心存疑虑。组织者希望，如果资金允许，能够安排一项小型交通服务。一个永久性的社区中心不可能解决所有问题，但它已经创造了让日常生活变得更加便利的可能性。

［42］副市长认为，这个项目的成功与其说取决于建筑本身，不如说取决于它帮助人们建立起来的联系。

在这个曾经因为距离而让邻居彼此疏远的地区，这或许就足以证明保留这个中心是值得的。`
  });
})();