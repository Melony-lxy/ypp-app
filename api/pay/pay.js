import request from '@/utils/request'
import upload from '@/utils/upload'



// 支付接口
export function payScan(data) {
	return request({
		url: '/order/order/accessPaymentPage',
		method: 'post',
		data: data
	})
}

// 保证金支付
export function accessMarginPaymentPage(data) {
	return request({
		url: '/order/order/accessMarginPaymentPage',
		method: 'post',
		data: data
	})
}

//发布支付
export function grailAccessMarginPaymentPage(data) {
	return request({
		url: '/publish/publish_souvenir_coin_order/accessMarginPaymentPage',
		method: 'post',
		data: data
	})
}

//寄售支付
export function payWarehouseOrderAmount(data) {
	return request({
		url: '/order/warehouseOrder/payWarehouseOrderAmount',
		method: 'post',
		data: data
	})
}

//调用批量订单支付
export function accessCartPaymentPage(data) {
	return request({
		url: '/order/order/accessCartPaymentPage',
		method: 'post',
		data: data
	})
}

//  个人用户实名认证
export function personalAccountOpening(data) {
	return request({
		url: '/pay/pays/user/personalAccountOpening',
		method: 'post',
		data: data
	})
}

//  个人用户基本信息开户及入驻
export function personalAccountOpeningAndAccountSet(data) {
	return request({
		url: '/pay/pays/user/personalAccountOpeningAndAccountSet',
		method: 'post',
		data: data
	})
}
//  个人用户基本信息修改
export function updatePersonalAccountInfo(data) {
	return request({
		url: '/pay/pays/user/updatePersonalAccountInfo',
		method: 'post',
		data: data
	})
}
//  清空个人用户实名认证
export function clearUserInfo() {
	return request({
		url: '/pay/pays/user/clearUserInfo',
		method: 'get'
	})
}
//  企业用户基本信息开户及入驻
export function businessAccountOpeningAndAccountSet(data) {
	return request({
		url: '/pay/pays/user/businessAccountOpeningAndAccountSet',
		method: 'post',
		data
	})
}
//  企业用户基本信息修改
export function updateBusinessAccountInfo(data) {
	return request({
		url: '/pay/pays/user/updateBusinessAccountInfo',
		method: 'post',
		data
	})
}
//  升级成企业账户
export function upgradeBusinessAccount(data) {
	return request({
		url: '/pay/pays/user/upgradeBusinessAccount',
		method: 'post',
		data
	})
}
//账户余额查询
export function balanceQuery(data) {
	return request({
		url: '/pay/pays/user/balanceQuery',
		method: 'post',
		data: data
	})
}
//统计用户信息
export function checkAccountInfo(data) {
	return request({
		url: '/pay/pays/user/checkAccountInfo',
		method: 'post',
		data: data
	})
}
//用户提现
export function settlementEnashment(data) {
	return request({
		url: '/pay/pays/user/settlementEnashment',
		method: 'post',
		data: data
	})
}
//  获取微信/支付宝是否支持
export function getPayChannelConfig() {
	return request({
		url: '/pay/pays/noToken/getPayChannelConfig',
		method: 'post'
	})
}

//  获取实名或者银行卡信息
export function queryRealNameInfo() {
	return request({
		url: '/pay/pays/user/queryRealNameInfo',
		method: 'post',
		data: { userId: 0 }
	})
}
//  绑定银行卡信息
export function addOrUpdateBankCard(data) {
	return request({
		url: '/pay/pays/user/addOrUpdateBankCard',
		method: 'post',
		data: data
	})
}
//  添加银行卡
export function addBankCard(data) {
	return request({
		url: '/pay/pays/user/addBankCard',
		method: 'post',
		data
	})
}
//  添加银行卡
export function querySelfBankCard(data) {
	return request({
		url: '/pay/pays/user/querySelfBankCard',
		method: 'post',
		data
	})
}
//  自动识别银行卡信息
export function getCardNoInfo(data) {
	return request({
		url: '/pay/bankCard/noToken/getCardNoInfo',
		method: 'post',
		data
	})
}
// 账户流水查询
export function queryAccountFlow(data) {
	return request({
		url: '/pay/pays/user/queryAccountFlow',
		method: 'post',
		data: data
	})
}
// 更改默认银行卡
export function changeDefaultBankCard(data) {
	return request({
		url: '/pay/pays/user/changeDefaultBankCard',
		method: 'post',
		data: data
	})
}
// 解绑银行卡
export function unlinkBankCard(data) {
	return request({
		url: '/pay/pays/user/unlinkBankCard',
		method: 'post',
		data: data
	})
}

// 身份证正面识别
export function frontSideIDRecognition(data) {
	return request({
		url: '/pay/pays/user/frontSideIDRecognition',
		method: 'post',
		data: data
	})
}

// 身份证反面识别
export function backSideIDRecognition(data) {
	return request({
		url: '/pay/pays/user/backSideIDRecognition',
		method: 'post',
		data: data
	})
}

// 经营执照识别
export function businessLicenseRecognition(data) {
	return request({
		url: '/pay/pays/user/businessLicenseRecognition',
		method: 'post',
		data: data
	})
}

// 获取总行
export function headOfficeBankCodeInfoList() {
	return request({
		url: '/pay/bankCard/noToken/headOfficeBankCodeInfoList',
		method: 'get'
	})
}
// 获取支行
export function selectByHeadOfficeCodeAndCity(data) {
	return request({
		url: '/pay/bankCard/noToken/selectByHeadOfficeCodeAndCity',
		method: 'post',
		data: data
	})
}
// orc识别
export function yppOcrAll(data) {
	return request({
		url: '/pay/pays/user/yppOcrAll',
		method: 'post',
		data: data
	})
}