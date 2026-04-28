const { levels } = require("../../data/levels.js");

function clamp(value) {
  return Math.max(0, Math.min(100, value));
}

function getLevel(levelId) {
  return levels.find((item) => item.id === levelId);
}

function getNode(level, nodeId) {
  return level.nodes.find((item) => item.id === nodeId);
}

function getNextNodeId(level, currentNodeId) {
  const index = level.nodes.findIndex((item) => item.id === currentNodeId);
  return level.nodes[index + 1]?.id || "";
}

Page({
  data: {
    levelId: "",
    level: null,
    currentNodeId: "",
    currentNode: null,
    scores: {
      relation: 50,
      face: 50,
      self: 50
    },
    history: [],
    feedback: "",
    pendingNextNodeId: ""
  },

  onLoad(query) {
    const level = getLevel(query.levelId);
    this.setData({
      levelId: query.levelId,
      level,
      currentNodeId: level.nodes[0].id,
      currentNode: level.nodes[0]
    });
  },

  chooseOption(event) {
    const optionIndex = Number(event.currentTarget.dataset.optionIndex);
    const { level, currentNodeId, scores, history } = this.data;
    const option = this.data.currentNode.options[optionIndex];
    const nextScores = {
      relation: clamp(scores.relation + option.delta.relation * 6),
      face: clamp(scores.face + option.delta.face * 6),
      self: clamp(scores.self + option.delta.self * 6)
    };

    this.setData({
      scores: nextScores,
      history: [...history, option.text],
      feedback: option.feedback,
      pendingNextNodeId: option.next || getNextNodeId(level, currentNodeId)
    });
  },

  nextStep() {
    const { level, levelId, pendingNextNodeId, scores, history } = this.data;
    if (!pendingNextNodeId) {
      const totalPlays = (wx.getStorageSync("miniapp_total_plays") || 0) + 1;
      wx.setStorageSync("miniapp_total_plays", totalPlays);
      wx.navigateTo({
        url: `/pages/result/result?levelId=${levelId}&relation=${scores.relation}&face=${scores.face}&self=${scores.self}&history=${encodeURIComponent(JSON.stringify(history))}`
      });
      return;
    }

    const node = getNode(level, pendingNextNodeId);
    this.setData({
      currentNodeId: node.id,
      currentNode: node,
      feedback: "",
      pendingNextNodeId: ""
    });
  }
});
