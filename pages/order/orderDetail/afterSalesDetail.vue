<!-- 售后中详情 -->
<template>
  <view class="container">
    <!-- custom-nav-bar -->
    <custom-nav-bar>
      <template v-if="dataInfo">{{ getTitle }}</template>
    </custom-nav-bar>

    <!-- view-body -->
    <view class="view-body" v-if="dataInfo">
      <StepAfterSale 
	    v-if="dataInfo.afterSaleDetailVO.afterSaleCode" 
		:data="dataInfo.afterSaleDetailVO" 
		:pageType="pageType" 
		:reBackMapMReason="reBackMapMReason" 
		:finishTime="dataInfo.finishTime"
		:orderStatus="orderStatus" />

      <view class="card-section" :class="orderSource === '001' && 'calendar-bind'">
        <view class="pro-info" v-if="orderSource === '001'">商品名称：{{ dataInfo.productName }}</view>
        <view class="control-box">
          <!-- 已选冠号列表 -->
          <SelectedCrownNumberList v-if="orderSource === '001'" :data="dataInfo.crownNumbers" />

          <!-- 发布订单-->
          <block v-if="orderSource === '002' || orderSource === '003'">
            <view class="publish-pro-info" @click="goToPublishDetail">
              <view class="img-box">
                <!-- @tap.stop="previewImage(0, imageList)" -->
                <image class="img" :src="imageList[0]" mode="aspectFit"></image>
              </view>
              <view class="right-info">
                <view class="title flex-item">{{ dataInfo.productName }}<uni-icons type="right" size="16"
                    color="#ABABAB" />
                </view>
                <view class="desc">{{ dataInfo.descriptionDetails }}</view>
                <view class="price ver-mid">
					<view><text class="unit">¥</text><text class="value">{{ dataInfo.totalPrice }}</text></view>
					<view><button class="detail-btn" @click.stop="goOrderDetail">订单详情</button></view>
                </view>
              </view>
            </view>
          </block>
		   <block v-if="orderSource === '004'">
		     <view class="publish-pro-info" @click="goToPurchaseDetail">
		       <view class="img-box">
		         <image class="img" :src="getMoneyImgUrl(dataInfo.productCategoryId, dataInfo.goldCoinSpecList)" mode="aspectFit"></image>
		       </view>
		       <view class="right-info">
		         <view class="title flex-item">{{ dataInfo.productName }}<uni-icons type="right" size="16" color="#ABABAB" />
		         </view>
		         <view class="desc">{{ dataInfo.descriptionDetails }}</view>
				 <view class="price ver-mid">
				 	<view><text class="unit">¥</text><text class="value">{{ dataInfo.totalPrice }}</text></view>
				 	<view><button class="detail-btn" @click.stop="goOrderDetail">订单详情</button></view>
				 </view>
		       </view>
		     </view>
		   </block> 
		   <block v-if="orderSource === '005' || orderSource === '006'">
		     <view class="publish-pro-info" @click="goToPublishDetail">
		       <view class="img-box">
		         <image class="img" :src="imageList[0]" mode="aspectFit"></image>
		       </view>
		       <view class="right-info">
		         <view class="title flex-item">{{ dataInfo.productName }}<uni-icons type="right" size="16" color="#ABABAB" />
		         </view>
		   		 <view class="desc">{{ `${JSON.parse(dataInfo.labelInfos).tagName}、${JSON.parse(dataInfo.labelInfos).spec}` }}</view>
		         <view class="desc" v-if="dataInfo.descriptionDetails">{{ dataInfo.descriptionDetails }}</view>
		         <view class="price ver-mid">
		         	<view><text class="unit">¥</text><text class="value">{{ dataInfo.totalPrice }}</text></view>
		         	<view><button class="detail-btn" @click.stop="goOrderDetail">订单详情</button></view>
		         </view>
		       </view>
		     </view>
		   </block> 
          <!-- order-info-box start -->
          <view class="order-info-box">
            <block v-if="pageType == 1 || orderStatus === 99008">
              <view class="order-item">
                <label>退款原因:</label>
                <view class="value"><text class="color_deep">{{ afterSaleDetailVO.afterSaleReasonDesc }}</text></view>
              </view>
			  <view v-if="reBackMapMReason" style="text-align: right; color: #BF7D2B; font-size: 26rpx;">
				{{ reBackMapMReason.msg1 }}
			  </view>
              <view v-if="afterSaleDetailVO.otherReasonDesc" style="text-align: right; color: #ABABAB;">{{
                afterSaleDetailVO.otherReasonDesc }}</view>
              <view class="order-item" style="padding-bottom: 0;" v-if="afterSaleDetailVO.submitAfterReasonPictUrls.length">
                <label style="color: #ABABAB;">退款上传图片</label>
              </view>
              <view class="imageListBox">
                <view v-for="(image, i) in afterSaleDetailVO.submitAfterReasonPictUrls" class="image-item">
                  <image class="uni-uploader__img" :src="image"
                    @tap="previewImage(i, afterSaleDetailVO.submitAfterReasonPictUrls)" mode="aspectFit"
                    :data-src="image">
                  </image>
                </view>
              </view>
       
            </block>
            <view class="order-item">
              <label>订单编号:</label>
              <view class="value">{{ orderCode }} | <text class="color_deep" @click="copyClipboar(orderCode)">复制</text>
              </view>
            </view>
			<view class="order-item" v-if="pageType == 1 && (afterSaleDetailVO.refundTrackingNumbers || afterSaleDetailVO.rejectTrackingNumbers)">
			  <label>退货物流单号:</label>
			  <view class="value">
			    {{ afterSaleDetailVO.refundTrackingNumbers || afterSaleDetailVO.rejectTrackingNumbers }} | 
			    <text class="color_deep" @click="copyClipboar(afterSaleDetailVO.refundTrackingNumbers)">复制</text>
			  </view>
			</view>
            <view class="order-item">
              <label>申请时间:</label>
              <view class="value">{{ afterSaleDetailVO.createTime }}</view>
            </view>
			<block v-if="pageType == 1 || orderStatus === 99008">
				<view class="order-item">
				    <label>申请退款金额:</label>
				    <view class="value price">¥{{ afterSaleDetailVO.refundAmt }}</view>
				  </view>
				  <template v-if="reBackMapMReason">
					  <view class="order-item">
						<label>{{ reBackMapMReason.marginTitle }}</label>
						<view class="value price">{{ reBackMapMReason.marginAmount }}</view>
					  </view>
					  <view v-if="reBackMapMReason.msg2 " style="text-align: right; color: #ABABAB; font-size: 26rpx;">{{ reBackMapMReason.msg2 || '' }}</view>
					  <view style="color:#ABABAB; font-size: 26rpx;" v-if="afterSaleDetailVO.afterSaleReasonId == 23 || afterSaleDetailVO.afterSaleReasonId == 14">
						  *当前商品为保证金交易，其中部分货款<text style="color:#FF5500">（共{{ dataInfo.marginAmount
						      }}元）</text>为商品交易的保证金，也将原路返还至您的账户。
					  </view>
				  </template>
			</block>

          </view>
        </view>
        <!-- order-info-box END -->
      </view>
      <!-- 相关议价格记录  -->
      <RelatedBargainingRecords v-if="orderSource === '001'" :data="dataInfo.bargainOrderRecordVO"
        :pageType="pageType" />
    </view>
    <!-- <view class="empty-space"></view> -->
    <view class="fixed-bottom" @touchmove.prevent>
      <view class="inner-section" v-if="dataInfo">
        <button class="contact-btn" open-type="contact"
          @click="contactFn()">
          <image src="/static/images/order/contact.png"></image>联系
        </button>
        <button class="contact-btn"
          @click="makePhoneCall((pageType == 1) ? dataInfo.sellerUserPhone : dataInfo.buyerUserPhone)">
          <image src="/static/images/order/phone-gray.png"></image>
          电话
        </button>
        <!-- 买家 -->
		
        <block v-if="pageType == 1">
          <!-- 买家售后 -->
          <view class="right-info">
            <view class="btn-group">
              <!-- 等待卖家处理 -->
              <block v-if="(orderStatus === 99001)">
				<button class="btn" @click="platformInterventionHandle">平台介入</button>
                <button class="btn btn-confirm" @click="cancelApplyPopDom.open()">撤销申请</button>
              </block>
              <!-- 卖家已拒绝您的申请 -->
              <block v-if="orderStatus === 99002">
				<button
				  v-if="afterSaleDetailVO.rejectTrackingCompany" 
				  @click="viewLogisticsTrail(afterSaleDetailVO.rejectTrackingNumbers, afterSaleDetailVO.rejectTrackingCompany, 2)" 
				  class="btn">查看物流</button>
                <button class="btn" @click="platformInterventionHandle">平台介入</button>
                <button v-if="afterSaleDetailVO.afterSaleReasonId === 23" class="btn" @tap="applyAfterSales(orderSource, dataInfo, true)">更新售后</button>
                <button class="btn btn-confirm" @click="cancelApplyPopDom.open()">撤销申请</button>
              </block>
              <!-- 拦截中 -->
             <block v-if="orderStatus === 99003">
                <button class="btn btn-confirm" @click="platformInterventionHandle">平台介入</button>
              </block>
              <!-- 商家已同意您的售后申请 -->
              <block v-if="orderStatus === 99004">
				<button class="btn" @click="platformInterventionHandle">平台介入</button>
                <navigator style="display: inline-block;" :url="`/pages/order/deliverGoods/index?orderCode=${dataInfo.orderCode}&pageType=1`">
                  <button class="btn btn-confirm">去退货</button>
                </navigator>
              </block>
			  
			  <!-- 平台介入中 -->
			  <block v-if="orderStatus === 99008">
				<template v-if="!afterSaleDetailVO.dealWithResult">
					<button class="btn" @click="goAdduceEvidence(afterSaleDetailVO)">去举证</button>
					<button class="btn btn-confirm" @click="cancelApplyPopDom.open()">撤销申请</button>
				</template>
				<template v-else><button class="btn btn-confirm" @click="cancelApplyPopDom.open()">关闭申请</button></template>
			  </block>
			  <!-- 退货待处理 -->
			  <block v-if="orderStatus === 99005">
				<button class="btn" @click="platformInterventionHandle">平台介入</button>
				<button
				    v-if="afterSaleDetailVO.refundTrackingCompany" 
				    @click="viewLogisticsTrail(afterSaleDetailVO.refundTrackingNumbers, afterSaleDetailVO.refundTrackingCompany, 3)" 
				    class="btn">查看物流</button>
			  	<button class="btn btn-confirm" @click="urgShipAfterSaleItemsHandle">提醒收货</button>
			  </block>
			  <!-- 卖家已拒收了您发的商品  -->
			  <block v-if="(orderStatus === 99006)">
			  	<button class="btn btn-confirm" @click="platformInterventionHandle">平台介入</button>
			  </block>
            </view>
          </view>
          <!-- 买家售后END -->
        </block>
		<!-- <button class="btn btn-confirm" @click="cancelApplyPopDom.open()">测试撤销申请</button> -->
        <!-- 卖家 -->
        <block v-if="pageType == 2">
          <view class="right-info">
            <view class="btn-group">
              <!-- 等待卖家处理 || 卖家已拒绝您的申请 -->
              <block v-if="(orderStatus === 99001)">
                <!-- <button class="btn btn-confirm">处理售后</button> -->
                <button class="btn" @click="refuseDom.openPop(afterSaleDetailVO)">拒绝</button>
                <button class="btn btn-confirm" @click="afterSalesSecond(afterSaleDetailVO)">同意</button>
              </block>
			  
			  <block v-if="orderStatus === 99002">
				  <button
				    v-if="afterSaleDetailVO.rejectTrackingCompany" 
				    @click="viewLogisticsTrail(afterSaleDetailVO.rejectTrackingNumbers, afterSaleDetailVO.rejectTrackingCompany, 2)" 
				    class="btn btn-confirm">查看物流</button>
			  </block>
              <!-- 拦截中（仅退款） -->
              <block v-if="(orderStatus === 99003)">
                <button class="btn btn-confirm" @click="interceptionShipmentPop.open()">确认收货同意退款</button>
              </block>
              <!-- 待收货(退货退款) -->
              <block v-if="(orderStatus === 99005)">
				<button
				  v-if="afterSaleDetailVO.refundTrackingCompany" 
				  @click="viewLogisticsTrail(afterSaleDetailVO.refundTrackingNumbers, afterSaleDetailVO.refundTrackingCompany, 3)" 
				  class="btn small" style="margin-left: 0;">查看物流</button>
                <button class="btn small" @click="refuseDom.openPop(afterSaleDetailVO, 1)">拒收</button>
                <button class="btn btn-confirm small" style="padding: 0 20rpx;" @click="afterSalesConfirmPop.open()">确认收货同意退款</button>
              </block>
              <!-- 待买家退货 -->
              <block v-if="(orderStatus === 99004)">
                <button class="btn btn-confirm" @click="urgAfterSaleSentItemHandle(afterSaleDetailVO)">提醒退货</button>
              </block>
			  <!-- 退货已拒绝 -->
			  <block v-if="(orderStatus === 99006)">
			    <button class="btn btn-confirm" @click="afterSalesConfirmPop.open()">确认收货同意退款</button>
			  </block>
			  <!-- 平台介入中 -->
			  <block v-if="orderStatus === 99008">
			  	 <button class="btn" v-if="dataInfo.orderStatusDesc === '平台介入中'" @click="goAdduceEvidence(afterSaleDetailVO)">去举证</button>
			  	 <button v-if="afterSaleDetailVO.platformScenario === '002' || afterSaleDetailVO.platformScenario === '001'" class="btn btn-confirm" @click="afterSalesSecond(afterSaleDetailVO)">同意售后</button>
				 <button v-if="afterSaleDetailVO.platformScenario === '006'" class="btn btn-confirm" @click="afterSalesConfirmPop.open()">确认收货同意退款</button>
			  </block>
            </view>
          </view>
          <!-- 买家售后END -->
        </block>
      </view>
    </view>

    <!-- 同意退货退款 -->
    <AgreeRefundPop v-if="showAgreePop" @closePop="showAgreePop = false" ref="agreeRefundDom" @callBack="goToList(2)" />
    <!-- 拒绝 -->
    <Refuse ref="refuseDom" @callBack="goToList(2)" />
    <!-- 选择售后类型pop -->
    <SelectAfterSalesTypePop ref="selectAfterSalesDom" v-if="isShowAfterSales" @callBack="goToList(1)"
      @closePop="isShowAfterSales = false" />
    <!-- 请选择当前物品状态 -->
    <SelectGoodsStatus ref="selectGoodsStatusDom" @callBack="goToList(2)" />
    <!-- 撤销申请pop -->
    <custom-confirm ref="cancelApplyPopDom" title="撤销申请" @sumitEvent="confirmCallBackHandle">
      请确保您的货品已收到或与对方协商一致，您确定要撤销本次操作吗？
    </custom-confirm>
	<!-- 售后确认pop -->
	<custom-confirm ref="afterSalesConfirmPop" title="售后确认" @sumitEvent="submitReturnItem">
	  请确保您的货品已收到或与对方协商一致，您确定要同意本次售后操作吗？
	</custom-confirm>
	
	<custom-confirm ref="interceptionShipmentPop" title="售后确认" @sumitEvent="interceptionShipmentHanle">
	  请确保您的货品已收到或与对方协商一致，您确定要同意本次售后操作吗？
	</custom-confirm>
	
	<!-- 同意pop -->
<!-- 	<custom-confirm ref="agreeConfirmPop" title="售后确认" @sumitEvent="confirmAfterSalesHandle">
	  请确保您的货品已收到或与对方协商一致，您确定要同意本次售后操作吗？
	</custom-confirm> -->
	
	<!-- 同意pop -->
	<custom-confirm ref="agreeConfirmPop" title="同意售后" @sumitEvent="agreeSetting">
	  <view class="reason-box">
		  <view class="cell-row">
			 <view class="label-left">售后原因</view>
			 <view class="value-right">{{ afterSaleDetailVO.afterSaleReasonDesc }}</view>
		  </view>
		  <view class="cell-row" v-if="reBackMapMReason">
		  	  <view class="label-left">{{ reBackMapMReason.marginTitle }}</view>
		  	  <view class="value-right">{{ reBackMapMReason.marginAmount }}</view>
		  </view>
		  <view class="cell-row">
		  	  <view class="label-left">退款金额:</view>
		  	  <view class="value-right"><text class="org-color">¥{{ afterSaleDetailVO.refundAmt }}</text></view>
		  </view>
		  <view class="margin-tip" v-if="reBackMapMReason">{{ reBackMapMReason.msg1 }}</view>
	  </view>
	  <view class="second-confirm">是否确定同意该订单售后？</view>
	  <!-- 请确保您的货品已收到或与对方协商一致，您确定要同意本次售后操作吗？ -->
	</custom-confirm>
  </view>
</template>

<script setup>
import { getBuyerOrderDetail, getSellerOrderDetail } from '@/api/order/order.js'
import { confirmAfterSales, cancelAfterSales, confirmReturnItem, urgShipAfterSaleItems, urgAfterSaleSentItem, platformIntervention, interceptionShipment } from '@/api/order/order.js'
import { onLoad, onUnload } from "@dcloudio/uni-app"
import SelectedCrownNumberList from '../components/SelectedCrownNumberList.vue'
import RelatedBargainingRecords from '../components/RelatedBargainingRecords.vue'
import StepAfterSale from '../components/StepAfterSale.vue'
import AgreeRefundPop from '../components/AgreeRefundPop.vue'
import Refuse from '../components/Refuse.vue'
import PayPop from '@/components/payPop/PayPop.vue'
import SelectGoodsStatus from '../components/SelectGoodsStatus.vue'
import SelectAfterSalesTypePop from '../components/SelectAfterSalesTypePop/Index.vue'
import { createChatEvent, getPublishPackageItemDTOList, deepCopy, getMoneyImgUrl } from '@/utils/common.js'
import { getReasonMapBuyer, getReasonMapSeller } from '@/utils/reason.js'
import { computed, reactive, ref, nextTick } from 'vue'
const orderStatus = ref('')
const pageType = ref(1) //1：我买到的 2:我卖出的
const orderSource = ref('001') // 001 议价订单 002 发布订单
const orderCode = ref('')
const refuseDom = ref(null)
const dataInfo = ref(null)
const interceptionShipmentPop = ref(null)
const afterSalesConfirmPop = ref(null)
const imageList = ref([])
const reBackMapMReason = ref(null)

const afterSaleDetailVO = ref(null) //售后Obj

//售后 跳回列表售后
const goToList = (type, msg = '操作成功', currentTabStatus = 99) => {
  uni.showToast({
    title: msg,
    duration: 2000
  })
  const url = (type == 1) ? `/pages/order/myBought/index?currentTabStatus=${currentTabStatus}` : `/pages/order/mySold/index?currentTabStatus=${currentTabStatus}`
  setTimeout(() => {
	uni.redirectTo({ url })
  }, 300)
}

const makePhoneCall = async (phoneNumber) => {
  uni.makePhoneCall({
    phoneNumber, // 电话号码
    success: function () {},
    fail: function () {}
  })
}

const getTitle = computed(() => {
  return pageType.value === 1 ? '售后详情' : '处理售后'
})

//查看物流
const viewLogisticsTrail = (trackingNumber, trackingCompany, trackingType) => {
  const url = `/pages/order/orderDetail/logisticsTrail?orderCode=${orderCode.value}&trackingNumbers=${trackingNumber}&trackingCompany=${trackingCompany}&trackingType=${trackingType}`
  uni.navigateTo({ url })
}

// 复制
const copyClipboar = async (value) => {
  uni.setClipboardData({
    data: value,
    success: function () {
      // console.log('success')
    }
  })
}
//售后拒绝
 // refuseType 1: 拒绝  2: 拒收
const openRefusePop = (afterSaleInfoVO, refuseType = 1) => {
  refuseDom.value.openPop(afterSaleInfoVO, refuseType)
}
//售后提醒退货
const urgAfterSaleSentItemHandle = async(_VO) => {
   uni.showLoading({ title: '', mask: true })
   const res = await urgAfterSaleSentItem({ afterSaleCode: _VO.afterSaleCode })
   if(res.code !== 200) return
   uni.showToast({
   	title: '提醒成功',
   	duration: 2000,
   	icon:"none"
   })
}

const goOrderDetail = () => {
  uni.navigateTo({
  	url: `/pages/order/orderDetail/index?orderStatus=${orderStatus.value}&orderCode=${orderCode.value}&pageType=${pageType.value}`
  })
}
//售后同意二次确认pop 
const afterSalesSecond = () => {
	agreeConfirmPop.value.open()
	// clickItemObj.value = itemRow
	// const _afterSaleVO = itemRow.afterSaleInfoVO
	// _afterSaleInfoVO.value = _afterSaleVO
	// if(itemRow.needMargin) {
	//   const reBackReasonMapSeller = getReasonMapSeller(itemRow.marginAmount, itemRow.violationRecord)
	//   reBackMapMReason.value =  reBackReasonMapSeller[_afterSaleVO.afterSaleReasonId]
	// }	
}
//售后同意
const agreeRefundDom = ref(null)
const agreeConfirmPop = ref(null)
const showAgreePop = ref(false)
const selectGoodsStatusDom = ref(false)
const agreeSetting = async () => {
  const { afterSaleCode, afterSaleTypeId, afterSaleReasonId } = afterSaleDetailVO.value
  // 退货退款
  if (afterSaleTypeId === 1) {
    showAgreePop.value = true
    nextTick(() => {
      agreeRefundDom.value.openPop(afterSaleCode)
    })
    return
  }
  //仅退款
  if (afterSaleReasonId === 21) { //仅退款[未收到货]
    selectGoodsStatusDom.value.openPop(afterSaleCode)
  } else { // 直接同意[仅退款和商家协商一致]
    // agreeConfirmPop.value.open()
	confirmAfterSalesHandle()
  }
}
// 直接同意[仅退款和商家协商一致]
const confirmAfterSalesHandle = async() => {
	const { afterSaleCode } = afterSaleDetailVO.value
    const params = {
      isAgree: 1, //0表示拒绝 1表示同意
      afterSaleCode
    }
	uni.showLoading({ title: '', mask: true })
    const res = await confirmAfterSales(params)
    if (res.code !== 200) return
    goToList(2)	
}
//售后撤销申请
const cancelApplyPopDom = ref(null)
const confirmCallBackHandle = async () => {
  uni.showLoading({ title: '', mask: true })
  const res = await cancelAfterSales({ afterSaleCode: afterSaleDetailVO.value.afterSaleCode })
  if (res.code !== 200) return
  cancelApplyPopDom.value.close()
  goToList(1, '已撤销申请')
}

// 提醒售后收货
const urgShipAfterSaleItemsHandle = async (_VO) => {
  uni.showLoading({ title: '', mask: true })
  const res = await urgShipAfterSaleItems({ afterSaleCode: afterSaleDetailVO.value.afterSaleCode})
  uni.showToast({
  	title: '提醒成功',
  	duration: 2000
  })
}

//确认收货同意退款 提交
const submitReturnItem = async() => {
    const params = {
	  afterSaleCode: afterSaleDetailVO.value.afterSaleCode,
	  isAccept: 1,
	}
	uni.showLoading({ title: '', mask: true })
  	const res = await confirmReturnItem(params)
	if(res.code !== 200) return
	uni.hideLoading()
	goToList(2)
}

// 仅退款中->未发货->已发货 ->确认收货同意退款
const interceptionShipmentHanle = async(_VO) => {
  uni.showLoading({ title: '', mask: true })
  const res = await interceptionShipment({ afterSaleCode: afterSaleDetailVO.value.afterSaleCode })
  if(res.code !== 200) return
  goToList(2)
}

//平台介入
const platformInterventionHandle = async() => {
  uni.showLoading({ title: '', mask: true })
  const res = await platformIntervention({ afterSaleCode: afterSaleDetailVO.value.afterSaleCode })
  if(res.code !== 200) return
  goToList(1, '平台介入成功')
}

//举证
const goAdduceEvidence = (_o, isHistory = false) => {
  const url = isHistory ? `/pages/order/adduceEvidence/history?platformAfterSalesCode=${_o.platformAfterSalesCode}`
						: `/pages/order/adduceEvidence/index?platformAfterSalesCode=${_o.platformAfterSalesCode}`
  uni.navigateTo({ url })
}

//预览
const previewImage = (i, list) => {
  const currentImg = list[i]
  uni.previewImage({
    current: currentImg,
    urls: list
  })
}

const getOrderDetailHandle = async (orderCode) => {
  uni.showLoading({ title: '', mask: true })
  const res = (pageType.value == 1) ? await getBuyerOrderDetail({ orderCode }) : await getSellerOrderDetail({ orderCode })
  uni.hideLoading()
  if (res.code !== 200) return
  const { bargainDetailOrderInfoVO, packageDetailOrderInfoVO, commonDetailOrderInfoVO, purchaseDetailOrderInfoVO, grailPublishDetailOrderInfoVO, grailPurchaseDetailOrderInfoVO } = res.data
  const _orderSource = res.data.orderSource
  orderSource.value = _orderSource
  
  const map = {
    '001': bargainDetailOrderInfoVO,
    '002': packageDetailOrderInfoVO,
    '003': commonDetailOrderInfoVO,
	'004': purchaseDetailOrderInfoVO,
	'006': grailPublishDetailOrderInfoVO,//大盘出售
	'005': grailPurchaseDetailOrderInfoVO //大盘求购
  }
  dataInfo.value = map[_orderSource]
  afterSaleDetailVO.value = map[_orderSource].afterSaleDetailVO
  const { itemImageUrl, pictureDetails } = dataInfo.value
  const _itemImageUrl = itemImageUrl ? itemImageUrl.split(',') : []
  const _pictureDetails = pictureDetails ? pictureDetails.split(',') : []
  imageList.value = [..._itemImageUrl, ..._pictureDetails]

  const  { marginAmount, violationRecord, needMargin } =  dataInfo.value
  orderStatus.value =  dataInfo.value.orderStatus
  const { afterSaleReasonId } =  afterSaleDetailVO.value
  const reBackReasonMapBuyer = getReasonMapBuyer(marginAmount, violationRecord)
  const reBackReasonMapSeller = getReasonMapSeller(marginAmount, violationRecord)
  
  if(needMargin) { 
	 reBackMapMReason.value =  (pageType.value == 1) ? reBackReasonMapBuyer[afterSaleReasonId]
												     : reBackReasonMapSeller[afterSaleReasonId]
  }
}

const goToPublishDetail = () => {
  const { publishId, buyerUserId, sellerUserId, orderStatus } = dataInfo.value
  const url = `/pages/information/goodsDetail/index?id=${publishId}&finished=2&buyerUserId=${buyerUserId}&sellerUserId=${sellerUserId}&orderStatus=${orderStatus}`
  uni.navigateTo({ url })
}
const goToPurchaseDetail = () => {
	const { purchaseOrderId, buyerUserId, sellerUserId, orderStatus } = dataInfo.value
	const url = `/pages/information/goodsDetail/purchaseIndex?id=${purchaseOrderId}&finished=2&buyerUserId=${buyerUserId}&sellerUserId=${sellerUserId}&orderStatus=${orderStatus}`
	uni.navigateTo({ url })
}
//申请售后
const isShowAfterSales = ref(false)
const selectAfterSalesDom = ref(null)
//isUpdate是否更新售后，只显示退款
const applyAfterSales = (orderSource, item, isUpdate = false) => {
  isShowAfterSales.value = true
  nextTick(() => {
    selectAfterSalesDom.value.openPop({...item, orderSource}, isUpdate)
  })
}
const getCrownNumbers = (arr = []) => {
	let str = ''
	arr.forEach(item => {
		const { crownType, numDetails } = item
		str += `、${getPublishPackageItemDTOList(item.crownType, item.numDetails)}`
	})
	return str.substr(1)
}
const contactFn = () => {
	const { orderCode, orderStatus, sellerUserId, buyerUserId,descriptionDetails, productName, totalPrice, itemImageUrl = '', pictureDetails = '', productCategoryId = '', goldCoinSpecList=[] } = dataInfo.value
	let _img = ''
	let jumpDetailUrl = ''
	let crownNumbers = ''
	if(orderSource.value === '001') {
	  crownNumbers = getCrownNumbers(dataInfo.value.crownNumbers)
	}
	if(['002', '003'].includes(orderSource.value)) {
		_img = itemImageUrl || pictureDetails.split(',')[0]
	}
	if(orderSource.value === '004') {
		_img = getMoneyImgUrl(productCategoryId, goldCoinSpecList)
	}
	if (orderStatus.toString().includes('990') || [8, 10].includes(orderStatus)) {
	  jumpDetailUrl = `/pages/order/orderDetail/afterSalesDetail?orderCode=${orderCode}&sellerUserId=${sellerUserId}`
	} else {
	  jumpDetailUrl = `/pages/order/orderDetail/index?orderCode=${orderCode}&sellerUserId=${sellerUserId}`	
	}
	const _obj = {
		productName,
		totalSellingPrice: totalPrice,
		img: _img,
		descriptionDetails,
		type: "product",
		pageType: 3, //2: 求购 3:订单
		numStrs: crownNumbers,
		id: orderCode,
		jumpDetailUrl	
	}
	
	createChatEvent((pageType.value ==1) ? sellerUserId : buyerUserId, _obj)
}
onLoad((e) => {
  if(e.orderStatus) { orderStatus.value = e.orderStatus * 1}
  if(e.pageType) { pageType.value = e.pageType * 1 }
  if(e.orderSource) { orderSource.value = e.orderSource }
  if(e.sellerUserId) {
	const vuex_user_Id  = uni.getStorageSync('storage_data').vuex_user_Id
	pageType.value = (e.sellerUserId == vuex_user_Id) ? 2 : 1  
  }	
  orderCode.value = e.orderCode

  getOrderDetailHandle(e.orderCode)
})

</script>
<style scoped lang="scss">
@import "@/static/scss/orderCommon.scss";
.disabled {
  background: #C2C2C2;
  color: #fff;
  border: none;
}

.container {
  width: 750rpx;
  height: 100vh;
  display: flex;
  flex-direction: column;
  font-family: PingFangSC, PingFang SC;
  overflow: hidden;
  background: #F8F8F8;
  
  .reason-box {
    background: #F8F8F8;
    border-radius: 12rpx;
    padding: 24rpx 16rpx;
    margin-bottom: 20rpx;
    .margin-tip {
  	font-weight: 400;
  	font-size: 26rpx;
  	color: #BF7D2B;
  	text-align: right;
  	margin-top: -12rpx;
    }
  
    .cell-row {
  	  display: flex;
  	  justify-content: space-between;
  	  margin-bottom: 12rpx;
  	  
  	  .label-left {
  		font-size: 28rpx;
  		color: #2C2E3A;  
  	  }
  	  
  	  .value-right {
  		 font-weight: 600;
  		 font-size: 28rpx;
  		 color: #2C2E3A; 
  		 
  		 .org-color {
  			color: #FF5500; 
  		 }
  	  }
    }
  }
  .detail-btn {
	width: 168rpx;
	height: 56rpx;
	line-height: 56rpx;
	border-radius: 28rpx;
	padding: 0;
	border: 2rpx solid #D8D8D8;  
	font-size: 28rpx;
	color: #2C2E3A;
	font-weight: normal;
	background: #fff;
	
	&:after { display: none;}
  }
  .tradingMargin-tip {
    color: #ABABAB;
    font-size: 26rpx;
    line-height: 38rpx;
    margin-bottom: 10rpx;
  }

  .sub-title {
    font-weight: 400;
    font-size: 24rpx;
    color: #656565;
    line-height: 24rpx;
    padding-top: 16rpx;
  }

  .flex-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .imageListBox {
    overflow: hidden;
    padding-top: 20rpx;
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 10rpx;
    padding: 10rpx 0;

    .image-item {
      width: 134rpx;
      height: 134rpx;
      position: relative;
      background: #FFF7DE;
      border-radius: 16rpx;


      image {
        max-width: 100%;
        max-height: 100%;
        border-radius: 16rpx;
      }
    }
  }

}

.control-box {
  overflow: hidden;

  &.part-info {
    height: 600rpx;
  }
}

.view-body {
  flex: 1;
  padding: 20rpx 28rpx 190rpx;
  overflow-y: scroll;
  -webkit-overflow-scrolling: touch;


  .card-section {
    background: #fff;
    border-radius: 12rpx;
    padding: 24rpx 20rpx;
    margin-bottom: 20rpx;

    .address {
      font-weight: 400;
      font-size: 28rpx;
      color: #2c2e3a;
      padding-left: 32rpx;
      background: url('/static/images/order/address.png') no-repeat left 6rpx;
      background-size: 26rpx 32rpx;
      margin-bottom: 16rpx;
      line-height: 44rpx;
    }

    .user-info {
      color: #ababab;
      font-size: 28rpx;
      padding-left: 32rpx;

      .nickName {
        margin-right: 20rpx;
      }
    }

    .pro-info {
      font-size: 28rpx;
      margin-bottom: 20rpx;
    }

    .toggle-btn {
      color: #ABABAB;
      font-size: 26rpx;
      font-weight: 500;
      margin: 0 auto;
      width: 140rpx;
      text-align: center;
      padding: 16rpx 0;

      image {
        width: 24rpx;
        height: 16rpx;
        margin: 0 0 0 10rpx;
        transition: all 0.2s ease-in-out;
        transform: rotate(-180deg);
      }

      &.opened {
        image {
          transform: rotate(-360deg);
        }
      }
    }
  }
}

.uni-countdown {
  display: inline-block;
  font-size: 30rpx;

  ::v-deep {

    .uni-countdown__number,
    .uni-countdown__splitor {
      color: #bf7d2b !important;
      font-size: 30rpx !important;
    }
  }
}

.pay-btn {
  line-height: 1;

  .uni-countdown {
    ::v-deep {

      .uni-countdown__number,
      .uni-countdown__splitor {
        font-size: 24rpx !important;
      }
    }
  }

  &.disabled {
    background: #ABABAB;

    .remaining-time {
      color: #fff;
    }

    .uni-countdown {
      display: inline-block;
      font-size: 30rpx;

      ::v-deep {

        .uni-countdown__number,
        .uni-countdown__splitor {
          color: #fff !important;
        }
      }
    }
  }
}

.btn.small {
  min-width: 110rpx;
  margin-left: 5rpx;
  font-size: 26rpx;
}

.btn.line2-spe {
  line-height: 30rpx;
  padding: 9rpx 30rpx 0;
}
</style>
