const { default: util } = require("../../utils/util")

// pages/classManage/classManage.js
const PAGE_SIZE = 3   // 每次加载条数，内部常量，用户无感
const db = wx.cloud.database()
const _ = db.command
const $ = _.aggregate

Page({

  /**
   * 页面的初始数据
   */
  data: {
    keyword: '',
    classList: [
      // 实验数据
      // {
      //   name: '2026级1班', 
      //   studentCount: 3, 
      //   headTeacherAvatar: 'cloud://decent-wildcat-d0ggmdykh0523182f.avatars/avatars/no_login.png', 
      //   headTeacherPhone: '18695819061',
      // },
      // {name: '2026级8班', studentCount: 2},
      // {name: '2025级3班', studentCount: 0},
    ],
    loading: false,
    noMore: false,
    page: 1,
    showAddSheet: false,
    dialogShow: false,
    selectedClassId: '',

    // 用户与身份信息
    currentActor: {},

    // 与批量操作有关的数据
    batchMode: false,
    selectedIds: [],
    isAllSelected: false,
  },

  /**
   * 生命周期函数--监听页面加载
   */
  async onLoad(options) {
    const userInfo = wx.getStorageSync('userInfo')
    const actorIndex = wx.getStorageSync('actorIndex')
    let currentActor = userInfo.actors[actorIndex]
    if(currentActor.actor_type != 'school'){
      console.log('身份信息错误，须重新登录')
      wx.showToast({
        icon: 'error',
        title: '身份信息错误',
        duration: 1500,
      })
      await util.sleep(1500)
      wx.switchTab({
        url: '/pages/user/user',
      })
    }else{
      this.setData({currentActor})
    }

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
    const schoolId = this.data.currentActor.id_related
    const classList = (await db.collection('gc').aggregate().match({
      schoolBelong: schoolId,
    }).addFields({
      checked: $.literal(false),
    }).end()).list
    this.setData({classList})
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
    wx.navigateTo({
      url: '/pages/classAdd/classAdd',
    })
  },

  onBatchImport(){
    console.log('准被批量导入班级')
  },

  onEdit(e){
    console.log('编辑班级', e.currentTarget.dataset)
  },

  async onDelete(){
    // console.log('二次确认删除班级', e.currentTarget.dataset)
    const schoolId = this.data.currentActor.id_related
    const classId = this.data.selectedClassId

    // 调用云函数执行删除操作
    const res = await wx.cloud.callFunction({
      name: 'setGc',
      data: {
        action: 'delete',
        schoolId: schoolId,
        classId: classId,
      }
    })
    if(res.result.ok){
      // 删除成功，刷新页面
      console.log('删除成功')
      wx.redirectTo({
        url: '/pages/classManage/classManage',
      })
    }else{
      console.log(res.result.log)
      wx.showToast({
        icon: 'error',
        title: '删除失败',
        duration: 1500,
      })
    }
  },

  showDialog(e){
    this.setData({
      dialogShow: true,
      selectedClassId: e.currentTarget.dataset.id,
    })
  },

  confirmDelete(e){
    // console.log(e)
    this.setData({
      dialogShow: false,
    })
    if(e.detail.index){
      console.log('即将执行删除操作')
      this.onDelete()
      wx.showToast({
        icon: 'loading',
        title: '删除中',
        duration: 5000,
      })
    }
  },

  onBatchModeToggle(){
    this.setData({
      batchMode: !this.data.batchMode, 
      selectedIds: [],
    })
    console.log('[classManage] 批量模式', !this.data.batchMode)
  },

  onSelectAll() {
    const all = this.data.classList.map(i => i._id)
    const isAll = this.data.selectedIds.length === all.length
    this.setData({
      isAllSelected: !this.data.isAllSelected,
      selectedIds: isAll ? [] : all
    })

    // 设置checked
    for(var j = 0; j < this.data.classList.length; j++){
      this.setData({
        [`classList[${j}].checked`]: !isAll,
      })
    }

    console.log(this.data.selectedIds)
  },

  onToggleSelect(e){
    const id = e.currentTarget.dataset.id
    const index = e.currentTarget.dataset.index
    const set = new Set(this.data.selectedIds)
    set.has(id) ? set.delete(id) : set.add(id)
    this.setData({
      selectedIds: [...set],
      [`classList[${index}].checked`]: !this.data.classList[index].checked,
    })
    console.log(this.data.selectedIds)
  },

  onBatchUnbind(){
    if(this.data.selectedIds.length > 0){
      console.log('[classManage] 批量解除绑定', this.data.selectedIds)
      // TODO: 二次确认 + 云函数批量解绑
    }
  },
  
  onBatchDelete(){
    if(this.data.selectedIds.length > 0){
      console.log('[classManage] 批量删除', this.data.selectedIds)
      // TODO: 二次确认 + 云函数批量删除
    }
  },
})