<template>
	<view class="view-second-trend">
		<view class="view-first-header ">
			<view class="center-style view-title">
				<image src="/static/images/tray/back_image.png" @click="clickBack()"></image>
				{{productName}}
			</view>
			<view class="view-tab-box">
				<view class="tab-column" :class="spec===item.spec?'text-select':'text-unselect'" @click="checkSpec(item.spec)" v-for="(item,index) in specList">
					{{item.spec}}
					<view v-if="spec===item.spec" class="view-select-yellow"></view>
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
			<!-- <view class="view-body "> -->
			<view class="view-ms-tou">
				<view class="between-style text-grey">标准含义:{{tagName}}</view>
				<view class="between-style" style="margin-top: 10rpx;">
					<view class="between-style">
						<text :class="classBigMap[ifUp]">{{volumeLastest}}</text>
						<image v-if="ifUp !== 0" class="image-up" :src="`/static/images/price/priceTrend/${ifUp === 1 ? 'up' : 'down'}.png`"></image>
					</view>
					<text class="text-grey">交易中 {{tradeTime}}</text>
				</view>
				<view class="between-style" :class="classLittlegMap[ifUp]" style="margin-top: 12rpx;"> {{ ifUp === 1 ? '+':'' }}{{chgPrice}} {{ ifUp === 1 ? '+':'' }}{{chaPercentage}}%</view>
				<view class="view-gdksc">
					<view class="between-column-style">
						<view class="between-style">
							<text class="text-grey" style="margin-right: 14rpx;">最高</text>
							<text :class="classMiddleMap[ifUp]">{{highestDesc}}</text>
						</view>
						<view class="between-style">
							<text class="text-grey" style="margin-right: 14rpx;">最低</text>
							<text :class="classMiddleMap[ifUp]">{{lowestDesc}}</text>
						</view>
					</view>
					<view class="between-column-style">
						<view class="between-style">
							<text class="text-grey" style="margin-right: 14rpx;">今开</text>
							<text :class="classMiddleMap[ifUp]">{{openDesc}}</text>
						</view>
						<view class="between-style">
							<text class="text-grey" style="margin-right: 14rpx;">昨收</text>
							<text :class="classMiddleMap[ifUp]">{{closeDesc}}</text>
						</view>
					</view>
					<view class="between-column-style">
						<view class="center-style">
							<text class="text-grey" style="margin-right: 14rpx;">成交量</text>
							<text :class="classMiddleMap[ifUp]">{{volumeDesc}}张</text>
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
				<!-- <view class="tab-column" :class="selectTab===2?'text-select':'text-unselect'" @click="checkTab(2)">
					周K
					<view v-if="selectTab===2" class="view-select-yellow"></view>
				</view>
				<view class="tab-column" :class="selectTab===2?'text-select':'text-unselect'" @click="checkTab(2)">
					月K
					<view v-if="selectTab===2" class="view-select-yellow"></view>
				</view> -->
			</view>
			<view class="view-charts">
				<uc-charts :option="option" style="width: 100%; height: 100%;">
				</uc-charts>
			</view>
			<view class="view-nian-tou">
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
			</view>

			<view class="view-little-box center-style" v-for="(item,index) in dataList">
				<view class="view-blue between-style" :style="{background: index===0?'#E8F2F9':'#F6F8FC', borderRadius: index === 0 ? '12rpx 0 0 0' : '0'}" @click="clickJumpBuySell(item.purchase)">
					<view class="center-style" v-if="item.purchase">
						<text class="text-blue">{{item.purchase?.price}}</text>
						<text class="text-grey">/{{item.purchase?.unit}}</text>
					</view>
					<text class="text-black">{{item.purchase?.count}}{{item.purchase?.countUnit}}</text>
				</view>
				<view class="view-red between-style" :style="{background: index===0?'#FFEFF0':'#FFF9F9', borderRadius: index === 0 ? '0 12rpx 0 0' : '0'}" @click="clickJumpBuySell(item.sell)">
					<view class=" center-style" v-if="item.sell">
						<text class="text-red">{{item.sell?.price}}</text>
						<text class="text-grey">/{{item.sell?.unit}}</text>
					</view>
					<text class="text-black">{{item.sell?.count}}{{item.sell?.countUnit}}</text>
				</view>
			</view>
			<!-- </view> -->
		</z-paging>
		<view class="view-foot">
			<image class="image-button" src="/static/images/hotTopic/publish_buy.png" @click="clickPublish(16,'grail_purchase')"></image>
			<image class="image-button" src="/static/images/hotTopic/publish_sell.png" @click="clickPublish(8,'grail_sell')"></image>
		</view>
	</view>
</template>

<script setup>
	import { ref, reactive, onMounted } from 'vue';
	import { onLoad, onUnload } from "@dcloudio/uni-app";
	import customRefresher from '@/components/custom-refresher/custom-refresher.vue';
	import customNomore from '@/components/custom-nomore/custom-nomore.vue';
	import UcCharts from '@/components/uc-charts/uc-charts.vue';
	import { getClosedDayDetail, getCategory } from '@/api/information/publish.js';
	const pagingSecondTrend = ref(null);
	const dataList = ref([]);
	const selectTab = ref(1);

	const ifUp = ref(0);
	const tagName = ref('');
	const openDesc = ref('');
	const closeDesc = ref('');
	const lowestDesc = ref('');
	const highestDesc = ref('');
	const volumeDesc = ref('');
	const tradeTime = ref('');
	const volumeLastest = ref('');
	const chgPrice = ref('');
	const chaPercentage = ref('');
	const spec = ref('');
	const specList = ref([]);
	const banknoteType = ref(0);
	const consecutiveType = ref(1);
	const productName = ref('');
	const productCategoryType = ref('');
	const panPublishVo = ref(null);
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
	const classMiddleMap = {
		0: 'text-black',
		1: 'text-red',
		2: 'text-green'
	};

	const option = ref({});
	// 定义上涨和下跌的颜色
	const upColor = '#FF5500';
	const downColor = '#29C96E';
	const isCrossMode = ref(false);
	const startShu = ref(0);
	const endShu = ref(0);
	const shuJuList = ref([]);
	// 数据处理函数
	const splitData = (rawData) => {
		let categoryData = [];
		let values = [];
		let volumes = [];
		for (let i = 0; i < rawData.length; i++) {
			categoryData.push(rawData[i].splice(0, 1)[0]);
			values.push(rawData[i]);
			volumes.push([i, rawData[i][4], rawData[i][0] > rawData[i][1] ? 1 : -1]);
		}
		return {
			categoryData,
			values,
			volumes
		};
	}

	// 计算移动平均线
	const calculateMA = (dayCount, data) => {
		const result = [];
		for (let i = 0, len = data.values.length; i < len; i++) {
			if (i < dayCount) {
				result.push('-');
				continue;
			}
			let sum = 0;
			for (let j = 0; j < dayCount; j++) {
				sum += data.values[i - j][1];
			}
			result.push(+(sum / dayCount).toFixed(3));
		}
		return result;
	}

	const handleDataIndexChange = (dataIndex) => {
		// console.log('最终 dataIndex:', dataIndex);
		let obj = shuJuList.value[dataIndex];
		if (obj.f5 > 0) {
			ifUp.value = 1;
		} else if (obj.f5 < 0) {
			ifUp.value = 2;
		} else if (obj.f5 == 0) {
			ifUp.value = 0;
		};
		openDesc.value = obj.f1;
		closeDesc.value = obj.f2;
		lowestDesc.value = obj.f4;
		highestDesc.value = obj.f3;
		volumeDesc.value = obj.f7;
		tradeTime.value = obj.date;
		volumeLastest.value = obj.f0;
		chgPrice.value = obj.f6;
		chaPercentage.value = obj.f5;
	}


	const clickBack = () => {
		uni.navigateBack({
			delta: 1
		})
	}
	const checkSpec = (specVo) => {
		spec.value = specVo;
		pagingSecondTrend.value.reload();
	}
	const clickPublish = (orderType,productCategoryType) => {
		panPublishVo.value.productCategoryType=productCategoryType;
		console.log("panPublishVo.value: " + JSON.stringify(panPublishVo.value));
		let objVo = encodeURIComponent(JSON.stringify(panPublishVo.value))
		uni.navigateTo({
			url: `/pages/information/MyPublish/detail?orderType=${orderType}&panPublishVo=${objVo}`
		})
	}
	const clickJumpBuySell = (objVo) => {
		if (objVo == null) return;
		let grailPublishStatisticDTO = encodeURIComponent(JSON.stringify(objVo))
		uni.navigateTo({
			url: `/pages/tray/buySells/buySells?spec=${spec.value}&banknoteType=${banknoteType.value}&consecutiveType=${consecutiveType.value}&grailPublishStatisticDTO=${grailPublishStatisticDTO}&tagName=${tagName.value}&productCategoryType=${productCategoryType.value}`
		})
	}

	// 生成K线数据的函数
	const generateKLineData = () => {
		const dayKList = [];
		let basePrice = 68.00; // 基础价格

		// 获取当前日期
		const today = new Date();

		// 生成2000天的数据
		for (let i = 1999; i >= 0; i--) {
			// 计算日期
			const currentDate = new Date(today);
			currentDate.setDate(currentDate.getDate() - i);

			// 格式化日期 YYYY-MM-DD
			const date = currentDate.toISOString().split('T')[0];

			// 生成当天随机波动
			const randomChange = (Math.random() - 0.5) * 2; // 随机波动范围控制在 ±1 元
			const open = basePrice + randomChange;

			// 确保价格不会小于1元
			const safeOpen = Math.max(open, 1);

			// 生成高低价格（基于开盘价的随机波动）
			const high = safeOpen + Math.random() * 0.5;
			const low = safeOpen - Math.random() * 0.5;

			// 生成收盘价（在高低价之间）
			const close = low + Math.random() * (high - low);

			// 计算涨跌幅
			const priceChange = close - basePrice;
			const changePercent = (priceChange / basePrice) * 100;

			// 生成随机成交量（基于基础成交量的随机波动）
			const baseVolume = 15000;
			const volume = Math.floor(baseVolume + (Math.random() - 0.5) * 10000);

			// 计算成交额
			const turnover = volume * close;

			// 格式化时间 HH:mm:ss
			const timeStr = `${String(Math.floor(Math.random() * 24)).padStart(2, '0')}:${String(Math.floor(Math.random() * 60)).padStart(2, '0')}:${String(Math.floor(Math.random() * 60)).padStart(2, '0')}`;

			// 构建单天数据
			const dayData = {
				t0: `${date} ${timeStr}`, // 当日最新成交时间
				f0: Number(close.toFixed(2)), // 当日最新成交价
				date: date, // 日期
				f1: Number(safeOpen.toFixed(2)), // 今开
				f2: Number(basePrice.toFixed(2)), // 昨收
				f3: Number(high.toFixed(2)), // 最高成交价
				f4: Number(low.toFixed(2)), // 最低成交价
				f5: Number(changePercent.toFixed(2)), // 涨跌幅%
				f6: Number(priceChange.toFixed(2)), // 涨跌幅价格
				f7: volume, // 成交量
				f8: Math.floor(turnover), // 成交额
				f9: Number(close.toFixed(2)) // 今日收盘价
			};

			dayKList.push(dayData);

			// 更新基础价格为当天收盘价
			basePrice = close;
		}

		return dayKList;
	};

	const dealKlineOptions = (data) => {
		const processedData = splitData(data);
		option.value = {
			animation: true,
			legend: {
				bottom: 10,
				left: 'center',
				data: [{
					name: '成交量',
					icon: 'roundRect',
					itemStyle: {
						color: downColor,
						borderColor: upColor,
						borderWidth: 1
					}
				}, 'MA5', 'MA10', 'MA30']
			},
			tooltip: {
				showContent: false,
				show: false,
				trigger: 'axis',
				triggerOn: 'mousemove',
				axisPointer: {
					type: 'cross'
				},
				borderWidth: 1,
				borderColor: '#ccc',
				padding: 10,
				textStyle: {
					color: '#000'
				},
				position: (pos, params, el, elRect, size) => {

					console.log("params: " + JSON.stringify(params));

					// 判断是显示在左边还是右边
					const isLeft = pos[0] < size.viewSize[0] / 2;

					// 返回位置配置
					return {
						top: 10,
						[isLeft ? 'left' : 'right']: 30
					};
				},
				formatter: (params) => {
					console.log("params: " + JSON.stringify(params));
				}
			},
			axisPointer: {
				link: [{ xAxisIndex: 'all' }],
				label: {
					backgroundColor: '#777'
				}
			},
			toolbox: {
				feature: {
					dataZoom: {
						yAxisIndex: false
					},
					brush: {
						type: ['lineX', 'clear']
					}
				},
				show: false
			},
			brush: {
				xAxisIndex: 'all',
				brushLink: 'all',
				outOfBrush: {
					colorAlpha: 0.1
				}
			},
			visualMap: {
				show: false,
				seriesIndex: 4,
				dimension: 2,
				pieces: [{
						value: 1,
						color: downColor
					},
					{
						value: -1,
						color: upColor
					}
				]
			},
			grid: [{
					left: '2%',
					right: '2%',
					top: '5%',
					height: '50%'
				},
				{
					left: '2%',
					right: '2%',
					top: '60%',
					height: '20%'
				}
			],
			xAxis: [{
					type: 'category',
					data: processedData.categoryData,
					boundaryGap: false,
					axisLine: {
						onZero: false,
						lineStyle: {
							color: '#ABABAB'
						}
					},
					splitLine: { show: false },
					min: 'dataMin',
					max: 'dataMax',
					axisPointer: {
						z: 100
					},
					axisLabel: {
						color: '#ABABAB',
						fontSize: 12,
						fontWeight: 'normal'
					},
				},
				{
					type: 'category',
					gridIndex: 1,
					data: processedData.categoryData,
					boundaryGap: false,
					axisLine: { show: false },
					axisTick: { show: false },
					splitLine: { show: false },
					axisLabel: { show: false },
					min: 'dataMin',
					max: 'dataMax'
				}
			],
			yAxis: [{
					scale: true,
					splitArea: {
						show: true
					},
					axisLabel: {
						inside: true,
						margin: 4,
						color: '#ABABAB',
						fontSize: 12,
						fontWeight: 'normal'
					}
				},
				{
					scale: true,
					gridIndex: 1,
					splitNumber: 2,
					axisLabel: { show: false },
					axisLine: { show: false },
					axisTick: { show: false },
					splitLine: { show: false }
				}
			],
			dataZoom: [{
				type: 'inside',
				xAxisIndex: [0, 1],
				start: 98,
				end: 100,
				disabled: false
			}, ],
			series: [{
					name: '交易盘',
					type: 'candlestick',
					data: processedData.values,
					itemStyle: {
						color: upColor,
						color0: downColor,
						borderColor: undefined,
						borderColor0: undefined
					}
				},
				{
					name: 'MA5',
					type: 'line',
					data: calculateMA(5, processedData),
					smooth: true,
					showSymbol: false,
					lineStyle: {
						opacity: 0.5,
						width: 1
					}
				},
				{
					name: 'MA10',
					type: 'line',
					data: calculateMA(10, processedData),
					smooth: true,
					showSymbol: false,
					lineStyle: {
						opacity: 0.5,
						width: 1
					}
				},
				{
					name: 'MA30',
					type: 'line',
					data: calculateMA(30, processedData),
					smooth: true,
					showSymbol: false,
					lineStyle: {
						opacity: 0.5,
						width: 1
					}
				},
				{
					name: '成交量',
					type: 'bar',
					xAxisIndex: 1,
					yAxisIndex: 1,
					data: processedData.volumes,
				}
			]
		};
	}

	const queryList = (a, b) => {
		// let purchaseTempList = [];
		// let sellTempList = [];
		// let vo = {
		// 	"price": 68,
		// 	"priceUnit": "/张",
		// 	"count": 9980,
		// 	"countUnit": "万张"
		// };

		// for (let i = 0; i < 10; i++) {
		// 	purchaseTempList.push({
		// 		"price": +(vo.price - i * 0.2).toFixed(1), // 每次降0.2元
		// 		"priceUnit": "/张",
		// 		"count": Math.floor(Math.random() * 5000 + 8000), // 8000-13000随机
		// 		"countUnit": "万张"
		// 	});
		// }

		// // 生成卖出列表（价格从低到高）
		// for (let i = 0; i < 15; i++) {
		// 	sellTempList.push({
		// 		"price": +(vo.price + i * 0.2).toFixed(1), // 每次涨0.2元
		// 		"priceUnit": "/张",
		// 		"count": Math.floor(Math.random() * 5000 + 8000), // 8000-13000随机
		// 		"countUnit": "万张"
		// 	});
		// }
		// let res = {
		// 	"code": 0,
		// 	"msg": "success",
		// 	"data": {
		// 		"productCategoryId": "GC001",
		// 		"consecutiveType": "consecutive",
		// 		"productCategoryType": "grail_sell",
		// 		"tagName": "龙年纪念币",
		// 		"spec": "普制币",
		// 		"desc": "2024年贺岁龙年纪念币",
		// 		"specList": [{
		// 				specId: "S001",
		// 				spec: "30克银币",
		// 				desc: "含纯银30克，直径40毫米，精制币",
		// 				price: 520
		// 			},
		// 			{
		// 				specId: "S002",
		// 				spec: "150克银币",
		// 				desc: "含纯银150克，直径70毫米，精制币",
		// 				price: 2600
		// 			},
		// 			{
		// 				specId: "S003",
		// 				spec: "8克金币",
		// 				desc: "含纯金8克，直径22毫米，精制币",
		// 				price: 4200
		// 			},
		// 			{
		// 				specId: "S004",
		// 				spec: "3克金币",
		// 				desc: "含纯金3克，直径18毫米，精制币",
		// 				price: 1680
		// 			}
		// 		],
		// 		"dayK": {
		// 			"t0": "2024-04-09 16:20:22",
		// 			"f0": 68.00,
		// 			"date": "2024-04-09",
		// 			"f1": 67.50,
		// 			"f2": 67.00,
		// 			"f3": 68.50,
		// 			"f4": 67.00,
		// 			"f5": 1.49,
		// 			"f6": 1.00,
		// 			"f7": 15000,
		// 			"f8": 1020000,
		// 			"f9": 68.00
		// 		},
		// 		"dayKList": generateKLineData(),
		// 		"purchaseList": purchaseTempList,
		// 		"sellList": sellTempList
		// 	}
		// };

		// let obj = res.data;
		// if (obj.dayK.f5 > 0) {
		// 	ifUp.value = 1;
		// } else if (obj.dayK.f5 < 0) {
		// 	ifUp.value = 2;
		// } else if (obj.dayK.f5 == 0) {
		// 	ifUp.value = 0;
		// };
		// productCategoryType.value = obj.productCategoryType;
		// openDesc.value = obj.dayK.f1;
		// closeDesc.value = obj.dayK.f2;
		// lowestDesc.value = obj.dayK.f4;
		// highestDesc.value = obj.dayK.f3;
		// volumeDesc.value = obj.dayK.f7;
		// tradeTime.value = obj.dayK.date;
		// volumeLastest.value = obj.dayK.f0;
		// chgPrice.value = obj.dayK.f6;
		// chaPercentage.value = obj.dayK.f5;
		// specList.value = obj.specList;


		// const maxLength = Math.max(obj.purchaseList.length, obj.sellList.length);
		// const mergedList = [];
		// for (let i = 0; i < maxLength; i++) {
		// 	const item = {
		// 		index: i,
		// 		purchase: obj.purchaseList[i] || null,
		// 		sell: obj.sellList[i] || null,
		// 		hasBoth: Boolean(obj.purchaseList[i] && obj.sellList[i])
		// 	};
		// 	mergedList.push(item);
		// }
		// console.log("mergedList: " + JSON.stringify(mergedList));



		// let tempDataList = [];
		// res.data.dayKList.forEach(p => {
		// 	tempDataList.push([p.date, p.f1, p.f2, p.f4, p.f3, p.f9]);
		// });
		// shuJuList.value = res.data.dayKList;
		// dealKlineOptions(tempDataList);
		// pagingSecondTrend.value.completeByNoMore(mergedList, true);



		getClosedDayDetail({
			type: banknoteType.value,
			consecutiveType: consecutiveType.value,
			spec: spec.value,
			tagName: tagName.value
		}).then(res => {
			if (res.code == 200) {
				let obj = res.data;
				if (obj.dayK.f5 > 0) {
					ifUp.value = 1;
				} else if (obj.dayK.f5 < 0) {
					ifUp.value = 2;
				} else if (obj.dayK.f5 == 0) {
					ifUp.value = 0;
				};
				productCategoryType.value = obj.productCategoryType;;
				openDesc.value = obj.dayK.f1;
				closeDesc.value = obj.dayK.f2;
				lowestDesc.value = obj.dayK.f4;
				highestDesc.value = obj.dayK.f3;
				volumeDesc.value = obj.dayK.f7;
				tradeTime.value = obj.dayK.date;
				volumeLastest.value = obj.dayK.f0;
				chgPrice.value = obj.dayK.f6;
				chaPercentage.value = obj.dayK.f5;
				specList.value = obj.specList;

				panPublishVo.value = {
					productCategoryId: obj.productCategoryId,
					consecutiveType: obj.consecutiveType,
					tagName: obj.tagName,
					spec: obj.spec,
					desc: obj.desc,
					productCategoryType: '',
					issuePrice: obj.issuePrice
				};
				

				const maxLength = Math.max(obj.purchaseList.length, obj.sellList.length);
				const mergedList = [];
				for (let i = 0; i < maxLength; i++) {
					const item = {
						index: i,
						purchase: obj.purchaseList[i] || null,
						sell: obj.sellList[i] || null,
						hasBoth: Boolean(obj.purchaseList[i] && obj.sellList[i])
					};
					mergedList.push(item);
				}
				console.log("mergedList: " + JSON.stringify(mergedList));



				let tempDataList = [];
				obj.dayKList.forEach(p => {
					tempDataList.push([p.date, p.f1, p.f2, p.f4, p.f3, p.f9]);
				});
				shuJuList.value = obj.dayKList;
				dealKlineOptions(tempDataList);
				pagingSecondTrend.value.completeByNoMore(mergedList, true);
			}
		}).catch(res => {
			pagingSecondTrend.value.complete(false);
		})
	}

	onMounted(() => {
		// queryList();
	})
	onLoad((options) => {
		spec.value = options.spec || '';
		banknoteType.value = options.banknoteType || '';
		consecutiveType.value = Number(options.consecutiveType||'');
		productName.value = options.productName || '';
		tagName.value = options.tagName || '';
		// getCategory({
		// 	type: banknoteType.value,
		// 	consecutiveType: consecutiveType.value
		// }).then(res => {
		// 	specList.value = res.data.specList;
		// });
		// specList.value = [{
		// 		specId: "S001",
		// 		spec: "30克银币",
		// 		desc: "含纯银30克，直径40毫米，精制币",
		// 		price: 520
		// 	},
		// 	{
		// 		specId: "S002",
		// 		spec: "150克银币",
		// 		desc: "含纯银150克，直径70毫米，精制币",
		// 		price: 2600
		// 	},
		// 	{
		// 		specId: "S003",
		// 		spec: "8克金币",
		// 		desc: "含纯金8克，直径22毫米，精制币",
		// 		price: 4200
		// 	},
		// 	{
		// 		specId: "S004",
		// 		spec: "3克金币",
		// 		desc: "含纯金3克，直径18毫米，精制币",
		// 		price: 1680
		// 	}
		// ];
		uni.$on('getDataIndex', handleDataIndexChange)
	});
	onUnload(() => {
		uni.$off('getDataIndex', handleDataIndexChange)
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
					// width: 70rpx;
					height: 48rpx;
					margin-right: 30rpx;
					align-items: center;
					justify-content: space-between;
					// border: 1rpx solid;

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
			position: relative;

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
				height: 600rpx;
				display: flex;
				flex-direction: column;

			}

			.view-nian-tou {
				position: sticky;
				top: 0;
				// padding-bottom: 10rpx;
				background: #FFFFFF;
				display: flex;
				flex-direction: column;
				// border: 1rpx solid;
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