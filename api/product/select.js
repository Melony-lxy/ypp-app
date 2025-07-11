import request from '@/utils/request'

// 查询标签列表
export function getMoneyItemList(params) {
	return request({
		url: '/product/dictionaryItem/noToken/getMoneyItems',
		method: 'get',
		params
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
export function getLoongBanknoteEvaluateMenus(ifLogin, ifAdmin, productType) {
	let url = '';
	if (!ifLogin) {
		url = '/product/loongBanknoteEvaluate/noToken/getLoongBanknoteEvaluateMenus?ifAdmin=' + 0;
	} else {
		url = '/product/loongBanknoteEvaluate/getLoongBanknoteEvaluateMenus?ifAdmin=' + ifAdmin;
	}
	return request({
		url: url,
		method: 'get',
		productType
	})
}

// 查询单个价格趋势Echarts
export function getLoongBanknoteEvaluates(groupId, productType) {
	return request({
		url: '/product/loongBanknoteEvaluate/noToken/getLoongBanknoteEvaluates?groupId=' + groupId,
		method: 'get',
		productType
	})
}
// 查询单个价格趋势
export function getTrends(groupId, productType) {
	return request({
		url: '/product/loongBanknoteEvaluate/noToken/getTrends?groupId=' + groupId,
		method: 'get',
		productType
	})
}

// 查询价格表
export function getLoongBanknoteTagGroups(evaluateMenuId, ifLogin, productType) {
	let url = '';
	if (!ifLogin) {
		url = '/product/loongBanknoteEvaluate/noToken/getLoongBanknoteTagGroups?evaluateMenuId=' + evaluateMenuId;
	} else {
		url = '/product/loongBanknoteEvaluate/getLoongBanknoteTagGroups?evaluateMenuId=' + evaluateMenuId;
	}
	return request({
		url: url,
		method: 'get',
		productType
	})
}


// 号码表筛选标签
export function getLoongBanknoteTags(productType) {
	return request({
		url: '/product/loongBanknoteEvaluate/noToken/getLoongBanknoteTags',
		method: 'get',
		productType
	})
}