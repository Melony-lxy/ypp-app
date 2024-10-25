import request from '@/utils/request'

// 查询标签列表
export function getMoneyItemList() {
	return request({
		url: '/product/dictionaryItem/noToken/getMoneyItems',
		method: 'get'
	})
}

// 查询评级列表
export function getBanknoteRateList() {
	return request({
		url: '/product/loongBanknoteEvaluate/noToken/getBanknoteRates',
		method: 'get'
	})
}

// 查询评级列表
export function getLoongBanknoteEvaluateMenus() {
	return request({
		url: '/product/loongBanknoteEvaluate/noToken/getLoongBanknoteEvaluateMenus?ifAdmin=1',
		method: 'get'
	})
}

// 查询评级列表
export function getLoongBanknoteEvaluates() {
	return request({
		url: '/product/loongBanknoteEvaluate/noToken/getLoongBanknoteEvaluates?groupId=t000000012//t000000010',
		method: 'get'
	})
}