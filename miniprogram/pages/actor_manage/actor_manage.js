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
    this.setActorIndex()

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

  // 设置当前身份索引
  setActorIndex(){
    this.setData({
      userInfo: app.globalData.userInfo,
    })
    const actorIndex = wx.getStorageSync('actorIndex')
    if(actorIndex !== ''){
      this.setData({actorIndex})
    }
  },

  onSwitch(e){
    const actorIndex = e.currentTarget.dataset.index
    console.log(actorIndex, this.data.actorIndex)
    if(actorIndex === this.data.actorIndex){
      console.log('已是当前身份')
    }else{
      console.log('即将切换到该身份', actorIndex)

      // 身份索引加入缓存并设置到页面
      wx.setStorageSync('actorIndex', actorIndex)
      this.setActorIndex()
    }
  },

  onUnbind(e){
    const actorIndex = e.currentTarget.dataset.index
    console.log('即将解除绑定', actorIndex)

    // 调用云函数解除数据库当中的绑定
    wx.cloud.callFunction({
      name: 'setOpenId',
      data: {
        mode: 'unbind',
        actors: this.data.userInfo.actors,
        actorIndex: actorIndex,
      }
    }).then(async res => {
      const result = res.result
      if(result.ok){
        // 成功之后的操作
      }else{
        wx.showToast({
          icon: 'error',
          title: '解除绑定失败',
          duration: 1500,
        })
      }
    }).catch(err => {
      wx.showToast({
        icon: 'error',
        title: '解除绑定失败',
        duration: 1500,
      })
    })
  },

  onAddActor(){
    wx.navigateTo({
      url: '/pages/choose_actor/choose_actor',
    })
  },
})