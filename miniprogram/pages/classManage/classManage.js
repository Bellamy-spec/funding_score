// pages/classManage/classManage.js
const PAGE_SIZE = 3   // 每次加载条数，内部常量，用户无感

Page({

  /**
   * 页面的初始数据
   */
  data: {
    keyword: '',
    classList: [
      // 实验数据
      // {name: '2026级1班', studentCount: 3},
      // {name: '2026级8班', studentCount: 2},
      // {name: '2025级3班', studentCount: 0},
    ],
    loading: false,
    noMore: false,
    page: 1,
    showAddSheet: false
  },

  /**
   * 生命周期函数--监听页面加载
   */
  async onLoad(options) {
    await this.loadList()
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

  async loadList(){
    console.log('准备加载班级数据')
  },

  onSearchInput(e){
    this.setData({ keyword: e.detail.value })
    console.log('准备搜索相关班级')
    // TODO: 可加防抖后 reset 加载
  },

  onClearSearch(){
    this.setData({ keyword: '' })
    this.loadList()
  },

  onAddClick(){
    this.setData({ showAddSheet: true })
  },

  onCallTap(e){
    const phone = e.currentTarget.dataset.phone
    if(phone){
      wx.makePhoneCall({ phoneNumber: phone })
    }
  },

  onCloseSheet(){
    this.setData({ showAddSheet: false })
  },

  onSingleAdd(){
    console.log('准备单个新增班级')
  },

  onBatchImport(){
    console.log('准被批量导入班级')
  },

  onEdit(e){
    console.log('编辑班级', e.currentTarget.dataset)
  },
  
  onDelete(e){
    console.log('二次确认删除班级', e.currentTarget.dataset)
  }
})