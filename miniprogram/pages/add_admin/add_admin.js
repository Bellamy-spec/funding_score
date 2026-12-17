// pages/add_admin/add_admin.js
const db = wx.cloud.database()
const _ = db.command
const util = require('../../utils/util.js')
Page({

  /**
   * 页面的初始数据
   */
  data: {
    schoolList: [],
    schoolName: '',
    selectedSchool: {},
    pickerShow: false,
    phone: '',
    code: '',
    canSend: false,
    countdown: 0,
    canSubmit: false,
    errMsg: '',
    schoolTip: '',
  },

  /**
   * 生命周期函数--监听页面加载
   */
  async onLoad(options) {
    const schoolList = (await db.collection('school').where({}).get()).data
    console.log('获取到的学校数据', schoolList)
    this.setData({schoolList})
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

  onShowPicker(){
    this.setData({
      pickerShow: !this.data.pickerShow,
    })
  },

  onPickSchool(e){
    const school = e.currentTarget.dataset.item
    console.log('选中学校：', school)
    this.setData({
      schoolName: school.school_name,
      pickerShow: false,
      selectedSchool: school,
    })
  },

  onTapPage(){
    // 收起下拉面板
    this.setData({
      pickerShow: false,
    })
  },

  onPhoneInput(e){
    const phone = e.detail.value
    console.log('电话号码输入中：', phone)
    this.setData({phone})
    this.confirmCanSend()
  },

  confirmCanSend(){
    if(this.data.phone.length == 11 && this.data.phone.slice(0, 1) == '1'){
      this.setData({
        canSend: true,
      })
    }else{
      this.setData({
        canSend: false,
      })
    }
  },

  onCodeInput(e){
    const code = e.detail.value
    console.log('验证码输入中：', code)
    this.setData({code})
    this.confirmCanSubmit()
  },

  onSendCode(){
    if(this.data.canSend){
      // 发送验证码的操作
      if(this.data.phone != this.data.selectedSchool.manager_phone){
        console.log('与提供的手机号不符')
        wx.showToast({
          icon: 'error',
          title: '手机号不符',
          duration: 1500,
        })
      }else if(this.data.selectedSchool.manager_openid != ''){
        this.setData({
          schoolTip: '所选学校已绑定管理员',
        })
      }else{
        console.log('即将发送验证码')

        // 调用写好的云函数接口发送短信验证码
        wx.cloud.callFunction({
          name: 'aliSms',
          data: {
            action: 'send',
            phone: this.data.phone,
          }
        }).then(res => {
          if(res.result.ok){
            console.log('验证码发送成功')
          }else{
            console.log('验证码发送失败')
            wx.showToast({
              icon: 'error',
              title: '发送失败',
              duration: 1500,
            })
          }

          // 60秒倒计时
          this.startCountDown()
        })
      }
    }else{
      console.log('不可发送')
    }
  },

  confirmCanSubmit(){
    if(this.data.schoolName != '' && this.data.code.length == 6){
      this.setData({
        canSubmit: true,
      })
    }else{
      this.setData({
        canSubmit: false,
      })
    }
  },

  onSubmit(){
    if(this.data.canSubmit){
      // 提交至数据库的操作
      console.log('准备提交至数据库')

      // 调用写好的云函数接口进行验证
      wx.cloud.callFunction({
        name: 'aliSms',
        data: {
          action: 'verify',
          phone: this.data.phone,
          code: this.data.code,
        }
      }).then(async res => {
        const result = res.result
        if(result.ok){
          if(this.data.phone != this.data.selectedSchool.manager_phone){
            // 防止用户更换学校
            this.setData({
              errMsg: '所选学校手机号与当前验证手机号不一致',
            })
          }else{
            wx.showToast({
              icon: 'loading',
              title: '验证通过',
              duration: 1000,
            })
            await util.sleep(1000)
            console.log('再进行下一步操作')
  
            // 调用写好的云函数接口将当前用户openid提交至数据库相应记录
            const done = (await wx.cloud.callFunction({
              name: 'setOpenId',
              data: {
                mode: 'bind',
                type: 'school',
                obj_id: this.data.selectedSchool._id,
              },
            })).result
            console.log('云函数返回结果', done)
            if(done.ok){
              console.log('绑定成功')
              wx.showToast({
                icon: 'loading',
                title: '绑定成功',
                duration: 1000,
              })

              // 重置缓存当中的用户信息
              const user_consult = await db.collection('user').where({
                _openid: '{openid}',
              }).get()
              const userInfo = user_consult.data[0]
              wx.setStorageSync('userInfo', userInfo)

              // 设置新绑定身份为当前身份
              wx.setStorageSync('actorIndex', userInfo.actors.length - 1)

              await util.sleep(1000)
              wx.switchTab({url: '/pages/user/user'})
            }else{
              console.log('绑定失败', done.log)
              wx.showToast({
                icon: 'error',
                title: '绑定失败',
                duration: 1500,
              })
            }
          }
        }else{
          this.setData({
            errMsg: result.msg,
          })
        }
      })
    }else{
      console.log('不可提交')
    }
  },

  onClearPhone(){
    console.log('清空手机号码显示')
    this.setData({
      phone: '',
    })
  },

  startCountDown() {
    let time = 60
    this.setData({
      countdown: time,
      canSend: false,
    })
    const timer = setInterval(() => {
      time--
      if(time <= 0){
        clearInterval(timer)
        this.setData({
          countdown: time,
          canSend: true,
        })
      }else{
        this.setData({
          countdown: time,
        })
      }
    }, 1000)
  },

  checkPhone(){
    // 检查当前用户是否已绑定学校
  }
})