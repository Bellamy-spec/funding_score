// 云函数入口文件
const cloud = require('wx-server-sdk')

cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV }) // 使用当前云环境

const db = cloud.database()
const _ = db.command

// 云函数入口函数
exports.main = async (event, context) => {
  switch(event.action){
    case 'add':
      // 新增班级
      try{
        // 第一步，在班级集合当中新增记录
        const result = await db.collection('gc').add({
          data: {
            name: event.form.name,
            headTeacherPhone: event.form.headTeacherPhone,
            headTeacherOpenId: '',
            headTeacherAvatar: '',
            schoolBelong: event.schoolId,
            studentCount: 0,
          },
        })
        
        // 第二步，给相应的学校记录绑定班级id
        await db.collection('school').doc(event.schoolId).update({
          data: {
            gc_include: _.push({
              each: [result._id],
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

    case 'delete':
      // 删除班级
      const {classId, schoolId} = event
      try{
        // 第一步，删除班级记录
        await db.collection('gc').doc(classId).remove()

        // 第二步，学校记录当中去除关联
        await db.collection('school').doc(schoolId).update({
          data: {
            gc_include: _.pull(classId)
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
}