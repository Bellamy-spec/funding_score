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
    try{
      // 头像上传云存储并拿到fileID
      const avatar_fileID = await this.uploadAvatar(this.data.avatarTempUrl)
      console.log('头像的云存储fileID', avatar_fileID)

      // 数据库创建用户信息
      const addRes = await db.collection('user').add({
        data: {
          // openId: open_id, 这个会自动生成为_openid字段
          avatarUrl: avatar_fileID,
          nickName: this.data.nickName,
          actors: [],
        },
      })

      // 用户信息加入缓存
      const userInfo = (await db.collection('user').where({
        _id: addRes._id,
      }).get()).data
      wx.setStorageSync('userInfo', userInfo[0])

      console.log('创建用户成功', addRes)
      wx.showToast({
        icon: 'success',
        title: '注册成功',
        duration: 1500,
      })

      setTimeout(() => {
        wx.switchTab({ url: '/pages/user/user' })
      }, 1500)
    }catch(err){
      console.error('注册失败', err)
      wx.showToast({
        icon: 'error',
        title: '注册失败',
        duration: 1500,
      })
    }
  },

  confirmCanSubmit(){
    // 重新判断是否可提交
    this.setData({
      canSubmit: this.data.avatarTempUrl != 'cloud://decent-wildcat-d0ggmdykh0523182f.avatars/avatars/no_login.png' 
      && this.data.nickName != ''
    })
  },

  async uploadAvatar(tempPath){
    const ext = tempPath.split('.').pop()
    const cloudPath = `avatars/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`
    const res = await wx.cloud.uploadFile({
      cloudPath,
      filePath: tempPath,
    })
    return res.fileID
  },
})