import request from '@/utils/request'
import upload from '@/utils/upload'

// 查询商品列表
export function getWarehouseProductList(pageNum, pageSize) {
	return request({
		url: '/product/productTemp/warehouseProductList' + '?pageNum=' + pageNum + '&pageSize=' + pageSize,
		method: 'get'
	})
}

// 查询入库记录列表
export function productWarehousingRecordPageList(pageNum, pageSize) {
	return request({
		url: '/product/productTemp/productWarehousingRecordPageList',
		method: 'get',
		params: {
			pageNum: pageNum,
			pageSize: pageSize
		}
	})
}

// 查询入库记录详情
export function productWarehousingRecordDetailById(id, opType) {
	return request({
		url: '/product/productTemp/productWarehousingRecordDetailById',
		method: 'get',
		params: {
			id: id,
			opType: opType
		}
	})
}

// 详情   默认号码列表
export function findDefaultNumberList(params) {
	return request({
		url: '/product/loongBanknote/findDefaultNumberList',
		method: 'get',
		params: params
	})
}

// 号码检索
export function findNumberList(params, data) {
	return request({
		url: '/product/loongBanknote/findNumberList',
		method: 'post',
		data: data,
		params: params
	})
}

// 入库接口
export function warehousing(data) {
	return request({
		url: '/product/productTemp/warehousing',
		method: 'post',
		data: data
	})
}

// 图像上传
export function uploadPost(data) {
	return upload({
		url: '/file/upload',
		name: data.name,
		filePath: data.filePath
	})
}
// 入库图像识别
export function imageRecognitionText(data) {
	return upload({
		url: '/product/productTemp/imageRecognitionText',
		name: data.name,
		filePath: data.filePath,
		formData: data.formData
	})
}
// 外部配号图像识别
export function imageRecognitionTextSearch(data) {
	return upload({
		url: '/product/productTemp/noToken/imageRecognitionTextSearch',
		name: data.name,
		filePath: data.filePath,
		formData: data.formData
	})
}