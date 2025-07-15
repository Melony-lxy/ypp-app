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

export function deepCopy(obj, cache = []) {
	// just return if obj is immutable value
	if (obj === null || typeof obj !== 'object') {
		return obj
	}

	// if obj is hit, it is in circular structure
	const hit = find(cache, c => c.original === obj)
	if (hit) {
		return hit.copy
	}

	const copy = Array.isArray(obj) ? [] : {}
	// put the copy into cache at first
	// because we want to refer it in recursive deepCopy
	cache.push({
		original: obj,
		copy
	})

	Object.keys(obj).forEach(key => {
		copy[key] = deepCopy(obj[key], cache)
	})

	return copy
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
		if (value !== null && value !== "" && typeof(value) !== "undefined") {
			if (typeof value === 'object') {
				for (const key of Object.keys(value)) {
					if (value[key] !== null && value[key] !== "" && typeof(value[key]) !== 'undefined') {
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

//聊天
export const createChatEvent = (oppositeUserId, proInfo = null) => {
	if (proInfo) uni.setStorageSync('publish_pro_info', proInfo)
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
export const getPublishPackageItemDTOList = (consecutiveNumType, headTailBookNoteNumDetailsList, isReturnArr = false) => {
	let str = ''
	let arr = []
	for (let i = 0; i < headTailBookNoteNumDetailsList.length; i++) {
		const item = headTailBookNoteNumDetailsList[i]
		const { firstNumber, lastNumber } = item
		if (consecutiveNumType === 1) {
			str += `、${firstNumber}`
			arr.push(firstNumber)
		} else {
			str += ((i === 0) ? `、${firstNumber}…${lastNumber}` : `、\n${firstNumber}…${lastNumber}`)
			arr.push((i === 0) ? `${firstNumber}…${lastNumber}` : `${firstNumber}…${lastNumber}`)
		}
	}
	return isReturnArr ? arr : str.substring(1)
}

export const getUnitByNumType = (consecutiveNumType) => {
	const map = {
		1: '张',
		2: '组',
		3: '刀'
	}

	return map[consecutiveNumType]
}

export const makePhoneCall = async () => {
	const phoneNumber = "400-6080-660"
	uni.makePhoneCall({
		phoneNumber, // 电话号码
		success: function() {
			// console.log("拨打电话成功！")
		},
		fail: function() {
			// console.log("拨打电话失败！")
		}
	})
}
// 防抖
export function debounce(func, wait, immediate) {
	var timeout, result; // 自由变量空间
	// 真正要执行的函数
	return function() {
		var context = this;
		var args = arguments;
		if (timeout) clearTimeout(timeout); // 清除定时器
		if (immediate) {
			var callNow = !timeout; //立即执行一次
			timeout = setTimeout(function() {
				timeout = null; // 释放
			}, wait);
			if (callNow) result = func.apply(context, args);
		} else {
			timeout = setTimeout(function() {
				result = func.apply(context, args);
			}, wait);
		}
		return result;
	};
}

export const goToNameAuth = () => {
	uni.navigateTo({
		url: '/pages/information/nameAuth/index'
	})
}

export const getCalculateRatio = () => {
	return new Promise((resolve) => {
		uni.getSystemInfo({
			success: (res) => {
				let rate = res.screenWidth > 500 ?
					500 / 750 :
					res.screenWidth / 750;
				resolve(rate);
			}
		});
	});
}

export const getMoneyImgUrl = (productCategoryId, goldCoinSpecList = []) => {
	if (goldCoinSpecList.length) return goldCoinSpecList[0].imageUrl
	const map = {
		'dc2456b4c0c246eeadfa8161e394f93a': 'https://ypp-china-1325306284.cos.ap-shanghai.myqcloud.com/yph/common/money_big_image/long-b.jpg',
		'dc2456b4c0c246eeadfa8161e394f94a': 'https://ypp-china-1325306284.cos.ap-shanghai.myqcloud.com/yph/common/money_big_image/she-b.jpg',
		'dc2456b4c0c246eeadfa8161e394f95a': 'https://ypp-china-1325306284.cos.ap-shanghai.myqcloud.com/yph/common/money_big_image/loong-snake.png',
		'c3811546b52246a4a43757a423113c8f': 'https://ypp-china-1325306284.cos.ap-shanghai.myqcloud.com/yph/common/money_big_image/29-olympic.jpg',
		'0293924f9cac41d78f696571f83d92f1': 'https://ypp-china-1325306284.cos.ap-shanghai.myqcloud.com/yph/common/money_big_image/24-winter--olympic.jpg',
		'1cf96dc4836c44979c8b376dfebb26ce': 'https://ypp-china-1325306284.cos.ap-shanghai.myqcloud.com/yph/common/money_big_image/rmb-issue-70-year.jpg',
		'5208beb1b37a41a5816e29a8ee457005': 'https://ypp-china-1325306284.cos.ap-shanghai.myqcloud.com/yph/common/money_big_image/china-aerospace.jpg',
		'bff414e744634a8da2479a899b5a0365': 'https://ypp-china-1325306284.cos.ap-shanghai.myqcloud.com/yph/common/money_big_image/welcome-new-century.jpg',
		'025631c2164849b2b6cea6b2b9200a97': 'https://ypp-china-1325306284.cos.ap-shanghai.myqcloud.com/yph/common/money_big_image/china-50-year.jpg',
	}
	return `${map[productCategoryId]}`
}


export const dealLabelInfos = (labelInfos) => {
	if (!labelInfos) return '';
	let labelInfoVo = labelInfos;
	try {
		if (typeof labelInfos === 'string') {
			labelInfoVo = JSON.parse(labelInfos);
		}
		if (Array.isArray(labelInfoVo) && labelInfoVo.length > 0) {
			const result = labelInfoVo.map(info => {
				if (typeof info === 'string') return info;
				return info.tagName || info.name || '';
			}).join('、');
			// 去掉末尾的顿号
			return result.endsWith('、') ? result.slice(0, -1) : result;
		}
		if (typeof labelInfoVo === 'object' && labelInfoVo !== null) {
			const result = `${labelInfoVo.tagName || labelInfoVo.name || ''}、${labelInfoVo.spec || ''}`;
			// 去掉末尾的顿号
			return result.endsWith('、') ? result.slice(0, -1) : result;
		}
	} catch (error) {
		return '';
	}
}