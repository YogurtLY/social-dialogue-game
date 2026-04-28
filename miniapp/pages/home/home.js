const { levels } = require("../../data/levels.js");

Page({
  data: {
    levels,
    progress: {
      totalPlays: wx.getStorageSync("miniapp_total_plays") || 0
    }
  },

  onShow() {
    this.setData({
      progress: {
        totalPlays: wx.getStorageSync("miniapp_total_plays") || 0
      }
    });
  },

  goPlay(event) {
    const levelId = event.currentTarget.dataset.levelId;
    wx.navigateTo({
      url: `/pages/play/play?levelId=${levelId}`
    });
  }
});
