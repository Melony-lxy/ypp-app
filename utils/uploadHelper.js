import request from '@/utils/request'
import { postPolicy } from '@/api/file/file.js';

// 对更多字符编码的 url encode 格式
const camSafeUrlEncode = (str) => {
	return encodeURIComponent(str)
		.replace(/!/g, '%21')
		.replace(/'/g, '%27')
		.replace(/\(/g, '%28')
		.replace(/\)/g, '%29')
		.replace(/\*/g, '%2A')
}

// 获取上传信息并上传文件
export const uploadToCloud = async (filePath) => {
	try {
		// 获取文件后缀
		const lastIndex = filePath.lastIndexOf('.')
		const extName = lastIndex > -1 ? filePath.slice(lastIndex + 1) : ''

		// 使用封装的request获取上传信息
		const res = await postPolicy(extName)
		console.log(JSON.stringify(res))

		const info = res.data
		info.cosHost = 'ypp-china-1325306284.cos.ap-shanghai.myqcloud.com'
		// 构建上传参数
		const formData = {
			key: info.key,
			policy: info.policy,
			success_action_status: 200,
			'q-sign-algorithm': info['q-sign-algorithm'],
			'q-ak': info['q-ak'],
			'q-key-time': info['q-key-time'],
			'q-signature': info['q-signature'],
		}

		if (info['x-cos-security-token']) {
			formData['x-cos-security-token'] = info['x-cos-security-token']
		}
		console.log('formData： ' + JSON.stringify(formData))
		// 直接使用uni.uploadFile上传到第三方服务器
		return new Promise((resolve, reject) => {
			uni.uploadFile({
				url: 'https://' + info.cosHost,
				filePath: filePath,
				name: 'file',
				formData: formData,
				success: (uploadRes) => {
					console.log(JSON.stringify(uploadRes))
					if (uploadRes.statusCode === 200) {
						const fileUrl = 'https://' + info.cosHost + camSafeUrlEncode(info.key).replace(/%2F/g, '/')
						console.log(fileUrl)
						resolve(fileUrl)
					} else {
						reject(new Error('上传失败：' + uploadRes.statusCode))
					}
				},
				fail: (error) => {
					reject(new Error('上传请求失败：' + JSON.stringify(error)))
				}
			})
		})
	} catch (error) {
		throw error
	}
}