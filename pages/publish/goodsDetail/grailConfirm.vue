<template>
	<view class="container">
		<custom-nav-bar>确认发布</custom-nav-bar>
		<view class="view-body" v-if="dataObj">
			<view class="card-section goods-panel price-detail">
				<view class="header-title" v-if="statisticsInfo">
					<image class="icon-type" :src="(statisticsInfo.businessType == 0) ? '/static/images/information/personal.png' : '/static/images/information/enterprise.png'"></image>
					{{ statisticsInfo.nickName }}
				</view>
				<view class="goods-box">
					<view class="img-panel">
						<image class="img" :src="bannerList[0]" mode="heightFix"></image>
					</view>
					<view class="right-info">
						<view class="title">{{ dataObj.productName }}</view>
						<view class="sub-info">保证金: <text style="color: #FF5500;">¥{{ dataObj.tradingMarginAmount }}</text></view>
						<view class="sub-info">单价: ¥{{ dataObj.transactionUnitPrice }}&nbsp;&nbsp;&nbsp;&nbsp;总数量: {{dataObj.identifyQuantity}}{{dataObj.unit}}</view>
						<view><text style="font-size: 24rpx;">总价：</text><text style="font-weight: bold;">¥{{ dataObj.totalSellingPrice }}</text></view>
					</view>
				</view>
				<view class="sub-desc" v-if="dataObj.descriptionDetails">
					{{dataObj.descriptionDetails}}
				</view>
				<view class="sub-desc" v-if="markInfo">
					标签：{{markInfo}}
				</view>
				<view style="margin-top: 28rpx;">最小确认数量：{{dataObj.minimumConfirmationQuantity}}{{dataObj.unit}}</view>
			</view>
			<view class="card-section goods-panel price-detail">
				<view style="font-weight: 600;font-size: 28rpx;">价格明细</view>
				<view class="item-row">
					<view class="label">藏品总价</view>
					<view class="value"><text class="unit">¥</text><text class="value">{{ dataObj.totalSellingPrice }}</text></view>
				</view>
				<view class="item-row">
					<view class="label">保证金({{dataObj.tradingMarginRatio*100}}%)</view>
					<view class="value orange">
						<block v-if="dataObj.needTradeMargin">
							<text class="unit">¥</text>
							<text class="value">{{ dataObj.tradingMarginAmount }}</text>
						</block>
						<block v-else>无</block>
					</view>
				</view>
				<view class="item-row">
					<view class="label">合计</view>
					<view class="value"><text class="unit">¥</text><text class="value">{{ dataObj.tradingMarginAmount }}</text></view>
				</view>
				<view style="color: #ABABAB; font-size: 26rpx;">
					*发布大盘内数据需要先支付保证金，当有效期超时，保证金将原路返还至您的账户。
				</view>
			</view>
		</view>
		<!-- 实名认证pop -->
		<custom-confirm ref="authPopDom" title="实名认证" @sumitEvent="goToNameAuth" :maskClick="false" confirmText="去实名">
			<view style="text-align: center;">您还未实名认证，请先去实名哦～</view>
		</custom-confirm>
		<view class="fixed-bottom" v-if="dataObj">
			<button class="btn-submit" @click="submitHandle">支付保证金</button>
		</view>

		<PayPop v-if="payHave" @close="closePayPop" :type="2" :orderCode="id" :orderPageStatus="pageType" :price="dataObj.tradingMarginAmount" />
	</view>
</template>

<script setup>
	import { computed, ref, reactive } from "vue"
	import { gePublishDetail, purchaseOrderSave } from '@/api/publish/publish.js'
	import { onLoad, onUnload } from "@dcloudio/uni-app"
	import config from '@/config.js'
	import { statisticsOrderCountAndAmount } from '@/api/order/order.js'
	import PayPop from '@/components/payPop/PayPop.vue'
	import { getPublishPackageItemDTOList, goToNameAuth, dealLabelInfos } from '@/utils/common.js'
	import store from '@/store'
	const isAuthenticationBank = computed(() => [2, 3].includes(store.state.user.finishLevel))
	const userId = computed(() => store.state.user.userId);
	const addressId = ref('')
	const globalConfig = ref(config)

	const dataObj = ref(null)
	const payHave = ref(false)
	const orderCode = ref('')
	const id = ref('')
	const addressInfo = ref(null)
	const pageType = ref(8)
	const authPopDom = ref(null)
	const statisticsInfo = ref('')

	const bannerList = ref('')
	const tabCategoryType = ref('')
	const coinList = ref([])
	const markInfo = ref('')

	const moneyImgType = ref({
		'dc2456b4c0c246eeadfa8161e394f93a': 'long-s',
		'dc2456b4c0c246eeadfa8161e394f94a': 'she-s',
		'dc2456b4c0c246eeadfa8161e394f95a': 'loong-snake'
	})

	const identifyQuantity = ref(1)


	const gePublishDetailHandle = async (publishOrderId) => {
		uni.showLoading({ title: '' })
		const res = await gePublishDetail(publishOrderId).catch(() => { uni.hideLoading() })
		uni.hideLoading()
		if (res.code !== 200) return

		const { purchaseOrderItemVOS } = res.data
		const _obj = res.data
		dataObj.value = _obj
		// dataObj.value.labelInfos = JSON.parse(_obj.labelInfos)
		if (_obj.labelInfos) {
			markInfo.value = dealLabelInfos(_obj.labelInfos)
		}
		identifyQuantity.value = _obj.minimumConfirmationQuantity
		const { productCategoryType, productCategoryId, labelInfos } = _obj
		const { specItemList } = _obj
		pageType.value = _obj.orderType
		console.log("pageType.value: " + JSON.stringify(pageType.value));
		// tabCategoryType.value = (productCategoryType === 'gold_coin') ? 'gold_coin' : 'paper_money'
		if (productCategoryType === 'gold_coin' || productCategoryType === 'common_coin') {
			coinList.value = specItemList
			bannerList.value = specItemList.map(item => item.imageUrl)
		} else {
			const imgUrl = `/static/images/information/${moneyImgType.value[productCategoryId]}.png`
			bannerList.value = [imgUrl]
			// markInfo.value = labelInfos.map(item => item.name).join('、')
		}
	}

	const submitHandle = async () => {
		payHave.value = true
	}

	const closePayPop = () => {
		payHave.value = false;
	}

	const statisticsOrderCountAndAmountHandle = async (userId) => {
		const res = await statisticsOrderCountAndAmount({ userId })
		if (res.code !== 200) return
		statisticsInfo.value = res.data
	}

	onLoad((e) => {
		orderCode.value = e.orderCode
		id.value = e.id
		gePublishDetailHandle(e.id)
		statisticsOrderCountAndAmountHandle(userId.value)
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

	::v-deep {
		.uni-numbox-btns {
			background: #fff !important;
			border-radius: 8rpx;
		}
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

	// <view class="number-change-cell">
	// 			<view class="minus-cell">--</view>
	// 			<view class="input-cell"><input class="input" type="number" v-model="dataObj.identifyQuantity"></view>
	// 			<view class="plus-cell"><uni-icons type="plusempty" size="20"></uni-icons></view>
	// 		</view> 
	.number-change-cell {
		height: 60rpx;
		width: 214rpx;
		background: #F3F3F3;
		border-radius: 12rpx;
		display: flex;
		align-items: center;
		padding: 10rpx 8rpx;

		.minus-cell,
		.plus-cell {
			display: inline-block;
			width: 40rpx;
			height: 40rpx;
			background: #fff;
			border-radius: 10rpx;
			text-align: center;
			line-height: 40rpx;
		}

		.minus-cell {
			letter-spacing: -10rpx;
			text-align: left;
			padding-left: 8rpx;

			&.gray {
				color: #ccc;
			}
		}

		.plus-cell {
			font-size: 36rpx;
			line-height: 35rpx;
		}

		.input-cell {
			flex: 1;
			text-align: center;
			font-weight: 600;
			font-size: 28rpx;
			color: #2C2E3A;
			line-height: 28rpx;
			text-align: center;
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
				.title {
					font-weight: 600;
					font-size: 30rpx;
					color: #2C2E3A;
					margin-bottom: 10rpx;
				}

				.sub-info {
					font-size: 26rpx;
					color: #ABABAB;
					margin-bottom: 6rpx;
					font-weight: 400;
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