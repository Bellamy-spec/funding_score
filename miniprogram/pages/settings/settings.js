// pages/settings/settings.js
const app = getApp()
const util = require('../../utils/util.js')
Page({

  /**
   * 页面的初始数据
   */
  data: {
    noticeOn: false,
    version: '测试版本',
    no_login: false,
    userInfo: {},
    dialogShow: false,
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
    this.setData({
      no_login: app.globalData.no_login,
      userInfo: app.globalData.userInfo,
    })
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

  onNoticeChange(){
    this.setData({
      noticeOn: !this.data.noticeOn,
    })
    console.log('消息通知开关', this.data.noticeOn)
  },

  onClearCache(){
    console.log('即将清理缓存')
  },

  onPrivacy(){
    console.log('查看隐私政策')
  },

  onAbout(){
    console.log('关于系统')
  },

  onFeedback(){
    console.log('即将进入意见反馈')
  },

  async onLogout(){
    console.log('即将退出登录')
    this.setData({
      no_login: true,
      userInfo: {},
    })

    // 清除缓存
    wx.setStorageSync('userInfo', '')

    // 给出提示
    wx.showToast({
      icon: 'success',
      title: '已退出登录',
      duration: 1500,
    })
    await util.sleep(1500)

    // 回到用户中心
    wx.switchTab({
      url: '/pages/user/user',
    })
  },

  async confirmLogout(e){
    const buttonIndex = e.detail.index
    console.log('点击按钮事件', buttonIndex)
    this.setData({
      dialogShow: false,
    })
    if(buttonIndex){
      // 确认退出登录
      await this.onLogout()
    }
  },

  callDialog(){
    this.setData({
      dialogShow: true,
    })
  },
})