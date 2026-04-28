export const packs = [
  {
    id: "workplace",
    title: "职场线",
    kicker: "当前题包",
    summary: "从抢功、甩锅、周末消息到绩效谈判，都是最容易让人上头的工作修罗场。",
    description: "14 个高频修罗场，带一点轻分支，你会慢慢看到自己惯用的社交打法。",
    status: "available",
    upcoming: ["升职答辩", "跨部门扯皮", "年会敬酒修罗场"]
  },
  {
    id: "romance",
    title: "恋爱线",
    kicker: "当前可玩",
    summary: "冷淡回复、吵架后的第一句、纪念日翻车，这一线会更吃情绪节奏和分支选择。",
    description: "6 个恋爱修罗场，节点更长，反馈更情绪化，也更适合重玩和传播。",
    status: "available",
    upcoming: ["见家长第一顿饭", "前任突然出现", "同居分工翻车"]
  },
  {
    id: "family",
    title: "人情世故线",
    kicker: "当前可玩",
    summary: "催婚、借钱、饭局、亲戚打听工资，这一线更像现实版修罗场，没一个标准答案能全身而退。",
    description: "首批 9 个高共鸣关卡，场景更熟、更刺、更容易让人代入和吵起来。",
    status: "available",
    upcoming: ["照顾长辈分工", "红包金额被比较", "临时托你办事"]
  }
];

export const levels = [
  {
    id: "credit",
    packId: "workplace",
    title: "同事抢功",
    summary: "周会上他顺手把你的核心贡献，说成了“大家一起配合”。",
    intro: "你需要在不直接翻脸的前提下，把属于你的东西拿回来。",
    difficulty: "中",
    tags: ["关系博弈", "会场修罗场", "2分钟"],
    nodes: [
      {
        id: "n1",
        speaker: "周会现场",
        sceneText: "老板刚夸完项目进展，你和同事一起站在屏幕前。气氛很顺，但下一秒他抢先开口了。",
        line: "这个项目整体还是我在往前推，细节这块大家都帮了不少。",
        options: [
          {
            tone: "柔性回拉",
            text: "我顺着补一句，把最难啃的需求和交付节奏那段接过去。",
            feedback: "你没有当场撕破脸，但轻轻把自己的贡献放回了桌面。",
            delta: { relation: 1, face: 2, self: 1 }
          },
          {
            tone: "先忍后算",
            text: "笑着点头，先不拆台，等会后再说。",
            feedback: "场面保住了，但你心里已经记下一笔。",
            delta: { relation: 1, face: 2, self: -2 },
            next: "n2_soft"
          },
          {
            tone: "正面扳正",
            text: "我直接接一句：这块主要还是我在推，刚才那说法不太准。",
            feedback: "真相是讲出来了，但空气也明显冷了两度。",
            delta: { relation: -2, face: -1, self: 3 },
            next: "n2_hard"
          }
        ]
      },
      {
        id: "n2_soft",
        speaker: "老板",
        sceneText: "老板转头看向你，像是想确认细节，但也像在看你会不会接这个球。",
        line: "你这边还有什么补充吗？",
        options: [
          {
            tone: "事实补位",
            text: "我补一下关键难点和推进路径，这部分主要是我来扛的。",
            feedback: "你把分工讲清了，语气还算平稳，老板开始听进去了。",
            delta: { relation: 1, face: 2, self: 2 }
          },
          {
            tone: "继续和气",
            text: "没有，我们配合得挺好的。",
            feedback: "你把和气值拉满了，也把自己的署名让得差不多了。",
            delta: { relation: 2, face: 2, self: -3 }
          },
          {
            tone: "轻度纠偏",
            text: "有，我觉得刚才对分工的描述需要更准确一点。",
            feedback: "你试图扳正，但这个时机让所有人都开始竖耳朵。",
            delta: { relation: -1, face: 0, self: 3 }
          }
        ]
      },
      {
        id: "n2_hard",
        speaker: "老板",
        sceneText: "你已经把场子点破了，老板接下来看的不是内容，而是你能不能把局势收回来。",
        line: "那你具体展开一下。",
        options: [
          {
            tone: "用事实收尾",
            text: "我把需求拆解、交付节奏和客户改稿那段完整说一下。",
            feedback: "你把矛头从人身对线重新拉回了工作事实上。",
            delta: { relation: 1, face: 2, self: 2 }
          },
          {
            tone: "再补一刀",
            text: "主要是我这边在推进，后面再请同事补充配合部分。",
            feedback: "你把边界划得很清楚，但同事那边已经彻底绷住了。",
            delta: { relation: -2, face: 0, self: 3 }
          },
          {
            tone: "缓和一下",
            text: "我把自己负责的部分说清楚，避免大家理解偏掉。",
            feedback: "你给了自己一个台阶，也给了别人一点下来的空间。",
            delta: { relation: 0, face: 3, self: 1 }
          }
        ]
      },
      {
        id: "n3",
        speaker: "会后走廊",
        sceneText: "同事追上来，语气很松，但眼神里在试探你的底线。",
        line: "你别介意啊，我刚刚就是顺嘴那么一带。",
        options: [
          {
            tone: "给台阶也给边界",
            text: "没事，但这种涉及分工的话，下次还是说准一点吧。",
            feedback: "你给了台阶，也把边界落了地。",
            delta: { relation: 1, face: 2, self: 2 }
          },
          {
            tone: "直接表态",
            text: "我介意，那样说对我不公平。",
            feedback: "信息非常清楚，但对方已经开始防御了。",
            delta: { relation: -2, face: 0, self: 3 }
          },
          {
            tone: "吞下去",
            text: "哈哈，没事没事。",
            feedback: "你把冲突吞下去了，对方也默认你能接受这种处理。",
            delta: { relation: 1, face: 1, self: -3 }
          }
        ]
      },
      {
        id: "n4",
        speaker: "下周分工",
        sceneText: "老板又把你们安排到一个新项目里。这次你知道，模糊边界就是给后面埋雷。",
        line: "你们两个再配一次，这个项目还按之前那种方式走。",
        options: [
          {
            tone: "提前拆雷",
            text: "可以，我建议这次把职责范围和对外口径先写清楚。",
            feedback: "你把合作接住了，也提前把地雷挖了出来。",
            delta: { relation: 2, face: 3, self: 2 }
          },
          {
            tone: "继续顺滑",
            text: "没问题，我来配合。",
            feedback: "你继续维持表面顺滑，但风险几乎原封不动留了下来。",
            delta: { relation: 1, face: 1, self: -2 }
          },
          {
            tone: "拆开负责",
            text: "我希望能拆开负责，避免重复沟通成本。",
            feedback: "你把意图表达得很明确，但合作关系也彻底紧了起来。",
            delta: { relation: -1, face: 1, self: 3 }
          }
        ]
      },
      {
        id: "n4_showdown",
        speaker: "会议室余震",
        sceneText: "你前面已经把边界打得很直白了，这次新项目一来，老板和同事都在看你还会不会继续把话说穿。",
        line: "既然你对分工这么在意，这次你想怎么定规则？",
        options: [
          {
            tone: "当场写死",
            text: "这次我要求把职责和对外汇报口径直接写进共享文档，谁负责什么当场定。 ",
            feedback: "你不再给模糊空间，整个局也第一次被你逼着走向规则化。 ",
            delta: { relation: 0, face: 2, self: 3 }
          },
          {
            tone: "话硬但留余地",
            text: "我可以继续合作，但前提是这次所有贡献都按事实讲，不再靠默契。 ",
            feedback: "这句不软，但也没有把关系彻底焊死，属于很有张力的控场。 ",
            delta: { relation: 1, face: 2, self: 3 }
          },
          {
            tone: "直接拆伙",
            text: "如果还按之前那套模糊方式走，我就不接这个合作。 ",
            feedback: "这已经不是提醒，是摊牌。整个会议室都会立刻知道你今天不是来继续忍的。 ",
            delta: { relation: -2, face: 0, self: 3 }
          }
        ]
      },
      {
        id: "n5_chain",
        speaker: "老板",
        sceneText: "你前面对同事的纠偏和这轮定规则，已经让老板意识到这不是一场小摩擦，而是团队合作方式要被重写了。",
        line: "行，那这次你起个分工文档，今天下班前发我和他一起确认。",
        options: [
          {
            tone: "拿下主导权",
            text: "可以，我来起草，但我会把责任、口径和汇报方式都一起写清。 ",
            feedback: "你不只是顶住了，还把这局从抢功翻到了重写规则。 ",
            delta: { relation: 2, face: 3, self: 3 }
          },
          {
            tone: "稳稳接住",
            text: "可以，我先出一个不带情绪的版本，重点把协作边界落地。 ",
            feedback: "这不是最爽的一种赢法，但它很像一个真正能改变后续合作体验的收束。 ",
            delta: { relation: 2, face: 3, self: 2 }
          },
          {
            tone: "顺势补刀",
            text: "可以，也建议以后项目开头就由您来拍板分工，不然这类误差还会继续。 ",
            feedback: "你趁势又扎了一针，规则更清楚了，场面也更冷了。 ",
            delta: { relation: -1, face: 1, self: 3 }
          }
        ]
      }
    ]
  },
  {
    id: "overtime",
    packId: "workplace",
    title: "老板说“你顺手做一下”",
    summary: "晚上 6:20，一个临时需求从天而降，语气还特别轻描淡写。",
    intro: "难点不是做不做，而是你怎么不被“顺手”两个字长期绑架。",
    difficulty: "中",
    tags: ["边界感", "临时加活", "2分钟"],
    nodes: [
      {
        id: "n1",
        speaker: "老板私聊",
        sceneText: "你刚合上电脑，地铁路线都已经在脑子里排好了。",
        line: "这个你顺手补一下，今晚发我。",
        options: [
          {
            tone: "直接接",
            text: "好的，我现在处理。",
            feedback: "你接得很快，但今晚的安排基本已经宣布阵亡。",
            delta: { relation: 2, face: 2, self: -3 },
            next: "n2_take"
          },
          {
            tone: "体面协商",
            text: "我今晚已经有安排了，明早十点前给您，行吗？",
            feedback: "你没有硬刚，但你也没把自己当成无限电源。",
            delta: { relation: 0, face: 2, self: 3 },
            next: "n2_push"
          },
          {
            tone: "先夺节奏",
            text: "我先看下量，十分钟后给您回个准确时间。",
            feedback: "你把“顺手”改成了可讨论的事情，节奏暂时回到了你手里。",
            delta: { relation: 1, face: 3, self: 2 }
          }
        ]
      },
      {
        id: "n2_take",
        speaker: "老板",
        sceneText: "对方看你接得这么顺，继续把这件事包装成小事。",
        line: "很快，耽误不了你多久。",
        options: [
          {
            tone: "继续吞",
            text: "那我先做，可能晚点发您。",
            feedback: "你接住了压力，但默认了临时插单的节奏。",
            delta: { relation: 1, face: 1, self: -2 }
          },
          {
            tone: "要优先级",
            text: "如果今晚一定要出，我手头那个 A 任务就得往后放，您帮我拍个优先级。",
            feedback: "你没有拒绝，只是把代价摆到了台面上。",
            delta: { relation: 1, face: 3, self: 2 }
          },
          {
            tone: "压缩范围",
            text: "那您给我一个最小交付标准，我先保住必须版本。",
            feedback: "你开始给这件事压缩体积，也减少了无边界加班的风险。",
            delta: { relation: 2, face: 3, self: 1 }
          }
        ]
      },
      {
        id: "n2_push",
        speaker: "老板",
        sceneText: "老板显然不太想让这件事留到明天，正在尝试再往你这边压一步。",
        line: "客户有点急，最好今晚先有个版本。",
        options: [
          {
            tone: "给最小承诺",
            text: "我今晚可以先给最小版，完整版本明早补齐。",
            feedback: "你保住了一部分边界，也没把门完全关死。",
            delta: { relation: 1, face: 3, self: 2 }
          },
          {
            tone: "继续拒绝",
            text: "今晚确实不方便，我明早优先处理。",
            feedback: "你把界限说得更明白了，但好感度也在往下掉。",
            delta: { relation: -1, face: 1, self: 3 }
          },
          {
            tone: "转向流程",
            text: "可以，但需要明确以后这类需求提前多久进入排期。",
            feedback: "你借这个口把临时加活变成了流程问题。",
            delta: { relation: 1, face: 3, self: 2 }
          }
        ]
      },
      {
        id: "n3",
        speaker: "同事私聊",
        sceneText: "你正准备动手，同事突然发来一句熟悉又没什么帮助的话。",
        line: "这个其实本来就该他提前说，不是你现在补锅。",
        options: [
          {
            tone: "先保命",
            text: "先不聊了，我先把交付保住。",
            feedback: "你很现实，知道今晚最重要的是别炸锅。",
            delta: { relation: 0, face: 2, self: 1 }
          },
          {
            tone: "拉协作",
            text: "你能帮我看一眼结构吗？我尽量少加班。",
            feedback: "你把个人扛变成了协作求生，局面稍微轻了一点。",
            delta: { relation: 2, face: 2, self: 1 }
          },
          {
            tone: "准备秋后算账",
            text: "明天我要把这次优先级和流程问题一起说清楚。",
            feedback: "你没有把委屈留在心里，而是准备下一轮修规则。",
            delta: { relation: 0, face: 1, self: 3 }
          }
        ]
      },
      {
        id: "n4",
        speaker: "第二天早会",
        sceneText: "需求交了，老板看起来挺自然，像昨晚那场突袭只是日常操作。",
        line: "以后这种事你都盯着点。",
        options: [
          {
            tone: "默默接锅",
            text: "明白，我后面会提前对齐。",
            feedback: "你把锅默默接住了，也把未来的默认责任一起接住了。",
            delta: { relation: 2, face: 2, self: -3 }
          },
          {
            tone: "推回流程",
            text: "可以，但需要明确归口，不然很容易临时漏出来。",
            feedback: "你把问题从个人态度，推回了流程本身。",
            delta: { relation: 1, face: 3, self: 2 }
          },
          {
            tone: "谈资源置换",
            text: "如果让我负责这类问题，需要同步调整我现有任务优先级。",
            feedback: "你把边界说得很清楚，代价是你不再那么“好使”。",
            delta: { relation: -1, face: 2, self: 3 }
          }
        ]
      }
    ]
  },
  {
    id: "pricing",
    packId: "workplace",
    title: "客户压价",
    summary: "报价刚发出去，对方就拿着别家便宜 30% 的数字来压你。",
    intro: "真正难的不是守价，而是在不降身价的情况下继续推进。",
    difficulty: "中",
    tags: ["谈判", "销售修罗场", "2分钟"],
    nodes: [
      {
        id: "n1",
        speaker: "客户电话",
        sceneText: "你刚把报价单发过去，对方几乎没有停顿，语气还带着一点“看你怎么接”的从容。",
        line: "你们这价有点高了吧，别人家比你们低三成。",
        options: [
          {
            tone: "拆比较口径",
            text: "您方便说下对方那个价都包含什么吗？我先确认是不是在比同一件事。",
            feedback: "你没有立刻降价，而是先去拆对方的牌。",
            delta: { relation: 1, face: 3, self: 2 }
          },
          {
            tone: "做低配方案",
            text: "我可以帮您缩一下范围，先做个低配版。",
            feedback: "你给了台阶，也保住了一部分价值。",
            delta: { relation: 2, face: 2, self: 1 }
          },
          {
            tone: "硬边界",
            text: "那您也可以先选更适合预算的方案。",
            feedback: "你姿态很硬，但这通电话也瞬间变得锋利起来。",
            delta: { relation: -2, face: 0, self: 3 }
          }
        ]
      },
      {
        id: "n2",
        speaker: "客户",
        sceneText: "对方听出你没有马上松口，开始抛出那种最常见也最容易让人上头的承诺。",
        line: "你这次先便宜点做，后面长期合作少不了。",
        options: [
          {
            tone: "首单有边界",
            text: "长期合作可以聊，但第一单也不能一点边界都没有。",
            feedback: "你没有把未来幻想当成今天让利的理由。",
            delta: { relation: 1, face: 3, self: 2 }
          },
          {
            tone: "先拿下再说",
            text: "没问题，先合作起来最重要。",
            feedback: "你赌的是未来，可对方现在已经知道你会退。",
            delta: { relation: 2, face: 1, self: -3 }
          },
          {
            tone: "把饼写下来",
            text: "可以，那我们把后续合作条件先写清楚。",
            feedback: "你接住了饼，但顺手要求对方把饼落到纸上。",
            delta: { relation: 1, face: 3, self: 3 }
          }
        ]
      },
      {
        id: "n3",
        speaker: "老板",
        sceneText: "挂掉电话后，老板只问了一个会让人血压微升的问题。",
        line: "这单能不能拿下？",
        options: [
          {
            tone: "守基本盘",
            text: "能谈，但需要砍掉部分交付内容。",
            feedback: "你给了希望，也守住了基本盘。",
            delta: { relation: 2, face: 3, self: 2 }
          },
          {
            tone: "讲风险",
            text: "客户预算和预期差太远，硬接风险很高。",
            feedback: "你在讲事实，但老板未必喜欢这种冷水。",
            delta: { relation: -1, face: 2, self: 3 }
          },
          {
            tone: "继续让利",
            text: "我再试着压一压我们这边空间。",
            feedback: "你把压力往自己这边多揽了一层。",
            delta: { relation: 1, face: 1, self: -2 }
          }
        ]
      },
      {
        id: "n4",
        speaker: "客户最终通牒",
        sceneText: "晚上，对方发来一句话，像是在把你往最后的决策口推。",
        line: "今晚前给我最终价，不然我找别人。",
        options: [
          {
            tone: "两版方案",
            text: "我给您两版方案，您按优先级选。",
            feedback: "你把对抗改成了选择题，话语权重新回到桌面上。",
            delta: { relation: 2, face: 3, self: 2 }
          },
          {
            tone: "不降价加保障",
            text: "价格不变，但我加一个交付保障。",
            feedback: "你没有退价，而是尝试用确定性换信任。",
            delta: { relation: 1, face: 3, self: 2 }
          },
          {
            tone: "接受谈崩",
            text: "那您先对比，我们不做亏损单。",
            feedback: "你守住了边界，也接受了可能谈崩的结果。",
            delta: { relation: -2, face: 1, self: 3 }
          }
        ]
      }
    ]
  },
  {
    id: "meeting",
    packId: "workplace",
    title: "开会被点名",
    summary: "会上老板突然问你一个你没准备好的问题，所有人都在看你怎么接。",
    intro: "最难的不是不知道，而是你怎么在不知道的时候不失速。",
    difficulty: "中",
    tags: ["会议现场", "临场反应", "2分钟"],
    nodes: [
      {
        id: "n1",
        speaker: "老板",
        sceneText: "PPT 正在翻页，老板突然停住，直接点到了你的名字。",
        line: "这个数据你怎么看？",
        options: [
          {
            tone: "缩小问题",
            text: "我先确认下您说的是同比还是环比这组。",
            feedback: "你先把问题缩小，至少没有一脚踩空。",
            delta: { relation: 1, face: 3, self: 1 }
          },
          {
            tone: "先说框架",
            text: "我先说一个大概判断，细节我会后补齐。",
            feedback: "你没有僵住，但你已经把后续补锅预约上了。",
            delta: { relation: 1, face: 2, self: 1 }
          },
          {
            tone: "坚持准确",
            text: "这个口径我需要再核实一下，现在说不严谨。",
            feedback: "你保住了准确性，但现场气压明显抖了一下。",
            delta: { relation: -1, face: 1, self: 3 }
          }
        ]
      },
      {
        id: "n2",
        speaker: "老板",
        sceneText: "对方没有放过你，反而继续追，像是在看你到底能不能接得住。",
        line: "你不是一直在跟这块吗？",
        options: [
          {
            tone: "讲边界",
            text: "我跟的是执行推进，这个口径是另一条线，我补齐后马上同步。",
            feedback: "你把责任边界说清楚了，也尽量没让场面太难看。",
            delta: { relation: 1, face: 3, self: 2 }
          },
          {
            tone: "部分背锅",
            text: "是我刚才表达不完整，我现在把我知道的部分先说清。",
            feedback: "你接住了压力，但也默默背下了一部分锅。",
            delta: { relation: 2, face: 2, self: -1 }
          },
          {
            tone: "继续硬稳",
            text: "这个问题我现在硬答容易误导，建议我会后给准确版。",
            feedback: "你很稳，但也把自己放到了更硬的对抗位上。",
            delta: { relation: -1, face: 2, self: 3 }
          }
        ]
      },
      {
        id: "n3",
        speaker: "同事",
        sceneText: "旁边同事突然插了一句，像帮忙，又像顺手把你往下按了一下。",
        line: "这个我们上周不是提过吗？",
        options: [
          {
            tone: "接回话头",
            text: "上周提的是方向，这次老板问的是具体口径，我补完整后同步大家。",
            feedback: "你把话头接回来，没让对方那句变成定性。",
            delta: { relation: 1, face: 3, self: 2 }
          },
          {
            tone: "轻推回去",
            text: "对，所以上周我也在等这边统一口径。",
            feedback: "你把风险轻轻推了回去，场子暂时还稳。",
            delta: { relation: 0, face: 2, self: 2 }
          },
          {
            tone: "当场纠偏",
            text: "你说的不是同一个问题。",
            feedback: "你纠正得很直接，但会场也因此更像对线了。",
            delta: { relation: -2, face: 0, self: 3 }
          }
        ]
      },
      {
        id: "n4",
        speaker: "会后",
        sceneText: "散会后老板单独叫住你，语气没炸，但明显不满意。",
        line: "以后别让我在会上接不住。",
        options: [
          {
            tone: "先收态度",
            text: "明白，我以后会提前准备这类备答。",
            feedback: "你给了一个最安全的收尾，但很多结构问题仍然留着。",
            delta: { relation: 2, face: 2, self: -2 }
          },
          {
            tone: "态度+条件",
            text: "可以，也希望关键口径能更早同步给到我。",
            feedback: "你把话说得够体面，也没有把问题全吞下去。",
            delta: { relation: 1, face: 3, self: 2 }
          },
          {
            tone: "明确边界",
            text: "如果要我背这块，需要更早让我介入，不然现场一定会失真。",
            feedback: "你把边界摊开了，代价是对方会觉得你没那么顺手。",
            delta: { relation: -1, face: 2, self: 3 }
          }
        ]
      }
    ]
  },
  {
    id: "blame",
    packId: "workplace",
    title: "同事甩锅",
    summary: "项目延误，群里一追责，对方第一反应就是把问题指向你。",
    intro: "这关的难点不是证明自己没错，而是你怎么在公开场合把节奏重新夺回来。",
    difficulty: "偏高",
    tags: ["群聊翻车", "责任归属", "2分钟"],
    nodes: [
      {
        id: "n1",
        speaker: "项目群",
        sceneText: "项目延期了，老板刚问进展，同事已经先一步在群里发话。",
        line: "这个部分卡住主要是因为你那边材料没及时给我。",
        options: [
          {
            tone: "时间线澄清",
            text: "我先补个时间线，材料是在周二 3 点前发出的。",
            feedback: "你没有情绪化，但你已经开始把战场往事实拉了。",
            delta: { relation: 0, face: 3, self: 2 }
          },
          {
            tone: "想私下处理",
            text: "我先私聊你，我们把信息对齐下。",
            feedback: "你想保关系，但群里的默认版本已经先飞出去了。",
            delta: { relation: 1, face: 1, self: -1 },
            next: "n2_private"
          },
          {
            tone: "直接打回去",
            text: "这不对，真正卡住的是你周三以后一直没推进。",
            feedback: "你很快把锅推回去了，但场面也瞬间变成对撞现场。",
            delta: { relation: -2, face: 0, self: 3 },
            next: "n2_hard"
          }
        ]
      },
      {
        id: "n2_private",
        speaker: "老板",
        sceneText: "老板进群了，群里现在只有一个问题：谁接着收拾残局。",
        line: "现在谁来负责解决？",
        options: [
          {
            tone: "先接活后复盘",
            text: "我先把缺口补齐，但也建议把节点责任同步清楚。",
            feedback: "你先保进度，再埋一个复盘钩子，是比较稳的处理。",
            delta: { relation: 2, face: 3, self: 1 }
          },
          {
            tone: "争清白",
            text: "我可以接，但需要先确认卡点到底在哪一段。",
            feedback: "你没有急着接锅，而是在争一口事实上的清白。",
            delta: { relation: 1, face: 3, self: 2 }
          },
          {
            tone: "拒绝背锅",
            text: "这不是我单边能解决的，问题不在我这一步。",
            feedback: "你守住了边界，但老板未必喜欢这种公开拆解。",
            delta: { relation: -1, face: 1, self: 3 }
          }
        ]
      },
      {
        id: "n2_hard",
        speaker: "老板",
        sceneText: "群里已经有火药味了，老板现在最在意的是谁能把局面先按住。",
        line: "先别争，谁把今天的问题解决掉？",
        options: [
          {
            tone: "先灭火",
            text: "我先拉个时间线和缺口列表，把今天能补的先补掉。",
            feedback: "你先切掉了情绪，老板会更愿意听你后面说事实。",
            delta: { relation: 1, face: 3, self: 2 }
          },
          {
            tone: "继续对线",
            text: "可以解决，但得先讲清不是我这一环卡住的。",
            feedback: "你在争一口气，但老板只会觉得你此刻不够省心。",
            delta: { relation: -1, face: 1, self: 3 }
          },
          {
            tone: "拉所有人下场",
            text: "需要大家一起补，不然我一个人接不住。",
            feedback: "你没让自己单独扛，但责任也因此更模糊了。",
            delta: { relation: 1, face: 2, self: 1 }
          }
        ]
      },
      {
        id: "n3",
        speaker: "私聊",
        sceneText: "同事立刻来私聊，语气熟练得像以前就这么操作过。",
        line: "你先帮我扛一下，回头请你吃饭。",
        options: [
          {
            tone: "要求更正",
            text: "不行，你得在群里补充清楚事实。",
            feedback: "你把问题明确打回去，至少这次不会被轻飘飘糊过去。",
            delta: { relation: -2, face: 2, self: 3 }
          },
          {
            tone: "先扛再说",
            text: "这次我先接，但复盘时要写清楚节点。",
            feedback: "你救了眼前，也默认了自己还得继续补第二轮锅。",
            delta: { relation: 2, face: 2, self: -2 }
          },
          {
            tone: "温和逼更正",
            text: "你现在就在群里补一条时间线，我再继续推进。",
            feedback: "你没有撕破脸，但已经把更正变成了必要动作。",
            delta: { relation: 1, face: 3, self: 2 }
          }
        ]
      },
      {
        id: "n4",
        speaker: "复盘会",
        sceneText: "事情勉强收住了，真正决定下次还会不会重演的，是这场复盘怎么开。",
        line: "那我们简单复盘一下这次为什么会延误。",
        options: [
          {
            tone: "系统复盘",
            text: "我建议按时间线和节点责任过一遍，不针对个人。",
            feedback: "你把复盘从人身对线，拉回了系统问题。",
            delta: { relation: 2, face: 3, self: 2 }
          },
          {
            tone: "继续模糊",
            text: "这次主要是协同信息没同步清楚。",
            feedback: "你保了表面和气，但具体问题很可能会再次发生。",
            delta: { relation: 2, face: 2, self: -2 }
          },
          {
            tone: "点名归责",
            text: "我觉得需要明确是谁在哪一步延误了，不然没有意义。",
            feedback: "你对事实很负责，但空气里的火药味也又回来了。",
            delta: { relation: -1, face: 1, self: 3 }
          }
        ]
      }
    ]
  },
  {
    id: "weekend",
    packId: "workplace",
    title: "老板周末发消息",
    summary: "周六上午一句“看到回一下”，足够让人脑内响起警报。",
    intro: "这关比拼的不是勤奋，而是你怎么在不翻脸的情况下守住自己的时间。",
    difficulty: "中",
    tags: ["周末边界", "消息压力", "2分钟"],
    nodes: [
      {
        id: "n1",
        speaker: "工作群",
        sceneText: "周六上午 10 点，你正准备出门，手机突然亮起老板的消息。",
        line: "看到回一下。",
        options: [
          {
            tone: "秒回",
            text: "秒回：在，您说。",
            feedback: "你响应很快，但周末的边界也跟着瞬间松了。",
            delta: { relation: 2, face: 2, self: -2 }
          },
          {
            tone: "先观察",
            text: "先看清还有没有后续消息，再决定怎么接。",
            feedback: "你没有被四个字直接牵着走，节奏还在你这边。",
            delta: { relation: 0, face: 2, self: 2 }
          },
          {
            tone: "故意慢一点",
            text: "过十几分钟再回，避免形成随时待命的默认。",
            feedback: "你在试着给周末留缝，但也冒着对方不满的风险。",
            delta: { relation: -1, face: 1, self: 3 }
          }
        ]
      },
      {
        id: "n2",
        speaker: "老板",
        sceneText: "果然不是随口一问，对方已经把事情带上来了。",
        line: "客户突然要一版说明，今天最好给到。",
        options: [
          {
            tone: "先定范围",
            text: "我先确认下必须版本和最晚时间。",
            feedback: "你先把范围和紧急度讲清，再决定投入多少。",
            delta: { relation: 1, face: 3, self: 2 }
          },
          {
            tone: "直接处理",
            text: "收到，我现在处理。",
            feedback: "你接得毫不迟疑，也默认了周末随时可用。",
            delta: { relation: 2, face: 2, self: -3 }
          },
          {
            tone: "争取留白",
            text: "我今天不在工位，晚上前给简版可以吗？",
            feedback: "你没有完全拒绝，而是在争取一种更像人类的周末。",
            delta: { relation: 0, face: 2, self: 3 }
          }
        ]
      },
      {
        id: "n3",
        speaker: "现实生活",
        sceneText: "家人和对象都已经安排好了今天的行程，现在轮到你给现实做一个决定。",
        line: "他们都在等你出门。",
        options: [
          {
            tone: "取消安排",
            text: "取消安排，先把工作做掉。",
            feedback: "问题是解决了，但你也把这次成本全压到了自己生活上。",
            delta: { relation: 2, face: 2, self: -3 }
          },
          {
            tone: "做最小版",
            text: "争取做一个最小版本，留出大部分时间。",
            feedback: "你在工作和生活之间挤出了一条不算完美但能走的路。",
            delta: { relation: 1, face: 3, self: 2 }
          },
          {
            tone: "守住当天",
            text: "今天不处理，周一补齐。",
            feedback: "你把边界守到了最前面，也接受了周一可能不好看的后果。",
            delta: { relation: -2, face: 0, self: 3 }
          }
        ]
      },
      {
        id: "n4",
        speaker: "周一早会",
        sceneText: "事情过去了，真正决定未来节奏的，是周一这句怎么接。",
        line: "年轻人别太计较时间，关键是结果。",
        options: [
          {
            tone: "态度+流程",
            text: "明白，我后面会尽量保交付，也想把优先级提前对齐。",
            feedback: "你把态度给足了，同时轻轻把规则问题放回桌上。",
            delta: { relation: 1, face: 3, self: 2 }
          },
          {
            tone: "讲效率逻辑",
            text: "结果重要，但周末临时插单会影响长期效率。",
            feedback: "你说的是事实，但这句话会被听成价值观碰撞。",
            delta: { relation: -1, face: 1, self: 3 }
          },
          {
            tone: "先吞下",
            text: "好的，我理解。",
            feedback: "你把这轮气氛保得很平，但下一次周末铃声大概率还会再响。",
            delta: { relation: 2, face: 2, self: -2 }
          }
        ]
      }
    ]
  },
  {
    id: "mentor",
    packId: "workplace",
    title: "被安排带新人",
    summary: "领导一句“你经验足，带带他”，听起来像认可，做起来像额外兼职。",
    intro: "这关在于你怎么把好事做成不亏的事。",
    difficulty: "中",
    tags: ["带教", "资源分配", "2分钟"],
    nodes: [
      {
        id: "n1",
        speaker: "领导",
        sceneText: "周会快结束时，领导突然把任务点给你。",
        line: "你经验足，接下来带带他。",
        options: [
          {
            tone: "先接下",
            text: "好，我先接起来。",
            feedback: "你接得很顺，但投入和回报现在还是空白。",
            delta: { relation: 2, face: 2, self: -1 }
          },
          {
            tone: "确认投入",
            text: "可以，我想确认下预计投入比例和目标。",
            feedback: "你没有拒绝，但你把隐形成本提前说出来了。",
            delta: { relation: 1, face: 3, self: 2 }
          },
          {
            tone: "先讲负载",
            text: "我现在手上的项目比较满，可能需要一起排个优先级。",
            feedback: "你把真实负载摆到了桌上，代价是少了一点“好使感”。",
            delta: { relation: 0, face: 2, self: 3 }
          }
        ]
      },
      {
        id: "n2",
        speaker: "新人",
        sceneText: "对方很依赖你，消息来得比你预想得更密集。",
        line: "这个、这个、还有这个，我都不太会。",
        options: [
          {
            tone: "全接",
            text: "行，我都过一遍。",
            feedback: "你很像一个好前辈，但你自己的时间已经开始漏了。",
            delta: { relation: 2, face: 2, self: -3 }
          },
          {
            tone: "一次讲透",
            text: "我整理个模板和答疑时间，先集中讲一轮。",
            feedback: "你把救火转成了机制，后面会轻松很多。",
            delta: { relation: 2, face: 3, self: 2 }
          },
          {
            tone: "先让他试",
            text: "你先自己过一版，卡住的点再来找我。",
            feedback: "你没有纵容依赖，但对方短期会觉得你有点冷。",
            delta: { relation: -1, face: 2, self: 3 }
          }
        ]
      },
      {
        id: "n3",
        speaker: "评估前",
        sceneText: "一个月后，新人进步很快，领导夸了他很多句，但没有提你的投入。",
        line: "最近适应得挺快，状态不错。",
        options: [
          {
            tone: "不提自己",
            text: "挺好的，希望他继续保持。",
            feedback: "你把体面保住了，但你的贡献也继续无声。",
            delta: { relation: 2, face: 2, self: -2 }
          },
          {
            tone: "顺势同步",
            text: "我这边也把带教流程和文档补起来了，后面新人上手会更快。",
            feedback: "你没有抢戏，但你让自己的投入第一次变得可见。",
            delta: { relation: 1, face: 3, self: 2 }
          },
          {
            tone: "直接争取",
            text: "这块我投入了不少时间，也希望年底能体现出来。",
            feedback: "你把诉求讲得很清楚，但时机会让人觉得你很会算。",
            delta: { relation: -1, face: 1, self: 3 }
          }
        ]
      },
      {
        id: "n4",
        speaker: "年终前",
        sceneText: "年底快到了，你知道如果现在还不整理，带新人的这笔账大概率会消失。",
        line: "你准备怎么把这段投入留下来？",
        options: [
          {
            tone: "做成果单",
            text: "把文档、答疑机制和新人上手速度整理成一页成果同步。",
            feedback: "你让隐形劳动第一次有了可被看见的形状。",
            delta: { relation: 2, face: 3, self: 2 }
          },
          {
            tone: "算了不提",
            text: "先这样吧，下次再说。",
            feedback: "你继续体面，但这件事也更容易被当成理所当然。",
            delta: { relation: 1, face: 2, self: -3 }
          },
          {
            tone: "明确置换",
            text: "下次如果继续带人，我希望同步调减别的工作量。",
            feedback: "你把边界和资源置换说清了，以后更不容易白干。",
            delta: { relation: 0, face: 2, self: 3 }
          }
        ]
      }
    ]
  },
  {
    id: "ppt",
    packId: "workplace",
    title: "PPT 被领导改烂了",
    summary: "你熬夜做的方案被领导大改，还要你自己上去讲。",
    intro: "难点不是谁审美差，而是怎么在结果要你背的前提下活下来。",
    difficulty: "中",
    tags: ["汇报", "背锅", "2分钟"],
    nodes: [
      {
        id: "n1",
        speaker: "领导",
        sceneText: "你打开最终版文件，发现结构、逻辑、表述都已经不是你昨天那一版了。",
        line: "我按我的思路改了，你就这么讲。",
        options: [
          {
            tone: "先接",
            text: "好，我先按这个准备。",
            feedback: "你先把态度给足，但风险也一起接了下来。",
            delta: { relation: 2, face: 2, self: -2 }
          },
          {
            tone: "问改动目标",
            text: "我想确认下这版最想强调的重点是什么，我好统一讲法。",
            feedback: "你没有否定改动，但你在努力搞清它到底想成为什么。",
            delta: { relation: 1, face: 3, self: 2 }
          },
          {
            tone: "指出风险",
            text: "这版有几处逻辑可能会被问穿，我先标出来您看要不要调。",
            feedback: "你把问题讲出来了，但对方未必喜欢你此刻拆台。",
            delta: { relation: -1, face: 1, self: 3 }
          }
        ]
      },
      {
        id: "n2",
        speaker: "汇报前",
        sceneText: "你越看越觉得这版里有洞，而且你知道现场一旦被问，锅还是会回到你身上。",
        line: "现在离汇报只剩 20 分钟。",
        options: [
          {
            tone: "备一版后手",
            text: "我自己再留一页备用解释，现场要是被问我能兜住。",
            feedback: "你没有公开对抗，但你在为最坏情况留后手。",
            delta: { relation: 1, face: 3, self: 2 }
          },
          {
            tone: "完全照讲",
            text: "就按领导版走，不再改了。",
            feedback: "省心的是现在，危险的是现场。",
            delta: { relation: 2, face: 1, self: -2 }
          },
          {
            tone: "强行改回",
            text: "我把关键逻辑改回去，不然讲不下去。",
            feedback: "你守住了专业判断，但也等于正面挑战了领导版本。",
            delta: { relation: -2, face: 0, self: 3 }
          }
        ]
      },
      {
        id: "n3",
        speaker: "领导",
        sceneText: "临上场前，对方又补了一句，信息量不大，风险却很大。",
        line: "别说这是我改的。",
        options: [
          {
            tone: "模糊接下",
            text: "我会按统一口径讲。",
            feedback: "你没有正面接锅，但大家都听得懂你已经听懂了。",
            delta: { relation: 1, face: 3, self: 1 }
          },
          {
            tone: "默认接受",
            text: "好。",
            feedback: "你把风险静音了，也把自己放到了正中间。",
            delta: { relation: 2, face: 1, self: -3 }
          },
          {
            tone: "婉拒背锅",
            text: "我会讲清楚版本是统一讨论后的结果，避免口径不一致。",
            feedback: "你没直接顶回去，但也没愿意替谁单独扛。",
            delta: { relation: -1, face: 2, self: 3 }
          }
        ]
      },
      {
        id: "n4",
        speaker: "会后",
        sceneText: "汇报效果一般，对方开始追问为什么没讲顺。",
        line: "怎么现场还是讲得这么别扭？",
        options: [
          {
            tone: "先复盘逻辑",
            text: "主要是版本临时变动后，表达路径需要重新适配，我把风险点整理给您。",
            feedback: "你讲了事实，也尽量没把对抗做成情绪。",
            delta: { relation: 1, face: 3, self: 2 }
          },
          {
            tone: "先扛下",
            text: "是我现场处理得不够顺，下次我会更早演练。",
            feedback: "你把面子留给了对方，也把锅默默收回了自己这边。",
            delta: { relation: 2, face: 2, self: -2 }
          },
          {
            tone: "推回版本问题",
            text: "核心是版本逻辑被改动得比较大，现场很难完全顺下来。",
            feedback: "你把锅推回去了一部分，但气氛也瞬间紧了。",
            delta: { relation: -1, face: 1, self: 3 }
          }
        ]
      }
    ]
  },
  {
    id: "leave",
    packId: "workplace",
    title: "提离职后被劝留",
    summary: "你刚提离职，领导立刻开始给待遇、情感和责任一起上强度。",
    intro: "这关在于你怎么体面离场，而不是又被说动加班一个月。",
    difficulty: "中",
    tags: ["离职", "谈判", "2分钟"],
    nodes: [
      {
        id: "n1",
        speaker: "领导",
        sceneText: "你刚把离职这件事讲出来，对方明显没准备让你轻松走。",
        line: "是不是对待遇不满意？这个可以谈。",
        options: [
          {
            tone: "感谢但不回头",
            text: "谢谢认可，但我这次决定不只是待遇问题。",
            feedback: "你没有撕口子，但也没把门重新打开。",
            delta: { relation: 1, face: 3, self: 2 }
          },
          {
            tone: "先听条件",
            text: "您可以先说说看。",
            feedback: "你给了对方继续拉扯的空间，局面会更难收。",
            delta: { relation: 2, face: 2, self: -1 }
          },
          {
            tone: "直接切断",
            text: "我已经想清楚了，这次不会再往回谈。",
            feedback: "边界很清楚，但对方会立刻进入防守和失望模式。",
            delta: { relation: -1, face: 1, self: 3 }
          }
        ]
      },
      {
        id: "n2",
        speaker: "领导",
        sceneText: "钱没能完全把你拉回来，对方开始改打责任牌。",
        line: "至少再带一个月，把手头事情做完。",
        options: [
          {
            tone: "给明确期限",
            text: "可以，但需要明确截止时间和交接范围。",
            feedback: "你愿意配合，但不准备无限延长。",
            delta: { relation: 1, face: 3, self: 2 }
          },
          {
            tone: "模糊答应",
            text: "我尽量吧。",
            feedback: "这句话最危险的地方，在于别人会自动把它听成“可以”。",
            delta: { relation: 2, face: 2, self: -2 }
          },
          {
            tone: "按流程来",
            text: "我会按流程完成交接，但不承诺额外延长。",
            feedback: "你把自己从情绪谈判里拉回了规则里。",
            delta: { relation: 0, face: 2, self: 3 }
          }
        ]
      },
      {
        id: "n3",
        speaker: "同事",
        sceneText: "消息传开后，同事过来当和事佬，但其实是在给你递另一种压力。",
        line: "你别把关系弄太僵，以后还要见面的。",
        options: [
          {
            tone: "体面回应",
            text: "我会把交接做好，体面离开就够了。",
            feedback: "你没把自己放到对立面，也没让步太多。",
            delta: { relation: 1, face: 3, self: 2 }
          },
          {
            tone: "顺着软化",
            text: "嗯，我会收着点。",
            feedback: "你把气氛缓了，但别人也更容易继续往前推你。",
            delta: { relation: 2, face: 2, self: -1 }
          },
          {
            tone: "说明边界",
            text: "体面不等于一直让步，这个我还是会分清。",
            feedback: "你把底线讲清楚了，只是听起来没那么圆。",
            delta: { relation: -1, face: 1, self: 3 }
          }
        ]
      },
      {
        id: "n4",
        speaker: "最后一天前",
        sceneText: "你知道真正重要的不是谁对谁错，而是你离开时到底留下一种什么姿态。",
        line: "最后这几天你准备怎么收尾？",
        options: [
          {
            tone: "交接成文",
            text: "把流程、联系人和风险点都整理成文档，一次性交清楚。",
            feedback: "你把体面做成了一个可执行结果，而不是情绪表现。",
            delta: { relation: 2, face: 3, self: 2 }
          },
          {
            tone: "继续人情处理",
            text: "谁来找我我就帮一下，能多做点就多做点。",
            feedback: "你很讲情义，但也容易在最后一周继续被无限消耗。",
            delta: { relation: 2, face: 2, self: -3 }
          },
          {
            tone: "最低限度",
            text: "按职责把必须的交接完，其余不再额外接。",
            feedback: "你保护了自己，但别人会觉得你切得有点快。",
            delta: { relation: -1, face: 1, self: 3 }
          }
        ]
      }
    ]
  },
  {
    id: "review",
    packId: "workplace",
    title: "绩效被压了",
    summary: "你觉得自己一年没少干，结果领导一句“整体还行，但还没到超预期”。",
    intro: "这关不只是争结果，更是学会怎么把自己的成绩讲成别人听得懂的话。",
    difficulty: "偏高",
    tags: ["绩效", "年终", "2分钟"],
    nodes: [
      {
        id: "n1",
        speaker: "领导",
        sceneText: "绩效对话刚开始，对方就给了你一个很熟悉也很模糊的开场。",
        line: "整体还行，但还没到超预期。",
        options: [
          {
            tone: "先问标准",
            text: "我想先了解一下，您这里的超预期主要差在哪些点。",
            feedback: "你先不争情绪，而是逼着评价标准更具体一点。",
            delta: { relation: 1, face: 3, self: 2 }
          },
          {
            tone: "直接不服",
            text: "我不太认同这个判断。",
            feedback: "真实感受出来了，但对方也会更快进入防御。",
            delta: { relation: -1, face: 1, self: 3 }
          },
          {
            tone: "先听完",
            text: "好，您继续说。",
            feedback: "你把节奏让给了对方，后面得靠自己补回来。",
            delta: { relation: 2, face: 2, self: -1 }
          }
        ]
      },
      {
        id: "n2",
        speaker: "你自己",
        sceneText: "越听越发现，很多真正的功劳并没有自然出现在对方的叙述里。",
        line: "你决定怎么把这些事实放回桌上？",
        options: [
          {
            tone: "列事实",
            text: "我想补充几项具体成果，看能不能一起对齐下认知。",
            feedback: "你把模糊判断拉回了事实材料，局面开始可谈。",
            delta: { relation: 1, face: 3, self: 2 }
          },
          {
            tone: "默认吞下",
            text: "算了，先听结果吧。",
            feedback: "你保住了平静，但自己这一年的很多东西也被一起吞掉了。",
            delta: { relation: 1, face: 2, self: -3 }
          },
          {
            tone: "先讲委屈",
            text: "我其实投入很多，但感觉完全没被看见。",
            feedback: "委屈是真实的，但这类表达很容易被当成情绪，而不是证据。",
            delta: { relation: -1, face: 1, self: 2 }
          }
        ]
      },
      {
        id: "n3",
        speaker: "领导",
        sceneText: "对方听完你的补充，给出了一句最容易让人瞬间上头的话。",
        line: "这些很多都是你应该做的。",
        options: [
          {
            tone: "追问更高标准",
            text: "明白，那我想知道超预期具体对应什么结果和行为。",
            feedback: "你没有跟着委屈走，而是继续逼评价体系落地。",
            delta: { relation: 1, face: 3, self: 2 }
          },
          {
            tone: "情绪回击",
            text: "如果都只是应该，那我很难理解额外投入的意义。",
            feedback: "你说出了很多人心里的话，但领导会觉得你开始对着干了。",
            delta: { relation: -1, face: 1, self: 3 }
          },
          {
            tone: "表面接受",
            text: "好，我理解。",
            feedback: "气氛稳住了，但真正关键的问题也一起被放走了。",
            delta: { relation: 2, face: 2, self: -2 }
          }
        ]
      },
      {
        id: "n4",
        speaker: "结果落地前",
        sceneText: "这基本是你最后一次把事情往更清楚方向推的机会了。",
        line: "你准备怎样结束这次对话？",
        options: [
          {
            tone: "争路径",
            text: "那我们一起把明年的目标和更高档位标准写清楚，避免再模糊。",
            feedback: "不一定改得了这次结果，但你至少为下一次争回了规则。",
            delta: { relation: 2, face: 3, self: 2 }
          },
          {
            tone: "只争结果",
            text: "我还是希望这次结果能再重新评估一下。",
            feedback: "你抓住了眼前，但没有顺手把长期标准一起改清楚。",
            delta: { relation: 1, face: 2, self: 2 }
          },
          {
            tone: "心里记账",
            text: "明白，那我回头自己再想想。",
            feedback: "你没有当场撕开，但这笔账大概率会转成你对去留的判断。",
            delta: { relation: 0, face: 2, self: 1 }
          }
        ]
      }
    ]
  },
  {
    id: "salary",
    packId: "workplace",
    title: "谈加薪",
    summary: "你终于准备开口谈钱，但真正难的是别把它谈成“情绪求照顾”。",
    intro: "加薪不是乞求认可，而是把自己的价值讲成一个别人能做决定的提案。",
    difficulty: "中",
    tags: ["加薪", "谈判", "2分钟"],
    nodes: [
      {
        id: "n1",
        speaker: "你自己",
        sceneText: "开口前你就知道，这件事最怕的不是被拒绝，而是自己先把姿态放低了。",
        line: "你准备怎么开这个头？",
        options: [
          {
            tone: "讲成果和范围",
            text: "我想基于过去一年的职责变化和结果，聊一下当前薪酬是否匹配。",
            feedback: "你把谈钱放进了职责和结果的语境里，姿态是稳的。",
            delta: { relation: 1, face: 3, self: 2 }
          },
          {
            tone: "讲生活压力",
            text: "最近压力有点大，我想看看薪资还有没有空间。",
            feedback: "情绪是真实的，但这会让谈判更像求体谅而不是谈价值。",
            delta: { relation: 1, face: 1, self: -1 }
          },
          {
            tone: "直接报数",
            text: "我希望涨到这个数字，您看行不行。",
            feedback: "诉求清楚，但缺少铺垫会让对方更容易直接挡回去。",
            delta: { relation: 0, face: 2, self: 2 }
          }
        ]
      },
      {
        id: "n2",
        speaker: "领导",
        sceneText: "对方听完后，给出了一句很多人都听过的话。",
        line: "公司现在整体预算比较紧。",
        options: [
          {
            tone: "追问机制",
            text: "我理解，那我想知道在这种情况下，什么条件下会进入调整名单。",
            feedback: "你没有被一句预算紧直接打散，而是继续追到规则层。",
            delta: { relation: 1, face: 3, self: 2 }
          },
          {
            tone: "先退一步",
            text: "好，那我再等等。",
            feedback: "你保住了体面，但也几乎等于主动结束了这场谈判。",
            delta: { relation: 2, face: 2, self: -3 }
          },
          {
            tone: "讲市场对标",
            text: "我理解预算，但也想同步下目前岗位市场区间和我承担的范围。",
            feedback: "你把问题拉回了外部锚点和岗位价值，讨论开始有了参照系。",
            delta: { relation: 0, face: 3, self: 3 }
          }
        ]
      },
      {
        id: "n3",
        speaker: "领导",
        sceneText: "看你没有立刻撤，对方开始试着把话题往未来承诺上引。",
        line: "你先继续好好做，后面有机会我会帮你看。",
        options: [
          {
            tone: "要具体时间",
            text: "谢谢，我想确认下这个“后面”大概会落在哪个评估周期。",
            feedback: "你把模糊承诺往具体时间压了一步。",
            delta: { relation: 1, face: 3, self: 2 }
          },
          {
            tone: "先接受",
            text: "好，那我先继续努力。",
            feedback: "气氛很顺，但这句话几乎不会留下任何可执行锚点。",
            delta: { relation: 2, face: 2, self: -2 }
          },
          {
            tone: "要替代方案",
            text: "如果短期不能调整薪酬，能否同步聊一下职责、奖金或资源上的补偿？",
            feedback: "你把谈判从单一数字扩成了更完整的置换。",
            delta: { relation: 1, face: 3, self: 3 }
          }
        ]
      },
      {
        id: "n4",
        speaker: "结束前",
        sceneText: "不管结果有没有立刻改，最后这句会决定这次对话到底有没有留下东西。",
        line: "你打算怎么收尾？",
        options: [
          {
            tone: "形成记录",
            text: "那我整理下这次讨论的点和后续观察节点，回头同步您确认。",
            feedback: "你把口头承诺尽量变成了更难被忘掉的东西。",
            delta: { relation: 2, face: 3, self: 2 }
          },
          {
            tone: "礼貌结束",
            text: "好，感谢您今天的时间。",
            feedback: "很体面，但没有形成真正的后手。",
            delta: { relation: 2, face: 2, self: -1 }
          },
          {
            tone: "留下判断",
            text: "我会结合这次沟通，再认真评估自己后面的选择。",
            feedback: "你没明说去留，但对方已经知道这不只是一次随口问问。",
            delta: { relation: -1, face: 1, self: 3 }
          }
        ]
      }
    ]
  },
  {
    id: "dinner",
    packId: "workplace",
    title: "饭局被灌话",
    summary: "饭桌上最难回的，未必是酒，而是那些看似热闹、实则带钩子的话。",
    intro: "这关不是教你社交，而是教你怎么在热闹里不随便把自己送出去。",
    difficulty: "中",
    tags: ["饭局", "人情压力", "2分钟"],
    nodes: [
      {
        id: "n1",
        speaker: "客户",
        sceneText: "饭局刚开始没多久，对方就开始把话题往工作和站队上引。",
        line: "你们领导平时是不是就你最能扛事？",
        options: [
          {
            tone: "模糊赞美",
            text: "大家分工都挺清楚的，我只是负责自己这一段。",
            feedback: "你既没拆自己人，也没把自己直接架上去。",
            delta: { relation: 1, face: 3, self: 2 }
          },
          {
            tone: "顺势抬高自己",
            text: "有些复杂的事确实会更多落到我这边。",
            feedback: "你给自己抬了身价，但也可能给后面埋了责任雷。",
            delta: { relation: 1, face: 2, self: 1 }
          },
          {
            tone: "完全推掉",
            text: "没有没有，我就普通执行。",
            feedback: "你把风险压低了，但也把自己存在感一起压掉了。",
            delta: { relation: 0, face: 2, self: -1 }
          }
        ]
      },
      {
        id: "n2",
        speaker: "同桌前辈",
        sceneText: "气氛热起来后，旁边前辈突然开始替你“做人情”。",
        line: "年轻人得主动一点，这杯敬一下领导和客户。",
        options: [
          {
            tone: "顺势但控量",
            text: "我借这个机会敬大家一下，后面我就以茶代酒陪好。",
            feedback: "你接住了场面，也提前把边界垫在了下面。",
            delta: { relation: 2, face: 3, self: 2 }
          },
          {
            tone: "完全顺着",
            text: "好，我来。",
            feedback: "气氛很好，但你也把后面更难拒绝的局面一并打开了。",
            delta: { relation: 2, face: 2, self: -2 }
          },
          {
            tone: "直接拒绝",
            text: "我今天真不喝，抱歉。",
            feedback: "边界清楚，但这个场子会明显冷一下。",
            delta: { relation: -1, face: 0, self: 3 }
          }
        ]
      },
      {
        id: "n3",
        speaker: "领导",
        sceneText: "你以为局快过了，结果领导又把球踢给了你。",
        line: "你来讲讲这个项目后面怎么推进。",
        options: [
          {
            tone: "讲框架不讲细节",
            text: "我先讲方向和关键节点，细节下周我们单独同步。",
            feedback: "你在公开场合保住了信息密度，也没把自己讲死。",
            delta: { relation: 1, face: 3, self: 2 }
          },
          {
            tone: "全盘展开",
            text: "那我把后面整个安排都讲一下。",
            feedback: "你显得很能扛，但饭桌从来不是讲完整工作计划的最好地方。",
            delta: { relation: 2, face: 2, self: -1 }
          },
          {
            tone: "把球踢回去",
            text: "方向我们内部已经对齐得差不多了，回头正式会上我再系统讲。",
            feedback: "你没被饭局牵着走，但有的人会觉得你略硬。",
            delta: { relation: 0, face: 2, self: 3 }
          }
        ]
      },
      {
        id: "n4",
        speaker: "散场前",
        sceneText: "最后几分钟，往往比前面两个小时更能决定别人对你的印象。",
        line: "你准备怎么收这顿饭？",
        options: [
          {
            tone: "礼貌收口",
            text: "逐个打个招呼，确认后续正式沟通节点，再体面离场。",
            feedback: "你把饭局重新落回了工作关系，而不是无限拉扯的人情。",
            delta: { relation: 2, face: 3, self: 2 }
          },
          {
            tone: "继续陪到底",
            text: "再坐一会儿，谁聊我就陪着聊。",
            feedback: "你很给面子，但边界和精力都会继续往下掉。",
            delta: { relation: 2, face: 2, self: -3 }
          },
          {
            tone: "找理由先撤",
            text: "借第二天有安排先走，尽量不拖太晚。",
            feedback: "你保住了自己，但也会失去一点“会来事”的评价。",
            delta: { relation: -1, face: 1, self: 3 }
          }
        ]
      }
    ]
  },
  {
    id: "handover",
    packId: "workplace",
    title: "临时接锅救场",
    summary: "项目临近截止，原负责人掉线，领导一句“你先顶一下”。",
    intro: "这关看你怎么在救火的同时，不把自己烧成默认灭火器。",
    difficulty: "偏高",
    tags: ["救火", "责任临时转移", "2分钟"],
    nodes: [
      {
        id: "n1",
        speaker: "领导",
        sceneText: "群里突然炸开，原负责人失联，客户又在追。",
        line: "你先顶一下，把这事接住。",
        options: [
          {
            tone: "先接再说",
            text: "好，我先把情况接起来。",
            feedback: "你成了最快止血的人，但默认责任也在你身上落下来了。",
            delta: { relation: 2, face: 2, self: -2 }
          },
          {
            tone: "要边界一起接",
            text: "可以，我需要先知道现状、权限和最终拍板人是谁。",
            feedback: "你没有拒绝，但你逼着这次“顶一下”变得更可操作。",
            delta: { relation: 1, face: 3, self: 2 }
          },
          {
            tone: "先讲风险",
            text: "我可以帮忙，但要先说清我不是原负责人，风险会有。",
            feedback: "你保护了自己，但也让领导瞬间感受到你不够好使。",
            delta: { relation: -1, face: 1, self: 3 }
          }
        ]
      },
      {
        id: "n2",
        speaker: "现实情况",
        sceneText: "你接过来一看，资料散、权限缺、上下文断裂，根本不是“顺手顶一下”。",
        line: "现在最急的是先让什么事情重新可控？",
        options: [
          {
            tone: "先做看板",
            text: "先把缺资料、待确认、可推进三类事情分出来。",
            feedback: "你没有直接埋头做，而是先把混乱变成可管理的盘面。",
            delta: { relation: 1, face: 3, self: 2 }
          },
          {
            tone: "先回客户",
            text: "先回客户说我已接手，细节稍后同步。",
            feedback: "你先稳住外部，但内部的乱还在继续等你收拾。",
            delta: { relation: 2, face: 2, self: 1 }
          },
          {
            tone: "先补做事",
            text: "别管了，先把最缺的那块自己补起来。",
            feedback: "你是最直接的救火路线，但也最容易把自己拖进无底洞。",
            delta: { relation: 1, face: 1, self: -2 }
          }
        ]
      },
      {
        id: "n3",
        speaker: "客户",
        sceneText: "对方意识到换人了，马上开始试探你到底能不能接住这口锅。",
        line: "那你现在给我一个确定时间。",
        options: [
          {
            tone: "给分阶段时间",
            text: "我先在今晚前给您现状和缺口，完整方案明早 11 点前给。",
            feedback: "你给了确定性，但没有乱承诺一个不现实的大结果。",
            delta: { relation: 2, face: 3, self: 2 }
          },
          {
            tone: "直接承诺",
            text: "今晚就给您完整版本。",
            feedback: "这句话很帅，但后面的代价大概率会全砸到你身上。",
            delta: { relation: 2, face: 2, self: -3 }
          },
          {
            tone: "把话说死",
            text: "现在这个情况没法给到准确时间。",
            feedback: "你说的是实话，但在客户耳朵里，这等于直接掉信心。",
            delta: { relation: -2, face: 0, self: 2 }
          }
        ]
      },
      {
        id: "n4",
        speaker: "事情过后",
        sceneText: "危机大致过去了，真正决定以后你会不会继续被默认救火的，是这次怎么收口。",
        line: "你准备怎么把这次临时接锅留痕？",
        options: [
          {
            tone: "复盘成机制",
            text: "把权限、资料、交接节点的问题整理成一页复盘，提给团队。",
            feedback: "你让这次救火不只是英雄主义，而是一次结构性修正。",
            delta: { relation: 2, face: 3, self: 2 }
          },
          {
            tone: "算了不提",
            text: "能过去就过去吧。",
            feedback: "你很省事，但也等于默认下次还可以这么来。",
            delta: { relation: 1, face: 2, self: -3 }
          },
          {
            tone: "谈资源置换",
            text: "我会继续配合，但这种临时救场以后需要同步资源和优先级调整。",
            feedback: "你把自己从“默认好用”往“有条件的可靠”挪了一步。",
            delta: { relation: 0, face: 2, self: 3 }
          }
        ]
      }
    ]
  },
  {
    id: "scope",
    packId: "workplace",
    title: "需求不断加码",
    summary: "项目做到一半，客户开始一句一句往上加东西，还都说“应该不复杂吧”。",
    intro: "你要做的不是单纯拒绝，而是让范围、时间和成本重新绑定起来。",
    difficulty: "中",
    tags: ["需求蔓延", "范围控制", "2分钟"],
    nodes: [
      {
        id: "n1",
        speaker: "客户",
        sceneText: "本来只是小改，结果对方越聊越多，已经明显超出原来边界。",
        line: "这个顺手也加一下，应该不复杂吧？",
        options: [
          {
            tone: "先确认影响",
            text: "可以，我先评估下它对范围和时间的影响。",
            feedback: "你没有立刻说不，但你也没让“顺手”继续白嫖下去。",
            delta: { relation: 1, face: 3, self: 2 }
          },
          {
            tone: "先答应",
            text: "行，这个我一起做了。",
            feedback: "对方会觉得你很好说话，而你后面会很难再突然立边界。",
            delta: { relation: 2, face: 2, self: -3 }
          },
          {
            tone: "直接拒绝",
            text: "这个不在原范围里。",
            feedback: "边界清楚，但在客户听起来会有点硬碰硬。",
            delta: { relation: -1, face: 1, self: 3 }
          }
        ]
      },
      {
        id: "n2",
        speaker: "客户",
        sceneText: "对方并不想让这件事变成一个真正的范围讨论，只想继续轻飘飘带过去。",
        line: "就是顺手改一下，不至于吧？",
        options: [
          {
            tone: "拆成选择题",
            text: "可以，我给您两种方式：要么加时间，要么替换掉原功能里的另一块。",
            feedback: "你把边界从“拒绝”变成了“选择”，对方更难继续装糊涂。",
            delta: { relation: 2, face: 3, self: 2 }
          },
          {
            tone: "讲工作量",
            text: "这块其实会影响到后面的联调和测试，不是点两下那么简单。",
            feedback: "你在教育对方复杂度，但如果对方不买账，还是容易回到拉扯。",
            delta: { relation: 1, face: 2, self: 2 }
          },
          {
            tone: "勉强吞下",
            text: "那这次我先处理，下次我们提前说。",
            feedback: "你把问题延后了，等于给未来埋了一个“下次也能这样”的样本。",
            delta: { relation: 2, face: 2, self: -3 }
          }
        ]
      },
      {
        id: "n3",
        speaker: "内部团队",
        sceneText: "你回头一看，团队这边已经在等你定范围，不然大家都不敢动。",
        line: "那现在到底按什么版本做？",
        options: [
          {
            tone: "锁版本",
            text: "先锁当前版本，新增需求单独列出来，没确认的不进这轮。",
            feedback: "你重新夺回了项目的边界线，团队也终于知道怎么干活。",
            delta: { relation: 2, face: 3, self: 3 }
          },
          {
            tone: "边做边看",
            text: "先把最明显的改一改，其余边做边说。",
            feedback: "短期看起来灵活，长期基本等于失控。",
            delta: { relation: 1, face: 1, self: -2 }
          },
          {
            tone: "等客户定",
            text: "先别动，等客户再明确一下。",
            feedback: "你避免了误做，但整个节奏也一起停住了。",
            delta: { relation: 0, face: 2, self: 1 }
          }
        ]
      },
      {
        id: "n4",
        speaker: "收尾",
        sceneText: "这件事的真正价值，不是这一轮多改了一点点，而是你能不能从此少掉很多同类拉扯。",
        line: "你准备怎么把这次经验沉下来？",
        options: [
          {
            tone: "沉成规则",
            text: "后续所有新增项都走变更清单，确认后再进排期。",
            feedback: "你把一次口舌之争，变成了一个以后能保护团队的规则。",
            delta: { relation: 2, face: 3, self: 3 }
          },
          {
            tone: "维持口头约定",
            text: "先口头跟大家说一下，下次注意。",
            feedback: "方向是对的，但没有落成规则，记忆很快就会失效。",
            delta: { relation: 1, face: 2, self: 1 }
          },
          {
            tone: "懒得折腾",
            text: "算了，项目做完就好。",
            feedback: "你省掉了当下的麻烦，也保留了以后重复受苦的可能。",
            delta: { relation: 0, face: 1, self: -2 }
          }
        ]
      }
    ]
  },
  {
    id: "cold-reply",
    packId: "romance",
    title: "对方突然变冷",
    summary: "昨天还聊得很顺，今天只剩“嗯”“好”“睡了”。",
    intro: "恋爱线我会故意做得更长一点，因为这种局最难的从来不是一句话，而是你后面连续几步怎么走。",
    difficulty: "中",
    tags: ["冷淡回复", "情绪拉扯", "3分钟"],
    nodes: [
      {
        id: "n1",
        speaker: "聊天框",
        sceneText: "昨天还发了很多语音，今天你发过去两条，对方只回了一个“嗯”。",
        line: "你怎么回第一句？",
        options: [
          {
            tone: "装作没事",
            text: "哈哈你今天好高冷。",
            feedback: "你想用轻松感把尴尬化掉，但其实已经暴露你注意到了。",
            delta: { relation: 1, face: 2, self: -1 }
          },
          {
            tone: "先停一下",
            text: "先不追问，等一会儿看他会不会自己补回来。",
            feedback: "你没有立刻把情绪甩出去，节奏暂时还在你手里。",
            delta: { relation: 0, face: 3, self: 2 },
            next: "n2_wait"
          },
          {
            tone: "直接问",
            text: "你是不是有点不高兴？",
            feedback: "你把问题挑明了，速度很快，但对方未必愿意正面接。",
            delta: { relation: -1, face: 1, self: 3 },
            next: "n2_direct"
          }
        ]
      },
      {
        id: "n2_wait",
        speaker: "两小时后",
        sceneText: "对方没有补一句解释，只是在朋友圈点了个赞，像是在线，但没有想认真回你。",
        line: "你现在更想怎么办？",
        options: [
          {
            tone: "给台阶",
            text: "你今天是不是有点忙，先忙你的，晚点再聊。",
            feedback: "你给了台阶，也保住了自己不继续贴上去的体面。",
            delta: { relation: 1, face: 3, self: 2 }
          },
          {
            tone: "轻刺一下",
            text: "你在线但不回，挺会让人乱想的。",
            feedback: "这句很真实，但也会让对方瞬间感到被指责。",
            delta: { relation: -1, face: 1, self: 3 }
          },
          {
            tone: "继续沉默",
            text: "那我也不发了。",
            feedback: "你守住了面子，但也把误会继续留在空气里发酵。",
            delta: { relation: -1, face: 2, self: 2 }
          }
        ]
      },
      {
        id: "n2_direct",
        speaker: "对方",
        sceneText: "他回得很快，但语气很平，像是在应付一个他不太想展开的问题。",
        line: "没有啊，你想多了。",
        options: [
          {
            tone: "顺着收",
            text: "好，那你先忙。",
            feedback: "你暂时收住了场子，但心里的疑问一点没少。",
            delta: { relation: 1, face: 2, self: -1 }
          },
          {
            tone: "继续追",
            text: "那你今天这个状态和昨天差很多。",
            feedback: "你把感受说得更清楚了，但这也意味着对线正在升级。",
            delta: { relation: -1, face: 1, self: 3 }
          },
          {
            tone: "换成感受",
            text: "可能是我敏感了，但这种落差会让我有点不安。",
            feedback: "你没有控诉对方，而是在讲自己的体验，这会更容易被真正听见。",
            delta: { relation: 1, face: 3, self: 2 }
          }
        ]
      },
      {
        id: "n3",
        speaker: "晚上",
        sceneText: "到了晚上，对方终于回了句长一点的话，但还是有种敷衍感。",
        line: "今天事情有点多，不想说太多。",
        options: [
          {
            tone: "给空间",
            text: "好，那你先休息，等你想聊的时候再找我。",
            feedback: "你没有继续往前顶，但也让自己的边界显得不卑不亢。",
            delta: { relation: 2, face: 3, self: 2 }
          },
          {
            tone: "趁机补刀",
            text: "忙可以理解，但冷处理真的很伤人。",
            feedback: "这句话是很多人的真心话，但它也很容易让对方立刻关门。",
            delta: { relation: -1, face: 1, self: 3 }
          },
          {
            tone: "继续体谅",
            text: "嗯，那你忙完再说吧，我没事。",
            feedback: "你把情绪整个压回去了，对方会轻松，但你不会。",
            delta: { relation: 2, face: 2, self: -3 }
          }
        ]
      },
      {
        id: "n4",
        speaker: "第二天",
        sceneText: "如果你们要继续走下去，真正重要的不是昨晚那几句，而是今天怎么重新定调。",
        line: "你想怎么把这件事收住？",
        options: [
          {
            tone: "认真对齐",
            text: "我想找个状态好的时候聊一下，我们以后遇到这种情况怎么别让彼此乱猜。",
            feedback: "你没有纠缠在昨晚的输赢，而是在试着修一条以后能走的路。",
            delta: { relation: 2, face: 3, self: 2 }
          },
          {
            tone: "装没发生",
            text: "那今天就正常聊，当昨天没事。",
            feedback: "表面恢复最快，但那种不安感也很可能会原样留下来。",
            delta: { relation: 1, face: 2, self: -2 }
          },
          {
            tone: "往后撤",
            text: "我先把热度降一点，看看他是不是只在我主动时才存在。",
            feedback: "你开始从关系里抽离一点主动权，也在给自己看清现实的机会。",
            delta: { relation: -1, face: 2, self: 3 }
          }
        ]
      }
    ]
  },
  {
    id: "anniversary",
    packId: "romance",
    title: "纪念日被忘了",
    summary: "你记了很久的一天，对方像平常一样过完了。",
    intro: "这种局最伤的不是事情本身，而是你会开始怀疑自己在对方心里的位置。",
    difficulty: "中",
    tags: ["纪念日", "失落", "3分钟"],
    nodes: [
      {
        id: "n1",
        speaker: "晚上九点",
        sceneText: "这一天快过去了，对方没有一句提起，朋友圈照常发，工作照常聊。",
        line: "你要不要主动提？",
        options: [
          {
            tone: "试探一下",
            text: "你今天有没有觉得少了点什么？",
            feedback: "你给了提示，但也把自己放进了一个很怕对方继续接不住的位置。",
            delta: { relation: 1, face: 2, self: -1 },
            next: "n2_hint"
          },
          {
            tone: "直接点破",
            text: "你是不是把今天忘了？",
            feedback: "问题一下就到核心了，但气氛也直接紧起来了。",
            delta: { relation: -1, face: 1, self: 3 },
            next: "n2_direct"
          },
          {
            tone: "先不说",
            text: "先等他自己想起来。",
            feedback: "你还在给对方机会，但其实也在放大自己的失落。",
            delta: { relation: 0, face: 2, self: 1 }
          }
        ]
      },
      {
        id: "n2_hint",
        speaker: "对方",
        sceneText: "他愣了一下，回了个问号。",
        line: "啊？什么？",
        options: [
          {
            tone: "苦笑带过",
            text: "算了，你继续忙吧。",
            feedback: "你把伤心收回去了，但这一下会更像自己默默受伤。",
            delta: { relation: 0, face: 2, self: -2 }
          },
          {
            tone: "直接说出失望",
            text: "今天对我来说很重要，你完全没想起来。",
            feedback: "你终于把真正难受的地方讲了出来，这句会比讽刺更有分量。",
            delta: { relation: 1, face: 3, self: 2 }
          },
          {
            tone: "开始翻旧账",
            text: "算了，你一直都这样。",
            feedback: "这句话很解气，但它会迅速把这件事从一个点变成一整段关系的总清算。",
            delta: { relation: -2, face: 0, self: 3 }
          }
        ]
      },
      {
        id: "n2_direct",
        speaker: "对方",
        sceneText: "他显然这才反应过来，回得很快，但你也能感觉到他慌了。",
        line: "对不起，我今天真的忙昏了。",
        options: [
          {
            tone: "先接住道歉",
            text: "我知道你可能不是故意的，但我还是会难过。",
            feedback: "你没有放过自己的感受，也没有把局势直接推爆。",
            delta: { relation: 1, face: 3, self: 2 }
          },
          {
            tone: "继续压过去",
            text: "忙不是理由，这种事怎么都不该忘。",
            feedback: "你说的是心里最直接的那句话，但对方接下来更可能自保，而不是理解你。",
            delta: { relation: -1, face: 1, self: 3 }
          },
          {
            tone: "假装轻松",
            text: "没事啦，我就随口一说。",
            feedback: "场面最轻，但你的失望也会被你自己一起轻描淡写掉。",
            delta: { relation: 1, face: 2, self: -3 }
          }
        ]
      },
      {
        id: "n3",
        speaker: "对方",
        sceneText: "他开始补救，发红包、订餐厅、说改天补给你，但你知道重点不只是补偿。",
        line: "那我现在补给你，好不好？",
        options: [
          {
            tone: "接受补救但不跳过问题",
            text: "可以补，但我更想让你知道我在意的不是这顿饭。",
            feedback: "你没有拒绝善意，也没有让重点被礼物偷走。",
            delta: { relation: 2, face: 3, self: 2 }
          },
          {
            tone: "完全拒绝",
            text: "不用了，现在补也没意义。",
            feedback: "这句话会让对方立刻感到挫败，也更难继续把情绪往理解推进。",
            delta: { relation: -1, face: 1, self: 3 }
          },
          {
            tone: "顺着收场",
            text: "好，那你安排吧。",
            feedback: "这件事最快被“处理”掉了，但并没有真正被聊明白。",
            delta: { relation: 2, face: 2, self: -1 }
          }
        ]
      },
      {
        id: "n4",
        speaker: "后来",
        sceneText: "如果这段关系想走长，最后要解决的其实不是这一天，而是你们怎么看待彼此在意的东西。",
        line: "你想怎么给这件事一个真正的收尾？",
        options: [
          {
            tone: "讲需求",
            text: "我想认真说一次：被记住这件事，对我不是形式，是被放在心上的感觉。",
            feedback: "你把委屈翻译成了需求，这会让对方更有可能真的听懂。",
            delta: { relation: 2, face: 3, self: 2 }
          },
          {
            tone: "改成自我说服",
            text: "算了，可能本来就是我太在意这些了。",
            feedback: "这句话会让冲突消失得很快，也会让你自己慢慢往后退。",
            delta: { relation: 1, face: 2, self: -3 }
          },
          {
            tone: "先记下来",
            text: "我不想马上装没事，我先缓一下，再看我们怎么聊。",
            feedback: "你没有把自己逼着立刻原谅，也给这段关系留了真正复盘的空间。",
            delta: { relation: 0, face: 2, self: 3 }
          }
        ]
      }
    ]
  },
  {
    id: "argument-first-line",
    packId: "romance",
    title: "吵架后的第一句",
    summary: "冷了半天以后，总要有人先开口，但第一句最容易决定后面是修复还是再炸一次。",
    intro: "这类关卡会明显更依赖节奏感，不是每一句都要赢，而是你得知道哪一句先别把路堵死。",
    difficulty: "中",
    tags: ["吵架", "和好", "3分钟"],
    nodes: [
      {
        id: "n1",
        speaker: "第二天中午",
        sceneText: "昨晚不欢而散，到现在谁都没再说话。你知道总得有第一句。",
        line: "你决定怎么开口？",
        options: [
          {
            tone: "先给台阶",
            text: "昨天我们情绪都不太好，我想等你方便的时候聊一下。",
            feedback: "你没有争输赢，第一步先把通道打开了。",
            delta: { relation: 2, face: 3, self: 2 }
          },
          {
            tone: "装作普通",
            text: "你吃饭了吗？",
            feedback: "这句最常见，也最容易看起来像什么都没发生，但真正的问题也还在后面等着你。",
            delta: { relation: 1, face: 2, self: -1 }
          },
          {
            tone: "先讲委屈",
            text: "你昨天那样真的很过分。",
            feedback: "你把情绪直接带进了第一句，后面很容易再次原地起火。",
            delta: { relation: -1, face: 1, self: 3 }
          }
        ]
      },
      {
        id: "n2",
        speaker: "对方",
        sceneText: "他回了，但语气和态度还没完全落地。",
        line: "嗯，你说。",
        options: [
          {
            tone: "先讲目标",
            text: "我不是想再吵，我是想把昨天那个点说清楚。",
            feedback: "你先把对话目的讲清了，这会让人没那么容易立刻防御。",
            delta: { relation: 2, face: 3, self: 2 }
          },
          {
            tone: "继续试探",
            text: "你现在愿不愿意好好说？",
            feedback: "这句有点像提前盘问，对方会觉得你还在攒气。",
            delta: { relation: -1, face: 1, self: 2 }
          },
          {
            tone: "话锋一转",
            text: "其实我也有点不想说了。",
            feedback: "你在退，但这种退很容易让对方完全不知道该往哪接。",
            delta: { relation: -1, face: 2, self: 1 }
          }
        ]
      },
      {
        id: "n3",
        speaker: "你自己",
        sceneText: "真正难的是把“你让我难受”说成能被听进去的话，而不是再把责任扔出去。",
        line: "你现在更想怎么表达？",
        options: [
          {
            tone: "讲感受",
            text: "昨天那句让我觉得自己像是根本不被理解，所以我一下子很上头。",
            feedback: "你把攻击翻译成了感受，这是修复里最难也最值钱的一步。",
            delta: { relation: 2, face: 3, self: 2 }
          },
          {
            tone: "讲判断",
            text: "你每次都这样，永远不会站在我这边。",
            feedback: "这句很过瘾，但它会让人只想反驳你“不是每次”。",
            delta: { relation: -2, face: 0, self: 3 }
          },
          {
            tone: "讲结论",
            text: "反正说了也没用。",
            feedback: "你把受伤藏成了冷淡，这会让修复几乎没有着力点。",
            delta: { relation: -1, face: 1, self: 1 }
          }
        ]
      },
      {
        id: "n4",
        speaker: "对方",
        sceneText: "他终于开始认真了，但不代表事情就自动过去了。",
        line: "我不是那个意思，但我承认我昨天说重了。",
        options: [
          {
            tone: "接住修复",
            text: "我也不是想追着你认错，我更想知道下次我们怎么别走到这一步。",
            feedback: "你从追责切到了修复，这会让后面的关系真的有机会往前走。",
            delta: { relation: 2, face: 3, self: 2 }
          },
          {
            tone: "继续确认态度",
            text: "所以你到底觉得是我敏感，还是你真的说错了？",
            feedback: "你还在找一个输赢结论，但很多关系在这一步最容易重新卡死。",
            delta: { relation: -1, face: 1, self: 2 }
          },
          {
            tone: "表面结束",
            text: "行，那就这样吧。",
            feedback: "冲突表面结束得很快，但真正有价值的部分也一起停在这里了。",
            delta: { relation: 1, face: 2, self: -1 }
          }
        ]
      },
      {
        id: "n5",
        speaker: "收尾",
        sceneText: "和好从来不是一句“好了别说了”，而是你们到底有没有比昨天更懂彼此一点。",
        line: "你最后怎么定这次的尾？",
        options: [
          {
            tone: "留下规则",
            text: "以后我们谁情绪太满时先停十分钟，但别直接冷掉不说。",
            feedback: "你把一次争吵往一条以后更好用的规则上沉了下去。",
            delta: { relation: 2, face: 3, self: 2 }
          },
          {
            tone: "靠感觉过去",
            text: "抱一下，这事就先过去。",
            feedback: "这很甜，也很有效，但很多没说透的东西以后可能还会回来。",
            delta: { relation: 2, face: 2, self: -1 }
          },
          {
            tone: "先保留距离",
            text: "我想和好，但我还需要一点时间把情绪消化完。",
            feedback: "你没有用“原谅”去压住自己，也让修复保持了诚实。",
            delta: { relation: 1, face: 2, self: 3 }
          }
        ]
      }
    ]
  },
  {
    id: "ex-compare",
    packId: "romance",
    title: "被拿去和前任比较",
    summary: "一句“我前任就不会这样”，足够把很多本来还平静的情绪点燃。",
    intro: "这类局不适合纯硬刚，也不适合装没听见，难点在于你怎么把羞辱感说清楚。",
    difficulty: "偏高",
    tags: ["前任", "比较", "3分钟"],
    nodes: [
      {
        id: "n1",
        speaker: "聊天中",
        sceneText: "你们本来只是在讨论一件小事，对方却突然把前任搬上了桌。",
        line: "我前任就不会像你这样。",
        options: [
          {
            tone: "先停住",
            text: "这句话让我有点卡住了。",
            feedback: "你没有立刻对打，但你让对方知道这已经踩到点了。",
            delta: { relation: 1, face: 3, self: 2 }
          },
          {
            tone: "立刻回刺",
            text: "那你找你前任去啊。",
            feedback: "解气是很解气，但这句几乎直接把修复路线关上了。",
            delta: { relation: -2, face: 0, self: 3 }
          },
          {
            tone: "装作没听见",
            text: "继续说原来的事。",
            feedback: "表面没炸，但你自己心里已经被狠狠扎了一下。",
            delta: { relation: -1, face: 2, self: -2 }
          }
        ]
      },
      {
        id: "n2",
        speaker: "对方",
        sceneText: "对方大概也意识到那句不太妙，但不确定是不是愿意认真收回来。",
        line: "我就是随口一说。",
        options: [
          {
            tone: "指出问题",
            text: "你也许是随口，但拿我和前任比真的很伤人。",
            feedback: "你没有扩大成道德审判，而是把真正刺痛你的点讲清了。",
            delta: { relation: 1, face: 3, self: 2 }
          },
          {
            tone: "继续追打",
            text: "你随口一说就能这样，那你心里平时都在怎么想我？",
            feedback: "这句很真实，但它也会让对方立刻转向自保和辩解。",
            delta: { relation: -1, face: 1, self: 3 }
          },
          {
            tone: "冷下来",
            text: "嗯，我知道了。",
            feedback: "你把情绪冻住了，对方会轻松，你不会。",
            delta: { relation: -1, face: 2, self: 1 }
          }
        ]
      },
      {
        id: "n3",
        speaker: "你自己",
        sceneText: "你知道自己真正难受的不只是那个人，而是自己被当成某种参照物的感觉。",
        line: "你更想把重点放在哪里？",
        options: [
          {
            tone: "讲尊重感",
            text: "我最在意的不是前任两个字，是我不想被放在比较和评判里。",
            feedback: "你把尊严感说出来了，这会比单纯追问“你是不是还没放下”更有力量。",
            delta: { relation: 2, face: 3, self: 2 }
          },
          {
            tone: "讲安全感",
            text: "这种比较会让我怀疑自己在你心里是不是一直不够好。",
            feedback: "你没有攻击，而是在说那句话怎样动到了你更深的脆弱点。",
            delta: { relation: 1, face: 3, self: 2 }
          },
          {
            tone: "讲输赢",
            text: "那你是不是觉得我就是比不上她？",
            feedback: "你把话题拉成了一个输赢判断，但这种题几乎没有好答案。",
            delta: { relation: -1, face: 1, self: 2 }
          }
        ]
      },
      {
        id: "n4",
        speaker: "对方",
        sceneText: "他开始软下来，但也不代表你就必须马上没事。",
        line: "我不是那个意思，我道歉。",
        options: [
          {
            tone: "接住但不略过",
            text: "谢谢你道歉，我也想让你知道这种表达以后不要再用。",
            feedback: "你接住了修复，同时把底线写得更清楚了。",
            delta: { relation: 2, face: 3, self: 3 }
          },
          {
            tone: "立刻和好",
            text: "好吧，那就算了。",
            feedback: "这局过得最快，但那种委屈也最容易没被真正处理。",
            delta: { relation: 2, face: 2, self: -2 }
          },
          {
            tone: "继续追问",
            text: "所以你到底为什么会想到拿我和她比？",
            feedback: "这个问题不是不能问，只是现在问很容易把局势又拉回去。",
            delta: { relation: -1, face: 1, self: 2 }
          }
        ]
      },
      {
        id: "n5",
        speaker: "之后",
        sceneText: "你们能不能继续，不只是看这次有没有道歉，也看你有没有把这类伤人的模式真的拎出来。",
        line: "你最后想留下什么？",
        options: [
          {
            tone: "明确规则",
            text: "以后有不满可以直接讲，但不要再拿过去的人来做比较。",
            feedback: "你把伤口收成了规则，这会让关系更像在成长，而不是在耗损。",
            delta: { relation: 2, face: 3, self: 3 }
          },
          {
            tone: "先观察",
            text: "这次先过去，但我会看以后你怎么说话。",
            feedback: "你没有立刻重新投入全部信任，也给了自己一个观察现实的空间。",
            delta: { relation: 0, face: 2, self: 3 }
          },
          {
            tone: "继续沉下去",
            text: "我知道了，以后这种话我就当没听见。",
            feedback: "这句很轻，但它背后其实是你在慢慢把自己的在意降价。",
            delta: { relation: -1, face: 1, self: -2 }
          }
        ]
      }
    ]
  },
  {
    id: "meet-parents",
    packId: "romance",
    title: "见家长前夜",
    summary: "明天第一次见家长，对方却开始临时丢很多你没准备好的期待。",
    intro: "这关有点像恋爱版职场修罗场，重点不是会不会做人，而是别把自己演到没有空间。",
    difficulty: "中",
    tags: ["见家长", "期待管理", "3分钟"],
    nodes: [
      {
        id: "n1",
        speaker: "前一晚",
        sceneText: "你们正通电话确认安排，对方突然开始补充一堆“到时候你就这样这样”。",
        line: "你明天记得主动一点，多说点话，我妈比较在意这个。",
        options: [
          {
            tone: "先接住",
            text: "好，我会尽量让大家觉得自然舒服。",
            feedback: "你先稳住了场面，但也没有马上暴露自己的压力。",
            delta: { relation: 2, face: 3, self: 1 }
          },
          {
            tone: "讲真实担心",
            text: "我会努力，但你一下给我这么多要求，我反而有点紧张。",
            feedback: "你没有拒绝配合，但你把自己的状态也放到了桌上。",
            delta: { relation: 1, face: 3, self: 2 }
          },
          {
            tone: "先顶回去",
            text: "你这是要我去见家长还是去面试？",
            feedback: "这句很有画面感，但对方也会立刻觉得你在抵触。",
            delta: { relation: -1, face: 1, self: 3 }
          }
        ]
      },
      {
        id: "n2",
        speaker: "对方",
        sceneText: "他听到你的反应后，开始往“你别多想”那套方向走。",
        line: "你别紧张，就正常表现就行。",
        options: [
          {
            tone: "追具体",
            text: "可以，那我们要不简单对齐下哪些是你特别在意的，别让我全靠猜。",
            feedback: "你把“正常”这个空话，逼近了更可执行的范围。",
            delta: { relation: 2, face: 3, self: 2 }
          },
          {
            tone: "顺着收",
            text: "好，那我就随缘了。",
            feedback: "你表面轻松了，但心里并没有真的松下来。",
            delta: { relation: 1, face: 2, self: -1 }
          },
          {
            tone: "继续讽刺",
            text: "你说正常，可你刚刚已经给我列半张清单了。",
            feedback: "这句话很真实，但对方会更想解释自己没问题，而不是理解你紧张在哪。",
            delta: { relation: -1, face: 1, self: 2 }
          }
        ]
      },
      {
        id: "n3",
        speaker: "第二天见面前",
        sceneText: "出发前最后几分钟，你知道如果现在不再说一句，后面就只能边演边扛。",
        line: "你想怎么给自己留一点空间？",
        options: [
          {
            tone: "提前约定支援",
            text: "如果我有点接不上，你能不能帮我接一下话，不要让我一个人顶着。",
            feedback: "你不是在示弱，你是在提前给关系安排一个共同作战的姿势。",
            delta: { relation: 2, face: 3, self: 2 }
          },
          {
            tone: "自己扛住",
            text: "算了，我自己看着来吧。",
            feedback: "最省解释，但也意味着你把所有临场压力重新收回自己这边。",
            delta: { relation: 1, face: 2, self: -2 }
          },
          {
            tone: "开始退缩",
            text: "说真的，我突然有点不太想去了。",
            feedback: "这句话很诚实，但此刻会直接把紧张变成对方的慌乱。",
            delta: { relation: -1, face: 0, self: 3 }
          }
        ]
      },
      {
        id: "n4",
        speaker: "饭桌上",
        sceneText: "长辈问到工作、家庭和以后打算时，你能感觉到对方家里其实在默默观察你。",
        line: "你打算用什么姿态去应对这种被观察感？",
        options: [
          {
            tone: "真诚但不表演",
            text: "该答的认真答，不会的就自然带过，不强演一个完美版本。",
            feedback: "你让自己保持了稳定，不再被“要不要演好”这件事牵着走。",
            delta: { relation: 2, face: 3, self: 3 }
          },
          {
            tone: "过度表现",
            text: "尽量每句话都答得漂亮一点，让大家满意。",
            feedback: "也许当场效果不错，但你会很快感觉自己像在透支一个并不舒服的版本。",
            delta: { relation: 2, face: 2, self: -3 }
          },
          {
            tone: "冷下来",
            text: "能少说就少说，别给自己犯错机会。",
            feedback: "风险是少了，但“疏离感”也会一起被放大。",
            delta: { relation: -1, face: 1, self: 2 }
          }
        ]
      },
      {
        id: "n5",
        speaker: "结束后",
        sceneText: "这一局最重要的不是你有没有拿高分，而是你有没有觉得自己被当成了“我们”而不是“你自己去过关”。",
        line: "你会怎么和对方复盘？",
        options: [
          {
            tone: "讲配合感",
            text: "我想知道你今天有没有站在我这边的感觉，因为这对我比表现分更重要。",
            feedback: "你把重点从“我做得好不好”拉到了“我们是不是一起的”。",
            delta: { relation: 2, face: 3, self: 2 }
          },
          {
            tone: "只问评价",
            text: "你爸妈觉得我怎么样？",
            feedback: "这是最容易脱口而出的，但它会让你把评价权完全交出去。",
            delta: { relation: 1, face: 2, self: -2 }
          },
          {
            tone: "先不聊",
            text: "我想先自己缓一下，晚点再说今天。",
            feedback: "你没有逼着自己立刻回到“懂事状态”，这也是一种自我保护。",
            delta: { relation: 1, face: 2, self: 3 }
          }
        ]
      }
    ]
  },
  {
    id: "not-ready",
    packId: "romance",
    title: "关系推进速度不一致",
    summary: "你想更确定一点，对方却一直说“我还没准备好”。",
    intro: "这种题最折磨人的地方，在于它不是明确拒绝，却又足够让你反复怀疑自己该不该继续等。",
    difficulty: "偏高",
    tags: ["暧昧", "推进节奏", "3分钟"],
    nodes: [
      {
        id: "n1",
        speaker: "对方",
        sceneText: "你们已经相处了一阵子，聊天、见面、亲密感都在，但一到“关系定义”就会被轻轻拨开。",
        line: "我不是不喜欢你，我只是还没准备好。",
        options: [
          {
            tone: "先问清边界",
            text: "我可以理解慢一点，但我想知道这个“没准备好”具体意味着什么。",
            feedback: "你没有直接逼答案，但你也不再让模糊继续完全占优势。",
            delta: { relation: 1, face: 3, self: 2 }
          },
          {
            tone: "继续等",
            text: "好，那我等你。",
            feedback: "这句很温柔，也很危险，因为它把定义权几乎全交给了对方。",
            delta: { relation: 2, face: 2, self: -3 }
          },
          {
            tone: "立刻退开",
            text: "那我们先别这样相处了。",
            feedback: "边界一下就立起来了，但对方也会觉得你在逼他做选择。",
            delta: { relation: -1, face: 1, self: 3 }
          }
        ]
      },
      {
        id: "n2",
        speaker: "对方",
        sceneText: "他开始解释，但每句话都像在努力维持一种不太需要承担责任的模糊地带。",
        line: "我就是最近状态不好，不想随便开始一段关系。",
        options: [
          {
            tone: "讲自己的位置",
            text: "我理解状态不好，但我也需要知道自己现在站在什么位置上。",
            feedback: "你没有否定他，只是在把自己从模糊里的影子重新拉出来。",
            delta: { relation: 1, face: 3, self: 2 }
          },
          {
            tone: "完全体谅",
            text: "没事，我懂你，慢慢来。",
            feedback: "你让对方压力很小，但自己的不确定感也继续没人负责。",
            delta: { relation: 2, face: 2, self: -3 }
          },
          {
            tone: "点出矛盾",
            text: "可你享受关系里的靠近，却一直回避关系本身。",
            feedback: "你说到了核心，但对方也会立刻感到被戳穿和被要求。",
            delta: { relation: -1, face: 1, self: 3 }
          }
        ]
      },
      {
        id: "n3",
        speaker: "你自己",
        sceneText: "说到底，这件事也在逼你面对一个更难的问题：你到底愿意用多大的代价，去换一个也许会发生的将来？",
        line: "你现在最该先保护什么？",
        options: [
          {
            tone: "保护清晰感",
            text: "我可以给时间，但不能一直无限期地模糊下去。",
            feedback: "你第一次把“等待”变成了有边界的等待。",
            delta: { relation: 1, face: 3, self: 3 }
          },
          {
            tone: "保护关系气氛",
            text: "我不想把气氛弄僵，所以先不谈这个了。",
            feedback: "表面松了，但真正会痛的地方会继续在你心里卡着。",
            delta: { relation: 2, face: 2, self: -2 }
          },
          {
            tone: "保护自尊",
            text: "如果一直这样，我会慢慢退出。",
            feedback: "这句话很有力，但也意味着你准备承担关系可能就此变淡的后果。",
            delta: { relation: -1, face: 2, self: 3 }
          }
        ]
      },
      {
        id: "n4",
        speaker: "对方",
        sceneText: "对方终于意识到你不是来陪他无限缓冲的，语气第一次认真了一点。",
        line: "那你希望我怎么做，才算不是在吊着你？",
        options: [
          {
            tone: "讲需求不讲控诉",
            text: "至少要有一个你也在往前走的明确姿态，而不是只有我在等。",
            feedback: "你把话说得很清楚，而且没有把它讲成道德审判。",
            delta: { relation: 2, face: 3, self: 2 }
          },
          {
            tone: "要结果",
            text: "那你现在就告诉我，到底要不要在一起。",
            feedback: "你很想结束这种悬着的感觉，但很多人到这一步会因为被逼而本能后退。",
            delta: { relation: -1, face: 1, self: 3 }
          },
          {
            tone: "退回模糊",
            text: "算了，你顺其自然吧。",
            feedback: "这句听起来很潇洒，但其实等于重新把主动权又交回去了。",
            delta: { relation: 0, face: 2, self: -2 }
          }
        ]
      },
      {
        id: "n5",
        speaker: "最后",
        sceneText: "真正成熟的收尾，不一定是立刻有结果，而是你有没有把自己从消耗里拿回来一点。",
        line: "你怎么定这段关系接下来的状态？",
        options: [
          {
            tone: "给期限",
            text: "我愿意给一点时间，但如果一直没有更明确的动作，我会停下来保护自己。",
            feedback: "你没有靠狠话赢，但你终于给这段模糊关系加上了边界线。",
            delta: { relation: 1, face: 3, self: 3 }
          },
          {
            tone: "继续耗着",
            text: "那就先这样吧，慢慢看。",
            feedback: "这句最不费劲，也最容易让你在几周后发现自己还在原地打转。",
            delta: { relation: 1, face: 2, self: -3 }
          },
          {
            tone: "先撤一步",
            text: "我会把投入先收一点，等你真的准备好了再说。",
            feedback: "你没有彻底翻脸，但也终于把自己的位置往后撤回了一点。",
            delta: { relation: 0, face: 2, self: 3 }
          }
        ]
      }
    ]
  },
  {
    id: "marriage-pressure",
    packId: "family",
    title: "过年被催婚",
    summary: "饭桌还没开几分钟，话题就从“最近怎么样”滑到了“到底什么时候带对象回来”。",
    intro: "人情世故线最难的地方不是回得漂亮，而是你既不想翻脸，又不想永远被当成默认可以被冒犯的人。",
    difficulty: "中",
    tags: ["催婚", "亲戚", "3分钟"],
    nodes: [
      {
        id: "n1",
        speaker: "阿姨",
        sceneText: "大家刚坐下，你筷子还没动两下，姨妈已经笑着把火引到你身上。",
        line: "你也不小了，打算什么时候结婚啊？",
        options: [
          {
            tone: "轻松带过",
            text: "先把这顿饭吃好，别让我饭还没吃就先交人生答卷。",
            feedback: "你把场子逗松了一点，也暂时把问题往后拨开了。",
            delta: { relation: 2, face: 3, self: 1 }
          },
          {
            tone: "温和设边界",
            text: "这个我会按自己的节奏来，真有消息一定第一时间告诉大家。",
            feedback: "你没有硬顶，但也没有让话题继续往你身上钻。",
            delta: { relation: 1, face: 3, self: 2 }
          },
          {
            tone: "直接顶回",
            text: "这个问题每年都问，答案也不会因为问得多就变快。",
            feedback: "你把心里那口气吐出来了，桌上的气氛也瞬间僵了一下。",
            delta: { relation: -1, face: 1, self: 3 }
          }
        ]
      },
      {
        id: "n2",
        speaker: "另一个长辈",
        sceneText: "你以为一轮结束了，结果旁边立刻有人接力，把“关心”升级成了比较。",
        line: "你看你表妹孩子都会打酱油了。",
        options: [
          {
            tone: "切回自己",
            text: "她的人生节奏很好，我也会过我自己的版本。",
            feedback: "你没有踩别人，也没让自己掉进比较里。",
            delta: { relation: 1, face: 3, self: 2 }
          },
          {
            tone: "顺着笑笑",
            text: "那我确实落后得有点明显了。",
            feedback: "大家会觉得你好说话，可那种被比较的刺也还是扎在你自己身上。",
            delta: { relation: 2, face: 2, self: -2 }
          },
          {
            tone: "反向点破",
            text: "每次一聚会就把人生拿来排行，也挺有意思的。",
            feedback: "你戳中了问题，但也等于把所有人熟悉的社交套路掀翻了。",
            delta: { relation: -1, face: 1, self: 3 }
          }
        ]
      },
      {
        id: "n3",
        speaker: "妈妈",
        sceneText: "你妈在桌边拉了你一下，眼神里全是那种“差不多就行”的熟悉信号。",
        line: "你少说两句，大过年的。",
        options: [
          {
            tone: "先给她台阶",
            text: "我知道，我不会把场子弄难看，但这个话题我也不想一直被架着。",
            feedback: "你没有让她夹在中间太难做，也把自己的感受讲了出来。",
            delta: { relation: 1, face: 3, self: 2 }
          },
          {
            tone: "顺着收住",
            text: "好，我不说了。",
            feedback: "场面最平，但你等于把这波所有不舒服都重新吞回了自己肚子里。",
            delta: { relation: 2, face: 2, self: -3 }
          },
          {
            tone: "把委屈讲开",
            text: "不是我想多说，是他们每次都默认我可以被这样问。",
            feedback: "你终于把真正委屈的地方讲出来了，只是这桌饭也更难轻松了。",
            delta: { relation: -1, face: 1, self: 3 }
          }
        ]
      },
      {
        id: "n4",
        speaker: "饭后群聊",
        sceneText: "你刚回房间，家族群里又有人发了个相亲对象资料，像是这场攻势还没结束。",
        line: "我把人家微信推给你了，你加一下聊聊。",
        options: [
          {
            tone: "礼貌拒绝",
            text: "谢谢惦记，但这种事我还是想自己来决定。",
            feedback: "你拒绝得很体面，也没有给人留下“还能继续推进”的空子。",
            delta: { relation: 1, face: 3, self: 3 }
          },
          {
            tone: "先糊过去",
            text: "好，我有空看看。",
            feedback: "短期最省事，但大家基本会自动理解成“这条路以后还推得动”。",
            delta: { relation: 2, face: 2, self: -2 }
          },
          {
            tone: "直接不接",
            text: "别再推了，我不会加。",
            feedback: "这句很干净，代价是明天饭桌上可能还要再来一轮解释。",
            delta: { relation: -1, face: 1, self: 3 }
          }
        ]
      },
      {
        id: "n5",
        speaker: "你自己",
        sceneText: "最难的不是今天这顿饭，而是以后每次类似场景里，你到底要把自己放在什么位置上。",
        line: "你想给这次留一个什么样的后手？",
        options: [
          {
            tone: "提前统一口径",
            text: "和爸妈私下讲清楚，以后这种话题希望他们先帮我挡一下。",
            feedback: "你没有把每次饭桌都当临场应对，而是开始修一层更根上的保护网。",
            delta: { relation: 2, face: 3, self: 3 }
          },
          {
            tone: "自己慢慢扛",
            text: "算了，以后我自己见招拆招吧。",
            feedback: "你很能扛，但这也意味着以后每次受累的大概率还是你自己。",
            delta: { relation: 1, face: 2, self: -1 }
          },
          {
            tone: "降低出席",
            text: "以后这种局我少参加一点，至少先给自己留点空间。",
            feedback: "你不是在逃，只是在承认自己不需要每次都把情绪拿去当社交成本。",
            delta: { relation: 0, face: 2, self: 3 }
          }
        ]
      }
    ]
  },
  {
    id: "borrow-money",
    packId: "family",
    title: "亲戚开口借钱",
    summary: "一通寒暄后，对方终于说出真正来意，而且开口就是一个你不舒服的数。",
    intro: "这种题没有一个绝对正确的答案，只有你愿不愿意让“亲情”和“边界”永远绑成同一件事。",
    difficulty: "偏高",
    tags: ["借钱", "亲戚", "3分钟"],
    nodes: [
      {
        id: "n1",
        speaker: "表哥",
        sceneText: "你们平时联系并不多，他今天突然很热情，聊了半天近况，终于进入正题。",
        line: "我最近手头周转一下，你这边能不能先借我一点？",
        options: [
          {
            tone: "先问细节",
            text: "我先听听具体是什么情况，金额和时间你怎么打算？",
            feedback: "你没有立刻答应，也没有直接翻脸，而是先把模糊请求拉成具体问题。",
            delta: { relation: 1, face: 3, self: 2 }
          },
          {
            tone: "先答应一点",
            text: "我看看能不能挪一点给你。",
            feedback: "你一开口就让自己站到了很难再往回收的位置上。",
            delta: { relation: 2, face: 2, self: -2 }
          },
          {
            tone: "先挡掉",
            text: "这事我一般不太方便。",
            feedback: "边界很快立起来了，但这也会让对方马上进入情绪模式。",
            delta: { relation: -1, face: 1, self: 3 }
          }
        ]
      },
      {
        id: "n2",
        speaker: "表哥",
        sceneText: "对方一听你没有立刻答应，开始补上更多情绪和关系牌。",
        line: "都是一家人，我也是实在没办法才找你。",
        options: [
          {
            tone: "讲原则不讲冷血",
            text: "我理解你难处，但我这边对借钱这件事会特别谨慎。",
            feedback: "你不是在装冷漠，而是在把这件事从情绪拉回到规则。",
            delta: { relation: 1, face: 3, self: 3 }
          },
          {
            tone: "被关系压住",
            text: "那我尽量帮你凑一下。",
            feedback: "你已经不是在根据意愿做决定，而是在根据内疚感行动了。",
            delta: { relation: 2, face: 1, self: -3 }
          },
          {
            tone: "反问压力",
            text: "正因为是一家人，我才更不想以后因为钱把关系搞坏。",
            feedback: "你点到了最真实的风险，对方也不太好继续只用感情压你。",
            delta: { relation: 1, face: 3, self: 2 }
          }
        ]
      },
      {
        id: "n3",
        speaker: "家里长辈",
        sceneText: "你妈知道后，也开始站到“能帮就帮”的那一边，让你更难只对一个人说不。",
        line: "亲戚之间能搭把手就搭把手。",
        options: [
          {
            tone: "说明风险",
            text: "搭把手可以，但借钱这种事如果没讲清，最后最容易把关系弄坏。",
            feedback: "你不是在反亲情，而是在说明为什么这件事不能只靠一句“都是一家人”。",
            delta: { relation: 1, face: 3, self: 2 }
          },
          {
            tone: "先顺着",
            text: "我知道，我再想想。",
            feedback: "你把外部压力先稳住了，但也把决定压力继续留给了自己一个人。",
            delta: { relation: 2, face: 2, self: -2 }
          },
          {
            tone: "直接表态",
            text: "这件事我不会因为关系近就随便答应。",
            feedback: "你讲得很清楚，但在家人耳朵里会显得有点硬。",
            delta: { relation: -1, face: 1, self: 3 }
          }
        ]
      },
      {
        id: "n4",
        speaker: "你自己",
        sceneText: "现在已经不是借不借的问题了，而是你要用什么方式让自己后面不后悔。",
        line: "如果你要做决定，你更想怎么定？",
        options: [
          {
            tone: "给有限方案",
            text: "如果真要帮，我只会给一个自己能承受、默认拿不回也不影响我的数。",
            feedback: "你开始用风险承受能力，而不是关系道德感来做决定。",
            delta: { relation: 1, face: 3, self: 3 }
          },
          {
            tone: "完全拒绝",
            text: "这件事我不参与，免得后面大家都难看。",
            feedback: "非常清晰，但对方短期一定会有情绪。",
            delta: { relation: -1, face: 2, self: 3 }
          },
          {
            tone: "继续犹豫",
            text: "先拖两天再说。",
            feedback: "拖延让冲突看起来没发生，但焦虑只会换个地方继续长。",
            delta: { relation: 0, face: 1, self: -1 }
          }
        ]
      },
      {
        id: "n5",
        speaker: "后续",
        sceneText: "真正决定你以后会不会被同样的方式继续找上的，是你这次有没有把边界讲成别人能理解的样子。",
        line: "你怎么给这次留痕？",
        options: [
          {
            tone: "形成家庭规则",
            text: "和家里说清楚，以后涉及借钱，一律不要先替我口头答应。",
            feedback: "你终于不是每次临场硬扛，而是在把系统里的漏洞补起来。",
            delta: { relation: 2, face: 3, self: 3 }
          },
          {
            tone: "自己记住",
            text: "以后我自己小心点，不让人再轻易开口。",
            feedback: "你会更警惕，但这依然是靠你一个人时时刻刻提防。",
            delta: { relation: 0, face: 2, self: 1 }
          },
          {
            tone: "减少暴露",
            text: "以后少让家里知道我手头情况，免得再被默认能扛。",
            feedback: "这有点累，但很多边界确实要靠先减少被利用的信息入口。",
            delta: { relation: -1, face: 2, self: 3 }
          }
        ]
      }
    ]
  },
  {
    id: "salary-ask",
    packId: "family",
    title: "亲戚问你工资",
    summary: "话题绕了两圈，最终还是精准落到了“你现在一个月到底挣多少”。",
    intro: "这类问题最恶心的不是难回答，而是你明明不想说，却很容易被包装成“这有什么不能讲的”。",
    difficulty: "中",
    tags: ["工资", "隐私", "3分钟"],
    nodes: [
      {
        id: "n1",
        speaker: "舅舅",
        sceneText: "大家聊工作聊得热闹，他突然把话转到你头上，眼神里带着一种熟悉的好奇。",
        line: "你现在一个月工资到底多少？",
        options: [
          {
            tone: "打太极",
            text: "够吃够花，暂时饿不着。",
            feedback: "你没正面给数，但也还没把话题真正挡在外面。",
            delta: { relation: 2, face: 3, self: 1 }
          },
          {
            tone: "直接模糊边界",
            text: "这个我一般不太细讲，主要看整体状态吧。",
            feedback: "你已经在告诉大家，这不是个你会配合展开的题。",
            delta: { relation: 1, face: 3, self: 2 }
          },
          {
            tone: "明显抗拒",
            text: "这个问题我不想回答。",
            feedback: "边界清楚得不能更清楚了，饭桌气氛也会跟着抖一下。",
            delta: { relation: -1, face: 1, self: 3 }
          }
        ]
      },
      {
        id: "n2",
        speaker: "亲戚群体",
        sceneText: "你越不想说，越有人觉得这是个能继续逗、继续撬的口子。",
        line: "哎呀，自己家里人，问问怎么了？",
        options: [
          {
            tone: "讲原则",
            text: "不是谁的问题，是我自己对收入这类信息会比较收着。",
            feedback: "你没有把矛头对准谁，而是把边界定义成你的习惯和规则。",
            delta: { relation: 2, face: 3, self: 2 }
          },
          {
            tone: "被带着笑",
            text: "哈哈，反正也没你们想得那么夸张。",
            feedback: "你在轻轻闪躲，但大家基本会理解成这话题还能继续推。",
            delta: { relation: 2, face: 2, self: -2 }
          },
          {
            tone: "点破冒犯感",
            text: "我知道你们是随口问，但我确实会不舒服。",
            feedback: "你终于把“为什么烦”说清楚了，而不是只表现成不好相处。",
            delta: { relation: 1, face: 2, self: 3 }
          }
        ]
      },
      {
        id: "n3",
        speaker: "父母",
        sceneText: "你爸妈开始有点尴尬，他们既懂你烦，也怕你把气氛弄僵。",
        line: "你差不多说两句就行，别让人下不来台。",
        options: [
          {
            tone: "给家里台阶",
            text: "我会收着说，但也想让你们知道这种问题我是真的不喜欢。",
            feedback: "你没有让父母难堪，也第一次把他们纳进了你的边界体系里。",
            delta: { relation: 1, face: 3, self: 2 }
          },
          {
            tone: "先吞回去",
            text: "好，我知道了。",
            feedback: "这是最熟悉的家庭剧本，你体面了，但熟悉的问题也会照旧回来。",
            delta: { relation: 2, face: 2, self: -3 }
          },
          {
            tone: "把委屈抖出来",
            text: "为什么每次都是我来配合别人好奇？",
            feedback: "这句是真心话，只是它一说出来，整个桌面都会进入“你怎么这么大反应”。",
            delta: { relation: -1, face: 1, self: 3 }
          }
        ]
      },
      {
        id: "n4",
        speaker: "饭局后",
        sceneText: "事情过去以后，你会发现真正重要的不是那一刻回得多漂亮，而是以后怎么少掉这种消耗。",
        line: "你想给以后留什么口径？",
        options: [
          {
            tone: "预设统一答法",
            text: "以后谁问这类问题，我都固定一句：够用，细节不聊。",
            feedback: "你给自己准备了一套低成本边界，不用每次都临场重新挣扎。",
            delta: { relation: 2, face: 3, self: 3 }
          },
          {
            tone: "靠临场发挥",
            text: "到时候再看气氛说吧。",
            feedback: "灵活是灵活，但也意味着每次都还得再被情绪试一次。",
            delta: { relation: 1, face: 2, self: -1 }
          },
          {
            tone: "让爸妈先挡",
            text: "我想先和爸妈对齐，希望他们以后别再帮别人一起追问。",
            feedback: "你开始从源头修复，而不是每次只顾着饭桌上的一句话。",
            delta: { relation: 1, face: 3, self: 3 }
          }
        ]
      },
      {
        id: "n5",
        speaker: "你自己",
        sceneText: "很多边界感，都是在这些看似小题的场景里一点一点练出来的。",
        line: "这局你最想留下什么？",
        options: [
          {
            tone: "把隐私当隐私",
            text: "不是所有能问的问题，都等于我有义务配合回答。",
            feedback: "你终于把这条最根本的底层规则，在自己心里讲明白了。",
            delta: { relation: 1, face: 3, self: 3 }
          },
          {
            tone: "继续圆滑",
            text: "以后还是尽量回得让大家都舒服一点吧。",
            feedback: "你会越来越会说，但也会越来越习惯先让自己不舒服。",
            delta: { relation: 2, face: 2, self: -2 }
          },
          {
            tone: "抽离一点",
            text: "以后这种局我少把自己放到被围观的位置上。",
            feedback: "你不是在躲，而是在承认自己没必要反复去当一个可被随便消耗的目标。",
            delta: { relation: 0, face: 2, self: 3 }
          }
        ]
      }
    ]
  },
  {
    id: "toast-pressure",
    packId: "family",
    title: "饭桌上被劝酒",
    summary: "你明明不想喝，但所有人都默认这只是一个“面子”问题。",
    intro: "这类局很典型，真正压你的不是酒，而是“你不喝是不是不给面子”的社会空气。",
    difficulty: "中",
    tags: ["劝酒", "饭局", "3分钟"],
    nodes: [
      {
        id: "n1",
        speaker: "长辈",
        sceneText: "酒杯刚满，有人已经把注意力放到了你身上。",
        line: "来，年轻人陪一个，不喝就是不给面子了。",
        options: [
          {
            tone: "接住场面换形式",
            text: "我敬您，但我今天确实不喝酒，我以茶代酒把心意补上。",
            feedback: "你接住了礼数，也提前把真正的边界垫在了下面。",
            delta: { relation: 2, face: 3, self: 2 }
          },
          {
            tone: "硬着头皮喝",
            text: "行，我喝。",
            feedback: "这一口最省解释，但也最容易让后面每一轮都默认你还能继续。",
            delta: { relation: 2, face: 2, self: -3 }
          },
          {
            tone: "直接拒绝",
            text: "我今天真的不喝，抱歉。",
            feedback: "边界非常清楚，只是你也得准备承受那几秒空气降温。",
            delta: { relation: -1, face: 1, self: 3 }
          }
        ]
      },
      {
        id: "n2",
        speaker: "旁边亲戚",
        sceneText: "一看你没顺着喝，立刻有人出来打圆场，但其实是在继续施压。",
        line: "哎呀就一口，别那么较真。",
        options: [
          {
            tone: "重复边界但不炸",
            text: "我不是较真，我是真的不喝，但敬意我会给到位。",
            feedback: "你没有改变边界，只是把它说得更像一个成熟决定，而不是情绪反应。",
            delta: { relation: 2, face: 3, self: 3 }
          },
          {
            tone: "被说动",
            text: "那就一口吧。",
            feedback: "一旦你把“不喝”改成“少喝”，后面的所有人都会默认这条线还能继续被推。",
            delta: { relation: 2, face: 2, self: -3 }
          },
          {
            tone: "反问压力",
            text: "为什么我不喝，就一定要被解释成较真？",
            feedback: "你把问题核心讲出来了，只是饭桌不会天然奖励这种诚实。",
            delta: { relation: -1, face: 1, self: 3 }
          }
        ]
      },
      {
        id: "n3",
        speaker: "家里人",
        sceneText: "你爸妈开始给你使眼色，那种“别把事做大”的熟悉压力也跟着上来了。",
        line: "差不多就行，大家高兴。",
        options: [
          {
            tone: "先安抚再坚持",
            text: "我知道，我不会把场子弄坏，但这件事我还是想按自己来。",
            feedback: "你没有把家人推到对立面，也没让自己直接投降。",
            delta: { relation: 1, face: 3, self: 3 }
          },
          {
            tone: "顺着家里",
            text: "好吧，那我少喝一点。",
            feedback: "最省摩擦，但你也等于默认以后家里一施压你就会让。",
            delta: { relation: 2, face: 2, self: -3 }
          },
          {
            tone: "把话挑明",
            text: "每次都是我配合气氛，可身体和感受还是我自己的。",
            feedback: "这句非常真，只是现在这个场域会把它听成“你不给大家面子”。",
            delta: { relation: -1, face: 1, self: 3 }
          }
        ]
      },
      {
        id: "n4",
        speaker: "后续几轮",
        sceneText: "真正难的不是第一杯，而是你怎么避免被默认拖进整晚的重复拉扯。",
        line: "你想怎么把后面几轮也一起处理掉？",
        options: [
          {
            tone: "主动转移角色",
            text: "我负责倒茶、敬菜、帮忙张罗，把参与感换一种方式给出来。",
            feedback: "你把“不给面子”的叙事抢回来，换成了另一种有参与感的存在方式。",
            delta: { relation: 2, face: 3, self: 2 }
          },
          {
            tone: "低头躲",
            text: "尽量别说话，少被注意到就少一轮。",
            feedback: "这招有用，但也让你整场都处在一种防守姿态里。",
            delta: { relation: 0, face: 2, self: 1 }
          },
          {
            tone: "继续硬挡",
            text: "谁来劝我都直接说不。",
            feedback: "边界是最稳的，但整桌人的情绪也会慢慢聚焦到你身上。",
            delta: { relation: -1, face: 1, self: 3 }
          }
        ]
      },
      {
        id: "n5",
        speaker: "收尾",
        sceneText: "很多界限不是靠某一句赢下来的，而是你把它一次次做成别人会逐渐适应的现实。",
        line: "你想给以后留下什么样的印象？",
        options: [
          {
            tone: "稳定边界",
            text: "我就是那个会把礼数做足、但不会被劝到破底线的人。",
            feedback: "这类身份感一旦慢慢立起来，以后别人再来推你之前就会先想一想。",
            delta: { relation: 2, face: 3, self: 3 }
          },
          {
            tone: "继续模糊",
            text: "以后看情况吧，不想每次都这么较劲。",
            feedback: "你图轻松，但边界一旦模糊，别人下次照样会从头试到尾。",
            delta: { relation: 1, face: 2, self: -2 }
          },
          {
            tone: "减少局数",
            text: "以后这种高压饭局我少参加一点，至少不必每次都靠临场硬扛。",
            feedback: "有时候最好的边界，不是回得多漂亮，而是少把自己送进必然要消耗的局里。",
            delta: { relation: 0, face: 2, self: 3 }
          }
        ]
      }
    ]
  },
  {
    id: "gift-comparison",
    packId: "family",
    title: "送礼被比较",
    summary: "你带了心意过去，结果刚坐下就有人开始拿你和别人送的东西做比较。",
    intro: "这种场景很小，但很刺，因为你会同时感到尴尬、委屈，还得被要求保持礼貌。",
    difficulty: "中",
    tags: ["送礼", "比较", "3分钟"],
    nodes: [
      {
        id: "n1",
        speaker: "亲戚",
        sceneText: "你刚把礼物放下，对方笑着拆开，下一秒话锋就偏了。",
        line: "哎呀，怎么你买得这么简单，你表姐上次可比这个贵多了。",
        options: [
          {
            tone: "稳住气氛",
            text: "我主要是按适合你们家用的来挑，心意到了就好。",
            feedback: "你没顺着比较走，也没立刻让气氛塌掉。",
            delta: { relation: 2, face: 3, self: 2 }
          },
          {
            tone: "自嘲一下",
            text: "那我这次预算确实有点输在起跑线了。",
            feedback: "大家会笑，你自己也会默默把那口不舒服咽下去。",
            delta: { relation: 2, face: 2, self: -2 }
          },
          {
            tone: "点破不舒服",
            text: "礼物一拆就开始比价，这还挺让人不知道怎么接的。",
            feedback: "你把真实感受说出来了，但场面也会立刻安静两秒。",
            delta: { relation: -1, face: 1, self: 3 }
          }
        ]
      },
      {
        id: "n2",
        speaker: "旁人",
        sceneText: "你刚接完一句，边上马上有人出来打哈哈，试图把问题包装成玩笑。",
        line: "哎呀，人来了就行，别当真嘛。",
        options: [
          {
            tone: "轻轻收回来",
            text: "我知道是玩笑，但拿心意做横向对比还是挺容易让人尴尬的。",
            feedback: "你没有爆，但你也没让它以一句“开玩笑”轻轻带过去。",
            delta: { relation: 1, face: 3, self: 3 }
          },
          {
            tone: "顺坡下",
            text: "哈哈，那就当我耳朵小，没听见。",
            feedback: "场面最顺，但你等于又一次替别人完成了“玩笑无害”的闭环。",
            delta: { relation: 2, face: 2, self: -2 }
          },
          {
            tone: "继续强调",
            text: "如果换成你带礼物来被这样讲，应该也不会舒服吧。",
            feedback: "逻辑上你没错，只是饭桌通常不喜欢这么直接的镜子。",
            delta: { relation: -1, face: 1, self: 3 }
          }
        ]
      },
      {
        id: "n3",
        speaker: "你自己",
        sceneText: "很多类似场景真正消耗人的，是你总被暗示要做那个“懂事的人”。",
        line: "这时候你最想守住什么？",
        options: [
          {
            tone: "守住自尊",
            text: "礼物可以不贵，但我不想把自己的心意也跟着一起被比轻了。",
            feedback: "你心里那条线第一次被你自己认真说出来了。",
            delta: { relation: 1, face: 3, self: 3 }
          },
          {
            tone: "守住场面",
            text: "算了，这种小事没必要上纲上线。",
            feedback: "你把局面放过去了，可那点被轻看的感觉其实还原封不动留着。",
            delta: { relation: 2, face: 2, self: -2 }
          },
          {
            tone: "守住距离",
            text: "下次我会减少把心意放进这种容易被比较的场合里。",
            feedback: "你开始重新决定自己的投入方式，不再默认所有关系都值得同样的用心。",
            delta: { relation: 0, face: 2, self: 3 }
          }
        ]
      },
      {
        id: "n4",
        speaker: "后续相处",
        sceneText: "真正有用的，不是这一次怎么漂亮回去，而是以后你还要不要继续让类似事情重复发生。",
        line: "你会怎么调整之后的相处方式？",
        options: [
          {
            tone: "调整投入级别",
            text: "以后对这类关系，我会更按边界和舒服程度决定投入，不再只按“应该”。",
            feedback: "你开始把人情从默认义务，重新拉回到自己可以决定的范围里。",
            delta: { relation: 1, face: 3, self: 3 }
          },
          {
            tone: "装作没事",
            text: "算了，关系还能维持就维持吧。",
            feedback: "你继续做那个最会自我消化的人，代价也是最慢性的一种累。",
            delta: { relation: 2, face: 2, self: -2 }
          },
          {
            tone: "彻底冷下来",
            text: "以后这种场合我尽量少去，少送，也少让自己暴露在这种比较里。",
            feedback: "你可能会被说冷，但你也终于不用每次都把自己放上秤。",
            delta: { relation: -1, face: 1, self: 3 }
          }
        ]
      },
      {
        id: "n5",
        speaker: "落点",
        sceneText: "很多成年人学会的人情世故，不是更会忍，而是更会决定哪里值得继续给心意。",
        line: "你最后更想成为什么样的人？",
        options: [
          {
            tone: "有边界的体面人",
            text: "我可以继续体面，但不再拿体面换掉自己的感受。",
            feedback: "这句话如果你真能活出来，人情世故就不再只是单向消耗你的东西。",
            delta: { relation: 2, face: 3, self: 3 }
          },
          {
            tone: "继续当老好人",
            text: "算了，大家舒服最重要。",
            feedback: "这是很多人从小练熟的本事，只是长大后它常常会让你自己最不舒服。",
            delta: { relation: 2, face: 2, self: -3 }
          },
          {
            tone: "先偏向自己",
            text: "以后我宁愿少一点“会来事”，也不想总在这种细节里消耗掉自己。",
            feedback: "这可能不会让所有人喜欢，但会让你越来越像一个对自己负责的大人。",
            delta: { relation: 0, face: 2, self: 3 }
          }
        ]
      }
    ]
  },
  {
    id: "blind-date-push",
    packId: "family",
    title: "被安排相亲",
    summary: "你本来只是回家吃顿饭，结果长辈已经把“顺便见一下”全都安排好了。",
    intro: "最难的不是拒绝一个人，而是拒绝那种“大家都是为你好”的推进节奏。",
    difficulty: "中",
    tags: ["相亲", "边界", "3分钟"],
    nodes: [
      {
        id: "n1",
        speaker: "家里人",
        sceneText: "饭刚吃到一半，家里人像随口一提一样，把真正目的端上桌了。",
        line: "待会儿隔壁阿姨介绍的那个孩子也来，你们年轻人正好聊聊。",
        options: [
          {
            tone: "先稳住场面",
            text: "你们提前没跟我说，我会有点被动。至少先让我知道这次到底是什么安排。",
            feedback: "你没有立刻炸场，但也明确让对方知道这不是一个可以替你擅自拍板的小事。",
            delta: { relation: 1, face: 3, self: 3 }
          },
          {
            tone: "先配合一下",
            text: "好吧，那就见一下再说。",
            feedback: "最省眼前这顿饭，但后面所有人都会默认你的边界是可以先斩后奏的。",
            delta: { relation: 2, face: 2, self: -3 }
          },
          {
            tone: "直接挡住",
            text: "我不接受这种先安排后通知的方式，今天我不会去见。",
            feedback: "边界立得非常清楚，只是桌上的空气也跟着沉了下来。",
            delta: { relation: -1, face: 0, self: 3 }
          }
        ]
      },
      {
        id: "n2",
        speaker: "长辈",
        sceneText: "一旦你没有顺着走，熟悉的那套“都是为了你好”立刻就会压下来。",
        line: "我们也是怕你一直拖着，帮你推进一下怎么了？",
        options: [
          {
            tone: "区分关心和控制",
            text: "我知道你们是关心，但推进我的感情这件事，至少得先经过我同意。",
            feedback: "你把问题从“相不相亲”拉回到了“谁有权决定我的安排”。",
            delta: { relation: 1, face: 3, self: 3 }
          },
          {
            tone: "先软下来",
            text: "我知道你们也是好意，那我就简单坐一下。",
            feedback: "你把冲突压住了，也把主动权又送回给了别人。",
            delta: { relation: 2, face: 2, self: -2 }
          },
          {
            tone: "反问回去",
            text: "如果是你们自己的事，被别人这样安排，你们会觉得舒服吗？",
            feedback: "逻辑很正，但长辈通常不会喜欢在饭桌上被这样照镜子。",
            delta: { relation: -1, face: 1, self: 3 }
          }
        ]
      },
      {
        id: "n3",
        speaker: "你自己",
        sceneText: "这种时刻最容易乱掉的，是你会开始怀疑自己是不是“太不懂事”了。",
        line: "你现在最想守住的是什么？",
        options: [
          {
            tone: "守住决定权",
            text: "不是我永远不见，而是这件事不能在我没准备好的情况下被突然推进。",
            feedback: "你开始把拒绝从“拒绝这个人”拆成“拒绝这个方式”。",
            delta: { relation: 1, face: 3, self: 3 }
          },
          {
            tone: "守住和气",
            text: "算了，先把今天过完，别把家里气氛弄得太僵。",
            feedback: "你把眼前这关糊过去了，但那种被安排的感觉一点没少。",
            delta: { relation: 2, face: 2, self: -2 }
          },
          {
            tone: "守住距离",
            text: "以后我会减少让别人有机会临场替我做这种安排。",
            feedback: "你已经不只是回一句话，而是在重写以后和家里相处的默认规则。",
            delta: { relation: 0, face: 2, self: 3 }
          }
        ]
      },
      {
        id: "n4",
        speaker: "后续安排",
        sceneText: "真正决定以后会不会反复发生的，不是今天见没见，而是你怎么给下一次立规则。",
        line: "你准备怎么给这件事收口？",
        options: [
          {
            tone: "给出规则",
            text: "以后如果有介绍对象，可以先发给我，我自己决定要不要接触。",
            feedback: "你没有把门焊死，但你把钥匙明确拿回到了自己手上。",
            delta: { relation: 2, face: 3, self: 3 }
          },
          {
            tone: "模糊带过",
            text: "这次先这样吧，以后再说。",
            feedback: "最轻松，但也最像给下一次的重复留了后门。",
            delta: { relation: 1, face: 2, self: -2 }
          },
          {
            tone: "彻底封口",
            text: "以后这类事情不要再替我安排，我不接受。",
            feedback: "边界是干净了，只是关系上的余震也会更明显一些。",
            delta: { relation: -1, face: 1, self: 3 }
          }
        ]
      },
      {
        id: "n5",
        speaker: "落点",
        sceneText: "成年后的很多界限，不是靠吵赢，而是靠你反复让别人知道什么方式你会接，什么方式你不会接。",
        line: "你想留给这段关系什么样的新默认值？",
        options: [
          {
            tone: "成熟边界",
            text: "你们可以关心我，但不能替我拍板；我会自己处理感情，也会自己承担后果。",
            feedback: "这句如果你能稳定活出来，家里的“为你好”才会慢慢学会先尊重你。",
            delta: { relation: 2, face: 3, self: 3 }
          },
          {
            tone: "继续顺从",
            text: "只要别太频繁，以后偶尔安排一下也行。",
            feedback: "你换来了轻松，也把主动权又拆成一小块一小块交了出去。",
            delta: { relation: 2, face: 2, self: -3 }
          },
          {
            tone: "减少入口",
            text: "我以后会更少暴露自己的空档和行程，至少不给突然安排留空间。",
            feedback: "有时候边界最现实的做法，不是每次都硬回，而是减少自己被推进局里的入口。",
            delta: { relation: 0, face: 2, self: 3 }
          }
        ]
      }
    ]
  },
  {
    id: "housing-pressure",
    packId: "family",
    title: "什么时候买房",
    summary: "亲戚聊天聊着聊着，话题又拐到了你的人生进度条，好像买房是每个人都该同步完成的作业。",
    intro: "这种问题真正难接的地方，不是回答数字，而是你会被默认拿来接受一整套价值判断。",
    difficulty: "中",
    tags: ["买房", "比较", "3分钟"],
    nodes: [
      {
        id: "n1",
        speaker: "亲戚",
        sceneText: "饭桌气氛看似闲聊，但对方那句“什么时候买房”其实已经带着评价味道过来了。",
        line: "你都这年纪了，还不打算买房啊？总不能一直这么拖着吧。",
        options: [
          {
            tone: "轻挡问题",
            text: "我有自己的节奏，这事会考虑，但不想照着别人的时间表赶。",
            feedback: "你没正面交代隐私，也把节奏权先往自己这边拉了一点。",
            delta: { relation: 1, face: 3, self: 3 }
          },
          {
            tone: "顺着解释",
            text: "现在房价、收入和工作都还没完全定下来，所以再等等。",
            feedback: "解释得很合理，但也默认了你需要向这场并不对等的追问做汇报。",
            delta: { relation: 2, face: 2, self: -2 }
          },
          {
            tone: "直接截断",
            text: "这事是我自己要做的决定，我不太想在饭桌上摊开聊。",
            feedback: "边界打得很明白，代价是有些人会立刻觉得你“不好聊天”了。",
            delta: { relation: -1, face: 1, self: 3 }
          }
        ]
      },
      {
        id: "n2",
        speaker: "另一位亲戚",
        sceneText: "最烦的地方是，一旦一个人起了头，旁边的人就会马上拿别人的进度来压你。",
        line: "你看你表弟都买了，你再这么拖，后面更难上车。",
        options: [
          {
            tone: "拆掉比较",
            text: "每个人收入、城市、工作都不一样，这种事真没法横着比。",
            feedback: "你把“别人都怎样”这根最常见的施压线，先剪断了一半。",
            delta: { relation: 1, face: 3, self: 3 }
          },
          {
            tone: "被带进节奏",
            text: "是啊，所以我最近也挺焦虑的。",
            feedback: "一旦你顺着交代焦虑，对方通常会默认继续指导你的人生。 ",
            delta: { relation: 2, face: 2, self: -2 }
          },
          {
            tone: "反问回来",
            text: "如果只是为了和别人保持一样的进度，那我更不想买。",
            feedback: "这句很有立场，只是会立刻把闲聊升级成价值观交锋。",
            delta: { relation: -1, face: 1, self: 3 }
          }
        ]
      },
      {
        id: "n3",
        speaker: "家里人",
        sceneText: "家里人往往不是完全站你这边，他们更像在劝你“别太硬，先让大家过得去”。",
        line: "大家也是关心你，你别每次都回得那么冲。",
        options: [
          {
            tone: "重新定义关心",
            text: "我知道是关心，但真正有用的关心不该建立在让我当场被比较和被催上。 ",
            feedback: "你没有否认好意，只是把“好意”也放回了该被约束的范围里。",
            delta: { relation: 1, face: 3, self: 3 }
          },
          {
            tone: "顺从气氛",
            text: "行，我下次少说一点。",
            feedback: "大家是舒服了，但以后他们也更不会觉得需要尊重你的不舒服。 ",
            delta: { relation: 2, face: 2, self: -3 }
          },
          {
            tone: "硬扛到底",
            text: "如果每次都让我配合这种聊天，那我当然会不想配合。 ",
            feedback: "你说的是心里话，只是这句话会让家里更在意你的态度，而不是问题本身。 ",
            delta: { relation: -1, face: 1, self: 3 }
          }
        ]
      },
      {
        id: "n3_slide",
        speaker: "亲戚乘胜追击",
        sceneText: "你前面太客气了，对方已经默认这个话题可以继续往深里聊。桌上人也开始像听公开问答。 ",
        line: "那你首付准备多少？以后总得靠家里帮一点吧？",
        options: [
          {
            tone: "现在关门",
            text: "我理解你们关心，但具体规划和数字我不会在饭桌上展开。 ",
            feedback: "你终于把门关上了，虽然晚了一点，但总算没继续让自己当公开项目汇报。 ",
            delta: { relation: 1, face: 2, self: 3 }
          },
          {
            tone: "继续讲细节",
            text: "还没算那么细，不过我大概会先看城市和通勤。 ",
            feedback: "你越讲，对方越会觉得这就是一场可以无限加问的开放答辩。 ",
            delta: { relation: 1, face: 1, self: -3 }
          },
          {
            tone: "轻轻转开",
            text: "先不聊我了，最近你们家装修不是也挺折腾的吗？ ",
            feedback: "你用转话题自救，虽然不算彻底解决，但至少先把聚光灯挪开了一点。 ",
            delta: { relation: 2, face: 3, self: 1 }
          }
        ]
      },
      {
        id: "n4",
        speaker: "你自己",
        sceneText: "很多问题之所以反复出现，不是因为你没回答，而是因为别人默认这就是一个可以反复来探的入口。",
        line: "你以后最想怎么处理这类问题？",
        options: [
          {
            tone: "固定话术",
            text: "以后我会用固定一句话带过，不再每次都认真交代自己的计划。 ",
            feedback: "有些边界最稳的形态，不是精彩反击，而是重复到别人逐渐失去继续追问的兴趣。 ",
            delta: { relation: 2, face: 3, self: 2 }
          },
          {
            tone: "继续解释",
            text: "能解释我还是解释清楚，免得被误会。 ",
            feedback: "你在努力做那个讲道理的人，但这种局里讲清楚常常并不能换来真正的尊重。 ",
            delta: { relation: 1, face: 2, self: -2 }
          },
          {
            tone: "减少暴露",
            text: "以后我会少参加这种一坐下就开始盘问人生进度的局。 ",
            feedback: "这不是逃避，而是你终于开始把自己的精力也算进成本里。 ",
            delta: { relation: 0, face: 2, self: 3 }
          }
        ]
      },
      {
        id: "n5",
        speaker: "落点",
        sceneText: "成年人的体面，不一定是每次都把话回圆，更可能是你终于学会了不把自己的生活交给所有人点评。",
        line: "你最后想留下什么样的姿态？",
        options: [
          {
            tone: "稳而不软",
            text: "我会继续礼貌，但不会再把自己的人生计划变成公开答辩。 ",
            feedback: "这类姿态最难的地方不在嘴上，而在你以后能不能每次都稳定守住。 ",
            delta: { relation: 2, face: 3, self: 3 }
          },
          {
            tone: "换和气",
            text: "只要大家别太尴尬，我多解释几句也无所谓。 ",
            feedback: "你很会让场面过去，但也很容易把自己活成一份可随时调用的公开说明书。 ",
            delta: { relation: 2, face: 2, self: -3 }
          },
          {
            tone: "更偏向自己",
            text: "以后遇到这种问题，我更想先保住自己的舒服，而不是先保住所有人的谈资。 ",
            feedback: "你不一定会因此更讨喜，但你会越来越像一个真正站在自己这边的人。 ",
            delta: { relation: 0, face: 2, self: 3 }
          }
        ]
      }
    ]
  },
  {
    id: "wedding-seat",
    packId: "family",
    title: "婚礼座位站队",
    summary: "你只是去参加婚礼，结果刚到现场就被拉进了谁跟谁坐、谁跟谁别坐的关系分区里。",
    intro: "这种局最难的地方不是找个位子，而是你坐哪边都会被默认表达了某种立场。",
    difficulty: "中",
    tags: ["婚礼", "站队", "3分钟"],
    nodes: [
      {
        id: "n1",
        speaker: "家里亲戚",
        sceneText: "你刚到酒店门口，还没把外套放下，就已经有人替你安排好位置了。",
        line: "你坐我们这桌，别去那边，他们家那拨人太会来事了。",
        options: [
          {
            tone: "先问清楚",
            text: "我先看看今天整体怎么排，别坐错了让新人更尴尬。",
            feedback: "你没有急着接队形，而是先把理由拉回到婚礼主场，不让自己立刻卷进大人情。 ",
            delta: { relation: 1, face: 3, self: 2 }
          },
          {
            tone: "直接顺从",
            text: "行，那我先坐你们这边。 ",
            feedback: "最省事，但你也等于默认接受了别人替你划阵营。 ",
            delta: { relation: 2, face: 2, self: -2 }
          },
          {
            tone: "先打断",
            text: "我不想一来就被拉着站队，先让我自己看一下。 ",
            feedback: "边界很清楚，只是对方会立刻觉得你不给自己人面子。 ",
            delta: { relation: -1, face: 1, self: 3 }
          }
        ]
      },
      {
        id: "n2",
        speaker: "另一桌长辈",
        sceneText: "你还没坐下，另一边又有人朝你招手，像是在现场抢人。 ",
        line: "怎么坐那边去了？你跟我们更熟，过来这边！",
        options: [
          {
            tone: "给中性理由",
            text: "我先坐离新人安排最近的位置，等敬完酒再过去打招呼。 ",
            feedback: "你给了一个现场最难被反驳的理由，也暂时把自己从对立面挪开了。 ",
            delta: { relation: 1, face: 3, self: 2 }
          },
          {
            tone: "两边都哄",
            text: "我都坐一下，大家别抢我。 ",
            feedback: "听起来圆，但实际上谁都听得出你在努力两边讨好。 ",
            delta: { relation: 2, face: 2, self: -2 }
          },
          {
            tone: "直接拒绝",
            text: "我今天不想参与谁更熟、谁该坐哪边这种事。 ",
            feedback: "立场很真，代价是气氛会立刻从婚礼切到关系拉扯。 ",
            delta: { relation: -1, face: 1, self: 3 }
          }
        ]
      },
      {
        id: "n3",
        speaker: "家里人",
        sceneText: "家里人开始压低声音劝你，核心意思只有一个: 别在这种场合显得不合群。 ",
        line: "你今天就别那么有主见了，顺着坐一坐能有多难？",
        options: [
          {
            tone: "说清代价",
            text: "问题不是坐哪，而是我一旦顺着坐，就等于默认自己也在站这边。 ",
            feedback: "你把真正难受的点说出来了，不再让自己像只是“太较真”。 ",
            delta: { relation: 1, face: 3, self: 3 }
          },
          {
            tone: "先妥协",
            text: "好，我先别让场面更乱。 ",
            feedback: "婚礼是平稳了，但你心里那种被安排的感觉也彻底坐实了。 ",
            delta: { relation: 2, face: 2, self: -3 }
          },
          {
            tone: "硬挡",
            text: "如果顺着坐的代价是我得替别人的立场背书，那我宁愿不顺。 ",
            feedback: "这句很有骨头，只是对很多长辈来说会显得太锋利。 ",
            delta: { relation: -1, face: 1, self: 3 }
          }
        ]
      },
      {
        id: "n4",
        speaker: "你自己",
        sceneText: "这种局如果只靠嘴上回，很容易每次都重演。更关键的是你要不要给自己找一个更稳的处理方式。 ",
        line: "接下来你准备怎么做？",
        options: [
          {
            tone: "换到中立位置",
            text: "我去一个不那么带立场的位置，礼数照做，但不把自己塞进谁的阵营里。 ",
            feedback: "这招不是最讨好，却是最容易长期少惹事的做法。 ",
            delta: { relation: 1, face: 3, self: 3 }
          },
          {
            tone: "继续随机应变",
            text: "先看谁叫得更急，我就先坐哪。 ",
            feedback: "你在回避眼前冲突，但也把决定权完全交给了场上的声音最大的人。 ",
            delta: { relation: 1, face: 2, self: -2 }
          },
          {
            tone: "躲开核心区",
            text: "我去帮忙拍照、接待，尽量别让自己长期钉在任何一桌。 ",
            feedback: "你没有硬顶，也不是真的服从，而是给自己找到了一条更聪明的侧路。 ",
            delta: { relation: 2, face: 3, self: 2 }
          }
        ]
      },
      {
        id: "n5",
        speaker: "落点",
        sceneText: "很多人情世故真正高级的地方，不是你每次都回得漂亮，而是你越来越少被迫表态。 ",
        line: "你希望别人以后怎么理解你？",
        options: [
          {
            tone: "有礼但不被代言",
            text: "我可以配合场合，但不会轻易让别人替我定义我站哪边。 ",
            feedback: "这就是很多成年人后来慢慢练出来的本事: 看上去懂事，但很难被拉去替谁背立场。 ",
            delta: { relation: 2, face: 3, self: 3 }
          },
          {
            tone: "继续和气优先",
            text: "只要大家别把焦点放到我身上，我坐哪都行。 ",
            feedback: "你把自己从表面冲突里挪开了，也把自己的舒服再次排到了后面。 ",
            delta: { relation: 2, face: 2, self: -2 }
          },
          {
            tone: "更偏向自己",
            text: "以后这种一到场就让人站队的局，我会少参加一点。 ",
            feedback: "有些关系问题最好的解法，不是现场答题更厉害，而是减少自己被卷进去的次数。 ",
            delta: { relation: 0, face: 2, self: 3 }
          }
        ]
      }
    ]
  },
  {
    id: "family-group",
    packId: "family",
    title: "家族群催回消息",
    summary: "你只是晚回了两小时，家族群已经从艾特你升级到了‘怎么现在都不理人了’。",
    intro: "这种场景最消耗人的，不是回一句话，而是你明知道这其实已经不是消息本身，而是控制感和情绪投射。 ",
    difficulty: "中",
    tags: ["家族群", "回消息", "3分钟"],
    nodes: [
      {
        id: "n1",
        speaker: "家族群",
        sceneText: "你打开手机，群里已经刷了十几条，最新一条明显带刺。 ",
        line: "现在找你可真不容易啊，长辈说话都不带回一下的？",
        options: [
          {
            tone: "先回事实",
            text: "刚一直在忙，现在刚看到，我先回上一个问题。 ",
            feedback: "你没有去接情绪审判，而是先把话题拉回到消息本身。 ",
            delta: { relation: 1, face: 3, self: 2 }
          },
          {
            tone: "先哄一下",
            text: "不好意思不好意思，刚才没看手机。 ",
            feedback: "最顺的一种回法，但也最容易让对方默认以后催你是有效的。 ",
            delta: { relation: 2, face: 2, self: -2 }
          },
          {
            tone: "直接点破",
            text: "回得晚不等于不尊重，也不代表谁都可以默认我得秒回。 ",
            feedback: "你的边界很清楚，只是群聊这种地方通常会把真话放大成态度问题。 ",
            delta: { relation: -1, face: 0, self: 3 }
          }
        ]
      },
      {
        id: "n2",
        speaker: "某位长辈",
        sceneText: "对方没有接事实，而是继续把你往“态度不好”的方向推。 ",
        line: "忙谁不忙啊？回个消息能占你几秒钟？",
        options: [
          {
            tone: "区分即时和尊重",
            text: "我会回，但不代表我得一直在线。回得慢和不尊重，还是两码事。 ",
            feedback: "你把最容易被混在一起的两个概念拆开了，气场也稳住了一点。 ",
            delta: { relation: 1, face: 3, self: 3 }
          },
          {
            tone: "继续解释",
            text: "我刚才真的在开会，所以不是故意不回。 ",
            feedback: "你在讲道理，但对方此刻更想要的是被优先对待的感觉。 ",
            delta: { relation: 1, face: 2, self: -1 }
          },
          {
            tone: "硬顶回去",
            text: "如果每个人都默认我必须秒回，那才是真的不尊重我的生活节奏。 ",
            feedback: "这句没有错，只是在群里会立刻把问题从‘回消息’升级成‘你翅膀硬了’。 ",
            delta: { relation: -2, face: 0, self: 3 }
          }
        ]
      },
      {
        id: "n3",
        speaker: "家里人私聊",
        sceneText: "还没等你在群里收口，家里人已经私聊你，开始劝你别在公开场合让长辈下不来台。 ",
        line: "你别那么较真，在群里顺一下就过去了。 ",
        options: [
          {
            tone: "讲清成本",
            text: "我知道顺一下最省事，但每次都顺，最后就会变成谁都默认我该随叫随到。 ",
            feedback: "你没有只说情绪，而是把这个模式长期会变成什么样讲了出来。 ",
            delta: { relation: 1, face: 3, self: 3 }
          },
          {
            tone: "先配合",
            text: "行，我在群里哄一下。 ",
            feedback: "你替大家把局面接住了，但也继续把自己放在了那个最该配合的人位置上。 ",
            delta: { relation: 2, face: 2, self: -2 }
          },
          {
            tone: "表明疲惫",
            text: "我不是较真，我只是很累，不想每次都把自己的节奏赔进去。 ",
            feedback: "这句很真，也会让愿意听的人第一次意识到你不是在发脾气，而是在耗损。 ",
            delta: { relation: 0, face: 2, self: 3 }
          }
        ]
      },
      {
        id: "n3_explode",
        speaker: "群里氛围骤冷",
        sceneText: "你前面几句都太直了，群里已经不是催消息，而是在围观你和长辈谁先松口。 ",
        line: "有人开始发‘算了算了别说了’，但其实所有人都在等你下一句。 ",
        options: [
          {
            tone: "强行收束",
            text: "这事我就说到这，后面谁真有事找我单聊。群里不继续展开了。 ",
            feedback: "你一刀把群聊拉闸了，场面不一定舒服，但至少没再让围观把你继续拖下水。 ",
            delta: { relation: 0, face: 2, self: 3 }
          },
          {
            tone: "补一句软垫",
            text: "我不是冲谁，只是想把这个边界说清楚。后面有事我还是会回。 ",
            feedback: "你在最后补了一层缓冲，让这次爆点至少别完全变成关系裂口。 ",
            delta: { relation: 1, face: 3, self: 2 }
          },
          {
            tone: "继续顶",
            text: "平时总说一家人，那也该先尊重我不是全天候在线客服。 ",
            feedback: "这一句记忆点很强，余震也会很强，属于会在家庭群史上留档的那种回法。 ",
            delta: { relation: -2, face: 0, self: 3 }
          }
        ]
      },
      {
        id: "n4",
        speaker: "你自己",
        sceneText: "这种事的关键，不是今晚这一句怎么回，而是你以后要不要继续让家族群定义你的响应义务。 ",
        line: "你打算给以后留什么规则？",
        options: [
          {
            tone: "固定节奏",
            text: "以后我会该回的回，但不会再默认自己要为每一条催促负责。 ",
            feedback: "你开始把回消息从情绪义务改回正常沟通，这会让你轻松很多。 ",
            delta: { relation: 1, face: 3, self: 3 }
          },
          {
            tone: "继续看情况",
            text: "看谁发的、催得多急，我再决定要不要立刻回。 ",
            feedback: "你还是把主动权交给了外部压力，只是换了一种更隐蔽的方式。 ",
            delta: { relation: 1, face: 2, self: -2 }
          },
          {
            tone: "减少暴露",
            text: "以后我会尽量把重要沟通转到单聊，不让自己老在群里被公开点名。 ",
            feedback: "这招不一定显眼，但很适合减少那种被群体情绪裹着走的消耗。 ",
            delta: { relation: 2, face: 3, self: 2 }
          }
        ]
      },
      {
        id: "n5",
        speaker: "落点",
        sceneText: "成年人的界限有时候不是一句很猛的话，而是你终于不再默认任何群聊都能无条件占用你的注意力。 ",
        line: "你希望这次之后别人怎么理解你？",
        options: [
          {
            tone: "有礼有边界",
            text: "我会回、也会尊重，但我不是一个需要随时待命的人。 ",
            feedback: "这类边界最强的地方不是锋利，而是稳定。别人下次再来催之前，心里会先衡量一下。 ",
            delta: { relation: 2, face: 3, self: 3 }
          },
          {
            tone: "继续体谅所有人",
            text: "只要别让群里尴尬，我多回快一点也没关系。 ",
            feedback: "这很会照顾场面，也很容易把你再次推回那个最该懂事的位置。 ",
            delta: { relation: 2, face: 2, self: -3 }
          },
          {
            tone: "优先照顾自己",
            text: "以后我宁愿被说没那么热络，也不想再让自己的注意力被这种催促长期绑住。 ",
            feedback: "你不一定会因此更讨好，但你会开始拥有一种很实际的轻松。 ",
            delta: { relation: 0, face: 2, self: 3 }
          }
        ]
      }
    ]
  }
];

export const badgeCatalog = [
  { id: "face-ninja", title: "体面忍者", description: "你很会保住场面，只是情绪常常自己消化。" },
  { id: "boundary-guard", title: "边界守卫者", description: "你不一定最好说话，但你很少让别人轻易越界。" },
  { id: "overloaded-helper", title: "老好人过载中", description: "所有人都觉得你好用，只有你自己知道代价。" },
  { id: "social-assassin", title: "社交刺客", description: "边界守得非常干净，气氛也确实会随之降温。" },
  { id: "bomb-defuser", title: "情绪拆弹手", description: "混乱里你最会控场，哪怕代价不总是舒服。" },
  { id: "apprentice", title: "话术练习生", description: "你已经开始有边界了，只是还没稳定打出自己的节奏。" },
  { id: "meltdown", title: "场面失控者", description: "你不是没态度，而是这局的压力先一步把整场关系顶爆了。" },
  { id: "truth-cannon", title: "真话加速器", description: "你会把桌上那些大家装没看见的东西，直接掀到灯底下。" },
  { id: "velvet-glove", title: "笑着打太极", description: "你看着温温的，方向盘却一直悄悄握在手里。" },
  { id: "ghost-walker", title: "人情隐身术", description: "你不执着每局都赢，你更擅长减少自己被拖进局里的次数。" },
  { id: "scene-director", title: "局面导演", description: "你不靠一句神回复，而是边走边改这场局的镜头和节奏。" },
  { id: "three-beat", title: "三拍换挡", description: "你会柔、会刺、会撤，整局像在踩一套很灵的换挡节奏。" }
];
