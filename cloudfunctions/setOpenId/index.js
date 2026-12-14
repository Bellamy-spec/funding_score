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
  switch(event.type){
    case 'school':
      // 绑定学校管理员
      // 第一步：给学校对象设置manager_openid字段
      db.collection('school').doc(event.obj_id).update({
        data: {
          manager_openid: openId,
        }
      })
      
      // 第二步：给用户对象新增身份
      break
    
    case 'gc':
      // 绑定班主任
      break

    case 'student':
      // 绑定学生或家长
      break
  }
}