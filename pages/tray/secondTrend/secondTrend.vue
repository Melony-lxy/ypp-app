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
		<z-paging class="view-body" ref="pagingSecondTrend" v-model="dataList" :default-page-no="0" :default-page-size="10" :fixed="false" @query="queryList">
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
			<view class="view-charts">
				<!-- <canvas canvas-id="kline_chart_9877" id="kline_chart_9877" @touchstart="touchstart" @touchmove="touchmove" @touchend="touchend" :style="{width: `${screenWidth}px`, height: `${190*1}px`}"></canvas> -->
				<!-- <canvas canvas-id="column_chart_1685" id="column_chart_1685" @touchstart="touchstart" @touchmove="touchmove" @touchend="touchend" :style="{width: `${screenWidth}px`, height: `${100*1}px`}"></canvas> -->
				<view class="view-kx">
					<qiun-data-charts type="candle" :opts="klineOpts" :chartData="klineData" :disableScroll="true" :ontouch="true" :onzoom="true" />
				</view>
				<!-- <view class="view-zhu">
					<qiun-data-charts type="column" :opts="volumeOpts" :chartData="volumeData" :disableScroll="true" :ontouch="true" :onzoom="true" />
				</view> -->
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
	import uCharts from '@/uni_modules/qiun-data-charts/js_sdk/u-charts/u-charts.js';
	const instance = getCurrentInstance();

	var uChartsInstance = {};

	const pagingSecondTrend = ref(null);
	const dataList = ref([1, 2, 3, 4, 5, 6, 7, 8, 9, 0]);
	const selectTab = ref(1);
	const pixelRatio = ref(1);
	const screenWidth = ref(375);


	// const klineChartRef = ref(null);
	// const volumeChartRef = ref(null);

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

	// K线数据
	const klineData = ref({
		categories: ["2022/1/24", "2022/1/25", "2022/1/28", "2022/1/29", "2022/1/30", "2022/1/31", "2022/2/1", "2022/2/4", "2022/2/5", "2022/2/6", "2022/2/7", "2022/2/8", "2022/2/18", "2022/2/19", "2022/2/20", "2022/2/21", "2022/2/22", "2022/2/25", "2022/2/26", "2022/2/27", "2022/2/28", "2022/3/1", "2022/3/4", "2022/3/5", "2022/3/6", "2022/3/7", "2022/3/8", "2022/3/11", "2022/3/12", "2022/3/13", "2022/3/14", "2022/3/15", "2022/3/18", "2022/3/19", "2022/3/20", "2022/3/21", "2022/3/22", "2022/3/25", "2022/3/26", "2022/3/27", "2022/3/28", "2022/3/29", "2022/4/1", "2022/4/2", "2022/4/3", "2022/4/8", "2022/4/9", "2022/4/10", "2022/4/11", "2022/4/12", "2022/4/15", "2022/4/16", "2022/4/17", "2022/4/18", "2022/4/19", "2022/4/22", "2022/4/23", "2022/4/24", "2022/4/25", "2022/4/26", "2022/5/2", "2022/5/3", "2022/5/6", "2022/5/7", "2022/5/8", "2022/5/9", "2022/5/10", "2022/5/13", "2022/5/14", "2022/5/15", "2022/5/16", "2022/5/17", "2022/5/20", "2022/5/21", "2022/5/22", "2022/5/23", "2022/5/24", "2022/5/27", "2022/5/28", "2022/5/29", "2022/5/30", "2022/5/31", "2022/6/3", "2022/6/4", "2022/6/5", "2022/6/6", "2022/6/7", "2022/6/13"],
		series: [{
			name: 'K线',
			data: [
				[2320.26, 2302.6, 2287.3, 2362.94],
				[2300, 2291.3, 2288.26, 2308.38],
				[2295.35, 2346.5, 2295.35, 2346.92],
				[2347.22, 2358.98, 2337.35, 2363.8],
				[2360.75, 2382.48, 2347.89, 2383.76],
				[2383.43, 2385.42, 2371.23, 2391.82],
				[2377.41, 2419.02, 2369.57, 2421.15],
				[2425.92, 2428.15, 2417.58, 2440.38],
				[2411, 2433.13, 2403.3, 2437.42],
				[2432.68, 2434.48, 2427.7, 2441.73],
				[2430.69, 2418.53, 2394.22, 2433.89],
				[2416.62, 2432.4, 2414.4, 2443.03],
				[2441.91, 2421.56, 2415.43, 2444.8],
				[2420.26, 2382.91, 2373.53, 2427.07],
				[2383.49, 2397.18, 2370.61, 2397.94],
				[2378.82, 2325.95, 2309.17, 2378.82],
				[2322.94, 2314.16, 2308.76, 2330.88],
				[2320.62, 2325.82, 2315.01, 2338.78],
				[2313.74, 2293.34, 2289.89, 2340.71],
				[2297.77, 2313.22, 2292.03, 2324.63],
				[2322.32, 2365.59, 2308.92, 2366.16],
				[2364.54, 2359.51, 2330.86, 2369.65],
				[2332.08, 2273.4, 2259.25, 2333.54],
				[2274.81, 2326.31, 2270.1, 2328.14],
				[2333.61, 2347.18, 2321.6, 2351.44],
				[2340.44, 2324.29, 2304.27, 2352.02],
				[2326.42, 2318.61, 2314.59, 2333.67],
				[2314.68, 2310.59, 2296.58, 2320.96],
				[2309.16, 2286.6, 2264.83, 2333.29],
				[2282.17, 2263.97, 2253.25, 2286.33],
				[2255.77, 2270.28, 2253.31, 2276.22],
				[2269.31, 2278.4, 2250, 2312.08],
				[2267.29, 2240.02, 2239.21, 2276.05],
				[2244.26, 2257.43, 2232.02, 2261.31],
				[2257.74, 2317.37, 2257.42, 2317.86],
				[2318.21, 2324.24, 2311.6, 2330.81],
				[2321.4, 2328.28, 2314.97, 2332],
				[2334.74, 2326.72, 2319.91, 2344.89],
				[2318.58, 2297.67, 2281.12, 2319.99],
				[2299.38, 2301.26, 2289, 2323.48],
				[2273.55, 2236.3, 2232.91, 2273.55],
				[2238.49, 2236.62, 2228.81, 2246.87],
				[2229.46, 2234.4, 2227.31, 2243.95],
				[2234.9, 2227.74, 2220.44, 2253.42],
				[2232.69, 2225.29, 2217.25, 2241.34],
				[2196.24, 2211.59, 2180.67, 2212.59],
				[2215.47, 2225.77, 2215.47, 2234.73],
				[2224.93, 2226.13, 2212.56, 2233.04],
				[2236.98, 2219.55, 2217.26, 2242.48],
				[2218.09, 2206.78, 2204.44, 2226.26],
				[2199.91, 2181.94, 2177.39, 2204.99],
				[2169.63, 2194.85, 2165.78, 2196.43],
				[2195.03, 2193.8, 2178.47, 2197.51],
				[2181.82, 2197.6, 2175.44, 2206.03],
				[2201.12, 2244.64, 2200.58, 2250.11],
				[2236.4, 2242.17, 2232.26, 2245.12],
				[2242.62, 2184.54, 2182.81, 2242.62],
				[2187.35, 2218.32, 2184.11, 2226.12],
				[2213.19, 2199.31, 2191.85, 2224.63],
				[2203.89, 2177.91, 2173.86, 2210.58],
				[2170.78, 2174.12, 2161.14, 2179.65],
				[2179.05, 2205.5, 2179.05, 2222.81],
				[2212.5, 2231.17, 2212.5, 2236.07],
				[2227.86, 2235.57, 2219.44, 2240.26],
				[2242.39, 2246.3, 2235.42, 2255.21],
				[2246.96, 2232.97, 2221.38, 2247.86],
				[2228.82, 2246.83, 2225.81, 2247.67],
				[2247.68, 2241.92, 2231.36, 2250.85],
				[2238.9, 2217.01, 2205.87, 2239.93],
				[2217.09, 2224.8, 2213.58, 2225.19],
				[2221.34, 2251.81, 2210.77, 2252.87],
				[2249.81, 2282.87, 2248.41, 2288.09],
				[2286.33, 2299.99, 2281.9, 2309.39],
				[2297.11, 2305.11, 2290.12, 2305.3],
				[2303.75, 2302.4, 2292.43, 2314.18],
				[2293.81, 2275.67, 2274.1, 2304.95],
				[2281.45, 2288.53, 2270.25, 2292.59],
				[2286.66, 2293.08, 2283.94, 2301.7],
				[2293.4, 2321.32, 2281.47, 2322.1],
				[2323.54, 2324.02, 2321.17, 2334.33],
				[2316.25, 2317.75, 2310.49, 2325.72],
				[2320.74, 2300.59, 2299.37, 2325.53],
				[2300.21, 2299.25, 2294.11, 2313.43],
				[2297.1, 2272.42, 2264.76, 2297.1],
				[2270.71, 2270.93, 2260.87, 2276.86],
				[2264.43, 2242.11, 2240.07, 2266.69],
				[2242.26, 2210.9, 2205.07, 2250.63],
				[2190.1, 2148.35, 2126.22, 2190.1]
			]
		}]
	});

	// 成交量数据
	const volumeData = ref({
		categories: ["2022/1/24", "2022/1/25", "2022/1/28", "2022/1/29", "2022/1/30", "2022/1/31", "2022/2/1", "2022/2/4", "2022/2/5", "2022/2/6", "2022/2/7", "2022/2/8", "2022/2/18", "2022/2/19", "2022/2/20", "2022/2/21", "2022/2/22", "2022/2/25", "2022/2/26", "2022/2/27", "2022/2/28", "2022/3/1", "2022/3/4", "2022/3/5", "2022/3/6", "2022/3/7", "2022/3/8", "2022/3/11", "2022/3/12", "2022/3/13", "2022/3/14", "2022/3/15", "2022/3/18", "2022/3/19", "2022/3/20", "2022/3/21", "2022/3/22", "2022/3/25", "2022/3/26", "2022/3/27", "2022/3/28", "2022/3/29", "2022/4/1", "2022/4/2", "2022/4/3", "2022/4/8", "2022/4/9", "2022/4/10", "2022/4/11", "2022/4/12", "2022/4/15", "2022/4/16", "2022/4/17", "2022/4/18", "2022/4/19", "2022/4/22", "2022/4/23", "2022/4/24", "2022/4/25", "2022/4/26", "2022/5/2", "2022/5/3", "2022/5/6", "2022/5/7", "2022/5/8", "2022/5/9", "2022/5/10", "2022/5/13", "2022/5/14", "2022/5/15", "2022/5/16", "2022/5/17", "2022/5/20", "2022/5/21", "2022/5/22", "2022/5/23", "2022/5/24", "2022/5/27", "2022/5/28", "2022/5/29", "2022/5/30", "2022/5/31", "2022/6/3", "2022/6/4", "2022/6/5", "2022/6/6", "2022/6/7", "2022/6/13"],
		series: [{
			name: "目标值",
			data: [
				2320.26,
				2300,
				2295.35,
				2347.22,
				2360.75,
				2383.43,
				2377.41,
				2425.92,
				2411,
				2432.68,
				2430.69,
				2416.62,
				2441.91,
				2420.26,
				2383.49,
				2378.82,
				2322.94,
				2320.62,
				2313.74,
				2297.77,
				2322.32,
				2364.54,
				2332.08,
				2274.81,
				2333.61,
				2340.44,
				2326.42,
				2314.68,
				2309.16,
				2282.17,
				2255.77,
				2269.31,
				2267.29,
				2244.26,
				2257.74,
				2318.21,
				2321.4,
				2334.74,
				2318.58,
				2299.38,
				2273.55,
				2238.49,
				2229.46,
				2234.9,
				2232.69,
				2196.24,
				2215.47,
				2224.93,
				2236.98,
				2218.09,
				2199.91,
				2169.63,
				2195.03,
				2181.82,
				2201.12,
				2236.4,
				2242.62,
				2187.35,
				2213.19,
				2203.89,
				2170.78,
				2179.05,
				2212.5,
				2227.86,
				2242.39,
				2246.96,
				2228.82,
				2247.68,
				2238.9,
				2217.09,
				2221.34,
				2249.81,
				2286.33,
				2297.11,
				2303.75,
				2293.81,
				2281.45,
				2286.66,
				2293.4,
				2323.54,
				2316.25,
				2320.74,
				2300.21,
				2297.1,
				2270.71,
				2264.43,
				2242.26,
				2190.1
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
				dashLength: 5,
				data: [{
						value: 2150,
						lineColor: "#f04864",
						showLabel: true
					},
					{
						value: 2350,
						lineColor: "#f04864",
						showLabel: true
					}
				]
			}
		},
	});
	const volumeOpts = reactive({
		color: ["#1890FF", "#91CB74", "#FAC858", "#EE6666", "#73C0DE", "#3CA272", "#FC8452", "#9A60B4", "#ea7ccc"],
		padding: [15, 0, 10, 0],
		onzoom: true,
		enableScroll: true,
		dataLabel: false,
		legend: {
			show: false
		},
		xAxis: {
			disabled: true,
			disableGrid: false,
			itemCount: 40,
			labelCount: 4,
			scrollShow: false,
			gridEval: 10
		},
		yAxis: {
			disableGrid: false,
			data: [{
				min: 0
			}]
		},
		extra: {
			column: {
				categoryGap: 2,
				activeBgColor: "#000000",
				activeBgOpacity: 0.08
			}
		},
	});
	// 初始化 K 线图
	// const initKLineChart = () => {
	// 	const ctx = uni.createCanvasContext('kline_chart_9877');
	// 	uChartsInstance['kline_chart_9877'] = new uCharts({
	// 		type: "candle",
	// 		width: screenWidth.value,
	// 		height: 190 * 1,
	// 		animation: true,
	// 		canvas2d: true,
	// 		context: ctx,
	// 		padding: [15, 0, 0, 0],
	// 		// onzoom: true,
	// 		touchMoveLimit: 10,
	// 		enableScroll: true,
	// 		enableMarkLine: true,
	// 		dataLabel: false,
	// 		xAxis: {
	// 			itemCount: 40,
	// 			labelCount: 4,
	// 			scrollShow: true,
	// 			disableGrid: false,
	// 			gridEval: 10
	// 		},
	// 		legend: {
	// 			show: false
	// 		},
	// 		yAxis: {
	// 			// disabled: true,
	// 			disableGrid: false,
	// 			splitNumber: 5,
	// 			format: 'yAxisDemo'
	// 		},
	// 		extra: {
	// 			candle: {
	// 				color: {
	// 					upLine: '#f04864',
	// 					upFill: '#f04864',
	// 					downLine: '#2fc25b',
	// 					downFill: '#2fc25b'
	// 				},
	// 				average: {
	// 					show: true,
	// 					name: ['MA5', 'MA10', 'MA30'],
	// 					day: [5, 10, 30],
	// 					color: ['#1890ff', '#2fc25b', '#f04864']
	// 				}

	// 			},
	// 			markLine: {
	// 				type: "dash",
	// 				dashLength: 5,
	// 				data: [{
	// 						value: 2150,
	// 						lineColor: "#f04864",
	// 						showLabel: true
	// 					},
	// 					{
	// 						value: 2350,
	// 						lineColor: "#f04864",
	// 						showLabel: true
	// 					}
	// 				]
	// 			}
	// 		},
	// 		...klineData.value
	// 	});

	// };

	// 初始化柱状图
	// const initBarChart = () => {
	// 	const ctx = uni.createCanvasContext('column_chart_1685');


	// 	uChartsInstance['column_chart_1685'] = new uCharts({
	// 		type: "column",
	// 		context: ctx,
	// 		width: screenWidth.value * 1,
	// 		height: 100 * 1,
	// 		animation: true,
	// 		color: ["#1890FF", "#91CB74", "#FAC858", "#EE6666", "#73C0DE", "#3CA272", "#FC8452", "#9A60B4", "#ea7ccc"],
	// 		padding: [15, 0, 10, 0],
	// 		// onzoom: true,
	// 		touchMoveLimit: 10,
	// 		enableScroll: true,
	// 		dataLabel: false,
	// 		legend: {
	// 			show: false
	// 		},
	// 		xAxis: {
	// 			disabled: true,
	// 			disableGrid: false,
	// 			itemCount: 40,
	// 			labelCount: 4,
	// 			scrollShow: true,
	// 			gridEval: 10
	// 		},
	// 		yAxis: {
	// 			disableGrid: false,
	// 			data: [{
	// 				min: 0
	// 			}]
	// 		},
	// 		extra: {
	// 			column: {
	// 				categoryGap: 2,
	// 				activeBgColor: "#000000",
	// 				activeBgOpacity: 0.08
	// 			}
	// 		},
	// 		...volumeData.value
	// 	});


	// };

	// const touchstart = (e) => {
	// 	// console.log("touchstart---e: " + JSON.stringify(e));
	// 	console.log("e.target.id: " + JSON.stringify(e.target.id));
	// 	uChartsInstance['kline_chart_9877'].scrollStart(e);
	// 	uChartsInstance['column_chart_1685'].scrollStart(e);
	// };
	// const touchmove = (e) => {
	// 	// console.log("touchmove---e: " + JSON.stringify(e));
	// 	console.log("e.target.id: " + JSON.stringify(e.target.id));
	// 	uChartsInstance['kline_chart_9877'].scroll(e);
	// 	uChartsInstance['column_chart_1685'].scroll(e);
	// };
	// const touchend = (e) => {
	// 	// console.log("touchend---e: " + JSON.stringify(e));
	// 	console.log("e.target.id: " + JSON.stringify(e.target.id));
	// 	uChartsInstance['kline_chart_9877'].scrollEnd(e);
	// 	uChartsInstance['kline_chart_9877'].touchLegend(e);
	// 	uChartsInstance['kline_chart_9877'].showToolTip(e);

	// 	uChartsInstance['column_chart_1685'].scrollEnd(e);
	// 	uChartsInstance['column_chart_1685'].touchLegend(e);
	// 	uChartsInstance['column_chart_1685'].showToolTip(e);
	// };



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

	onMounted(() => {
		// initKLineChart();
		// initBarChart();
	});
	onLoad(() => {
		uni.getSystemInfo({
			success: function(res) {
				console.log(res)
				pixelRatio.value = res.pixelRatio;
				screenWidth.value = res.screenWidth;

			}
		});


	})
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
				// height: 539rpx;
				// height: 1000rpx;
				// overflow-x: auto;
				// border: 1rpx solid;
				display: flex;
				flex-direction: column;

				.view-kx {
					height: 380rpx;
					width: 100vw;
					// overflow-x: auto;
					// border: 1rpx solid;
				}

				.view-zhu {
					height: 200rpx;
					width: 100vw;
					// overflow-x: auto;
					// border: 1rpx solid;
				}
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