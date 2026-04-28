import { badgeCatalog, levels, packs } from "./data/levels.js";

const STORAGE_KEY = "reply-game-progress-v5";

const tacticCatalog = [
  {
    id: "mirror-pivot",
    title: "镜面回拉",
    description: "先顺着接住，再把话题悄悄拉回你真正想守的那条线。"
  },
  {
    id: "rule-anchor",
    title: "规则落锚",
    description: "不跟着情绪跑，直接把局面往规则、流程和边界上钉。"
  },
  {
    id: "soft-deflect",
    title: "软转移",
    description: "不正面硬拼，也不白白挨打，而是把聚光灯轻轻挪开。"
  },
  {
    id: "exit-route",
    title: "撤离设计",
    description: "不执着赢下每句话，而是减少自己继续被拖进局里的入口。"
  },
  {
    id: "truth-spike",
    title: "真话针",
    description: "在最该扎一下的地方，精准说出一句所有人都装没看见的话。"
  }
];

const ui = {
  brand: document.querySelector(".brand"),
  appViews: [...document.querySelectorAll(".app-view")],
  topnavLinks: [...document.querySelectorAll(".topnav-link")],
  bottomTabs: [...document.querySelectorAll(".bottom-tab")],
  subnavLinks: [...document.querySelectorAll(".subnav-link")],
  panelViews: [...document.querySelectorAll(".panel-view")],
  featuredTitle: document.getElementById("featured-title"),
  featuredSummary: document.getElementById("featured-summary"),
  featuredTags: document.getElementById("featured-tags"),
  featuredPlay: document.getElementById("featured-play"),
  heroPlay: document.getElementById("hero-play"),
  heroRandom: document.getElementById("hero-random"),
  packGrid: document.getElementById("pack-grid"),
  levelGrid: document.getElementById("level-grid"),
  selectedPackKicker: document.getElementById("selected-pack-kicker"),
  selectedPackTitle: document.getElementById("selected-pack-title"),
  selectedPackSummary: document.getElementById("selected-pack-summary"),
  playArea: document.getElementById("play-area"),
  playEmpty: document.getElementById("play-empty"),
  playEmptyFeatured: document.getElementById("play-empty-featured"),
  playEmptyPacks: document.getElementById("play-empty-packs"),
  modeButtons: [...document.querySelectorAll(".mode-chip")],
  modeCopy: document.getElementById("mode-copy"),
  modeTitle: document.getElementById("mode-title"),
  levelTitle: document.getElementById("level-title"),
  levelIntro: document.getElementById("level-intro"),
  levelMetaTags: document.getElementById("level-meta-tags"),
  meterPanel: document.getElementById("meter-panel"),
  challengeStrip: document.getElementById("challenge-strip"),
  memoryStrip: document.getElementById("memory-strip"),
  battleStrip: document.getElementById("battle-strip"),
  scenePackTag: document.getElementById("scene-pack-tag"),
  sceneStageTitle: document.getElementById("scene-stage-title"),
  sceneStageSummary: document.getElementById("scene-stage-summary"),
  sceneCast: document.getElementById("scene-cast"),
  sceneIllustration: document.getElementById("scene-illustration"),
  levelProgress: document.getElementById("level-progress"),
  speakerAvatar: document.getElementById("speaker-avatar"),
  speakerName: document.getElementById("speaker-name"),
  intentTitle: document.getElementById("intent-title"),
  intentCopy: document.getElementById("intent-copy"),
  comboTitle: document.getElementById("combo-title"),
  comboCopy: document.getElementById("combo-copy"),
  npcPanel: document.getElementById("npc-panel"),
  npcBubble: document.getElementById("npc-bubble"),
  playerPanel: document.getElementById("player-panel"),
  playerBubble: document.getElementById("player-bubble"),
  npcName: document.getElementById("npc-name"),
  npcMemory: document.getElementById("npc-memory"),
  npcIllustration: document.getElementById("npc-illustration"),
  playerIllustration: document.getElementById("player-illustration"),
  npcLine: document.getElementById("npc-line"),
  playerLine: document.getElementById("player-line"),
  playerNote: document.getElementById("player-note"),
  conversationFeed: document.getElementById("conversation-feed"),
  sceneText: document.getElementById("scene-text"),
  options: document.getElementById("options"),
  relationValue: document.getElementById("relation-value"),
  faceValue: document.getElementById("face-value"),
  selfValue: document.getElementById("self-value"),
  pressureValue: document.getElementById("pressure-value"),
  challengeTitle: document.getElementById("challenge-title"),
  challengeText: document.getElementById("challenge-text"),
  challengeStatus: document.getElementById("challenge-status"),
  pressureFill: document.getElementById("pressure-fill"),
  memoryTitle: document.getElementById("memory-title"),
  memoryCopy: document.getElementById("memory-copy"),
  memoryTags: document.getElementById("memory-tags"),
  progressFill: document.getElementById("progress-fill"),
  feedbackCard: document.getElementById("feedback-card"),
  feedbackTitle: document.getElementById("feedback-title"),
  feedbackReply: document.getElementById("feedback-reply"),
  feedbackText: document.getElementById("feedback-text"),
  nextButton: document.getElementById("next-button"),
  resultArea: document.getElementById("result-area"),
  posterTitle: document.getElementById("poster-title"),
  posterSubtitle: document.getElementById("poster-subtitle"),
  posterStamp: document.getElementById("poster-stamp"),
  resultTitle: document.getElementById("result-title"),
  resultComment: document.getElementById("result-comment"),
  resultPunchline: document.getElementById("result-punchline"),
  resultRank: document.getElementById("result-rank"),
  resultRankCopy: document.getElementById("result-rank-copy"),
  resultReplayTitle: document.getElementById("result-replay-title"),
  resultReplayCopy: document.getElementById("result-replay-copy"),
  resultTacticTitle: document.getElementById("result-tactic-title"),
  resultTacticCopy: document.getElementById("result-tactic-copy"),
  resultMemoryCopy: document.getElementById("result-memory-copy"),
  resultRelation: document.getElementById("result-relation"),
  resultFace: document.getElementById("result-face"),
  resultSelf: document.getElementById("result-self"),
  resultPressure: document.getElementById("result-pressure"),
  resultHistory: document.getElementById("result-history"),
  resultStyleTitle: document.getElementById("result-style-title"),
  resultStyleCopy: document.getElementById("result-style-copy"),
  resultBars: document.getElementById("result-bars"),
  endingMood: document.getElementById("ending-mood"),
  sharePreview: document.getElementById("share-preview"),
  copyShare: document.getElementById("copy-share"),
  saveImage: document.getElementById("save-image"),
  retryButton: document.getElementById("retry-button"),
  nextLevelButton: document.getElementById("next-level-button"),
  homeButton: document.getElementById("home-button"),
  badgeGrid: document.getElementById("badge-grid"),
  tacticGrid: document.getElementById("tactic-grid"),
  recentGrid: document.getElementById("recent-grid"),
  totalPlays: document.getElementById("stat-total-plays"),
  badgesCount: document.getElementById("stat-badges"),
  streak: document.getElementById("stat-streak"),
  toast: document.getElementById("toast"),
  shareCanvas: document.getElementById("share-canvas")
};

const state = {
  currentView: "home",
  playMode: "challenge",
  selectedPackId: "workplace",
  featuredLevelId: "",
  currentLevelId: "",
  currentNodeId: "",
  visitedNodeIds: [],
  pendingAdvance: false,
  pendingNextNodeId: "",
  scores: { relation: 50, face: 50, self: 50 },
  pressure: 0,
  failed: false,
  failReason: "",
  choiceFlags: { hard: 0, soft: 0, boundary: 0, exit: 0 },
  memory: [],
  speakerMemory: {},
  unlockedThisRun: [],
  dailyModifier: null,
  conversationTrail: [],
  history: [],
  lastResult: null,
  progress: loadProgress()
};

const playModes = {
  challenge: {
    title: "闯关模式",
    copy: "闯关模式会把目标、压力和打法都亮出来，适合先玩明白。"
  },
  director: {
    title: "导演模式",
    copy: "导演模式会把场面、动机和你当前路数看得更清楚，适合研究怎么控局。"
  },
  chat: {
    title: "代入模式",
    copy: "代入模式会把信息收起来一点，更像你真的在现场接话。"
  }
};

function loadProgress() {
  const fallback = {
    totalPlays: 0,
    streak: 0,
    lastPlayedDate: "",
    unlockedBadgeIds: [],
    unlockedTacticIds: [],
    completedLevelIds: [],
    levelMeta: {},
    lastResult: null,
    recentRuns: []
  };

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return fallback;
    }
    return { ...fallback, ...JSON.parse(raw) };
  } catch {
    return fallback;
  }
}

function saveProgress() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state.progress));
}

function getNavView(viewName) {
  if (viewName === "result") {
    return "play";
  }
  return viewName;
}

function switchView(viewName) {
  state.currentView = viewName;
  const navView = getNavView(viewName);
  ui.appViews.forEach((view) => {
    view.classList.toggle("is-active", view.dataset.view === viewName);
  });
  [...ui.topnavLinks, ...ui.bottomTabs].forEach((link) => {
    link.classList.toggle("is-active", link.dataset.view === navView);
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function switchPanel(group, panel) {
  ui.panelViews
    .filter((view) => view.dataset.panelGroup === group)
    .forEach((view) => {
      view.classList.toggle("is-active", view.dataset.panel === panel);
    });

  ui.subnavLinks
    .filter((link) => link.dataset.panelGroup === group)
    .forEach((link) => {
      link.classList.toggle("is-active", link.dataset.panel === panel);
    });
}

function renderModeUI() {
  const mode = playModes[state.playMode];
  document.body.dataset.playMode = state.playMode;
  if (ui.modeCopy) {
    ui.modeCopy.textContent = mode.copy;
  }
  if (ui.modeTitle) {
    ui.modeTitle.textContent = mode.title;
  }
  ui.modeButtons.forEach((button) => {
    button.classList.toggle("is-active", button.dataset.mode === state.playMode);
  });
  const immersive = state.playMode === "chat";
  ui.meterPanel.classList.toggle("hidden", immersive);
  ui.challengeStrip.classList.toggle("hidden", immersive);
  ui.memoryStrip.classList.toggle("hidden", false);
  ui.battleStrip.classList.toggle("hidden", immersive);
  if (immersive) {
    ui.challengeStatus.textContent = "这一局先别想分数，先看你自己会下意识怎么接。";
  }
}

function todayString() {
  return new Date().toISOString().slice(0, 10);
}

function getLevel(id) {
  return levels.find((level) => level.id === id);
}

function getPack(id) {
  return packs.find((pack) => pack.id === id);
}

function applyTheme(packId) {
  if (packId === "romance") {
    document.body.dataset.theme = "romance";
    return;
  }
  if (packId === "family") {
    document.body.dataset.theme = "family";
    return;
  }
  document.body.dataset.theme = "workplace";
}

function getPackArt(packId) {
  if (packId === "romance") {
    return "./assets/romance-badge.svg";
  }
  if (packId === "family") {
    return "./assets/family-badge.svg";
  }
  return "./assets/workplace-badge.svg";
}

function getDialogueArt(packId, side) {
  if (packId === "romance") {
    return side === "left" ? "./assets/dialogue-left-romance.svg" : "./assets/dialogue-right-romance.svg";
  }
  if (packId === "family") {
    return side === "left" ? "./assets/dialogue-left-family.svg" : "./assets/dialogue-right-family.svg";
  }
  return side === "left" ? "./assets/dialogue-left.svg" : "./assets/dialogue-right.svg";
}

function getSceneArt(packId) {
  if (packId === "romance") {
    return "./assets/scene-romance.svg";
  }
  if (packId === "family") {
    return "./assets/scene-family.svg";
  }
  return "./assets/scene-workplace.svg";
}

function getSpeakerAvatarText(speaker) {
  const clean = speaker.replace(/[\s]/g, "");
  return clean.slice(0, 2);
}

function getCastList(level) {
  return [...new Set(level.nodes.map((node) => node.speaker))].slice(0, 4);
}

function levelsByPack(packId) {
  return levels.filter((level) => level.packId === packId);
}

function getNode(level, nodeId) {
  return level.nodes.find((node) => node.id === nodeId);
}

function getNextNodeId(level, currentNodeId) {
  const index = level.nodes.findIndex((node) => node.id === currentNodeId);
  return level.nodes[index + 1]?.id || "";
}

function clamp(value) {
  return Math.max(0, Math.min(100, value));
}

function hashString(text) {
  return [...text].reduce((acc, char) => acc + char.charCodeAt(0), 0);
}

function getFeaturedLevel() {
  const playable = levels;
  const index = hashString(todayString()) % playable.length;
  return playable[index];
}

function getAdjacentLevel(currentId) {
  const list = levelsByPack(state.selectedPackId);
  const index = list.findIndex((level) => level.id === currentId);
  return list[(index + 1) % list.length];
}

function getDailyModifier(packId = "workplace") {
  const variants = [
    {
      id: "knife-edge",
      tag: "今日异动: 薄冰模式",
      copy: "凡是让体面值下滑的回复，今天都会更容易把场子搞紧。",
      applyPressure(option) {
        return option.delta.face < 0 ? 8 : 0;
      },
      startingPressure: 0
    },
    {
      id: "smooth-operator",
      tag: "今日异动: 圆场加成",
      copy: "关系和体面一起拉高的回答，今天更容易把局势稳住。",
      applyPressure(option) {
        return option.delta.face >= 2 && option.delta.relation >= 1 ? -6 : 0;
      },
      startingPressure: 0
    },
    {
      id: "overtime-brain",
      tag: "今日异动: 预设疲惫",
      copy: "你一开局就已经有点烦了，今天所有修罗场都会带着一点初始压力。",
      applyPressure() {
        return 0;
      },
      startingPressure: packId === "family" ? 16 : 12
    },
    {
      id: "truth-tax",
      tag: "今日异动: 真话税",
      copy: "边界感很强的回答今天会更贵一点，但打出来也更有记忆点。",
      applyPressure(option) {
        return option.delta.self >= 3 ? 6 : 0;
      },
      startingPressure: 0
    }
  ];
  const index = hashString(`${todayString()}-${packId}`) % variants.length;
  return variants[index];
}

function getLevelMeta(levelId) {
  if (!state.progress.levelMeta[levelId]) {
    state.progress.levelMeta[levelId] = {
      bestRank: "",
      endingIds: []
    };
  }
  return state.progress.levelMeta[levelId];
}

function rankValue(rank) {
  return { S: 5, A: 4, B: 3, C: 2, F: 1 }[rank] || 0;
}

function getTactic(id) {
  return tacticCatalog.find((item) => item.id === id);
}

function getChallenge(level) {
  if (level.packId === "romance") {
    return {
      title: "别把自己聊丢了",
      text: "把压力值压在 56 以下，并保证结尾至少有一项数值达到 72。",
      isMet(scores, pressure, failed) {
        return !failed && pressure < 56 && Math.max(scores.relation, scores.face, scores.self) >= 72;
      }
    };
  }
  if (level.packId === "family") {
    return {
      title: "礼貌还在，边界也在",
      text: "压力值压在 60 以下，并把自我值留在 58 以上。",
      isMet(scores, pressure, failed) {
        return !failed && pressure < 60 && scores.self >= 58;
      }
    };
  }
  return {
    title: "把场子稳住，也别把自己赔进去",
    text: "压力值压在 58 以下，并保证体面或自我至少有一项达到 70。",
    isMet(scores, pressure, failed) {
      return !failed && pressure < 58 && (scores.face >= 70 || scores.self >= 70);
    }
  };
}

function getReplayGoal(levelId) {
  const meta = getLevelMeta(levelId);
  const found = meta.endingIds.length;
  if (found <= 1) {
    return {
      title: "这关还藏着另一副脸",
      copy: "你现在只看到了这一关的一个版本。下次换一种更硬、更滑或者更撤的打法，整局气质通常会直接变种。"
    };
  }
  if (found < 3) {
    return {
      title: "隐藏结局还没掏干净",
      copy: `你已经挖出了 ${found} 种结果，但这关通常还藏着更怪、更狠或者更妙的那一面。`
    };
  }
  return {
    title: "别满足于只是活下来",
    copy: "这关的路线你已经看了不少，接下来更值得追的是低压力高完成度，刷一把真正能拿去晒的评分。"
  };
}

function rememberMemory(key, label, copy) {
  if (state.memory.some((item) => item.key === key)) {
    return;
  }
  state.memory.push({ key, label, copy });
}

function unlockTactic(id) {
  if (!state.unlockedThisRun.includes(id)) {
    state.unlockedThisRun.push(id);
  }
}

function getSpeakerMemory(name) {
  if (!state.speakerMemory[name]) {
    state.speakerMemory[name] = { respect: 0, tension: 0, caution: 0 };
  }
  return state.speakerMemory[name];
}

function describeSpeakerMemory(name) {
  const memory = getSpeakerMemory(name);
  if (name.includes("老板")) {
    if (memory.caution >= 2) {
      return "他已经看出来你不好随便糊弄，后面再来压你会先试探两下。";
    }
    if (memory.respect >= 2) {
      return "他开始觉得你不只是会接活，关键时候还能把场子撑住。";
    }
  }
  if (name.includes("同事")) {
    if (memory.tension >= 2) {
      return "他已经知道你会当场纠正，后面开口前会先掂量一下。";
    }
    if (memory.caution >= 2) {
      return "他已经记住你不会默认替他收尾，表面客气也没用。";
    }
  }
  if (name.includes("亲戚") || name.includes("长辈") || name.includes("家里")) {
    if (memory.caution >= 2) {
      return "他们已经知道你不是一催就顺的人，后面会换个更绕的说法来推你。";
    }
    if (memory.tension >= 2) {
      return "他们已经感觉到你今天不太好带节奏，后面多半会搬出“都是为你好”。";
    }
  }
  if (memory.caution >= 2) {
    return "对方已经知道你会把边界说清，后面不太敢太随便。";
  }
  if (memory.tension >= 2) {
    return "对方已经知道你不会一路顺着来，后面每句话都会更试探。";
  }
  if (memory.respect >= 2) {
    return "对方开始把你当成那种能稳住场、也能把话接回来的人。";
  }
  return "对方还在看你到底是会顺着接，还是会突然来一句狠的。";
}

function describePlayerStance() {
  if (state.choiceFlags.exit >= 2) {
    return "你这局已经不只是回话了，开始给自己留后路了。";
  }
  if (state.choiceFlags.boundary >= 2 && state.choiceFlags.soft >= 1) {
    return "你现在这路子挺像软着立边界，不硬顶，但也绝不白让。";
  }
  if (state.choiceFlags.hard >= 2) {
    return "你这局已经亮态度了，后面每一句都会更像表态。";
  }
  if (state.choiceFlags.soft >= 2) {
    return "你现在是在悄悄改方向，表面很平，实际上一直在控节奏。";
  }
  return "你还在试手，这局后面往哪边歪，基本就看下一两步。";
}

function inferSpeakerRole(level, node) {
  const speaker = node.speaker;
  if (speaker.includes("老板")) return "老板";
  if (speaker.includes("同事")) return "同事";
  if (speaker.includes("客户")) return "客户";
  if (speaker.includes("亲戚")) return "亲戚";
  if (speaker.includes("长辈")) return "长辈";
  if (speaker.includes("家族群")) return "家族群";
  if (speaker.includes("家里")) return "家里人";
  if (speaker.includes("你自己")) return "你";
  if (level.id === "credit" && (node.id === "n1" || node.id === "n3")) return "同事";
  if (level.id === "credit" && ["n2_soft", "n2_hard", "n4", "n4_showdown", "n5_chain"].includes(node.id)) return "老板";
  if (level.id === "overtime" && ["n1", "n2_take", "n2_push", "n4"].includes(node.id)) return "老板";
  if (level.id === "overtime" && node.id === "n3") return "同事";
  if (level.id === "pricing" && ["n1", "n2", "n4"].includes(node.id)) return "客户";
  if (level.id === "pricing" && node.id === "n3") return "老板";
  if (level.id === "family-group" && node.id === "n2") return "长辈";
  if (level.id === "family-group" && node.id === "n3") return "家里人";
  if (level.id === "housing-pressure" && ["n1", "n2"].includes(node.id)) return "亲戚";
  if (level.id === "housing-pressure" && node.id === "n3") return "家里人";
  return speaker;
}

function isNarratorSpeaker(level, node) {
  const role = inferSpeakerRole(level, node);
  return role === "你" || node.speaker.includes("落点") || node.speaker.includes("现场") || node.speaker.includes("余震") || node.speaker.includes("走廊");
}

function pickReply(seed, variants) {
  return variants[hashString(seed) % variants.length];
}

function buildNpcReply(level, node, option) {
  const role = inferSpeakerRole(level, node);
  const seed = `${level.id}-${node.id}-${option.text}-${role}`;
  if (role === "老板") {
    if (option.delta.self >= 3) return pickReply(seed, ["“行，那你就把你的接法说清楚。”", "“好，那你就按你的说法往下接。”", "“可以，你的意思我听明白了。”"]);
    if (option.delta.face >= 2) return pickReply(seed, ["“行，这句至少算是把场子接住了。”", "“好，先这么往下走。”", "“可以，先按这个口径来。”"]);
    return pickReply(seed, ["“先别讲那些，先把事兜回来。”", "“你先把事接住，别让它掉地上。”", "“先把眼前这个收回来再说。”"]);
  }
  if (role === "同事") {
    if (option.delta.self >= 3) return pickReply(seed, ["“行，我知道你今天不打算含糊过去。”", "“懂了，你今天是要把话说开。”", "“行，我知道你这回不准备让了。”"]);
    if (option.delta.relation < 0) return pickReply(seed, ["“你这话是不是有点太直了。”", "“你这一下说得也太硬了吧。”", "“行，意思到了，不用这么冲吧。”"]);
    return pickReply(seed, ["“行吧，那先按你这意思接着来。”", "“那就先这么弄吧。”", "“好，那我先照这个接。”"]);
  }
  if (role === "亲戚" || role === "长辈" || role === "家里人" || role === "家族群") {
    if (option.delta.self >= 3) return pickReply(seed, ["“你现在倒是挺会给自己留口子的。”", "“行，你现在是越来越会回了。”", "“你这嘴现在是真不吃亏。”"]);
    if (option.delta.face >= 2) return pickReply(seed, ["“行行行，你现在嘴倒是挺会说。”", "“好好好，算你会接话。”", "“行，这么说也不是不行。”"]);
    return pickReply(seed, ["“你别老这么认真，大家也就是顺嘴一提。”", "“哎呀，说两句你别这么上心。”", "“行了行了，别一下这么正式。”"]);
  }
  if (level.packId === "romance") {
    if (option.delta.self >= 3) return pickReply(seed, ["“好，我知道你在意的不是这一句，是后面会不会一直这样。”", "“行，我知道你卡住的点在哪了。”", "“好，那你在意的我听到了。”"]);
    if (option.delta.face >= 2) return pickReply(seed, ["“你这么一回，我都不太好继续生气了。”", "“你这样回，我一下都接不上火了。”", "“行，你这句倒是把我情绪压下去了。”"]);
    return pickReply(seed, ["“你这句也不是不对，就是听着有点扎。”", "“你这么说我还是会有点别扭。”", "“行，但你这句听着还是不太舒服。”"]);
  }
  if (isNarratorSpeaker(level, node)) {
    if (option.delta.self >= 3) return pickReply(seed, ["这一下，场上所有人都知道你不是在随便接。 ", "这句出去以后，气氛一下就变了。 ", "这已经不是普通回话了，大家都会重新看你。 "]).trim();
    if (option.delta.face >= 2) return pickReply(seed, ["场面暂时被你按住了。", "至少这一拍没有继续往下滑。 ", "这句把局先稳住了。"]).trim();
    return pickReply(seed, ["空气还是有点紧。 ", "这事还没过去，只是先停在这。 ", "表面过去了，底下还在暗暗较劲。"]).trim();
  }
  return pickReply(seed, ["“我听明白你这句了。”", "“行，我知道你现在是什么态度了。”", "“好，你这意思我接到了。”"]);
}

function buildInterjection(level, node, option) {
  if (level.id === "credit" && node.speaker.includes("老板") && state.choiceFlags.hard >= 1) {
    return "旁边那一下安静得很明显，大家都听出来你这不是普通补充。";
  }
  if (level.id === "family-group" && node.speaker.includes("长辈")) {
    return "群里已经有人开始发表情包打圆场了，但谁也没真把这事翻过去。";
  }
  if (level.packId === "family" && state.choiceFlags.exit >= 1) {
    return "旁边还是有人想把话题拽回来，不过你已经开始给自己留退路了。";
  }
  if (level.packId === "workplace" && option.delta.face < 0) {
    return "边上虽然没人接话，但那种“这句有点硬”的空气已经出来了。";
  }
  return "";
}

function appendConversationMessage(side, speaker, text, meta = "") {
  state.conversationTrail.push({ side, speaker, text, meta });
  state.conversationTrail = state.conversationTrail.slice(-8);
}

function renderConversationFeed() {
  if (!ui.conversationFeed) {
    return;
  }
  if (!state.conversationTrail.length) {
    ui.conversationFeed.innerHTML = `
      <div class="feed-empty">
        <p class="section-kicker">对话记录</p>
        <p>你们这一局怎么一来一回，会慢慢留在这里。后面看起来会更像真聊天，不像做题。</p>
      </div>
    `;
    return;
  }

  ui.conversationFeed.innerHTML = state.conversationTrail
    .map(
      (item) => `
        <article class="feed-item feed-item-${item.side}">
          <p class="feed-speaker">${item.speaker}</p>
          <div class="feed-bubble feed-bubble-${item.side}">
            <p>${item.text}</p>
            ${item.meta ? `<small>${item.meta}</small>` : ""}
          </div>
        </article>
      `
    )
    .join("");
}

function buildAdaptiveOptions(level, node) {
  const extra = [];
  const unlocked = state.progress.unlockedTacticIds || [];
  if (unlocked.includes("exit-route") && state.pressure >= 36) {
    extra.push({
      tone: "撤离设计",
      text: "先不在这个场上接这题，换个更适合的时机再收口。",
      feedback: "你没有执着当场答满分，而是先把自己从最消耗的位置挪开。",
      delta: { relation: 0, face: 2, self: 3 },
      generatedKey: "exit-route"
    });
  }
  if (unlocked.includes("mirror-pivot") && state.choiceFlags.soft >= 1) {
    extra.push({
      tone: "镜面回拉",
      text: "先顺着接一句，再把真正核心的话题偷偷拽回你想守的那条线。",
      feedback: "这不是直球回击，更像你借了对方的力，把话题转回了自己的轨道。",
      delta: { relation: 2, face: 3, self: 2 },
      generatedKey: "mirror-pivot"
    });
  }
  if (unlocked.includes("truth-spike") && state.pressure <= 60) {
    extra.push({
      tone: "真话针",
      text: "直接点明大家都在绕开的那句核心，但不额外补情绪。",
      feedback: "你没有表演情绪，只是把那根真正卡在喉咙里的刺拎到了灯底下。",
      delta: { relation: -1, face: 1, self: 3 },
      generatedKey: "truth-spike"
    });
  }
  return extra.filter((option, index, arr) => arr.findIndex((item) => item.generatedKey === option.generatedKey) === index).slice(0, 2);
}

function getPressureDelta(option) {
  const total = option.delta.relation + option.delta.face + option.delta.self;
  const negatives = [option.delta.relation, option.delta.face, option.delta.self].filter((value) => value < 0).length;
  let delta = negatives * 10 + Math.max(0, -total) * 4;
  if (option.delta.face < 0) {
    delta += 8;
  }
  if (option.delta.face >= 2 && option.delta.relation >= 1) {
    delta -= 6;
  }
  if (option.delta.self >= 2 && option.delta.face >= 1) {
    delta -= 3;
  }
  return Math.max(0, delta);
}

function updateChoiceFlags(option) {
  const tone = option.tone || "";
  const text = option.text || "";
  if (tone.includes("直接") || tone.includes("硬") || tone.includes("点破") || tone.includes("反问")) {
    state.choiceFlags.hard += 1;
    rememberMemory("hard-stance", "你刚刚把话说硬了", "对方已经知道你今天不是来做那个最好哄的人。");
    unlockTactic("truth-spike");
  }
  if (tone.includes("稳") || tone.includes("先") || tone.includes("顺") || tone.includes("和气")) {
    state.choiceFlags.soft += 1;
    rememberMemory("soft-stance", "你在用软手腕控场", "表面没撕，但局面已经被你偷偷往回拨了一点。");
    unlockTactic("mirror-pivot");
  }
  if (option.delta.self >= 3) {
    state.choiceFlags.boundary += 1;
    rememberMemory("boundary-stance", "你已经明确亮过边界", "后面别人再来推你，会先记得你不是默认会让的人。");
    unlockTactic("rule-anchor");
  }
  if (text.includes("少参加") || text.includes("减少") || text.includes("转到单聊") || text.includes("少去")) {
    state.choiceFlags.exit += 1;
    rememberMemory("exit-stance", "你在设计出口", "你不只是在回一句话，而是在减少下一次还得答这道题。");
    unlockTactic("exit-route");
  }
  if (text.includes("转话题") || text.includes("先看") || text.includes("先让我") || text.includes("我先")) {
    unlockTactic("soft-deflect");
  }
}

function chooseBranch(level, fallbackNext) {
  if (level.id === "credit" && state.currentNodeId === "n3" && state.choiceFlags.hard >= 2) {
    return "n4_showdown";
  }
  if (
    level.id === "credit" &&
    state.currentNodeId === "n4_showdown" &&
    getSpeakerMemory("老板").respect >= 1 &&
    getSpeakerMemory("会后走廊").tension >= 1
  ) {
    return "n5_chain";
  }
  if (level.id === "family-group" && state.currentNodeId === "n2" && state.choiceFlags.hard >= 2) {
    return "n3_explode";
  }
  if (level.id === "housing-pressure" && state.currentNodeId === "n2" && state.choiceFlags.soft >= 2) {
    return "n3_slide";
  }
  return fallbackNext;
}

function buildChainReactionText(level, node) {
  const memories = Object.entries(state.speakerMemory).filter(([, value]) => value.respect || value.tension || value.caution);
  if (memories.length < 2) {
    return "";
  }
  if (level.id === "credit" && node.speaker.includes("下周")) {
    return "你前面对同事的纠偏已经传到老板那边了，所以这次看似在聊分工，实际上大家都在重新判断你会不会继续把话说死。";
  }
  if (level.id === "family-group" && node.speaker.includes("家里人")) {
    return "群里的那几句已经把气氛传导到私聊了，现在你面对的不是一个人，而是整串关系一起给你的回弹。";
  }
  return "你前面留下的痕迹已经开始串起来了，这一回合不是从零开始，而是在接上一轮的余震。";
}

function updateChallengeUI() {
  const level = getLevel(state.currentLevelId);
  if (!level) {
    return;
  }
  const challenge = getChallenge(level);
  ui.challengeTitle.textContent = challenge.title;
  ui.challengeText.textContent = `${challenge.text} ${state.dailyModifier ? state.dailyModifier.tag.replace("今日异动: ", "今日加码: ") + "，" + state.dailyModifier.copy : ""}`;
  ui.challengeStatus.textContent = state.failed
    ? "这局已经有点收不住了。下次早点降火，比后面硬救更有用。"
    : state.pressure >= 70
      ? "现在已经很紧了，再来一句太冲的，场面大概率直接炸。"
      : state.pressure >= 40
        ? "气氛已经有点黏了，后面最好别连着两步都吃亏。"
        : "目前还算稳，后面还有空间把这局打漂亮。";
  ui.pressureValue.textContent = state.pressure;
  ui.pressureFill.style.width = `${state.pressure}%`;
}

function updateMemoryUI() {
  if (!state.currentLevelId) {
    return;
  }
  if (!state.memory.length) {
    ui.memoryTitle.textContent = "这局还在试探";
    ui.memoryCopy.textContent = "通常前两步就能看出来，这局后面是越聊越顺，还是越聊越别扭。";
    ui.memoryTags.innerHTML = '<span class="memory-chip">局面还在观察你</span>';
    return;
  }
  const latest = state.memory[state.memory.length - 1];
  ui.memoryTitle.textContent = latest.label;
  ui.memoryCopy.textContent = latest.copy;
  ui.memoryTags.innerHTML = state.memory
    .slice(-4)
    .map((item) => `<span class="memory-chip">${item.label}</span>`)
    .join("");
}

function describeNpcIntent(level, node) {
  const speaker = node.speaker;
  if (speaker.includes("老板")) {
    return {
      title: "压你先把事接住",
      copy: "他现在最在意的不是谁有理，是别让事情掉地上，所以会先往你身上压。"
    };
  }
  if (speaker.includes("同事")) {
    return {
      title: "试着把锅往外拨",
      copy: "他现在更多是在看你会不会当场拆穿，还是先把这口气咽下去。"
    };
  }
  if (speaker.includes("亲戚") || speaker.includes("长辈") || speaker.includes("家里")) {
    return {
      title: "拿熟人压力推你",
      copy: "这会儿说的未必是重点，重点是借大家都在场，让你不好直接回绝。"
    };
  }
  if (level.packId === "romance") {
    return {
      title: "试你的态度和在意程度",
      copy: "对方未必真在吵这一句，更多是在看你到底重不重视这件事。"
    };
  }
  return {
    title: "先试你怎么接",
    copy: "对方现在还在摸你的路数，想看你是顺着接，还是会突然翻盘。"
  };
}

function describeComboState() {
  if (state.choiceFlags.soft >= 1 && state.choiceFlags.hard >= 1 && state.choiceFlags.exit >= 1) {
    return {
      title: "接一下、扎一下、再留后路",
      copy: "你这局已经不是单一路数了，是会换挡的，别人会越来越难预判你下一句怎么来。"
    };
  }
  if (state.choiceFlags.boundary >= 2) {
    return {
      title: "边界越打越清楚",
      copy: "你这局的主线很明显，就是不再默认替别人消化情绪和责任。"
    };
  }
  if (state.choiceFlags.soft >= 2) {
    return {
      title: "一直在悄悄控场",
      copy: "你表面没硬顶，但其实每一步都在把局面慢慢往自己这边挪。"
    };
  }
  if (state.choiceFlags.hard >= 2) {
    return {
      title: "你已经开始亮态度了",
      copy: "这局后面再说什么，别人都会下意识把它当成你的明确立场。"
    };
  }
  return {
    title: "还在试手",
    copy: "现在还没完全定型，下一两步会决定你这局到底走硬、走滑，还是直接抽身。"
  };
}

function updateDialogueCast(node) {
  const level = getLevel(state.currentLevelId);
  const role = inferSpeakerRole(level, node);
  const narrator = isNarratorSpeaker(level, node);
  ui.npcName.textContent = narrator ? `${role}视角` : role;
  ui.npcMemory.textContent = narrator
    ? "这一步更像场面推进。重点不是谁说得最漂亮，而是你准备怎么接这个局。"
    : describeSpeakerMemory(role);
  ui.npcIllustration.src = getDialogueArt(level.packId, "left");
  ui.playerIllustration.src = getDialogueArt(level.packId, "right");
  ui.playerNote.textContent = state.memory.length
    ? "前面你已经露过路数了，后面别人会按这个来接你。"
    : "你现在还没完全亮牌，下一两步很关键。";
  const intent = describeNpcIntent(level, node);
  const combo = describeComboState();
  ui.intentTitle.textContent = intent.title;
  ui.intentCopy.textContent = intent.copy;
  ui.comboTitle.textContent = combo.title;
  ui.comboCopy.textContent = combo.copy;
  const selfSpeaking = role.includes("你");
  ui.npcLine.textContent = selfSpeaking ? "现在轮到你接了。" : node.line;
  ui.playerLine.textContent = selfSpeaking ? node.line : describePlayerStance();
  ui.npcBubble.classList.toggle("speech-cloud-active", !selfSpeaking);
  ui.playerBubble.classList.toggle("speech-cloud-active", selfSpeaking);
  ui.npcPanel.classList.toggle("dialogue-character-active", !selfSpeaking);
  ui.playerPanel.classList.toggle("dialogue-character-active", selfSpeaking);
  ui.npcPanel.classList.toggle("dialogue-character-narrator", narrator);
}

function calculateRank(level, ending) {
  if (state.failed || ending.badgeId === "meltdown") {
    return {
      label: "F",
      copy: "这一局不是没通关，而是场面已经先把你吞进去了。"
    };
  }
  const challengeMet = getChallenge(level).isMet(state.scores, state.pressure, state.failed);
  const average = Math.round((state.scores.relation + state.scores.face + state.scores.self) / 3);
  if (challengeMet && average >= 74 && state.pressure <= 36) {
    return { label: "S", copy: "这局已经不是过关，是打出了值得反复重刷的漂亮路线。" };
  }
  if (challengeMet || average >= 68) {
    return { label: "A", copy: "整体很稳了，再压低一点压力值就有机会摸到 S。" };
  }
  if (average >= 58) {
    return { label: "B", copy: "能过，但还不够狠也不够稳，挺适合换路重打一遍。" };
  }
  return { label: "C", copy: "你活下来了，但这一局大部分时间都在被场面推着走。" };
}

function showToast(message) {
  ui.toast.textContent = message;
  ui.toast.classList.remove("hidden");
  window.clearTimeout(showToast.timeoutId);
  showToast.timeoutId = window.setTimeout(() => {
    ui.toast.classList.add("hidden");
  }, 1800);
}

function renderFeatured() {
  const featured = getFeaturedLevel();
  const dailyModifier = getDailyModifier(featured.packId);
  state.featuredLevelId = featured.id;
  ui.featuredTitle.textContent = featured.title;
  ui.featuredSummary.textContent = `${featured.summary} 今天这局额外麻烦一点：${dailyModifier.copy}`;
  ui.featuredTags.innerHTML = [...featured.tags, dailyModifier.tag].map((tag) => `<span class="tag">${tag}</span>`).join("");
}

function renderStats() {
  ui.totalPlays.textContent = state.progress.totalPlays;
  ui.badgesCount.textContent = state.progress.unlockedBadgeIds.length;
  ui.streak.textContent = state.progress.streak;
}

function renderPackGrid() {
  ui.packGrid.innerHTML = "";

  packs.forEach((pack) => {
    const card = document.createElement("article");
    const art = getPackArt(pack.id);
    card.className = `pack-card surface${pack.id === state.selectedPackId ? " is-selected" : ""}`;
    card.innerHTML = `
      <img class="pack-visual" src="${art}" alt="${pack.title}插画" />
      <p class="section-kicker">${pack.kicker}</p>
      <h3>${pack.title}</h3>
      <p>${pack.description}</p>
      <div class="tag-row">
        <span class="tag">${pack.status === "available" ? "可玩" : "待扩展"}</span>
      </div>
      <button class="pack-button">${pack.status === "available" ? "查看关卡" : "先看占位"}</button>
    `;

    card.querySelector("button").addEventListener("click", () => {
      state.selectedPackId = pack.id;
      applyTheme(pack.id);
      renderPackGrid();
      renderLevels();
      switchPanel("packs-panel", "levels");
      switchView("packs");
    });
    ui.packGrid.appendChild(card);
  });
}

function renderLevels() {
  const pack = getPack(state.selectedPackId);
  ui.selectedPackKicker.textContent = pack.kicker;
  ui.selectedPackTitle.textContent = pack.title;
  ui.selectedPackSummary.textContent = pack.summary;
  ui.levelGrid.innerHTML = "";

  const packLevels = levelsByPack(state.selectedPackId);
  if (!packLevels.length) {
    const placeholder = document.createElement("article");
    placeholder.className = "level-card surface";
    placeholder.innerHTML = `
      <p class="section-kicker">还没开做</p>
      <h3>这个题包先留作扩展位</h3>
      <p>你现在看到的是可上线结构里的题包入口，后面可以直接往里加数据。</p>
    `;
    ui.levelGrid.appendChild(placeholder);
    return;
  }

  packLevels.forEach((level) => {
    const card = document.createElement("article");
    const done = state.progress.completedLevelIds.includes(level.id);
    const meta = getLevelMeta(level.id);
    card.className = "level-card surface";
    card.innerHTML = `
      <p class="section-kicker">${done ? "已通关" : "可玩关卡"}</p>
      <h3>${level.title}</h3>
      <p>${level.summary}</p>
      <div class="tag-row">
        ${level.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}
        <span class="tag">难度 ${level.difficulty || "中"}</span>
        ${meta.bestRank ? `<span class="tag">评级 ${meta.bestRank}</span>` : ""}
        ${meta.endingIds.length ? `<span class="tag">已见 ${meta.endingIds.length} 种戏路</span>` : ""}
      </div>
      <button class="secondary-button">进入这关</button>
    `;
    card.querySelector("button").addEventListener("click", () => startLevel(level.id));
    ui.levelGrid.appendChild(card);
  });

  if (pack.upcoming?.length) {
    const roadmap = document.createElement("article");
    roadmap.className = "roadmap-card surface";
    roadmap.innerHTML = `
      <p class="section-kicker">待扩展场景</p>
      <h3>${pack.title}后续还可以继续往哪长</h3>
      <p>这一条线我先把高共鸣核心局做出来，下面这些是下一批最适合继续补的扩展位。</p>
      <div class="roadmap-list">
        ${pack.upcoming.map((item) => `<span class="roadmap-chip">${item}</span>`).join("")}
      </div>
    `;
    ui.levelGrid.appendChild(roadmap);
  }
}

function updateMeters() {
  ui.relationValue.textContent = state.scores.relation;
  ui.faceValue.textContent = state.scores.face;
  ui.selfValue.textContent = state.scores.self;
  ui.pressureValue.textContent = state.pressure;
}

function showPlayArea() {
  ui.playEmpty.classList.add("hidden");
  ui.playArea.classList.remove("hidden");
  ui.resultArea.classList.add("hidden");
}

function hidePlayArea() {
  ui.playArea.classList.add("hidden");
}

function showPlayEmpty() {
  hidePlayArea();
  ui.resultArea.classList.add("hidden");
  ui.playEmpty.classList.remove("hidden");
}

function startLevel(levelId) {
  const level = getLevel(levelId);
  const pack = getPack(level.packId);
  state.currentLevelId = levelId;
  state.currentNodeId = level.nodes[0].id;
  state.visitedNodeIds = [level.nodes[0].id];
  state.pendingAdvance = false;
  state.pendingNextNodeId = "";
  state.scores = { relation: 50, face: 50, self: 50 };
  state.dailyModifier = getDailyModifier(level.packId);
  state.pressure = state.dailyModifier.startingPressure || 0;
  state.failed = false;
  state.failReason = "";
  state.choiceFlags = { hard: 0, soft: 0, boundary: 0, exit: 0 };
  state.memory = [];
  state.speakerMemory = {};
  state.unlockedThisRun = [];
  state.conversationTrail = [];
  state.history = [];

  ui.levelTitle.textContent = level.title;
  ui.levelIntro.textContent = level.intro;
  ui.scenePackTag.textContent = pack.title;
  ui.sceneStageTitle.textContent = level.title;
  ui.sceneStageSummary.textContent = level.summary;
  ui.sceneIllustration.src = getSceneArt(level.packId);
  ui.sceneCast.innerHTML = getCastList(level)
    .map((speaker) => `<span class="cast-chip"><span class="cast-dot"></span>${speaker}</span>`)
    .join("");
  ui.levelMetaTags.innerHTML = [...level.tags, `难度 ${level.difficulty || "中"}`]
    .map((tag) => `<span class="tag">${tag}</span>`)
    .join("");
  applyTheme(level.packId);
  updateChallengeUI();
  updateMemoryUI();
  switchPanel("play-panel", "stage");
  renderConversationFeed();
  ui.feedbackCard.classList.add("hidden");
  showPlayArea();
  switchView("play");
  renderNode();
}

function renderNode() {
  const level = getLevel(state.currentLevelId);
  const node = getNode(level, state.currentNodeId);
  const progress = (state.visitedNodeIds.length / level.nodes.length) * 100;
  const role = inferSpeakerRole(level, node);

  ui.levelTitle.textContent = level.title;
  ui.levelIntro.textContent = level.intro;
  ui.levelProgress.textContent = `第 ${state.visitedNodeIds.length} / ${level.nodes.length} 回合`;
  ui.speakerAvatar.textContent = getSpeakerAvatarText(role);
  ui.speakerName.textContent = role;
  updateDialogueCast(node);
  ui.sceneText.textContent = [node.sceneText, buildChainReactionText(level, node)].filter(Boolean).join(" ");
  ui.progressFill.style.width = `${Math.min(progress, 100)}%`;
  ui.options.innerHTML = "";
  updateMeters();
  updateChallengeUI();
  updateMemoryUI();
  renderConversationFeed();

  [...node.options, ...buildAdaptiveOptions(level, node)].forEach((option) => {
    const button = document.createElement("button");
    button.className = "option-button";
    button.textContent = state.playMode === "chat" ? option.text : option.tone ? `[${option.tone}] ${option.text}` : option.text;
    button.addEventListener("click", () => chooseOption(option));
    ui.options.appendChild(button);
  });
}

function chooseOption(option) {
  if (state.pendingAdvance) {
    return;
  }

  const level = getLevel(state.currentLevelId);
  const currentNode = getNode(level, state.currentNodeId);
  const fallbackNext = getNextNodeId(level, state.currentNodeId);
  const speakerMemory = getSpeakerMemory(inferSpeakerRole(level, currentNode));
  updateChoiceFlags(option);
  state.pendingAdvance = true;
  state.pendingNextNodeId = option.next || chooseBranch(level, fallbackNext);
  state.scores.relation = clamp(state.scores.relation + option.delta.relation * 6);
  state.scores.face = clamp(state.scores.face + option.delta.face * 6);
  state.scores.self = clamp(state.scores.self + option.delta.self * 6);
  const modifierDelta = state.dailyModifier?.applyPressure?.(option) || 0;
  state.pressure = clamp(state.pressure + getPressureDelta(option) + modifierDelta);
  state.history.push(option.tone ? `${option.tone}：${option.text}` : option.text);
  if (option.delta.face >= 2 && option.delta.relation >= 1) {
    speakerMemory.respect += 1;
  }
  if (option.delta.relation < 0) {
    speakerMemory.tension += 1;
  }
  if (option.delta.self >= 3) {
    speakerMemory.caution += 1;
  }
  updateMeters();
  updateChallengeUI();
  updateMemoryUI();

  const reaction = buildFeedbackReaction(option);
  const reply = buildNpcReply(level, currentNode, option);
  const interjection = buildInterjection(level, currentNode, option);
  appendConversationMessage("npc", currentNode.speaker, currentNode.line, "场上先开的这一句");
  appendConversationMessage("self", "你", option.text, option.tone || "你的回法");
  if (reply) {
    appendConversationMessage("npc", currentNode.speaker, reply.replaceAll("“", "").replaceAll("”", ""), "对方立刻回嘴");
  }
  if (interjection) {
    appendConversationMessage("third", "旁边的人", interjection, "第三人的余震");
  }
  renderConversationFeed();
  if (state.pressure >= 100) {
    state.failed = true;
    state.failReason = "你前面连续几步都太硬或太亏，局势已经先一步从拉扯变成了失控。";
    state.pendingNextNodeId = "";
    ui.feedbackTitle.textContent = "场面直接失控了";
    ui.feedbackReply.textContent = reply;
    ui.feedbackText.textContent = `${state.failReason} ${interjection} ${getPackFlavor(level.packId)}`.trim();
  } else {
    ui.feedbackTitle.textContent = reaction.title;
    ui.feedbackReply.textContent = reply;
    ui.feedbackText.textContent = `${option.feedback} ${reaction.detail} ${interjection} ${getPackFlavor(level.packId)}`.trim();
  }
  ui.feedbackCard.classList.remove("hidden");
  ui.options.innerHTML = "";
}

function getPackFlavor(packId) {
  if (packId === "romance") {
    return "这已经不只是回消息了，是在试你们俩后面还能不能顺顺当当地接着聊。";
  }
  if (packId === "family") {
    return "这种局最烦的不是怎么回，是一桌子熟人都看着的时候，别把自己让没了。";
  }
  return "这句一出去，就不是普通接话了，是在看你能不能把自己的位置从角落里拽回来。";
}

function buildFeedbackReaction(option) {
  const total = option.delta.relation + option.delta.face + option.delta.self;
  const dropped = [option.delta.relation, option.delta.face, option.delta.self].filter((value) => value < 0).length;

  if (option.delta.self >= 3 && option.delta.relation <= 0) {
    return {
      title: "这句边界立住了",
      detail: "你不一定讨喜，但对方至少知道了，你不是那个会一直往后让的人。"
    };
  }

  if (option.delta.face >= 3 && option.delta.relation >= 1) {
    return {
      title: "这句回得挺顺",
      detail: "场面没炸，话也带进去了，就是那种看着不凶、但其实很会接的回法。"
    };
  }

  if (dropped >= 2) {
    return {
      title: "空气一下紧了",
      detail: "你是没白吃亏，但这句一出，大家都知道这事糊弄不过去了。"
    };
  }

  if (total <= 0) {
    return {
      title: "表面过去了，人有点亏",
      detail: "眼下看着没事，但这口气其实还是你自己咽下去了。"
    };
  }

  return {
    title: "这句还算稳",
    detail: "不是什么神来之笔，但起码不是白回，你开始能稍微控一点方向了。"
  };
}

function calculateEnding() {
  const { relation, face, self } = state.scores;

  if (state.failed) {
    return {
      badgeId: "meltdown",
      title: "场面失控者",
      comment: "你不是没想法，而是这几步的代价叠得太快，局势先一步从修罗场滑成了翻车现场。",
      punchline: "这局最值得重来的地方，不是换一句更狠的话，而是更早两步把压力控住。"
    };
  }

  if (state.choiceFlags.hard >= 3 && self >= 72 && state.pressure < 86) {
    return {
      badgeId: "truth-cannon",
      title: "真话加速器",
      comment: "你不是在高情商通关，你是在把桌上那些大家都装看不见的东西一把掀到灯底下。",
      punchline: "这种打法不一定适合天天用，但打出来的记忆点通常能让人回去复盘三天。"
    };
  }

  if (state.choiceFlags.soft >= 3 && relation >= 72 && self < 48) {
    return {
      badgeId: "velvet-glove",
      title: "笑着打太极",
      comment: "你看起来云淡风轻，实际上每句都在悄悄改方向，别人甚至一时半会儿还未必看得出来。",
      punchline: "这是那种‘一点都不吵，但最后还是按你的节奏走了’的安静狠法。"
    };
  }

  if (state.currentLevelId && getLevel(state.currentLevelId).packId === "family" && state.choiceFlags.exit >= 2) {
    return {
      badgeId: "ghost-walker",
      title: "人情隐身术",
      comment: "你已经不执着于每一局都回得多漂亮了，你更擅长从根上减少自己被拖进这些局里的次数。",
      punchline: "这不是逃，是一种很成年、也很省命的战略后撤。"
    };
  }

  if (state.choiceFlags.soft >= 2 && state.choiceFlags.boundary >= 2 && face >= 68 && self >= 64) {
    return {
      badgeId: "scene-director",
      title: "局面导演",
      comment: "你不是最吵的那个，但你一直在悄悄改镜头和节奏，最后所有人都在你铺好的轨道上说话。",
      punchline: "这已经不只是高情商了，更像是你在边玩边改剧本。"
    };
  }

  if (state.choiceFlags.soft >= 1 && state.choiceFlags.hard >= 1 && state.choiceFlags.exit >= 1 && state.pressure <= 62) {
    return {
      badgeId: "three-beat",
      title: "三拍换挡",
      comment: "你不是一路硬，也不是一路软，而是在该接、该扎、该撤的时候都踩到了点。",
      punchline: "这种打法最妙的地方，是别人很难用一句‘你这个人就是怎样’来概括你。"
    };
  }

  if (face >= 68 && relation >= 60 && self < 55) {
    return {
      badgeId: "face-ninja",
      title: "体面忍者",
      comment: "你几乎没有让场面失控，但很多情绪都被你自己收走了。",
      punchline: "你很会保场，只是不太会让别人看到你也有代价。"
    };
  }

  if (self >= 68 && face >= 60) {
    return {
      badgeId: "boundary-guard",
      title: "边界守卫者",
      comment: "你不是最好说话的人，但你很少让别人把责任和情绪随便丢到你身上。",
      punchline: "你不一定讨所有人喜欢，但你很少让自己长期吃亏。"
    };
  }

  if (relation >= 68 && self < 48) {
    return {
      badgeId: "overloaded-helper",
      title: "老好人过载中",
      comment: "大家都觉得你好配合，只有你自己知道这一路到底咽下去了多少。",
      punchline: "你确实很会让事情先过，但很多账都会慢慢算到自己身上。"
    };
  }

  if (self >= 70 && relation < 50) {
    return {
      badgeId: "social-assassin",
      title: "社交刺客",
      comment: "边界是守住了，气氛也确实被你切得很干净。",
      punchline: "你不吃闷亏，但你的刀法大家也都看见了。"
    };
  }

  if (face >= 70) {
    return {
      badgeId: "bomb-defuser",
      title: "情绪拆弹手",
      comment: "你很擅长在混乱里保住场子，哪怕每次都不是最舒服的打法。",
      punchline: "你最擅长的不是赢，而是先别让局面炸掉。"
    };
  }

  return {
    badgeId: "apprentice",
    title: "话术练习生",
    comment: "你知道自己不想吃亏，但离真正稳住局面还差几次修罗场。",
    punchline: "你已经开始建立自己的打法了，只是还没练到稳定出招。"
  };
}

function getStyleInsight() {
  const values = [
    {
      label: "关系优先",
      value: state.scores.relation,
      copy: "你会优先让合作关系继续存在，就算有时要吞下一点不舒服。"
    },
    {
      label: "控场优先",
      value: state.scores.face,
      copy: "你更在乎这局别炸，擅长先把空气稳住再说。"
    },
    {
      label: "边界优先",
      value: state.scores.self,
      copy: "你不会轻易让自己长期吃亏，必要时愿意承受一点不被喜欢。"
    }
  ].sort((a, b) => b.value - a.value);

  return {
    title: values[0].label,
    copy: values[0].copy
  };
}

function updateStreak() {
  const today = todayString();
  const previous = state.progress.lastPlayedDate;
  if (previous === today) {
    return;
  }

  if (!previous) {
    state.progress.streak = 1;
  } else {
    const prevDate = new Date(previous);
    const current = new Date(today);
    const diffDays = Math.round((current - prevDate) / 86400000);
    state.progress.streak = diffDays === 1 ? state.progress.streak + 1 : 1;
  }

  state.progress.lastPlayedDate = today;
}

function rememberResult(ending) {
  const level = getLevel(state.currentLevelId);
  const rank = calculateRank(level, ending);
  const meta = getLevelMeta(state.currentLevelId);
  updateStreak();
  state.progress.totalPlays += 1;
  state.progress.lastResult = {
    levelId: state.currentLevelId,
    endingTitle: ending.title,
    comment: ending.comment
  };
  state.progress.recentRuns = [
    {
      levelId: state.currentLevelId,
      levelTitle: level.title,
      endingTitle: ending.title,
      rank: rank.label,
      relation: state.scores.relation,
      face: state.scores.face,
      self: state.scores.self,
      pressure: state.pressure,
      playedAt: new Date().toLocaleString("zh-CN", { hour12: false })
    },
    ...(state.progress.recentRuns || [])
  ].slice(0, 6);

  if (!state.progress.completedLevelIds.includes(state.currentLevelId)) {
    state.progress.completedLevelIds.push(state.currentLevelId);
  }

  if (!state.progress.unlockedBadgeIds.includes(ending.badgeId)) {
    state.progress.unlockedBadgeIds.push(ending.badgeId);
  }

  state.unlockedThisRun.forEach((id) => {
    if (!state.progress.unlockedTacticIds.includes(id)) {
      state.progress.unlockedTacticIds.push(id);
    }
  });

  if (!meta.endingIds.includes(ending.badgeId)) {
    meta.endingIds.push(ending.badgeId);
  }
  if (rankValue(rank.label) > rankValue(meta.bestRank)) {
    meta.bestRank = rank.label;
  }

  saveProgress();
  renderStats();
  renderLevels();
  renderBadges();
  renderTactics();
  renderRecentRuns();
}

function buildShareText(level, ending) {
  return `我刚玩了《这话怎么回》的「${level.title}」，打出了「${ending.title}」。关系 ${state.scores.relation} / 体面 ${state.scores.face} / 自我 ${state.scores.self}。这题你会怎么回？`;
}

function showResult() {
  const level = getLevel(state.currentLevelId);
  const ending = calculateEnding();
  const styleInsight = getStyleInsight();
  const rank = calculateRank(level, ending);
  const replayGoal = getReplayGoal(level.id);
  const challenge = getChallenge(level);
  const unlockedTactic = state.unlockedThisRun.length ? getTactic(state.unlockedThisRun[state.unlockedThisRun.length - 1]) : null;
  state.lastResult = { levelId: level.id, ending };
  rememberResult(ending);

  ui.resultTitle.textContent = ending.title;
  ui.posterTitle.textContent = level.packId === "romance" ? "这局爱得有多稳" : "这局场面有多稳";
  ui.posterSubtitle.textContent = level.packId === "romance"
    ? "不是每句都赢，而是你有没有在情绪里把自己留住。"
    : level.packId === "family"
      ? "不是每句都圆，而是你有没有在人情里守住自己。"
      : "不是每句都漂亮，而是你有没有在压力里留下自己的位置。";
  ui.posterStamp.textContent = `${getPack(level.packId).title} · ${ending.title}`;
  ui.resultComment.textContent = ending.comment;
  ui.resultPunchline.textContent = ending.punchline;
  ui.resultRank.textContent = rank.label;
  ui.resultRankCopy.textContent = challenge.isMet(state.scores, state.pressure, state.failed)
    ? `${rank.copy} 这一局还顺手完成了本局目标。`
    : `${rank.copy} 本局目标还没达成，重打一遍会更有追的感觉。`;
  ui.resultReplayTitle.textContent = replayGoal.title;
  ui.resultReplayCopy.textContent = replayGoal.copy;
  ui.resultTacticTitle.textContent = unlockedTactic ? unlockedTactic.title : "这局没学会新招";
  ui.resultTacticCopy.textContent = unlockedTactic
    ? `你这局新摸出来的回法是「${unlockedTactic.title}」: ${unlockedTactic.description}`
    : "这局更像是在打磨旧招。换一种处理顺序，通常更容易解锁新的回法。";
  ui.resultMemoryCopy.textContent = state.memory.length
    ? state.memory.map((item) => item.label).join(" / ")
    : "这局没留下特别深的局势记忆，更多是在常规拉扯里过招。";
  ui.resultStyleTitle.textContent = styleInsight.title;
  ui.resultStyleCopy.textContent = styleInsight.copy;
  ui.resultRelation.textContent = state.scores.relation;
  ui.resultFace.textContent = state.scores.face;
  ui.resultSelf.textContent = state.scores.self;
  ui.resultPressure.textContent = state.pressure;
  ui.resultBars.innerHTML = [
    { label: "关系", value: state.scores.relation },
    { label: "体面", value: state.scores.face },
    { label: "自我", value: state.scores.self },
    { label: "压力", value: state.pressure }
  ]
    .map(
      (item) => `
        <div class="bar-row">
          <header><span>${item.label}</span><strong>${item.value}</strong></header>
          <div class="bar-track"><div class="bar-fill" style="width:${item.value}%"></div></div>
        </div>
      `
    )
    .join("");
  ui.sharePreview.textContent = buildShareText(level, ending);
  ui.endingMood.textContent = buildEndingMood(level, ending);
  ui.resultHistory.innerHTML = state.history
    .map((item, index) => `<li>第 ${index + 1} 步，你选择了：${item}</li>`)
    .join("");

  hidePlayArea();
  ui.resultArea.classList.remove("hidden");
  switchPanel("result-panel", "overview");
  switchView("result");
}

function buildEndingMood(level, ending) {
  if (ending.badgeId === "truth-cannon") {
    return "你这局像是故意把所有人都绕开的核心一把拎出来，赢不一定最舒服，但观感会特别狠。";
  }
  if (ending.badgeId === "velvet-glove") {
    return "你这局最妙的不是哪句最厉害，而是几乎没人意识到你一直在悄悄改方向。";
  }
  if (ending.badgeId === "ghost-walker") {
    return "你这局最成熟的地方，不是把每句话都回漂亮，而是你开始从地图层面减少自己被拖进来。";
  }
  if (ending.badgeId === "scene-director") {
    return "你这局最创新的地方，不是谁都能学的一句神回复，而是你在边走边重写这场局的节奏。";
  }
  if (ending.badgeId === "three-beat") {
    return "你这局最有意思的不是某一步，而是你会换挡: 该柔的时候柔，该刺的时候刺，该退的时候退。";
  }
  if (level.packId === "romance") {
    if (ending.badgeId === "boundary-guard") {
      return "你这局最吸引人的地方，不是你说赢了，而是你没有再把自己的不安压扁了去讨一个表面和平。";
    }
    if (ending.badgeId === "face-ninja") {
      return "你把气氛处理得很柔和，可你也总在关系里默默替两个人一起消化情绪。";
    }
    return "你在爱里还是更容易先看气氛、先看对方，这让你很细腻，也让你更容易累。";
  }

  if (level.packId === "family") {
    if (ending.badgeId === "boundary-guard") {
      return "你这局最难得的地方，是你没有把“懂事”继续等同于让自己吞下所有不舒服。";
    }
    if (ending.badgeId === "face-ninja") {
      return "你很会把场子圆过去，但人情局里最容易累的，往往也是总在替气氛买单的人。";
    }
    return "你正在慢慢学会一件很难的事：礼貌可以保留，但你的生活和边界不必一直公开让渡。";
  }

  if (ending.badgeId === "social-assassin") {
    return "你这局最有记忆点的，是那种‘我可以不讨好你，但我不会再让你轻易越线’的锋利感。";
  }
  if (ending.badgeId === "bomb-defuser") {
    return "你像那种最会在会议室里稳住场子的人，别人只看到你会说话，没看到你有多会吞。";
  }
  return "你身上最强的不是一句漂亮话，而是你慢慢学会了在局势里给自己留位置。";
}

function renderBadges() {
  ui.badgeGrid.innerHTML = "";

  badgeCatalog.forEach((badge) => {
    const unlocked = state.progress.unlockedBadgeIds.includes(badge.id);
    const card = document.createElement("article");
    card.className = `badge-card${unlocked ? "" : " is-locked"}`;
    card.innerHTML = `
      <strong>${badge.title}</strong>
      <p>${badge.description}</p>
      <div class="tag-row">
        <span class="tag">${unlocked ? "已解锁" : "未解锁"}</span>
      </div>
    `;
    ui.badgeGrid.appendChild(card);
  });
}

function renderTactics() {
  ui.tacticGrid.innerHTML = "";
  tacticCatalog.forEach((tactic) => {
    const unlocked = state.progress.unlockedTacticIds.includes(tactic.id);
    const card = document.createElement("article");
    card.className = `badge-card${unlocked ? "" : " is-locked"}`;
    card.innerHTML = `
      <strong>${tactic.title}</strong>
      <p>${tactic.description}</p>
      <div class="tag-row">
        <span class="tag">${unlocked ? "已学会" : "未解锁"}</span>
      </div>
    `;
    ui.tacticGrid.appendChild(card);
  });
}

function renderRecentRuns() {
  const runs = state.progress.recentRuns || [];
  ui.recentGrid.innerHTML = "";

  if (!runs.length) {
    const card = document.createElement("article");
    card.className = "recent-card";
    card.innerHTML = `
      <strong>还没有战绩</strong>
      <p>先打完第一局，这里会开始记录你最近几次的打法和称号。</p>
    `;
    ui.recentGrid.appendChild(card);
    return;
  }

  runs.forEach((run) => {
    const card = document.createElement("article");
    card.className = "recent-card";
    card.innerHTML = `
      <strong>${run.levelTitle}</strong>
      <p>称号：${run.endingTitle} · 评级 ${run.rank || "B"}</p>
      <p>关系 ${run.relation} / 体面 ${run.face} / 自我 ${run.self}</p>
      <p>压力 ${run.pressure ?? 0}</p>
      <small>${run.playedAt}</small>
    `;
    ui.recentGrid.appendChild(card);
  });
}

function startRandomLevel() {
  const playable = levelsByPack(state.selectedPackId);
  const picked = playable[Math.floor(Math.random() * playable.length)];
  startLevel(picked.id);
}

function roundRect(ctx, x, y, width, height, radius, fill, stroke) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + width - radius, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
  ctx.lineTo(x + width, y + height - radius);
  ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  ctx.lineTo(x + radius, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
  if (fill) ctx.fill();
  if (stroke) ctx.stroke();
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  let line = "";
  const chars = [...text];
  chars.forEach((char, index) => {
    const testLine = line + char;
    if (ctx.measureText(testLine).width > maxWidth && line) {
      ctx.fillText(line, x, y);
      line = char;
      y += lineHeight;
    } else {
      line = testLine;
    }
    if (index === chars.length - 1) {
      ctx.fillText(line, x, y);
    }
  });
}

function exportResultImage() {
  if (!state.lastResult) {
    showToast("先打完一局再导出");
    return;
  }

  const level = getLevel(state.lastResult.levelId);
  const { ending } = state.lastResult;
  const canvas = ui.shareCanvas;
  const ctx = canvas.getContext("2d");
  const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
  gradient.addColorStop(0, "#fbf3ea");
  gradient.addColorStop(1, "#efd8c5");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "rgba(187,79,47,0.10)";
  ctx.beginPath();
  ctx.arc(920, 220, 180, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#23170f";
  ctx.font = "700 48px 'Noto Serif SC'";
  ctx.fillText("这话怎么回", 84, 110);

  ctx.fillStyle = "#bb4f2f";
  ctx.font = "500 28px 'Space Grotesk'";
  ctx.fillText("互动话术闯关结果", 84, 164);

  ctx.fillStyle = "rgba(255,255,255,0.78)";
  ctx.strokeStyle = "rgba(80,47,18,0.08)";
  ctx.lineWidth = 2;
  roundRect(ctx, 64, 220, 952, 930, 34, true, true);

  ctx.fillStyle = "#bb4f2f";
  ctx.font = "500 24px 'Space Grotesk'";
  ctx.fillText(`关卡：${level.title}`, 108, 296);

  ctx.fillStyle = "#23170f";
  ctx.font = "700 72px 'Noto Serif SC'";
  ctx.fillText(ending.title, 108, 390);

  ctx.fillStyle = "#6e5d50";
  ctx.font = "400 30px 'Space Grotesk'";
  wrapText(ctx, ending.comment, 108, 450, 840, 46);

  const stats = [
    ["关系", state.scores.relation],
    ["体面", state.scores.face],
    ["自我", state.scores.self]
  ];
  let y = 610;
  ctx.font = "500 24px 'Space Grotesk'";
  stats.forEach(([label, value]) => {
    ctx.fillStyle = "#6e5d50";
    ctx.fillText(label, 108, y);
    ctx.fillStyle = "#23170f";
    ctx.fillText(String(value), 900, y);
    ctx.fillStyle = "rgba(35,23,15,0.08)";
    roundRect(ctx, 108, y + 18, 792, 14, 999, true, false);
    ctx.fillStyle = "#bb4f2f";
    roundRect(ctx, 108, y + 18, 792 * (value / 100), 14, 999, true, false);
    y += 108;
  });

  ctx.fillStyle = "#bb4f2f";
  ctx.font = "500 24px 'Space Grotesk'";
  ctx.fillText("关键回放", 108, 940);
  ctx.fillStyle = "#6e5d50";
  ctx.font = "400 24px 'Space Grotesk'";
  wrapText(ctx, state.history.slice(0, 3).map((item, index) => `${index + 1}. ${item}`).join("  "), 108, 990, 840, 38);

  const dataUrl = canvas.toDataURL("image/png");
  const link = document.createElement("a");
  link.href = dataUrl;
  link.download = `这话怎么回-${level.title}.png`;
  link.click();
  showToast("结果图已导出");
}

ui.nextButton.addEventListener("click", () => {
  ui.feedbackCard.classList.add("hidden");
  state.pendingAdvance = false;

  if (!state.pendingNextNodeId) {
    showResult();
    return;
  }

  state.currentNodeId = state.pendingNextNodeId;
  state.pendingNextNodeId = "";
  state.visitedNodeIds.push(state.currentNodeId);
  renderNode();
});

ui.featuredPlay.addEventListener("click", () => startLevel(state.featuredLevelId));
ui.heroPlay.addEventListener("click", () => startLevel(state.featuredLevelId));
ui.heroRandom.addEventListener("click", () => startRandomLevel());
ui.retryButton.addEventListener("click", () => startLevel(state.currentLevelId));
ui.nextLevelButton.addEventListener("click", () => startLevel(getAdjacentLevel(state.currentLevelId).id));
ui.homeButton.addEventListener("click", () => {
  ui.resultArea.classList.add("hidden");
  hidePlayArea();
  switchPanel("packs-panel", "levels");
  switchView("packs");
});
ui.brand.addEventListener("click", (event) => {
  event.preventDefault();
  switchView("home");
});
ui.subnavLinks.forEach((link) => {
  link.addEventListener("click", () => switchPanel(link.dataset.panelGroup, link.dataset.panel));
});
ui.topnavLinks.forEach((link) => {
  link.addEventListener("click", () => switchView(link.dataset.view));
});
ui.bottomTabs.forEach((link) => {
  link.addEventListener("click", () => {
    if (link.dataset.view === "play" && !state.currentLevelId) {
      showPlayEmpty();
      switchView("play");
      return;
    }
    if (link.dataset.view === "play" && !ui.resultArea.classList.contains("hidden")) {
      switchView("result");
      return;
    }
    switchView(link.dataset.view);
  });
});

ui.playEmptyFeatured.addEventListener("click", () => startLevel(state.featuredLevelId));
ui.playEmptyPacks.addEventListener("click", () => {
  switchPanel("packs-panel", "levels");
  switchView("packs");
});
ui.modeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    state.playMode = button.dataset.mode;
    renderModeUI();
    if (state.currentLevelId && !ui.playArea.classList.contains("hidden")) {
      renderNode();
    }
  });
});

ui.copyShare.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(ui.sharePreview.textContent);
    showToast("分享文案已复制");
  } catch {
    showToast("复制失败了，换个浏览器权限再试");
  }
});

ui.saveImage.addEventListener("click", () => exportResultImage());

renderFeatured();
renderStats();
applyTheme(state.selectedPackId);
renderPackGrid();
renderLevels();
renderBadges();
renderTactics();
renderRecentRuns();
showPlayEmpty();
renderModeUI();
switchPanel("packs-panel", "catalog");
switchPanel("collection-panel", "badges");
switchPanel("play-panel", "stage");
switchPanel("result-panel", "overview");
