import request from '@/utils/request'
import upload from '@/utils/upload'



//  我的本期活动的抽奖码及中奖概率
export function myLotteryCode(data) {
	return request({
		url: '/lottery/activity/myLotteryCode',
		method: 'post'
	})
}

//  历史中奖
export function historyWinners(data) {
	return request({
		url: '/lottery/award/historyWinners',
		method: 'post'
	})
}

//  邀请好友免费的积分，统计
export function invitedUserStatistic(data) {
	return request({
		url: '/lottery/activity/invitedUserStatistic',
		method: 'post'
	})
}