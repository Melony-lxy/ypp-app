<template>
	<view class="view-hot">
		<view class="view-header" :style="{ opacity: headerOpacity, pointerEvents: headerOpacity<0.2 ? 'none' : 'auto' }">
			<image v-if="headerOpacity>=0.2" class="back-button" @click="clickBack" src="/static/images/head/back_image.png"></image>
			<text class="title-text">{{productName}}</text>
		</view>
		<z-paging class="view-body" ref="pagingHot" :fixed="false" v-model="dataList" :default-page-no="0" :default-page-size="10" @query="queryList" @scroll="scrollMethod" :auto-clean-list-when-reload="true" :auto-scroll-to-top-when-reload="false">
			<template #refresher="{ refresherStatus }">
				<customRefresher :status="refresherStatus" />
			</template>
			<template #loadingMoreNoMore>
				<customNomore />
			</template>

			<view class="view-pageing-head" :style="{ backgroundImage: `url(${productHeaderPic})` }">
				<image v-if="headerOpacity<0.2" @click="clickBack" class="back-button" src="/static/images/head/product_back.png" />
				<view class="view-price-box">
					<view class="view-price">{{hotCurrency}}{{hotPrice}}</view>
					<view class="view-time">{{hotLabel}} {{hotDate}}</view>
				</view>
			</view>
			<view class="view-content">
				<view class="view-mz" v-if="moneyType==='banknote'">
					<view>类型</view>
					<view @click="clickOpenTagPop">
						<image class="image_filter" src="/static/images/hotTopic/filter_tag.png"></image>筛选
					</view>
				</view>
				<view class="view-selec-bq" v-if="moneyType==='banknote'">
					<view v-if="tagNames && tagNames.length > 0" class="tag-box tag-box-no">
						{{ tagNames.join('、') }}
					</view>
					<view v-else class="tag-box tag-box-have">
						<view class="text-xzghlx">选择冠号标签类型</view>
						<image class="image-jr" src="/static/images/hotTopic/brown_enter.png"></image>
					</view>
					<view class="view-gun-bq">
						<view class="view-cybq">常用标签</view>
						<view class="view-bq-list" @touchmove.stop>
							<view v-for="(item,index) in gdBqList" :key="index" class="view-dg-bq">{{item.name}}
								<image v-if="item.ifHot" class="image-fire-tag" src="/static/images/hotTopic/fire_tag.png"></image>
							</view>
						</view>
						<view @click="clickOpenTagUsePop" class="view-tjbq">添加标签<image src="/static/images/mine/extend-light-grey.png"></image>
						</view>
					</view>
				</view>
				<view class="view-select-tou" :style="{ margin: `20rpx ${marginLeft}rpx 0` }">
					<view class="view-select-qg" :class="selectTab===1?'view-select-qg-yes':'view-select-qg-no'" @click="clickCkeckTab(1)">求购
						<image v-if="selectTab===1" class="image-select" src="/static/images/hotTopic/second_select.png"></image>
					</view>
					<view :class="selectTab===2?'view-select-qg-yes':'view-select-qg-no'" class="view-select-qg" @click="clickCkeckTab(2)">出售
						<image v-if="selectTab===2" class="image-select" src="/static/images/hotTopic/second_select.png"></image>
					</view>
					<view :class="selectTab===3?'view-select-qg-yes':'view-select-qg-no'" class="view-select-qg" @click="clickCkeckTab(3)">已成交
						<image v-if="selectTab===3" class="image-select" src="/static/images/hotTopic/second_select.png"></image>
					</view>
					<view class="view-ghbqxq">{{moneyType==='banknote'?'冠号标签详情':'纪念币详情'}}</view>
					<view class="view-px" @click="clickCkeckSort">{{selectSortInfo}}
						<image class="image-sort" :src="selectSortPic"></image>
					</view>
				</view>
				<view class="view-list-box">
					<view v-for="(item,index) in dataList">

						<view v-if="1==1" class="view-list-detail">
							<view class="view-black">钻石号标十(无347)、年份号</view>
							<view class="view-hezi" style="margin-top: 20rpx;">
								<view class="view-hezi">
									<view class="view-red">¥5200</view>
									<view class="view-grey">/组</view>
								</view>
								<view class="view-sc">收藏热度
									<image class="image-huo" src="/static/images/hotTopic/fire_height.png" v-for="i in 3"></image>
									<image class="image-huo" src="/static/images/hotTopic/fire_low.png" v-for="i in 2"></image>
								</view>
							</view>
							<view class="view-hezi" style="margin-top: 16rpx;">
								<view class="view-grey">1组</view>
								<view class="view-grey">2025-04-03 08:55:11</view>
							</view>
						</view>

						<view v-if="2==2" class="view-list-detail">
							<view class="view-hezi">
								<view class="view-black">J018952091…J01895210</view>
								<view class="view-grey">1组</view>
							</view>
							<view class="view-yellow" style="margin-top: 12rpx;">钻石号标十(无347)、年份号</view>
							<view class="view-hezi" style="margin-top: 20rpx;">
								<view class="view-hezi">
									<view class="view-red">¥9988</view>
									<view class="view-grey">/组</view>
								</view>
								<view class="view-grey">2025-04-03 08:55:11</view>
							</view>
						</view>

						<view v-if="3==3" class="view-list-detail">
							<view class="view-hezi">
								<view class="view-black">2024中国甲辰(龙)年150克银币</view>
								<view class="view-grey">2025-04-03 08:55:11</view>
							</view>
							<view class="view-hezi" style="margin-top: 20rpx;">
								<view class=" view-red">¥1780</view>
								<view class="view-grey">1枚</view>
							</view>
						</view>

					</view>
				</view>
			</view>

		</z-paging>
		<view class="view-foot">
			<image class="image-button" src="/static/images/hotTopic/publish_buy.png"></image>
			<image class="image-button" src="/static/images/hotTopic/publish_sell.png"></image>
		</view>
		<FilterTag ref="filterTagRef" />
		<FilterTagCommonUse ref="filterTagCommonUseRef" />
	</view>
</template>

<script setup>
	import { ref, computed } from 'vue';
	import { onLoad } from "@dcloudio/uni-app";
	import { BanknoteCaregoryEnum } from '@/enum/BanknoteCaregoryEnum.js';
	import customRefresher from '@/components/custom-refresher/custom-refresher.vue';
	import customNomore from '@/components/custom-nomore/custom-nomore.vue';
	import FilterTag from '@/components/filterTag/FilterTag222.vue';
	import FilterTagCommonUse from '@/components/filterTag/FilterTag333.vue';
	import { getCalculateRatio } from '@/utils/common';
	import { hotspotQuery, hotspotQuerySouvenir, getHotPrice, getUserHotTag } from '@/api/information/publish.js';

	const topVo = ref(0);
	const changeTop = ref(0);
	const headerOpacity = ref(0);
	const marginLeft = ref(28);
	const pagingHot = ref(null);
	const dataList = ref([]);
	const gdBqList = ref([
		{ name: '标十全偶数(02468)', id: 1, ifHot: 1 }, { name: '散钞钻石号(无347)', id: 2, ifHot: 1 }, { name: '金马号', id: 3, ifHot: 0 },
		{ name: '圆圆倒置号', id: 4, ifHot: 0 }, { name: '毛泽东诞辰1983', id: 5, ifHot: 0 },
		{ name: '标十全偶数(02468)11', id: 6, ifHot: 1 }, { name: '散钞钻石号(无347)11', id: 7, ifHot: 1 }, { name: '金马号11', id: 8, ifHot: 0 },
		{ name: '圆圆倒置号11', id: 9, ifHot: 0 }, { name: '毛泽东诞辰198311', id: 10, ifHot: 0 }
	]);
	const tagNames = ref([]);

	const productCategoryId = ref('');
	const productName = ref('');
	const moneyType = ref('');
	const productHeaderPic = ref('');
	const publishGoldCoinItemDTO = ref('');

	const hotPrice = ref('');
	const hotLabel = ref('');
	const hotDate = ref('');
	const hotCurrency = ref('');

	const selectTab = ref(1);
	const selectSortPic = ref('/static/images/hotTopic/price_sort.png');
	const selectSortInfo = ref('价格排序');
	const selectSortIndex = ref(null);

	const filterTagRef = ref(null);
	const filterTagCommonUseRef = ref(null);

	const clickBack = () => {
		uni.navigateBack({
			delta: 1
		});
	};

	const clickOpenTagPop = () => {
		filterTagRef.value.openFilter();
	};
	const clickOpenTagUsePop = () => {
		filterTagCommonUseRef.value.openFilter();
	};

	const scrollMethod = (e) => {
		const scrollTop = e.detail.scrollTop;
		if (scrollTop < topVo.value) {
			headerOpacity.value = 1 - (topVo.value - scrollTop) / topVo.value;
		} else {
			if (headerOpacity.value < 1) {
				headerOpacity.value = 1;
			}
		}

		if (scrollTop < changeTop.value) {
			if (marginLeft.value === 0) {
				marginLeft.value = 28;
			}
		} else {
			if (marginLeft.value > 0) {
				marginLeft.value = 0;
			}
		}
	};

	const clickCkeckTab = (selectTabParam) => {
		if (selectTab.value == selectTabParam) return
		selectTab.value = selectTabParam;
		// paging.value.reload();
	};
	const clickCkeckSort = () => {
		if (!selectSortIndex.value || selectSortIndex.value == 1) {
			selectSortPic.value = '/static/images/hotTopic/price_desc.png';
			selectSortIndex.value = 2;
			selectSortInfo.value = '按价格降序';
		} else if (selectSortIndex.value == 2) {
			selectSortPic.value = '/static/images/hotTopic/price_asc.png';
			selectSortIndex.value = 1;
			selectSortInfo.value = '按价格升序';
		} else {}
		// paging.value.reload();
	};

	//接口调用
	const queryList = (pageNo, pageSize) => {
		pagingHot.value.completeByNoMore([1, 2, 3, 4, 5, 6, 7, 8, 9], false);

		// if (moneyType.value === 'banknote') {
		// 	let objData = {
		// 		productCategoryId: productCategoryId.value,
		// 		type: selectTab.value,
		// 		crownType: crownType.value,
		// 		tagCategoryList: tagMapList.value,
		// 		priceSort: selectSortIndex.value,
		// 		pageNo: pageNo,
		// 		pageSize: pageSize
		// 	}
		// 	hotspotQuery(objData).then(res => {
		// 		if (res.data.hasNext) {
		// 			paging.value.completeByNoMore(res.data.rows, false);
		// 		} else {
		// 			paging.value.completeByNoMore(res.data.rows, true);
		// 		}
		// 	}).catch(res => {
		// 		paging.value.complete(false);
		// 	})
		// } else {
		// 	let objData = {
		// 		productCategoryId: productCategoryId.value,
		// 		type: selectTab.value,
		// 		crownType: crownType.value,
		// 		tagCategoryList: tagMapList.value,
		// 		priceSort: selectSortIndex.value,
		// 		pageNo: pageNo,
		// 		pageSize: pageSize
		// 	}
		// 	hotspotQuerySouvenir(objData).then(res => {
		// 		if (res.data.hasNext) {
		// 			paging.value.completeByNoMore(res.data.rows, false);
		// 		} else {
		// 			paging.value.completeByNoMore(res.data.rows, true);
		// 		}
		// 	}).catch(res => {
		// 		paging.value.complete(false);
		// 	})
		// }
	};



	onLoad((options) => {
		getCalculateRatio().then(res => {
			topVo.value = 164 * res;
			if (moneyType.value === 'banknote') {
				changeTop.value = 638 * res;
			} else {
				changeTop.value = 206 * res;
			}
		});

		productCategoryId.value = options.productCategoryId;
		productName.value = options.productName;
		moneyType.value = options.moneyType;
		productHeaderPic.value = options.productHeaderPic;
		publishGoldCoinItemDTO.value = JSON.parse(decodeURIComponent(options.publishGoldCoinItemDTO));
		
		getHotPrice({ productCategoryId: productCategoryId.value }).then(res => {
			hotPrice.value = res.data.price;
			hotLabel.value = res.data.label;
			hotDate.value = res.data.date;
			hotCurrency.value = res.data.currency;
		});
	});
</script>

<style scoped lang="scss">
	.view-hot {
		width: 100vw;
		height: 100vh;
		font-family: PingFangSC, PingFang SC;
		display: flex;
		flex-direction: column;
		overflow: hidden;
		background: #F8F8F8;

		.view-header {
			width: 100vw;
			height: 206rpx;
			padding-top: 126rpx;
			background: #FFFFFF;
			position: fixed;
			top: 0;
			z-index: 10;
			display: flex;
			justify-content: center;

			.back-button {
				width: 44rpx;
				height: 44rpx;
				position: absolute;
				left: 28rpx;
			}

			.title-text {
				font-weight: 500;
				font-size: 34rpx;
				color: #2C2E3A;
				line-height: 34rpx;
			}
		}


		.view-body {
			flex: 1;
			width: 100vw;
			position: relative;
			display: flex;
			flex-direction: column;
			overflow-y: auto;



			.view-pageing-head {
				width: 100vw;
				height: 512rpx;
				// background: url('/static/images/hotTopic/loong_header.png');
				background-repeat: repeat-x;
				background-size: contain;
				background-position: left;
				position: relative;
				display: flex;
				justify-content: center;

				.back-button {
					width: 56rpx;
					height: 56rpx;
					position: absolute;
					left: 28rpx;
					top: 108rpx;
				}

				.view-price-box {
					width: 552rpx;
					height: 60rpx;
					margin-top: 402rpx;
					background: #FFFFFF;
					border-radius: 30rpx;
					display: flex;
					align-items: center;

					.view-price {
						font-weight: 600;
						font-size: 28rpx;
						color: #FF5500;
						line-height: 36rpx;
						margin-left: 86rpx;
					}

					.view-time {
						font-weight: 400;
						font-size: 24rpx;
						color: #ABABAB;
						line-height: 24rpx;
						margin-left: 8rpx;
					}
				}

			}

			.view-content {
				width: 100vw;
				margin-top: -24rpx;
				background: #F8F8F8;
				border-radius: 24rpx 24rpx 0rpx 0rpx;
				position: relative;
				height: auto;
				display: flex;
				flex-direction: column;

				.view-mz {
					width: 100%;
					padding: 24rpx 28rpx 16rpx;
					display: flex;
					align-items: center;
					justify-content: space-between;

					.image_filter {
						width: 34rpx;
						height: 28rpx;
					}

					view:last-child {
						display: flex;
						align-items: center;
					}
				}

				.view-selec-bq {
					margin: 0 28rpx;
					height: 274rpx;
					background: #FFFFFF;
					border-radius: 12rpx;

					.tag-box {
						height: 116rpx;
						margin: 0 20rpx;
						background: #FFFFFF;
						left: 28rpx;
						top: 74rpx;
						border-bottom: 1rpx solid #F3F3F3;
					}

					.tag-box-have {
						display: flex;
						justify-content: center;
						align-items: center;

						.text-xzghlx {
							font-weight: 400;
							font-size: 26rpx;
							color: #B6802B;
							line-height: 26rpx;
						}

						.image-jr {
							width: 26rpx;
							height: 26rpx;
							margin-left: 12rpx;
						}
					}

					.tag-box-no {
						padding: 20rpx;
						font-weight: 400;
						font-size: 26rpx;
						color: #B6802B;
						line-height: 38rpx;


					}

					.view-gun-bq {
						display: flex;
						flex-direction: column;

						.view-cybq {
							font-weight: 400;
							font-size: 24rpx;
							color: #ABABAB;
							line-height: 24rpx;
							margin-left: 20rpx;
							margin-top: 16rpx;
						}

						.view-bq-list {
							width: 100%;
							height: 60rpx;
							display: flex;
							flex-direction: row;
							align-items: flex-end;
							position: relative;
							overflow-x: auto;

							.view-dg-bq {
								flex-grow: 0;
								flex-shrink: 0;
								height: 50rpx;
								margin-left: 28rpx;
								background: #F7F7F7;
								border-radius: 12rpx;
								font-weight: 400;
								font-size: 26rpx;
								color: #2C2E3A;
								line-height: 26rpx;
								display: flex;
								align-items: center;
								padding: 0 20rpx;
								flex-wrap: nowrap;
								position: relative;


								.image-fire-tag {
									width: 22rpx;
									height: 26rpx;
									position: absolute;
									right: -4rpx;
									top: -8rpx;
								}

							}


						}

						.view-tjbq {
							font-weight: 500;
							font-size: 24rpx;
							color: #ABABAB;
							line-height: 24rpx;
							display: flex;
							align-items: center;
							justify-content: center;
							margin-top: 25rpx;

							image:last-child {
								width: 16rpx;
								height: 24rpx;
								margin-left: 6rpx;
							}
						}
					}
				}

				.view-select-tou {
					height: 136rpx;
					background: linear-gradient(180deg, #FFF6E9 0%, #FFFFFF 100%);
					box-shadow: inset 0rpx 2rpx 0rpx 0rpx #FFFFFF;
					border-radius: 12rpx 12rpx 0rpx 0rpx;
					position: sticky;
					top: 200rpx;
					z-index: 20;
					display: flex;
					// align-items: center;
					justify-content: space-around;
					// border: 1rpx solid;
					padding-top: 20rpx;

					.view-select-qg {
						display: flex;
						flex-direction: column;
						justify-content: space-between;
						align-items: center;
						height: 45rpx;

						.image-select {
							width: 52rpx;
							height: 6rpx;
						}
					}

					.view-select-qg-no {
						font-weight: 400;
						font-size: 28rpx;
						color: #ABABAB;
						line-height: 28rpx;
					}

					.view-select-qg-yes {
						font-weight: 600;
						font-size: 28rpx;
						color: #2C2E3A;
						line-height: 28rpx;
					}

					.view-ghbqxq {
						font-weight: 400;
						font-size: 24rpx;
						color: #656565;
						line-height: 24rpx;
						position: absolute;
						left: 20rpx;
						bottom: 16rpx;
					}

					.view-px {
						font-weight: 400;
						font-size: 24rpx;
						color: #00B0F9;
						line-height: 24rpx;
						display: flex;
						align-items: center;
						position: absolute;
						right: 20rpx;
						bottom: 16rpx;

						.image-sort {
							flex-grow: 0;
							flex-shrink: 0;
							width: 20rpx;
							height: 24rpx;
							margin-left: 4rpx;
						}
					}

				}

				.view-list-box {
					background: linear-gradient(180deg, #FFFFFF 0%, #FFFFFF 100%);
					border-radius: 0rpx 0rpx 12rpx 12rpx;
					margin: 0rpx 28rpx;
					padding: 8rpx 20rpx 0;

					.view-list-detail {
						border-bottom: 1rpx solid #D8D8D8;
						margin-top: 30rpx;
						padding-bottom: 30rpx;
						display: flex;
						flex-direction: column;

						.view-hezi {
							display: flex;
							align-items: center;
							justify-content: space-between;
						}

						.view-black {
							font-weight: 500;
							font-size: 28rpx;
							color: #2C2E3A;
							line-height: 28rpx;
							display: inline-flex;
						}

						.view-grey {
							font-weight: 400;
							font-size: 24rpx;
							color: #ABABAB;
							line-height: 24rpx;
							display: inline-flex;
						}

						.view-red {
							font-weight: 600;
							font-size: 32rpx;
							color: #FF5500;
							line-height: 32rpx;
							display: inline-flex;
						}

						.view-sc {
							font-weight: 400;
							font-size: 24rpx;
							color: #656565;
							line-height: 24rpx;
							display: flex;
							align-items: center;

							.image-huo {
								width: 22rpx;
								height: 22rpx;
								margin-left: 8rpx;

							}
						}

						.view-yellow {
							font-weight: 400;
							font-size: 22rpx;
							color: #BF7D2B;
							line-height: 22rpx;
							background: #FFF0DC;
							border-radius: 4rpx;
							padding: 4rpx 10rpx;
							width: auto;
							display: inline-flex;
							align-items: center;
							justify-content: center;
							width: fit-content;
						}
					}


				}
			}
		}

		.view-foot {
			flex-grow: 0;
			flex-shrink: 0;
			width: 100vw;
			height: 172rpx;
			padding-top: 32rpx;
			background: #FFFFFF;
			box-shadow: 0rpx -1rpx 0rpx 0rpx #EBEBEB;
			display: flex;
			justify-content: center;

			.image-button {
				width: 368rpx;
				height: 84rpx;

				&:last-child {
					margin-left: -42rpx;
				}
			}
		}
	}
</style>