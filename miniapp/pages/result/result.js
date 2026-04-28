const { levels } = require("../../data/levels.js");

function getLevel(levelId) {
  return levels.find((item) => item.id === levelId);
}

Page({
  data: {
    title: "",
    comment: "",
    levelTitle: "",
    relation: 50,
    face: 50,
    self: 50,
    history: []
  },

  onLoad(query) {
    const relation = Number(query.relation);
    const face = Number(query.face);
    const self = Number(query.self);
    let title = "话术练习生";
    let comment = "你已经开始建立自己的打法了，只是还没稳定出招。";

    if (self >= 68 && face >= 60) {
      title = "边界守卫者";
      comment = "你不是最好说话的人，但你很少让别人把责任和情绪随便丢到你身上。";
    } else if (face >= 68 && relation >= 60 && self < 55) {
      title = "体面忍者";
      comment = "你几乎没有让场面失控，但很多情绪都被你自己收走了。";
    }

    this.setData({
      title,
      comment,
      levelTitle: getLevel(query.levelId).title,
      relation,
      face,
      self,
      history: JSON.parse(decodeURIComponent(query.history || "[]"))
    });
  },

  backHome() {
    wx.reLaunch({
      url: "/pages/home/home"
    });
  }
});
