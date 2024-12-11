import request from '@/utils/request'
import upload from '@/utils/upload'



// 修改评级
export function payScan(data) {
	return request({
		url: '/pay/pays/noToken/v2/trade/payment/jspay',
		method: 'post',
		data: data
	})
}
