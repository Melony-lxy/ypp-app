import request from '@/utils/request'
import upload from '@/utils/upload'

//组装发布订单详情
export function getPublishPackageDetails(data) {
	return request({
		url: '/publish/publish-order/getPublishPackageDetails',
		method: 'post',
		data: data
	})
}

//保存
export function savePublishPackage(data) {
	return request({
		url: '/publish/publish-order/save',
		method: 'post',
		data: data
	})
}
//我的发布订单页面列表
export function myPublishList(params) {
	return request({
		url: '/publish/publish-order/page',
		method: 'get',
		params
	})
}

//上架
export function republish(data) {
	return request({
		url: '/publish/publish-order/republish',
		method: 'post',
		data: data
	})
}

//获取发布订单详情
export function gePublishDetail(publishOrderId) {
	return request({
		url: `/publish/publish-order/noToken/${publishOrderId}`,
		method: 'get',
	})
}

///noToken/{publishOrderId}