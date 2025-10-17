import request from '@/utils/request'
import upload from '@/utils/upload'


//  我的本期活动的抽奖码及中奖概率
export function myLotteryCode(data) {
	return request({
		url: '/lottery/activity/myLotteryCode',
		method: 'post',
		data
	})
}

//  历史中奖
export function historyWinners() {
	return request({
		url: '/lottery/award/historyWinners',
		method: 'post'
	})
}

//  邀请好友免费的积分，统计
export function invitedUserStatistic(activityId) {
	return request({
		url: `/lottery/activity/invitedUserStatistic/${activityId}`,
		method: 'post'
	})
}
//  活动页展示
export function activityPage() {
	return request({
		url: '/lottery/activity/current',
		method: 'post'
	})
}

//  首次参与的用户，弹窗送抽奖码，只送一次
export function sendLotteryCode(data) {
	return request({
		url: '/lottery/activity/sendLotteryCode',
		method: 'post',
		data
	})
}

//  活动排行榜
export function rankingList(activityId) {
	return request({
		url: `/lottery/activity/rankingList/${activityId}`,
		method: 'get'
	})
}
//  奖品列表
export function myAwards() {
	return request({
		url: '/lottery/award/myAwards',
		method: 'get'
	})
}
//  奖品详情
export function awardDetail(activityPrizeRecordId) {
	return request({
		url: `/lottery/award/awardDetail/${activityPrizeRecordId}`,
		method: 'get'
	})
}
//  填写中奖用户地址
export function awardUserAddress(data) {
	return request({
		url: '/lottery/award/awardUserAddress',
		method: 'post',
		data
	})
}
//  我的签到列表
export function myCheckIn(params) {
	return request({
		url: '/lottery/task/myCheckIn',
		method: 'post',
		params
	})
}
//  签到按钮
export function checkIn(params) {
	return request({
		url: '/lottery/task/checkIn',
		method: 'post',
		params
	})
}
//  是否展示抽奖
export function showLottery() {
	return request({
		url: '/lottery/activity/noToken/show',
		method: 'get'
	})
}

//  立即投注
export function activityBet(data) {
	return request({
		url: '/lottery/activity/join',
		method: 'post',
		data
	})
}
//  获取邀请凭证
export function taskToInvite() {
	return request({
		url: '/lottery/task/toInvite',
		method: 'get'
	})
}
//  获取总积分
export function toWager(params) {
	return request({
		url: '/lottery/point/toWager',
		method: 'get',
		params
	})
}
//  获取积分操作页面
export function taskList() {
	return request({
		url: '/lottery/task/list',
		method: 'get'
	})
}
//  最新的10个投注列表
export function last10Wagers(activityId) {
	return request({
		url: `/lottery/activity/last10Wagers/${activityId}`,
		method: 'post'
	})
}