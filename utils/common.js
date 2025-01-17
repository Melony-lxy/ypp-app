/**
* 显示消息提示框
* @param content 提示的标题
*/
import { createChatChannel } from '@/api/chat/chat.js'
	
export function toast(content) {
  uni.showToast({
    icon: 'none',
    title: content
  })
}

/**
* 显示模态弹窗
* @param content 提示的标题
*/
export function showConfirm(content) {
  return new Promise((resolve, reject) => {
    uni.showModal({
      title: '提示',
      content: content,
      cancelText: '取消',
      confirmText: '确定',
      success: function(res) {
        resolve(res)
      }
    })
  })
}

/**
* 参数处理
* @param params 参数
*/
export function tansParams(params) {
  let result = ''
  for (const propName of Object.keys(params)) {
    const value = params[propName]
    var part = encodeURIComponent(propName) + "="
    if (value !== null && value !== "" && typeof (value) !== "undefined") {
      if (typeof value === 'object') {
        for (const key of Object.keys(value)) {
          if (value[key] !== null && value[key] !== "" && typeof (value[key]) !== 'undefined') {
            let params = propName + '[' + key + ']'
            var subPart = encodeURIComponent(params) + "="
            result += subPart + encodeURIComponent(value[key]) + "&"
          }
        }
      } else {
        result += part + encodeURIComponent(value) + "&"
      }
    }
  }
  return result
}

export const diffTime = (nowTimeStamp, expireTimeStamp) => {
  if (!expireTimeStamp) return null
  const diffStamp = expireTimeStamp - nowTimeStamp
  if (diffStamp < 0) return null
  const timeDiff = expireTimeStamp - nowTimeStamp
  const days = Math.floor(timeDiff / (1000 * 60 * 60 * 24))
  const leave1 = timeDiff % (1000 * 60 * 60 * 24)
  const hours = Math.floor(leave1 / (1000 * 60 * 60))
  const leave2 = leave1 % (1000 * 60 * 60)
  const minutes = Math.floor(leave2 / (1000 * 60))
  const leave3 = leave2 % (1000 * 60)
  const seconds = Math.floor(leave3 / 1000)
  const milliseconds = leave3 % 1000
  return {
	d: days,
    h: hours,
    m: minutes,
    s: seconds
  }
  // return `相差 ${days} 天 ${hours} 小时 ${minutes} 分钟 ${seconds} 秒 ${milliseconds} 毫秒`;
}

export const countdown = (nowTimeStamp, expireTimeStamp) => {
  return `<uni-countdown :day="1" :hour="1" :minute="12" :second="40"></uni-countdown>`
 //  if (!expireTimeStamp) return null
 //  const diffStamp = expireTimeStamp - nowTimeStamp
 //  if (diffStamp < 0) return null
 //  const timeDiff = expireTimeStamp - nowTimeStamp
 //  const days = Math.floor(timeDiff / (1000 * 60 * 60 * 24))
 //  const leave1 = timeDiff % (1000 * 60 * 60 * 24)
 //  const hours = Math.floor(leave1 / (1000 * 60 * 60))
 //  const leave2 = leave1 % (1000 * 60 * 60)
 //  const minutes = Math.floor(leave2 / (1000 * 60))
 //  const leave3 = leave2 % (1000 * 60)
 //  const seconds = Math.floor(leave3 / 1000)
 //  const milliseconds = leave3 % 1000
 //  return {
	// d: days,
 //    h: hours,
 //    m: minutes,
 //    s: seconds
 //  }
  // return `相差 ${days} 天 ${hours} 小时 ${minutes} 分钟 ${seconds} 秒 ${milliseconds} 毫秒`;
}
//聊天
export const createChatEvent = (oppositeUserId) => {
  createChatChannel({ oppositeUserId: oppositeUserId }).then(res => {
    const conversationID = 'C2C' + res.data.oppositeChatId
    uni.navigateTo({
      url: `/TUIKit/components/TUIChat/index?conversationID=${conversationID}`
    })
  })
}

/**
    * 散钞返回头或尾（头尾一样），其它返回`firstNumber…lastNumber`
    * @param consecutiveNumType 1: 散钞 2: 标十 3:标百
    * @return String 
*/
export const getPublishPackageItemDTOList = (consecutiveNumType, headTailBookNoteNumDetailsList) => {
  let str = ''
  for (let i = 0; i < headTailBookNoteNumDetailsList.length; i++) {
    const item = headTailBookNoteNumDetailsList[i]
    const { firstNumber, lastNumber } = item
    if (consecutiveNumType === 1) { str += `、${firstNumber}` } else {
      str += `、${firstNumber}…${lastNumber}`
    }
  }
  return str.substring(1)
}

export const getUnitByNumType = (consecutiveNumType) => {
	const map = {
		1: '张',
		2: '组',
		3: '刀'
	}
	
	return map[consecutiveNumType]
}

//实名认证
export const personalNmaeAuthEvent = () => {
	uni.showModal({
		title: '实名认证',
		content: '请完成完成实名认证',
		confirmText:'去实名认证',
		className: 'define-model',
		style: '{ background: "pink"}',
		success: function() {
		  uni.redirectTo({
		  	url: '/pages/information/personalNmaeAuth/index'
		  })	
		},
		complete: function() {
			// const modal = document.querySelector('.uni-modal')
			// modal.style.background = 'pink'
		}
	})	
}

export const goToNameAuth = () => {
	uni.redirectTo({
		url: '/pages/information/personalNmaeAuth/index'
	})	
}