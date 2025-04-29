import upload from '@/utils/upload'
import request from '@/utils/request'

// 用户密码重置
export function updateUserPwd(oldPassword, newPassword) {
	const data = {
		oldPassword,
		newPassword
	}
	return request({
		url: '/system/user/profile/updatePwd',
		method: 'put',
		params: data
	})
}

// 查询用户个人信息
export function getUserProfile() {
	return request({
		url: '/system/user/profile',
		method: 'get'
	})
}

// 查询是否强更
//0=不需要升级；1=有新版本；2=强制升级
export function getQiangGeng() {
	return request({
		url: '/system/agg/noToken/upgrade',
		method: 'get'
	})
}
export function getAudit() {
	return request({
		url: '/system/agg/noToken/audit',
		method: 'get'
	})
}

// 修改用户个人信息
export function updateUserProfile(data) {
	return request({
		url: '/system/user/profile',
		method: 'put',
		data: data
	})
}

// 用户头像上传
export function uploadAvatar(data) {
	return upload({
		url: '/system/user/profile/avatar',
		name: data.name,
		filePath: data.filePath
	})
}

// 修改用户个人信息
export function updateUser(data) {
	return request({
		url: '/system/user/update',
		method: 'post',
		data: data
	})
}


// 查询用户个人信息
export function getNoticeTop() {
	return request({
		url: '/system/notice/noToken/topN',
		method: 'get'
	})
}
// 查询用户个人信息
export function getNoticeList(params) {
	return request({
		url: '/system/notice/noToken/noticeList',
		method: 'get',
		params: params
	})
}