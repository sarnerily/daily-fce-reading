(function () {
  "use strict";
  if (readings.some((reading) => reading.date === "2026-12-08")) return;
  readings.push({
    date: "2026-12-08",
    type: "part6",
    exerciseType: "gapped-text",
    title: "A Stage Built from Fragments",
    level: "Cambridge B2 First / FCE",
    pointsPerQuestion: 2,
    totalScore: 12,
    vocabulary: [
      ["measurement","n.","测量；尺寸"],["hangman","n.","刽子手"],["supermarket","n.","超市"],["illuminate","v.","照亮"],["floorboard","n.","木地板"],
      ["freezing","adj.","极冷的"],["repetition","n.","重复"],["passport","n.","护照"],["by no means","phr.","绝不；决不"],["antique","adj./n.","古董的；古董"],
      ["waste","n./v.","浪费；废弃物"],["ocean","n.","海洋"],["manage","v.","管理；设法做到"],["CD-ROM","n.","只读光盘"],["vary","v.","变化"],
      ["policeman","n.","警察"],["guilty","adj.","有罪的"],["glad","adj.","高兴的"],["annoy","v.","使恼怒"],["in public","phr.","公开地"],
      ["crew","n.","团队；全体工作人员"],["arrive","v.","到达"],["anthropology","n.","人类学"],["funny","adj.","滑稽的"],["sword","n.","剑"],
      ["mathematics","n.","数学"],["lipstick","n.","口红"],["puppeteer","n.","木偶操纵者"],["put on","phr. v.","上演；穿上"],["excited","adj.","兴奋的"],
      ["project","n.","项目"],["bulb","n.","灯泡"],["prepare","v.","准备"],["intrigue","v.","引起兴趣"],["living","adj./n.","生活着的；生计"],
      ["indeed","adv.","事实上；确实"],["strike","v.","给……留下印象；撞击"],["worth","adj.","值得的"],["part from","phr. v.","与……分离"],["course","n.","课程"]
    ].map(([word,partOfSpeech,meaning])=>({word,partOfSpeech,meaning,example:`The article uses “${word}” in context.`})),
    passage: `When the doors of the old Lantern Theatre reopened last spring, few people expected to find a group of puppeteers working behind its dusty stage. The building had been closed for nearly twenty years, and much of its equipment had disappeared. Yet a small theatre company had decided to put on a new production based on a performance that had once been popular among travelling sailors.

The project began when the former theatre manager donated a box of personal belongings. Among them was an old CD-ROM labelled simply "The Ocean Show, 1998". The director was intrigued by the discovery, particularly because nobody could remember seeing the performance itself. She invited a group of volunteers to help examine the material.

[37]

The disc contained a list of objects, a few photographs and several pages of handwritten notes. These suggested that the original production had been performed by a crew of five who travelled between ports. One photograph showed a passport covered in stamps, while another featured a small wooden ship. The notes described freezing nights at sea and the difficulty of finding suitable places to perform.

An anthropology researcher joined the project to investigate the lives of travelling performers. She discovered that the show was not simply entertainment. It reflected the experiences of people who had to leave their families and make a living far from home.

The original story was unusual. A policeman accused a sailor of stealing an antique sword, and the sailor repeatedly insisted that he was not guilty. A hangman appeared towards the end, but instead of frightening the audience, he turned out to be a rather funny character who had forgotten his instructions. In one photograph, the puppeteer had even used lipstick to give the main puppet a surprisingly human expression.

One particular sentence in the old notes struck the researcher. It suggested that the sailor's greatest fear was not punishment, but having to part from his sister without saying goodbye.

[38]

Restoring the theatre presented a different set of problems. The building was freezing during the winter, and several floorboards had become loose. The team had to manage the project with very limited money. A nearby supermarket agreed to donate some cardboard boxes and packaging materials, which could be used to prepare temporary stage decorations.

Rather than throw everything away, the volunteers tried to reduce waste by repairing old equipment wherever possible. They also wanted the new production to look different from the original photographs, so the colours and background scenery were allowed to vary.

The stage was small, which meant that every measurement mattered. The director asked a mathematics teacher to help calculate the height and distance between the different objects. Even a slight change could affect the way the puppets appeared to move.

[39]

Lighting was another challenge. The original theatre had used simple bulbs, but the new team wanted to illuminate the entire stage without making the puppets look artificial. They tested different arrangements, changing the position of each bulb until the shadows appeared natural.

The main puppeteer spent weeks preparing the movements. She explained that a puppet could appear lifelike only when its movements were carefully controlled. A small movement of the head or hand could communicate an emotion more effectively than a long speech.

During rehearsals, the actors had to put on their puppet costumes and repeat the same scenes many times. At first, the constant repetition began to annoy some members of the crew. However, they gradually realised that practice was essential, particularly when several puppets had to move together.

[40]

When the first performance finally took place, the audience arrived earlier than expected. Many children were excited, while some older visitors were simply glad to see the theatre in use again. The performance was not entirely successful: a wooden ship became stuck behind a curtain, and one character appeared several seconds too early.

Nevertheless, the audience laughed at the hangman's confused behaviour and remained interested in the story. After the performance, the director invited people to discuss whether the sailor was really guilty. Some viewers supported the policeman's decision, while others questioned whether the evidence was sufficient.

The discussion became particularly lively when one audience member suggested that the story was less about crime than about the way people judge one another. The director was pleased that the production had created an opportunity to explore such questions in public.

[41]

The company has since organised a short course in puppet-making for local children. Participants learn how to prepare simple figures, control their movements and create short performances of their own. The organisers hope that the project will eventually provide opportunities for young people interested in theatre to develop their skills.

The director believes that the old performance deserves to be remembered, although she has no intention of presenting the new version as an exact historical reconstruction. Some details have been changed because the original records are incomplete. Indeed, she considers this uncertainty an important part of the experience.

[42]

For her, the most rewarding outcome is not simply that an old theatre has reopened, but that a story which might otherwise have disappeared has found a new audience.`,
    options: {
      A: "The disc was by no means a complete archive; it was a collection of fragments that raised more questions than it answered.",
      B: "The measurements were checked repeatedly, because a difference of only a few centimetres could change the way the puppets appeared to move.",
      C: "The organisers were pleased that the conversation continued after the performance, suggesting that the story had reached beyond the stage.",
      D: "The researcher argued that these objects should be treated as evidence of a living community, not simply as antique decorations.",
      E: "For the company, the project is worth continuing only if the history remains open to question.",
      F: "Repetition was not meant to make the actors mechanical; it allowed the crew to respond calmly when something went wrong.",
      G: "A supermarket chain offered to purchase the collection and display it in a new branch near the airport."
    },
    answers: {"37":"A","38":"D","39":"B","40":"F","41":"C","42":"E"},
    explanations: {
      "37":"答案A。前文说明无人记得看过这场演出，因此光盘引发好奇；A解释它并非完整档案，只是零散资料。后文列举物品清单、照片和手写笔记，具体说明资料碎片化。逻辑为发现光盘—资料不完整—列出现存材料。",
      "38":"答案D。these objects指前文光盘、护照、照片、木偶等历史物品。研究人员将它们视为真实群体生活的证据；前文水手与妹妹分离的记录，正展示物品背后的人生经历。随后Restoring转入剧院修复的新阶段。",
      "39":"答案B。measurements对应前文数学老师计算舞台物体高度和距离。B解释反复核对尺寸的原因：几厘米的差异会改变木偶运动的视觉效果。随后转入灯光设计。",
      "40":"答案F。前文演员反复排练，重复让部分工作人员感到厌烦，但他们认识到练习重要。F说明重复并非让演员机械，而是使团队遇到意外时能冷静应对，之后正式演出发生的小故障也与此呼应。",
      "41":"答案C。conversation承接观众演后讨论，beyond the stage总结作品影响不止于演出。后文剧团为儿童开设木偶课程，进一步展示项目的延伸影响。",
      "42":"答案E。前文导演认为资料的不确定性是体验的重要部分；E总结项目只有在历史仍可被讨论时才值得继续。末段进一步指出项目价值在于让可能消失的故事找到新观众。"
    },
    extraOptionExplanation: "多余选项G提到supermarket和collection，看似与文章中的超市、历史资料相关，但正文中超市只捐赠纸箱和包装材料，没有购买收藏品的安排。G属于张冠李戴、无据引申。",
    translation: `一座由零散资料重建的舞台

去年春天，当老灯塔剧院重新开放时，很少有人想到会在布满灰尘的舞台后面发现一群正在工作的木偶演员。这座建筑已经关闭近二十年，许多设备也早已不知去向。然而，一家小型剧团决定根据一部曾经在旅行水手中流行的演出，推出一部新的作品。

这个项目始于前任剧院经理捐赠的一箱个人物品。其中有一张旧CD-ROM，上面只简单地标注着“海洋演出，1998”。导演对这个发现产生了兴趣，尤其是因为没有人记得自己曾经看过这场演出。她邀请了一群志愿者帮助检查这些资料。

［37］这张光盘绝不是一份完整的档案；它只是一系列零散资料，提出的问题甚至比它能够回答的问题还要多。

光盘中包含一份物品清单、几张照片以及几页手写笔记。这些资料表明，最初的演出由五名工作人员组成的团队完成，他们在不同港口之间旅行。一张照片展示了一本盖满印章的护照，另一张则展示了一艘小木船。笔记中描述了海上寒冷的夜晚，以及寻找合适演出场所的困难。

一位人类学研究人员加入了这个项目，以调查流动表演者的生活。她发现，这场演出不仅仅是娱乐活动，它反映了那些不得不离开家人、远离家乡谋生的人的经历。

原来的故事很特别。一名警察指控一名水手偷窃了一把古董剑，而水手则反复坚称自己没有罪。一个刽子手在故事接近结尾时出现，但他并没有吓到观众，反而是一个有些滑稽的人物，因为他竟然忘记了自己的任务。在一张照片中，木偶操纵者甚至使用口红，为主要木偶画出了一个令人惊讶地富有人情味的表情。

旧笔记中的一句话给研究人员留下了深刻印象。它表明，水手最害怕的不是受到惩罚，而是不得不在没有告别的情况下与妹妹分离。

［38］这位研究人员认为，这些物品应该被视为一个真实生活着的群体的证据，而不仅仅是古董装饰品。

修复剧院又带来了另一系列问题。冬天时，建筑内部冷得刺骨，而且有几块木地板已经松动。团队必须在资金非常有限的情况下管理这个项目。附近的一家超市同意捐赠一些纸箱和包装材料，这些材料可以用来制作临时舞台装饰。

志愿者们尽量不把东西直接扔掉，而是通过修理旧设备来减少浪费。他们也希望新演出看起来与原来的照片有所不同，因此允许颜色和背景布景发生变化。

舞台很小，这意味着每一个尺寸都很重要。导演请一位数学老师帮助计算不同物体之间的高度和距离。即使只有轻微的变化，也可能影响木偶呈现出来的运动效果。

［39］这些尺寸经过反复核对，因为即使只有几厘米的差异，也可能改变木偶呈现出来的运动效果。

灯光也是另一个挑战。原来的剧院使用的是简单的灯泡，但新团队希望照亮整个舞台，同时又不让木偶看起来过于虚假。他们测试了不同的布置方式，不断改变每个灯泡的位置，直到阴影看起来足够自然。

主要的木偶操纵者花了数周时间准备各种动作。她解释说，只有当木偶的动作得到精心控制时，它们才能显得栩栩如生。一个小小的头部或手部动作，有时比一大段台词更能传达情感。

在排练期间，演员们必须穿上木偶演出服，并将同一个场景反复练习很多遍。起初，持续不断的重复练习开始让一些工作人员感到厌烦。然而，他们逐渐意识到，练习是必不可少的，尤其是在多个木偶需要同时移动的时候。

［40］重复练习并不是为了让演员的动作变得机械，而是为了让整个团队在出现问题时能够冷静应对。

当第一场演出终于举行时，观众比预期更早到达。许多孩子非常兴奋，而一些年长的观众则只是很高兴看到剧院重新投入使用。演出并非完全成功：一艘木船卡在了幕布后面，还有一个人物比预定时间提前了好几秒出场。

尽管如此，观众还是被刽子手令人困惑的行为逗笑了，并且一直对故事保持着兴趣。演出结束后，导演邀请大家讨论水手是否真的有罪。一些观众支持警察的决定，另一些人则质疑证据是否充分。

当一位观众提出，这个故事与其说是关于犯罪，不如说是关于人们如何相互评判时，讨论变得尤其热烈。导演很高兴这部作品创造了一个让人们公开探讨这些问题的机会。

［41］组织者很高兴演出结束后讨论仍在继续，这说明这个故事的影响已经超出了舞台本身。

此后，公司为当地儿童组织了一期木偶制作短期课程。参与者学习如何准备简单的木偶、控制它们的动作，并创作自己的短剧。组织者希望，这个项目最终能够为对戏剧感兴趣的年轻人提供发展技能的机会。

导演认为，这部旧作品值得被记住，尽管她并不打算将新版本呈现为完全准确的历史复原。由于原始记录并不完整，一些细节已经发生了改变。事实上，她认为这种不确定性正是整个体验的重要组成部分。

［42］对于这个剧团来说，只有在历史仍然允许人们提出疑问、进行探讨的情况下，这个项目才值得继续。

对她而言，最有意义的成果不仅仅是老剧院重新开放，而是一个原本可能消失的故事重新拥有了新的观众。`
  });
})();