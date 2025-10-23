import request from '@/utils/request'
import upload from '@/utils/upload'

// 查询入库记录列表
export function productWarehousingRecordPageList(params, productType) {
	return request({
		url: '/product/productTemp/productWarehousingRecordPageList',
		method: 'get',
		params,
		productType
	})
}

// 查询入库记录详情
export function productWarehousingRecordDetailById(id, opType, productType) {
	return request({
		url: '/product/productTemp/productWarehousingRecordDetailById',
		method: 'get',
		params: {
			id: id,
			opType: opType
		},
		productType
	})
}

// 详情   默认号码列表
export function findDefaultNumberList(params, productType) {
	return request({
		url: '/product/loongBanknote/findDefaultNumberList',
		method: 'get',
		params,
		productType
	})
}


// 号码检索
export function findNumberList(params, data, productType) {
	return request({
		url: '/product/loongBanknote/findNumberList',
		method: 'post',
		data: data,
		params,
		productType
	})
}

// 号码详情
export function getNumDetail(data, ifLogin, productType) {
	let url = '';
	if (!ifLogin) {
		url = '/product/loongBanknote/noToken/getNumDetail';
	} else {
		url = '/product/loongBanknote/getNumDetail';
	}
	return request({
		url: url,
		method: 'post',
		data: JSON.stringify(data),
		productType
	})
}

// 批量查价
export function loongTemplateGetPrice(params, productType) {
	return request({
		url: '/product/loongBanknote/noToken/loongTemplateGetPrice',
		method: 'get',
		params,
		productType
	})
}



// 入库接口
export function warehousing(data, productType) {
	return request({
		url: '/product/productTemp/warehousing2',
		method: 'post',
		data: JSON.stringify(data),
		productType
	})
}
// 删除接口
export function deleteStock(data, productType) {
	return request({
		url: '/product/productTemp/deleteStock',
		method: 'post',
		data,
		productType
	})
}

// 议价详情接口
export function toNegotiate(params, productType) {
	return request({
		url: '/product/match/toNegotiate',
		method: 'get',
		params,
		productType
	})
}

// 龙蛇配散钞
export function mixLoongSnake(params, productType) {
	return request({
		url: '/product/match/mixLoongSnake',
		method: 'get',
		params,
		productType
	})
}
// 龙蛇配标十
export function mixLoongSnake10(params, productType) {
	return request({
		url: '/product/match/mixLoongSnake10',
		method: 'get',
		params,
		productType
	})
}
// 龙蛇配标百
export function mixLoongSnake100(params, productType) {
	return request({
		url: '/product/match/mixLoongSnake100',
		method: 'get',
		params,
		productType
	})
}


// 入库图像识别
export function imageRecognitionText(params, productType) {
	return request({
		url: '/product/productTemp/imageRecognitionText2',
		method: 'post',
		params,
		productType
	})
}

// 修改评级
export function updateRate(data, productType) {
	return request({
		url: '/product/loongBanknote/updateRate',
		method: 'post',
		data: JSON.stringify(data),
		productType
	})
}
// 添加备注
export function addRemark(data, productType) {
	return request({
		url: '/product/loongBanknote/addRemark',
		method: 'post',
		data,
		productType
	})
}





// 配号
export function matchNumber(params, data, ifLogin, productType) {
	let url = '';
	if (!ifLogin) {
		url = '/product/loongBanknote/noToken/matchNumber';
	} else {
		url = '/product/loongBanknote/matchNumber';
	}
	return request({
		url: url,
		method: 'post',
		data: JSON.stringify(data),
		params,
		productType
	})
}
export function matchNumber3(data, productType) {
	return request({
		url: '/product/loongBanknote/noToken/matchNumber3',
		method: 'post',
		data: JSON.stringify(data),
		productType
	})
}


// 外部配号图像识别
export function imageRecognitionTextSearch(params, productType) {
	return request({
		url: '/product/productTemp/noToken/imageRecognitionTextSearch2',
		method: 'post',
		params,
		productType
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
		params: params,
		productType: null
	})
}

// 文本号码识别  
export function textRecognitionText(data) {
	return request({
		url: '/product/productTemp/recognitionText',
		method: 'post',
		data,
		productType: null
	})
}
// 查询仓库总资产  
export function getWarehouseAssets() {
	return request({
		url: '/product/productTemp/assets',
		method: 'get',
		productType: null
	})
}

// 查询商品列表   
export function warehouseStatistic() {
	return request({
		url: '/agg/warehouseStatistic',
		method: 'get',
		timeout: 60000,
		productType: null
	})
}

// 一键寻号   
export function oneKeySearchNumber(params, data) {
	return request({
		url: '/product/match/oneKeySearchNumber',
		method: 'post',
		params,
		data,
		productType: null
	})
}