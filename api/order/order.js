import request from '@/utils/request'
import upload from '@/utils/upload'

//订单列表 买家
export function getOrderBuyerList(data) {
	return request({
		url: '/order/orderBuyer/list',
		method: 'post',
		data: data
	})
}

//订单详情
export function getOrderDetail(data) {
	return request({
		url: '/order/orderBuyer/orderDetail',
		method: 'post',
		data: data
	})
}

//订单列表 卖家
export function getOrderSellerList(data) {
	return request({
		url: '/order/orderSeller/list',
		method: 'post',
		data: data
	})
}

