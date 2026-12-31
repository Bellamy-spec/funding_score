const db = wx.cloud.database()
const _ = db.command

// 等待一定时间之后再进行下一步操作
const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms))

// 判断用户是否已有某种身份类型
const includeActorType = async (typeName, actorList) => {
  for(var i = 0; i < actorList.length; i++){
    var actor = actorList[i]
    if(typeName == actor.actor_type){
      const objShow = await makeActorShow(actor)
      return {result: true, objName: objShow.objName}
    }
  }
  return {result: false, objName: null}
}

// 生成身份名称显示
const makeActorShow = async (actor) => {
  const {actor_type, id_related} = actor
  const obj_consult = await db.collection(actor_type).doc(id_related).get()
  const obj = obj_consult.data
  // console.log('获取到的记录', obj)
  if(actor_type == 'school'){
    const objName = obj.school_name
    const actorTypeName = '学校管理员'
    const actorShow = objName + '管理员'
    return {objName, actorTypeName, actorShow}
  }

  // 返回默认值
  return {
    objName: '',
    actorTypeName: '',
    actorShow: '',
  }
}

// 判断两个对象相等
const deepEqual = (a, b) => {
  if(a === b){
    return true
  }

  if(Array.isArray(a) && Array.isArray(b)) {
    if (a.length !== b.length){
      return false
    }
    return a.every((v, i) => deepEqual(v, b[i]))
  }

  if(typeof a === 'object' && typeof b === 'object' && a !== null && b !== null){
    const keysA = Object.keys(a)
    const keysB = Object.keys(b)
    if(keysA.length !== keysB.length){
      return false
    }
    return keysA.every(k => deepEqual(a[k], b[k]))
  }
  return false
}

// 校验手机号格式正确性
const correctPhone = (phone) => {
  if(phone.length == 11 && phone.slice(0, 1) == '1'){
    return true
  }else{
    return false
  }
}

module.exports = {    // 获取模块向外暴露的对象
  sleep: sleep,
  includeActorType: includeActorType,
  makeActorShow: makeActorShow,
  deepEqual: deepEqual,
  correctPhone: correctPhone,
}