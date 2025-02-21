<!-- 除售后中、异常、平台介入中 的订单详情 -->
<template>
  <view class="container">
    <!-- custom-nav-bar -->
    <custom-nav-bar>
      <!-- 待签收 -->
      <view v-if="pageType == 1 && orderStatus === 3">
		  还剩
		  <text style="color: #ff5500;">
			  <uni-countdown
			    v-if="dataInfo && (dataInfo.receiveExpireTimeStamp > dataInfo.nowTimeStamp)"
			  	:show-day="!!diffTime(dataInfo.nowTimeStamp, dataInfo.receiveExpireTimeStamp).d" 
				:day="diffTime(dataInfo.nowTimeStamp, dataInfo.receiveExpireTimeStamp).d" 
			  	:hour="diffTime(dataInfo.nowTimeStamp, dataInfo.receiveExpireTimeStamp).h" 
			  	:minute="diffTime(dataInfo.nowTimeStamp, dataInfo.receiveExpireTimeStamp).m" 
			  	:second="diffTime(dataInfo.nowTimeStamp, dataInfo.receiveExpireTimeStamp).s" />
		  </text>自动收货
	  </view>
      <block v-else><template v-if="dataInfo">{{ getTitle }}</template></block>
    </custom-nav-bar>

    <!-- view-body -->
    <view class="view-body" v-if="dataInfo">
	  <block v-if="isAfterSale">
		  <StepAfterSale  :data="dataInfo.afterSaleDetailVO" :pageType="pageType" :orderStatus="orderStatus" />
	  </block>
      <!-- 待支付 待收货-->
      <view class="card-section" v-if="orderStatus === 1 || orderStatus === 2">
        <view class="address">{{ dataInfo.address }}</view>
        <view class="user-info"><text class="nickName">{{ dataInfo.addressUserName }}</text><text>{{ dataInfo.addressUserPhone }}</text></view>
      </view>

      <view class="card-section" :class="orderSource === '001' && 'calendar-bind'">
        <view class="avatar-info">
          <image class="avatar" :src="getAvatar || '/static/images/profile.png'"></image>
          <view class="user-name" style="overflow: hidden; height: 38rpx;">{{ pageType === 1 ? dataInfo.sellerNickName : dataInfo.buyerNickName }}</view>
        </view>
        <view class="pro-info" v-if="orderSource === '001'">商品名称：{{ dataInfo.productName}}</view>
		<!-- <view class="control-box" :class="!IS_SHOW_ALL && 'part-info'"> -->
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
				  <view class="title flex-item">{{ dataInfo.productName }}<uni-icons type="right" size="16" color="#ABABAB" /></view>
				  <view class="desc line2">{{ dataInfo.descriptionDetails }}</view>
				</view>
			  </view>
			  <view v-if="dataInfo.crownNumbers && dataInfo.crownNumbers.length" v-for="(item, i) in dataInfo.crownNumbers" :key="`list-${i}`">
				<BankNotes :data="item" />
			  </view>
		  </block>
		  
          <!-- order-info-box start -->
          <view class="order-info-box">
			<block v-if="isAfterSale">
				<block v-if="pageType==1">
					<view class="order-item">
					  <label>退款原因:</label>
					  <view class="value"><text class="color_deep">{{ afterSaleDetailVO.afterSaleReasonDesc }}</text></view>
					</view>
					<view v-if="afterSaleDetailVO.otherReasonDesc" style="text-align: right; color: #ABABAB;">{{ afterSaleDetailVO.otherReasonDesc }}</view>
					<view class="order-item" v-if="afterSaleDetailVO.submitAfterReasonPictUrls.length">
					   <label>退款上传图片:</label>
					 </view>
					<view class="imageListBox">
						<view v-for="(image, i) in afterSaleDetailVO.submitAfterReasonPictUrls" class="image-item">
						   <image class="uni-uploader__img" :src="image" @tap="previewImage(i, afterSaleDetailVO.submitAfterReasonPictUrls)" mode="aspectFit" :data-src="image"></image>
						</view>
					</view>
					<view class="order-item">
					  <label>退款金额:</label>
					  <view class="value price">¥{{ afterSaleDetailVO.refundAmt }}</view>
					</view>
				</block>
				<view class="order-item">
				  <label>订单编号:</label>
				  <view class="value">{{ orderCode }} | <text class="color_deep" @click="copyClipboar(orderCode)">复制</text></view>
				</view>
				<view class="order-item">
				  <label>申请时间:</label>
				  <view class="value">{{ afterSaleDetailVO.createTime }}</view>
				</view>
			</block>
			<block v-else>
            <view class="order-item" v-if="dataInfo.referencePrice">
              <label>参考总价:</label>
              <view class="value price">¥{{ dataInfo.referencePrice }}</view>
            </view>
            <view class="order-item">
              <label>成交总价:</label>
              <view class="value price">¥{{ dataInfo.totalPrice }}</view>
            </view>
			<block v-if="dataInfo.needMargin">
			<view class="order-item">
			  <label>保证金:</label>
			  <view class="value price">¥{{ dataInfo.marginAmount }}</view>
			</view>
			<view class="tradingMargin-tip">*当前商品交易为保证金交易，将以部分货款<text style="color:#FF5500;">（共{{ dataInfo.marginAmount }}元）</text>做为商品交易的保证金。</view>
			</block>
            <view class="order-item">
              <label>订单编号:</label>
              <view class="value">{{ orderCode }} | <text class="color_deep" @click="copyClipboar(orderCode)">复制</text></view>
            </view>
            <view class="order-item">
              <label>创建时间:</label>
              <view class="value">{{ dataInfo.createTime }}</view>
            </view>

            <view class="order-item" v-if="dataInfo.payTime">
              <label>付款时间:</label>
              <view class="value">{{ dataInfo.payTime }}</view>
            </view>

            <view class="order-item" v-if="dataInfo.trackingNumber">
              <label>快递单号:</label>
              <view class="value">{{ dataInfo.trackingNumber }} | <text class="color_deep" @click="copyClipboar(dataInfo.trackingNumber)">复制</text></view>
            </view>
           <view class="order-item" v-if="dataInfo.sentPictUrls.length">
              <label>上传照片:</label>
            </view>
			<!-- itemImageUrl -->
			<view class="imageListBox">
				<view v-for="(image, i) in dataInfo.sentPictUrls" class="image-item">
					<image class="uni-uploader__img" :src="image" @tap="previewImage(i, dataInfo.sentPictUrls)" mode="aspectFit" :data-src="image"></image>
				</view>
			</view>
			</block>
          </view>
        </view>
<!--       <view class="toggle-btn" @click="toggleEvent" :class="IS_SHOW_ALL ? 'opened' : ''">
          <text>{{ IS_SHOW_ALL ? '收起' : '展开' }}</text>
          <image src="/static/images/order/arr-up.png"></image>
        </view> -->
        <!-- order-info-box END -->
      </view>
      <!-- 相关议价格记录  -->
      <RelatedBargainingRecords v-if="orderSource === '001'" :data="dataInfo.bargainOrderRecordVO" :pageType="pageType" />
    </view>
	<!-- <view class="empty-space"></view> -->
    <view class="fixed-bottom" @touchmove.prevent>
      <view class="inner-section" v-if="dataInfo">
        <button class="contact-btn" open-type="contact" @click="createChatEvent((pageType==1) ? dataInfo.sellerUserId : dataInfo.buyerUserId)">
          <image src="/static/images/order/contact.png"></image>联系
        </button>
		<button class="contact-btn" @click="makePhoneCall((pageType==1) ? dataInfo.sellerUserPhone : dataInfo.buyerUserPhone)">
		  <image src="/static/images/order/phone-gray.png"></image>
		  电话
		</button>
		<button class="contact-btn" v-if="(pageType==1) && (orderStatus === 1)" @click="cancelOrderPopDom.open()">
		  <image src="/static/images/order/cancel.png"></image>
		  取消
		</button>
		<!-- 买家 -->
		<block v-if="pageType == 1">
			<!-- 买家售后 -->
			<view v-if="isAfterSale" class="right-info">
			  <view class="btn-group">
				<!-- 等待卖家处理 -->
				<block v-if="(orderStatus === 99001)">
				  <button class="btn">平台介入</button>
				  <button class="btn" @tap="applyAfterSales(orderSource, dataInfo , true)">更新售后</button>
				  <button class="btn btn-confirm">撤销申请</button>
				</block>
				<!-- 卖家已拒绝您的申请 -->
				<block v-if="orderStatus === 99002">
				  <button class="btn" style="margin-left: 0;">平台介入</button>
				  <button class="btn" @tap="applyAfterSales(orderSource, dataInfo , true)">更新售后</button>
				  <button class="btn btn-confirm">撤销申请</button>
				</block>
				<!-- 拦截中 -->
				<block v-if="orderStatus === 99003">
				   <button class="btn btn-confirm">平台介入</button>
				</block>
				<!-- 商家已同意您的售后申请 -->
				<block v-else-if="orderStatus === '004'">
					<navigator url="/pages/order/deliverGoods/index">
						<button class="btn btn-confirm">去退货</button>
				   </navigator>
				</block>
				<!-- 商家已拒收了您发的商品 -->
				<block v-else-if="orderStatus === '006'">
					<button class="btn">平台介入</button>
					  <button class="btn btn-confirm">确认收货</button>
				</block>
				<!-- 平台介入结束 -->
				<block v-else-if="orderStatus === '010'">
					<button class="btn">查看结果</button>
					<button class="btn btn-confirm">关闭申请</button>
				</block>
			  </view>
			</view>
			<!-- 买家售后END -->
			<!--支付保证金 -->
			<block v-if="orderStatus === 11">
			  <view class="right-info">
			    <view class="btn-group">
			      <button class="btn" @click="cancelOrderPopDom.open()">取消订单</button>
			      <button class="btn btn-confirm" @tap="remidMarginPay(dataInfo.orderCode)">提醒付款</button>
			    </view>
			  </view>
			</block>
			<!-- 待支付 -->
			<block v-if="orderStatus === 1">
			  <view class="right-info">
				<view class="price-info">
				  <text>合计:</text>
				  <view class="price">¥{{ dataInfo.totalPrice }}</view>
				</view>
				<view class="pay-btn">
				  <view class="pay" @click="payHave = true">继续付款</view>
				  <view class="remaining-time" v-if="diffTime(dataInfo.nowTimeStamp, dataInfo.payExpireTimeStamp)">剩余
				  <uni-countdown
					:show-day="false" 
					:hour="diffTime(dataInfo.nowTimeStamp, dataInfo.payExpireTimeStamp).h" 
					:minute="diffTime(dataInfo.nowTimeStamp, dataInfo.payExpireTimeStamp).m" 
					:second="diffTime(dataInfo.nowTimeStamp, dataInfo.payExpireTimeStamp).s" />
				 </view>
				 <view v-else class="remaining-time" style="margin-top: 8rpx;">支付已超时</view>
				</view>
			  </view>
			</block>
			<!-- 待收货 -->
			<block v-if="orderStatus === 2">
			  <view class="right-info">
			    <view class="btn-group">
			      <!-- <button class="btn">申请售后</button> -->
			      <button class="btn btn-confirm" @click="remindDeliverGoods(dataInfo.orderCode)">提醒发货</button>
			    </view>
			  </view>
			</block>	
			<!-- 待签收 -->
			<block v-if="orderStatus === 3">
			  <view class="right-info">
			    <view class="btn-group">
			      <!-- <button class="btn">申请售后</button> -->
			      <button class="btn btn-confirm" @click="receiveOrderItemsHandle(orderCode)">确认收货</button>
			    </view>
			  </view>
			</block>
		</block>
		<!-- 卖家 -->
		<block v-if="pageType == 2">
			<!-- 买家售后 -->
			<view v-if="isAfterSale" class="right-info">
			  <view class="btn-group">
				<!-- 等待卖家处理 || 卖家已拒绝您的申请 -->
				<block v-if="(orderStatus === 99001)">
				  <!-- <button class="btn btn-confirm">处理售后</button> -->
				  <button class="btn" @click="refuseDom.openPop(afterSaleDetailVO)">拒绝</button>
				  <button class="btn btn-confirm" @click="agreeSetting(afterSaleDetailVO)">同意</button>
				</block>
				<!-- 拦截中（仅退款） -->
				<block v-if="(orderStatus === 99003)">
				  <button class="btn">平台介入</button>
				  <button class="btn btn-confirm">确认收货同意退款</button>
				</block>
				<!-- 待收货(退货退款) -->
				<block v-if="(orderStatus === 99005)">
				  <button class="btn small" style="margin-left: 0;">平台介入</button>
				  <button class="btn small">拒收</button>
				  <button class="btn btn-confirm small">确认收货同意退款</button>
				</block>
			  </view>
			</view>
			<!-- 买家售后END -->
			<!-- 支付保证金 -->
			<block v-if="orderStatus === 11">
			  <view class="right-info">
				<view class="price-info">
				  <text>保证金金额:</text>
				  <view class="price">¥{{ dataInfo.marginAmount }}</view>
				</view>
				<!-- v-if="dataInfo.marginCoolingOffTimeStamp" -->
				<view class="pay-btn disabled" @click="invalidMarginPay" v-if="dataInfo.marginCoolingOffTimeStamp > dataInfo.nowTimeStamp">
				  <view class="pay">支付保证金</view>
				  <view class="remaining-time" v-if="diffTime(dataInfo.nowTimeStamp, dataInfo.marginCoolingOffTimeStamp)">剩余
				  <uni-countdown
					:show-day="false" 
					@timeup="timeup"
					:hour="diffTime(dataInfo.nowTimeStamp, dataInfo.marginCoolingOffTimeStamp).h" 
					:minute="diffTime(dataInfo.nowTimeStamp, dataInfo.marginCoolingOffTimeStamp).m" 
					:second="diffTime(dataInfo.nowTimeStamp, dataInfo.marginCoolingOffTimeStamp).s" />
				 </view>
				</view>
				<view class="pay-btn" v-else>
				  <view class="pay" @click="payMarginHandle">支付保证金</view>
				  <view class="remaining-time" v-if="diffTime(dataInfo.nowTimeStamp, dataInfo.marginPayExpireTimeStamp)">剩余
				  <uni-countdown
					:show-day="false" 
					:hour="diffTime(dataInfo.nowTimeStamp, dataInfo.marginPayExpireTimeStamp).h" 
					:minute="diffTime(dataInfo.nowTimeStamp, dataInfo.marginPayExpireTimeStamp).m" 
					:second="diffTime(dataInfo.nowTimeStamp, dataInfo.marginPayExpireTimeStamp).s" />
				 </view>
				 <view v-else class="remaining-time" style="margin-top: 8rpx;">支付已超时</view>
				</view>
			  </view>
			</block>
			<!-- 卖家去发货（待发货） -->
			<block v-if="orderStatus === 2">
			  <view class="right-info">
				<navigator :url="`/pages/order/deliverGoods/index?orderCode=${orderCode}`">
				  <view class="pay-btn">
					<view class="pay">去发货</view>
					<view class="remaining-time" v-if="diffTime(dataInfo.nowTimeStamp, dataInfo.sentExpireTimeStamp)">
						<uni-countdown
							:show-day="!!diffTime(dataInfo.nowTimeStamp, dataInfo.sentExpireTimeStamp).d" 
							:day="diffTime(dataInfo.nowTimeStamp, dataInfo.sentExpireTimeStamp).d"
							:hour="diffTime(dataInfo.nowTimeStamp, dataInfo.sentExpireTimeStamp).h" 
							:minute="diffTime(dataInfo.nowTimeStamp, dataInfo.sentExpireTimeStamp).m" 
							:second="diffTime(dataInfo.nowTimeStamp, dataInfo.sentExpireTimeStamp).s" />
					</view>
				  </view>
				</navigator>
			  </view>
			</block>
			<!-- 待发货 -->
			<block v-if="orderStatus === 1">
			  <view class="right-info">
				  <view class="pay-btn">
					<view class="pay" @click="editPriceEvent">修改价格</view>
				  </view>
			  </view>
			</block>
			<!-- 已发货 -->
			<block v-if="orderStatus === 3">
			  <view class="right-info">
			    <view class="btn-group">
			      <button class="btn btn-confirm" @click="remindHandle">提醒收货</button>
			    </view>
			  </view>
			</block>		
		</block>
      </view>
    </view>
  <PayPop v-if="payHave" @close="closePayPop" :orderCode="orderCode" :price="dataInfo.totalPrice" />
  <!-- 支付保证金 -->
  <PayPop v-if="payInfo.payHave" @close="payInfo.payHave = false" :type="1" :orderCode="payInfo.orderCode" :price="payInfo.price" />
  <!-- 取消订单pop -->
  <custom-confirm ref="cancelOrderPopDom" title="取消订单" @sumitEvent="canclOrderCallBack">
    卖家没支付保证金之前都可以取消订单，是否确定取消该订单？
  </custom-confirm>
  <!-- 发货超时pop -->
 <custom-confirm ref="orderTimeoutPopDom" title="订单超时" @sumitEvent="orderTimeout">
    该订单已超时，请您尽快发货
  </custom-confirm>
  <!-- 修改价格 -->
  <EditPrice ref="editPriceDom" @callBack="getOrderDetailHandle(orderCode)" />
  <!-- 同意退货退款 -->
  <AgreeRefundPop v-if="showAgreePop" @closePop="showAgreePop=false" ref="agreeRefundDom" @callBack="goToList(2)" />
  <!-- 拒绝 -->
  <Refuse ref="refuseDom" @callBack="goToList(2)" />
  <!-- 选择售后类型pop -->
  <SelectAfterSalesTypePop ref="selectAfterSalesDom" v-if="isShowAfterSales" @callBack="goToList(1)" @closePop="isShowAfterSales=false" />
  <!-- 请选择当前物品状态 -->
  <SelectGoodsStatus ref="selectGoodsStatusDom" />
  </view>
</template>


<script setup>
/***
我买到的
const MAP_STATUS = ref({
  0: "待支付",
  1: "售后中",
  2: "退款",
  3: "交易成功",
  4: "交易关闭",
  5: "异常",
  6: "待收货",
  7: "待签收",
  8: "平台介入中",
})
我卖出的订单状态
const MAP_STATUS = ref({
  1: "售后中",
  3: "交易成功",
  4: "交易关闭",
  5: "异常",
  8: "平台介入中", 
  10: "已提交",
  11: "待发货",
  12: "已发货"
})

**/
import { getBuyerOrderDetail, getSellerOrderDetail, urgReceiptOrderItems, receiveOrderItems, urgMarginPay, cancelOrder, urgSentItem, confirmAfterSales } from '@/api/order/order.js'
import { onLoad, onUnload } from "@dcloudio/uni-app"
import SelectedCrownNumberList from '../components/SelectedCrownNumberList.vue'
import RelatedBargainingRecords from '../components/RelatedBargainingRecords.vue'
import EditPrice from '../components/EditPrice.vue'
import StepAfterSale from '../components/StepAfterSale.vue'
import AgreeRefundPop from '../components/AgreeRefundPop.vue'
import Refuse from '../components/Refuse.vue'
import BankNotes from "../../information/goodsDetail/components/BankNotes.vue"
import PayPop from '@/components/payPop/PayPop.vue'
import SelectGoodsStatus from '../components/SelectGoodsStatus.vue'
import SelectAfterSalesTypePop from '../components/SelectAfterSalesTypePop/Index.vue'
import { diffTime, createChatEvent, getPublishPackageItemDTOList, deepCopy } from '@/utils/common.js'
import { computed, reactive, ref, nextTick } from 'vue'
const IS_SHOW_ALL = ref(false)
const orderStatus = ref('')
const pageType = ref(1) //1：我买到的 2:我卖出的
const orderSource = ref('001') // 001 议价订单 002 发布订单
const orderCode = ref('')
const _params = ref(null)
const refuseDom = ref(null)
const dataInfo = ref(null)
const payHave = ref(false)
const imageList = ref([])
const editPriceDom = ref(null)
const payInfo = ref({
	payHave: false,
	orderCode: '',
	price: ''
})

const afterSaleDetailVO = ref(null) //售后Obj

const toggleEvent = () => {
  IS_SHOW_ALL.value = !IS_SHOW_ALL.value
}

const uploadImageList = computed(() => {
	return  dataInfo.value.pictureDetails ? dataInfo.value.pictureDetails.split(',') : []
})

//提醒发货
const remindDeliverGoods = async(orderCode) => {
   const res = await urgSentItem({ orderCode })	
   if(res.code !== 200) return
   uni.showToast({
   	title: '提醒成功',
   	duration: 2000,
   	icon:"none"
   })
}

//取消订单
const cancelOrderPopDom = ref(null)
const currentOrderCode = ref('')
const canclOrderCallBack = async () => {
  const res = await cancelOrder({ orderCode: orderCode.value })
  cancelOrderPopDom.value.close()
  uni.showToast({
  	title: '订单已取消',
  	duration: 2000,
  	icon:"none"
  })
  uni.navigateTo({
    url: '/pages/order/myBought/index'
  })
}

//售后 跳回列表售后
const goToList =(type) => {
  uni.showToast({
  	title: '操作成功',
  	duration: 2000,
  	icon:"none"
  })
  const url = (type == 1) ? '/pages/order/myBought/index?currentTabStatus=99' : '/pages/order/mySold/index?currentTabStatus=99' 
  uni.redirectTo({ url })
}

const makePhoneCall = async (phoneNumber) => {
  // console.log(phoneNumber)
  uni.makePhoneCall({
    phoneNumber, // 电话号码
    success: function () {
      // console.log("拨打电话成功！")
    },
    fail: function () {
      // console.log("拨打电话失败！")
    }
  })
}

/** 支付 */
const closePayPop = () => {
	payHave.value = false
}

const orderTimeout = () => {
	uni.navigateTo({
	  url: `/pages/order/deliverGoods/index?orderCode=${orderCode.value}`
	})
}

const BUYER_TITLE = {
  1: '继续支付', //买家
  2: '待收货订单详情', //买家
  3: '已发货订单详情' ,//卖家
  11: '等待卖家支付保证金' //卖家
  // 1: '继续支付',
}

const SELLER_TITLE = {
  3: '已发货订单详情', //卖家
  11: '支付保证金'
  // 1: '继续支付',
}

const getTitle = computed(() => {
	const { orderStatus = '' } = dataInfo.value
	if(orderStatus.toString().includes(99)) return pageType.value === 1 ? '售后详情' : '处理售后'
	return ((pageType.value === 1) ? BUYER_TITLE[orderStatus.value] : SELLER_TITLE[orderStatus.value]) ||  '订单详情'
})

const getAvatar = computed(() => {
	return ((pageType.value === 1)  ? dataInfo.value.sellerAvatar 
	                                : dataInfo.value.buyerAvatar) || '/static/images/profile.png'
})
// 复制
const copyClipboar = async(value) => {
	uni.setClipboardData({
		data: value,
		success: function () {
			// console.log('success')
		}
	})
}
//提醒卖家付款
const remidMarginPay = async(orderCode) => {
  const res = await urgMarginPay({ orderCode })
  if(res.code !== 200) return
  uni.showToast({
  	title: '提醒成功',
  	duration: 2000,
  	icon:"none"
  })	
}
//售后同意
const agreeRefundDom = ref(null)
const showAgreePop = ref(false)
const selectGoodsStatusDom = ref(false)
const agreeSetting = async (_afterSaleVO) => {
	const { afterSaleCode, afterSaleTypeId, afterSaleReasonId } = _afterSaleVO
	// 退货退款
	if(afterSaleTypeId === 1) {
	  showAgreePop.value = true
	  nextTick(() => {
	    agreeRefundDom.value.openPop(afterSaleCode)
	  })
	  return
	}
	//仅退款
	if(afterSaleReasonId === 21) { //未收到货
		selectGoodsStatusDom.value.openPop(afterSaleCode) 
	} else { // 直接同意[仅退款和商家协商一致]
		const params = {
		  isAgree: 1, //0表示拒绝 1表示同意
		  afterSaleCode: afterSaleCode
		}
	   const res = await confirmAfterSales(params)
	   if(res.code !== 200)
	   goToList(2)
	}
}

//支付保证金
const payMarginHandle = async()=> {
  const { marginAmount, orderCode } = dataInfo.value
  payInfo.value.orderCode = orderCode
  payInfo.value.price = marginAmount
  payInfo.value.payHave = true
}

const invalidMarginPay = () => {
	uni.showToast({
		title: '还未到支付时间',
		duration: 2000,
		icon:"none"
	})
}

const timeup = () => {
  let time = setTimeout(()=> {
	  getOrderDetailHandle(orderCode.value)
	  clearTimeout(time)
  },1500)
}

//提醒收货
const remindHandle = async() => {
  const res = await urgReceiptOrderItems({ orderCode: orderCode.value })
  if(res.code === 200 ) {
	  uni.showToast({
	  	title: '催促成功',
	  	duration: 2000,
		icon:"none"
	  })
  }
}

const editPriceEvent = (row) => {
	const { totalPrice,  orderCode } = dataInfo.value
	editPriceDom.value.openPop({ totalPrice, orderCode })
}

//判断是否为售后
const isAfterSale = computed(() => {
    const { orderStatus } = dataInfo.value
	return orderStatus.toString().includes(99)
})

//预览
const previewImage = (i, list) => {
  const currentImg = list[i]
  uni.previewImage({
  	current: currentImg,
  	urls: list
  })
}

//确认收货
const receiveOrderItemsHandle = async(orderCode) => {
	const res = await receiveOrderItems({ orderCode })
	if(res.code === 200) {
		uni.showToast({
			title: '操作成功',
			duration: 2000,
		    icon:"none"
		})
		uni.navigateTo({
		  url: '/pages/order/myBought/index'
		})
	}
}

const orderTimeoutPopDom = ref(null)
const getOrderDetailHandle = async(orderCode) => {
  uni.showLoading({ title: '' })
  const res = (pageType.value == 1)  ? await getBuyerOrderDetail({ orderCode }) :  await getSellerOrderDetail({ orderCode })
  uni.hideLoading()
  if(res.code !== 200) return
  const { bargainDetailOrderInfoVO, packageDetailOrderInfoVO, commonDetailOrderInfoVO } = res.data
  const _orderSource =  res.data.orderSource
  orderSource.value = _orderSource
  const map = {
  	  '001': bargainDetailOrderInfoVO,
  	  '002': packageDetailOrderInfoVO,
  	  '003': commonDetailOrderInfoVO
  }
  dataInfo.value = map[_orderSource]
  afterSaleDetailVO.value = map[_orderSource].afterSaleDetailVO
  const { itemImageUrl, pictureDetails } = dataInfo.value
  const _itemImageUrl = itemImageUrl ? itemImageUrl.split(',') : []
  const _pictureDetails =  pictureDetails ? pictureDetails.split(',') : []
  imageList.value = [..._itemImageUrl, ..._pictureDetails]
  orderStatus.value = dataInfo.value.orderStatus
  //我卖出的待发货发货超时
  if(pageType.value == 2 && dataInfo.value.orderStatus == 2) {
	  const { nowTimeStamp, sentExpireTimeStamp } = dataInfo.value
	  if((nowTimeStamp - sentExpireTimeStamp) > 0) { //发货超时
		  orderTimeoutPopDom.value.open()
	  }
  }
}

const goToPublishDetail = () => {
	const { publishId, buyerUserId, sellerUserId, orderStatus } = dataInfo.value
	const url = `/pages/information/goodsDetail/index?id=${publishId}&finished=2&buyerUserId=${buyerUserId}&sellerUserId=${sellerUserId}&orderStatus=${orderStatus}`
	uni.navigateTo({ url })
}

//申请售后
const isShowAfterSales = ref(false)
const selectAfterSalesDom = ref(null)
//isUpdate是否更新售后，只显示退款
const applyAfterSales = (orderSource, item, isUpdate = false) => {
  isShowAfterSales.value = true
  const obj = deepCopy(item)
  obj.orderSource = orderSource
  nextTick(() => {
	 selectAfterSalesDom.value.openPop(obj, isUpdate)
  })
}

onLoad((e) => {
  orderStatus.value = e.orderStatus * 1
  pageType.value = e.pageType * 1
  orderSource.value = e.orderSource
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
		 .remaining-time { color: #fff;}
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
		font-size: 26rpx;
		min-width: 110rpx;
		margin-left: 6rpx;
	}
</style>
