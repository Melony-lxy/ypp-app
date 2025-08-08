<template>
	<view class="container withdrawal-record-page">
		<custom-nav-bar>记录</custom-nav-bar>
		<view class="scroll-tab-menu" style="display: flex;">
			<view class="menu-item" style="flex: 1;" v-for="(item, i) in tabMenuList" :class="current === i && 'active'" @click="tabClick(i, item)" :key='`menu-${i}`'>
				<text class="name">{{ item.name }}</text>
			</view>
		</view>

		<view class="view-body">
			<z-paging ref="paging" v-model="dataList" :default-page-no="0" :fixed="false" @query="queryList">
				<template #refresher="{ refresherStatus }">
					<customRefresher :status="refresherStatus" />
				</template>
				<template #loadingMoreNoMore>
					<customNomore />
				</template>
				<view class="item-row" v-for="item in dataList">
					<!-- 提现记录 -->
					<block v-if="current === 0">
						<view class="title-row ver-mid">
							<view class="bank-info">
								<image class="bankLogo" :src="item.logo" mode="heightFix"></image>
								<text>{{ item.cardNo }}</text>
							</view>
							<view class="price_t">¥{{ item.transactionAmt }}</view>
						</view>
						<view class="date">
							<view>{{ item.createTime }}</view>
							<view class="transaction-Desc" :class="(item.transactionStatus == 2) && 'orangered'">{{ item.transactionStatusDesc }}</view>
						</view>
					</block>
					<!-- 交易记录 -->
					<view v-if="current === 1 || current === 2" @click="getOrderDetailHandle(item.orderCode)">
						<view class="title-row ver-mid">
							<view class="bank-info">
								<image class="avatar" :src="item.userAvatar" mode="aspectFill"></image>
								<text>{{ item.userNickName }}</text>
							</view>
							<view class="price_t" :class="(item.transactionAmt > 0) && 'orangered'">{{ item.transactionAmt ? ((item.transactionAmt > 0) ? '+' : '-') : '' }}¥{{ Math.abs(item.transactionAmt) }}</view>
						</view>
						<view class="date">{{ item.createTime }} </view>
						<view class="date" style="margin-top: 10rpx;" v-if="item.orderCode"> 订单编号：{{item.orderCode}}</view>
					</view>
				</view>
			</z-paging>
		</view>
	</view>
</template>

<script setup>
	import { ref, computed } from "vue";
	import { onLoad, onUnload } from "@dcloudio/uni-app"
	import { queryAccountFlow } from '@/api/pay/pay.js'
	import { remoteOrderDetail } from '@/api/order/order.js';
	import customRefresher from '@/components/custom-refresher/custom-refresher.vue'
	import customNomore from '@/components/custom-nomore/custom-nomore.vue'
	import store from '@/store';
	const userId = computed(() => store.state.user.userId);
	const tabMenuList = ref([
		{ name: '提现记录', value: 2 },
		{ name: '交易记录', value: 1 },
		{ name: '赔付记录', value: 4 }
	])
	const current = ref(0)
	const dataList = ref([])
	const paging = ref(null)
	const _accountId = ref('')
	const transactionType = ref(2) //1 交易记录。2 提现 0或null 是全部

	const tabClick = (i, item) => {
		transactionType.value = item.value
		if (current.value != i) {
			current.value = i
		}
		paging.value.reload()
	}

	const queryList = async (pageNo, pageSize) => {
		const params = {
			pageNum: pageNo,
			pageSize,
			userId: userId.value,
			accountId: _accountId.value,
			transactionType: transactionType.value //1 分账。2 提现 0或null 是全部
		}
		const res = await queryAccountFlow(params).catch(() => {
			paging.value.complete([])
		})
		const { rows } = res
		paging.value.complete(rows)
	}

	const getOrderDetailHandle = async (orderCode) => {
		if (!orderCode) return
		uni.showLoading({ title: '', mask: true })
		const res = await remoteOrderDetail({ orderCode })
		uni.hideLoading()
		if (res.code !== 200) return
		const _data = res.data
		const { bargainDetailOrderInfoVO, packageDetailOrderInfoVO, commonDetailOrderInfoVO, purchaseDetailOrderInfoVO, grailPublishDetailOrderInfoVO, grailPurchaseDetailOrderInfoVO, storagePurchaseDetailOrderInfoVO, storagePublishDetailOrderInfoVO } = _data
		const _orderSource = _data.orderSource
		const map = {
			'001': bargainDetailOrderInfoVO,
			'002': packageDetailOrderInfoVO,
			'003': commonDetailOrderInfoVO,
			'004': purchaseDetailOrderInfoVO,
			'006': grailPublishDetailOrderInfoVO,
			'005': grailPurchaseDetailOrderInfoVO,
			'007': storagePurchaseDetailOrderInfoVO,
			'008': storagePublishDetailOrderInfoVO,
		}
		const _dataInfo = map[_orderSource]
		if (['001', '002', '003', '004', '005', '006'].includes(_orderSource)) {
			goDetailPage1(_orderSource, _dataInfo);
		} else if (['007', '008'].includes(_orderSource)) {
			goDetailPage2(_orderSource, _dataInfo);
		}
	}

	//跳转到订单详情
	const goDetailPage1 = (orderSource, infoVO) => {
		const { orderStatus, afterSalesStatus = '', orderCode, buyerUserId, sellerUserId } = infoVO
		let paramsUrl = `orderStatus=${orderStatus}&orderSource=${orderSource}&orderCode=${orderCode}`
		if (userId.value == buyerUserId) {
			paramsUrl += '&pageType=1'
		} else if (userId.value == sellerUserId) {
			paramsUrl += '&pageType=2'
		}
		let url = `/pages/order/orderDetail/index?${paramsUrl}`
		//售后中
		if (orderStatus.toString().includes('990') || [8, 10].includes(orderStatus)) {
			// pageType: 1 我买到的  2:我卖出的
			url = `/pages/order/orderDetail/afterSalesDetail?${paramsUrl}`
		}
		//异常订单
		if ([5, 6, 7, 9].includes(orderStatus)) url = `/pages/order/abnormalOrder/index?${paramsUrl}`
		uni.navigateTo({ url })
	}

	const goDetailPage2 = (orderSource, infoVO) => {
		const { orderStatus, afterSalesStatus = '', orderCode, buyerUserId, sellerUserId } = infoVO
		let paramsUrl = `orderStatus=${orderStatus}&orderSource=${orderSource}&orderCode=${orderCode}`
		if (userId.value == buyerUserId) {
			paramsUrl += '&pageType=1'
		} else if (userId.value == sellerUserId) {
			paramsUrl += '&pageType=2'
		}
		let url = ''
		if (orderStatus == 91 || orderStatus == 92) {
			url = `/pages/order/abnormalOrder/index?${paramsUrl}`
		} else {
			url = `/pages/consignmentWarehouse/orderDetail/orderDetail?${paramsUrl}`
		}

		uni.navigateTo({ url })
	}


	onLoad((e) => {
		_accountId.value = e.accountId
	})
</script>
<style scoped lang="scss">
	@import "@/static/scss/orderCommon.scss";

	.container {
		width: 750rpx;
		height: 100vh;
		display: flex;
		flex-direction: column;
		font-family: PingFangSC, PingFang SC;
		overflow: hidden;
		background: #f8f8f8;
	}

	.view-body {
		flex: 1;
		padding: 20rpx 28rpx;
		overflow-y: scroll;
		-webkit-overflow-scrolling: touch;
		background: #f8f8f8;
	}

	.withdrawal-record-page {
		.menu-item {
			width: 50% !important;
			text-align: center;
		}

		.item-row {
			background: #fff;
			box-shadow: 0rpx 0rpx 8rpx 0rpx rgba(44, 46, 58, 0.05);
			border-radius: 12rpx;
			padding: 24rpx;
			margin-bottom: 20rpx;

			.title-row {
				margin-bottom: 22rpx;
			}

			.bank-info {
				color: #656565;
				font-size: 28rpx;
				font-weight: 400;

				.bankLogo {
					// width: 40rpx;
					height: 32rpx;
					vertical-align: middle;
					// border-radius: 50%;
					margin-top: -6rpx;
					margin-right: 10rpx;
				}

				.avatar {
					width: 40rpx;
					height: 40rpx;
					vertical-align: middle;
					border-radius: 50%;
					margin-top: -6rpx;
					margin-right: 10rpx;
				}
			}

			.price_t {
				font-weight: 600;
				font-size: 32rpx;
				color: #2c2e3a;

				&.orangered {
					color: #FF5500;
				}
			}

			.date {
				font-weight: 400;
				font-size: 28rpx;
				color: #ababab;
				display: flex;
				justify-content: space-between;
				align-items: center;

				.transaction-Desc {
					color: #2C2E3A;
					font-size: 28rpx;

					&.orangered {
						color: #FF5500;
					}
				}
			}
		}
	}
</style>