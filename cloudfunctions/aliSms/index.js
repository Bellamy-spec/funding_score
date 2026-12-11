// 云函数入口文件
const cloud = require('wx-server-sdk')
const Dypnsapi20170525 = require('@alicloud/dypnsapi20170525')
const OpenApi = require('@alicloud/openapi-client')
const Util = require('@alicloud/tea-util')

cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV }) // 使用当前云环境

const REGION = 'cn-hangzhou'
const SIGN_NAME = '恒创联众'
const TEMPLATE_CODE = '100005'

function makeClient() {
  const config = new OpenApi.Config({
    accessKeyId: process.env.ALI_CLOUD_AK_ID,
    accessKeySecret: process.env.ALI_CLOUD_AK_SECRET,
    regionId: REGION,
  })
  config.endpoint = 'dypnsapi.aliyuncs.com'
  return new Dypnsapi20170525.default(config)
}

// 云函数入口函数
exports.main = async (event, context) => {
  const client = makeClient()
  const runtime = new Util.RuntimeOptions({})

  // 发送验证码
  if(event.action == 'send'){
    // return '发送'
    const req = new Dypnsapi20170525.SendSmsVerifyCodeRequest({
      phoneNumber: event.phone,
      countryCode: '86',
      signName: SIGN_NAME,
      templateCode: TEMPLATE_CODE,
      templateParam: '{"code":"##code##","min":"5"}',
      codeLength: 6,
      codeType: 1,        // 1 = 纯数字，用 ##code## 占位符时必填
      validTime: 300,     // 单位：秒！300 = 5 分钟
      interval: 60,       // 60 秒限发
      returnVerifyCode: true  // 调试用，响应里直接带回验证码，上线删掉
    })

    try {
      const resp = await client.sendSmsVerifyCodeWithOptions(req, runtime)
      const body = resp.body || {}
      if (body.code === 'OK') {
        // 调试时能看到真实验证码：body.verifyCode
        // 验证码在 Model.VerifyCode 里（不是 body.verifyCode）
        // const verifyCode = (body.model && body.model.verifyCode) || ''
        return {
          ok: true, 
          // debugCode: verifyCode,    // 生产环境不返回
        }
      }
      return { ok: false, log: body.message || '发送失败', msg: '验证码发送失败' }
    } catch (e) {
      console.error('send 失败', e)
      return {
        ok: false, 
        log: e.message, 
        recommend: e.data && e.data.Recommend, 
        msg: '验证码发送失败',
      }
    }
  }

  // 核验验证码
  if(event.action == 'verify'){
    // return '核验'
    if (!/^\d{6}$/.test(event.code || '')) {
      return { ok: false, msg: '验证码为 6 位数字' }
    }
    const req = new Dypnsapi20170525.CheckSmsVerifyCodeRequest({
      phoneNumber: event.phone,
      countryCode: '86',
      verifyCode: event.code
    })
    // return('能通')
    try {
      const resp = await client.checkSmsVerifyCodeWithOptions(req, runtime)
      const body = resp.body || {}
      // return body
      if (body.code === 'OK' && body.model.verifyResult === 'PASS') {
        return { ok: true }
      }
      return { ok: false, msg: '验证码错误或已过期' }
    } catch (e) {
      console.error('verify 失败', e)
      return { ok: false, log: e.message, msg: '验证码错误或已过期' }
    }
  }

  return { ok: false, msg: '未知的 action' }
}