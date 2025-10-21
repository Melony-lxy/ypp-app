<template>
	<view class="container">
		<scroll-view class="view-body">
			<!-- banner-section start -->
			<view class="banner-section" id="bannerDom">
				<view class="nav-back" :class="isFixedBanner && 'spe'" @click="navBack"><uni-icons custom-prefix="custom-icon" :color="isFixedBanner ? '#333' : '#fff'" type="back" size="24"></uni-icons>
				</view>
				<image class="nav-share" v-if="!isFixedBanner" src="/static/images/order/share.png" @click="shareRef.open()"></image>
				<uni-swiper-dot class="swiper-box" @clickItem="clickItem" :current="current" field="content">
					<swiper class="swiper-box" @change="change" :current="swiperDotIndex">
						<swiper-item v-for="(item, index) in bannerList" :key="index" @click="previewImage(index)" :data-src="item">
							<view class="swiper-item" :class="'swiper-item' + index">
								<image class="banner-img" :src="item" mode="aspectFit"></image>
							</view>
						</swiper-item>
					</swiper>
				</uni-swiper-dot>
				<view class="swiper-detail" v-if="bannerList.length > 1"><text style="color: #F5BD60;">{{ current + 1 }}</text>/{{ bannerList.length }}</view>
			</view>
			<view class="pro-header" :class="isFixedBanner && 'fixed'">
				<view v-if="isFixedBanner" class="title">{{ dataObj.productName }}</view>
				<view class="price-row">
					<view><text class="unit">¥</text><text class="price">{{ dataObj.totalSellingPrice||dataObj.totalPrice||0 }}</text></view>
					<view class="right-info">
						<text>单价:¥{{ dataObj.transactionUnitPrice  }}</text>
						<text>数量:{{ dataObj.identifyQuantity }}{{ dataObj.unit ? dataObj.unit : '张' }}</text>
					</view>
				</view>
				<view v-if="!isFixedBanner" style="display: flex; align-items: center; margin-bottom: 10rpx;">
					<text class="title" style="margin-bottom: 0;">{{ dataObj.productName }}</text>
					<text class="purchase-icon">求</text>
					<template v-if="dataObj.orderType===18">
						<image style="width: 32rpx; height: 32rpx; margin-left: 8rpx;" src="/static/images/consignmentWarehouse/house-order.png"></image>
						<view class="mode-text">寄售模式</view>
					</template>
				</view>
				<view class="guarantee-row" v-if="!isFixedBanner">
					<view class="cell">
						<image class="icon" src="/static/images/information/pjb.png" mode="heightFix"></image>
						<text>{{ dataObj.appraisalInstitutionId ? '评级币' : '无评级'}}</text>
					</view>
					<view class="cell">
						<image class="icon" src="/static/images/information/bzj.png" mode="heightFix"></image>
						<text>{{ dataObj.needTradeMargin ? '保证金' : '无保证金'}}</text>
					</view>
					<view class="cell">
						<image class="icon" src="/static/images/information/dbjy.png" mode="heightFix"></image>
						<text>{{ dataObj.transactionMode ? '担保交易' : '非担保交易'}}</text>
					</view>
				</view>
			</view>
			<view v-if="isFixedBanner" style="height: 200rpx;">&nbsp;</view>
			<view class="section-box pro-detail">
				<template v-if="orderCode">
					<view class="finished-mark">
						<image src="/static/images/information/finished-icon.png" mode="widthFix"></image>
					</view>
				</template>
				<template v-else>
					<view class="finished-mark" v-if="dataObj.orderStatus === 1">
						<image src="/static/images/information/offShelf.png" mode="widthFix"></image>
					</view>
					<view class="finished-mark" v-if="dataObj.orderStatus === 3">
						<image src="/static/images/information/buyOver.png" mode="widthFix"></image>
					</view>
				</template>
				<view class="row">
					<view class="label">有效期</view>
					<view class="value">{{dataObj.validityPeriodBeginTime}}—{{dataObj.validityPeriodEndTime}}</view>
				</view>
				<view class="row">
					<view class="label">最小确认数量</view>
					<view class="value"> {{ dataObj.minimumConfirmationQuantity || 1 }}{{ dataObj.unit ? dataObj.unit : '张' }}</view>
				</view>
				<view class="row">
					<view class="label">价格模式</view>
					<view class="value"> {{ map_priceMode[dataObj.priceModel]}}</view>
				</view>
				<view class="row" v-if="dataObj.orderType !== 18">
					<view class="label">品相评级</view>
					<view class="value">
						<text class="mark" v-if="dataObj.appraisalInstitutionName">{{ dataObj.appraisalInstitutionName }}</text>
						<block v-if="dataObj.appraisalInstitutionName === '' && dataObj.productCondition !== ''">
							<text class="mark">{{ map_productCondition[dataObj.productCondition]}}</text>
						</block>
					</view>
				</view>
				<view class="row">
					<view class="label">保证金</view>
					<view class="value">
						<view> {{ dataObj.needTradeMargin ? `${dataObj.tradingMarginRatio * 100}%` : '无' }}</view>
						<view class="guarantee-desc" v-if="dataObj.needTradeMargin">*此商品采用保证金交易:为保护买卖双方的利益，双方都需要缴纳保证金。如有违约行为，违约方将被扣除保证金。</view>
					</view>
				</view>
				<view class="row" v-if="dataObj.orderType != 18">
					<view class="label">收货</view>
					<view class="value">{{ map_currentCargoStatus[dataObj.currentCargoStatus]}}<text class="line">｜</text>{{ map_delivery[dataObj.delivery]}}<text class="line">｜</text>收货地:{{ dataObj.shippingProvince }}</view>
				</view>
			</view>
			<view class="section-box user-info" v-if="!orderCode && statisticsInfo" @click="goToStore(statisticsInfo.userId)">
				<view class="avatar-info">
					<image class="avatar" :src="statisticsInfo.userAvatar || '/static/images/profile.png'"></image>
					<view>
						<view class="user-name">{{ statisticsInfo.nickName }}</view>
						<view>
							<image class="icon-type" :src="(statisticsInfo.businessType == 0) ? '/static/images/information/personal.png' : '/static/images/information/enterprise.png'"></image>
						</view>
					</view>
				</view>
				<view class="deal-info">
					<text class="label">交易金额</text><text class="value">{{ statisticsInfo.totalAmount > 10000 ? `${(statisticsInfo.totalAmount/10000).toFixed(2)}万` : `${(statisticsInfo.totalAmount*1).toFixed(2)}元` }}</text>
					<text class="label">交易次数</text><text class="value">{{ statisticsInfo.totalCount }}次</text>
				</view>
			</view>

			<view class="section-box user-info" v-if="orderCode">
				<view class="h3-title">交易双方
					<image class="icon" src="/static/images/information/handShake.png" />
				</view>
				<view class="avatar-info" style="margin-bottom: 45rpx;" v-if="sellerData" @click="goToStore(sellerData.userId)">
					<image class="avatar" :src="sellerData.userAvatar || '/static/images/profile.png'"></image>
					<view class="info-right">
						<view class="user-name">
							<view>{{ sellerData.nickName }}<text class="role seller">卖家</text></view>
							<!-- <view class="link" @click.stop="createChatEvent(sellerData.userId,proInfo)">
								<image class="icon" src="/static/images/information/contact-icon.png"></image>联系
							</view> -->
						</view>
						<view>
							<image class="icon-type" :src="(sellerData.businessType == 0) ? '/static/images/information/personal.png' : '/static/images/information/enterprise.png'"></image>
						</view>
					</view>
				</view>
				<view class="avatar-info" v-if="buyerData" @click="goToStore(buyerData.userId)">
					<image class="avatar" :src="buyerData.userAvatar || '/static/images/profile.png'"></image>
					<view class="info-right">
						<view class="user-name">
							<view>{{ buyerData.nickName }}<text class="role buyer">买家</text></view>
							<!-- <view class="link" @click.stop="createChatEvent(buyerData.userId,proInfo)">
								<image class="icon" src="/static/images/information/contact-icon.png"></image>联系
							</view> -->
						</view>
						<view>
							<image class="icon-type" :src="(buyerData.businessType == 0) ? '/static/images/information/personal.png' : '/static/images/information/enterprise.png'"></image>
						</view>
					</view>
				</view>
			</view>
			<view class="section-box">
				<view class="title-h2">商品详情</view>
				<view class="desc" v-if="dataObj.descriptionDetails">{{ dataObj.descriptionDetails }}</view>
				<view v-else style="color: #999; padding: 12rpx 0 30rpx;">暂无数据</view>

				<GoldCoinNumbersLabels :coinList="coinList" :pageType="2" :labelInfos="dataObj.labelInfos">
					<template v-slot:markUnitPrice>{{ dataObj.transactionUnitPrice }}</template>
				</GoldCoinNumbersLabels>
			</view>

		</scroll-view>
		<template v-if="orderCode">
			<view class="fixed-bottom">
				<button class="btn-disabled">已成交</button>
			</view>
		</template>
		<template v-else>
			<!-- v-if="userId !== dataObj.userId" -->
			<view class="fixed-bottom" v-if="(dataObj.orderStatus === 0)" @touchmove.prevent>
				<view class="submit-info" v-if="(userId !== dataObj.userId)">
					<view class="left">
						<view class="link">
							<navigator :url="`/pages/publish/store/index?userId=${dataObj.userId}`">
								<image class="icon" src="/static/images/information/store-icon.png"></image>店铺
							</navigator>
						</view>
						<view class="link" @click="createChatEvent(dataObj.userId, proInfo)">
							<image class="icon" src="/static/images/information/contact-icon.png"></image>联系
						</view>
					</view>

					<button class="btn-submit btn-blue" style="display: flex; align-items: center; justify-content: center;" @click="saleConfirm">
						立即出售
						<template v-if="orderType==18">
							<view class="view-white-line"></view>
							<view class="view-kucun">
								<text>可售库存</text>
								<text>{{userFloatStock}}{{ dataObj.unit }}</text>
							</view>
						</template>
					</button>
				</view>
				<view v-else class="submit-info">
					<view class="left">
						<view class="link">
							<navigator :url="`/pages/publish/store/index?userId=${dataObj.userId}`">
								<image class="icon" src="/static/images/information/store-icon.png"></image>店铺
							</navigator>
						</view>
					</view>
					<button v-if="dataObj.orderType != 16&&dataObj.orderType != 18" @click="jumpEdit" class="btn-submit btn-gray">编辑</button>
					<button class="btn-submit btn-gray" @click="confirmPopDom.open()">下架</button>
				</view>
			</view>

			<view class="fixed-bottom" v-if="dataObj.orderStatus === 3">
				<button class="btn-disabled">已购得</button>
			</view>
		</template>

		<!-- 下架 确认-->
		<custom-confirm ref="confirmPopDom" title="下架" @sumitEvent="offShelfHandle(publishOrderId)">
			<view style="text-align: center;">是否确定下架该产品？</view>
		</custom-confirm>

		<!-- 实名认证pop -->
		<custom-confirm ref="authPopDom" title="实名认证" @sumitEvent="goToNameAuth" @cancelEvent="authCancelEvent" :maskClick="false" confirmText="去实名">
			<view style="text-align: center;">您还未实名认证，请先去实名哦～</view>
		</custom-confirm>
		<!-- 非担保交易 -->
		<custom-confirm ref="transactionModePopDom" title="非担保交易确认" confirmText="提交订单" @sumitEvent="transactionHandle">
			<view class="tip-h2">因该商品为非担保交易，请您自行联系卖家进行后续的买卖操作。</view>
			<view class="tip-title">
				<image class="icon" src="/static/images/information/bell.png"></image>非担保交易温馨提示
			</view>
			<view class="tip-list">
				<view class="cell-row">
					<view class="title-h4">资金无保障</view>
					<view class="sub-info">买卖双方直接沟通付款，平台不托管资金</view>
				</view>
				<view class="cell-row">
					<view class="title-h4">纠纷需自理</view>
					<view class="sub-info">如遇欺诈/违约需自行协商或司法解决</view>
				</view>
				<view class="cell-row">
					<view class="title-h4">信息防泄漏</view>
					<view class="sub-info">切勿通过平台外发送身份证/银行卡等敏感信</view>
				</view>
				<view class="cell-row">
					<view class="title-h4">风险自承担</view>
					<view class="sub-info">平台不介入交易过程且不承担任何责任</view>
				</view>
			</view>
		</custom-confirm>
		<uni-popup type="bottom" :safe-area="false" ref="shareRef">
			<view class="view-share">
				<view class="view-fxz">分享至</view>
				<image class="image-close" src="/static/images/head/close_grey.png" @click="shareRef.close()"></image>
				<view class="view-ge-list">
					<view class="view-ge" @click="shareWechat('WXSceneSession')">
						<image class="image-pyq" src="/static/images/share/wechat_lt.png"></image>
						微信好友
					</view>
					<view class="view-ge" @click="shareWechat('WXSceneTimeline')">
						<image class="image-pyq" src="/static/images/share/wechat_pyq.png"></image>
						朋友圈
					</view>
				</view>
			</view>
		</uni-popup>
	</view>
</template>

<script setup>
	import { computed, ref, reactive, nextTick } from "vue"
	import BankNotes from './components/BankNotes.vue'
	import GoldCoinNumbersLabels from './components/GoldCoinNumbersLabels.vue'
	import { getPurchaseDetail, offShelf, gePublishDetail, purchaseOrderSave, queryUserFloatStock } from '@/api/publish/publish.js'
	import { statisticsOrderCountAndAmount, savePublishOrder, getThirdOrderDetail } from '@/api/order/order.js'
	import { onLoad, onUnload, onPageScroll } from "@dcloudio/uni-app"
	import { createChatEvent, goToNameAuth, getMoneyImgUrl } from '@/utils/common.js'
	import store from '@/store'
	const isAuthenticationBank = computed(() => [2, 3].includes(store.state.user.finishLevel))
	const userId = computed(() => store.state.user.userId);

	const shareRef = ref(null);

	const orderTotalPrice = ref('');
	const orderTotalCount = ref('');

	/**
	 * orderStatus
	 * 0：在售 1:已下架 3售罄
	 */
	const current = ref(0)
	const swiperDotIndex = ref(0)
	const showAll = ref(false)
	const publishOrderId = ref('')
	const bannerList = ref([])
	const dataObj = ref({})
	const dataOrderInfo = ref({})
	const orderCode = ref('')
	const bannerHeight = ref(0)
	const isFixedBanner = ref(false)
	const statisticsInfo = ref({
		verificationType: '',
		businessType: '',
		nickName: ''
	})
	const buyerData = ref(null)
	const sellerData = ref(null)
	const confirmPopDom = ref(null)
	const transactionModePopDom = ref(null)
	const proInfo = ref(null)
	const coinList = ref(null)
	const recognitionNumbers = ref('')
	const recognitionNumbersList = ref([])
	const recognitionTotalNums = ref('')
	const authPopDom = ref(null)
	const tabCategoryType = ref('')
	const markInfo = ref('')
	const orderType = ref(0)
	const userFloatStock = ref(0)

	const MAP_TYPE = ref({
		0: '无封装',
		1: '封装',
		2: '评级',
	})

	const map_priceMode = ref({
		0: '一口价',
		1: '议价'
	})
	//品相
	const map_productCondition = ref({
		0: '全品',
		1: '上品',
		2: '中品',
		3: '差品',
		4: '个别瑕疵',
		5: '部分瑕疵',
	})

	//currentCargoStatus
	//当前货物状态
	const map_currentCargoStatus = ref({
		0: '现货'
	})
	//发货方式
	const map_delivery = ref({
		0: '包邮'
	})

	const shareWechat = (shareType) => {
		let url = 'https://www.yipinpin.com/#/pages/details/detailsPurchase?';
		url += `id=${publishOrderId.value}`
		if (orderType.value === 16 || orderType.value === 18) {
			url += `&orderType=${orderType.value}`
		}
		if (orderCode.value) {
			url += `&orderCode=${orderCode.value}`
		}
		uni.share({
			provider: "weixin",
			scene: shareType,
			type: 0,
			href: url,
			title: dataObj.value.productName || '',
			summary: dataObj.value.descriptionDetails || dataObj.value.productName || '',
			imageUrl: (dataObj.value.shareImageUrl || bannerList.value[0] || '') + '?imageMogr2/thumbnail/200x',
			success: function(res) {
				console.log("success:" + JSON.stringify(res));
			},
			fail: function(err) {
				console.log("fail:" + JSON.stringify(err));
			}
		});
	}

	const authCancelEvent = () => {
		uni.reLaunch({
			url: '/pages/index'
		})
	}
	onPageScroll((e) => {
		isFixedBanner.value = !!(e.scrollTop > bannerHeight.value)
	})
	const getPayUrl = () => {
		if (dataObj.value.transactionMode === 0) return ''
		const _publishOrderId = publishOrderId.value
		const { nickName, businessType } = statisticsInfo.value
		let url = '';
		if (orderType.value === 16 || orderType.value === 18) {
			url = `/pages/publish/goodsDetail/saleConfirm?id=${_publishOrderId}&pageType=1&nickName=${nickName}&businessType=${businessType}&orderType=${orderType.value}`
		} else {
			url = `/pages/publish/goodsDetail/saleConfirm?id=${_publishOrderId}&pageType=1&nickName=${nickName}&businessType=${businessType}`
		}

		return url
	}

	const saleConfirm = () => {
		// 需要实名认证
		if (!isAuthenticationBank.value) {
			authPopDom.value.open()
			return
		}
		if (orderType.value === 18) {
			if (userFloatStock.value <= 0) {
				uni.showToast({
					icon: 'none',
					title: '库存为0，不能出售'
				})
				return
			}
			if (userFloatStock.value < dataObj.value.minimumConfirmationQuantity) {
				uni.showToast({
					icon: 'none',
					title: '库存不能小于最小确认量'
				})
				return
			}
		}
		const _publishOrderId = publishOrderId.value
		if (dataObj.value.transactionMode === 0) {
			transactionModePopDom.value.open()
			return
		}
		const { nickName, businessType } = statisticsInfo.value
		let url = '';
		if (orderType.value === 16 || orderType.value === 18) {
			url = `/pages/publish/goodsDetail/saleConfirm?id=${_publishOrderId}&pageType=1&nickName=${nickName}&businessType=${businessType}&orderType=${orderType.value}`
		} else {
			url = `/pages/publish/goodsDetail/saleConfirm?id=${_publishOrderId}&pageType=1&nickName=${nickName}&businessType=${businessType}`
		}
		uni.navigateTo({ url })
	}

	const transactionHandle = async () => {
		uni.showLoading({ title: '', mask: true })
		const res = await savePublishOrder({
			publishId: publishOrderId.value,
			userAddressId: ''
		})
		if (res.code === 200) {
			uni.navigateTo({
				url: '/pages/order/myBought/index'
			})
		}
	}
	//下架
	const offShelfHandle = async (id) => {
		uni.showLoading({ title: '', mask: true })
		const res = await offShelf(id)
		confirmPopDom.value.close()
		if (res.code !== 200) return
		uni.showToast({
			title: '下架成功',
			duration: 2000
		})
		if (dataObj.value.orderType == 16 || dataObj.value.orderType == 18) {
			gePublishDetailHandle(publishOrderId.value)
		} else {
			getPurchaseDetailHandle(publishOrderId.value)
		}


	}

	const jumpEdit = () => {
		uni.navigateTo({
			url: `/pages/publish2/purchaseDetailNew/purchaseDetailNew?id=${publishOrderId.value}`
		})
	}

	//预览
	const previewImage = (index) => {
		const currentImg = bannerList.value[index]
		uni.previewImage({
			current: currentImg,
			urls: bannerList.value
		})
	}

	const clickItem = (e) => {}

	const goToStore = (userId) => {
		uni.navigateTo({
			url: `/pages/publish/store/index?userId=${userId}`
		})
	}

	const change = (e) => {
		current.value = e.detail.current
	}

	const navBack = () => {
		uni.navigateBack({ delta: 1 })
	}

	const statisticsOrderCountAndAmountHandle = async (userId) => {
		const res = await statisticsOrderCountAndAmount({ userId })
		if (res.code !== 200) return
		statisticsInfo.value = res.data
	}

	const getPurchaseDetailHandle = async (publishOrderId) => {
		uni.showLoading({ title: '' })
		const res = await getPurchaseDetail(publishOrderId).catch(() => { uni.hideLoading() })
		uni.hideLoading()
		if (res.code !== 200) return

		const { purchaseOrderItemVOS } = res.data
		const _obj = { ...res.data, ...purchaseOrderItemVOS[0] }
		const _orderType = res.data.orderType
		dataObj.value = _obj
		const { productCategoryType, productCategoryId, labelInfos, userId } = _obj
		const { specItemList } = _obj
		tabCategoryType.value = productCategoryType
		if (productCategoryType === 'gold_coin' || productCategoryType === 'common_coin') {
			coinList.value = specItemList
			bannerList.value = specItemList.map(item => item.imageUrl)
		} else {
			const imgUrl = getMoneyImgUrl(productCategoryId, [])
			bannerList.value = [imgUrl]
			markInfo.value = labelInfos.map(item => item.name).join('、')
		}

		proInfo.value = {
			productName: _obj.productName,
			totalSellingPrice: _obj.totalSellingPrice || _obj.totalPrice,
			img: bannerList.value[0],
			descriptionDetails: _obj.descriptionDetails,
			type: "product",
			pageType: 2, //求购
			orderType: _orderType,
			id: publishOrderId,
			jumpDetailUrl: `/pages/publish/goodsDetail/purchaseIndex?id=${publishOrderId}${orderCode.value ? `&orderCode=${orderCode.value}` : ''}`
		}
		if (orderCode.value) {
			getOrderDetailHandle()
		} else {
			statisticsOrderCountAndAmountHandle(userId)
		}

	}
	const gePublishDetailHandle = async (publishOrderId) => {
		uni.showLoading({ title: '' })
		const res = await gePublishDetail(publishOrderId).catch(() => { uni.hideLoading() })
		uni.hideLoading()
		if (res.code !== 200) return
		dataObj.value = res.data
		const { firstItemImageUrl, itemDTOList = [], pictureDetails, userId, publishGoldCoinItemDTOList = [], numbers = '', productCategoryId } = res.data
		const _pictureDetails = pictureDetails ? pictureDetails.split(',') : []
		let imageUrls = []
		const _orderType = res.data.orderType
		if (res.data.labelInfos && (typeof res.data.labelInfos === 'string')) {
			const jsonData = JSON.parse(res.data.labelInfos)
			if (_orderType == 16) {
				const { tagName, spec } = jsonData
				dataObj.value.labelInfos = [{ id: '', name: tagName }, { id: '', name: spec }]
			} else if (_orderType == 18) {
				const { tagName } = jsonData
				dataObj.value.labelInfos = [{ id: '', name: tagName }]
				queryUserFloatStock({ consignCategoryId: jsonData.consignCategoryId }).then(res => {
					userFloatStock.value = res.data.remainingStock;
				})
			} else {
				dataObj.value.labelInfos = jsonData
			}
		}
		itemDTOList.forEach(item => {
			if (item.imageUrls) imageUrls.push(...item.imageUrls.split(','))
		})
		const _specItemList = publishGoldCoinItemDTOList[0] ? publishGoldCoinItemDTOList[0].specItemList : []
		coinList.value = _specItemList
		_specItemList.forEach(item => {
			if (item.imageUrl) imageUrls.push(item.imageUrl)
		})
		if (_orderType == 16) {
			const imgUrl = getMoneyImgUrl(productCategoryId, [])
			imageUrls = [imgUrl]
		}
		if (_pictureDetails && _pictureDetails.length > 0) {
			bannerList.value = [..._pictureDetails]
		} else {
			bannerList.value = [...imageUrls]
		}

		proInfo.value = {
			productName: res.data.productName,
			totalSellingPrice: res.data.totalSellingPrice,
			img: bannerList.value[0],
			descriptionDetails: res.data.descriptionDetails,
			type: "product",
			pageType: 2, //求购
			orderType: _orderType,
			id: publishOrderId,
			jumpDetailUrl: `/pages/publish/goodsDetail/purchaseIndex?id=${publishOrderId}${orderCode.value ? `&orderCode=${orderCode.value}` : ''}`
		}
		if (numbers) {
			// recognitionNumbers.value = numbers
			recognitionNumbersList.value = numbers.split('、')
			recognitionTotalNums.value = numbers.split('、').length
		}
		if (orderCode.value) {
			getOrderDetailHandle()
		} else {
			statisticsOrderCountAndAmountHandle(userId)
		}
	}
	const getOrderDetailHandle = async (publishUserId) => {
		const res = await getThirdOrderDetail({ orderCode: orderCode.value })
		if (res.code !== 200) return
		dataOrderInfo.value = res.data;
		buyerData.value = {
			userId: dataOrderInfo.value.buyerUserId,
			userAvatar: dataOrderInfo.value.buyerAvatar,
			nickName: dataOrderInfo.value.buyerNickName,
			businessType: dataOrderInfo.value.buyerBusinessType,
		};
		sellerData.value = {
			userId: dataOrderInfo.value.sellerUserId,
			userAvatar: dataOrderInfo.value.sellerAvatar,
			nickName: dataOrderInfo.value.sellerNickName,
			businessType: dataOrderInfo.value.sellerBusinessType,
		};
		if (orderTotalPrice.value && orderTotalCount.value) {
			dataObj.value.totalSellingPrice = orderTotalPrice.value;
			dataObj.value.identifyQuantity = orderTotalCount.value;
		} else {
			dataObj.value.totalSellingPrice = dataOrderInfo.value.totalPrice;
			dataObj.value.identifyQuantity = dataOrderInfo.value.totalCount;
		}
		console.log('dataOrderInfo.value', dataOrderInfo.value)
	}
	onLoad(async (e) => {
		orderType.value = e.orderType * 1 || 0;
		publishOrderId.value = e.id
		orderCode.value = e.orderCode || ''
		if (orderType.value === 16 || orderType.value === 18) {
			gePublishDetailHandle(e.id)
		} else {
			getPurchaseDetailHandle(e.id)
		}

		if (e.orderTotalPrice && e.orderTotalCount) {
			orderTotalPrice.value = e.orderTotalPrice
			orderTotalCount.value = e.orderTotalCount
		}

		nextTick(() => {
			const query = uni.createSelectorQuery().in(this)
			query.select('#bannerDom').boundingClientRect(data => {
				bannerHeight.value = data.height
			}).exec();
		})
	})
</script>

<style scoped lang="scss">
	.container {
		// width: 750rpx;
		// height: 100vh;
		// display: flex;
		// flex-direction: column;
		font-family: PingFangSC, PingFang SC;
		overflow: hidden;
		background: #F8F8F8;

		.numbers-box {
			padding: 6rpx 0 20rpx;

			.merge-title {
				font-weight: 600;
				font-size: 28rpx;
				color: #ABABAB;
			}

			.numbers-info {
				padding: 15rpx 0;
				font-weight: 400;
				font-size: 28rpx;
				color: #2C2E3A;
				word-break: break-all;

				.cell-numbers {
					display: inline-block;
				}
			}
		}
	}

	.sticky-box {
		position: -webkit-sticky;
		position: sticky;
		top: 0;
		z-index: 10;
	}

	.btn-disabled {
		width: 400rpx;
		height: 84rpx;
		line-height: 84rpx;
		padding: 0;
		background: #ABABAB;
		border-radius: 200rpx;
		font-weight: 600;
		font-size: 30rpx;
		color: #fff;

		&:after {
			display: none;
		}
	}

	.fixed-bottom-space {
		height: 172rpx;
	}

	.fixed-bottom {
		position: fixed;
		width: 100%;
		bottom: 0;
		left: 0;
		padding-top: 20rpx;
		padding-bottom: calc(20rpx + env(safe-area-inset-bottom));
		background: #fff;
		box-shadow: 0rpx -1rpx 0rpx 0rpx #EBEBEB;
		z-index: 10;

		.btn-submit {
			height: 84rpx;
			line-height: 84rpx;
			background: #00B0F9;
			border-radius: 200rpx;
			font-weight: 600;
			font-size: 30rpx;
			color: #FFFFFF;
			width: 400rpx;
			margin-right: 28rpx;
			display: inline-block;

			&.btn-gray {
				background: #FFFFFF;
				color: #000;
				border: 1px solid #D8D8D8;
				width: 200rpx;
			}

			&.btn-blue {
				background: #00B0F9;
			}

			&:active {
				opacity: 0.9;
			}

			&:after {
				display: none;
			}
		}

		.submit-info {
			display: flex;
			justify-content: space-between;
			align-items: center;

			.left {
				flex: 1;
				padding-left: 28rpx;

				.link {
					display: inline-block;
					text-align: center;
					color: #656565;
					font-size: 22rpx;
					margin-right: 48rpx;

					image {
						width: 44rpx;
						height: 44rpx;
						display: block;
						margin: 0 auto 8rpx;
					}
				}
			}
		}

		.view-white-line {
			height: 50rpx;
			width: 1rpx;
			border: 1rpx dashed #FFFFFF;
			opacity: 0.4;
			margin: 0 26rpx 0 34rpx;
		}

		.view-kucun {
			display: flex;
			flex-direction: column;
			align-items: center;

			font-weight: 400;
			font-size: 22rpx;
			color: #FFFFFF;
			line-height: 28rpx;
		}
	}

	::v-deep {
		.confirm-title {
			font-size: 34rpx !important;
			padding-bottom: 28rpx !important;
		}

		.confirm-content {
			padding-bottom: 36rpx !important;
		}
	}

	.tip-h2 {
		font-weight: 600;
		font-size: 30rpx;
		color: #2C2E3A;
		line-height: 46rpx;
		margin-bottom: 10rpx;
	}

	.tip-title {
		font-weight: 600;
		font-size: 32rpx;
		color: #FFC400;
		margin-bottom: 20rpx;

		image {
			width: 48rpx;
			height: 48rpx;
			vertical-align: middle;
			margin: -3rpx 5rpx 0 0;
		}
	}

	.tip-list {
		padding-left: 55rpx;

		.cell-row {
			.title-h4 {
				position: relative;
				font-weight: 600;
				font-size: 28rpx;
				color: #2C2E3A;

				&:before {
					content: '';
					width: 10rpx;
					height: 10rpx;
					display: block;
					background: #2C2E3A;
					border-radius: 50%;
					position: absolute;
					left: -18rpx;
					top: 18rpx;
				}
			}

			.sub-info {
				font-weight: 400;
				font-size: 26rpx;
				color: #656565;
				margin-bottom: 6rpx;
			}
		}
	}

	.view-body {

		// flex: 1;
		overflow-y: scroll;
		// -webkit-overflow-scrolling: touch;
		padding-bottom: 170rpx;
	}

	.section-box {
		background: #fff;
		border-radius: 12rpx;
		margin: 0 28rpx 20rpx;
		padding: 20rpx;
		position: relative;

		.h3-title {
			font-weight: 500;
			font-size: 30rpx;
			color: #2C2E3A;
			margin-bottom: 30rpx;

			.icon {
				width: 36rpx;
				height: 28rpx;
				vertical-align: middle;
				margin-top: -2rpx;
				display: inline-block;
			}
		}

		.finished-mark {
			position: absolute;
			width: 136rpx;
			height: 118rpx;
			right: -15rpx;
			top: -80rpx;
			z-index: 3;
			// background: url('/static/images/information/finished-icon.png') no-repeat;
			// background-size: 100% auto;
		}

		.title-h2 {
			font-weight: 500;
			font-size: 30rpx;
			color: #2C2E3A;
			margin-bottom: 10rpx;
		}

		.sub-desc {
			color: #ABABAB;
			font-weight: 600;
			font-size: 28rpx;
			margin-bottom: 12rpx;
		}

		.desc {
			color: #2C2E3A;
			font-size: 28rpx;
			margin-bottom: 34rpx;
		}
	}

	.mark {
		height: 32rpx;
		line-height: 32rpx;
		background: #FDF1DE;
		border-radius: 12rpx;
		padding: 0 14rpx;
		display: inline-block;
		font-size: 24rpx;
		color: #BF7D2B;
		margin-left: 8rpx;
	}

	.user-info {
		.avatar-info {
			display: flex;
			margin-bottom: 16rpx;

			.info-right {
				flex: 1;
			}

			.role {
				padding: 6rpx 10rpx;
				background: #FF5500;
				line-height: 1;
				border-radius: 8rpx;
				display: inline-block;
				font-weight: 500;
				font-size: 22rpx;
				color: #fff;
				vertical-align: middle;
				margin: -6rpx 0 0 16rpx;

				&.seller {
					background: #FF5500;
				}

				&.buyer {
					background: #00B0F9;
				}
			}

			.avatar {
				width: 88rpx;
				height: 88rpx;
				border-radius: 50%;
				margin-right: 12rpx;
			}

			.user-name {
				font-weight: 500;
				font-size: 28rpx;
				color: #2C2E3A;
				margin-bottom: 12rpx;
				display: flex;
				justify-content: space-between;

				.link {
					color: #ABABAB;
					font-weight: normal;

					.icon {
						width: 32rpx;
						height: 32rpx;
						vertical-align: middle;
						margin: -5rpx 4rpx 0 0;
						opacity: 0.5;
					}
				}
			}

			.icon-type {
				width: 72rpx;
				height: 34rpx;
				margin-right: 6rpx;
			}
		}

		.deal-info {
			.label {
				color: #656565;
				font-size: 24rpx;
				margin-right: 6rpx;
			}

			.value {
				font-weight: 600;
				font-size: 28rpx;
				color: #FF5500;
				margin-right: 40rpx;
			}
		}
	}

	.pro-detail {
		.guarantee-desc {
			color: #C2C2C2;
			font-size: 24rpx;
		}

		.row {
			display: flex;
			font-size: 28rpx;
			padding: 10rpx 0;

			.label {
				width: 180rpx;
				color: #ABABAB;
			}

			.value {
				flex: 1;
			}

			.line {
				font-size: 28rpx;
				color: #D8D8D8;
				margin: 0 6rpx;
			}



			.right-icon {
				margin-top: 12rpx;
			}
		}
	}

	.pro-header {
		padding: 10rpx 28rpx 18rpx;

		.purchase-icon,
		.sales-icon {
			background: #43a3f3;
			color: #fff;
			font-size: 20rpx;
			display: inline-block;
			width: 42rpx;
			height: 30rpx;
			line-height: 30rpx;
			border-radius: 6rpx;
			text-align: center;
			vertical-align: middle;
			margin: -4rpx 0 0 6rpx;
		}

		.sales-icon {
			background: #FF5500;
		}

		&.fixed {
			position: fixed;
			top: 0;
			left: 0;
			background: #fff;
			z-index: 90;
			width: 100%;
			border-bottom: 1px solid #f1f2f2;
			padding-top: 88rpx;
			padding-bottom: 12rpx;
			padding-left: 95rpx;

			.title {
				font-size: 34rpx;
				margin-bottom: 0;
			}

			.price-row {
				margin-bottom: 0;

				.unit,
				.price {
					font-size: 26rpx;
				}
			}
		}

		.guarantee-row {
			.cell {
				display: inline-block;
				margin-right: 24rpx;

				.icon {
					width: 40rpx;
					height: 40rpx;
					display: inline-block;
					vertical-align: middle;
					margin: -4rpx 6rpx 0 0;
				}
			}
		}

		.price-row {
			display: flex;
			align-items: center;
			justify-content: space-between;

			.right-info {
				font-weight: 400;
				font-size: 26rpx;
				color: #ABABAB;

				uni-text {
					margin-left: 20rpx;
				}
			}

			.unit {
				color: #FF5500;
				font-weight: bold;
				font-size: 32rpx;
			}

			.price {
				color: #FF5500;
				font-weight: bold;
				font-size: 52rpx;
			}
		}

		.title {
			font-weight: 500;
			font-size: 32rpx;
			color: #2C2E3A;
			margin-bottom: 18rpx;
		}

		.mode-text {
			font-weight: 500;
			font-size: 28rpx;
			color: #FFC400;
			line-height: 28rpx;
		}

		.sub-info {
			display: flex;
			justify-content: space-between;
			width: 100%;
			font-size: 28rpx;
			line-height: 40rpx;
			margin-bottom: 20rpx;

			.desc {
				flex: 1;
				color: #656565;

				&.limit {
					height: 40rpx;
					overflow: hidden;
					text-overflow: ellipsis;
					display: -webkit-box;
					-webkit-line-clamp: 1;
					-webkit-box-orient: vertical;
				}
			}

			.arrow {
				width: 24rpx;
				height: 16rpx;
				transform: rotate(180deg);
			}

			.toggle-btn {}
		}
	}

	.banner-space {
		height: 562rpx;
	}

	.banner-section {
		height: 562rpx;
		position: relative;
		// width: 100%;
		// left: 0;
		// top: 0;

		.nav-back {
			position: fixed;
			left: 28rpx;
			top: 108rpx;
			background: rgba(0, 0, 0, 0.5);
			width: 60rpx;
			height: 60rpx;
			border-radius: 50%;
			display: inline-block;
			z-index: 100;
			text-align: center;
			line-height: 60rpx;

			&.spe {
				background: none;
			}
		}

		.nav-share {
			position: fixed;
			right: 28rpx;
			top: 108rpx;
			// background: rgba(0, 0, 0, 0.5);
			width: 60rpx;
			height: 60rpx;
			display: inline-block;
			z-index: 100;
			text-align: center;
			line-height: 60rpx;

			&.spe {
				background: none;
			}
		}

		.swiper-detail {
			position: absolute;
			right: 26rpx;
			bottom: 30rpx;
			z-index: 100;
			background: rgba(0, 0, 0, 0.5);
			width: 72rpx;
			height: 34rpx;
			line-height: 34rpx;
			display: inline-block;
			text-align: center;
			font-size: 24rpx;
			color: #fff;
			border-radius: 18rpx;
		}
	}

	.swiper-box {
		height: 562rpx;
		background: #FFF8E1;

		.banner-img {
			height: 562rpx;
			margin: 0 auto;
		}

		::v-deep {
			.uni-swiper__dots-box {
				display: none;
			}
		}
	}

	.view-share {
		width: 100vw;
		height: 358rpx;
		background: #FFFFFF;
		border-radius: 20rpx 20rpx 0rpx 0rpx;
		position: relative;

		.view-fxz {
			font-weight: 600;
			font-size: 32rpx;
			color: #2C2E3A;
			line-height: 32rpx;
			display: flex;
			// align-items: center;
			justify-content: center;
			padding: 32rpx 0;
		}

		.image-close {
			width: 34rpx;
			height: 34rpx;
			position: absolute;
			right: 24rpx;
			top: 34rpx;
		}

		.view-ge-list {
			display: flex;
			flex-wrap: wrap;

			.view-ge {
				font-weight: 400;
				font-size: 24rpx;
				color: #2C2E3A;
				line-height: 24rpx;
				display: flex;
				flex-direction: column;
				align-items: center;
				margin: 0 40rpx;
			}

			.image-pyq {
				width: 100rpx;
				height: 100rpx;
				margin-bottom: 18rpx;
			}
		}
	}
</style>