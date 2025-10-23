import store from '@/store'
import config from '@/config'
import { getToken } from '@/utils/auth'
import errorCode from '@/utils/errorCode'
import { toast, showConfirm, tansParams } from '@/utils/common'

let timeout = 20000

const baseUrl = config.baseUrl
const appInfo = config.appInfo

const request = config => {
	// 是否需要设置 token
	const isToken = (config.headers || {}).isToken === false
	config.header = config.header || {}
	if (getToken() && !isToken) {
		config.header['Authorization'] = 'Bearer ' + getToken()
	}

	const systemInfo = uni.getSystemInfoSync();
	config.header['deviceType'] = systemInfo.platform
	config.header['deviceBrand'] = systemInfo.brand
	config.header['deviceId'] = systemInfo.deviceId
	config.header['appVersion'] = systemInfo.appVersion
	config.header['appVersionCode'] = systemInfo.appVersionCode
	config.header['apiVersion'] = appInfo.apiVersion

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

	// #ifdef APP-PLUS
	// const logList = ['lottery111', 'points111','mixLoongSnake111','toNegotiate111'];
	// if (logList.some(api => config.url.includes(api))) {
	// 	config.baseUrl = 'https://m1.apifoxmock.com/m1/4941976-4599558-default';
	// }
	// #endif


	return new Promise((resolve, reject) => {
		uni.request({
			method: config.method || 'get',
			timeout: config.timeout || timeout,
			url: (config.baseUrl || baseUrl) + config.url,
			data: config.data,
			header: config.header,
			dataType: 'json'
		}).then(response => {

			const logList = ['login_or_register111', 'thirdLogin111', 'codePhone'];
			if (logList.some(api => config.url.includes(api))) {
				// console.log('URL:' + ((config.baseUrl || baseUrl) + config.url))
				// console.log('auth:' + JSON.stringify(config.header))
				// console.log('data:' + JSON.stringify(config.data))
				// console.log('header是：' + JSON.stringify(config.header))
				console.log('response:' + JSON.stringify(response))
			}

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
		}).catch(error => {
			console.log('---------------------------' + JSON.stringify(error))
			let message = error.message || error.errMsg || '未知错误'
			reject(error)
		})
	})
}

export default request