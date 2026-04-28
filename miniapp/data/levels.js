const levels = [
  {
    id: "credit",
    title: "同事抢功",
    intro: "你需要在不直接翻脸的前提下，把属于你的东西拿回来。",
    nodes: [
      {
        id: "n1",
        speaker: "周会现场",
        sceneText: "老板刚夸完项目进展，你和同事一起站在屏幕前。",
        line: "这个项目主要还是我推进的，细节部分大家一起配合得不错。",
        options: [
          { text: "顺着补一句，把自己的贡献放回桌面。", feedback: "你没有撕破脸，但也没有继续隐身。", delta: { relation: 1, face: 2, self: 1 } },
          { text: "先不拆台，会后再说。", feedback: "场面保住了，但委屈也一起存下了。", delta: { relation: 1, face: 2, self: -2 }, next: "n2_soft" },
          { text: "直接纠正分工。", feedback: "真相说出来了，空气也冷了。", delta: { relation: -2, face: -1, self: 3 }, next: "n2_hard" }
        ]
      },
      {
        id: "n2_soft",
        speaker: "老板",
        sceneText: "老板转头看向你。",
        line: "你这边还有什么补充吗？",
        options: [
          { text: "补充自己负责的关键部分。", feedback: "你把分工讲清了。", delta: { relation: 1, face: 2, self: 2 } },
          { text: "说大家配合得很好。", feedback: "和气值高，但署名也被你让了。", delta: { relation: 2, face: 2, self: -3 } },
          { text: "指出刚才的描述不够准确。", feedback: "你在扳正，但大家都开始紧张。", delta: { relation: -1, face: 0, self: 3 } }
        ]
      },
      {
        id: "n2_hard",
        speaker: "老板",
        sceneText: "你已经把场子点破了。",
        line: "那你具体展开一下。",
        options: [
          { text: "用事实收尾。", feedback: "你把矛头重新拉回了工作本身。", delta: { relation: 1, face: 2, self: 2 } },
          { text: "再补一刀。", feedback: "边界清楚了，关系也彻底绷住了。", delta: { relation: -2, face: 0, self: 3 } },
          { text: "缓和一下。", feedback: "你给了自己和对方一点台阶。", delta: { relation: 0, face: 3, self: 1 } }
        ]
      },
      {
        id: "n3",
        speaker: "会后走廊",
        sceneText: "同事追上来试探你的底线。",
        line: "你不会介意吧，我刚才就是顺口一说。",
        options: [
          { text: "给台阶也给边界。", feedback: "你把边界落了地。", delta: { relation: 1, face: 2, self: 2 } },
          { text: "直接表态介意。", feedback: "信息清楚，但防御也起来了。", delta: { relation: -2, face: 0, self: 3 } },
          { text: "吞下去。", feedback: "表面过去了，后患还在。", delta: { relation: 1, face: 1, self: -3 } }
        ]
      }
    ]
  },
  {
    id: "overtime",
    title: "老板说“你顺手做一下”",
    intro: "难点不是做不做，而是你怎么不被“顺手”长期绑架。",
    nodes: [
      {
        id: "n1",
        speaker: "老板私聊",
        sceneText: "你刚合上电脑，准备下班。",
        line: "这个你顺手补一下，今晚给我吧。",
        options: [
          { text: "好的，我现在处理。", feedback: "今晚的安排基本阵亡。", delta: { relation: 2, face: 2, self: -3 }, next: "n2_take" },
          { text: "我今晚已有安排，明早给您可以吗？", feedback: "你没硬刚，也没把自己当电源。", delta: { relation: 0, face: 2, self: 3 }, next: "n2_push" },
          { text: "我先评估工作量，再回时间。", feedback: "节奏暂时回到你手里。", delta: { relation: 1, face: 3, self: 2 } }
        ]
      },
      {
        id: "n2_take",
        speaker: "老板",
        sceneText: "对方继续把它包装成小事。",
        line: "很快的，不会耽误你太久。",
        options: [
          { text: "那我先做。", feedback: "你默认了临时插单。", delta: { relation: 1, face: 1, self: -2 } },
          { text: "您帮我定优先级。", feedback: "你把代价摆到了台面。", delta: { relation: 1, face: 3, self: 2 } },
          { text: "先给我最小标准。", feedback: "你在压缩这件事。", delta: { relation: 2, face: 3, self: 1 } }
        ]
      },
      {
        id: "n2_push",
        speaker: "老板",
        sceneText: "老板不太想让这件事留到明天。",
        line: "客户有点急，最好今晚先有个版本。",
        options: [
          { text: "今晚先给最小版。", feedback: "你保住了一部分边界。", delta: { relation: 1, face: 3, self: 2 } },
          { text: "今晚确实不方便。", feedback: "界限更清楚了。", delta: { relation: -1, face: 1, self: 3 } },
          { text: "以后这类需求要提前进排期。", feedback: "你把问题转成了流程。", delta: { relation: 1, face: 3, self: 2 } }
        ]
      },
      {
        id: "n3",
        speaker: "第二天早会",
        sceneText: "需求交了，领导像什么都没发生过。",
        line: "以后这种事你都盯着点。",
        options: [
          { text: "明白，我后面会提前对齐。", feedback: "默认责任一起接住了。", delta: { relation: 2, face: 2, self: -3 } },
          { text: "可以，但要明确归口。", feedback: "你把问题推回了流程。", delta: { relation: 1, face: 3, self: 2 } },
          { text: "那需要同步调整优先级。", feedback: "你在谈资源置换。", delta: { relation: -1, face: 2, self: 3 } }
        ]
      }
    ]
  },
  {
    id: "review",
    title: "绩效被压了",
    intro: "这关不只是争结果，更是学会怎么把自己的成绩讲成别人听得懂的话。",
    nodes: [
      {
        id: "n1",
        speaker: "领导",
        sceneText: "绩效对话刚开始，对方就给了你一个很模糊的评价。",
        line: "整体还行，但还没到超预期。",
        options: [
          { text: "先问标准。", feedback: "你在逼评价标准更具体。", delta: { relation: 1, face: 3, self: 2 } },
          { text: "直接不服。", feedback: "真实感受出来了，但对方防御也起来了。", delta: { relation: -1, face: 1, self: 3 } },
          { text: "先听完。", feedback: "你把节奏让给了对方。", delta: { relation: 2, face: 2, self: -1 } }
        ]
      },
      {
        id: "n2",
        speaker: "你自己",
        sceneText: "很多真正的功劳并没有自然出现在对方叙述里。",
        line: "你决定怎么把这些事实放回桌上？",
        options: [
          { text: "列事实。", feedback: "你把模糊判断拉回了证据。", delta: { relation: 1, face: 3, self: 2 } },
          { text: "先吞下。", feedback: "平静保住了，成绩也一起被吞掉了。", delta: { relation: 1, face: 2, self: -3 } },
          { text: "先讲委屈。", feedback: "更像情绪，不像证据。", delta: { relation: -1, face: 1, self: 2 } }
        ]
      },
      {
        id: "n3",
        speaker: "领导",
        sceneText: "对方给出一句最容易让人上头的话。",
        line: "这些很多都是你应该做的。",
        options: [
          { text: "追问更高标准。", feedback: "你继续逼评价体系落地。", delta: { relation: 1, face: 3, self: 2 } },
          { text: "情绪回击。", feedback: "心里话出来了，但领导会觉得你在对着干。", delta: { relation: -1, face: 1, self: 3 } },
          { text: "表面接受。", feedback: "关键问题被一起放走了。", delta: { relation: 2, face: 2, self: -2 } }
        ]
      }
    ]
  }
];

module.exports = {
  levels
};
