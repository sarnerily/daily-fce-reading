(function () {
  "use strict";
  if (readings.some((reading) => reading.date === "2026-12-01")) return;
  readings.push({
    date: "2026-12-01",
    type: "part6",
    exerciseType: "gapped-text",
    title: "A Holiday Beyond the Beach",
    level: "Cambridge B2 First / FCE",
    pointsPerQuestion: 2,
    totalScore: 12,
    vocabulary: [
      ["enormous","adj.","巨大的"],["suntan","n.","晒黑的肤色"],["attract","v.","吸引"],["hang up","phr. v.","挂断电话"],["vast","adj.","辽阔的"],
      ["journalist","n.","记者"],["shopkeeper","n.","店主"],["guard","n.","保安；守卫"],["available","adj.","可获得的；可参观的"],["perspiration","n.","汗水"],
      ["push","v.","推动；争取"],["feed","v.","喂养"],["president","n.","主席；会长"],["language","n.","语言"],["outside","prep./adv.","在……之外"],
      ["outlaw","v.","宣布……非法；禁止"],["telephone","v./n.","打电话；电话"],["online","adj./adv.","在线"],["travel agency","n.","旅行社"],["mortgage","n.","抵押贷款"],
      ["equip","v.","装备；配备"],["dry cleaning","n.","干洗"],["worst","adj.","最糟的"],["dairy","n.","乳品店；乳制品"],["audience","n.","观众"],
      ["wool","n.","羊毛"],["distillery","n.","酿酒厂"],["knowledge","n.","知识"],["atmosphere","n.","气氛"],["lifelike","adj.","栩栩如生的"],
      ["auction","n.","拍卖"],["per cent","n.","百分比"],["average","adj./n.","平均的；平均数"],["update","v.","更新"],["moral","adj./n.","道德的；寓意"],
      ["holiday","n.","假期"],["cross","v.","穿过"],["veterinary","adj.","兽医的"],["duration","n.","持续时间"],["punctuation","n.","标点符号"]
    ].map(([word, partOfSpeech, meaning]) => ({word,partOfSpeech,meaning,example:`The article uses “${word}” in context.`})),
    passage: `At first sight, Bellwether seems to offer the usual ingredients of a seaside holiday: a vast stretch of sand, a harbour full of boats and cafés selling ice cream. On hot days, visitors arrive hoping to return home with a suntan. Yet the town has recently begun attracting a different kind of traveller. A local travel agency now sells a three-day holiday built around the workshops, farms and small businesses that keep the area running.

When a journalist from a national magazine telephoned a shopkeeper to ask about the scheme, he nearly hung up. He had received plenty of calls promising to promote the town, and few had led to anything useful. But this time, the reporter wanted to understand why the project had started and whether it could really help local people.

[37]

The first stop is an enormous former wool mill near the edge of the town. A security guard checks visitors' tickets, then points them towards a room where the original machines are still available to see. The mill is now equipped for demonstrations, although the owners have resisted turning it into a lifelike theme park. They want visitors to understand the work, not just take photographs.

A nearby farm supplies the wool. During the visit, a veterinary surgeon explains how the sheep are cared for and what they are fed. Some visitors are surprised to learn that the quality of wool depends on the animals' health as well as the way the fibres are treated.

[38]

After watching the wool being washed, sorted and spun, visitors cross the road to a small dairy. Here they can see how milk becomes cheese and other dairy products. The room is warm, and by the end of the demonstration even the guide has perspiration on her forehead. She laughs that this is the worst possible place to wear a heavy wool coat.

The next building is a distillery that closed many years ago. In the past, a local regulation had outlawed small-scale production without a licence. The building was left empty, and much of its equipment was sold. A group of residents has now restored part of the site, keeping the old records and tools on display.

[39]

The president of the local heritage association explains that the aim is not to encourage people to drink more, but to show how a local industry developed and why it eventually disappeared. The atmosphere is quiet and carefully controlled; visitors can smell the ingredients, but tastings are not available during the family tour. The guide also explains how the word "local" can mean different things in different markets.

Not every business has benefited equally. One shopkeeper who offers dry cleaning says the extra visitors have helped, but they have not solved everything. A few years ago, he had to extend the mortgage on his shop after sales fell. He was among the first to push for the new route, although he admits that his worst fears were that the town would spend money on advertising while ignoring the businesses already here.

[40]

The organisers have tried to respond by updating the online map every month and making the opening times available in several languages. The president of the traders' group says the average visitor now spends more time in the town centre. Around 18 per cent of people who book the holiday add an extra night, which is a small but welcome change.

There is also a programme for visitors who want to learn about the town's history beyond its industries. In the community hall, volunteers have collected old photographs, shop signs and letters. One retired teacher helps children notice how language changes over time. They compare the punctuation on old advertisements with the signs used today, and discuss why a familiar phrase might have meant something different a hundred years ago.

On the final evening, a local drama group performs a short play for an audience of visitors and residents. Its story is based on a real disagreement about whether an old warehouse should be sold at auction or turned into a public space. The actors use lifelike details from interviews, but they have changed the names. After the performance, the audience is invited to talk over the choices made by the characters.

[41]

The town has not outlawed modern tourism, nor does it want to stop people enjoying a traditional beach holiday. Instead, its organisers are trying to guard against a familiar problem: visitors may spend money in a place without learning anything about the people who live there. The project is still being tested, and its long-term effect is not yet certain.

For the journalist, the most interesting result was not the number of bookings or the money raised.

[42]

It was the way residents began to describe their own town. They no longer spoke only of its beaches, but also of the skills, arguments and memories that made it distinctive.

A holiday, in other words, can be more than a break from everyday life. It can also be an opportunity to think about what a place values, and what visitors should leave behind.`,
    options: {
      A: "For some owners, however, the extra visitors had arrived too late to undo years of financial pressure.",
      B: "The organisers therefore decided to build the holiday around the places where local people still worked, rather than around another list of attractions.",
      C: "The play deliberately ends before the disagreement is settled, leaving the audience with a moral question rather than a simple answer.",
      D: "The restriction was later removed, but a copy of the old rule remains on display to explain why the business disappeared.",
      E: "The auction attracted so much attention that the organisers decided to repeat it every month.",
      F: "She began to suspect that the most important change could not be recorded on a booking form.",
      G: "For the organisers, this link between animal care and the finished material is part of the knowledge they want visitors to take home."
    },
    answers: {"37":"B","38":"G","39":"D","40":"A","41":"C","42":"F"},
    explanations: {
      "37":"答案B。前文记者想了解项目为何启动、能否帮助当地人；B说明设计理念是围绕当地仍在工作的场所，而非普通景点。后文的羊毛厂是这一理念的实例。therefore标示结论，形成“提出问题—说明理念—具体实例”。",
      "38":"答案G。this link指动物护理与羊毛成品质量之间的联系；knowledge说明组织者希望游客理解这一点。后文接着介绍羊毛的清洗、分类和纺制，衔接原料与成品。",
      "39":"答案D。the restriction和the old rule均指前文禁止无证小规模生产的规定。D补充说明规定后来取消，但旧规仍展示以解释产业消失原因；后文接续介绍遗产协会的展示目的。",
      "40":"答案A。前文店主因销售下降而延长抵押贷款，说明多年经济压力。A概括部分店主虽迎来游客但受益太晚；后文organisers have tried to respond回应这一问题。",
      "41":"答案C。the disagreement指旧仓库应拍卖还是改为公共空间的争议；C承接戏剧结尾和观众讨论，并以moral question引出后文关于旅游与社区价值的思考。",
      "42":"答案F。前句指出最有意思的结果不是预订数或筹款额；F提出最重要的变化无法记录在预订表上，后句It was具体说明居民描述家乡的方式发生变化。"
    },
    extraOptionExplanation: "多余选项E虽提到auction，但文中拍卖只是戏剧所讨论的一种可能，并未实际举行。E却把拍卖写成已发生并每月重办，属于无依据引申且混淆事件性质。",
    translation: `海滨之外的假期

乍一看，贝尔韦瑟似乎具备了一个传统海滨假期的所有要素：辽阔的沙滩、停满船只的港口，以及出售冰淇淋的咖啡馆。天气炎热时，游客来到这里，希望回家时能带着一身晒黑的皮肤。然而，最近这个小镇开始吸引另一类游客。当地一家旅行社推出了一种为期三天的假期活动，内容围绕着当地的工厂、农场和维持这个地区运转的小型企业展开。

去年秋天，一名全国性杂志的记者打电话给一位店主，询问有关这个项目的情况时，对方差点挂断电话。他已经接到过很多声称能够帮助宣传小镇的电话，但这些电话很少真正带来什么有用的结果。不过，这一次，记者想了解的是项目为什么启动，以及它是否真的能够帮助当地居民。

［37］因此，组织者决定围绕当地居民仍在工作的场所来设计假期活动，而不是再增加一份普通的旅游景点清单。

第一站是位于小镇边缘的一座巨大的旧羊毛厂。一名保安检查了游客的门票，然后指引他们前往一个房间，那里仍然可以看到最初使用的机器。这家工厂现在已经配备了演示所需的设备，尽管经营者一直不愿意把它改造成一个栩栩如生的主题公园。他们希望游客理解这里的工作，而不仅仅是拍照。

附近的一家农场为工厂提供羊毛。参观过程中，一名兽医向游客介绍绵羊是如何得到照料的，以及它们平时吃些什么。一些游客惊讶地发现，羊毛的质量不仅取决于纤维的处理方式，也取决于动物的健康状况。

［38］对于组织者而言，动物护理与最终羊毛制品之间的联系，正是他们希望游客带走的知识之一。

在观看了羊毛的清洗、分类和纺制过程之后，游客穿过马路，来到一家小型乳品店。在这里，他们可以看到牛奶如何变成奶酪以及其他乳制品。房间里很暖和，演示结束时，连向导的额头上都布满了汗珠。她笑着说，这里恐怕是最不适合穿厚羊毛大衣的地方。

下一栋建筑是一家多年前关闭的酿酒厂。过去，当地的一项规定曾禁止未经许可的小规模生产。这座建筑因此被闲置，其中许多设备也被卖掉了。一群当地居民已经修复了部分场地，并保留了旧档案和工具供游客参观。

［39］后来，这项限制被取消了，但旧规定的副本仍然被展示出来，以解释这家企业当年为什么消失。

当地文化遗产协会主席解释说，活动的目的并不是鼓励人们喝更多的酒，而是展示一个地方产业如何发展，以及它最终为什么消失。这里的气氛安静而有序。游客可以闻到各种原料的气味，但家庭参观活动期间并不提供品尝。向导还解释说，在不同的市场中，local（当地的）这个词可能有不同的含义。

并不是所有企业都从中同等受益。一家提供干洗服务的店主表示，游客的增加确实带来了帮助，但还没有解决所有问题。几年前，由于销售额下降，他不得不延长店铺的抵押贷款。他是最早支持这条旅游路线的人之一，不过他也承认，自己最担心的是小镇把钱花在广告宣传上，却忽视了那些原本就在这里经营的商家。

［40］然而，对于一些店主来说，新增的游客来得太晚，已经无法消除多年来积累的经济压力。

组织者试图通过每月更新在线地图，并提供多种语言的开放时间信息来回应这一问题。商家协会主席表示，现在游客平均会在市中心停留更长时间。大约18%的预订假期的游客会额外增加一晚住宿，虽然变化不大，但令人欣慰。

对于希望了解小镇工业之外历史的游客，组织者还安排了其他活动。在社区礼堂里，志愿者们收集了旧照片、商店招牌和信件。一位退休教师帮助孩子们注意语言是如何随着时间发生变化的。他们比较旧广告中的标点符号和今天使用的标识，并讨论为什么一个熟悉的表达在一百年前可能具有不同的含义。

在最后一个晚上，当地的戏剧团为游客和居民表演了一部短剧。故事取材于一场真实的争论：一座旧仓库究竟应该拍卖，还是应该改造成公共空间？演员们使用了采访中获得的真实细节，但更改了人物的名字。演出结束后，观众被邀请讨论剧中人物所作的选择。

［41］这部戏剧刻意没有给出争议的最终结论，而是留给观众一个道德问题，而不是一个简单的答案。

小镇并没有禁止现代旅游，也不打算阻止人们享受传统的海滨假期。相反，组织者希望防范一个常见的问题：游客可能在一个地方花了钱，却对当地居民的生活一无所知。这个项目仍处于试验阶段，其长期效果尚不确定。

对于那位记者来说，最有意思的结果并不是预订数量，也不是筹集到的资金。

［42］她开始意识到，最重要的变化可能无法通过预订表上的数据记录下来。

真正的变化在于，居民开始以不同的方式描述自己的家乡。他们不再只谈论海滩，也开始谈论那些使小镇与众不同的技能、争论和记忆。

换句话说，假期不仅仅是一次远离日常生活的休息。它也可以成为一个机会，让人们思考一个地方珍视什么，以及游客离开时应该留下些什么。`
  });
})();