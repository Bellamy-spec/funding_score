// 等待一定时间之后再进行下一步操作
const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms))

module.exports = {    // 获取模块向外暴露的对象
  sleep: sleep,
}