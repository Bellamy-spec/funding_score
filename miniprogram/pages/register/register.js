// pages/register/register.js
const db = wx.cloud.database()
const _ = db.command
Page({

  /**
   * 页面的初始数据
   */
  data: {
    avatarTempUrl: 'cloud://decent-wildcat-d0ggmdykh0523182f.avatars/avatars/no_login.png',
    nickName: '',
    canSubmit: false,
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {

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

  onAvatar(e){
    const avatarTempUrl = e.detail.avatarUrl
    console.log('选择用户头像：', avatarTempUrl)
    this.setData({ avatarTempUrl })
    this.confirmCanSubmit()
  },

  onNick(e){
    const nickName = e.detail.value
    console.log('设置用户昵称：', nickName)
    this.setData({ nickName })
    this.confirmCanSubmit()
  },

  async onSubmit(){
    // console.log('提交至数据库')

    // 获取当前用户的openid
    const open_id_res = await wx.cloud.callFunction({
      name: 'quickstartFunctions',
      data: {
        type: 'getOpenId',
      },
    })
    const open_id = open_id_res.result.openid
    console.log('获取到的openId', open_id)
  },

  confirmCanSubmit(){
    // 重新判断是否可提交
    this.setData({
      canSubmit: this.data.avatarTempUrl != 'cloud://decent-wildcat-d0ggmdykh0523182f.avatars/avatars/no_login.png' 
      && this.data.nickName != ''
    })
  },
})