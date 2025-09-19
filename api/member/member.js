import request from '@/utils/request'

// 会员获取邀请码
export function getInviteCode() {
	return request({
		url: '/member/operation/getInviteCode',
		method: 'get'
	})
}

// 查看会员邀请列表
export function getInvitedList() {
	return request({
		url: '/member/operation/getInvitedList',
		method: 'get'
	})
}

// 查看会员积分列表
export function getPoints(params) {
	return request({
		url: '/member/record/points',
		method: 'get',
		params
	})
}

// 注册会员
export function registryMember(data) {
	return request({
		url: '/member/operation/registryMember',
		method: 'post',
		data: data
	})
}

// 获取会员积分
export function myTotalPoint() {
	return request({
		url: '/member/record/myTotalPoint',
		method: 'get'
	})
}