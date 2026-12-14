// 绑定学校或班级或学生与微信用户openID
// 云函数入口文件
const cloud = require('wx-server-sdk')

cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV }) // 使用当前云环境

const db = cloud.database()
const _ = db.command

// 云函数入口函数
exports.main = async (event, context) => {
  // 获取微信用户的OPENID
  const openId = cloud.getWXContext().OPENID
  try{
    // 第一步：给学校对象设置manager_openid字段
    await db.collection(event.type).doc(event.obj_id).update({
      data: {
        manager_openid: openId,
      }
    })
    
    // 第二步：给用户对象新增身份
    await db.collection('user').where({
      _openid: openId
    }).update({
      data: {
        actors: _.push({
          each: [{
            actor_type: event.type,
            id_related: event.obj_id,
          }],
        }),
      }
    })

    // 未引发错误，返回成功
    return {ok: true}
  }catch(e){
    return {
      ok: false,
      log: e.message,
    }
  }
}