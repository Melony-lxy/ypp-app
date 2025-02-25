import store from '@/store'
import config from '@/config'
import { getToken } from '@/utils/auth'
import errorCode from '@/utils/errorCode'
import { toast, showConfirm, tansParams } from '@/utils/common'

let timeout = 50000
const baseUrl = config.baseUrl
const appInfo = config.appInfo

const upload = config => {
	// 是否需要设置 token
	const isToken = (config.headers || {}).isToken === false
	config.header = config.header || {}
	if (getToken() && !isToken) {
		config.header['Authorization'] = 'Bearer ' + getToken()
	}

	uni.getSystemInfo({
		success: function(res) {
			config.header['deviceType'] = res.platform
			config.header['deviceBrand'] = res.brand
			config.header['deviceId'] = res.deviceId
		}
	});


	config.header['appVersion'] = appInfo.appVersion
	config.header['apiVersion'] = appInfo.apiVersion

	const productType = uni.getStorageSync('productType')
	if (productType) {
		config.header['productType'] = productType
	}

	// get请求映射params参数
	if (config.params) {
		let url = config.url + '?' + tansParams(config.params)
		url = url.slice(0, -1)
		config.url = url
	}
	// console.log(JSON.stringify(config));
	return new Promise((resolve, reject) => {
		uni.uploadFile({
			timeout: config.timeout || timeout,
			url: baseUrl + config.url,
			filePath: config.filePath,
			name: config.name || 'file',
			header: config.header,
			formData: config.formData,
			success: (res) => {
				// console.log('响应' + JSON.stringify(res));
				// console.log('URL:' + (config.baseUrl || baseUrl + config.url))
				// console.log('auth:'+JSON.stringify(config.header))
				// console.log('header是：'+JSON.stringify(config.header))
				let result = JSON.parse(res.data)
				const code = result.code || 200
				const msg = errorCode[code] || result.msg || errorCode['default']
				if (code === 200) {
					resolve(result)
				} else if (code == 401) {
					// showConfirm("登录状态已过期，您可以继续留在该页面，或者重新登录?").then(res => {
					//   if (res.confirm) {
					//     store.dispatch('LogOut').then(res => {
					//       uni.reLaunch({ url: '/pages/login/login' })
					//     })
					//   }
					// })
					reject('无效的会话，或者会话已过期，请重新登录。')
				} else if (code === 500) {
					toast(msg)
					reject('500')
				} else if (code !== 200) {
					toast(msg)
					reject(code)
				}
			},
			fail: (error) => {
				let { message } = error
				if (message == 'Network Error') {
					message = '后端接口连接异常'
				} else if (message.includes('timeout')) {
					message = '系统接口请求超时'
				} else if (message.includes('Request failed with status code')) {
					message = '系统接口' + message.substr(message.length - 3) + '异常'
				}
				toast(message)
				reject(error)
			}
		})
	})
}

export default upload