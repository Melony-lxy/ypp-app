<template>
	<view class="view-bought">
		<view class="view-head">
			<image @click="backClick" class="image-head" src="/static/images/head/back_image.png"></image>
			<view class="text-th">我的发布</view>
		</view>
		<view class="view-tab">
			<view class="view-tab-ge" v-for="(item,index) in tabList" @click="checkTab(item.code)">
				<view :class="tabCode===item.code?'text-ge':'text-ge-no'">{{item.name}}</view>
				<view :class="tabCode===item.code?'view-yellow':'view-yellow-no'"></view>
			</view>
		</view>
		<view class="view-secod-tab" v-if="[1,2].includes(tabCode)">
			<view v-for="(item,index) in tabSecondList" @click="checkSecondTab(item.code)">
				<view :class="tabSecondCode===item.code?'text-brown-box':'text-grey-box'">{{item.name}}</view>
			</view>
		</view>
		<z-paging class="view-paging" ref="pagingPublish" v-model="dataList" :default-page-no="0" :fixed="false" @query="queryList">
			<template #refresher="{ refresherStatus }">
				<customRefresher :status="refresherStatus" />
			</template>
			<template #loadingMoreNoMore>
				<customNomore />
			</template>
			<view v-for="(item,index) in dataList">
				<!-- 出售 -->
				<view class="view-record-box" v-if="tabCode===0">
					<view style="display: flex;" @click="getDetailUrl(item)">
						<image v-if="ifEdit" class="image-quan" :src="`/static/images/login/${publishIds.has(item.id)?'yellow_quan_dui':'grey_quan'}.png`"></image>
						<image class="image-ls" :src="item.pictureDetails" mode="aspectFit"></image>
						<view style="display: flex; flex-direction: column; flex: 1;">
							<view class="view-black">{{item.productName}}</view>
							<view class="view-grey">{{dealLabelInfos(item.labelInfos)}}</view>
							<view class="between-style">
								<view class="view-little-grey">单价:¥{{(item.totalSellingPrice/item.identifyQuantity).toFixed(2)}}</view>
								<view class="view-little-grey">数量:{{item.identifyQuantity}}{{item.unit}}</view>
							</view>
							<view class="text-price-red">¥{{item.totalSellingPrice}}</view>
						</view>
					</view>
					<view class="view-button-box">
						<label class="label-yellow" @click="confirmXJ(item.id)">撤单</label>
					</view>
				</view>
				<!-- 求购 -->
				<view class="view-record-box" v-if="tabCode===2">
					<view style="display: flex;" @click="getDetailUrl(item)">
						<image v-if="ifEdit" class="image-quan" :src="`/static/images/login/${publishIds.has(item.id)?'yellow_quan_dui':'grey_quan'}.png`"></image>
						<image class="image-ls" :src="item.pictureDetails" mode="aspectFit"></image>
						<view style="display: flex; flex-direction: column;flex: 1;">
							<view class="view-black">{{item.productName}}</view>
							<view class="view-grey">{{dealLabelInfos(item.labelInfos)}}</view>
							<view class="between-style">
								<view class="view-little-grey">单价:¥{{(item.totalSellingPrice/item.identifyQuantity).toFixed(2)}}</view>
								<view class="view-little-grey">数量:{{item.identifyQuantity}}{{item.unit}}</view>
							</view>
							<view class="between-style">
								<view class="text-price-red">¥{{item.totalSellingPrice}}</view>
								<view class="text-bzj">保证金:¥{{item.tradingMarginAmount}}</view>
							</view>
						</view>
					</view>
					<view style="display: flex; align-items: center; margin-top: 30rpx;" v-if="item.orderStatus==5">
						<image style="width: 26rpx; height: 26rpx;" src="/static/images/discussPrice/clock.png"></image>
						<view class="text-24-hour">支付剩余时间:
							<uni-countdown v-if="diffTime(item.nowTimeStamp, item.payExpireTimeStamp)" :show-day="!!diffTime(item.nowTimeStamp, item.payExpireTimeStamp).d" :hour="diffTime(item.nowTimeStamp, item.payExpireTimeStamp).h" :minute="diffTime(item.nowTimeStamp, item.payExpireTimeStamp).m" :second="diffTime(item.nowTimeStamp, item.payExpireTimeStamp).s" />
							<text v-else>已超时</text>
						</view>
					</view>
					<view class="view-button-box">
						<label v-if="item.orderStatus==5&&diffTime(item.nowTimeStamp, item.payExpireTimeStamp)" class="label-yellow" @click="goPatMargin(item.id,item.tradingMarginAmount)">去支付</label>
						<label class="label-white" @click="confirmXJ(item.id)">撤单</label>
					</view>
				</view>
				<!-- 下架 -->
				<view class="view-record-box" v-if="tabCode===1">
					<view style="display: flex;" @click="getDetailUrl(item)">
						<image class="image-ls" :src="item.pictureDetails" mode="aspectFit"></image>
						<view style="display: flex; flex-direction: column;flex: 1;">
							<view class="center-style">
								<view class="view-black">{{item.productName}}</view>
								<image v-if="item.orderType==18" style="width: 40rpx; height: 30rpx;" src="/static/images/consignmentWarehouse/purchase-tou.png"></image>
								<image v-if="item.orderType==9" style="width: 40rpx; height: 30rpx;" src="/static/images/consignmentWarehouse/sale-tou.png"></image>
							</view>
							<view class="view-grey">{{dealLabelInfos(item.labelInfos)}}</view>
							<view class="between-style">
								<view class="view-little-grey">单价:¥{{(item.totalSellingPrice/item.identifyQuantity).toFixed(2)}}</view>
								<view class="view-little-grey">数量:{{item.identifyQuantity}}{{item.unit}}</view>
							</view>
							<view class="text-price-black">¥{{item.totalSellingPrice}}</view>
						</view>
					</view>
				</view>
			</view>
		</z-paging>
		<view class="view-foot" v-if="ifEdit">
			<view class="between-style">
				<view class="center-style" @click="selectAll">
					<image class="image-qx" :src="`/static/images/login/${ifAllSelect?'yellow_quan_dui':'grey_quan'}.png`"></image>
					<view class="text-qx">全选</view>
				</view>
				<button :disabled="Boolean(!publishIds||publishIds.size===0)" class="label-cs" @click="clickOffShelfIds">撤单</button>
			</view>
		</view>
		<!-- 撤单 确认-->
		<custom-confirm ref="confirmPopDom" title="撤单" @sumitEvent="offShelfHandle">
			<view style="text-align: center;">是否确定撤单该产品？</view>
		</custom-confirm>
		<custom-confirm ref="confirmPopIdsDom" title="撤单" @sumitEvent="offShelfsHandle">
			<view style="text-align: center;">是否确定撤单这些产品？</view>
		</custom-confirm>
		<orderMergePay v-if="ifOrderMergePay" :orderPrice="orderPrice" :publishPrice="publishPrice" :orderCodeAndAmountVOList="payInfo.orderCodeAndAmountVOList" :publishOrderVO="payInfo.publishOrderVO" @mergeCallBack="mergeCallBackMethod" @close="ifOrderMergePay=false" />
		<PayPop v-if="payInfo.payHave" @close="payInfo.payHave = false" :orderCode="payInfo.orderCode" :type="payInfo.type" :orderCodeAndAmountVOList="payInfo.orderCodeAndAmountVOList" :publishOrderVO="payInfo.publishOrderVO" :orderPageStatus="802" :jumpUrlParams="jumpUrlParams" :price="payInfo.price" />
	</view>
</template>

<script setup>
	import { ref, computed, onMounted, reactive, watch } from 'vue';
	import { onLoad, onShow, onUnload } from "@dcloudio/uni-app";
	import customRefresher from '@/components/custom-refresher/custom-refresher.vue';
	import customNomore from '@/components/custom-nomore/custom-nomore.vue';
	import { getUnitByNumType, diffTime, dealLabelInfos } from '@/utils/common.js';
	import { grailPage, getOffShelfGrailPage, salesGrailPage, offShelf, offShelfIds, choosePaymentType, refreshConsignLogin } from '@/api/publish/publish.js';
	import PayPop from '@/components/payPop/PayPop.vue';
	import orderMergePay from '@/components/orderMergePay/orderMergePay.vue';
	import store from '@/store';
	const userId = computed(() => store.state.user.userId);

	const intervalLoginTimer = ref(null);

	const ifEdit = ref(false);
	const ifAllSelect = ref(false);
	const publishIds = reactive(new Set());
	const consignCategoryId = ref('');

	const confirmPopIdsDom = ref(null)
	const confirmPopDom = ref(null)
	const currentId = ref('')

	const tabList = ref([{ name: '在售', code: 0, count: 0 }, { name: '求购', code: 2, count: 0 }, { name: '下架', code: 1, count: 0 }]);
	const tabSecondList = ref([]);
	const tabCode = ref(0);
	const tabSecondCode = ref('');

	const pagingPublish = ref(null);
	const dataList = ref([]);

	const payInfo = ref({
		payHave: false,
		orderCode: '',
		type: 0,
		price: '',
		orderCodeAndAmountVOList: [],
		publishOrderVO: {},
	})
	const jumpUrlParams = ref('')

	const ifOrderMergePay = ref(false);
	const orderPrice = ref(false);
	const publishPrice = ref(false);
	const mergeCallBackMethod = () => {
		ifOrderMergePay.value = false;
		payInfo.value.payHave = true;
	}


	const backClick = () => {
		uni.navigateBack({
			delta: 1
		})
	};

	const confirmXJ = (id) => {
		currentId.value = id
		confirmPopDom.value.open()
	}

	//下架
	const offShelfHandle = async () => {
		uni.showLoading({ title: '', mask: true })
		const res = await offShelf(currentId.value)
		confirmPopDom.value.close()
		if (res.code !== 200) return
		uni.showToast({
			title: '下架成功',
			duration: 2000
		})
		setTimeout(() => {
			pagingPublish.value.reload()
		}, 700)
	}

	//下架
	const offShelfsHandle = async () => {
		uni.showLoading({ title: '', mask: true })
		const res = await offShelfIds({ publishIds: [...publishIds] })
		confirmPopDom.value.close()
		if (res.code !== 200) return
		uni.showToast({
			title: '下架成功',
			duration: 2000
		})
		setTimeout(() => {
			pagingPublish.value.reload()
		}, 700)
	}

	const ifPayDou = ref(false);
	const goPatMargin = async (publishOrderId, marginAmount) => {
		try {
			if (ifPayDou.value) return
			ifPayDou.value = true;
			uni.showLoading({})
			const res = await choosePaymentType({ publishOrderId: publishOrderId })
			if (res.code == 200) {
				const data = res.data;
				if (data.matchAccessMarginPayment) {
					payInfo.value.type = 2
					payInfo.value.orderCode = publishOrderId
					payInfo.value.price = marginAmount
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

	watch(
		() => publishIds.size,
		(newSize) => {
			// 如果两个长度都为0，说明没有数据，全选状态应该为false
			if (dataList.value.length === 0) {
				ifAllSelect.value = false;
			} else if (newSize === dataList.value.length) {
				ifAllSelect.value = true;
			} else {
				ifAllSelect.value = false;
			}
		}, { immediate: true }
	);
	const clickOffShelfIds = () => {
		confirmPopIdsDom.value.open();
		console.log("publishIds: " + JSON.stringify([...publishIds]));
	}
	const selectAll = () => {
		if (!dataList.value || dataList.value.length === 0) return
		let oldSize = dataList.value.length;
		let newSize = publishIds.size;
		if (oldSize > newSize) {
			dataList.value.forEach(item => publishIds.add(item.id));
			// ifAllSelect.value = true;
		} else {
			publishIds.clear();
			// ifAllSelect.value = false;
		}
	}
	const getDetailUrl = (item) => {
		if (ifEdit.value) {
			if (publishIds.has(item.id)) {
				publishIds.delete(item.id);
			} else {
				publishIds.add(item.id);
			}
			return
		}
		let url = '';
		if (item.orderType === 9) {
			url = `/pages/publish/goodsDetail/index?id=${item.id}`;
		} else if (item.orderType === 18) {
			url = `/pages/publish/goodsDetail/purchaseIndex?id=${item.id}&orderType=18`;
		} else {
			url = '';
		}
		uni.navigateTo({
			url: url
		})
	};

	const checkTab = (index) => {
		if (tabCode.value === index) return
		tabCode.value = index
		tabSecondCode.value = ''
		if (tabCode.value == 0) { //在售
			tabSecondList.value = [];
		} else if (tabCode.value == 2) { //求购
			tabSecondList.value = [{ name: '全部', code: '' }, { name: '已发布', code: 0 }, { name: '待支付', code: 5 }];
		} else if (tabCode.value == 1) { //下架
			tabSecondList.value = [{ name: '全部', code: '' }, { name: '出售撤单', code: 9 }, { name: '求购撤单', code: 18 }];
		}
		if (ifEdit.value) {
			publishIds.clear();
			ifAllSelect.value = false;
		}
		if (pagingPublish.value) {
			pagingPublish.value.reload();
		}
	}
	const checkSecondTab = (index) => {
		if (tabSecondCode.value === index) return
		tabSecondCode.value = index
		pagingPublish.value.reload();
	}
	const queryList = async (pageNo, pageSize) => {
		let params = {
			pageNum: pageNo,
			pageSize: pageSize,
			isConsign: true
		}
		if (consignCategoryId.value) {
			params.consignCategoryId = consignCategoryId.value;
		}
		let _ajaxUrl = ''
		if (tabCode.value == 0) {
			params.publishOrderStatus = tabSecondCode.value
			params.userId = userId.value
			_ajaxUrl = salesGrailPage
		} else if (tabCode.value == 2) { //求购
			params.publishOrderStatus = tabSecondCode.value
			params.userId = userId.value
			_ajaxUrl = grailPage
		} else if (tabCode.value == 1) { //下架
			params.orderType = tabSecondCode.value
			params.userId = userId.value
			_ajaxUrl = getOffShelfGrailPage
		}
		if (!_ajaxUrl) return
		uni.showLoading({ title: '' })
		const res = await _ajaxUrl(params)
		pagingPublish.value.completeByNoMore(res.data.rows || [], !res.data.hasNext);
		uni.hideLoading()
	}
	onLoad((e) => {
		let tabId = e.tabId * 1 || 0
		if (e.consignCategoryId) {
			consignCategoryId.value = e.consignCategoryId;
			ifEdit.value = true;
			tabList.value.splice(2, 1);
		}
		jumpUrlParams.value = `?tabId=${tabId}`;
		console.log("tabSecondList.value: " + JSON.stringify(tabSecondList.value));
		checkTab(tabId);

		if (!intervalLoginTimer.value) {
			intervalLoginTimer.value = setInterval(() => {
				refreshConsignLogin();
			}, 10 * 1000)
		}
	})
	onUnload(() => {
		if (intervalLoginTimer.value) {
			clearInterval(intervalLoginTimer.value);
		}
	});
</script>

<style scoped lang="scss">
	.center-style {
		display: flex;
		align-items: center;
		// justify-content: center;
	}

	.shu-center-style {
		display: flex;
		flex-direction: column;
		align-items: center;
		padding-top: 16rpx;
	}

	.between-style {
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	.view-bought {
		width: 100vw;
		height: 100vh;
		display: flex;
		flex-direction: column;
		font-family: PingFangSC, PingFang SC;
		background: #F8F8F8;

		.view-head {
			width: 100vw;
			height: 206rpx;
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
		}

		.view-tab {
			display: flex;
			width: 100vw;
			height: 50rpx;
			background: #FFFFFF;
			justify-content: space-around;
			padding: 0 28rpx;
			// border: 1rpx solid;

			.view-tab-ge {
				// border: 1rpx solid;
				display: flex;
				flex-direction: column;
				align-items: center;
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

		.view-secod-tab {
			display: flex;
			width: 100vw;
			height: 84rpx;
			background: #FFFFFF;
			padding: 26rpx 28rpx 8rpx;

			.text-brown-box {
				padding: 12rpx 28rpx;
				display: inline-flex;
				align-items: center;
				justify-content: center;
				background: #FFF0DC;
				border-radius: 8rpx;
				font-weight: 400;
				font-size: 26rpx;
				color: #BF7D2B;
				line-height: 26rpx;
				margin-right: 32rpx;
			}

			.text-grey-box {
				padding: 12rpx 28rpx;
				display: inline-flex;
				align-items: center;
				justify-content: center;
				background: #F8F8F8;
				border-radius: 8rpx;
				font-weight: 400;
				font-size: 26rpx;
				color: #2C2E3A;
				line-height: 26rpx;
				margin-right: 32rpx;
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
				padding: 28rpx 20rpx;
				margin-top: 20rpx;
				position: relative;

				.image-quan {
					width: 32rpx;
					height: 32rpx;
					margin: auto 20rpx auto 0;
				}

				.image-ls {
					width: 160rpx;
					height: 160rpx;
					border-radius: 12rpx;
					// border: 1rpx solid;
					margin-right: 16rpx;
				}

				.view-black {
					font-weight: 600;
					font-size: 30rpx;
					color: #2C2E3A;
					line-height: 30rpx;
				}

				.view-grey {
					font-weight: 400;
					font-size: 26rpx;
					color: #656565;
					line-height: 26rpx;
					margin-top: 18rpx;
				}

				.view-little-grey {
					font-weight: 400;
					font-size: 24rpx;
					color: #ABABAB;
					line-height: 24rpx;
					margin-top: 16rpx;
				}

				.text-24-hour {
					font-weight: 400;
					font-size: 24rpx;
					color: #BF7D2B;
					line-height: 24rpx;
				}


				.text-price-red {
					font-weight: 600;
					font-size: 34rpx;
					color: #FF5500;
					line-height: 34rpx;
					margin-top: 12rpx;
				}

				.text-price-black {
					font-weight: 600;
					font-size: 34rpx;
					color: #2C2E3A;
					line-height: 34rpx;
					margin-top: 12rpx;
				}

				.text-bzj {
					font-weight: 400;
					font-size: 24rpx;
					color: #2C2E3A;
					line-height: 24rpx;
					margin-top: 12rpx;
				}

				.view-button-box {
					display: flex;
					flex-direction: row-reverse;
					column-gap: 24rpx;
					margin-top: 12rpx;

					.label-yellow {
						padding: 14rpx 28rpx;
						background: #FFC400;
						border-radius: 28rpx;
						font-weight: 400;
						font-size: 28rpx;
						color: #FFFFFF;
						line-height: 28rpx;
						display: inline-flex;
					}

					.label-white {
						padding: 14rpx 28rpx;
						border-radius: 28rpx;
						border: 2rpx solid #D8D8D8;
						font-weight: 400;
						font-size: 28rpx;
						color: #2C2E3A;
						line-height: 28rpx;
						display: inline-flex;
					}
				}

			}
		}

		.view-foot {
			width: 100vw;
			height: 172rpx;
			background: #FFFFFF;
			box-shadow: 0rpx -1rpx 0rpx 0rpx #EBEBEB;
			padding: 26rpx 28rpx 0;

			.image-qx {
				width: 32rpx;
				height: 32rpx;
				margin-right: 16rpx;
			}

			.text-qx {
				font-weight: 400;
				font-size: 28rpx;
				color: #141C20;
				line-height: 28rpx;
			}

			.label-cs {
				width: 200rpx;
				height: 80rpx;
				background: #FFC400;
				border-radius: 40rpx;
				font-weight: 600;
				font-size: 30rpx;
				color: #FFFFFF;
				line-height: 30rpx;
				display: flex;
				align-items: center;
				justify-content: center;
				margin: 0;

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
	}
</style>