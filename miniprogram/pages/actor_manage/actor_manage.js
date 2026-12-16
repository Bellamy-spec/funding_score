// pages/actor_manage/actor_manage.js
const app = getApp()
const util = require('../../utils/util.js')
Page({

  /**
   * 页面的初始数据
   */
  data: {
    userInfo: {},
    actorIndex: -1,
    actors: [],
  },

  /**
   * 生命周期函数--监听页面加载
   */
  async onLoad(options) {
    this.setData({
      userInfo: app.globalData.userInfo,
    })
    const actorIndex = wx.getStorageSync('actorIndex')
    if(actorIndex !== ''){
      this.setData({actorIndex})
    }

    // 丰富完善actor字段
    var actors = []
    for(var i = 0; i < this.data.userInfo.actors.length; i++){
      let actor = this.data.userInfo.actors[i]
      let actorShow = await util.makeActorShow(actor)
      actor = {...actor, ...actorShow}
      actors.push(actor)
    }
    this.setData({actors})
  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() {

  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {

  },

  /**
   * 生命周期函数--监听页面隐藏
   */
  onHide() {

  },

  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload() {

  },

  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh() {

  },

  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom() {

  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage() {

  },

  onSwitch(e){
    const actorIndex = e.currentTarget.dataset.index
    console.log(actorIndex, this.data.actorIndex)
    if(actorIndex === this.data.actorIndex){
      console.log('已是当前身份')
    }else{
      console.log('即将切换到该身份', e)
    }
  },

  onUnbind(e){
    console.log('即将解除绑定', e)
  },

  onAddActor(){
    wx.navigateTo({
      url: '/pages/choose_actor/choose_actor',
    })
  },
})