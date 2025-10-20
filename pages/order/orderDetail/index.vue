<!-- 除售后中、异常、平台介入中 的订单详情 -->
<template>
	<view class="container">
		<!-- custom-nav-bar -->
		<custom-nav-bar>
			<!-- 待签收 -->
			<view v-if="pageType == 1 && orderStatus === 3">
				还剩
				<text style="color: #ff5500;">
					<uni-countdown v-if="dataInfo && (dataInfo.receiveExpireTimeStamp > dataInfo.nowTimeStamp)" :show-day="!!diffTime(dataInfo.nowTimeStamp, dataInfo.receiveExpireTimeStamp).d" :day="diffTime(dataInfo.nowTimeStamp, dataInfo.receiveExpireTimeStamp).d" :hour="diffTime(dataInfo.nowTimeStamp, dataInfo.receiveExpireTimeStamp).h" :minute="diffTime(dataInfo.nowTimeStamp, dataInfo.receiveExpireTimeStamp).m" :second="diffTime(dataInfo.nowTimeStamp, dataInfo.receiveExpireTimeStamp).s" />
				</text>自动收货
			</view>
			<block v-else><template v-if="dataInfo">{{ getTitle }}</template></block>
		</custom-nav-bar>

		<!-- view-body -->
		<view class="view-body" v-if="dataInfo">
			<!-- 待支付 待收货-->
			<view class="card-section" v-if="orderStatus === 1 || orderStatus === 2 && dataInfo.transactionMode" @click="openAddress" style="position: relative;">
				<view class="address">{{ dataInfo.address }}</view>
				<view class="user-info"><text class="nickName">{{ dataInfo.addressUserName }}</text><text>{{ dataInfo.addressUserPhone }}</text></view>
				<view v-if="dataInfo.currentCargoStatus" style="font-size:24rpx;color: #BF7D2B; margin: 10rpx 0 0 30rpx;">
					该商品为预售，最晚发货时间:
					{{ dataInfo.sentExpireTime ? moment(dataInfo.sentExpireTime).format('YYYY-MM-DD') : (dataInfo.lastSentDate ? dataInfo.lastSentDate : moment().add('days', dataInfo.lastSentDays).format('YYYY-MM-DD')) }}
				</view>
				<text v-if="pageType==1" class="text-bianji">修改地址</text>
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
								<view class="desc">{{ dataInfo.descriptionDetails }}</view>
								<view class="price"><text class="unit">¥</text><text class="value">{{ dataInfo.totalPrice }}</text></view>
							</view>
						</view>
						<view v-if="dataInfo.crownNumbers && dataInfo.crownNumbers.length" v-for="(item, i) in dataInfo.crownNumbers" :key="`list-${i}`">
							<BankNotes :data="item" />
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
								<view class="desc" style="margin: 0rpx auto;" v-if="dataInfo.labelInfos">{{ dealLabelInfos(dataInfo.labelInfos) }}</view>
								<view class="desc" v-if="dataInfo.descriptionDetails">{{ dataInfo.descriptionDetails }}</view>
								<view class="price"><text class="unit">¥</text><text class="value">{{ dataInfo.totalPrice }}</text></view>
							</view>
						</view>
					</block>
					<block v-if="orderSource === '005'">
						<view class="publish-pro-info" @click="goToPurchaseDetail">
							<view class="img-box">
								<image class="img" :src="imageList[0]" mode="aspectFit"></image>
							</view>
							<view class="right-info">
								<view class="title flex-item">{{ dataInfo.productName }}<uni-icons type="right" size="16" color="#ABABAB" />
								</view>
								<view class="desc" style="margin: 0rpx auto;">{{ dealLabelInfos(dataInfo.labelInfos) }}</view>
								<view class="desc" style="margin: 0rpx auto;" v-if="dataInfo.descriptionDetails">{{ dataInfo.descriptionDetails }}</view>
								<view class="price"><text class="unit">¥</text><text class="value">{{ dataInfo.totalPrice }}</text></view>
							</view>
						</view>
					</block>
					<block v-if="orderSource === '006'">
						<view class="publish-pro-info" @click="goToPublishDetail">
							<view class="img-box">
								<image class="img" :src="imageList[0]" mode="aspectFit"></image>
							</view>
							<view class="right-info">
								<view class="title flex-item">{{ dataInfo.productName }}<uni-icons type="right" size="16" color="#ABABAB" />
								</view>
								<view class="desc" style="margin: 0rpx auto;">{{ dealLabelInfos(dataInfo.labelInfos) }}</view>
								<view class="desc" style="margin: 0rpx auto;" v-if="dataInfo.descriptionDetails">{{ dataInfo.descriptionDetails }}</view>
								<view class="price"><text class="unit">¥</text><text class="value">{{ dataInfo.totalPrice }}</text></view>
							</view>
						</view>
					</block>
					<GoldCoinNumbersLabels :coinList="specItemList.length ? specItemList : dataInfo.goldCoinSpecList"></GoldCoinNumbersLabels>
					<!-- order-info-box start -->
					<view class="order-info-box">
						<view class="order-item" v-if="dataInfo.referencePrice">
							<label>参考总价:</label>
							<view class="value price">¥{{ dataInfo.referencePrice }}</view>
						</view>
						<view class="order-item">
							<label>成交总价:</label>
							<view class="value price">¥{{ dataInfo.totalPrice }}</view>
						</view>
						<view class="order-item" v-if="dataInfo.unitPrice">
							<label>单价:</label>
							<view class="value price">¥{{ dataInfo.unitPrice }}</view>
						</view>
						<view class="order-item" v-if="dataInfo.totalCount">
							<label>成交数量:</label>
							<view class="value price">{{ dataInfo.totalCount }}{{ dataInfo.unit || ''}}</view>
						</view>
						<block v-if="dataInfo.needMargin">
							<view class="order-item">
								<label>保证金:</label>
								<view class="value price" :class="!dataInfo.transactionMode && 'red'">¥{{ dataInfo.marginAmount }}</view>
							</view>
							<view class="tradingMargin-tip" v-if="!dataInfo.transactionMode && dataInfo.needMargin">
								<template v-if="dataInfo.orderStatus == 11 && pageType == 1">
									*当前商品为<text style="color:#FF5500;">非担保</text>且包含保证金的交易，您已支付保证金，需等待卖家支付保证金后生效该订单。
								</template>
								<template v-else>*当前商品为<text style="color:#FF5500;">非担保</text>且包含保证金的交易，只需支付商品交易保证金，藏品货款请您自行联系商家支付。</template>
							</view>
							<view class="tradingMargin-tip" v-else>*当前商品交易为保证金交易，将以部分货款<text style="color:#FF5500;">（共{{ dataInfo.marginAmount }}元）</text>做为商品交易的保证金。</view>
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
				<button class="contact-btn" open-type="contact" @click="contactFn()">
					<image src="/static/images/order/contact.png"></image>联系
				</button>
				<button class="contact-btn" @click="makePhoneCall((pageType==1) ? dataInfo.sellerUserPhone : dataInfo.buyerUserPhone)">
					<image src="/static/images/order/phone-gray.png"></image>
					电话
				</button>
				<button class="contact-btn" v-if="(orderStatus === 1)&&(pageType==1||(pageType==2&&['002','003','004'].includes(orderSource)))" @click="cancelOrderPopDom.open()">
					<image src="/static/images/order/cancel.png"></image>
					取消
				</button>
				<!-- 买家 -->
				<block v-if="pageType == 1">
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
									<uni-countdown :show-day="false" :hour="diffTime(dataInfo.nowTimeStamp, dataInfo.payExpireTimeStamp).h" :minute="diffTime(dataInfo.nowTimeStamp, dataInfo.payExpireTimeStamp).m" :second="diffTime(dataInfo.nowTimeStamp, dataInfo.payExpireTimeStamp).s" />
								</view>
								<view v-else class="remaining-time" style="margin-top: 8rpx;">支付已超时</view>
							</view>
						</view>
					</block>
					<!-- 待收货 -->
					<block v-if="orderStatus === 2">
						<view class="right-info">
							<view class="btn-group">
								<block v-if="dataInfo.transactionMode === 0 && !dataInfo.needMargin">
									<button class="btn btn-confirm" @click="closeOrderHandle(dataInfo.orderCode)">关闭订单</button>
								</block>
								<block v-else>
									<button class="btn" @click="applyAfterSales(orderSource, dataInfo)">申请售后</button>
									<button class="btn btn-confirm" @click="remindDeliverGoods(dataInfo)">提醒发货</button>
								</block>
							</view>
						</view>
					</block>
					<!-- 待签收 -->
					<block v-if="orderStatus === 3">
						<view class="right-info">
							<view class="btn-group">
								<template v-if="dataInfo.transactionMode === 0 && !dataInfo.needMargin">
									<button class="btn btn-confirm" @click="receiveOrderConfirm.open()">确认收货</button>
								</template>
								<template v-else>
									<button style="margin-left: 0;" v-if="dataInfo.trackingCompany" @click="viewLogisticsTrail()" class="btn">查看物流</button>
									<button class="btn" @click="applyAfterSales(orderSource, dataInfo)">申请售后</button>
									<button class="btn btn-confirm" @click="receiveOrderConfirm.open()">确认收货</button>
								</template>
							</view>
						</view>
					</block>
				</block>
				<!-- 卖家 -->
				<block v-if="pageType == 2">
					<!-- 支付保证金 -->
					<block v-if="orderStatus === 11">
						<view class="right-info">
							<view class="price-info">
								<text>保证金金额:</text>
								<view class="price">¥{{ dataInfo.marginAmount }}</view>
							</view>
							<!-- v-if="dataInfo.marginCoolingOffTimeStamp" -->
							<template v-if="['002', '003', '004'].includes(orderSource)">
								<view class="pay-btn">
									<view class="pay" @click="payMarginHandle">支付保证金</view>
									<view class="remaining-time" v-if="diffTime(dataInfo.nowTimeStamp, dataInfo.payExpireTimeStamp)">剩余
										<uni-countdown :show-day="false" :hour="diffTime(dataInfo.nowTimeStamp, dataInfo.payExpireTimeStamp).h" :minute="diffTime(dataInfo.nowTimeStamp, dataInfo.payExpireTimeStamp).m" :second="diffTime(dataInfo.nowTimeStamp, dataInfo.payExpireTimeStamp).s" />
									</view>
									<view v-else class="remaining-time" style="margin-top: 8rpx;">支付已超时</view>
								</view>
							</template>
							<template v-else>
								<view class="pay-btn disabled" @click="invalidMarginPay" v-if="dataInfo.marginCoolingOffTimeStamp > dataInfo.nowTimeStamp">
									<view class="pay">支付保证金</view>
									<view class="remaining-time" v-if="diffTime(dataInfo.nowTimeStamp, dataInfo.marginCoolingOffTimeStamp)">剩余
										<uni-countdown :show-day="false" @timeup="timeup" :hour="diffTime(dataInfo.nowTimeStamp, dataInfo.marginCoolingOffTimeStamp).h" :minute="diffTime(dataInfo.nowTimeStamp, dataInfo.marginCoolingOffTimeStamp).m" :second="diffTime(dataInfo.nowTimeStamp, dataInfo.marginCoolingOffTimeStamp).s" />
									</view>
								</view>
								<view class="pay-btn" v-else>
									<view class="pay" @click="payMarginHandle">支付保证金</view>
									<view class="remaining-time" v-if="diffTime(dataInfo.nowTimeStamp, dataInfo.marginPayExpireTimeStamp)">剩余
										<uni-countdown :show-day="false" :hour="diffTime(dataInfo.nowTimeStamp, dataInfo.marginPayExpireTimeStamp).h" :minute="diffTime(dataInfo.nowTimeStamp, dataInfo.marginPayExpireTimeStamp).m" :second="diffTime(dataInfo.nowTimeStamp, dataInfo.marginPayExpireTimeStamp).s" />
									</view>
									<view v-else class="remaining-time" style="margin-top: 8rpx;">支付已超时</view>
								</view>
							</template>

						</view>
					</block>
					<!-- 卖家去发货（待发货） -->
					<block v-if="orderStatus === 2">
						<view class="right-info">
							<view class="btn-group" v-if="dataInfo.transactionMode === 0 && !dataInfo.needMargin">
								<button class="btn" @click="closeOrderHandle(dataInfo.orderCode)">关闭订单</button>
								<button class="btn btn-confirm" @click="confirmOrder(dataInfo.orderCode)">确认订单</button>
							</view>
							<block v-else>
								<navigator :url="`/pages/order/deliverGoods/index?orderCode=${orderCode}`">
									<view class="pay-btn">
										<view class="pay">去发货</view>
										<view class="remaining-time" v-if="diffTime(dataInfo.nowTimeStamp, dataInfo.sentExpireTimeStamp)">
											<template v-if="dataInfo.currentCargoStatus && diffTime(dataInfo.nowTimeStamp, dataInfo.sentExpireTimeStamp).d > 2">
												<text style="line-height: 30rpx;">剩余时间：{{ diffTime(dataInfo.nowTimeStamp, dataInfo.sentExpireTimeStamp).d }}天</text>
											</template>
											<template v-else>
												<uni-countdown :show-day="!!diffTime(dataInfo.nowTimeStamp, dataInfo.sentExpireTimeStamp).d" :day="diffTime(dataInfo.nowTimeStamp, dataInfo.sentExpireTimeStamp).d" :hour="diffTime(dataInfo.nowTimeStamp, dataInfo.sentExpireTimeStamp).h" :minute="diffTime(dataInfo.nowTimeStamp, dataInfo.sentExpireTimeStamp).m" :second="diffTime(dataInfo.nowTimeStamp, dataInfo.sentExpireTimeStamp).s" />
											</template>
										</view>
									</view>
								</navigator>
							</block>
						</view>
					</block>
					<!-- 待发货 -->
					<block v-if="orderStatus === 1&&((pageType==1&&orderSource==='004')||(pageType==2&&['002','003'].includes(orderSource)))">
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
								<button style="margin-left: 0;" v-if="dataInfo.trackingCompany" @click="viewLogisticsTrail()" class="btn">查看物流</button>
								<button class="btn btn-confirm" @click="remindHandle">提醒收货</button>
							</view>
						</view>
					</block>
				</block>
			</view>
		</view>
		<PayPop v-if="payHave" @close="closePayPop" :orderCode="orderCode" :price="dataInfo.transactionMode == 0 ? dataInfo.marginAmount : dataInfo.totalPrice" />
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
		<!-- 确认收货 -->
		<custom-confirm ref="receiveOrderConfirm" title="确认收货" @sumitEvent="receiveOrderItemsHandle">
			<view style="text-align: center;">是否确定您的货品已收到？</view>
		</custom-confirm>
		<!-- 修改价格 -->
		<EditPrice ref="editPriceDom" :ifGreater="Boolean(pageType==1)" @callBack="getOrderDetailHandle(orderCode)" />
		<!-- 选择售后类型pop -->
		<SelectAfterSalesTypePop ref="selectAfterSalesDom" v-if="isShowAfterSales" @callBack="goToList(1)" @closePop="isShowAfterSales=false" />
		<!-- 预售提示pop -->
		<custom-confirm ref="currentCargoDom" title="提醒发货" confirmText="好的" :showCancelBtn="false" @sumitEvent="currentCargoDom.close()">
			当前商品为预售，商家最晚与{{ _sentExpireTime }}发货，请您耐心等待。
		</custom-confirm>
		<!-- 实名认证pop -->
		<custom-confirm ref="authPopDom" title="实名认证" @sumitEvent="goToNameAuth" :maskClick="false" confirmText="去实名">
			<view style="text-align: center;">为确保您的退款顺利进行并保障合法权益，请先完成实名认证。</view>
		</custom-confirm>
		<AddressPop v-if="addressHave" @close="addressHave=false" @updateAddress="updateAddress" />
	</view>
</template>

<script setup>
	import { getBuyerOrderDetail, getSellerOrderDetail, urgReceiptOrderItems, receiveOrderItems, urgMarginPay, cancelOrder, urgSentItem, shipOrderItems, closeOrder } from '@/api/order/order.js'
	import { confirmAfterSales, cancelAfterSales, updateBuyerShippingAddress } from '@/api/order/order.js'
	import moment from 'moment'
	import { onLoad, onUnload } from "@dcloudio/uni-app"
	import SelectAfterSalesTypePop from '../components/SelectAfterSalesTypePop/Index.vue'
	import SelectedCrownNumberList from '../components/SelectedCrownNumberList.vue'
	import RelatedBargainingRecords from '../components/RelatedBargainingRecords.vue'
	import EditPrice from '../components/EditPrice.vue'
	import BankNotes from "../../publish/goodsDetail/components/BankNotes.vue"
	import GoldCoinNumbersLabels from '../../publish/goodsDetail/components/GoldCoinNumbersLabels.vue'
	import PayPop from '@/components/payPop/PayPop.vue'
	import { diffTime, createChatEvent, getPublishPackageItemDTOList, getMoneyImgUrl, dealLabelInfos, goToNameAuth } from '@/utils/common.js'
	import { computed, reactive, ref, nextTick } from 'vue'
	import AddressPop from '@/components/addressPop/AddressPop.vue'
	import store from '@/store';
	const userId = computed(() => store.state.user.userId);
	const isAuthenticationBank = computed(() => [2, 3].includes(store.state.user.finishLevel))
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

	const specItemList = ref([])

	const MAP_TYPE = ref({
		0: '无封装',
		1: '封装',
		2: '评级',
	})

	const toggleEvent = () => {
		IS_SHOW_ALL.value = !IS_SHOW_ALL.value
	}

	const uploadImageList = computed(() => {
		return dataInfo.value.pictureDetails ? dataInfo.value.pictureDetails.split(',') : []
	})

	//跳回列表 非售后
	const goListPage = (type, msg = '操作成功', currentTabStatus = 0) => {
		uni.showToast({
			title: msg,
			duration: 2000
		})
		const url = (type == 1) ? `/pages/order/myBought/index?currentTabStatus=${currentTabStatus}` : `/pages/order/mySold/index?currentTabStatus=${currentTabStatus}`
		setTimeout(() => {
			uni.redirectTo({ url })
		}, 300)
	}
	//提醒发货
	const currentCargoDom = ref(null)
	const _sentExpireTime = ref('')
	const remindDeliverGoods = async (item) => {
		const { orderCode, nowTimeStamp, sentExpireTimeStamp, currentCargoStatus, sentExpireTime } = item
		if (currentCargoStatus) { //预售
			const days = diffTime(nowTimeStamp, sentExpireTimeStamp).d
			if (days >= 2) {
				_sentExpireTime.value = moment(sentExpireTime).format('YYYY年MM月DD日')
				currentCargoDom.value.open()
				return
			}
		}

		uni.showLoading({ title: '', mask: true })
		const res = await urgSentItem({ orderCode })
		if (res.code !== 200) return
		uni.showToast({
			title: '提醒成功',
			duration: 2000,
			icon: "none"
		})
	}

	/**
	 * 查看无物流
	 * trackingType: 1- 订单快递查询 2-审批拒绝快递查询 3-退货快递查询
	 * trackingNumbers: 1-trackingNumber 2-rejectTrackingNumbers 3- refundTrackingNumbers
	 * trackingCompany: 1-trackingCompany 2-rejectTrackingCompany 3- refundTrackingCompany
	 */
	const viewLogisticsTrail = () => {
		const { orderCode, trackingNumber, trackingCompany } = dataInfo.value
		uni.navigateTo({
			url: `/pages/order/orderDetail/logisticsTrail?orderCode=${orderCode}&trackingNumbers=${trackingNumber}&trackingCompany=${trackingCompany}&trackingType=1`
		})
	}

	//取消订单
	const cancelOrderPopDom = ref(null)
	const currentOrderCode = ref('')
	const canclOrderCallBack = async () => {
		uni.showLoading({ title: '', mask: true })
		const res = await cancelOrder({ orderCode: orderCode.value })
		cancelOrderPopDom.value.close()

		goListPage(1, '订单已取消')
	}

	//非担保交易关闭订单
	const closeOrderHandle = async (orderCode) => {
		uni.showLoading({ title: '', mask: true })
		const res = await closeOrder({ orderCode })
		goListPage(pageType.value, '关闭成功')
	}

	//确认订单
	const confirmOrder = async (orderCode) => {
		const params = {
			sentPictUrls: [],
			trackingNumber: '',
			orderCode,
		}
		uni.showLoading({ title: '', mask: true })
		const res = await shipOrderItems(params)
		if (res.code !== 200) return
		goListPage(2, '确认成功')
	}

	//申请售后
	const isShowAfterSales = ref(false)
	const selectAfterSalesDom = ref(null)
	//isUpdate是否更新售后，只显示退款
	const applyAfterSales = (orderSource, item, isUpdate = false) => {
		if (!isAuthenticationBank.value) {
			authPopDom.value.open()
			return
		}
		isShowAfterSales.value = true
		nextTick(() => {
			selectAfterSalesDom.value.openPop({ ...item, orderSource }, isUpdate)
		})
	}
	const authPopDom = ref(null)

	//售后 跳回列表售后
	const goToList = (type) => {
		uni.showToast({
			title: '操作成功',
			duration: 2000,
			icon: "none"
		})
		const url = (type == 1) ? '/pages/order/myBought/index?currentTabStatus=99' : '/pages/order/mySold/index?currentTabStatus=99'
		uni.redirectTo({ url })
	}

	const makePhoneCall = async (phoneNumber) => {
		uni.makePhoneCall({
			phoneNumber, // 电话号码
			success: function() {},
			fail: function() {}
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
		3: '已发货订单详情', //卖家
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
		return ((pageType.value === 1) ? BUYER_TITLE[orderStatus.value] : SELLER_TITLE[orderStatus.value]) || '订单详情'
	})

	const getAvatar = computed(() => {
		return ((pageType.value === 1) ? dataInfo.value.sellerAvatar :
			dataInfo.value.buyerAvatar) || '/static/images/profile.png'
	})
	// 复制
	const copyClipboar = async (value) => {
		uni.setClipboardData({
			data: value,
			success: function() {
				// console.log('success')
			}
		})
	}
	//提醒卖家付款
	const remidMarginPay = async (orderCode) => {
		uni.showLoading({ title: '', mask: true })
		const res = await urgMarginPay({ orderCode })
		if (res.code !== 200) return
		uni.showToast({
			title: '提醒成功',
			duration: 2000,
			icon: "none"
		})
	}

	//支付保证金
	const payMarginHandle = async () => {
		const { marginAmount, orderCode } = dataInfo.value
		payInfo.value.orderCode = orderCode
		payInfo.value.price = marginAmount
		payInfo.value.payHave = true
	}

	const invalidMarginPay = () => {
		uni.showToast({
			title: '还未到支付时间',
			duration: 2000,
			icon: "none"
		})
	}

	const timeup = () => {
		let time = setTimeout(() => {
			getOrderDetailHandle(orderCode.value)
			clearTimeout(time)
		}, 1500)
	}

	//提醒收货
	const remindHandle = async () => {
		uni.showLoading({ title: '', mask: true })
		const res = await urgReceiptOrderItems({ orderCode: orderCode.value })
		uni.hideLoading()
		if (res.code === 200) {
			uni.showToast({
				title: '催促成功',
				duration: 2000,
				icon: "none"
			})
		}
	}

	const editPriceEvent = (row) => {
		const { totalPrice, orderCode } = dataInfo.value
		editPriceDom.value.openPop({ totalPrice, orderCode })
	}

	//预览
	const previewImage = (i, list) => {
		const currentImg = list[i]
		uni.previewImage({
			current: currentImg,
			urls: list
		})
	}

	//确认收货
	const receiveOrderConfirm = ref(null)
	const receiveOrderItemsHandle = async () => {
		uni.showLoading({ title: '', mask: true })
		const res = await receiveOrderItems({ orderCode: orderCode.value })
		receiveOrderConfirm.value.close()
		if (res.code === 200) goListPage(1, '操作成功')
	}

	const orderTimeoutPopDom = ref(null)
	const getOrderDetailHandle = async (orderCode) => {
		uni.showLoading({ title: '', mask: true })
		const res = (pageType.value == 1) ? await getBuyerOrderDetail({ orderCode }) : await getSellerOrderDetail({ orderCode })
		uni.hideLoading()
		if (res.code !== 200) return
		const _data = res.data
		const { bargainDetailOrderInfoVO, packageDetailOrderInfoVO, commonDetailOrderInfoVO, purchaseDetailOrderInfoVO, grailPublishDetailOrderInfoVO, grailPurchaseDetailOrderInfoVO, storagePurchaseDetailOrderInfoVO, storagePublishDetailOrderInfoVO } = _data
		const _orderSource = res.data.orderSource
		orderSource.value = _orderSource
		const map = {
			'001': bargainDetailOrderInfoVO,
			'002': packageDetailOrderInfoVO,
			'003': commonDetailOrderInfoVO,
			'004': purchaseDetailOrderInfoVO,
			'006': grailPublishDetailOrderInfoVO, //大盘出售
			'005': grailPurchaseDetailOrderInfoVO, //大盘求购
			'007': storagePurchaseDetailOrderInfoVO, //寄售求购
			'008': storagePublishDetailOrderInfoVO, //寄售出售
		}
		const _dataInfo = map[_orderSource]
		dataInfo.value = _dataInfo
		console.log('dataInfo.value', dataInfo.value)
		const { itemImageUrl = '', pictureDetails = [], buyerUserId, sellerUserId } = dataInfo.value
		const _itemImageUrl = itemImageUrl ? itemImageUrl.split(',') : []
		const _pictureDetails = pictureDetails ? pictureDetails.split(',') : []
		imageList.value = [..._itemImageUrl, ..._pictureDetails]
		orderStatus.value = dataInfo.value.orderStatus
		// specItemList
		if (_dataInfo.goldCoinVOList && _dataInfo.goldCoinVOList.length) {
			specItemList.value = _dataInfo.goldCoinVOList[0].specItemList
		}
		//我卖出的待发货发货超时
		if ((dataInfo.value.transactionMode === 1) && pageType.value == 2 && dataInfo.value.orderStatus == 2) {
			const { nowTimeStamp, sentExpireTimeStamp } = dataInfo.value
			if ((nowTimeStamp - sentExpireTimeStamp) > 0) { //发货超时
				orderTimeoutPopDom.value.open()
			}
		}
	}

	const goToPublishDetail = () => {
		const { publishId, buyerUserId, sellerUserId, orderStatus, orderCode } = dataInfo.value
		let url = `/pages/publish/goodsDetail/index?id=${publishId}`
		if ([2, 3, 4, 10].includes(orderStatus)) {
			url += `&orderCode=${orderCode}`
		}
		uni.navigateTo({ url })
	}

	const goToPurchaseDetail = () => {
		const { purchaseOrderId, publishId, buyerUserId, sellerUserId, orderStatus, orderCode } = dataInfo.value
		let url = `/pages/publish/goodsDetail/purchaseIndex?id=${purchaseOrderId||publishId}`
		if (orderSource.value == '005') {
			url += '&orderType=16'
		}
		if ([2, 3, 4, 10].includes(orderStatus)) {
			url += `&orderCode=${orderCode}`
		}
		uni.navigateTo({ url })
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
		const { orderCode, orderStatus, sellerUserId, buyerUserId, descriptionDetails, productName, totalPrice, itemImageUrl = '', pictureDetails = '', productCategoryId = '', goldCoinSpecList = [] } = dataInfo.value
		let _img = ''
		let jumpDetailUrl = ''
		let crownNumbers = ''
		if (orderSource.value === '001') {
			crownNumbers = getCrownNumbers(dataInfo.value.crownNumbers)
		}
		if (['002', '003', '005', '006'].includes(orderSource.value)) {
			_img = itemImageUrl || pictureDetails.split(',')[0]
		}
		if (orderSource.value === '004') {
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

		createChatEvent((pageType.value == 1) ? sellerUserId : buyerUserId, _obj)
	}

	const addressHave = ref(false);
	const openAddress = () => {
		if (pageType.value == 1) {
			addressHave.value = true;
		}
	}
	const updateAddress = async (addressVo) => {
		console.log("addressVo: " + JSON.stringify(addressVo));
		const res = await updateBuyerShippingAddress({
			orderCode: orderCode.value,
			addressId: addressVo.id
		})
		if (res.code == 200) {
			getOrderDetailHandle(orderCode.value);
		}
	}


	onLoad((e) => {
		if (e.orderStatus) { orderStatus.value = e.orderStatus * 1 }
		if (e.pageType) { pageType.value = e.pageType * 1 }
		if (e.orderSource) { orderSource.value = e.orderSource }
		if (e.sellerUserId) {
			pageType.value = (e.sellerUserId == userId.value) ? 2 : 1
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

		.red {
			color: #FF5500 !important;
		}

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

			.text-bianji {
				font-weight: 400;
				font-size: 26rpx;
				color: #BF7D2B;
				line-height: 26rpx;
				position: absolute;
				top: 24rpx;
				right: 20rpx;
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
		min-width: 115rpx;
		margin-left: 10rpx;
	}

	.btn.line2-spe {
		line-height: 30rpx;
		padding: 9rpx 30rpx 0;
	}
</style>