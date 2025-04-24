<template>
	<view class="view-second-trend">
		<view class="view-first-header ">
			<view class="center-style view-title">
				<image src="/static/images/tray/back_image.png" @click="clickBack()"></image>
				2024龙年贺岁纪念钞
			</view>
			<view class="view-tab-box">
				<view class="tab-column" :class="selectTab===1?'text-select':'text-unselect'" @click="checkTab(1)">
					标准
					<view v-if="selectTab===1" class="view-select-yellow"></view>
				</view>
				<view class="tab-column" :class="selectTab===2?'text-select':'text-unselect'" @click="checkTab(2)">
					尾8
					<view v-if="selectTab===2" class="view-select-yellow"></view>
				</view>
			</view>
		</view>
		<z-paging class="view-body" ref="pagingSecondTrend" v-model="dataList" :default-page-no="0" :default-page-size="10" :fixed="false" @query="queryList" @scroll="scrollMethod">
			<template #refresher="{ refresherStatus }">
				<customRefresher :status="refresherStatus" />
			</template>
			<template #loadingMoreNoMore>
				<customNomore />
			</template>
			<view class="view-ms-tou">
				<view class="between-style text-grey">标准含义:尾4十配一</view>
				<view class="between-style" style="margin-top: 10rpx;">
					<view class="between-style">
						<text :class="classBigMap[ifUp]">68.00</text>
						<image v-if="ifUp !== 0" class="image-up" :src="`/static/images/price/priceTrend/${ifUp === 1 ? 'up' : 'down'}.png`"></image>
					</view>
					<text class="text-grey">交易中 04/09/16:20:22</text>
				</view>
				<view class="between-style" :class="classLittlegMap[ifUp]" style="margin-top: 12rpx;"> {{ ifUp === 2 ? '-' : '+' }}5.00 {{ ifUp === 2 ? '-' : '+' }}20.50%</view>
				<view class="view-gdksc">
					<view class="between-column-style">
						<view class="between-style">
							<text class="text-grey" style="margin-right: 14rpx;">最高</text>
							<text class="text-red">989000.00</text>
						</view>
						<view class="between-style">
							<text class="text-grey" style="margin-right: 14rpx;">最低</text>
							<text class="text-green">989.00</text>
						</view>
					</view>
					<view class="between-column-style">
						<view class="between-style">
							<text class="text-grey" style="margin-right: 14rpx;">今开</text>
							<text class="text-green">9890.00</text>
						</view>
						<view class="between-style">
							<text class="text-grey" style="margin-right: 14rpx;">昨收</text>
							<text class="text-black">989000.00</text>
						</view>
					</view>
					<view class="between-column-style">
						<view class="center-style">
							<text class="text-grey" style="margin-right: 14rpx;">成交量</text>
							<text class="text-black">1.5万张</text>
						</view>
					</view>
				</view>
			</view>
			<view style="width: 100vw; height: 20rpx; background: #F8F8F8;"></view>
			<view class="view-tab-little-box">
				<view class="tab-column text-unselect">
					分时
				</view>
				<view class="tab-column" :class="selectTab===1?'text-select':'text-unselect'" @click="checkTab(1)">
					日K
					<view v-if="selectTab===1" class="view-select-yellow"></view>
				</view>
				<view class="tab-column" :class="selectTab===2?'text-select':'text-unselect'" @click="checkTab(2)">
					周K
					<view v-if="selectTab===2" class="view-select-yellow"></view>
				</view>
				<view class="tab-column" :class="selectTab===2?'text-select':'text-unselect'" @click="checkTab(2)">
					月K
					<view v-if="selectTab===2" class="view-select-yellow"></view>
				</view>
			</view>
			<!-- <view class="view-charts">
				<view class="view-kx">
					<qiun-data-charts type="candle" :opts="klineOpts" :chartData="klineData" :disableScroll="true" :ontouch="true" :onzoom="true" />
				</view>
			</view> -->
			<!-- <view style="display: flex; width: 100vw; border: 1rpx solid; position: relative;"> -->
			<!-- </view> -->
			<view class="view-charts" id="view-charts">
				<web-view src="/static/html/kLine.html" :webview-styles="webviewStyles"></web-view>
			</view>
			<view class="between-style view-cs-qg">
				<view>求购</view>
				<view>出售</view>
			</view>
			<view class="center-style view-cs-qg-rate">
				<view>20.00%</view>
				<view class="center-style" style="flex: 1; margin: 0 4rpx;">
					<view class="line-blue" style="width: 20%;"></view>
					<view class="line-red" style="width: 80%;"></view>
				</view>
				<view>80.00%</view>
			</view>
			<view class="view-little-box center-style" v-for="(item,index) in dataList">
				<view class="view-blue between-style" :style="{background: index===0?'#E8F2F9':'#F6F8FC', borderRadius: index === 0 ? '12rpx 0 0 0' : '0'}" @click="clickJumpBuySell">
					<view class="center-style">
						<text class="text-blue">68.8 </text>
						<text class="text-grey"> /张</text>
					</view>
					<text class="text-black">9000张</text>
				</view>
				<view class="view-red between-style" :style="{background: index===0?'#FFEFF0':'#FFF9F9', borderRadius: index === 0 ? '0 12rpx 0 0' : '0'}" @click="clickJumpBuySell">
					<view class=" center-style">
						<text class="text-red">68.8</text>
						<text class="text-grey">/张</text>
					</view>
					<text class="text-black">2.6万张</text>
				</view>
			</view>
		</z-paging>
		<view class="view-foot">
			<image class="image-button" src="/static/images/hotTopic/publish_buy.png"></image>
			<image class="image-button" src="/static/images/hotTopic/publish_sell.png"></image>
		</view>
	</view>
</template>

<script setup>
	import { ref, reactive, onMounted, getCurrentInstance } from 'vue';
	import { onLoad } from "@dcloudio/uni-app";
	import customRefresher from '@/components/custom-refresher/custom-refresher.vue';
	import customNomore from '@/components/custom-nomore/custom-nomore.vue';
	const instance = getCurrentInstance();
	const pagingSecondTrend = ref(null);
	const dataList = ref([1, 2, 3, 4, 5, 6, 7, 8, 9, 0]);
	const selectTab = ref(1);



	const ifUp = ref(1);
	const classBigMap = {
		0: 'text-big-black',
		1: 'text-big-red',
		2: 'text-big-green'
	};
	const classLittlegMap = {
		0: 'text-little-black',
		1: 'text-little-red',
		2: 'text-little-green'
	};
	const webviewStyles = reactive({
		height: '300px',
		top: 0,
		width: '100%'
	});

	const scrollMethod = (e) => {
		// console.log("e: " + JSON.stringify(e));
		// console.log("e.detail.scrollTop: " + JSON.stringify(e.detail.scrollTop));
		// webviewStyles.top = webviewStyles.top - e.detail.scrollTop;

		const query = uni.createSelectorQuery().in(instance.proxy);
		query
			.select("#view-charts")
			.boundingClientRect((data) => {
				console.log("得到布局位置信息" + JSON.stringify(data));
				console.log("节点离页面顶部的距离为" + data.top);
				webviewStyles.top = data.top;
			})
			.exec();
	}

	// K线数据
	const klineData = ref({
		categories: ["2022/1/24", "2022/1/25", "2022/1/28"],
		series: [{
			name: 'K线',
			data: [
				[2320.26, 2302.6, 2287.3, 2362.94],
				[2300, 2291.3, 2288.26, 2308.38],
				[2295.35, 2346.5, 2295.35, 2346.92]

			]
		}]
	});

	const klineOpts = reactive({
		padding: [15, 0, 0, 0],
		onzoom: true,
		enableScroll: true,
		enableMarkLine: true,
		dataLabel: false,
		xAxis: {
			itemCount: 30,
			labelCount: 4,
			scrollShow: false,
			disableGrid: false,
			gridEval: 10
		},
		legend: {
			show: false
		},
		yAxis: {
			// disabled: true,
			disableGrid: false,
			splitNumber: 5,
			format: 'yAxisDemo'
		},
		extra: {
			candle: {
				color: {
					upLine: '#f04864',
					upFill: '#f04864',
					downLine: '#2fc25b',
					downFill: '#2fc25b'
				},
				average: {
					show: true,
					name: ['MA5', 'MA10', 'MA30'],
					day: [5, 10, 30],
					color: ['#1890ff', '#2fc25b', '#f04864']
				}

			},
			markLine: {
				type: "dash",
				dashLength: 5
			}
		},
	});






	const clickBack = () => {
		uni.navigateBack({
			delta: 1
		})
	}
	const clickJumpBuySell = () => {
		uni.navigateTo({
			url: '/pages/tray/buySells/buySells'
		})
	}

	const queryList = (pageNo, pageSize) => {
		pagingSecondTrend.value.completeByNoMore([1, 2, 3, 4, 5, 6, 7, 8, 9, 0], false);
	}


	onLoad(() => {

	});
	onMounted(() => {
		const query = uni.createSelectorQuery().in(instance.proxy);
		query
			.select("#view-charts")
			.boundingClientRect((data) => {
				console.log("得到布局位置信息" + JSON.stringify(data));
				console.log("节点离页面顶部的距离为" + data.top);
				webviewStyles.top = data.top;
			})
			.exec();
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

	.between-column-style {
		display: flex;
		flex-direction: column;
		align-items: space-between;
		justify-content: center;
	}



	.view-second-trend {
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

		.view-body {
			width: 100vw;
			flex: 1;
			overflow-y: hidden;

			.view-ms-tou {
				display: flex;
				flex-direction: column;
				// border: 1rpx solid;
				padding: 0 28rpx;
				margin-top: 16rpx;

				.text-little-red {
					font-weight: 400;
					font-size: 24rpx;
					color: #FB3520;
					line-height: 24rpx;
				}

				.text-big-red {
					font-weight: 600;
					font-size: 48rpx;
					color: #FF5500;
					line-height: 48rpx;
				}

				.text-little-green {
					font-weight: 400;
					font-size: 24rpx;
					color: #29C96E;
					line-height: 24rpx;
				}

				.text-big-green {
					font-weight: 600;
					font-size: 48rpx;
					color: #29C96E;
					line-height: 48rpx;
				}

				.text-grey {
					font-weight: 400;
					font-size: 24rpx;
					color: #ABABAB;
					line-height: 24rpx;
				}

				.text-little-black {
					font-weight: 400;
					font-size: 24rpx;
					color: #2C2E3A;
					line-height: 24rpx;
				}

				.text-big-black {
					font-weight: 600;
					font-size: 48rpx;
					color: #656565;
					line-height: 48rpx;
				}

				.image-up {
					width: 20rpx;
					height: 30rpx;
					margin-left: 6rpx;
				}
			}

			.view-gdksc {
				display: flex;
				align-items: flex-start;
				gap: 24rpx;
				margin: 20rpx 0 28rpx;
			}

			.view-tab-little-box {
				display: flex;
				flex-direction: row;
				align-items: center;
				padding-left: 30rpx;
				padding-top: 20rpx;


				.tab-column {
					display: flex;
					flex-direction: column;
					width: 70rpx;
					height: 48rpx;
					margin-right: 60rpx;
					align-items: center;
					justify-content: space-between;

					.view-select-yellow {
						width: 40rpx;
						height: 6rpx;
						background: linear-gradient(270deg, #FFF8DF 0%, #FFC400 100%);
						border-radius: 3rpx;
					}
				}

				.text-select {
					font-weight: 600;
					font-size: 28rpx;
					color: #2C2E3A;
					line-height: 28rpx;
				}

				.text-unselect {
					font-weight: 400;
					font-size: 28rpx;
					color: #ABABAB;
					line-height: 28rpx;
				}

			}

			.view-charts {
				width: 100vw;
				height: 300px;
				display: flex;
				flex-direction: column;

				// .view-kx {
				// 	height: 380rpx;
				// 	width: 100vw;
				// }

				// .view-zhu {
				// 	height: 200rpx;
				// 	width: 100vw;
				// }
			}

			.view-cs-qg {
				font-weight: 600;
				font-size: 28rpx;
				color: #2C2E3A;
				line-height: 28rpx;
				margin: 48rpx 28rpx 0;
			}

			.view-cs-qg-rate {
				font-weight: 600;
				font-size: 24rpx;
				line-height: 24rpx;
				margin: 24rpx 28rpx 20rpx;

				.line-blue {
					height: 8rpx;
					background: #00B0F9;
					border-radius: 2rpx;
				}

				.line-red {
					height: 8rpx;
					background: #FF5500;
					border-radius: 2rpx;
					margin-left: 4rpx;
				}
			}

			.view-little-box {
				height: 70rpx;
				margin: 0 28rpx;
				overflow: hidden;

				.view-blue {
					width: 50%;
					height: 100%;

					padding: 0 16rpx;
				}

				.view-red {
					width: 50%;
					height: 100%;
					background: #FFEFF0;
					padding: 0 16rpx;

				}

				.text-red {
					font-weight: 600;
					font-size: 28rpx;
					color: #FF5500;
					line-height: 28rpx;
				}

				.text-blue {
					font-weight: 600;
					font-size: 28rpx;
					color: #00B0F9;
					line-height: 28rpx;
				}

				.text-grey {
					font-weight: 400;
					font-size: 24rpx;
					color: #ABABAB;
					line-height: 24rpx;
				}

				.text-black {
					font-weight: 500;
					font-size: 24rpx;
					color: #2C2E3A;
					line-height: 24rpx;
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