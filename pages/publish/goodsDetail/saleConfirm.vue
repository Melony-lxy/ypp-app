<template>
	<view class="container">
		<custom-nav-bar>确认出售</custom-nav-bar>
		<view class="view-body" v-if="dataObj">
			<view class="card-section goods-panel price-detail">
				<view class="header-title" v-if="_params">
					<image class="icon-type" :src="(_params.businessType == 0) ? '/static/images/information/personal.png' : '/static/images/information/enterprise.png'"></image>
					{{ _params.nickName }}
				</view>
				<view class="goods-box">
					<view class="img-panel">
						<image class="img" :src="bannerList[0]" mode="heightFix"></image>
					</view>
					<view class="right-info">
						<view style="display: flex; align-items: center; margin-bottom: 10rpx;">
							<view class="title-product">{{ dataObj.productName }}</view>
							<template v-if="orderType===18">
								<image style="width: 32rpx; height: 32rpx; margin-left: 8rpx;" src="/static/images/consignmentWarehouse/house-order.png"></image>
								<view class="mode-text">寄售模式</view>
							</template>
						</view>
						<view class="sub-info">
							总数量:{{dataObj.identifyQuantity}}{{dataObj.unit}}&nbsp;&nbsp;&nbsp;&nbsp;单价:¥{{dataObj.transactionUnitPrice}}
						</view>
						<view class="price"><text class="unit">总价: </text><text class="value">¥{{ dataObj.totalSellingPrice||dataObj.totalPrice||0 }}</text></view>
					</view>
				</view>
				<view class="sub-desc" v-if="dataObj.descriptionDetails">
					{{dataObj.descriptionDetails}}
				</view>
				<view class="sub-desc" v-if="markInfo">
					标签：{{markInfo}}
				</view>
				<view class="item-row">
					<view class="label">出售数量</view>
					<view class="value" style="display: flex; align-items: center;">
						<view class="view-shu-add">
							<image :src="`/static/images/consignmentWarehouse/subtract${identifyQuantity<=minimumConfirmationQuantity?'-none':''}.png`" @click="clickSubtract()"></image>
							<view class="text-shu" @click="ifAddQuantityPop=true">{{identifyQuantity}}</view>
							<image :src="`/static/images/consignmentWarehouse/add${identifyQuantity>=maxConfirmationQuantity?'-none':''}.png`" @click="clickAdd()"></image>
						</view>
						<text style="margin-left: 20rpx;">{{ dataObj.unit }}</text>
					</view>
				</view>
				<view class="item-row" v-if="orderType===18">
					<view class="label">我的库存</view>
					<view class="value">{{userFloatStock}}{{ dataObj.unit }}</view>
				</view>
				<view class="item-row">
					<view class="label">交易单价</view>
					<view class="value"><text class="unit">¥</text><text class="value">{{ dataObj.transactionUnitPrice }}</text>/{{ dataObj.unit }}</view>
				</view>
				<view class="item-row">
					<view class="label">最小确认数量</view>
					<view class="value"><text class="value">{{ dataObj.minimumConfirmationQuantity }}</text>{{ dataObj.unit }}</view>
				</view>
				<view class="item-row">
					<view class="label">出售总价</view>
					<view class="value"><text class="unit">¥</text><text class="value">{{ total }}</text></view>
				</view>
				<view class="item-row">
					<view class="label">保证金</view>
					<view class="value orange">
						<block v-if="dataObj.needTradeMargin">
							<text class="unit">¥</text>
							<text class="value">{{ marginAmount }}</text>
						</block>
						<block v-else>无</block>
					</view>
				</view>
				<view class="text-jinggao" v-if="orderType===16">
					*此商品采用保证金交易:为保护买卖双方的利益，双方都需要缴纳保证金。如有违约行为，违约方将被扣除保证金。
				</view>
				<template v-if="orderType===18">
					<view class="text-jinggao">
						*为保障交易双方的合法权益，平台对订单取消及保证金的使用作如下规定：
					</view>
					<view class="text-jinggao">
						1. 买家取消订单：若订单因买方原因被取消，平台将依据规则将买家所缴纳的保证金作为补偿支付给您。
					</view>
					<view class="text-jinggao">
						2. 卖家取消订单：如您在订单提交后因个人原因需取消订单，可支付相应违约金进行取消。
					</view>
				</template>
				<view v-if="orderType!==16&&orderType!==18">
					<label class="check-box" :class="agreeMarginRules && 'active'" @click="agreeMarginRules = !agreeMarginRules">
						<text class="check-icon"></text>
						<text style="color: #00B0F9;">同意保证金规则</text>
					</label>
					<view @click="handlePrivacy(5, '保证金说明')" style="display: inline-block; vertical-align: middle; margin-left: 20rpx;">
						<text class="help-info"><uni-icons custom-prefix="custom-icon" color="#ccc" type="help" size="22"></uni-icons></text>
					</view>
				</view>
				<view class="item-row" v-if="orderType!==18">
					<view class="label">邮费</view>
					<view class="value">包邮</view>
					<!-- <view class="value orange"><text class="unit">¥</text><text class="value">0</text></view> -->
				</view>
			</view>

		</view>
		<!-- 实名认证pop -->
		<custom-confirm ref="authPopDom" title="实名认证" @sumitEvent="goToNameAuth" :maskClick="false" confirmText="去实名">
			<view style="text-align: center;">您还未实名认证，请先去实名哦～</view>
		</custom-confirm>
		<view class="fixed-bottom" v-if="dataObj">
			<button v-if="orderType===16" class="btn-submit" @click="submitBzjHandle">支付保证金</button>
			<button v-else class="btn-submit" @click="submitHandle">提交订单</button>
		</view>
		<PayPop v-if="payHave" @close="closePayPop" :orderPageStatus="2" :type="1" :orderCode="orderCode" :price="marginAmount" />
		<addQuantityPop v-if="ifAddQuantityPop" @close="ifAddQuantityPop=false" @quantityCallback="dealQuantityCallback" :min="Number(minimumConfirmationQuantity)" :max="Number(maxConfirmationQuantity)" :identifyQuantity="Number(identifyQuantity)" />
	</view>
</template>

<script setup>
	import { computed, ref, reactive } from "vue"
	import { getPurchaseDetail, purchaseOrderSave, gePublishDetail, queryUserFloatStock } from '@/api/publish/publish.js'
	import { onLoad, onUnload } from "@dcloudio/uni-app"
	import config from '@/config.js'
	import { getPublishPackageItemDTOList, goToNameAuth, getMoneyImgUrl, dealLabelInfos } from '@/utils/common.js'
	import store from '@/store'
	import PayPop from '@/components/payPop/PayPop.vue'
	import addQuantityPop from '@/components/addQuantityPop/addQuantityPop.vue'
	const isAuthenticationBank = computed(() => [2, 3].includes(store.state.user.finishLevel))
	const addressId = ref('')
	const globalConfig = ref(config)

	const dataObj = ref(null)
	const payHave = ref(false)
	const orderCode = ref('')
	const id = ref('')
	const addressInfo = ref(null)
	const pageType = ref(1) //pageType 1:是从发布订单详情中跳转过来的 2:是从订单列表跳转过来的 6求购
	const _params = ref(null)
	const authPopDom = ref(null)
	const agreeMarginRules = ref(true)

	const bannerList = ref('')
	const tabCategoryType = ref('')
	const coinList = ref([])
	const markInfo = ref('')
	const orderType = ref('')

	const userFloatStock = ref(0)

	const identifyQuantity = ref(1)
	const minimumConfirmationQuantity = ref(1)
	const maxConfirmationQuantity = ref(1)

	const total = computed(() => {
		return (dataObj.value.transactionUnitPrice * identifyQuantity.value).toFixed(2)
	})
	const marginAmount = computed(() => {
		return (dataObj.value.transactionUnitPrice * identifyQuantity.value * dataObj.value.tradingMarginRatio).toFixed(2)
	})

	const clickAdd = () => {
		if (identifyQuantity.value >= maxConfirmationQuantity.value) {
			return
		}
		identifyQuantity.value++;

	};
	const clickSubtract = () => {
		if (identifyQuantity.value <= minimumConfirmationQuantity.value) {
			return
		}
		identifyQuantity.value--;
	};


	const getPurchaseDetailHandle = async (publishOrderId) => {
		uni.showLoading({ title: '' })
		//const ajaxUrl = gePublishDetail getPurchaseDetail 
		const res = await getPurchaseDetail(publishOrderId).catch(() => { uni.hideLoading() })
		uni.hideLoading()
		if (res.code !== 200) return

		const { purchaseOrderItemVOS } = res.data
		const _obj = { ...res.data, ...purchaseOrderItemVOS[0] }
		dataObj.value = _obj
		identifyQuantity.value = dataObj.value.minimumConfirmationQuantity || 1
		minimumConfirmationQuantity.value = dataObj.value.minimumConfirmationQuantity || 1
		maxConfirmationQuantity.value = dataObj.value.identifyQuantity || 1
		if (_obj.labelInfos) {
			markInfo.value = dealLabelInfos(_obj.labelInfos)
			console.log("markInfo.value: " + JSON.stringify(markInfo.value));
		}
		const { productCategoryType, productCategoryId, labelInfos } = _obj
		const { specItemList } = _obj
		// tabCategoryType.value = (productCategoryType === 'gold_coin') ? 'gold_coin' : 'paper_money'
		if (productCategoryType === 'gold_coin' || productCategoryType === 'common_coin') {
			coinList.value = specItemList
			bannerList.value = specItemList.map(item => item.imageUrl)
		} else {
			const imgUrl = getMoneyImgUrl(productCategoryId)
			bannerList.value = [imgUrl]
			// markInfo.value = labelInfos.map(item => item.name).join('、')
		}

	}
	const gePublishDetailHandle = async (publishOrderId) => {
		uni.showLoading({ title: '' })
		const res = await gePublishDetail(publishOrderId)
		// console.log("res: " + JSON.stringify(res));
		uni.hideLoading()
		if (res.code !== 200) return
		dataObj.value = res.data
		const _obj = res.data
		identifyQuantity.value = dataObj.value.minimumConfirmationQuantity || 1
		minimumConfirmationQuantity.value = dataObj.value.minimumConfirmationQuantity || 1
		maxConfirmationQuantity.value = dataObj.value.identifyQuantity || 1
		const { firstItemImageUrl, itemDTOList = [], pictureDetails, userId, publishGoldCoinItemDTOList = [], orderType, productCategoryId } = res.data
		const _pictureDetails = pictureDetails ? pictureDetails.split(',') : []
		let imageUrls = []
		itemDTOList.forEach(item => {
			if (item.imageUrls) imageUrls.push(...item.imageUrls.split(','))
		})
		const _specItemList = publishGoldCoinItemDTOList[0] ? publishGoldCoinItemDTOList[0].specItemList : []
		_specItemList.forEach(item => {
			if (item.imageUrl) imageUrls.push(item.imageUrl)
		})
		if (orderType == 8 || orderType == 16) {
			imageUrls = [getMoneyImgUrl(productCategoryId, [])]
		}
		let labelInfoStr = res.data.labelInfos;
		let labelInfos = JSON.parse(labelInfoStr);
		// if (labelInfoStr) {
		// 	markInfo.value = labelInfos.tagName + ' ' + (labelInfos.spec || '')
		// }
		if (_obj.labelInfos) {
			markInfo.value = dealLabelInfos(_obj.labelInfos)
		}
		bannerList.value = [...imageUrls, ..._pictureDetails]

		if (orderType == 18) {
			queryUserFloatStock({ consignCategoryId: labelInfos.consignCategoryId }).then(res => {
				let stock = res.data.remainingStock;
				userFloatStock.value = stock;
				if (stock < maxConfirmationQuantity.value) {
					maxConfirmationQuantity.value = stock;
				}
			})
		}
	}

	const ifAddQuantityPop = ref(false)
	const dealQuantityCallback = (count) => {
		identifyQuantity.value = count
	}

	const submitHandle = async () => {
		if (!agreeMarginRules.value) {
			uni.showToast({
				title: `保证金规则未勾选`,
				icon: 'none',
				duration: 2000
			});
			return
		}
		const params = {
			purchaseOrderId: id.value,
			quantity: identifyQuantity.value,
		}
		// console.log("params: " + JSON.stringify(params));
		uni.showLoading({ title: '', mask: true })
		const res = await purchaseOrderSave(params).catch(() => { uni.hideLoading() })
		if (res.code == 200) {
			if (orderType.value === 18) {
				uni.redirectTo({
					url: `/pages/consignmentWarehouse/successPage/successPage?jumpType=5`
				})
			} else {
				uni.redirectTo({
					url: '/pages/publish/myPublish/publishSuccess?type=1'
				})
			}
		}
		uni.hideLoading()
	}
	const submitBzjHandle = async () => {
		const params = {
			purchaseOrderId: id.value,
			quantity: identifyQuantity.value,
		}
		uni.showLoading({ title: '', mask: true })
		const res = await purchaseOrderSave(params).catch(() => { uni.hideLoading() })
		if (res.code == 200) {
			orderCode.value = res.data.orderCode
			payHave.value = true
		}
		uni.hideLoading()
	}
	const closePayPop = () => {
		payHave.value = false;
	}
	const handlePrivacy = (index, title) => {
		let site = globalConfig.value.appInfo.agreements[index]
		uni.navigateTo({
			url: `/pages/common/webview/index?title=${title}&url=${site.url}`
		})
	}

	onLoad((e) => {
		_params.value = e
		orderType.value = e.orderType * 1 || 0
		id.value = e.id
		if (orderType.value === 16 || orderType.value === 18) {
			gePublishDetailHandle(e.id)
		} else {
			getPurchaseDetailHandle(e.id)
		}

	})
</script>

<style scoped lang="scss">
	.container {
		width: 750rpx;
		height: 100vh;
		display: flex;
		flex-direction: column;
		font-family: PingFangSC, PingFang SC;
		overflow: hidden;
		background: #F8F8F8;
	}

	.view-body {
		flex: 1;
		overflow-y: scroll;
		-webkit-overflow-scrolling: touch;
		padding: 28rpx 28rpx 40rpx;

		.new-address {
			text-align: center;

			.plusempty {
				vertical-align: middle;
				display: inline-block;
				margin-top: -10rpx;
			}
		}
	}

	.view-shu-add {
		display: flex;
		align-items: center;
		justify-content: space-between;
		width: 214rpx;
		height: 60rpx;
		background: #F8F8F8;
		// border: 1rpx solid;
		border-radius: 12rpx;
		padding: 0 8rpx;
		font-weight: 600;
		font-size: 28rpx;
		color: #2C2E3A;
		line-height: 28rpx;

		.text-shu {
			flex: 1;
			display: flex;
			justify-content: center;
		}

		image {
			width: 40rpx;
			height: 40rpx;
		}
	}

	.check-box {
		.check-icon {
			width: 26rpx;
			height: 26rpx;
			border: 2rpx solid #2C2E3A;
			display: inline-block;
			border-radius: 50%;
			box-sizing: border-box;
			vertical-align: middle;
			margin: -6rpx 12rpx 0 0;
			position: relative;
		}

		&.active {
			.check-icon {
				background: url('/static/images/information/checked-w.png') no-repeat center center;
				background-size: 26rpx 26rpx;
				border: none;
				border: 2rpx solid #FFC400;
			}
		}
	}

	.card-section {
		background: #fff;
		box-shadow: 0rpx 0rpx 8rpx 0rpx rgba(44, 46, 58, 0.05);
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

			.nickName {
				margin-right: 20rpx;
			}
		}
	}

	.address-panel {
		position: relative;
		padding-right: 50rpx;

		&:after {
			position: absolute;
			right: 20rpx;
			top: 50%;
			margin-top: -10rpx;
			content: '';
			width: 12rpx;
			height: 24rpx;
			background: url('/static/images/information/arrow-right.png') no-repeat;
			background-size: 12rpx 24rpx;
		}
	}

	.goods-panel {
		.header-title {
			font-weight: 400;
			font-size: 28rpx;
			color: #2C2E3A;
			margin-bottom: 30rpx;

			.icon-type {
				display: inline-block;
				width: 68rpx;
				height: 30rpx;
				vertical-align: middle;
				margin: -6rpx 6rpx 0 0;
			}
		}

		.goods-box {
			display: flex;
			margin-bottom: 20rpx;

			.img-panel {
				width: 168rpx;
				height: 168rpx;
				border-radius: 12rpx;
				overflow: hidden;
				margin-right: 16rpx;
				text-align: center;
				background: #FFF7DE;

				image {
					width: 100%;
					height: 100%;
					margin: 0 auto;
				}
			}

			.right-info {
				.title-product {
					font-weight: 600;
					font-size: 30rpx;
					color: #2C2E3A;
					// margin-bottom: 10rpx;
				}

				.sub-info {
					font-size: 26rpx;
					color: #ABABAB;
					margin-bottom: 10rpx;
					font-weight: 400;
				}

				.mode-text {
					font-weight: 500;
					font-size: 28rpx;
					color: #FFC400;
					line-height: 28rpx;
				}

				.price {
					font-weight: bold;

					.unit {
						font-size: 24rpx;
					}

					.value {
						font-size: 30rpx;
						font-weight: 600;
					}
				}
			}
		}
	}

	.sub-desc {
		color: #ABABAB;

		line-height: 36rpx;
		margin-bottom: 18rpx;

		.title {
			margin-bottom: 6rpx;
			font-size: 26rpx;
		}

		.content {
			margin-bottom: 20rpx;
			font-size: 24rpx;
		}
	}

	.post-info {
		display: flex;
		font-size: 26rpx;
		justify-content: space-between;

		.label {
			color: #ABABAB;
		}
	}

	.price-detail {
		.orange {
			color: #FF5500 !important;
			font-weight: bold;
		}

		.tip {
			font-size: 26rpx;
			color: #ABABAB;
		}

		.title {
			font-weight: 600;
			font-size: 28rpx;
			color: #2C2E3A;
			margin-bottom: 10rpx;
		}

		.item-row {
			display: flex;
			padding: 19rpx 0;
			justify-content: space-between;
			align-items: center;
			font-weight: 500;

			.label {
				font-size: 28rpx;
				color: #2C2E3A;
			}

			.value {
				.unit {
					font-size: 24rpx;
				}

				.value {
					font-size: 30rpx;
				}

			}
		}

		.text-jinggao {
			font-family: PingFangSC, PingFang SC;
			font-weight: 400;
			font-size: 24rpx;
			color: #C2C2C2;
			line-height: 30rpx;
			margin-top: none;
		}
	}

	.fixed-bottom {
		height: 172rpx;
		background: #fff;
		box-shadow: 0rpx -1rpx 0rpx 0rpx #EBEBEB;
		padding: 28rpx;

		.btn-submit {
			height: 90rpx;
			line-height: 90rpx;
			background: #FF5500;
			border-radius: 200rpx;
			font-weight: 600;
			font-size: 30rpx;
			color: #FFFFFF;

			&:active {
				opacity: 0.9;
			}

			&:after {
				display: none;
			}
		}
	}
</style>