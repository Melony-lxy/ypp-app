<template>
	<view class="view-first-trend">
		<view class="view-first-header ">
			<view class="center-style view-title">
				<image src="/static/images/tray/back_image.png" @click="clickBack()"></image>
				龙蛇全同号
			</view>
			<view class="view-biaoti between-style">
				<view class="view-width1">标签</view>
				<view class="view-width2"></view>
				<view class="view-width3">最新成交价(元)</view>
				<view class="view-width4" :style="{color: sortColor}" @click="clickSort">
					涨跌幅
					<image class="image-sort" :src="sortPic"></image>
				</view>
			</view>
		</view>
		<z-paging class="view-paging" ref="pagingFirstTrend" v-model="dataList" :default-page-no="0" :default-page-size="10" :fixed="false" @query="queryList">
			<template #refresher="{ refresherStatus }">
				<customRefresher :status="refresherStatus" />
			</template>
			<template #loadingMoreNoMore>
				<customNomore />
			</template>
			<view class="view-box between-style" v-for="(item,index) in dataList" @click="clickJump(item)">
				<view class="view-tag view-width1">{{item.tagName}}</view>
				<view class="view-chart view-width2">
					<qiun-data-charts type="line" :opts="item.opts" :chartData="item.chartData" />
				</view>
				<view class="view-cjj view-width3" :style="{ color: item.trendColor }">{{item.dayK.f0}}</view>
				<view class="view-zdf view-width4" :style="{ backgroundColor: item.trendColor }">{{item.dayK.f5}}%</view>
			</view>
		</z-paging>
	</view>
</template>

<script setup>
	import { ref } from 'vue';
	import { onLoad } from "@dcloudio/uni-app";
	import customRefresher from '@/components/custom-refresher/custom-refresher.vue';
	import customNomore from '@/components/custom-nomore/custom-nomore.vue';
	import { getConsignClosedDay } from '@/api/publish/publish.js';
	const pagingFirstTrend = ref(null);
	const dataList = ref([]);
	const sortPic = ref('/static/images/tray/sort_default.png');
	const sortColor = ref('#ABABAB');
	const selectSortIndex = ref(null);

	const clickBack = () => {
		uni.navigateBack({
			delta: 1
		})
	}

	const queryList = (pageNo, pageSize) => {
		getConsignClosedDay({}).then(res => {
			if (res.code == 200) {
				let tempList = res.data;
				tempList.forEach(p => {
					if (p.dayK.f5 > 0) {
						p.trendColor = '#FF5500';
						p.dayK.f5 = '+' + p.dayK.f5;
					} else if (p.dayK.f5 < 0) {
						p.trendColor = '#29C96E';
					} else if (p.dayK.f5 == 0) {
						p.trendColor = '#656565';
					}
					let dayList = [];
					let priceList = [];
					p.dayKList.forEach(d => {
						dayList.push(d.date);
						priceList.push(d.f9);
					});

					let charDataTemp = {
						categories: dayList,
						series: [{
							name: "",
							data: priceList
						}]
					};
					p.chartData = JSON.parse(JSON.stringify(charDataTemp));
					p.opts = {
						padding: [5, 5, 5, 5],
						color: [p.trendColor],
						dataPointShape: false,
						dataLabel: false,
						enableScroll: false,
						legend: {
							show: false
						},
						xAxis: {
							disableGrid: true,
							disabled: true,
							axisLine: false
						},
						yAxis: {
							disableGrid: true,
							disabled: true
						},
						extra: {
							tooltip: {
								showBox: false,
								splitLine: false
							},
							line: {
								type: 'straight',
								width: 1
							}
						}
					}
				});
				pagingFirstTrend.value.completeByNoMore(tempList, true);
			}
		}).catch(res => {
			pagingFirstTrend.value.complete(false);
		})

	}

	const clickJump = (item) => {
		uni.navigateTo({
			url: `/pages/consignmentWarehouse/secondTrend/secondTrend?consecutiveType=${item.consecutiveType}&tagNameVo=${item.tagName}&consignCategoryId=${item.consignCategoryId}`
		})
	}

	const clickSort = () => {
		if (!selectSortIndex.value) {
			sortPic.value = '/static/images/tray/sort_asc.png';
			selectSortIndex.value = 1;
			sortColor.value = '#BF7D2B';
		} else if (selectSortIndex.value == 1) {
			sortPic.value = '/static/images/tray/sort_desc.png';
			selectSortIndex.value = 2;
			sortColor.value = '#BF7D2B';
		} else if (selectSortIndex.value == 2) {
			sortPic.value = '/static/images/tray/sort_default.png';
			selectSortIndex.value = null;
			sortColor.value = '#ABABAB';
		} else {}
		pagingFirstTrend.value.reload();
	}
	onLoad((options) => {});
</script>

<style scoped lang="scss">
	.center-style {
		display: flex;
		flex-direction: row;
		align-items: center;
	}

	.between-style {
		display: flex;
		flex-direction: row;
		align-items: center;
		justify-content: space-between;
	}

	.view-width1 {
		width: 26vw;
	}

	.view-width2 {
		width: 12vw;
		display: flex;
		justify-content: center;
	}

	.view-width3 {
		width: 23vw;
		display: flex;
		justify-content: center;
	}

	.view-width4 {
		width: 17vw;
		display: flex;
		justify-content: center;
		align-items: center;
	}


	.view-first-trend {
		width: 100vw;
		height: 100vh;
		font-family: PingFangSC, PingFang SC;
		background: #FFFFFF;
		display: flex;
		flex-direction: column;
		overflow-y: hidden;

		.view-first-header {
			width: 100vw;
			display: flex;
			flex-direction: column;

			.view-title {
				height: 50rpx;
				margin-top: 118rpx;
				margin-bottom: 40rpx;
				font-weight: 500;
				font-size: 34rpx;
				color: #2C2E3A;
				line-height: 34rpx;

				image {
					width: 48rpx;
					height: 48rpx;
					margin: 0 16rpx;
				}
			}

			.view-biaoti {
				width: 100vw;
				height: 74rpx;
				padding: 0 28rpx;
				margin-top: 6rpx;
				background: linear-gradient(180deg, #FFF6E9 0%, #FFFFFF 100%);
				border-radius: 12rpx 12rpx 0rpx 0rpx;
				font-weight: 400;
				font-size: 24rpx;
				color: #ABABAB;
				line-height: 24rpx;

				.image-sort {
					width: 16rpx;
					height: 16rpx;
					margin-left: 4rpx;
				}
			}
		}

		.view-paging {
			flex: 1;
			width: 100vw;
			padding: 0 28rpx;

			.view-box {
				height: 126rpx;
				background: linear-gradient(180deg, #FFFFFF 0%, #FFFFFF 100%);
				border-bottom: 1rpx solid #D8D8D8;

				.view-tag {
					font-weight: 400;
					font-size: 28rpx;
					color: #2C2E3A;
					line-height: 28rpx;
					overflow: hidden;
					white-space: nowrap;
					text-overflow: ellipsis;
				}

				.view-chart {
					height: 60rpx;
				}

				.view-cjj {
					font-weight: 500;
					font-size: 28rpx;
					color: #FF5500;
					line-height: 28rpx;
				}

				.view-zdf {
					height: 44rpx;
					font-weight: 500;
					font-size: 24rpx;
					color: #FFFFFF;
					line-height: 24rpx;

				}
			}
		}

	}
</style>