// pages/actor_manage/actor_manage.js
const app = getApp()
const util = require('../../utils/util.js')
const db = wx.cloud.database()
const _ = db.command
Page({

  /**
   * 页面的初始数据
   */
  data: {
    userInfo: {},
    actorIndex: -1,
    actors: [],
    dialogShow: false,
    selectedActorIndex: -1,
  },

  /**
   * 生命周期函数--监听页面加载
   */
  async onLoad(options) {
    this.setActorIndex()
    await this.fullActors()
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

  // 丰富完善actor字段
  async fullActors(){
    var actors = []
    for(var i = 0; i < this.data.userInfo.actors.length; i++){
      let actor = this.data.userInfo.actors[i]
      let actorShow = await util.makeActorShow(actor)
      actor = {...actor, ...actorShow}
      actors.push(actor)
    }
    this.setData({actors})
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

  onUnbind(){
    const actorIndex = this.data.selectedActorIndex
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
        // 全面更新用户信息（页面、应用、缓存）
        const userInfo = (await db.collection('user').where({
          _openid: '{openid}',
        }).get()).data[0]
        this.setData({userInfo})
        app.globalData.userInfo = userInfo
        wx.setStorageSync('userInfo', userInfo)
        await this.fullActors()

        // 重新设置当前身份索引
        if(actorIndex == this.data.actorIndex){
          // 解除绑定为当前身份，将当前身份设为空值
          console.log('走到这里')
          wx.setStorageSync('actorIndex', '')
          this.setData({
            actorIndex: -1,
          })
        }else if(actorIndex < this.data.actorIndex){
          // 解除身份绑定在当前身份之前，须将当前身份索引减一
          const newActorIndex = this.data.actorIndex - 1
          wx.setStorageSync('actorIndex', newActorIndex)
          this.setData({
            actorIndex: newActorIndex,
          })
        }

        // 给出成功提示
        wx.showToast({
          icon: 'success',
          title: '解绑成功',
          duration: 1500,
        })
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

  confirmUnbind(e){
    console.log('确认解除绑定', e)
    this.setData({
      dialogShow: false,
    })
    if(e.detail.index){
      this.onUnbind()
    }
  },

  showDialog(e){
    console.log('选择解绑身份', e.currentTarget.dataset.index)
    this.setData({
      dialogShow: true,
      selectedActorIndex: e.currentTarget.dataset.index,
    })
  },
})