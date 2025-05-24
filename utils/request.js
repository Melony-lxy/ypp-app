import store from '@/store'
import config from '@/config'
import { getToken } from '@/utils/auth'
import errorCode from '@/utils/errorCode'
import { toast, showConfirm, tansParams } from '@/utils/common'

let timeout = 50000

const baseUrl = config.baseUrl
const appInfo = config.appInfo

const request = config => {
	// console.log('config:'+JSON.stringify(config))
	// 是否需要设置 token
	const isToken = (config.headers || {}).isToken === false
	config.header = config.header || {}
	if (getToken() && !isToken) {
		config.header['Authorization'] = 'Bearer ' + getToken()
	}
	uni.getSystemInfo({
		success: function(res) {
			// console.log(JSON.stringify(res))
			config.header['deviceType'] = res.platform
			config.header['deviceBrand'] = res.brand
			config.header['deviceId'] = res.deviceId
		}
	});
	config.header['appVersion'] = appInfo.appVersion
	config.header['apiVersion'] = appInfo.apiVersion

	// const productType = uni.getStorageSync('productType')
	// if (productType) {
	// 	config.header['productType'] = productType
	// }

	if (config.productType !== undefined) {
		if (config.productType === null) {
			// 如果显式传入 null，则删除该 header
			delete config.header['productType']
		} else {
			// 否则使用传入的值覆盖
			config.header['productType'] = config.productType
		}
	}

	// get请求映射params参数
	if (config.params) {
		let url = config.url + '?' + tansParams(config.params)
		url = url.slice(0, -1)
		config.url = url
	}

	// #ifdef APP-HARMONY
	// 新增：遍历config.data，将其中的数组（list）用JSON.stringify序列化
	if (config.data && typeof config.data === 'object') {
		Object.keys(config.data).forEach(key => {
			if (Array.isArray(config.data[key])) {
				config.data[key] = JSON.stringify(config.data[key]);
			}
		});
	}
	// #endif


	return new Promise((resolve, reject) => {
		uni.request({
				method: config.method || 'get',
				timeout: config.timeout || timeout,
				url: config.baseUrl || baseUrl + config.url,
				data: config.data,
				header: config.header,
				dataType: 'json'
			}).then(response => {
				// console.log('URL:' + (config.baseUrl || baseUrl + config.url) + '----------------header-productType:' + config.header['productType'])
				// console.log('auth:'+JSON.stringify(config.header))
				// console.log('data:'+JSON.stringify(config.data))
				// console.log('------------------------header是：' + JSON.stringify(config.header))
				// console.log('response:'+JSON.stringify(response))
				// let [error, res] = response
				//  if (error) {
				//    toast('后端接口连接异常')
				//    reject('后端接口连接异常')
				//    return
				//  }

				const res = response
				const code = res.data.code || 200
				const msg = errorCode[code] || res.data.msg || errorCode['default']
				if (code === 401) {
					uni.navigateTo({
						url: `/pages/login?jumpType=request&jumpUrl=${config.url}`
					});
					reject('无效的会话，或者会话已过期，请重新登录。')
				} else if (code === 500) {
					toast(msg)
					reject('500')
				} else if (code !== 200) {
					toast(msg)
					reject(code)
				}
				resolve(res.data)
			})
			.catch(error => {
				console.log('---------------------------' + JSON.stringify(error))
				let message = error.message || error.errMsg || '未知错误'
				// toast(message)
				reject(error)
			})
	})
}

export default request