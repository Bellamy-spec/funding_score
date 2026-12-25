// pages/main/main.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    bannerList: [
      {id: 1, img: '/images/main.png', desc: '数字化平台首页截图'},
      {id: 2, img: '/images/text.png', desc: '机构名称'},
    ],
    currentBanner: 0,
    gridList: [
      {id: 1, name: '功能1', icon: '', badge: ''},
      {id: 2, name: '功能2', icon: '', badge: ''},
      {id: 3, name: '功能3', icon: '', badge: ''},
      // {id: 4, name: '功能4', icon: '', badge: ''},
      // {id: 5, name: '功能5', icon: '', badge: ''},
      // {id: 6, name: '功能6', icon: '', badge: ''},
      // {id: 7, name: '功能7', icon: '', badge: ''},
      // {id: 8, name: '功能8', icon: '', badge: ''},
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

  onBannerChange(){
    var bannerIndex = this.data.currentBanner
    bannerIndex++
    if(bannerIndex >= this.data.bannerList.length){
      bannerIndex = bannerIndex - this.data.bannerList.length
    }
    console.log(`播放序号为${bannerIndex}的图片`)
    this.setData({
      currentBanner: bannerIndex
    })
  },

  onBannerTap(e){
    const bannerIndex = e.currentTarget.dataset.index + 1
    console.log(`点击顶部第${bannerIndex}张图片`)
  },
})