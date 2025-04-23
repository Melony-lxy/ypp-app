<template>
	<view class="view-first-trend">
		<view class="view-first-header ">
			<view class="center-style view-title">
				<image src="/static/images/tray/back_image.png" @click="clickBack()"></image>
				2024龙年贺岁纪念钞
			</view>
			<view class="view-tab-box">
				<view class="tab-column" :class="selectTab===1?'text-select':'text-unselect'" @click="checkTab(1)">
					散钞
					<view v-if="selectTab===1" class="view-select-yellow"></view>
				</view>
				<view class="tab-column" :class="selectTab===2?'text-select':'text-unselect'" @click="checkTab(2)">
					标十
					<view v-if="selectTab===2" class="view-select-yellow"></view>
				</view>
				<view class="tab-column" :class="selectTab===3?'text-select':'text-unselect'" @click="checkTab(3)">
					标百
					<view v-if="selectTab===3" class="view-select-yellow"></view>
				</view>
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
			<view class="view-box between-style" v-for="(item,index) in dataList" @click="clickJump()">
				<view class="view-tag view-width1">{{index % 2 === 0 ?'如意号(无1347)':'如意号(无1347)igaskgklgnkn'}}</view>
				<view class="view-chart view-width2">
					<qiun-data-charts type="line" :opts="item.opts" :chartData="item.chartData" />
				</view>
				<view class="view-cjj view-width3" :style="{ color: index % 2 === 0 ? '#29C96E' : '#FF5500' }">120.00</view>
				<view class="view-zdf view-width4" :style="{ backgroundColor: index % 2 === 0 ? '#29C96E' : '#FF5500' }">+20.50%</view>
			</view>
		</z-paging>
	</view>
</template>

<script setup>
	import { ref } from 'vue';
	import { onLoad } from "@dcloudio/uni-app";
	import customRefresher from '@/components/custom-refresher/custom-refresher.vue';
	import customNomore from '@/components/custom-nomore/custom-nomore.vue';
	const selectTab = ref(1);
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
		let res = {
			"code": 200,
			"message": "success",
			"data": {
				"list": [{
						"name": "带4",
						"price": 68.00,
						"changePercent": 20.50,
						"trend": "up",
						"trendColor": "#FF5500",
						"timeList": ["09:30", "10:00", "10:30", "11:00", "11:30", "13:30", "14:00", "14:30", "15:00"],
						"priceList": [65.00, 66.20, 67.50, 66.80, 67.90, 68.50, 67.80, 68.20, 68.00]
					},
					{
						"name": "无4",
						"price": 88.00,
						"changePercent": -0.98,
						"trend": "down",
						"trendColor": "#29C96E",
						"timeList": ["09:30", "10:00", "10:30", "11:00", "11:30", "13:30", "14:00", "14:30", "15:00"],
						"priceList": [89.00, 88.80, 88.50, 88.20, 87.90, 88.10, 88.30, 88.10, 88.00]
					},
					{
						"name": "无34",
						"price": 120.00,
						"changePercent": -20.50,
						"trend": "down",
						"trendColor": "#FF5500",
						"timeList": ["09:30", "10:00", "10:30", "11:00", "11:30", "13:30", "14:00", "14:30", "15:00"],
						"priceList": [125.00, 123.50, 122.00, 121.50, 120.80, 120.50, 120.20, 120.10, 120.00]
					},
					{
						"name": "无34",
						"price": 120.00,
						"changePercent": -20.50,
						"trend": "down",
						"trendColor": "#29C96E",
						"timeList": ["09:30", "10:00", "10:30", "11:00", "11:30", "13:30", "14:00", "14:30", "15:00"],
						"priceList": [125.00, 123.50, 122.00, 121.50, 120.80, 120.50, 120.20, 120.10, 120.00]
					},
					{
						"name": "无34",
						"price": 120.00,
						"changePercent": -20.50,
						"trend": "down",
						"trendColor": "#FF5500",
						"timeList": ["09:30", "10:00", "10:30", "11:00", "11:30", "13:30", "14:00", "14:30", "15:00"],
						"priceList": [125.00, 123.50, 122.00, 121.50, 120.80, 120.50, 120.20, 120.10, 120.00]
					},
					{
						"name": "无34",
						"price": 120.00,
						"changePercent": -20.50,
						"trend": "down",
						"trendColor": "#29C96E",
						"timeList": ["09:30", "10:00", "10:30", "11:00", "11:30", "13:30", "14:00", "14:30", "15:00"],
						"priceList": [125.00, 123.50, 122.00, 121.50, 120.80, 120.50, 120.20, 120.10, 120.00]
					},
					{
						"name": "无34",
						"price": 120.00,
						"changePercent": -20.50,
						"trend": "down",
						"trendColor": "#29C96E",
						"timeList": ["09:30", "10:00", "10:30", "11:00", "11:30", "13:30", "14:00", "14:30", "15:00"],
						"priceList": [125.00, 123.50, 122.00, 121.50, 120.80, 120.50, 120.20, 120.10, 120.00]
					}
				]
			}
		};
		let tempList = res.data.list;
		tempList.forEach(p => {
			let charDataTemp = {
				categories: p.timeList,
				series: [{
					name: "",
					data: p.priceList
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
		pagingFirstTrend.value.completeByNoMore([...tempList, ...tempList, ...tempList], false);
	}

	const clickJump = () => {
		uni.navigateTo({
			url: '/pages/tray/secondTrend/secondTrend'
		})
	}
	const checkTab = (selectTabVo) => {
		selectTab.value = selectTabVo;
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
	}
	onLoad(() => {

	});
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

		.view-first-header {
			width: 100vw;
			display: flex;
			flex-direction: column;

			.view-title {
				height: 50rpx;
				margin-top: 118rpx;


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

			.view-tab-box {
				height: 50rpx;
				margin-left: 28rpx;
				margin-top: 40rpx;
				display: flex;
				flex-direction: row;
				align-items: center;

				.tab-column {
					display: flex;
					flex-direction: column;
					width: 70rpx;
					height: 48rpx;
					margin-right: 60rpx;
					align-items: center;
					justify-content: space-between;

					.view-select-yellow {
						width: 52rpx;
						height: 8rpx;
						background: linear-gradient(270deg, #FFF8DF 0%, #FFC400 100%);
						border-radius: 4rpx;
						flex-grow: 0;
						flex-shrink: 0;
					}

					.text-select {
						font-weight: 600;
						font-size: 32rpx;
						color: #2C2E3A;
						line-height: 32rpx;
					}

					.text-unselect {
						font-weight: 400;
						font-size: 28rpx;
						color: #ABABAB;
						line-height: 28rpx;
					}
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