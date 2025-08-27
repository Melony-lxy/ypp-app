<template>
	<view class="view-sold">
		<view class="view-head">
			<image @click="backClick" class="image-head" src="/static/images/head/back_image.png"></image>
			<view class="text-th">我卖出的</view>
			<view class="center-style view-jsms">
				<image style="width: 28rpx; height: 28rpx; margin-right: 8rpx;" src="/static/images/consignmentWarehouse/house-order.png"></image>
				<view class="mode-text">寄售模式</view>
			</view>
		</view>
		<view class="view-hsy" @click="goIndexPage">
			<image class="image-sy" src="/static/images/tabbar/home.png"></image>
			<view class="text-hsy">去首页</view>
		</view>
		<view class="view-tab">
			<view class="view-tab-ge" v-for="(item,index) in tabList" @click="checkTab(item.code)">
				<view :class="tabCode===item.code?'text-ge':'text-ge-no'">{{item.name}}</view>
				<view :class="tabCode===item.code?'view-yellow':'view-yellow-no'"></view>
			</view>
		</view>
		<z-paging class="view-paging" ref="pagingSold" v-model="dataList" :default-page-no="0" :fixed="false" @query="queryList">
			<template #refresher="{ refresherStatus }">
				<customRefresher :status="refresherStatus" />
			</template>
			<template #loadingMoreNoMore>
				<customNomore />
			</template>
			<view v-for="(item,index) in dataList">
				<view class="view-record-box" v-if="tabCode===-1">
					<view class="center-style zou-tou">
						<image style="width: 30rpx; height: 32rpx;" src="/static/images/order/submitted.png"></image>
						<view class="text-ytj">订单创建中</view>
					</view>
					<view class="center-style" style="margin-top: 20rpx;">
						<image class="image-ls-little" :src="item.imageUrl"></image>
						<view style="display: flex; flex-direction: column; flex: 1;">
							<view class="product-name">{{ item.productName }}</view>
							<view class="between-style" style="margin-top: 20rpx;">
								<view class="tag-text">标签:{{item.tagName}}</view>
							</view>
						</view>
					</view>
					<view class="gwc-title">
						<view>买家</view>
						<view>数量</view>
						<view>保证金</view>
						<view>总金额</view>
					</view>
					<view class="view-user-box" v-for="(itemLittle,indexLittle) in item.voList">
						<view class="center-style">
							<image class="image-tx" :src="itemLittle.userAvatar"></image>
							<text class="text-nc">{{itemLittle.nickName}}我叫回复及时的反馈那块</text>
						</view>
						<view class="text-gs">{{itemLittle.quantity}}{{itemLittle.unit}}</view>
						<view class="text-bzj">¥{{itemLittle.marginAmount}}</view>
						<view class="text-gwc-jg">¥{{itemLittle.totalPrice}}</view>
					</view>
					<view class="view-button-box">
						<button class="label-yellow" @click="cancleCreating(item.consignmentCartId)">关闭未创建订单</button>
					</view>
				</view>
				<view class="view-record-box" v-else>
					<template v-if="item[idefOrderInfoVO(item.orderSource)].orderStatus==4">
						<view class="view-jycg">{{item[idefOrderInfoVO(item.orderSource)].orderStatusDesc}}</view>
						<!-- <view class="text-shijian">{{item[idefOrderInfoVO(item.orderSource)].finishTime}}</view> -->
					</template>
					<view class="center-style zou-tou" v-if="item[idefOrderInfoVO(item.orderSource)].orderStatus==91">
						<image style="width: 30rpx; height: 32rpx;" src="/static/images/order/submitted.png"></image>
						<view class="text-ytj">{{item[idefOrderInfoVO(item.orderSource)].orderStatusDesc}}</view>
					</view>
					<view class="center-style zou-tou" v-if="item[idefOrderInfoVO(item.orderSource)].orderStatus==-1">
						<image style="width: 30rpx; height: 32rpx;" src="/static/images/order/submitted.png"></image>
						<view class="text-ytj">{{item[idefOrderInfoVO(item.orderSource)].orderStatusDesc}}</view>
					</view>
					<view class="center-style zou-tou" v-if="item[idefOrderInfoVO(item.orderSource)].orderStatus==1">
						<image style="width: 30rpx; height: 32rpx;" src="/static/images/order/waitPaying.png"></image>
						<view class="text-ytj">待支付</view>
					</view>
					<view class="center-style zou-tou" v-if="tabIndex==1">
						<image style="width: 30rpx; height: 32rpx;" src="/static/images/order/waitPaying.png"></image>
						<view class="text-ytj">待买家支付</view>
					</view>
					<view class="text-shijian" v-if="item[idefOrderInfoVO(item.orderSource)].orderStatus==4">{{item[idefOrderInfoVO(item.orderSource)].finishTime}}</view>
					<view class="text-shijian" v-else>{{item[idefOrderInfoVO(item.orderSource)].createTime||''}}</view>
					<view class="between-style">
						<view class="center-style">
							<image class="image-avatar" :src="item[idefOrderInfoVO(item.orderSource)].buyerAvatar || '/static/images/profile.png'"></image>
							<view class="nickname-text">{{ item[idefOrderInfoVO(item.orderSource)].buyerNickName }}</view>
						</view>
						<view class="center-style" @click="contactFn(item)">
							<view class="contact-text">联系买家</view>
							<image style="width: 16rpx; height: 24rpx;margin-left: 6rpx;" src="/static/images/discussPrice/yellow_kuozhan.png"></image>
						</view>
					</view>
					<view class="center-style" style="margin-top: 20rpx;" @click="goDetailPage(item.orderSource, item[idefOrderInfoVO(item.orderSource)])">
						<image class="image-ls" :src="item[idefOrderInfoVO(item.orderSource)].itemImageUrl" mode="widthFix"></image>
						<view style="display: flex; flex-direction: column; flex: 1;">
							<view class="product-name">{{ item[idefOrderInfoVO(item.orderSource)].productName }}</view>
							<view class="between-style" style="margin-top: 20rpx;">
								<view class="tag-text">标签:{{dealLabelInfos(item[idefOrderInfoVO(item.orderSource)].labelInfos)}}</view>
								<view class="quantity-text">数量:{{item[idefOrderInfoVO(item.orderSource)].totalCount}}{{item.unit}}</view>
							</view>
							<view class="between-style" style="margin-top: 28rpx;">
								<view class="price-text">¥{{item[idefOrderInfoVO(item.orderSource)].totalPrice}}</view>
								<view class="deposit-text" v-if="item.orderSource=='007'">保证金:¥{{item[idefOrderInfoVO(item.orderSource)].marginAmount}}</view>
							</view>
						</view>
					</view>
					<view class="notice-text" style="margin-top: 10rpx;" v-if="item[idefOrderInfoVO(item.orderSource)].orderStatus==1&&item.orderSource==='007'">取消订单将扣除该保证金</view>
					<view class="center-style" style=" margin-top: 16rpx;" v-if="item[idefOrderInfoVO(item.orderSource)].orderStatus==1">
						<image style="width: 26rpx; height: 26rpx;" src="/static/images/discussPrice/clock.png"></image>
						<view class="notice-text">买家支付剩余时间:</view>
						<view v-if="dateFun(item)">
							<uni-countdown :show-day="false" :hour="dateFun(item).h" :minute="dateFun(item).m" :second="dateFun(item).s" />
						</view>
						<text v-else class="notice-text">支付已超时</text>
					</view>
					<view class="between-style" style=" margin-top: 16rpx;" v-if="item[idefOrderInfoVO(item.orderSource)].orderStatus==91">
						<view class="center-style">
							<image style="width: 26rpx; height: 26rpx;" src="/static/images/order/exclamation-point.png"></image>
							<view class="notice-text2" v-if="item[idefOrderInfoVO(item.orderSource)].isCreateHuiFuOrder==3">因对方取消订单，¥{{item[idefOrderInfoVO(item.orderSource)].marginAmount}}保证金已赔付到您的账户</view>
							<view class="notice-text2" v-if="item[idefOrderInfoVO(item.orderSource)].isCreateHuiFuOrder==2">因您取消订单，¥{{item[idefOrderInfoVO(item.orderSource)].marginAmount}}保证金已赔给对方</view>
							<view class="notice-text2" v-if="item[idefOrderInfoVO(item.orderSource)].isCreateHuiFuOrder==4">对方超时未支付，¥{{item[idefOrderInfoVO(item.orderSource)].marginAmount}}保证金已赔付到您的账户</view>
							<view class="notice-text2" v-if="item[idefOrderInfoVO(item.orderSource)].isCreateHuiFuOrder==-3">因对方取消订单，¥{{item[idefOrderInfoVO(item.orderSource)].marginAmount}}保证金将赔付到您的账户</view>
							<view class="notice-text2" v-if="item[idefOrderInfoVO(item.orderSource)].isCreateHuiFuOrder==-2">因您取消订单，¥{{item[idefOrderInfoVO(item.orderSource)].marginAmount}}保证金将赔给对方</view>
							<view class="notice-text2" v-if="item[idefOrderInfoVO(item.orderSource)].isCreateHuiFuOrder==-4">对方超时未支付，¥{{item[idefOrderInfoVO(item.orderSource)].marginAmount}}保证金将赔付到您的账户</view>
							<view class="notice-text2" v-if="item[idefOrderInfoVO(item.orderSource)].isCreateHuiFuOrder==5">双方无责违约</view>
							<view class="notice-text2" v-if="item[idefOrderInfoVO(item.orderSource)].isCreateHuiFuOrder==6">系统撤销正在创建中的订单</view>
							<view class="notice-text2" v-if="item[idefOrderInfoVO(item.orderSource)].isCreateHuiFuOrder==7">您撤销正在创建中的订单</view>
						</view>
						<image style="width: 16rpx; height: 24rpx" src="/static/images/head/brown_kuozhan.png"></image>
					</view>
					<view class="view-button-box" v-if="item[idefOrderInfoVO(item.orderSource)].orderStatus==1">
						<!-- <view class="view-button-box"> -->
						<!-- <button :disabled="true" class="label-yellow">提醒付款</button> -->
						<button :disabled="Boolean(diffTime(item[idefOrderInfoVO(item.orderSource)].nowTimeStamp, item[idefOrderInfoVO(item.orderSource)].marginCoolingOffTimeStamp))" v-if="item.orderSource==='007'" class="label-white" @click="payMarginHandle(item[idefOrderInfoVO(item.orderSource)])">取消订单</button>
						<!-- <button class="label-white" @click="payMarginHandle(item[idefOrderInfoVO(item.orderSource)])">取消订单</button> -->
					</view>

				</view>
			</view>
		</z-paging>
		<self-confirm ref="customConfirmFq" title="确认取消" confirmText="去支付" @sumitEvent="payInfo.payHave=true">
			<view style="width: 100%;">
				由于大盘交易的特殊性，取消订单需要
				<text style="color: #FF5500;">缴纳违约金¥{{payInfo.price}}(商品金额*保证金比例)</text>
				，确定要取消该订单吗？
			</view>
		</self-confirm>
		<self-confirm ref="customConfirmCreatingQx" title="确认关闭" @sumitEvent="canclOrderCreatingCallBack">
			<view>
				确定要关闭创建中的订单吗？
			</view>
		</self-confirm>
		<!-- 支付保证金 -->
		<PayPop v-if="payInfo.payHave" @close="payInfo.payHave = false" :type="1" :orderCode="payInfo.orderCode" :orderPageStatus="12" :price="payInfo.price" />
	</view>
</template>

<script setup>
	import { ref, computed } from "vue";
	import { onLoad } from "@dcloudio/uni-app";
	import customRefresher from '@/components/custom-refresher/custom-refresher.vue';
	import customNomore from '@/components/custom-nomore/custom-nomore.vue';
	import { storageSellerOrderList, cancelSavingPurchaseOrder, selectNoCreatedOrder, cancelSavingSellerOrderCart } from '@/api/order/order.js';
	import { diffTime, createChatEvent, dealLabelInfos } from '@/utils/common.js';
	import PayPop from '@/components/payPop/PayPop.vue';
	import store from '@/store';
	const userId = computed(() => store.state.user.userId);
	const customConfirmFq = ref(null);

	const orderInfo_map = {
		'001': 'bargainOrderInfoVO',
		'002': 'packageOrderInfoVO',
		'003': 'commonOrderInfoVO',
		'004': 'purchaseOrderInfoVO',
		'005': 'grailPurchaseOrderInfoVO', //大盘求购
		'006': 'grailPublishOrderInfoVO', //大盘出售
		'007': 'storagePurchaseOrderInfoVO', //寄售求购
		'008': 'storagePublishOrderInfoVO', //寄售出售
	};
	const idefOrderInfoVO = (orderSource) => orderInfo_map[orderSource];

	const tabList = ref([{ name: '全部订单', code: 0, count: 0 },
		{ name: '待买家支付', code: 1, count: 0 },
		{ name: '交易成功', code: 4, count: 0 },
		{ name: '违约订单', code: 91, count: 0 },
		{ name: '创建中订单', code: -1, count: 0 },
	]);
	const tabIndex = ref(0);
	const tabCode = ref(0);

	const pagingSold = ref(null);
	const dataList = ref([]);

	const payInfo = ref({
		payHave: false,
		orderCode: '',
		price: ''
	})


	//倒计时
	const dateFun = (item) => {
		const { bargainOrderInfoVO, packageOrderInfoVO, commonOrderInfoVO, purchaseOrderInfoVO, grailPublishOrderInfoVO, grailPurchaseOrderInfoVO, storagePurchaseOrderInfoVO, storagePublishOrderInfoVO } = item
		const map = {
			'001': bargainOrderInfoVO,
			'002': packageOrderInfoVO,
			'003': commonOrderInfoVO,
			'004': purchaseOrderInfoVO,
			'006': grailPublishOrderInfoVO, //大盘出售
			'005': grailPurchaseOrderInfoVO, //大盘求购
			'007': storagePurchaseOrderInfoVO, //寄售求购
			'008': storagePublishOrderInfoVO, //寄售出售
		}
		const InfoVO = map[item.orderSource]
		const { nowTimeStamp = 0, payExpireTimeStamp = 0 } = InfoVO
		const diffStamp = payExpireTimeStamp - nowTimeStamp
		return diffTime(nowTimeStamp, payExpireTimeStamp)
	}
	const backClick = () => {
		uni.navigateBack({
			delta: 1
		})
	};

	const goIndexPage = () => {
		uni.switchTab({
			url: '/pages/index'
		})
	}

	//跳转到订单详情
	const goDetailPage = (orderSource, infoVO) => {
		console.log("infoVO: " + JSON.stringify(infoVO));
		const { orderStatus, afterSalesStatus = '', orderCode, isCreateHuiFuOrder } = infoVO
		const paramsUrl = `orderStatus=${orderStatus}&orderSource=${orderSource}&orderCode=${orderCode}&pageType=2`
		let url = ''
		if (orderStatus == 91 || orderStatus == 92) {
			url = `/pages/order/abnormalOrder/index?${paramsUrl}`
		} else {
			url = `/pages/consignmentWarehouse/orderDetail/orderDetail?${paramsUrl}`
		}
		uni.navigateTo({ url })
	}


	const contactFn = (row) => {
		const { orderSource } = row
		const item = row[idefOrderInfoVO(orderSource)]
		const { orderCode, orderStatus, buyerUserId, productName, totalPrice, itemImageUrl = '', pictureDetails = '', productCategoryId = '', goldCoinSpecList = [] } = item
		let _img = ''
		let jumpDetailUrl = ''
		let crownNumbers = ''
		_img = itemImageUrl || pictureDetails.split(',')[0]
		// jumpDetailUrl = `/pages/consignmentWarehouse/mySold/mySold?orderCode=${orderCode}&sellerUserId=${userId.value}`
		if (!orderStatus || orderStatus == 91 || orderStatus == 92) {
			jumpDetailUrl = `/pages/order/abnormalOrder/index?orderCode=${orderCode}&sellerUserId=${userId.value}`
		} else {
			jumpDetailUrl = `/pages/consignmentWarehouse/orderDetail/orderDetail?orderCode=${orderCode}&sellerUserId=${userId.value}`
		}
		const _obj = {
			productName,
			totalSellingPrice: totalPrice,
			img: _img,
			descriptionDetails: item.descriptionDetails,
			type: "product",
			pageType: 3, //2: 求购 3:订单
			numStrs: crownNumbers,
			id: orderCode,
			jumpDetailUrl
		}

		createChatEvent(buyerUserId, _obj)
	}

	const currentOrderCode = ref('');
	const currentConsignmentCartId = ref('');
	const customConfirmCreatingQx = ref(null);
	const cancleCreating = (consignmentCartId) => {
		currentConsignmentCartId.value = consignmentCartId
		customConfirmCreatingQx.value.open();
	}
	const canclOrderCreatingCallBack = async () => {
		uni.showLoading({ title: '', mask: true })
		const res = await cancelSavingSellerOrderCart({ consignmentCartId: currentConsignmentCartId.value })
		customConfirmCreatingQx.value.close()
		uni.hideLoading()
		uni.showToast({
			title: '订单已关闭',
			duration: 2000
		})
		pagingSold.value.reload()
	}



	//支付保证金
	const payMarginHandle = async (item) => {
		console.log("item: " + JSON.stringify(item));
		const { marginAmount, orderCode } = item
		payInfo.value.orderCode = orderCode
		payInfo.value.price = marginAmount
		customConfirmFq.value.open();
		// payInfo.value.payHave = true
	}

	const checkTab = (code) => {
		if (tabCode.value === code) return
		tabCode.value = code
		pagingSold.value.reload()
	}
	const queryList = (pageNo, pageSize) => {
		let body = {
			pageNum: pageNo,
			pageSize: pageSize
		}
		if (tabCode.value == -1) {
			selectNoCreatedOrder(body).then(res => {
				pagingSold.value.completeByNoMore(res.data.rows || [], !res.data.hasNext);
			}).catch(() => {
				pagingSold.value.complete(false);
			})
		} else {
			body.orderStatus = tabCode.value
			storageSellerOrderList(body).then(res => {
				pagingSold.value.completeByNoMore(res.data.rows || [], !res.data.hasNext);
			}).catch(() => {
				pagingSold.value.complete(false);
			})
		}
	}
</script>

<style scoped lang="scss">
	.center-style {
		display: flex;
		align-items: center;
	}

	.shu-center-style {
		display: flex;
		flex-direction: column;
		align-items: center;
	}

	.between-style {
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	.view-hsy {
		display: flex;
		flex-direction: column;
		align-items: center;
		position: fixed;
		right: 28rpx;
		top: 115rpx;
		z-index: 999;

		.image-sy {
			width: 40rpx;
			height: 40rpx;
		}

		.text-hsy {
			font-family: PingFangSC, PingFang SC;
			font-weight: 400;
			font-size: 22rpx;
			color: #ABABAB;
			line-height: 22rpx;
		}
	}


	.view-sold {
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

		.view-tab {
			display: flex;
			width: 100vw;
			height: 80rpx;
			background: #FFFFFF;
			border-top: 2rpx solid #F8F8F8;
			overflow-x: auto;
			padding: 24rpx 28rpx 0;
			column-gap: 44rpx;

			.view-tab-ge {
				// border: 1rpx solid;
				display: flex;
				flex-direction: column;
				align-items: center;
				flex-grow: 0;
				flex-shrink: 0;
			}

			.text-ge {
				font-weight: 600;
				font-size: 32rpx;
				color: #2C2E3A;
				line-height: 32rpx;
			}

			.text-ge-no {
				font-weight: 400;
				font-size: 28rpx;
				color: #ABABAB;
				line-height: 28rpx;
			}

			.view-yellow {
				width: 52rpx;
				height: 8rpx;
				background: linear-gradient(270deg, #FFF8DF 0%, #FFC400 100%);
				border-radius: 4rpx;
				margin-top: 6rpx;
			}

			.view-yellow-no {
				width: 52rpx;
				height: 8rpx;
				border-radius: 4rpx;
				margin-top: 6rpx;
			}
		}

		.view-paging {
			flex: 1;
			width: 100vw;
			padding: 0 28rpx;

			.view-record-box {
				background: #FFFFFF;
				box-shadow: 0rpx 0rpx 8rpx 0rpx rgba(44, 46, 59, 0.05);
				border-radius: 12rpx;
				padding: 72rpx 20rpx 28rpx;
				margin-top: 20rpx;
				position: relative;
				display: flex;
				flex-direction: column;

				.image-ls {
					width: 160rpx;
					height: 160rpx;
					border-radius: 12rpx;
					margin-right: 16rpx;
				}

				.image-ls-little {
					width: 96rpx;
					height: 96rpx;
					border-radius: 12rpx;
					margin-right: 16rpx;
				}

				.view-jycg {
					position: absolute;
					left: 20rpx;
					top: 28rpx;
					font-weight: 600;
					font-size: 28rpx;
					color: #FFC400;
					line-height: 28rpx;
				}

				.text-shijian {
					position: absolute;
					right: 20rpx;
					top: 32rpx;
					font-weight: 400;
					font-size: 24rpx;
					color: #ABABAB;
					line-height: 24rpx;
				}

				.zou-tou {
					position: absolute;
					left: 0;
					top: 0;
					padding: 12rpx 18rpx;
					background: #FFC400;
					border-radius: 12rpx 0rpx 12rpx 0rpx;

					.text-ytj {
						font-weight: 600;
						font-size: 28rpx;
						color: #FFFFFF;
						line-height: 28rpx;
						margin-left: 8rpx;
					}
				}

				.image-avatar {
					width: 56rpx;
					height: 56rpx;
					margin-right: 8rpx;
					border-radius: 100%;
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

				.deposit-text {
					font-weight: 400;
					font-size: 26rpx;
					color: #FF5500;
					line-height: 26rpx;
				}

				.notice-text {
					font-weight: 400;
					font-size: 28rpx;
					color: #BF7D2B;
					line-height: 28rpx;
				}

				.notice-text2 {
					font-weight: 400;
					font-size: 24rpx;
					color: #BF7D2B;
					line-height: 24rpx;
				}

				.uni-countdown {
					display: inline-block;

					::v-deep {

						.uni-countdown__number,
						.uni-countdown__splitor {
							color: #bf7d2b !important;
							font-size: 26rpx !important;
						}
					}
				}


				.view-button-box {
					display: flex;
					flex-direction: row-reverse;
					column-gap: 24rpx;
					margin-top: 10rpx;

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
						padding: 14rpx 28rpx;
						border-radius: 28rpx;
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
				}

				.gwc-title {
					width: 100%;
					height: 48rpx;
					background: #F8F8F8;
					border-radius: 12rpx;
					display: flex;
					align-items: center;
					font-weight: 400;
					font-size: 24rpx;
					color: #ABABAB;
					line-height: 24rpx;
					margin-top: 12rpx;

					view {
						text-align: center;

						&:first-child {
							width: 40%;
						}

						&:nth-child(2) {
							width: 20%;
						}

						&:nth-child(3) {
							width: 20%;
						}

						&:nth-child(4) {
							width: 20%;
						}
					}
				}

				.view-user-box {
					height: 84rpx;
					width: 100%;
					display: flex;
					align-items: center;
					border-bottom: 2rpx solid #F8F8F8;

					view {
						text-align: center;

						&:first-child {
							width: 40%;
						}

						&:nth-child(2) {
							width: 20%;
						}

						&:nth-child(3) {
							width: 20%;
						}

						&:nth-child(4) {
							width: 20%;
						}
					}

					.image-tx {
						width: 40rpx;
						height: 40rpx;
						border-radius: 100%;
						margin-right: 6rpx;
						flex-grow: 0;
						flex-shrink: 0;
					}

					.text-nc {
						// height: 40rpx;
						font-weight: 400;
						font-size: 24rpx;
						color: #2C2E3A;
						line-height: 24rpx;
						white-space: nowrap;
						overflow: hidden;
						text-overflow: ellipsis;
						word-break: break-all;

					}

					.text-gs {
						font-weight: 400;
						font-size: 24rpx;
						color: #2C2E3A;
						line-height: 24rpx;
					}

					.text-bzj {
						font-weight: 400;
						font-size: 24rpx;
						color: #FF5500;
						line-height: 24rpx;
					}

					.text-gwc-jg {
						font-weight: 400;
						font-size: 24rpx;
						color: #2C2E3A;
						line-height: 24rpx;
					}
				}

			}
		}
	}
</style>