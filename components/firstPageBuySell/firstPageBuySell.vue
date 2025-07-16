<template>
	<view>
		<z-paging class="view-page" :default-page-no="0" ref="pagingBuySell" :fixed="false" :refresher-enabled="false" :scrollable="scrollable" @query="queryList" v-model="virtualList" @scrolltoupper="scrolltoupperMethod">
			<template #loadingMoreNoMore>
				<customNomore />
			</template>
			<template v-if="props.selfTabIndex == 2">
				<view v-for="(item,index) in virtualList">

				</view>
			</template>
			<template v-if="props.selfTabIndex == 0||props.selfTabIndex == 1">
				<custom-waterfalls-flow class="view-list-box" ref="waterfallsFlowRef" :listStyle="boxStyle" columnSpace="1" :value="virtualList">
					<template v-slot:default="item">
						<view v-if="props.selfTabIndex == 0" class="view-sp-box" @click="goToProductDetail(item.id)">
							<view class="view-image-cj">
								<image class="image-sp-ge" :src="item.image" mode="widthFix" />
							</view>

							<view class="chao-mark" v-if="item.identifyType">{{ map_identifyType[item.identifyType] }}</view>
							<view class="text-box">
								<view class="text-productname">{{ item.productName }}</view>
								<view class="guarantee-row">
									<image v-if="item.needTradeMargin" class="zan-icon" src="/static/images/information/bzj.png" mode="heightFix"></image>
									<image v-if="item.transactionMode" class="zan-icon" src="/static/images/information/dbjy.png" mode="heightFix"></image>
									<view class="text-desc">{{ item.descriptionDetails }}</view>
								</view>
								<view class="detail-row">
									<text>单价:{{ (item.totalSellingPrice/item.souvenirCoinNumber).toFixed(2) || 0 }}</text>
									<text>{{ item.souvenirCoinNumber }}{{ item.unit ? item.unit : '张' }}</text>
								</view>
								<view class="price-total-row">
									<text class="text-yang">¥</text>
									<text>{{ item.totalSellingPrice }}</text>
								</view>
							</view>
						</view>
						<view v-if="props.selfTabIndex == 1" class="view-sp-box" @click="goToProductDetail(item.id)">
							<view class="view-image-cj">
								<image class="image-sp-ge" :src="item.image" mode="widthFix" />
							</view>
							<view class="chao-mark" v-if="item.identifyType">{{ map_identifyType[item.identifyType] }}</view>
							<view class="text-box">
								<view class="text-productname">{{ item.productName }}</view>
								<view class="guarantee-row">
									<image v-if="item.needTradeMargin" class="zan-icon" src="/static/images/information/bzj.png" mode="heightFix"></image>
									<image v-if="item.transactionMode" class="zan-icon" src="/static/images/information/dbjy.png" mode="heightFix"></image>
									<view class="text-desc">{{ item.descriptionDetails }}</view>
								</view>
								<view class="detail-row">
									<text>单价:{{ item.transactionUnitPrice }}</text>
									<text>{{ item.identifyQuantity }}{{ item.unit ? item.unit : '张' }}</text>
								</view>
								<view class="price-total-row">
									<text class="text-yang">¥</text>
									<text>{{ item.totalPrice }}</text>
								</view>
							</view>
						</view>
					</template>
				</custom-waterfalls-flow>
			</template>

		</z-paging>
	</view>
</template>

<script setup>
	import { ref, computed, watch, onMounted, reactive } from 'vue';
	import { onLoad, onShow } from "@dcloudio/uni-app";
	import customNomore from '@/components/custom-nomore/custom-nomore.vue';
	import { myPublishList, getPurchaseOrderList } from '@/api/publish/publish.js';
	import { finishedOrderDetail } from '@/api/order/order.js';
	import { getMoneyImgUrl } from '@/utils/common';
	const props = defineProps({
		selfTabIndex: {
			type: Number,
			default: '0',
		}
	});
	const pagingBuySell = ref(null);
	const virtualList = ref([]);
	const scrollable = ref(false);


	//瀑布流
	const waterfallsFlowRef = ref(null);
	const boxStyle = ref({ background: 'none', borderRadius: '0' });
	const map_identifyType = ref({
		1: '散钞',
		2: '标十',
		3: '标百',
		4: '多规格'
	});


	const queryList = async (pageNo, pageSize) => {
		const params = { pageNum: pageNo, pageSize: pageSize }
		if (props.selfTabIndex == 0) params.orderStatus = 0
		if (props.selfTabIndex == 2) params.orderSourceIds = ["002", "003", "004"]
		if (props.selfTabIndex == 3) params.orderSourceIds = ["001"]

		let res = null;
		if (props.selfTabIndex == 0) res = await myPublishList(params);
		if (props.selfTabIndex == 1) res = await getPurchaseOrderList(params);
		if (props.selfTabIndex == 2 || props.selfTabIndex == 3) res = await finishedOrderDetail(params);

		if (res.code == 200) {
			const data = res.data
			const list = data.rows || []
			list.forEach(item => {
				if (props.selfTabIndex == 0) {
					item.image = item.firstItemImageUrl || (item.pictureDetails && item.pictureDetails.split(',')[0]) || '/static/images/common/logo-big.png';
				}
				if (props.selfTabIndex == 1) {
					item.image = getMoneyImgUrl(item.productCategoryId, item.specItemList) || '/static/images/common/logo-big.png';
				}
				item.hide = true;
			})
			pagingBuySell.value.completeByNoMore(list, !data.hasNext)
		} else {
			pagingBuySell.value.complete([])
		}
	}

	const scrolltoupperMethod = () => {
		console.log('滚到头部');
		scrollable.value = false;
	}
	const setToScroll = (boolVo) => {
		console.log('boolVo: ', boolVo);
		scrollable.value = boolVo;
	}
	const setReload = (index) => {
		console.log('index: ', index);
	}
	defineExpose({ setToScroll, setReload })
</script>

<style lang="scss" scoped>
	.view-page {
		height: calc(100vh - 106rpx);
		width: 100%;
		overflow-y: scroll;

		.view-list-box {
			padding: 12rpx 28rpx 0 20rpx;
			overflow-x: visible;

			.view-sp-box {
				height: auto;
				margin-bottom: 20rpx;
				display: flex;
				flex-direction: column;
				position: relative;
				padding-left: 6rpx;

				.view-image-cj {
					width: 100%;
					max-height: 600rpx;
					overflow: hidden;
					display: flex;
					align-items: end;
					justify-content: center;
				}

				.image-sp-ge {
					width: 100%;
					overflow-y: hidden;
					border-radius: 12rpx 12rpx 0 0;
					background: #FFFFFF;
				}

				.chao-mark {
					height: 34rpx;
					padding: 0 14rpx;
					background: #5C97E0;
					border-radius: 0 100rpx 100rpx 0;
					display: flex;
					align-items: center;
					justify-content: center;
					font-weight: 600;
					font-size: 22rpx;
					color: #FFFFFF;
					line-height: 22rpx;
					position: absolute;
					top: 24rpx;
					left: 0;
					z-index: 2;

					&:after {
						content: '';
						width: 0;
						height: 0;
						position: absolute;
						left: 0px;
						bottom: -7rpx;
						z-index: 1;

						border-top: 4rpx solid #3366A5;
						border-right: 4rpx solid transparent;
						border-bottom: 4rpx solid transparent;
						border-left: 4rpx solid #3366A5;
						transform: rotate(90deg);
					}

				}

				.text-box {
					background: #FFFFFF;
					border-radius: 0 0 12rpx 12rpx;
					padding: 24rpx 16rpx;

					.text-productname {
						font-weight: 500;
						font-size: 30rpx;
						color: #2C2E3A;
						line-height: 30rpx;
					}

					.guarantee-row {
						display: flex;
						align-items: center;
						column-gap: 8rpx;
						margin-top: 16rpx;

						.zan-icon {
							width: 28rpx;
							height: 28rpx;
							flex-grow: 0;
							flex-shrink: 0;
						}

						.text-desc {
							font-weight: 400;
							font-size: 28rpx;
							color: #656565;
							line-height: 28rpx;
							overflow: hidden;
							text-overflow: ellipsis;
							display: -webkit-box;
							-webkit-line-clamp: 1;
							-webkit-box-orient: vertical;
						}
					}

					.detail-row {
						display: flex;
						align-items: center;
						justify-content: space-between;
						font-weight: 400;
						font-size: 24rpx;
						color: #ABABAB;
						line-height: 24rpx;
						margin-top: 20rpx;
					}

					.price-total-row {
						font-weight: 600;
						font-size: 34rpx;
						color: #FF5500;
						line-height: 34rpx;
						margin-top: 16rpx;

						.text-yang {
							font-size: 24rpx;
							line-height: 24rpx;
						}
					}
				}
			}
		}

	}
</style>