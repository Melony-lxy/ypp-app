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
export function getBuyerOrderDetail(data) {
	return request({
		url: '/order/orderBuyer/orderDetail',
		method: 'post',
		data: data
	})
}

//获取卖方订单详情
export function getSellerOrderDetail(data) {
	return request({
		url: '/order/orderSeller/orderDetail',
		method: 'post',
		data: data
	})
}

// 获取三方订单详情
export function getThirdOrderDetail(data) {
	return request({
		url: '/order/order/noToken/orderDetail',
		method: 'post',
		data
	})
}

//获取买方用户寄售仓库订单列表
export function storageBuyerOrderList(data) {
	return request({
		url: '/order/orderBuyer/storageOrderList',
		method: 'post',
		data: data
	})
}

//获取卖方用户寄售仓库订单列表
export function storageSellerOrderList(data) {
	return request({
		url: '/order/orderSeller/storageOrderList',
		method: 'post',
		data: data
	})
}

// 获取创建中的订单列表(以购物车形式)
export function selectNoCreatedOrder(data) {
	return request({
		url: '/order/orderSeller/selectNoCreatedOrder',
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
//催促买方收货
export function urgReceiptOrderItems(data) {
	return request({
		url: '/order/orderSeller/urgReceiptOrderItems',
		method: 'post',
		data: data
	})
}

//确认收货
export function receiveOrderItems(data) {
	return request({
		url: '/order/orderBuyer/receiveOrderItems',
		method: 'post',
		data: data
	})
}
//催促支付保证金
export function urgMarginPay(data) {
	return request({
		url: '/order/orderBuyer/urgMarginPay',
		method: 'post',
		data: data
	})
}
//发货
export function shipOrderItems(data) {
	return request({
		url: '/order/orderSeller/shipOrderItems',
		method: 'post',
		data: data
	})
}
//修改快递号
export function updateTrackingNumber(data) {
	return request({
		url: '/order/order/updateTrackingNumber',
		method: 'post',
		data: data
	})
}
//取消发货
export function cancelShipOrderItems(data) {
	return request({
		url: '/order/orderSeller/cancelShipOrderItems',
		method: 'post',
		data: data
	})
}
//保存议价订单
export function saveBargainOrder(data) {
	return request({
		url: '/order/order/saveBargainOrder',
		method: 'post',
		data: data
	})
}
//保存发布订单
export function savePublishOrder(data) {
	return request({
		url: '/order/order/savePublishOrder',
		method: 'post',
		data: data
	})
}

export function statisticsOrderCountAndAmount(data) {
	return request({
		url: '/order/order/noToken/statisticsOrderCountAndAmount',
		method: 'post',
		data: data
	})
}
//配号成交列表
export function finishedOrderDetail(data) {
	return request({
		url: '/order/order/noToken/finishedOrderDetail',
		method: 'post',
		data: data
	})
}
//提醒发货
export function urgSentItem(data) {
	return request({
		url: '/order/orderBuyer/urgSentItem',
		method: 'post',
		data: data
	})
}
export function queryOrderDetailNoToken(data) {
	return request({
		url: '/order/order/noToken/queryOrderDetailNoToken',
		method: 'post',
		data: data
	})
}

//买家取消订单
export function cancelOrder(data) {
	return request({
		url: '/order/orderBuyer/cancelOrder',
		method: 'post',
		data: data
	})
}
//取消正在创建寄售求购订单
export function cancelSavingPurchaseOrder(data) {
	return request({
		url: '/order/order/cancelSavingPurchaseOrder',
		method: 'post',
		data: data
	})
}
//卖家取消订单
export function cancelSellerOrder(data) {
	return request({
		url: '/order/orderSeller/cancelOrder',
		method: 'post',
		data: data
	})
}

export function testPay(data) {
	return request({
		url: '/order/order/testPay',
		method: 'post',
		data: data
	})
}
export function queryOrderCount(data) {
	return request({
		url: '/order/order/queryOrderCount',
		method: 'post',
		data: data
	})
}

export function queryStorageOrderCount(data) {
	return request({
		url: '/order/order/queryStorageOrderCount',
		method: 'post',
		data: data
	})
}

// 卖家修改价格
export function updateOrderSellerAmount(data) {
	return request({
		url: '/order/orderSeller/updateOrderAmount',
		method: 'post',
		data: data
	})
}
// 买家修改价格
export function updateOrderBuyerAmount(data) {
	return request({
		url: '/order/orderBuyer/updateOrderAmount',
		method: 'post',
		data: data
	})
}

//售后类型信息
export function getAfterSaleTypeInfo() {
	return request({
		url: '/order/afterSale/afterSaleTypeInfo',
		method: 'get'
	})
}

//申请售后
export function submitAfterSales(data) {
	return request({
		url: '/order/orderBuyer/submitAfterSales',
		method: 'post',
		data: data
	})
}
//拒绝 同意售后
export function confirmAfterSales(data) {
	return request({
		url: '/order/orderSeller/confirmAfterSales',
		method: 'post',
		data: data
	})
}
//更新售后订单
export function updateAfterSales(data) {
	return request({
		url: '/order/orderBuyer/updateAfterSales',
		method: 'post',
		data: data
	})
}

//买方进行退货
export function returnShipment(data) {
	return request({
		url: '/order/orderBuyer/returnShipment',
		method: 'post',
		data: data
	})
}
//撤销售后
export function cancelAfterSales(data) {
	return request({
		url: '/order/orderBuyer/cancelAfterSales',
		method: 'post',
		data: data
	})
}
//修改买家发货地址
export function updateBuyerShippingAddress(data) {
	return request({
		url: '/order/orderBuyer/updateBuyerShippingAddress',
		method: 'post',
		data: data
	})
}
// 确认买方已退货
export function confirmReturnItem(data) {
	return request({
		url: '/order/orderSeller/confirmReturnItem',
		method: 'post',
		data: data
	})
}

//关闭非担保订单订单
export function closeOrder(data) {
	return request({
		url: '/order/orderSeller/closeOrder',
		method: 'post',
		data: data
	})
}

//平台介入
export function platformIntervention(data) {
	return request({
		url: '/order/orderBuyer/platformIntervention',
		method: 'post',
		data: data,
		timeout: 1000 * 60
	})
}
//上传举证
export function uploadEvidence(data) {
	return request({
		url: '/order/order/noToken/uploadEvidence',
		method: 'post',
		data: data
	})
}
//历史举证
export function queryPlatformAfterSaleEvidence(data) {
	return request({
		url: '/order/order/noToken/queryPlatformAfterSaleEvidence',
		method: 'post',
		data: data
	})
}

//提醒售后退货
export function urgAfterSaleSentItem(data) {
	return request({
		url: '/order/orderSeller/urgAfterSaleSentItem',
		method: 'post',
		data: data
	})
}
//提醒售后收货
export function urgShipAfterSaleItems(data) {
	return request({
		url: '/order/orderBuyer/urgShipAfterSaleItems',
		method: 'post',
		data: data
	})
}
// 对于仅退款，进行发货拦截
export function interceptionShipment(data) {
	return request({
		url: '/order/orderSeller/interceptionShipment',
		method: 'post',
		data: data,
		timeout: 1000 * 60
	})
}

//查询物流信息
export function queryMapView(data) {
	return request({
		url: '/order/kd100/noToken/queryMapView',
		method: 'post',
		data: data
	})
}
//查询物流信息
export function queryTrackingMapView(data) {
	return request({
		url: '/order/kd100/noToken/queryTrackingMapView',
		method: 'post',
		data: data
	})
}

//交易列表
export function storageJyOrderList(data) {
	return request({
		url: '/order/order/storageOrderList',
		method: 'post',
		data: data
	})
}
//保存仓库订单
export function saveWarehouseOrder(data) {
	return request({
		url: '/order/warehouseOrder/saveWarehouseOrder',
		method: 'post',
		data: data
	})
}
//仓库退款接口
export function refundLeftOrderAmount(data) {
	return request({
		url: '/order/warehouseOrder/refundLeftOrderAmount',
		method: 'post',
		data: data
	})
}
//支付仓库订单金额
export function payWarehouseOrderAmount(data) {
	return request({
		url: '/order/warehouseOrder/payWarehouseOrderAmount',
		method: 'post',
		data: data
	})
}
//支付仓库订单金额
export function querySelfSystemMessage(data) {
	return request({
		url: '/order/order/querySelfSystemMessage',
		method: 'post',
		data: data
	})
}
// 创建卖家寄售购物车
export function createConsignSellCart(data) {
	return request({
		url: '/order/cart/createConsignSellCart',
		method: 'post',
		data
	})
}
// 创建买家寄售购物车
export function createConsignBuyCart(data) {
	return request({
		url: '/order/cart/createConsignBuyCart',
		method: 'post',
		data
	})
}
// 锁定买家寄售购物车
export function lockConsignBuyCart(data) {
	return request({
		url: '/order/cart/lockConsignBuyCart',
		method: 'post',
		data: data
	})
}
// 锁定卖家寄售购物车
export function lockConsignSellCart(data) {
	return request({
		url: '/order/cart/lockConsignSellCart',
		method: 'post',
		data: data
	})
}

// 卖家购物车创建订单
export function saveOrderBySellCart(data) {
	return request({
		url: '/order/cart/saveOrderBySellCart',
		method: 'post',
		data: data
	})
}
// 卖家购物车创建发布
export function savePublishBySellCart(data) {
	return request({
		url: '/order/cart/savePublishBySellCart',
		method: 'post',
		data: data
	})
}
// 买家购物车创建订单
export function saveOrderByBuyCart(data) {
	return request({
		url: '/order/cart/saveOrderByBuyCart',
		method: 'post',
		data: data
	})
}
// 买家购物车创建发布
export function savePublishByBuyCart(data) {
	return request({
		url: '/order/cart/savePublishByBuyCart',
		method: 'post',
		data: data
	})
}


// 解冻卖家寄售购物车
export function thawingConsignSellCart(data) {
	return request({
		url: '/order/cart/thawingConsignSellCart',
		method: 'post',
		data: data
	})
}
// 解冻买家寄售购物车
export function thawingConsignBuyCart(data) {
	return request({
		url: '/order/cart/thawingConsignBuyCart',
		method: 'post',
		data: data
	})
}
// 外模块调用订单详情
export function remoteOrderDetail(data) {
	return request({
		url: '/order/order/remoteOrderDetail',
		method: 'post',
		data: data
	})
}

// 取消卖家购物车
export function cancelSavingSellerOrderCart(data) {
	return request({
		url: '/order/order/cancelSavingSellerOrderCart',
		method: 'post',
		data: data
	})
}

// 取消买家购物车
export function cancelSavingBuyerOrderCart(data) {
	return request({
		url: '/order/order/cancelSavingBuyerOrderCart',
		method: 'post',
		data: data
	})
}
// 从订单列表.订单明细选择订单支付后，找到对应的支付情况
export function choosePaymentType(data) {
	return request({
		url: '/order/order/choosePaymentType',
		method: 'post',
		data: data
	})
}
// 查看订单类系统消息的订单信息
export function queryOrderSystemMessageInfo(data) {
	return request({
		url: '/order/order/queryOrderSystemMessageInfo',
		method: 'post',
		data: data
	})
}
// 查看登陆用户黑名单用户
export function contactBlackList(data) {
	return request({
		url: '/order/ubt/contactBlackList/list',
		method: 'post',
		data
	})
}
// 移除登陆用户黑名单用户
export function contactBlackDelete(data) {
	return request({
		url: '/order/ubt/contactBlackList/delete',
		method: 'post',
		data
	})
}
// 增加登陆用户黑名单用户
export function contactBlackAdd(data) {
	return request({
		url: '/order/ubt/contactBlackList/add',
		method: 'post',
		data
	})
}