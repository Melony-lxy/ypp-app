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
