import request from '@/utils/request'
import upload from '@/utils/upload'
// 用户头像上传
export function uploadFiles(fileList) {
	console.log('进来1111111111');
	return upload({
		url: '/file/uploadList',
		method: 'post',
		name: 'files',
		files: fileList
	})
}

// 获取postPolicy
export function postPolicy(extName) {
	return request({
		url: '/file/file/noToken/postPolicy?ext=' + extName,
		method: 'post',
		data: {}
	})
}
// 获取龙蛇种类
export function classify(fileUrl) {
	return request({
		url: '/file/file/noToken/classify?url=' + fileUrl,
		method: 'post',
		data: {}
	})
}
// 图像上传
export function uploadPost(data) {
	return upload({
		url: '/file/upload',
		name: data.name,
		filePath: data.filePath
	})
}