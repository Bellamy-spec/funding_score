// pages/choose_actor/choose_actor.js
const util = require('../../utils/util.js')
Page({

  /**
   * 页面的初始数据
   */
  data: {
    userInfo: {},
    schoolTip: '',
    gcTip: '',
    studentTip: '',
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    // 从缓存当中拿到用户信息
    const userInfo = wx.getStorageSync('userInfo')
    console.log('拿到用户信息', userInfo)
    this.setData({userInfo})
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

  async onSelectRole(e){
    const role = e.currentTarget.dataset.role
    switch(role){
      case 'admin':
        // 检验是否已绑定
        const checkBind = await util.includeActorType('school', this.data.userInfo.actors)
        if(checkBind.result){
          const objName = checkBind.objName
          const tipShow = `您已绑定${objName}，如需更改绑定，请先在「身份管理」中解绑`
          this.setData({
            schoolTip: tipShow,
          })
        }else{
          // 未绑定，可以进行下一步操作
          this.addAdmin()
        }
        break

      case 'teacher':
        console.log('已选择班主任身份')
        // 绑定班主任的操作
        break

      case 'student':
        console.log('已选择学生/家长身份')
        // 绑定学生的操作
        break
    }
  },

  addAdmin(){
    // 绑定学校管理员身份
    console.log('即将绑定学校管理员身份')
    wx.navigateTo({
      url: '/pages/add_admin/add_admin',
    })
  },
})