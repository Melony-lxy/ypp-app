import request from '@/utils/request'
import upload from '@/utils/upload'

// 查询商品列表
export function getWarehouseProductList(pageNum, pageSize) {
	return request({
		url: '/product/productTemp/warehouseProductList' + '?pageNum=' + pageNum + '&pageSize=' + pageSize,
		method: 'get'
	})
}

// 查询商品列表
export function warehouseStatistic() {
	return request({
		url: '/agg/warehouseStatistic',
		method: 'get'
	})
}

// 查询入库记录列表
export function productWarehousingRecordPageList(pageNum, pageSize, match, newlyAddedTag100) {
	return request({
		url: '/product/productTemp/productWarehousingRecordPageList',
		method: 'get',
		params: {
			pageNum: pageNum,
			pageSize: pageSize,
			match: match,
			newlyAddedTag100: newlyAddedTag100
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

// 修改评级
export function updateRate(data) {
	return request({
		url: '/product/loongBanknote/updateRate',
		method: 'post',
		data: data
	})
}
// 添加备注
export function addRemark(data) {
	return request({
		url: '/product/loongBanknote/addRemark',
		method: 'post',
		data: data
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

// 配号
export function matchNumber(params, data, ifLogin) {
	let url = '';
	if (!ifLogin) {
		url = '/product/loongBanknote/noToken/matchNumber';
	} else {
		url = '/product/loongBanknote/matchNumber';
	}
	// console.log('ifLogin:' + ifLogin);
	// console.log('url:' + url);
	return request({
		url: url,
		method: 'post',
		data: data,
		params: params
	})
}

// 号码详情
export function getNumDetail(data, ifLogin) {
	let url = '';
	if (!ifLogin) {
		url = '/product/loongBanknote/noToken/getNumDetail';
	} else {
		url = '/product/loongBanknote/getNumDetail';
	}
	return request({
		url: url,
		method: 'post',
		data: data
	})
}

// 次数获取
export function getSearchTimes(params, ifLogin) {
	let url = '';
	if (!ifLogin) {
		url = '/product/userNum/noToken/getSearchTimes';
	} else {
		url = '/product/userNum/getSearchTimes';
	}
	return request({
		url: url,
		method: 'get',
		params: params
	})
}

// 入库接口
export function warehousing(data) {
	return request({
		url: '/product/productTemp/warehousing2',
		method: 'post',
		data: data
	})
}
// 删除接口
export function deleteStock(data) {
	return request({
		url: '/product/productTemp/deleteStock',
		method: 'post',
		data: data
	})
}

// 议价详情接口
export function toNegotiate(params) {
	return request({
		url: '/product/match/toNegotiate',
		method: 'get',
		params: params
	})
}

// 龙蛇配散钞
export function mixLoongSnake(params) {
	return request({
		url: '/product/match/mixLoongSnake',
		method: 'get',
		params: params
	})
}
// 龙蛇配标十
export function mixLoongSnake10(params) {
	return request({
		url: '/product/match/mixLoongSnake10',
		method: 'get',
		params: params
	})
}
// 龙蛇配标百
export function mixLoongSnake100(params) {
	return request({
		url: '/product/match/mixLoongSnake100',
		method: 'get',
		params: params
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
// 龙蛇图片类别识别
export function uploadClassify(data) {
	return upload({
		url: '/file/uploadClassify',
		name: data.name,
		filePath: data.filePath
	})
}
// 龙蛇图片类别识别
export function uploadAndClassify(data) {
	return upload({
		url: '/file/uploadAndClassify',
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