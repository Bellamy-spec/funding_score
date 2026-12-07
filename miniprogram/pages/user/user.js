// pages/user/user.js
const db = wx.cloud.database()
const _ = db.command
Page({

  /**
   * 页面的初始数据
   */
  data: {
    userInfo: {
      avatarUrl: 'cloud://decent-wildcat-d0ggmdykh0523182f.avatars/avatars/no_login.png',
      nickName: '你还没有登录',
    },
    currentActor: {
      actorType: 0,
      actorShow: '无',
    },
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

  async onLoginTap(){
    // console.log('进行登录操作')
    // 匹配用户对象
    const userInfo = (await db.collection('user').where({
      _openid: '{openid}',
    }).get()).data
    if(userInfo.length == 0){
      console.log('未匹配到用户信息')
      // 跳转至注册页面
      wx.navigateTo({
        url: '/pages/register/register',
      })
    }else{
      console.log('匹配到用户信息', userInfo[0])
    }
  },
})