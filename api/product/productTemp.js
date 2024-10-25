import request from '@/utils/request'

// 查询商品列表
export function getWarehouseProductList(pageNum, pageSize) {
	return request({
		url: '/product/productTemp/warehouseProductList' + '?pageNum=' + pageNum + '&pageSize=' + pageSize,
		method: 'get'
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

// 查询商品列表
export function productWarehousingRecordPageList(pageNum, pageSize,) {
	return request({
		url: '/product/productTemp/productWarehousingRecordPageList' + '?pageNum=' + pageNum + '&pageSize=' + pageSize,
		method: 'get'
	})
}