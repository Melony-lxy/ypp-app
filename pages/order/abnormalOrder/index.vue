<template>
	<view class="container">
		<!-- custom-nav-bar -->
		<custom-nav-bar>{{ dataInfo && dataInfo.orderStatusDesc }}订单</custom-nav-bar>
		<!-- v-if="dataInfo.orderStatusDesc === '异常'" -->
		<view class="view-body" v-if="dataInfo">
			<view class="section-box bg">
				<view class="title">{{ dataInfo.orderStatusDesc }}订单{{dataInfo.violationType?dataInfo.violationType:'' }}
				</view>
				<view class="desc">
					此订单显示{{ dataInfo.orderStatusDesc }}，{{ getMarginInfo }}如有疑问，请致电客服，我们将为您提供帮助。感谢您的理解与支持！
				</view>
				<view class="phone-row" @click="makePhoneCall">
					<image src="/static/images/order/phone2.png"></image>客服电话：400-6080-660
				</view>
			</view>

			<view class="section-box">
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
				<block v-else-if="orderSource === '004'">
					<view class="publish-pro-info" @click="goToPurchaseDetail">
						<view class="img-box">
							<image class="img" :src="getMoneyImgUrl(dataInfo.productCategoryId, dataInfo.goldCoinSpecList)" mode="aspectFit"></image>
						</view>
						<view class="right-info">
							<view class="title flex-item">{{ dataInfo.productName }}<uni-icons type="right" size="16" color="#ABABAB" />
							</view>
							<view class="desc">{{ dataInfo.descriptionDetails }}</view>
							<view class="price"><text class="unit">¥</text><text class="value">{{ dataInfo.totalPrice }}</text></view>
						</view>
					</view>
					<!-- <GoldCoinNumbersLabels :coinList="dataInfo.goldCoinSpecList"></GoldCoinNumbersLabels> -->
				</block>
				<block v-else-if="orderSource === '005'">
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
				<block v-else-if="orderSource === '006'">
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
				<block v-else>
					<view class="pro-info" style="margin-bottom: 12rpx;">商品名称：{{ dataInfo.productName }}</view>
					<view class="selected-info">
						<view class="selected-title">选择冠号(共{{ dataInfo?.crownNumbers?.length||0 }}张)</view>
						<view class="selected-main" style="white-space: pre-line;">
							{{ getCrownNumbers(dataInfo.crownNumbers) }}
						</view>
					</view>
				</block>

				<view class="order-info-box">
					<view class="order-item">
						<label>参考总价:</label>
						<view class="value price">¥{{ dataInfo.referencePrice }}</view>
					</view>
					<view class="order-item">
						<label>成交总价:</label>
						<view class="value price">¥{{ dataInfo.totalPrice }}</view>
					</view>
					<view class="order-item" v-if="dataInfo.needMargin">
						<label>保证金:</label>
						<view class="value price">
							¥{{ dataInfo.marginAmount }}
						</view>
					</view>
					<view class="order-item">
						<label>订单编号:</label>
						<view class="value">{{ orderCode }} | <text class="color_deep" @click="copyClipboar(orderCode)">复制</text>
						</view>
					</view>
					<view class="order-item">
						<label>创建时间:</label>
						<view class="value">{{ dataInfo.createTime }}</view>
					</view>
					<view class="order-item" v-if="dataInfo.payTime">
						<label>付款时间:</label>
						<view class="value">{{ dataInfo.payTime }}</view>
					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script setup>
	import { ref, watchEffect, computed } from 'vue'
	import { getSellerOrderDetail, getBuyerOrderDetail } from '@/api/order/order.js'
	import BankNotes from "../../publish/goodsDetail/components/BankNotes.vue"
	import SelectedCrownNumberList from '../components/SelectedCrownNumberList.vue'
	import { onLoad, onUnload } from "@dcloudio/uni-app"
	import GoldCoinNumbersLabels from '../../publish/goodsDetail/components/GoldCoinNumbersLabels.vue'
	import { getPublishPackageItemDTOList, makePhoneCall, getMoneyImgUrl, dealLabelInfos } from '@/utils/common.js'
	import { getReasonMapBuyer, getReasonMapSeller } from '@/utils/reason.js'
	const dataInfo = ref(null)
	const orderSource = ref('001')
	const orderCode = ref('')
	const imageList = ref([])
	const _pageType = ref('')

	const getOrderDetail = async (orderCode, pageType) => {
		uni.showLoading({ title: '' })
		const res = (pageType == 1) ? await getBuyerOrderDetail({ orderCode }) :
			await getSellerOrderDetail({ orderCode })
		uni.hideLoading()

		if (res.code !== 200) return
		const { bargainDetailOrderInfoVO, packageDetailOrderInfoVO, commonDetailOrderInfoVO, purchaseDetailOrderInfoVO, grailPublishDetailOrderInfoVO, grailPurchaseDetailOrderInfoVO } = res.data
		orderSource.value = res.data.orderSource
		const map = {
			'001': bargainDetailOrderInfoVO,
			'002': packageDetailOrderInfoVO,
			'003': commonDetailOrderInfoVO,
			'004': purchaseDetailOrderInfoVO,
			'006': grailPublishDetailOrderInfoVO, //大盘出售
			'005': grailPurchaseDetailOrderInfoVO //大盘求购
		}
		const _data = map[res.data.orderSource]
		dataInfo.value = _data
		const { itemImageUrl, pictureDetails } = _data
		const _itemImageUrl = itemImageUrl ? itemImageUrl.split(',') : []
		const _pictureDetails = pictureDetails ? pictureDetails.split(',') : []
		imageList.value = [..._itemImageUrl, ..._pictureDetails]
	}

	const getMarginInfo = computed(() => {
		/**
		 * matchSpecialCare true 保证金归买家
		 * 当前订单由于卖家违约，已将违约金(XX元)赔付至您的账户 。  买家 
		 * 当前订单由于您违约，已将违约金(XX元)赔付至买家账户 。  卖家
		 * 
		 * 对已关闭订单
		 * allocationMargin 保证金去向： 0:表示不需要保证金或者未支付保证金 1:表示保证金归买家 2保证金归卖家
		 **/
		const { orderStatus, orderStatusDesc, needMargin, allocationMargin, matchSpecialCare, marginAmount, isCreateHuiFuOrder, violationExecuteTime, violationType } = dataInfo.value
		if (orderStatus * 1 !== 9 || !allocationMargin) return ''
		let msg = ''
		if (orderSource.value == '005' || orderSource.value == '006') {
			if (isCreateHuiFuOrder == 5) {
				msg = '双方无责违约。'
			}
			if (_pageType.value == 1) {
				if (isCreateHuiFuOrder == 2) {
					msg = `因对方取消订单，¥${marginAmount}保证金已赔付到您的账户。`
				} else if (isCreateHuiFuOrder == 3) {
					msg = `因您取消订单，¥${marginAmount}保证金已赔给对方。`
				} else if (isCreateHuiFuOrder == 4) {
					msg = `对方超时未支付，¥${marginAmount}保证金已赔付到您的账户。`
				} else if (isCreateHuiFuOrder == -2) {
					msg = `因对方取消订单，¥${marginAmount}保证金将在${violationExecuteTime}赔付到您的账户。`
				} else if (isCreateHuiFuOrder == -3) {
					msg = `因您取消订单，¥${marginAmount}保证金将在${violationExecuteTime}赔给对方。`
				} else if (isCreateHuiFuOrder == -4) {
					msg = `对方超时未支付，¥${marginAmount}保证金将在${violationExecuteTime}赔付到您的账户。`
				}
			} else if (_pageType.value == 2) {
				if (isCreateHuiFuOrder == 3) {
					msg = `因对方取消订单，¥${marginAmount}保证金已赔付到您的账户。`
				} else if (isCreateHuiFuOrder == 2) {
					msg = `因您取消订单，¥${marginAmount}保证金已赔给对方。`
				} else if (isCreateHuiFuOrder == 4) {
					msg = `对方超时未支付，¥${marginAmount}保证金已赔付到您的账户。`
				} else if (isCreateHuiFuOrder == -3) {
					msg = `因对方取消订单，¥${marginAmount}保证金将在${violationExecuteTime}赔付到您的账户。`
				} else if (isCreateHuiFuOrder == -2) {
					msg = `因您取消订单，¥${marginAmount}保证金将在${violationExecuteTime}赔给对方。`
				} else if (isCreateHuiFuOrder == -4) {
					msg = `对方超时未支付，¥${marginAmount}保证金将在${violationExecuteTime}赔付到您的账户。`
				}
			}
		} else {
			if (_pageType.value == 1) { // 买家
				msg = (allocationMargin == 1) ? `当前订单由于卖家违约，已将违约金(${marginAmount}元)赔付至您的账户` : `当前订单由于您违约，已将违约金(${marginAmount}元)赔付至卖家账户`
			}
			if (_pageType.value == 2) { // 卖家
				msg = (allocationMargin == 1) ? `当前订单由于您违约，已将违约金(¥${marginAmount}元)赔付至买家账户` : `当前订单由于买家违约，已将违约金(${marginAmount}元)赔付至您的账户`
			}
		}


		return msg
	})
	const getCrownNumbers = (arr = []) => {
		let str = ''
		arr.forEach(item => {
			const { crownType, numDetails } = item
			str += `、${getPublishPackageItemDTOList(item.crownType, item.numDetails)}`
		})
		return str.substr(1)
	}

	//预览
	const previewImage = (i, list) => {
		const currentImg = list[i]
		uni.previewImage({
			current: currentImg,
			urls: list
		})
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

	onLoad((e) => {
		getOrderDetail(e.orderCode, e.pageType)
		_pageType.value = e.pageType
		orderCode.value = e.orderCode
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
		background: #F8F8F8;
	}

	.view-body {
		flex: 1;
		padding: 20rpx 28rpx;
		overflow-y: scroll;
		-webkit-overflow-scrolling: touch;

		.section-box {
			padding: 24rpx;
			background: #fff;
			border-radius: 12rpx;
			margin-bottom: 20rpx;

			&.bg {
				position: relative;
				background: linear-gradient(#FFFDF5 0%, #fff 100%);

				&:after {
					content: '';
					width: 178rpx;
					height: 178rpx;
					display: block;
					background: url('/static/images/order/bulb.png') no-repeat right top;
					background-size: 178rpx 178rpx;
					position: absolute;
					right: 0;
					top: 0;
				}
			}

			.phone-row {
				font-weight: 500;
				font-size: 28rpx;
				color: #BF7D2B;

				image {
					width: 28rpx;
					height: 28rpx;
					vertical-align: middle;
					margin: -4rpx 10rpx 0 0;
				}
			}

			.info-row {
				font-weight: 400;
				font-size: 28rpx;
				color: #2C2E3A;
				margin-bottom: 16rpx;
			}

			.title {
				font-weight: 600;
				font-size: 34rpx;
				color: #2C2E3A;
				margin-bottom: 4rpx;
				margin-bottom: 14rpx;
			}

			.desc {
				font-weight: 400;
				font-size: 28rpx;
				color: #2C2E3A;
				margin-bottom: 20rpx;
			}

			.tel {
				font-weight: 500;
				font-size: 28rpx;
				color: #BF7D2B;
			}
		}

		.flex-item {
			display: flex;
			align-items: center;
			justify-content: space-between;
		}
	}
</style>