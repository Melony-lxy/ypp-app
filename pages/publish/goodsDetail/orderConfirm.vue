<template>
	<view class="container">
		<custom-nav-bar v-if="dataObj">{{ dataObj.orderType == 16 ? '确认出售' : '确认购买'}}</custom-nav-bar>

		<view class="view-body" v-if="dataObj">
			<template v-if="dataObj.orderType !==16">
				<view class="card-section address-panel" v-if="addressInfo" @click="openAddressPop">
					<view class="address">{{ addressInfo.province}} {{ addressInfo.city}} {{ addressInfo.district}}</view>
					<view class="user-info"><text class="nickName">{{ addressInfo.receiverName }}</text><text>{{ addressInfo.receiverPhone }}</text></view>
				</view>

				<view class="card-section address-panel" v-else>
					<view @click="openAddressPop" class="new-address">
						<uni-icons custom-prefix="custom-icon" type="plusempty" size="20"></uni-icons>
						添加收货地址
					</view>
				</view>
			</template>
			<view class="card-section goods-panel">
				<view class="header-title" v-if="_params">
					<image class="icon-type" :src="(_params.verificationType == 0) ? '/static/images/information/personal.png' : '/static/images/information/enterprise.png'"></image>
					{{ _params.nickName }}
				</view>
				<view class="goods-box">
					<view class="img-panel">
						<image class="img" :src="bannerList[0]" mode="aspectFit"></image>
					</view>
					<view class="right-info">
						<view class="title">{{ dataObj.productName }}</view>
						<view class="sub-info">保证金:
							<block v-if="dataObj.needTradeMargin"><text class="unit">¥</text><text class="value">{{ dataObj.tradingMarginAmount }}</text></block>
							<block v-else>无</block>
						</view>
						<view class="price"><text class="unit">¥</text><text class="value">{{ dataObj.totalSellingPrice }}</text></view>
					</view>
				</view>

				<view class="sub-desc">
					<block v-for="(item, i) in dataObj.itemDTOList">
						<view class="title">{{ item.horizontalTagName }}</view>
						<view class="content" style="white-space: pre-line;">
							{{ getPublishPackageItemDTOList(item.consecutiveNumType, item.headTailBookNoteNumDetailsList) }}
						</view>
					</block>

				</view>
				<view class="post-info">
					<view class="label">邮费</view>
					<view class="value">包邮</view>
				</view>
			</view>
			<!-- 非担保交易有保证金 -->
			<view class="card-section price-detail" v-if="dataObj.transactionMode == 0">
				<view style="font-weight: 600;font-size: 28rpx;color: #2C2E3A; margin-bottom: 10rpx;">价格明细</view>
				<view class="item-row">
					<view class="label">藏品总价</view>
					<view class="value"><text class="unit">¥</text><text class="value">{{ dataObj.totalSellingPrice }}</text></view>
				</view>
				<view class="item-row">
					<view class="label">需支付保证金</view>
					<view class="value orange">
						<block v-if="dataObj.needTradeMargin"><text class="unit">¥</text><text class="value">{{ dataObj.tradingMarginAmount }}</text></block>
						<block v-else>无</block>
					</view>
				</view>
				<view class="tip">
					*当前商品为<text class="orange" style="font-weight: normal;">非担保</text>且包含保证金的交易，只需支付商品交易保证金，藏品货款请您自行联系商家支付。
				</view>
			</view>

			<view class="card-section price-detail" v-if="dataObj.transactionMode">
				<view class="item-row">
					<view class="label">藏品总价</view>
					<view class="value"><text class="unit">¥</text><text class="value">{{ dataObj.totalSellingPrice }}</text></view>
				</view>
				<view class="item-row">
					<view class="label">单价</view>
					<view class="value"><text class="unit">¥</text><text class="value">{{ dataObj.transactionUnitPrice }}</text></view>
				</view>
				<view class="item-row">
					<view class="label">个数</view>
					<view class="value"><text class="value">{{ dataObj.identifyQuantity }}{{ dataObj.unit }}</text></view>
				</view>
				<view class="item-row">
					<view class="label">保证金</view>
					<view class="value orange">
						<block v-if="dataObj.needTradeMargin"><text class="unit">¥</text><text class="value">{{ dataObj.tradingMarginAmount }}</text></block>
						<block v-else>无</block>
					</view>
				</view>
				<view class="item-row">
					<view class="label">邮费</view>
					<view class="value orange"><text class="unit">¥</text><text class="value">0</text></view>
				</view>
				<view class="item-row">
					<view class="label">合计</view>
					<view class="value"><text class="unit">¥</text><text class="value">{{ dataObj.totalSellingPrice }}</text></view>
				</view>
				<view class="tip">
					*当前商品交易为保证金交易，将以部分货款<text class="orange">（共{{ dataObj.tradingMarginAmount }}元）</text>做为商品交易的保证金。
				</view>
			</view>

		</view>
		<!-- 实名认证pop -->
		<custom-confirm ref="authPopDom" title="实名认证" @sumitEvent="goToNameAuth" :maskClick="false" confirmText="去实名">
			<view style="text-align: center;">您还未实名认证，请先去实名哦～</view>
		</custom-confirm>
		<view class="fixed-bottom" v-if="dataObj">
			<button v-if="dataObj.orderType == 16" class="btn-submit" @click="submitGrailPurchase" :loading="isLoading" :disabled="isLoading">提交订单</button>
			<button v-else class="btn-submit" @click="openPayPop" :loading="isLoading" :disabled="isLoading">{{ dataObj.transactionMode == 0 ? '支付保证金' : '立即支付'}}</button>
		</view>
		<PayPop v-if="payHave" @close="closePayPop" :orderCode="orderCode" :price="(dataObj.transactionMode == 0 )? dataObj.tradingMarginAmount : dataObj.totalSellingPrice" />
		<AddressPop v-if="addressHave" :addressId="addressId" @close="closeAddressPop" @updateAddress="updateAddress" />
	</view>
</template>

<script setup>
	import { computed, ref, reactive } from "vue"
	import { gePublishDetail, purchaseOrderSave } from '@/api/publish/publish.js'
	import { savePublishOrder } from '/api/order/order.js'
	import { addressList } from '/api/trade/trade.js';
	import { onLoad, onUnload } from "@dcloudio/uni-app"
	import PayPop from '@/components/payPop/PayPop.vue'
	import AddressPop from '@/components/addressPop/AddressPop.vue'
	import { getPublishPackageItemDTOList, goToNameAuth, getMoneyImgUrl } from '@/utils/common.js'
	import store from '@/store'
	const isAuthenticationBank = computed(() => [2, 3].includes(store.state.user.finishLevel))
	const addressId = ref('')

	const dataObj = ref(null)
	const payHave = ref(false)
	const orderCode = ref('')
	const addressHave = ref(false)
	const id = ref('')
	const addressInfo = ref(null)
	const pageType = ref(1) //pageType 1:是从发布订单详情中跳转过来的 2:是从订单列表跳转过来的
	const showBtn = ref(true)
	const bannerList = ref([])
	const _params = ref(null)
	const authPopDom = ref(null)
	const isLoading = ref(false)

	const gePublishDetailHandle = async (publishOrderId) => {
		uni.showLoading({ title: '' })
		const res = await gePublishDetail(publishOrderId)
		uni.hideLoading()
		if (res.code !== 200) return
		dataObj.value = res.data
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
		bannerList.value = [...imageUrls, ..._pictureDetails]
	}

	const openAddressPop = () => {
		addressHave.value = true
	}
	const closeAddressPop = () => {
		addressHave.value = false
	}
	const updateAddress = (obj) => {
		addressInfo.value = obj
	}
	//提交大盘订单求购
	const submitGrailPurchase = async () => {
		uni.showLoading({ title: '', mask: true })
		const res = await purchaseOrderSave({ purchaseOrderId: id.value }).catch(() => { uni.hideLoading() })
		uni.navigateTo({
			url: `/pages/publish/myPublish/publishSuccess?type=1`
		})
		uni.hideLoading()
	}
	// //大盘出售
	// const submitGrailSell = async() => {
	// 	const res = 
	// }
	const openPayPop = async () => {
		//实名认证
		if (!isAuthenticationBank.value) {
			authPopDom.value.open()
			return
		}
		if (!addressInfo.value) {
			uni.showToast({
				title: '请选择收货地址',
				icon: 'none',
				duration: 2000
			});
			return
		}
		isLoading.value = true
		const res = await savePublishOrder({
			publishId: id.value,
			userAddressId: addressInfo.value.id,
		}).catch(() => isLoading.value = false)
		setTimeout(() => {
			isLoading.value = false
		}, 200)
		orderCode.value = res.data.orderCode
		// payTotal.value=res.data.amount;
		payHave.value = true
	}

	const closePayPop = () => {
		payHave.value = false;
	}

	onLoad((e) => {
		_params.value = e
		id.value = e.id
		gePublishDetailHandle(e.id)

		addressList().then(res => {
			console.log(JSON.stringify(res))
			let objList = res.data;
			objList.forEach(obj => {
				if (obj.isDefault) {
					addressInfo.value = obj
				}
			})

		})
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
				.title {
					font-weight: 600;
					font-size: 30rpx;
					color: #2C2E3A;
					margin-bottom: 10rpx;
				}

				.sub-info {
					font-size: 26rpx;
					color: #ABABAB;
					margin-bottom: 10rpx;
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