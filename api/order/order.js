import request from '@/utils/request'
import upload from '@/utils/upload'

export function getOrderDetail(data) {
	return request({
		url: '/order/orderBuyer/orderDetail',
		method: 'post',
		data: data
	})
}
