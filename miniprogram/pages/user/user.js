// pages/user/user.js
const db = wx.cloud.database()
const _ = db.command
const util = require('../../utils/util.js')
const app = getApp()
Page({

  /**
   * 页面的初始数据
   */
  data: {
    userInfo: {
      avatarUrl: 'cloud://decent-wildcat-d0ggmdykh0523182f.avatars/avatars/no_login.png',
      nickName: '你还没有登录',
      actors: [],
    },
    
    // 当前身份文字显示
    currentActorShow: '无',

    // 登录标志
    no_login: true,

    // 顶部提示
    toptipsShow: false,
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    // console.log('页面加载')
  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() {
    // 检测身份信息是否发生变化
    db.collection('user').where({
      _openid: '{openid}',
    }).get().then(res => {
      // console.log('获取到用户信息', res)
      const userInfo = res.data[0]
      // console.log(userInfo)
      if(util.deepEqual(userInfo.actors, this.data.userInfo.actors)){
        console.log('身份信息没变')
      }else{
        console.log('身份信息变了')
        this.setData({
          toptipsShow: true,
        })
        this.exitLogin()

        // 清除缓存
        wx.setStorageSync('userInfo', '')
        wx.setStorageSync('actorIndex', '')
      }
    })
  },

  /**
   * 生命周期函数--监听页面显示
   */
  async onShow() {
    // console.log('页面显示')
    // 从缓存当中读取用户信息并填充
    const userInfo = wx.getStorageSync('userInfo')
    const actorIndex = wx.getStorageSync('actorIndex')
    if(userInfo != ''){
      this.setData({
        userInfo,
        no_login: false,
      })

      // 显示身份信息
      if(actorIndex !== '' && actorIndex < userInfo.actors.length){
        let currentActor = userInfo.actors[actorIndex]
        const actorShow = await util.makeActorShow(currentActor)
        this.setData({
          currentActorShow: actorShow.actorShow,
        })
      }else{
        this.setData({
          currentActorShow: '无',
        })
      }
    }else{
      this.exitLogin()
    }
  },

  /**
   * 生命周期函数--监听页面隐藏
   */
  onHide() {
    app.globalData.no_login = this.data.no_login
    app.globalData.userInfo = this.data.userInfo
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

      // 用户信息加入缓存
      wx.setStorageSync('userInfo', userInfo[0])

      this.setData({
        userInfo: userInfo[0],
        no_login: false,
      })

      // 尝试获取当前身份
      const actorIndex = wx.getStorageSync('actorIndex')
      if(actorIndex !== '' && actorIndex < userInfo[0].actors.length){
        let currentActor = userInfo[0].actors[actorIndex]
        const actorShow = await util.makeActorShow(currentActor)
        this.setData({
          currentActorShow: actorShow.actorShow,
        })
      }
    }
  },

  onAddActor(){
    if(this.data.no_login){
      wx.showToast({
        icon: 'error',
        title: '请先登录',
        duration: 1500,
      })
    }else{
      console.log('准备绑定身份')
      wx.navigateTo({
        url: '/pages/choose_actor/choose_actor',
      })
    }
  },

  onSwitchActor(){
    if(this.data.no_login){
      wx.showToast({
        icon: 'error',
        title: '请先登录',
        duration: 1500,
      })
    }else{
      if(this.data.userInfo.actors.length == 0){
        wx.showToast({
          icon: 'error',
          title: '请先绑定身份',
          duration: 1500,
        })
      }else{
        console.log('准备切换身份')
      }
    }
  },

  actorManage(){
    if(this.data.no_login){
      wx.showToast({
        icon: 'error',
        title: '请先登录',
        duration: 1500,
      })
    }else{
      console.log('准备进行身份管理')
      wx.navigateTo({
        url: '/pages/actor_manage/actor_manage',
      })
    }
  },

  myFunc(){
    if(this.data.no_login){
      wx.showToast({
        icon: 'error',
        title: '请先登录',
        duration: 1500,
      })
    }else{
      console.log('有待进一步拓展')
    }
  },

  onSettings(){
    console.log('可收录更多与系统有关事项')
    wx.navigateTo({
      url: '/pages/settings/settings',
    })
  },

  exitLogin(){
    this.setData({
      no_login: true,
      userInfo: {
        avatarUrl: 'cloud://decent-wildcat-d0ggmdykh0523182f.avatars/avatars/no_login.png',
        nickName: '你还没有登录',
        actors: [],
      },
      currentActorShow: '无',
    })
  },

  // async reloadAvatar(){
  //   const userInfo = (await db.collection('user').where({
  //     _openid: '{openid}',
  //   }).get()).data
  //   if(userInfo.length > 0){
  //     console.log('重新加载用户信息', userInfo[0])
  //     this.setData({
  //       userInfo: userInfo[0]
  //     })
  //     wx.setStorageSync('userInfo', userInfo[0])
  //   }
  // },
})