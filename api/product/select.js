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

// 查询价格表菜单
export function getLoongBanknoteEvaluateMenus() {
	return request({
		url: '/product/loongBanknoteEvaluate/noToken/getLoongBanknoteEvaluateMenus?ifAdmin=1',
		method: 'get'
	})
}

// 查询单个价格
export function getLoongBanknoteEvaluates() {
	return request({
		url: '/product/loongBanknoteEvaluate/noToken/getLoongBanknoteEvaluates',
		method: 'get'
	})
}
// 查询价格表
export function getLoongBanknoteTagGroups(evaluateMenuId) {
	return request({
		url: '/product/loongBanknoteEvaluate/noToken/getLoongBanknoteTagGroups?evaluateMenuId='+evaluateMenuId,
		method: 'get'
	})
}
// 号码表筛选标签
export function getLoongBanknoteTags() {
	return request({
		url: '/product/loongBanknoteEvaluate/noToken/getLoongBanknoteTags',
		method: 'get'
	})
}