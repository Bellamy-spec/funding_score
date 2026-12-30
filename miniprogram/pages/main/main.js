// pages/main/main.js
const util = require('../../utils/util.js')
const db = wx.cloud.database()
const _ = db.command
Page({

  /**
   * 页面的初始数据
   */
  data: {
    // 顶部轮播
    bannerList: [
      {id: 1, img: '/images/main.png', desc: '数字化平台首页截图'},
      {id: 2, img: '/images/text.png', desc: '机构名称'},
    ],
    currentBanner: 0,

    // 所有功能
    methodList: [
      {id: 0, name: '身份确认', icon: '/images/arrow-right-filling.png', badge: ''},
      {id: 1, name: '我的学校', icon: '/images/building.png', badge: ''},
      {id: 2, name: '班级设置', icon: '/images/group_fill.png', badge: ''},
      {id: 3, name: '学生管理', icon: '/images/student_fill.png', badge: ''},
    ],

    // 中部功能按钮呈现
    gridList: [
      {id: 1, name: '功能1', icon: '', badge: ''},
      {id: 2, name: '功能2', icon: '', badge: ''},
      {id: 3, name: '功能3', icon: '', badge: ''},
    ],

    // 用户与角色信息
    // no_login: false,
    userInfo: {},
    // actorIndex: -1,

    // 顶部提示
    toptipsShow: false,

    // 下部更多
    moreList: [
      {id: 1, name: '使用说明', icon: '/images/quiry.png', badge: ''},
      {id: 2, name: '政策解读', icon: '/images/invoice.png', badge: ''},
      {id: 3, name: '公示公告', icon: '/images/orders.png', badge: ''},
    ],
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

        // 清除缓存
        wx.setStorageSync('userInfo', '')
        wx.setStorageSync('actorIndex', '')

        // 跳转至用户中心
        wx.switchTab({
          url: '/pages/user/user',
        })
      }
    })
  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {
    // 从缓存当中读取用户信息并填充
    const userInfo = wx.getStorageSync('userInfo')
    const actorIndex = wx.getStorageSync('actorIndex')
    if(userInfo != ''){
      this.setData({userInfo})

      if(actorIndex !== '' && actorIndex < userInfo.actors.length){
        let currentActor = userInfo.actors[actorIndex]
        // console.log('当前用户身份信息', currentActor)

        // 根据用户身份类型呈现相应的功能
        switch(currentActor.actor_type){
          case 'school':
            console.log('当前身份类型为学校管理员')
            this.setData({
              gridList: [
                this.data.methodList[1],
                this.data.methodList[2],
                this.data.methodList[3],
              ],
            })
            break
        }
      }else{
        console.log('当前未选择身份')
        this.setData({
          gridList: [
            this.data.methodList[0],
          ]
        })
      }
    }else{
      console.log('当前缓存中没有用户登录信息')
      this.setData({
        gridList: [
          this.data.methodList[0],
        ]
      })
    }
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

  onBannerChange(e){
    const bannerIndex = e.detail.current
    this.setData({
      currentBanner: bannerIndex
    })
  },

  onBannerTap(e){
    const bannerIndex = e.currentTarget.dataset.index + 1
    console.log(`点击顶部第${bannerIndex}张图片`)
  },

  onGridTap(e){
    const methodId = e.currentTarget.dataset.item.id
    switch(methodId){
      case 0:
        // 简单跳转至用户中心即可
        wx.switchTab({
          url: '/pages/user/user',
        })
        break

      case 1:
        console.log('学校基本情况')
        break

      case 2:
        console.log('进行班级设置')
        wx.navigateTo({
          url: '/pages/classManage/classManage',
        })
        break

      case 3:
        console.log('进行学生管理')
        break
    }
  },

  onMoreTap(e){
    const methodId = e.currentTarget.dataset.item.id
    switch(methodId){
      case 1:
        console.log('查看系统使用说明')
        break

      case 2:
        console.log('查看相关资助政策')
        break

      case 3:
        console.log('查看公示公告')
        break
    }
  },
})