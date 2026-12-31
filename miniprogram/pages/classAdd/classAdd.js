// pages/classAdd/classAdd.js
const util = require('../../utils/util.js')

Page({

  /**
   * 页面的初始数据
   */
  data: {
    form: {
      name: '',
      headTeacherPhone: '',
    },
    submitting: false,
    canSubmit: false,

    // 校验不通过时给出提示
    errMsg: '',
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

  onNameInput(e){
    this.setData({ 'form.name': e.detail.value })
    this.comfirmCanSubmit()
  },

  onPhoneInput(e){
    this.setData({ 'form.headTeacherPhone': e.detail.value })
    this.comfirmCanSubmit()
  },

  comfirmCanSubmit(){
    const {name, headTeacherPhone} = this.data.form
    if(name !== '' && headTeacherPhone.length == 11){
      // 校验手机号格式
      if(headTeacherPhone.slice(0, 1) != '1'){
        this.setData({
          canSubmit: false,
          errMsg: '手机号格式错误',
        })
        return
      }

      // 校验手机号是否已被预留

      // 校验是否存在同名称班级

      // 通过校验
      this.setData({
        canSubmit: true,
        errMsg: '',
      })
    }else{
      this.setData({
        canSubmit: false,
        errMsg: '',
      })
    }
  },

  async onSubmit(){
    console.log('准备提交：表单数据', this.data.form)
    const userInfo = wx.getStorageSync('userInfo')
    const actorIndex = wx.getStorageSync('actorIndex')
    let currentActor = userInfo.actors[actorIndex]
    console.log('当前用户身份', currentActor)

    // 状态设置为提交中
    this.setData({
      submitting: true,
    })

    // 调用云函数提交至数据库
    const res = await wx.cloud.callFunction({
      name: 'setGc',
      data: {
        action: 'add',
        form: this.data.form,
        schoolId: currentActor.id_related,
      },
    })
    if(res.result.ok){
      console.log('添加成功')
      wx.redirectTo({
        url: '/pages/classManage/classManage',
      })
    }else{
      wx.showToast({
        icon: 'error',
        title: '提交失败',
        duration: 1500,
      })
      this.setData({
        submitting: false,
      })
    }
  },
})