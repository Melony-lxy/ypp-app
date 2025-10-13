<!-- 我要发货 -->
<template>
	<view class="container deliver-goods-page">
		<custom-nav-bar>我要发货</custom-nav-bar>

		<view class="view-body" v-if="dataInfo">
			<!-- card-section start -->
			<view class="card-section">
				<!-- 发布订单-->
				<block v-if="orderSource === '002' || orderSource === '003'">

					<view class="publish-pro-info">
						<view class="img-box" style="margin-top: 0;">
							<image class="img" :src="dataInfo.itemImageUrl || dataInfo.pictureDetails.split(',')[0]" mode="aspectFit"></image>
						</view>
						<view class="right-info">
							<view class="title">{{ dataInfo.productName }}</view>
							<view class="desc">{{ dataInfo.descriptionDetails }}</view>
							<view class="price"> ¥ <text style="font-size: 32rpx;">{{ dataInfo.totalPrice }}</text></view>
						</view>
					</view>
					<view v-for="(item, i) in dataInfo.publishPackageDetailsVOs" :key="`list-${i}`">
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
							<view class="desc">{{ dataInfo.descriptionDetails }}</view>
							<view class="price"><text class="unit">¥</text><text class="value">{{ dataInfo.totalPrice }}</text></view>
						</view>
					</view>
				</block>
				<block v-if="orderSource === '005'">
					<view class="publish-pro-info" @click="goToPurchaseDetail">
						<view class="img-box">
							<image class="img" :src="dataInfo.itemImageUrl" mode="aspectFit"></image>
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
							<image class="img" :src="dataInfo.itemImageUrl" mode="aspectFit"></image>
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
						<view class="selected-title">选择冠号(共{{ dataInfo.totalCount }}张)</view>
						<view class="selected-main" style="white-space: pre-line;">
							{{ getCrownNumbers(dataInfo.crownNumbers) }}
						</view>
					</view>
				</block>
			</view>
			<!-- card-section END -->
			<!-- card-section start -->
			<view class="card-section">
				<view class="addressee-panel">
					<text class="icon-left">收</text>
					<!-- 买家退货 -->
					<view class="addressee-info" v-if="dataInfo.orderStatus ==99004">
						<view class="title-h2">收件人信息 <text class="copy-btn" @click="copyClipboar">复制</text></view>
						<view class="user-row">
							<text class="nick">{{ dataInfo.afterSaleDetailVO.refundUserName }}</text>
							<text class="tel">{{ dataInfo.afterSaleDetailVO.refundUserPhone }}</text>
						</view>
						<view class="address-row">{{ dataInfo.afterSaleDetailVO.refundUserAddress }}</view>
					</view>
					<!-- 卖家发货 -->
					<view class="addressee-info" v-else>
						<view class="title-h2">收件人信息 <text class="copy-btn" @click="copyClipboar">复制</text></view>
						<view class="user-row">
							<text class="nick">{{ dataInfo.addressUserName }}</text>
							<text class="tel">{{ dataInfo.addressUserPhone }}</text>
						</view>
						<view class="address-row">{{ dataInfo.address }}</view>
					</view>
				</view>
				<view class="logistics-info">
					<view class="title-h2">物流信息</view>
					<input class="input-field" v-model="formData.trackingNumber" placeholder="请填写快递单号" />
					<view class="title-h2">上传照片 <text class="tip-upload">*最多上传5张图片</text></view>
					<!-- 图片上传 -->
					<custom-upload-image ref="uploadImg" :uploadUrl="formData.sentPictUrls" @callBack="getUploadImg" :MAX_COUNT="4" />
				</view>
			</view>
			<!-- card-section END -->
		</view>

		<view class="fixed-bottom" @touchmove.prevent>
			<view class="inner-section">
				<button class="contact-btn" @click="createChatEvent(dataInfo.buyerUserId)" style="margin: 0;">
					<image src="/static/images/order/contact.png"></image>联系
				</button>
				<view class="btn-group" @tap="submitHandle">
					<button class="btn btn-confirm">确定</button>
				</view>
			</view>
		</view>
	</view>
</template>
<script setup>
	import { ref, watchEffect } from 'vue'
	import { getSellerOrderDetail, getBuyerOrderDetail, shipOrderItems, returnShipment } from '@/api/order/order.js'
	import { onLoad, onUnload } from "@dcloudio/uni-app"
	import BankNotes from "../../publish/goodsDetail/components/BankNotes.vue"
	import SelectedCrownNumberList from '../components/SelectedCrownNumberList.vue'
	import { createChatEvent, getPublishPackageItemDTOList, getMoneyImgUrl, dealLabelInfos } from '@/utils/common.js'
	const dataInfo = ref(null)
	const orderCode = ref('')
	const orderSource = ref('001')
	const formData = ref({
		trackingNumber: '',
		sentPictUrls: ''
	})

	const isEnglishOrLetterOrNumber = (str) => {
		return /^[A-Za-z0-9]+$/.test(str)
	}

	const submitHandle = async () => {
		const sentPictUrls = formData.value.sentPictUrls.split(',')
		const params = {
			sentPictUrls,
			trackingNumber: formData.value.trackingNumber,
			orderCode: orderCode.value,
		}

		let errMsg = ''
		if (!formData.value.trackingNumber) errMsg = '请输入物流单号'
		if (!isEnglishOrLetterOrNumber(formData.value.trackingNumber)) errMsg = '请输入正确的物流单号'
		if (errMsg) {
			uni.showToast({
				title: errMsg,
				duration: 2000,
				icon: "none"
			})
			return
		}
		uni.showLoading({ title: '', mask: true })
		const res = (dataInfo.value.orderStatus == 99004) ? await returnShipment({
			refundTrackingNumbers: formData.value.trackingNumber,
			returnShipmentUrls: sentPictUrls,
			afterSaleCode: dataInfo.value.afterSaleDetailVO.afterSaleCode
		}) : await shipOrderItems(params)

		if (res.code === 200) {
			uni.showToast({
				title: '操作成功',
				duration: 2000
			})
			let url = (dataInfo.value.orderStatus == 99004) ? '/pages/order/myBought/index' : '/pages/order/mySold/index'
			setTimeout(() => {
				uni.navigateTo({ url })
			}, 300)
		}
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
	const goToPublishDetail = () => {
		const { publishId, buyerUserId, sellerUserId, orderStatus, orderCode } = dataInfo.value
		let url = `/pages/publish/goodsDetail/index?id=${publishId}`
		if ([2, 3, 4, 10].includes(orderStatus)) {
			url += `&orderCode=${orderCode}`
		}
		uni.navigateTo({ url })
	}
	const copyClipboar = async (value) => {
		let _value = ''
		if (dataInfo.value.orderStatus == 99004) {
			const { refundUserName, refundUserPhone, refundUserCity, refundUserAddress } = dataInfo.value.afterSaleDetailVO
			_value = `${refundUserName}, \n${refundUserPhone}, \n${refundUserAddress}`
		} else {
			const { addressUserName, addressUserPhone, address } = dataInfo.value
			_value = `${addressUserName}, \n${addressUserPhone}, \n${address}`
		}
		uni.setClipboardData({
			data: _value,
			success: function() {}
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

	const getUploadImg = (imgList) => {
		formData.value.sentPictUrls = imgList.join(',')
	}

	const getSellerOrderDetailHandle = async (orderCode, pageType) => {
		uni.showLoading({ title: '', mask: true })
		const res = pageType == 1 ? await getBuyerOrderDetail({ orderCode }).catch(() => { uni.hideLoading() }) :
			await getSellerOrderDetail({ orderCode }).catch(() => { uni.hideLoading() })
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
		dataInfo.value = map[res.data.orderSource]
	}
	onLoad((e) => {
		const _orderCode = e.orderCode
		orderCode.value = _orderCode
		// e.pageType == 1买家去退货  2:卖家去发货
		getSellerOrderDetailHandle(_orderCode, e.pageType || 2)
	})
</script>
<style scoped lang="scss">
	@import "@/static/scss/orderCommon.scss";

	.container {
		width: 750rpx;
		height: 100vh;
		display: flex;
		flex-direction: column;
		overflow: hidden;
		background: #f8f8f8;
	}

	.deliver-goods-page {
		.view-body {
			flex: 1;
			padding: 20rpx 28rpx;
			overflow-y: scroll;
			// -webkit-overflow-scrolling: touch;
			background: #f8f8f8;
		}

		.card-section {
			background: #fff;
			border-radius: 12rpx;
			padding: 20rpx;
			position: relative;
			margin-bottom: 20rpx;

			.pro-info {
				font-size: 28rpx;
				margin-bottom: 20rpx;
			}

			.addressee-panel {
				display: flex;
				justify-content: space-between;
				position: relative;
				margin-bottom: 30rpx;

				&:after {
					content: "";
					position: absolute;
					left: 18rpx;
					width: 2rpx;
					top: 0;
					height: 100%;
					border-left: 1px dashed #ffc100;
				}

				.icon-left {
					width: 40rpx;
					height: 60rpx;
					background: url('/static/images/order/step_bg.png') no-repeat;
					background-size: 100% auto;
					text-align: center;
					color: #fff;
					font-size: 24rpx;
					padding-top: 6rpx;
					position: relative;
					z-index: 100;
				}

				.addressee-info {
					flex: 1;
					margin-left: 12rpx;

					.copy-btn {
						color: #BF7D2B;
						margin-left: 15rpx;
						cursor: pointer;
					}

					.user-row {
						color: #2c2e3a;
						font-size: 28rpx;
						margin-bottom: 10rpx;

						.nick {
							font-weight: 600;
							margin-right: 20rpx;
						}

						.tel {
							color: #2c2e3a;
						}
					}

					.address-row {
						color: #656565;
					}
				}
			}

			.logistics-info {
				::v-deep {
					.input-field {
						height: 66rpx;
						margin-bottom: 20rpx;
					}

					.uni-input-input {
						background: #f8f8f8;
						border-radius: 10rpx;
						padding: 0 12rpx;
						border: 1rpx solid #dfe0e3;
						width: calc(100% - 28rpx);
						box-shadow: none;

						&:focus {
							border: 1px solid #2979ff;
						}
					}
				}
			}

			.title-h2 {
				font-weight: 600;
				font-size: 28rpx;
				color: #2c2e3a;
				margin-bottom: 12rpx;
				line-height: 50rpx;

				.tip-upload {
					font-size: 24rpx;
					color: #ababab;
					font-weight: 400;
				}
			}
		}
	}
</style>