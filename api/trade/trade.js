import request from '@/utils/request'
import upload from '@/utils/upload'



// 买家确认商品信息 mark2
export function confirmProduct(data) {
	return request({
		url: '/trade/bargain/confirmProduct',
		method: 'post',
		data: data
	})
}
// 议价失效，买家重新议价（只对一个卖家发起议价）:  mark3
export function confirmProduct1(bargainId) {
	return request({
		url: '/trade/bargain/confirmProduct1/' + bargainId,
		method: 'post'
	})
}
// 我发出的议价：暂时不分页，根据buyUserId查  mark7
export function myBargaining(data) {
	return request({
		url: '/trade/bargain/myBargaining',
		method: 'post',
		data: data
	})
}
// 我收到的议价 mark6
export function myReceivedBargaining(data) {
	return request({
		url: '/trade/bargain/myReceivedBargaining',
		method: 'post',
		data: data
	})
}
// 卖家取消议价 mark4
export function cancelBargaining(bargainId) {
	return request({
		url: '/trade//bargain/cancelBargaining/' + bargainId,
		method: 'post'
	})
}
// 卖家修改冠号:id,appearance2,evaluate2,   mark5
export function alterCrownNumber(data) {
	return request({
		url: '/trade/bargain/alterCrownNumber',
		method: 'post',
		data: data
	})
}
// 卖家首次开始（发送）议价 mark8
export function startBargaining(data) {
	return request({
		url: '/trade/bargain/startBargaining',
		method: 'post',
		data: data
	})
}
// 卖家提出议价 mark10
export function sellerProposedBargaining(data) {
	return request({
		url: '/trade/bargain/sellerProposedBargaining',
		method: 'post',
		data: data
	})
}
// 买加提出议价 mark11
export function buyerProposedBargaining(data) {
	return request({
		url: '/trade/bargain/buyerProposedBargaining',
		method: 'post',
		data: data
	})
}
// 查看议价记录 mark9
export function viewRecords(bargainId) {
	return request({
		url: '/trade/bargain/viewRecords/' + bargainId,
		method: 'post'
	})
}
// 接受议价
export function acceptBargaining(data) {
	return request({
		url: '/trade/bargain/acceptBargaining',
		method: 'post',
		data: data
	})
}
// 添加用户地址
export function saveAddress(data) {
	return request({
		url: '/trade/bargain/saveAddress',
		method: 'post',
		data: data
	})
}
//  addressList
export function addressList() {
	return request({
		url: '/trade/bargain/addressList',
		method: 'post'
	})
}
// deleteAddress
export function deleteAddress(addressId) {
	return request({
		url: '/trade/bargain/deleteAddress/' + addressId,
		method: 'post'
	})
}
// buyerPay
export function buyer2Pay(bargainId) {
	return request({
		url: '/trade/bargain/buyer2Pay/' + bargainId,
		method: 'post'
	})
}
// bargainingCount
export function bargainingCount() {
	return request({
		url: '/trade/bargain/bargainingCount',
		method: 'post'
	})
}
// bargainingCount
export function bargainingCount2() {
	return request({
		url: '/trade/bargain/bargainingCount2',
		method: 'post'
	})
}
// 议价提醒功能
export function remindNegotiate(bargainId) {
	return request({
		url: '/trade/bargain/remindNegotiate/' + bargainId,
		method: 'post'
	})
}
// 支付提醒功能
export function remindPay(bargainId) {
	return request({
		url: '/trade/bargain/remindPay/' + bargainId,
		method: 'post'
	})
}