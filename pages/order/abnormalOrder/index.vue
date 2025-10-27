<template>
	<view class="container">
		<view class="view-head">
			<image class="order-image-ex" src="/static/images/information/order-exception.png"></image>
			<view class="view-title-first">
				<image class="image-back" @click="clickBack" src="/static/images/head/back_white_image.png"></image>
				<image class="image-logo" src="/static/logo/mipmap-hdpi/1024-1024.png"></image>
				<view class="text-status">{{ dataInfo?.orderStatusDesc }} {{!dataInfo?.orderStatus?'订单取消中':''}} {{['001','002','003','004','005','006'].includes(orderSource)?dataInfo?.violationType||'':'' }}</view>
			</view>
			<view class="text-tishi-yellow">{{ getMarginInfo() }}</view>
		</view>
		<!-- v-if="dataInfo.orderStatusDesc === '异常'" -->
		<view class="view-body" v-if="dataInfo">
			<view class="section-box bg">
				<view class="desc">
					如有疑问，请致电客服，我们将为您提供帮助。感谢您的理解与支持！
				</view>
				<view class="phone-row" @click="makePhoneCall">
					<image src="/static/images/order/phone2.png"></image>客服电话：400-6080-660
				</view>
			</view>

			<view class="section-box">
				<view class="avatar-info">
					<image class="avatar" :src=" _pageType == 1 ? dataInfo.sellerAvatar : dataInfo.buyerAvatar || '/static/images/profile.png'"></image>
					<view class="user-name" style="overflow: hidden; height: 38rpx;">{{ _pageType == 1 ? dataInfo.sellerNickName : dataInfo.buyerNickName }}</view>
				</view>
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
							<view class="title flex-item">{{ dataInfo.productName }}<uni-icons type="right" size="16" color="#ABABAB" /></view>
							<view class="desc" style="margin: 0rpx auto;" v-if="dataInfo.labelInfos">{{ dealLabelInfos(dataInfo.labelInfos) }}</view>
							<view class="desc" v-if="dataInfo.descriptionDetails">{{ dataInfo.descriptionDetails }}</view>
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
							<view class="title flex-item">{{ dataInfo.productName }}<uni-icons type="right" size="16" color="#ABABAB" /></view>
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
							<view class="title flex-item">{{ dataInfo.productName }}<uni-icons type="right" size="16" color="#ABABAB" /></view>
							<view class="desc" style="margin: 0rpx auto;">{{ dealLabelInfos(dataInfo.labelInfos) }}</view>
							<view class="desc" style="margin: 0rpx auto;" v-if="dataInfo.descriptionDetails">{{ dataInfo.descriptionDetails }}</view>
							<view class="price"><text class="unit">¥</text><text class="value">{{ dataInfo.totalPrice }}</text></view>
						</view>
					</view>
				</block>
				<block v-else-if="orderSource === '007'">
					<view class="publish-pro-info" @click="goToPurchaseDetail" v-if="dataInfo?.orderKind==6000">
						<view class="img-box">
							<image class="img" :src="imageList[0]" mode="aspectFit"></image>
						</view>
						<view class="right-info">
							<view class="title flex-item">{{ dataInfo.productName }}<uni-icons type="right" size="16" color="#ABABAB" /></view>
							<view class="desc" style="margin: 0rpx auto;"><text>标签:{{ dealLabelInfos(dataInfo.labelInfos) }}</text></view>
							<view class="desc" style="margin: 0rpx auto;" v-if="dataInfo.descriptionDetails">{{ dataInfo.descriptionDetails }}</view>
							<view class="price"><text class="unit">¥</text><text class="value">{{ dataInfo.totalPrice }}</text></view>
						</view>
					</view>
					<template v-if="dataInfo?.orderKind==6001">
						<view class="publish-pro-info" @click="goToProductDetail2(item)" v-for="(item,index) in dataInfo?.cartOrderItemVOList">
							<view class="img-box">
								<image class="img" :src="item.itemImageUrl" mode="aspectFit"></image>
							</view>
							<view class="right-info">
								<view class="title flex-item">{{ item.productName }}<uni-icons type="right" size="16" color="#ABABAB" /></view>
								<view class="desc" style="margin: 0rpx auto;"><text>标签:{{ dealLabelInfos(item.labelInfos) }}</text></view>
								<view class="desc" style="margin: 0rpx auto;" v-if="item.descriptionDetails">{{ item.descriptionDetails }}</view>
								<view class="price"><text class="unit">¥</text><text class="value">{{ item.totalPrice }}</text></view>
							</view>
						</view>
					</template>
				</block>
				<block v-else-if="orderSource === '008'">
					<view class="publish-pro-info" @click="goToPublishDetail" v-if="dataInfo?.orderKind==7000">
						<view class="img-box">
							<image class="img" :src="imageList[0]" mode="aspectFit"></image>
						</view>
						<view class="right-info">
							<view class="title flex-item">{{ dataInfo.productName }}<uni-icons type="right" size="16" color="#ABABAB" /></view>
							<view class="desc" style="margin: 0rpx auto;">{{ dealLabelInfos(dataInfo.labelInfos) }}</view>
							<view class="desc" style="margin: 0rpx auto;" v-if="dataInfo.descriptionDetails">{{ dataInfo.descriptionDetails }}</view>
							<view class="price"><text class="unit">¥</text><text class="value">{{ dataInfo.totalPrice }}</text></view>
						</view>
					</view>
					<template v-if="dataInfo?.orderKind==7001">
						<view class="publish-pro-info" @click="goToProductDetail2(item)" v-for="(item,index) in dataInfo?.cartOrderItemVOList">
							<view class="img-box">
								<image class="img" :src="item.itemImageUrl" mode="aspectFit"></image>
							</view>
							<view class="right-info">
								<view class="title flex-item">{{ item.productName }}<uni-icons type="right" size="16" color="#ABABAB" /></view>
								<view class="desc" style="margin: 0rpx auto;"><text>标签:{{ dealLabelInfos(item.labelInfos) }}</text></view>
								<view class="desc" style="margin: 0rpx auto;" v-if="item.descriptionDetails">{{ item.descriptionDetails }}</view>
								<view class="price"><text class="unit">¥</text><text class="value">{{ item.totalPrice }}</text></view>
							</view>
						</view>
					</template>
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
					<!-- <view class="order-item">
						<label>参考总价:</label>
						<view class="value price">¥{{ dataInfo.referencePrice }}</view>
					</view> -->
					<view class="order-item">
						<label>成交总价:</label>
						<view class="value price">¥{{ dataInfo.totalPrice }}</view>
					</view>
					<view class="order-item" v-if="dataInfo.unitPrice">
						<label>单价:</label>
						<view class="value price">¥{{ dataInfo.unitPrice }}</view>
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
		<view class="view-foot">
			<view class="center-style">
				<view class="shu-center-style" style="margin-right: 48rpx;" @click="contactFn">
					<image src="/static/images/order/contact.png"></image>
					联系
				</view>
				<view class="shu-center-style" style="margin-right: 48rpx;" @click="makePhoneCallOther((_pageType==1) ? dataInfo.sellerUserPhone : dataInfo.buyerUserPhone)">
					<image src="/static/images/order/phone-gray.png"></image>
					电话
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
	import { getPublishPackageItemDTOList, makePhoneCall, getMoneyImgUrl, dealLabelInfos, createChatEvent } from '@/utils/common.js'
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
		const { bargainDetailOrderInfoVO, packageDetailOrderInfoVO, commonDetailOrderInfoVO, purchaseDetailOrderInfoVO, grailPublishDetailOrderInfoVO, grailPurchaseDetailOrderInfoVO, storagePurchaseDetailOrderInfoVO, storagePublishDetailOrderInfoVO } = res.data
		orderSource.value = res.data.orderSource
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
		const _data = map[res.data.orderSource]
		dataInfo.value = _data
		const { itemImageUrl, pictureDetails } = _data
		const _itemImageUrl = itemImageUrl ? itemImageUrl.split(',') : []
		const _pictureDetails = pictureDetails ? pictureDetails.split(',') : []
		imageList.value = [..._itemImageUrl, ..._pictureDetails]

		// console.log("dataInfo.value: " + JSON.stringify(dataInfo.value));
	}

	const clickBack = () => {
		uni.navigateBack({ delta: 1 })
	}

	// BARGAIN("001", "议价订单"),
	// PACKAGE("002", "打包发布订单"),
	// COMMON("003", "普通发布订单"),
	// PURCHASE("004", "求购订单"),
	// GRAIL_PURCHASE("005", "大盘求购"),
	// GRAIL_PUBLISH("006", "大盘出售"),
	// STORAGE_PURCHASE("007", "寄存仓库求购"),
	// STORAGE_PUBLISH("008", "寄存仓库出售"),
	const getMarginInfo = () => {
		if (!dataInfo.value) return
		const { orderStatus, orderStatusDesc, needMargin, allocationMargin, marginAmount, isCreateHuiFuOrder, violationExecuteTime, violationType, payTime } = dataInfo.value
		let msg = ''
		if (!orderStatus) return
		if (orderStatus * 1 === 9 && orderStatus * 1 === 91 && orderStatus * 1 === 92) return ''
		if (isCreateHuiFuOrder == 5) {
			msg = '双方无责违约。'
		}
		if (orderSource.value == '005' || orderSource.value == '006' || orderSource.value == '007' || orderSource.value == '008') {
			if (_pageType.value == 1) { // 买家
				if (isCreateHuiFuOrder == 2) {
					msg = `因对方取消订单，¥${marginAmount}保证金已赔付到您的账户。`
				} else if (isCreateHuiFuOrder == 3) {
					if(payTime){
						msg = `因您取消订单，¥${marginAmount}保证金已赔给对方。`
					}else{
						msg = '您已取消订单'
					}
					
				} else if (isCreateHuiFuOrder == 4) {
					if (orderSource.value == '005' || orderSource.value == '007') {
						msg = `因您超时未支付，¥${marginAmount}保证金已赔付到对方的账户。`
					} else if (orderSource.value == '006' || orderSource.value == '008') {
						msg = "因您超时未支付，订单已自动关闭。"
					}
				} else if (isCreateHuiFuOrder == -2) {
					msg = `因对方取消订单，¥${marginAmount}保证金将在${violationExecuteTime}赔付到您的账户。`
				} else if (isCreateHuiFuOrder == -3) {
					msg = `因您取消订单，¥${marginAmount}保证金将在${violationExecuteTime}赔给对方。`
				} else if (isCreateHuiFuOrder == -4) {
					if (orderSource.value == '005' || orderSource.value == '007') {
						msg = `因您超时未支付，¥${marginAmount}保证金将在${violationExecuteTime}赔付到对方的账户。`
					} else if (orderSource.value == '006' || orderSource.value == '008') {
						msg = "因您超时未支付，订单已自动关闭。"
					}
				} else if (isCreateHuiFuOrder == 6) {
					if (orderSource.value == '007' || orderSource.value == '008') {
						msg = "系统撤销正在创建中的订单。"
					}
				} else if (isCreateHuiFuOrder == 7) {
					if (orderSource.value == '007' || orderSource.value == '008') {
						msg = "对方撤销正在创建中的订单。"
					}
				}
			} else if (_pageType.value == 2) { // 卖家
				if (isCreateHuiFuOrder == 3) {
					msg = `因对方取消订单，¥${marginAmount}保证金已赔付到您的账户。`
				} else if (isCreateHuiFuOrder == 2) {
					msg = `因您取消订单，¥${marginAmount}保证金已赔给对方。`
				} else if (isCreateHuiFuOrder == 4) {
					if (orderSource.value == '005' || orderSource.value == '007') {
						msg = `对方超时未支付，¥${marginAmount}保证金已赔付到您的账户。`
					} else if (orderSource.value == '006' || orderSource.value == '008') {
						msg = "因对方超时未支付，订单已自动关闭。"
					}
				} else if (isCreateHuiFuOrder == -3) {
					msg = `因对方取消订单，¥${marginAmount}保证金将在${violationExecuteTime}赔付到您的账户。`
				} else if (isCreateHuiFuOrder == -2) {
					msg = `因您取消订单，¥${marginAmount}保证金将在${violationExecuteTime}赔给对方。`
				} else if (isCreateHuiFuOrder == -4) {
					if (orderSource.value == '005' || orderSource.value == '007') {
						msg = `对方超时未支付，¥${marginAmount}保证金将在${violationExecuteTime}赔付到您的账户。`
					} else if (orderSource.value == '006' || orderSource.value == '008') {
						msg = "因对方超时未支付，订单已自动关闭。"
					}
				} else if (isCreateHuiFuOrder == 6) {
					if (orderSource.value == '007' || orderSource.value == '008') {
						msg = "系统撤销正在创建中的订单。"
					}
				} else if (isCreateHuiFuOrder == 7) {
					if (orderSource.value == '007' || orderSource.value == '008') {
						msg = "您撤销正在创建中的订单。"
					}
				}
			}
		} else if (orderSource.value == '001' || orderSource.value == '002' || orderSource.value == '003' || orderSource.value == '004') {
			if (_pageType.value == 1) { // 买家
				if (isCreateHuiFuOrder == 2 || isCreateHuiFuOrder == -2) {
					msg = '对方已取消订单。'
				} else if (isCreateHuiFuOrder == 3 || isCreateHuiFuOrder == -3) {
					msg = '您已取消订单。'
				} else if (isCreateHuiFuOrder == 4 || isCreateHuiFuOrder == -4) {
					msg = '支付超时已取消。'
				}
			} else if (_pageType.value == 2) { // 卖家
				if (isCreateHuiFuOrder == 2 || isCreateHuiFuOrder == -2) {
					msg = '您已取消订单。'
				} else if (isCreateHuiFuOrder == 3 || isCreateHuiFuOrder == -3) {
					msg = '对方已取消订单。'
				} else if (isCreateHuiFuOrder == 4 || isCreateHuiFuOrder == -4) {
					msg = '支付超时已取消。'
				}
			}
		}
		return msg
	}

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

	const makePhoneCallOther = async (phoneNumber) => {
		uni.makePhoneCall({
			phoneNumber, // 电话号码
			success: function() {},
			fail: function() {}
		})
	}
	const contactFn = () => {
		const { orderCode, orderStatus, sellerUserId, buyerUserId, descriptionDetails, productName, totalPrice, itemImageUrl = '', pictureDetails = '', productCategoryId = '', goldCoinSpecList = [] } = dataInfo.value
		let _img = ''
		let jumpDetailUrl = ''
		let crownNumbers = ''
		if (orderSource.value === '001') {
			crownNumbers = getCrownNumbers(dataInfo.value.crownNumbers)
		}
		if (['002', '003', '005', '006', '007', '008'].includes(orderSource.value)) {
			_img = itemImageUrl || pictureDetails.split(',')[0]
		}
		if (orderSource.value === '004') {
			_img = getMoneyImgUrl(productCategoryId, goldCoinSpecList)
		}
		jumpDetailUrl = `/pages/order/abnormalOrder/index?orderCode=${orderCode}&sellerUserId=${sellerUserId}`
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

		createChatEvent((_pageType.value == 1) ? sellerUserId : buyerUserId, _obj)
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
		if (orderSource.value == '007') {
			url += '&orderType=18'
		}
		if ([2, 3, 4, 10].includes(orderStatus)) {
			url += `&orderCode=${orderCode}`
		}
		uni.navigateTo({ url })
	}

	const goToProductDetail2 = (item) => {
		const { orderStatus, orderCode } = dataInfo.value
		const { publishId } = item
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

	onLoad((e) => {
		getOrderDetail(e.orderCode, e.pageType)
		_pageType.value = e.pageType
		orderCode.value = e.orderCode
	})
</script>
<style scoped lang="scss">
	@import "@/static/scss/orderCommon.scss";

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

	.container {
		width: 750rpx;
		height: 100vh;
		display: flex;
		flex-direction: column;
		font-family: PingFangSC, PingFang SC;
		overflow: hidden;
		background: #F8F8F8;
	}

	.view-head {
		width: 750rpx;
		height: 292rpx;
		background: url('/static/images/information/order-exception-back.png');
		background-size: cover;
		position: relative;
		flex-grow: 0;
		flex-shrink: 0;

		.order-image-ex {
			width: 172rpx;
			height: 128rpx;
			position: absolute;
			bottom: 48rpx;
			right: 26rpx;
		}

		.view-title-first {
			display: flex;
			align-items: center;
			margin-top: 118rpx;

			.image-back {
				width: 48rpx;
				height: 48rpx;
				margin-left: 16rpx;
			}

			.image-logo {
				width: 44rpx;
				height: 44rpx;
				border-radius: 10rpx;
				margin-left: 12rpx;
			}

			.text-status {
				font-weight: 400;
				font-size: 34rpx;
				color: #FFFFFF;
				margin-left: 12rpx;
			}
		}

		.text-tishi-yellow {
			font-weight: 400;
			font-size: 24rpx;
			color: #FFC400;
			line-height: 34rpx;
			margin: 24rpx 28rpx 0;
		}
	}

	.view-body {
		flex: 1;
		padding: 20rpx 28rpx;
		margin-top: -32rpx;
		overflow-y: scroll;
		border-radius: 12rpx 12rpx 0rpx 0rpx;
		position: relative;
		background: #F8F8F8;
		overflow-x: hidden;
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
	}
</style>