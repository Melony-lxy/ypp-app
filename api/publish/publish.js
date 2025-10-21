import request from '@/utils/request'
import upload from '@/utils/upload'

//组装发布订单详情
export function getPublishPackageDetails(data) {
	return request({
		url: '/publish/publish-order/getPublishPackageDetails',
		method: 'post',
		timeout: 1000 * 60,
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

//修改
export function updatePublishPackage(data) {
	return request({
		url: '/publish/publish-order/update',
		method: 'post',
		data: data
	})
}

//我的发布订单页面列表
export function myPublishList(params, ifLogin) {
	return request({
		url: ifLogin ? '/publish/publish-order/page' : '/publish/publish-order/noToken/page',
		method: 'get',
		timeout: 1000 * 60,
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
//下架
export function offShelf(publishOrderId) {
	return request({
		url: `/publish/publish-order/offShelf/${publishOrderId}`,
		method: 'post',
	})
}
//下架
export function offShelfIds(data) {
	return request({
		url: '/publish/publish-order/offShelfIds',
		method: 'post',
		data
	})
}
//删除
export function deleteShelf(publishOrderId) {
	return request({
		url: `/publish/publish-order/delete/${publishOrderId}`,
		method: 'post',
	})
}
//获取发布订单详情
export function gePublishDetail(publishOrderId) {
	return request({
		url: `/publish/publish-order/noToken/${publishOrderId}`,
		method: 'get',
	})
}
//获取多规格发布详情
export function gePublishDetailDgg(publishOrderId) {
	return request({
		url: `/publish/publish-order/noToken/getPublishDetails/${publishOrderId}`,
		method: 'get'
	})
}

//保存发布普通订单
export function saveNormalPublishPackage(data) {
	return request({
		url: '/publish/publish_souvenir_coin_order/save',
		method: 'post',
		data: data
	})
}

//更新发布普通订单
export function updateNormalPublishPackage(data) {
	return request({
		url: '/publish/publish_souvenir_coin_order/update',
		method: 'post',
		data: data
	})
}

export function publishOrderMe(params) {
	return request({
		url: '/publish/publish-order/me/page',
		method: 'get',
		params
	})
}

//纸币：卖盘、买盘、成交盘列表
export function hotspotQuery(data) {
	return request({
		url: '/publish/hotspot/noToken/query',
		method: 'post',
		data: data
	})
}
//金银币：卖盘、买盘、成交盘列表
export function hotspotQuerySouvenir(data) {
	return request({
		url: '/publish/hotspot/noToken/querySouvenir',
		method: 'post',
		data: data
	})
}
//配8同号接口
export function tail8SameNumbers(data) {
	return request({
		url: '/publish/agg/tail8SameNumbers',
		method: 'post',
		data: data
	})
}

// 根据ChatId查找userId
export function getUserIdByChatId(data) {
	return request({
		url: '/ruoyi-chat/platform/noToken/getUserIdByChatId',
		method: 'post',
		data: data
	})
}

export function batchImport(params) {
	return request({
		url: '/publish/batch/import',
		method: 'post',
		params
	})
}

export function uploadDraft(params) {
	return request({
		url: '/publish/batch/uploadDraft',
		method: 'post',
		params
	})
}

//发布求购
export function savePurchaseOrder(data) {
	return request({
		url: '/publish/purchase-order/save',
		method: 'post',
		data: data
	})
}

export function goldcoinYears(data) {
	return request({
		url: '/publish/publish/goldcoin/years',
		method: 'post',
		data
	})
}

export function goldCoinCategory(data) {
	return request({
		url: `/publish/publish/goldcoin/goldCoinCategory?year=${data.year}`,
		method: 'post',
		data
	})
}
export function commonGoldCoinCategory(data) {
	return request({
		url: `/publish/publish/commoncoins/goldCoinCategory?year=${data.year}`,
		method: 'post',
		data
	})
}
//封装类型
export function goldCoinPackageType(data) {
	return request({
		url: `/publish/publish/goldcoin/goldCoinPackageType`,
		method: 'post',
		data
	})
}

//求购列表, 首页和我的店铺在用
export function getPurchaseOrderList(params, ifLogin) {
	return request({
		url: ifLogin ? '/publish/purchase-order/page' : '/publish/purchase-order/noToken/page',
		method: 'get',
		params
	})
}

//求购订单明细
export function getPurchaseDetail(publishOrderId) {
	return request({
		url: `/publish/purchase-order/noToken/${publishOrderId}`,
		method: 'get',
		timeout: 1000 * 60,
	})
}

export function purchaseOrderPage(params) {
	return request({
		url: `/publish/purchase-order/me/page`,
		method: 'get',
		params,
		timeout: 1000 * 60,
	})
}
//下架
// /off-shelf-order/noToken/me/page/{userId}
export function getOffShelfList(params) {
	return request({
		url: `/publish/off-shelf-order/me/page/${params.userId}`,
		method: 'get',
		params
	})
}

//保存求购订单
export function purchaseOrderSave(data) {
	return request({
		url: `/order/order/savePurchaseOrder`,
		method: 'post',
		data
	})
}

//热点详情
export function hotView(params) {
	return request({
		url: `/publish/hotspot/noToken/hotView`,
		method: 'post',
		params
	})
}
//首页热点列表
export function getHotList(data) {
	return request({
		url: `/publish/hotspot/noToken/hotList2`,
		method: 'post',
		data
	})
}
//热点价格
export function getHotPrice(params) {
	return request({
		url: `/publish/hotspot/noToken/hotPrice`,
		method: 'post',
		params,
		productType: null
	})
}

//添加用户热点标签
export function addUserHotTag(params, data) {
	return request({
		url: `/publish/hotspot/addUserHotTag`,
		method: 'post',
		params,
		data
	})
}

//获取用户热点标签
export function getUserHotTag(params, ifLogin) {
	let url = '';
	if (!ifLogin) {
		url = '/publish/hotspot/noToken/userHotTag';
	} else {
		url = '/publish/hotspot/userHotTag';
	}
	return request({
		url: url,
		method: 'post',
		params
	})
}

//删除用户热点标签
export function delUserHotTag(params, data) {
	return request({
		url: `/publish/hotspot/delUserHotTag`,
		method: 'post',
		params,
		data
	})
}
export function getPublishSouvenirCoinOrderDetails(data) {
	return request({
		url: `/publish/bookNoteNumber/bookNoteNumberInfoDetail`,
		method: 'post',
		data
	})
}

export function queryCacheCityAndProvince(userId) {
	return request({
		url: `/publish/user-behavior-tracing/noToken/queryCacheCityAndProvince/${userId}`,
		method: 'get'
	})
}

export function getRealTimeInfo(data) {
	return request({
		url: '/publish/news/noToken/info',
		method: 'post',
		data
	})
}

//大盘求购订单列表 - 全部或者店铺
export function grailPage(params) {
	return request({
		url: `/publish/purchase-order/noToken/grailPage`,
		method: 'get',
		params
	})
}

export function purchaseOrderList(params) {
	return request({
		url: `/publish/purchase-order/noToken/page`,
		method: 'get',
		params
	})
}

export function getOffShelfGrailPage(params) {
	return request({
		url: `/publish/off-shelf-order/me/grailPage/${params.userId}`,
		method: 'get',
		params
	})
}
// 大盘出售订单列表 - 全部或者店铺
export function salesGrailPage(params) {
	return request({
		url: `/publish/publish-order/noToken/grailPage`,
		method: 'get',
		params
	})
}


//一级页面列表
export function getClosedDay(data) {
	return request({
		url: '/publish/grail/noToken/closedDay',
		method: 'post',
		data
	})
}
//二级页面列表
export function getClosedDayDetail(data) {
	return request({
		url: '/publish/grail/noToken/closedDayDetail',
		method: 'post',
		data
	})
}
//二级页面成交列表
export function getCjRecords(data) {
	return request({
		url: '/publish/grail/noToken/records',
		method: 'post',
		data
	})
}
//获取分类
export function getCategory(data) {
	return request({
		url: '/publish/grail/noToken/category',
		method: 'post',
		data
	})
}
//三级页面列表
export function getGrailPublishList(data) {
	return request({
		url: '/publish/grail/noToken/grailPublishList',
		method: 'post',
		data
	})
}


//是否可以进入寄售仓库
export function grailConsignShow() {
	return request({
		url: '/publish/grailConsign/isShow',
		method: 'post'
	})
}
//一级页面列表筛选条件
export function categoryNames2() {
	return request({
		url: '/publish/grailConsign/noToken/categoryNames2',
		method: 'post'
	})
}
//一级页面列表
export function getConsignClosedDay(params) {
	return request({
		url: '/publish/grailConsign/noToken/closedDay2',
		method: 'post',
		params
	})
}
//二级页面列表
export function getConsignClosedDayDetail(data) {
	return request({
		url: '/publish/grailConsign/noToken/closedDayDetail',
		method: 'post',
		data
	})
}
//获取内容
export function consignContent(params) {
	return request({
		url: '/publish/grailConsign/noToken/consignContent',
		method: 'post',
		params
	})
}
//二级页面成交列表
export function getConsignCjRecords(data) {
	return request({
		url: '/publish/grailConsign/noToken/records',
		method: 'post',
		data
	})
}
//寄售发布求购
export function consignPurchasePublish(data) {
	return request({
		url: '/publish/grailConsign/consignPurchasePublish',
		method: 'post',
		data
	})
}
//寄售发布出售
export function consignSalePublish(data) {
	return request({
		url: '/publish/grailConsign/consignSalePublish',
		method: 'post',
		data
	})
}
//获取分类
export function getConsignCategory(data) {
	return request({
		url: '/publish/grailConsign/noToken/consignCategory2',
		method: 'post',
		data
	})
}
//获取分类3
export function consignCategory3() {
	return request({
		url: '/publish/grailConsign/noToken/consignCategory3',
		method: 'post'
	})
}
//获取小分类
export function getCategory2(params) {
	return request({
		url: '/publish/grailConsign/noToken/category2',
		method: 'post',
		params
	})
}
//三级页面列表
export function getConsignGrailPublishList(data) {
	return request({
		url: '/publish/grailConsign/noToken/consignPublishList',
		method: 'post',
		data
	})
}
//我的寄售仓库
export function getInventoryList() {
	return request({
		url: '/publish/inventory/my',
		method: 'get'
	})
}
//查看库存
export function queryUserFloatStock(params) {
	return request({
		url: '/publish/inventory/queryUserFloatStock',
		method: 'post',
		params
	})
}
//寄售仓库详情
export function consignDetail(params) {
	return request({
		url: '/publish/inventory/consignDetail',
		method: 'get',
		params
	})
}
//寄售仓库-记录-入库记录
export function consignRecordIn() {
	return request({
		url: '/publish/inventory/consignRecordIn',
		method: 'get'
	})
}
//寄售仓库-记录-提货记录
export function consignRecordOut() {
	return request({
		url: '/publish/inventory/consignRecordOut',
		method: 'get'
	})
}
//入库详情
export function inDetail(params) {
	return request({
		url: '/publish/inventory/inDetail',
		method: 'get',
		params
	})
}
//出库详情
export function outDetail(params) {
	return request({
		url: '/publish/inventory/outDetail',
		method: 'get',
		params
	})
}
//添加寄售入口-获取分类信息
export function consign() {
	return request({
		url: '/publish/inventory/consign',
		method: 'get'
	})
}
//寄售-添加入库-下一步
export function consignNextStep(data) {
	return request({
		url: '/publish/inventory/consignNextStep',
		method: 'post',
		data
	})
}
//点击：立即支付
export function consign2Pay(data) {
	return request({
		url: '/publish/inventory/consign2Pay',
		method: 'post',
		data
	})
}
//取消寄售发货
export function cancelConsignDelivery(params) {
	return request({
		url: '/publish/inventory/cancelConsignDelivery',
		method: 'get',
		params
	})
}
//取消提货
export function cancelPickup(params) {
	return request({
		url: '/publish/inventory/cancelPickup',
		method: 'post',
		params
	})
}
//修改地址
export function updatePickupAddress(data) {
	return request({
		url: '/publish/inventory/updatePickupAddress',
		method: 'post',
		data
	})
}
//寄售发货填物流单号
export function consignDelivery(data) {
	return request({
		url: '/publish/inventory/consignDelivery',
		method: 'post',
		data
	})
}
//寄售仓库-记录-退货确认收货
export function confirmReturnDelivery(params) {
	return request({
		url: '/publish/inventory/confirmReturnDelivery',
		method: 'post',
		params
	})
}

//审批列表：approveStatus>50(待发货),进入审核列表
export function approveList(params) {
	return request({
		url: '/publish/consignManager/approveList',
		method: 'post',
		params
	})
}
//审批/审核详情
export function approveDetail(params) {
	return request({
		url: '/publish/consignManager/approveDetail',
		method: 'post',
		params
	})
}
//审核列表
export function auditList(params) {
	return request({
		url: '/publish/consignManager/auditList',
		method: 'post',
		params
	})
}
//开始审批
export function beginApprove(params) {
	return request({
		url: '/publish/consignManager/beginApprove',
		method: 'post',
		params
	})
}
//提交审批
export function approveSubmit(data) {
	return request({
		url: '/publish/consignManager/approveSubmit',
		method: 'post',
		data
	})
}
//重新审批
export function renewApprove(data) {
	return request({
		url: '/publish/consignManager/renewApprove',
		method: 'post',
		data
	})
}
//退货发货提交
export function returnDeliverySubmit(data) {
	return request({
		url: '/publish/consignManager/returnDeliverySubmit',
		method: 'post',
		data
	})
}
//audit同意
export function auditAgree(data) {
	return request({
		url: '/publish/consignManager/auditAgree',
		method: 'post',
		data
	})
}
//audit拒绝
export function auditRefuse(data) {
	return request({
		url: '/publish/consignManager/auditRefuse',
		method: 'post',
		data
	})
}
//提货-----------------------------------------------------------------
// 去提货
export function toPickup(params) {
	return request({
		url: '/publish/inventory/toPickup',
		method: 'post',
		params
	})
}
// 提货
export function pickup(data) {
	return request({
		url: '/publish/inventory/pickup',
		method: 'post',
		data
	})
}
// 提货完成
export function pickupComplete(params) {
	return request({
		url: '/publish/inventory/pickupComplete',
		method: 'post',
		params
	})
}

// approveList列表
export function pickupApproveList(params) {
	return request({
		url: '/publish/consignManager/pickupApproveList',
		method: 'post',
		params
	})
}

// pickupAuditList列表
export function pickupAuditList(params) {
	return request({
		url: '/publish/consignManager/pickupAuditList',
		method: 'post',
		params
	})
}

// 提货审批详情
export function pickupApproveDetail(params) {
	return request({
		url: '/publish/consignManager/pickupApproveDetail',
		method: 'post',
		params
	})
}

//开始审批
export function pickupBeginApprove(params) {
	return request({
		url: '/publish/consignManager/pickupBeginApprove',
		method: 'post',
		params
	})
}
//提交审批
export function pickupApproveSubmit(data) {
	return request({
		url: '/publish/consignManager/pickupApproveSubmit',
		method: 'post',
		data
	})
}
//重新审批
export function pickupRenewApprove(data) {
	return request({
		url: '/publish/consignManager/pickupRenewApprove',
		method: 'post',
		data
	})
}

// 去发货
export function pickupToDelivery(params) {
	return request({
		url: '/publish/consignManager/pickupToDelivery',
		method: 'post',
		params
	})
}

//提货发货提交
export function pickupDeliverySubmit(data) {
	return request({
		url: '/publish/consignManager/pickupDeliverySubmit',
		method: 'post',
		data
	})
}
//同意出库
export function pickupAuditAgree(data) {
	return request({
		url: '/publish/consignManager/pickupAuditAgree',
		method: 'post',
		data
	})
}
//拒绝出库
export function pickupAuditRefuse(data) {
	return request({
		url: '/publish/consignManager/pickupAuditRefuse',
		method: 'post',
		data
	})
}

//判断是否登陆
export function hasLogin() {
	return request({
		url: '/publish/inventory/hasLogin',
		method: 'post'
	})
}
//重设密码
export function resetPassword(params) {
	return request({
		url: '/publish/inventory/resetPassword',
		method: 'post',
		params
	})
}
//新设密码
export function setPassword(params) {
	return request({
		url: '/publish/inventory/setPassword',
		method: 'post',
		params
	})
}
//登陆
export function consignLogin(params) {
	return request({
		url: '/publish/inventory/consignLogin',
		method: 'post',
		params
	})
}
//刷新寄售登录，延时2h
export function refreshConsignLogin() {
	return request({
		url: '/publish/inventory/refreshConsignLogin',
		method: 'post'
	})
}
//选择支付类型
export function choosePaymentType(data) {
	return request({
		url: '/publish/publish_souvenir_coin_order/choosePaymentType',
		method: 'post',
		data
	})
}