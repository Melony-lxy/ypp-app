<template>
	<view class="view-order-detail">
		<view class="view-head">
			<image @click="backClick" class="image-head" src="/static/images/head/back_image.png"></image>
			<view class="text-th">订单详情</view>
			<view class="center-style view-jsms">
				<image style="width: 28rpx; height: 28rpx; margin-right: 8rpx;" src="/static/images/consignmentWarehouse/house-order.png"></image>
				<view class="mode-text">寄售模式</view>
			</view>
		</view>
		<view class="view-body">
			<view class="view-tishi-box" v-if="orderStatus==4">
				<view class="text-tip-name">{{orderStatusDesc}}</view>
				<view class="text-tip-desc">{{getTitleDesc()}}</view>
			</view>
			<view class="view-detail-box">
				<view class="center-style">
					<image style="width: 56rpx; height: 56rpx; margin-right: 8rpx; border-radius: 100%;" :src="getAvatar || '/static/images/profile.png'"></image>
					<view class="nickname-text">{{ pageType === 1 ? dataInfo?.sellerNickName : dataInfo?.buyerNickName }}</view>
				</view>
				<view class="center-style" style="margin-top: 20rpx;" v-if="dataInfo?.orderKind==6000||dataInfo?.orderKind==7000">
					<image class="image-ls" :src="imageList[0]" mode="widthFix"></image>
					<view style="display: flex; flex-direction: column; flex: 1;">
						<view class="between-style">
							<view class="product-name">{{ dataInfo?.productName}}</view>
							<image style="width: 16rpx; height: 24rpx;margin-left: 6rpx;" src="/static/images/mine/extend-light-grey.png"></image>
						</view>
						<view class="between-style" style="margin-top: 20rpx;">
							<view class="tag-text" v-if="dataInfo&&dataInfo.labelInfos">标签:{{ dealLabelInfos(dataInfo.labelInfos) }}</view>
							<view class="quantity-text">数量:{{dataInfo?.totalCount}}{{unit}}</view>
						</view>
						<view class="between-style" style="margin-top: 28rpx;">
							<view class="price-text">¥{{dataInfo?.totalPrice}}</view>
							<view class="price-bzj">保证金：¥{{dataInfo?.marginAmount}}</view>
						</view>
					</view>
				</view>
				<template v-if="dataInfo?.orderKind==6001||dataInfo?.orderKind==7001">
					<view style="margin-top: 20rpx;" @click="goToProductDetail2(item)" v-for="(item,index) in dataInfo?.cartOrderItemVOList">
						<view class="center-style">
							<image class="image-ls2" :src="item.itemImageUrl" mode="aspectFit"></image>
							<view style="display: flex; flex-direction: column; flex: 1;">
								<view class="between-style">
									<view class="product-name">{{ item.productName}}</view>
									<image style="width: 16rpx; height: 24rpx;margin-left: 6rpx;" src="/static/images/mine/extend-light-grey.png"></image>
								</view>
								<view class="between-style" style="margin-top: 20rpx;">
									<view class="tag-text" v-if="item&&item.labelInfos">标签:{{ dealLabelInfos(item.labelInfos) }}</view>
									<view class="quantity-text">数量:{{item?.quantity}}{{unit}}</view>
								</view>
							</view>
						</view>
						<view class="between-style" style="margin-top: 12rpx;">
							<view class="price-text">¥{{item?.totalPrice}}</view>
							<view class="center-style">
								<view v-if="item?.marginAmount>0" class="quantity-text" style="margin-right: 16rpx;">保证金:¥{{item?.marginAmount}}</view>
								<view class="price-dj">单价:¥{{item?.unitPrice}}</view>
							</view>
						</view>
						<view style="border: 1rpx solid #F3F3F3; margin: 24rpx 0 20rpx;"></view>
					</view>
				</template>
				<view class="text-gmghbq">商品详情</view>
				<!-- <view class="view-yellow-box">
					<view class="product-tag-content" v-if="dataInfo&&dataInfo.labelInfos">{{ `${JSON.parse(dataInfo.labelInfos).tagName}` }}</view>
					<view class="purchase-quantity">数量:{{dataInfo?.totalCount}}{{unit}}</view>
					<view class="center-style" style="margin-top: 24rpx;">
						<view class="price-label">单价:</view>
						<view class="price-value">¥390</view>
					</view>
				</view> -->

				<view class="between-style" style="margin-top: 36rpx;">
					<view class="text-black-name">订单编号:</view>
					<view class="center-style">
						<text class="text-grey-zhi">{{ orderCode }}&nbsp;|&nbsp;</text>
						<text class="text-black-name" @click="copyClipboar(orderCode)">复制</text>
					</view>
				</view>
				<view class="between-style" style="margin-top: 36rpx;">
					<view class="text-black-name">创建时间:</view>
					<view class="text-grey-zhi">{{ dataInfo?.createTime }}</view>
				</view>
				<view class="between-style" style="margin-top: 36rpx;">
					<view class="text-black-name">数量:</view>
					<view class="text-black-zhi">{{dataInfo?.totalCount}}{{unit}}</view>
				</view>
				<view class="between-style" style="margin-top: 36rpx;">
					<view class="text-black-name">交易单价:</view>
					<view class="text-black-zhi">¥{{(dataInfo?.totalPrice/dataInfo?.totalCount).toFixed(2)}}</view>
				</view>
				<view class="between-style" style="margin-top: 36rpx;">
					<view class="text-black-name">成交总价:</view>
					<view class="text-red-zhi">¥{{dataInfo?.totalPrice}}</view>
				</view>
				<view class="between-style" style="margin-top: 36rpx;">
					<view class="text-black-name">保证金:</view>
					<view class="text-red-zhi">¥{{dataInfo?.marginAmount}}</view>
				</view>
				<view class="text-grey-duan">*为保障交易的公平与效率，特制定以下保证金使用规则：</view>
				<view class="text-grey-duan">支付时限规定：若您未在规定时间内完成货款支付，系统将自动关闭订单，所缴纳的保证金将不予退还。</view>
				<view class="text-grey-duan">交易完成后退还：订单交易完成后，保证金将按原支付路径全额退还。</view>

			</view>
		</view>
		<view class="view-foot">
			<view class="center-style">
				<view class="shu-center-style" style="margin-right: 48rpx;" @click="contactFn">
					<image src="/static/images/order/contact.png"></image>
					联系
				</view>
				<view class="shu-center-style" style="margin-right: 48rpx;" @click="makePhoneCallOther((pageType==1) ? dataInfo.sellerUserPhone : dataInfo.buyerUserPhone)">
					<image src="/static/images/order/phone-gray.png"></image>
					电话
				</view>
				<view class="shu-center-style" style="margin-right: 48rpx;" v-if="pageType==1&&dataInfo?.orderStatus==1" @click="customConfirmQx.open()">
					<image src="/static/images/order/cancel.png"></image>
					取消
				</view>
			</view>

			<view class="center-style" v-if="pageType==2&&dataInfo?.orderStatus==1&&orderSource=='007'">
				<button :disabled="Boolean(diffTime(dataInfo?.nowTimeStamp, dataInfo?.marginCoolingOffTimeStamp))" class="label-white" style="margin-right: 24rpx;" @click="payMarginHandle()">取消订单</button>
				<!-- <button class="label-yellow">提醒付款</button> -->
			</view>


			<!-- <view class="center-style">
				<label class="label-yellow">查看仓库</label>
			</view> -->
			<view class="center-style" v-if="pageType==1&&dataInfo?.orderStatus==1">
				<view class="shu-center-style" style="margin-right: 16rpx;">
					<view>合计:</view>
					<view class="text-price1">¥{{dataInfo?.totalPrice}}</view>
				</view>
				<view class="shu-center-style view-qzf" @click="toPay()">
					<view class="text-qzf">去支付</view>
					<view class="center-style">
						<view class="text-sy">剩余</view>
						<uni-countdown :show-day="false" :hour="12" :minute="12" :second="12"></uni-countdown>
					</view>
				</view>
			</view>
		</view>

		<self-confirm ref="customConfirmQx" title="确认取消" @sumitEvent="canclOrderCallBack">
			<view style="width: 100%;" v-if="orderSource=='007'">
				由于大盘交易的特殊性，取消订单需要
				<text style="color: #FF5500;">将您的保证金¥{{marginAmount}}赔付给对方</text>
				，确定要取消该订单吗？
			</view>
			<view style="width: 100%; display: flex; justify-content: center;" v-if="orderSource=='008'">确定要取消该订单吗？</view>
		</self-confirm>
		<self-confirm ref="customConfirmFq" title="确认收货" confirmText="去支付" @sumitEvent="payInfo.payHave=true">
			<view style="width: 100%;">
				由于大盘交易的特殊性，取消订单需要
				<text style="color: #FF5500;">缴纳违约金¥{{payInfo.price}}(商品金额*保证金比例)</text>
				，确定要取消该订单吗？
			</view>
		</self-confirm>
		<orderMergePay v-if="ifOrderMergePay" :orderPrice="orderPrice" :publishPrice="publishPrice" :orderCodeAndAmountVOList="payInfo.orderCodeAndAmountVOList" :publishOrderVO="payInfo.publishOrderVO" @mergeCallBack="mergeCallBackMethod" @close="ifOrderMergePay=false" />
		<!-- 支付 -->
		<PayPop v-if="payInfo.payHave" @close="payInfo.payHave = false" :orderCode="payInfo.orderCode" :type="payInfo.type" :orderCodeAndAmountVOList="payInfo.orderCodeAndAmountVOList" :publishOrderVO="payInfo.publishOrderVO" :orderPageStatus="13" :jumpUrlParams="jumpUrlParams" :price="payInfo.price" />
	</view>
</template>

<script setup>
	import { onLoad, onUnload } from "@dcloudio/uni-app";
	import { computed, reactive, ref, nextTick } from 'vue';
	import { getBuyerOrderDetail, getSellerOrderDetail, cancelOrder, choosePaymentType } from '@/api/order/order.js'
	import { diffTime, createChatEvent, dealLabelInfos, makePhoneCall } from '@/utils/common.js';
	import PayPop from '@/components/payPop/PayPop.vue';
	import store from '@/store';
	import orderMergePay from '@/components/orderMergePay/orderMergePay.vue';
	const userId = computed(() => store.state.user.userId);


	const orderStatus = ref('')
	const orderStatusDesc = ref('')
	const pageType = ref(1) //1：我买到的 2:我卖出的
	const orderSource = ref('001') // 001 议价订单 002 发布订单
	const isCreateHuiFuOrder = ref(0)
	const marginAmount = ref(0)
	const violationExecuteTime = ref(0)
	const orderCode = ref('')
	const unit = ref('')
	const dataInfo = ref(null)
	const payHave = ref(false)
	const imageList = ref([])
	const jumpUrlParams = ref('')

	const customConfirmQx = ref(null);
	const customConfirmFq = ref(null);

	const payInfo = ref({
		payHave: false,
		orderCode: '',
		type: 0,
		price: '',
		orderCodeAndAmountVOList: [],
		publishOrderVO: {},
	})

	const ifOrderMergePay = ref(false);
	const orderPrice = ref(false);
	const publishPrice = ref(false);
	const mergeCallBackMethod = () => {
		ifOrderMergePay.value = false;
		payInfo.value.payHave = true;
	}

	const getAvatar = computed(() => {
		return ((pageType.value === 1) ? dataInfo.value?.sellerAvatar : dataInfo.value?.buyerAvatar) || '/static/images/profile.png';
	})

	const backClick = () => {
		uni.navigateBack({ delta: 1 })
	}

	// 复制
	const copyClipboar = async (value) => {
		uni.setClipboardData({
			data: value,
			success: function() {
				// console.log('success')
			}
		})
	}

	const cancleOrder = () => {
		customConfirmQx.value.open();
	}

	const ifPayDou = ref(false);
	/** 支付 */
	const toPay = async () => {
		console.log('进来支付了');
		try {
			if (ifPayDou.value) return
			ifPayDou.value = true;
			const { totalPrice, orderCode } = dataInfo.value
			uni.showLoading({})
			const res = await choosePaymentType({ orderCode: orderCode })
			if (res.code == 200) {
				const data = res.data;
				if (data.matchAccessPaymentPage) {
					payInfo.value.type = 0
					payInfo.value.orderCode = orderCode
					payInfo.value.price = totalPrice
					payInfo.value.payHave = true
				}
				if (data.matchAccessCartPayment) {
					payInfo.value.type = 4
					payInfo.value.orderCodeAndAmountVOList = data.matchAccessCartPaymentInfo.orderCodeAndAmountVOList || []
					payInfo.value.publishOrderVO = data.matchAccessCartPaymentInfo.publishOrderVO || {}
					payInfo.value.price = 0
					if (payInfo.value.orderCodeAndAmountVOList && payInfo.value.orderCodeAndAmountVOList.length > 0) {
						orderPrice.value = payInfo.value.orderCodeAndAmountVOList.reduce((sum, item) => sum + item.amount, 0);
						payInfo.value.price += orderPrice.value;
					}
					if (payInfo.value.publishOrderVO && payInfo.value.publishOrderVO.marginAmount) {
						publishPrice.value = payInfo.value.publishOrderVO.marginAmount
						payInfo.value.price += publishPrice.value
					}
					ifOrderMergePay.value = true;
				}
			}
		} catch (error) {
			console.log("error: " + JSON.stringify(error));
		} finally {
			uni.hideLoading();
			ifPayDou.value = false;
		}

	}

	const payMarginHandle = async () => {
		payInfo.value.orderCode = orderCode.value
		payInfo.value.price = marginAmount.value
		payInfo.value.type = 1
		customConfirmFq.value.open();
		// payInfo.value.payHave = true
	}

	const canclOrderCallBack = async () => {
		uni.showLoading({ title: '', mask: true })
		const res = await cancelOrder({ orderCode: orderCode.value })
		customConfirmQx.value.close()
		uni.hideLoading()
		uni.showToast({
			title: '订单已取消',
			duration: 2000
		})
		// reLoadPage()	
		getOrderDetailHandle(orderCode.value)
	}

	const getTitleDesc = () => {
		if (orderStatus.value == 4) {
			if (pageType.value == 1) {
				return '此订单为寄售模式，该商品已转入您的寄售仓库。'
			} else if (pageType.value == 2) {
				return '此订单为寄售模式，该商品已从您的寄售仓库转出。'
			}
		} else if (orderStatus.value == 91) {
			if (isCreateHuiFuOrder.value == 5) {
				return '双方无责违约。'
			}
			if (pageType.value == 1) {
				if (isCreateHuiFuOrder.value == 2) {
					return `因对方取消订单，¥${marginAmount.value}保证金已赔付到您的账户。`
				} else if (isCreateHuiFuOrder.value == 3) {
					return `因您取消订单，¥${marginAmount.value}保证金已赔给对方。`
				} else if (isCreateHuiFuOrder.value == 4) {
					return `对方超时未支付，¥${marginAmount.value}保证金已赔付到您的账户。`
				} else if (isCreateHuiFuOrder.value == -2) {
					return `因对方取消订单，¥${marginAmount.value}保证金将在${violationExecuteTime.value}赔付到您的账户。`
				} else if (isCreateHuiFuOrder.value == -3) {
					return `因您取消订单，¥${marginAmount.value}保证金将在${violationExecuteTime.value}赔给对方。`
				} else if (isCreateHuiFuOrder.value == -4) {
					return `对方超时未支付，¥${marginAmount.value}保证金将在${violationExecuteTime.value}赔付到您的账户。`
				}
			} else if (pageType.value == 2) {
				if (isCreateHuiFuOrder.value == 3) {
					return `因对方取消订单，¥${marginAmount.value}保证金已赔付到您的账户。`
				} else if (isCreateHuiFuOrder.value == 2) {
					return `因您取消订单，¥${marginAmount.value}保证金已赔给对方。`
				} else if (isCreateHuiFuOrder.value == 4) {
					return `对方超时未支付，¥${marginAmount.value}保证金已赔付到您的账户。`
				} else if (isCreateHuiFuOrder.value == -3) {
					return `因对方取消订单，¥${marginAmount.value}保证金将在${violationExecuteTime.value}赔付到您的账户。`
				} else if (isCreateHuiFuOrder.value == -2) {
					return `因您取消订单，¥${marginAmount.value}保证金将在${violationExecuteTime.value}赔给对方。`
				} else if (isCreateHuiFuOrder.value == -4) {
					return `对方超时未支付，¥${marginAmount.value}保证金将在${violationExecuteTime.value}赔付到您的账户。`
				}
			}
		}
	}

	const contactFn = () => {
		const { orderCode, orderStatus, sellerUserId, buyerUserId, descriptionDetails, productName, totalPrice, itemImageUrl = '', pictureDetails = '', productCategoryId = '', goldCoinSpecList = [] } = dataInfo.value
		let _img = ''
		let jumpDetailUrl = ''
		let crownNumbers = ''
		_img = itemImageUrl || pictureDetails.split(',')[0]
		jumpDetailUrl = `/pages/consignmentWarehouse/orderDetail/orderDetail?orderCode=${orderCode}&sellerUserId=${sellerUserId}`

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

	const makePhoneCallOther = async (phoneNumber) => {
		uni.makePhoneCall({
			phoneNumber, // 电话号码
			success: function() {},
			fail: function() {}
		})
	}


	const goToProductDetail = () => {
		const { publishId, buyerUserId, sellerUserId, orderStatus, orderCode } = dataInfo.value
		let url = '';
		if (orderSource.value == '007') {
			url = `/pages/publish/goodsDetail/purchaseIndex?id=${publishId}&orderType=18`
		} else if (orderSource.value == '008') {
			url = `/pages/publish/goodsDetail/index?id=${publishId}`
		}
		if ([2, 3, 4, 10].includes(orderStatus)) {
			url += `&orderCode=${orderCode}`
		}
		uni.navigateTo({ url })
	}

	const goToProductDetail2 = (item) => {
		const { orderStatus, orderCode } = dataInfo.value
		const { publishId, totalPrice, quantity } = item
		let url = '';
		if (orderSource.value == '007') {
			url = `/pages/publish/goodsDetail/purchaseIndex?id=${publishId}&orderType=18`
		} else if (orderSource.value == '008') {
			url = `/pages/publish/goodsDetail/index?id=${publishId}`
		}
		if ([2, 3, 4, 10].includes(orderStatus)) {
			url += `&orderTotalPrice=${totalPrice}&orderTotalCount=${quantity}`
			url += `&orderCode=${orderCode}`
		}
		uni.navigateTo({ url })
	}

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
		// console.log('dataInfo.value', dataInfo.value)
		const { itemImageUrl = '', pictureDetails = [], buyerUserId, sellerUserId } = dataInfo.value
		const _itemImageUrl = itemImageUrl ? itemImageUrl.split(',') : []
		const _pictureDetails = pictureDetails ? pictureDetails.split(',') : []
		imageList.value = [..._itemImageUrl, ..._pictureDetails]
		orderStatus.value = dataInfo.value.orderStatus
		orderStatusDesc.value = dataInfo.value.orderStatusDesc
		isCreateHuiFuOrder.value = dataInfo.value.isCreateHuiFuOrder
		marginAmount.value = dataInfo.value.marginAmount || 0
		violationExecuteTime.value = dataInfo.value.violationExecuteTime || ''
		unit.value = res.data.unit
	}
	onLoad((e) => {
		orderCode.value = e.orderCode
		jumpUrlParams.value = `?orderCode=${orderCode.value}`;
		if (e.orderStatus) {
			orderStatus.value = e.orderStatus * 1
			jumpUrlParams.value += `&orderStatus=${orderStatus.value}`
		}
		if (e.pageType) {
			pageType.value = e.pageType * 1
			jumpUrlParams.value += `&pageType=${pageType.value}`
		}
		if (e.orderSource) {
			orderSource.value = e.orderSource
			jumpUrlParams.value += `&orderSource=${orderSource.value}`
		}
		if (e.sellerUserId) {
			pageType.value = (e.sellerUserId == userId.value) ? 2 : 1
			jumpUrlParams.value += `&sellerUserId=${e.sellerUserId}`
		}
		getOrderDetailHandle(e.orderCode)
	})
</script>

<style scoped lang="scss">
	.center-style {
		display: flex;
		flex-direction: row;
		align-items: center;
	}

	.shu-center-style {
		display: flex;
		flex-direction: column;
		align-items: center;
	}

	.between-style {
		display: flex;
		flex-direction: row;
		align-items: center;
		justify-content: space-between;
	}

	.view-order-detail {
		width: 100vw;
		height: 100vh;
		display: flex;
		flex-direction: column;
		font-family: PingFangSC, PingFang SC;
		background: #F8F8F8;

		.view-head {
			width: 100vw;
			height: 226rpx;
			background: #FFFFFF;
			display: flex;
			justify-content: center;
			position: relative;

			.image-head {
				width: 48rpx;
				height: 48rpx;
				position: absolute;
				top: 118rpx;
				left: 16rpx;
			}

			.text-th {
				font-weight: 500;
				font-size: 34rpx;
				color: #2C2E3A;
				line-height: 34rpx;
				margin-top: 126rpx;
			}

			.view-jsms {
				position: absolute;
				bottom: 20rpx;
			}

			.mode-text {
				font-weight: 500;
				font-size: 24rpx;
				color: #FFC400;
				line-height: 24rpx;
			}
		}

		.view-body {
			flex: 1;
			display: flex;
			flex-direction: column;
			overflow-y: auto;
			padding: 0 28rpx;

			.view-tishi-box {
				// height: 204rpx;
				background: url('/static/images/consignmentWarehouse/order-detail-bottom.png'), linear-gradient(180deg, #FFFDF4 0%, #FFFFFF 100%);
				background-repeat: no-repeat;
				background-size: auto 100%;
				background-position: right;
				border-radius: 12rpx;
				margin-top: 20rpx;
				padding: 28rpx 24rpx;

				.text-tip-name {
					font-weight: 600;
					font-size: 34rpx;
					color: #2C2E3A;
					line-height: 34rpx;
				}

				.text-tip-desc {
					font-weight: 400;
					font-size: 26rpx;
					color: #BF7D2B;
					line-height: 40rpx;
					margin-top: 16rpx;
				}

			}

			.view-detail-box {
				margin-top: 20rpx;
				margin-bottom: 32rpx;
				padding: 28rpx 20rpx;
				background: #FFFFFF;
				border-radius: 12rpx;

				.image-ls {
					width: 160rpx;
					height: 160rpx;
					border-radius: 12rpx;
					// border: 1rpx solid;
					margin-right: 16rpx;
				}

				.image-ls2 {
					width: 90rpx;
					height: 90rpx;
					border-radius: 12rpx;
					// border: 1rpx solid;
					margin-right: 16rpx;
				}

				.nickname-text {
					font-weight: 400;
					font-size: 28rpx;
					color: #656565;
					line-height: 28rpx;
				}

				.contact-text {
					font-weight: 600;
					font-size: 26rpx;
					color: #FFC400;
					line-height: 26rpx;
				}

				.product-name {
					font-weight: 500;
					font-size: 30rpx;
					color: #2C2E3A;
					line-height: 30rpx;
				}

				.tag-text {
					font-weight: 400;
					font-size: 26rpx;
					color: #656565;
					line-height: 26rpx;
				}

				.quantity-text {
					font-weight: 400;
					font-size: 26rpx;
					color: #ABABAB;
					line-height: 26rpx;
				}

				.price-text {
					font-weight: 600;
					font-size: 34rpx;
					color: #2C2E3A;
					line-height: 34rpx;
				}

				.price-bzj {
					font-weight: 400;
					font-size: 26rpx;
					color: #2C2E3A;
					line-height: 26rpx;
				}

				.price-dj {
					font-weight: 400;
					font-size: 24rpx;
					color: #FF5500;
					line-height: 24rpx;
				}


				.deposit-text {
					font-weight: 400;
					font-size: 26rpx;
					color: #2C2E3A;
					line-height: 26rpx;
				}

				.notice-text {
					font-weight: 400;
					font-size: 28rpx;
					color: #BF7D2B;
					line-height: 28rpx;
				}

				.text-gmghbq {
					font-weight: 600;
					font-size: 28rpx;
					color: #ABABAB;
					line-height: 28rpx;
					margin-top: 28rpx;
				}

				.view-yellow-box {
					margin: 20rpx 0;
					padding: 24rpx 20rpx 36rpx;
					background: #FFF8EE;
					border-radius: 12rpx;

					.product-tag-content {
						font-weight: 600;
						font-size: 30rpx;
						color: #2C2E3A;
						line-height: 30rpx;
					}


					.purchase-quantity {
						font-weight: 400;
						font-size: 28rpx;
						color: #656565;
						line-height: 28rpx;
						margin-top: 20rpx;
					}

					.price-label {
						font-weight: 400;
						font-size: 24rpx;
						color: #656565;
						line-height: 24rpx;
					}

					.price-value {
						font-weight: 600;
						font-size: 28rpx;
						color: #FF5500;
						line-height: 28rpx;
					}
				}

				.text-black-name {
					font-weight: 400;
					font-size: 28rpx;
					color: #2C2E3A;
					line-height: 28rpx;
				}

				.text-black-zhi {
					font-weight: 600;
					font-size: 28rpx;
					color: #2C2E3A;
					line-height: 28rpx;
				}

				.text-red-zhi {
					font-weight: 600;
					font-size: 28rpx;
					color: #FF5500;
					line-height: 28rpx;
				}

				.text-grey-zhi {
					font-weight: 400;
					font-size: 28rpx;
					color: #ABABAB;
					line-height: 28rpx;
				}

				.text-grey-duan {
					font-weight: 400;
					font-size: 24rpx;
					color: #C2C2C2;
					line-height: 38rpx;
				}
			}
		}

		.view-foot {
			width: 100vw;
			height: 172rpx;
			padding: 26rpx 28rpx 56rpx;
			background: #FFFFFF;
			box-shadow: 0rpx -1rpx 0rpx 0rpx #EBEBEB;
			display: flex;
			justify-content: space-between;

			.text-price1 {
				font-weight: 600;
				font-size: 34rpx;
				color: #FF5500;
				line-height: 34rpx;
			}

			image {
				width: 44rpx;
				height: 44rpx;
				margin-bottom: 10rpx;
			}

			.label-yellow {
				background: #FFC400 !important;
				color: #FFFFFF;
			}

			.label-white {
				border: 2rpx solid #D8D8D8;
				background: #FFFFFF !important;
				color: #2C2E3A;
			}

			button {
				background: none !important;
				padding: 24rpx 40rpx;
				border-radius: 46rpx;
				margin: 0;
				font-family: PingFangSC, PingFang SC;
				font-weight: 400;
				font-size: 28rpx;
				line-height: 28rpx;

				&:after {
					display: none;
				}
			}

			::v-deep {
				uni-button[disabled] {
					opacity: 0.3;
				}
			}

			.view-qzf {
				width: 250rpx;
				height: 90rpx;
				background: #FFC400;
				border-radius: 46rpx;
				display: flex;
				align-items: center;
				justify-content: center;

				.text-qzf {
					font-weight: 600;
					font-size: 28rpx;
					color: #FFFFFF;
					line-height: 28rpx;
					margin-bottom: 10rpx;
				}

				.text-sy {
					font-weight: 400;
					font-size: 24rpx;
					color: #BF7D2B;
					line-height: 24rpx;
				}

				::v-deep {

					.uni-countdown__number,
					.uni-countdown__splitor {
						font-weight: 400 !important;
						font-size: 24rpx !important;
						color: #BF7D2B !important;
						line-height: 24rpx !important;
						font-family: PingFangSC, PingFang SC !important;
					}
				}
			}

		}
	}
</style>