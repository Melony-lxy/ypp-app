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
