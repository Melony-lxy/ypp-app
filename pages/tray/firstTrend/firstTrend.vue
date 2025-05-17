<template>
	<view class="view-first-trend">
		<view class="view-first-header ">
			<view class="center-style view-title">
				<image src="/static/images/tray/back_image.png" @click="clickBack()"></image>
				{{productName}}
			</view>
			<view class="view-tab-box">
				<view class="tab-column" :class="consecutiveType===1?'text-select':'text-unselect'" @click="checkTab(1)">
					散钞
					<view v-if="consecutiveType===1" class="view-select-yellow"></view>
				</view>
				<view class="tab-column" :class="consecutiveType===2?'text-select':'text-unselect'" @click="checkTab(2)">
					标十
					<view v-if="consecutiveType===2" class="view-select-yellow"></view>
				</view>
				<view class="tab-column" :class="consecutiveType===3?'text-select':'text-unselect'" @click="checkTab(3)">
					标百
					<view v-if="consecutiveType===3" class="view-select-yellow"></view>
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
	import { getClosedDay } from '@/api/publish/publish.js';
	const pagingFirstTrend = ref(null);
	const dataList = ref([]);
	const sortPic = ref('/static/images/tray/sort_default.png');
	const sortColor = ref('#ABABAB');
	const selectSortIndex = ref(null);
	const banknoteType = ref(0);
	const productName = ref(0);
	const consecutiveType = ref(1);

	const clickBack = () => {
		uni.navigateBack({
			delta: 1
		})
	}

	const queryList = (pageNo, pageSize) => {
		// let res = {
		// 	"code": 0,
		// 	"msg": "success",
		// 	"data": [{
		// 			"productCategoryId": "GC001",
		// 			"consecutiveType": "consecutive",
		// 			"productCategoryType": "grail_sell",
		// 			"tagName": "龙年纪念币",
		// 			"spec": "普制币",
		// 			"desc": "2024年贺岁龙年纪念币",
		// 			"specList": [{
		// 				"specId": "SP001",
		// 				"spec": "普制币",
		// 				"desc": "面值10元"
		// 			}],
		// 			"dayK": {
		// 				"t0": "2024-04-09 16:20:22",
		// 				"f0": 68.00,
		// 				"date": "2024-04-09",
		// 				"f1": 67.50,
		// 				"f2": 67.00,
		// 				"f3": 68.50,
		// 				"f4": 67.00,
		// 				"f5": 1.49,
		// 				"f6": 1.00,
		// 				"f7": 15000,
		// 				"f8": 1020000,
		// 				"f9": 68.00
		// 			}
		// 		},
		// 		{
		// 			"productCategoryId": "GC002",
		// 			"consecutiveType": "consecutive",
		// 			"productCategoryType": "grail_purchase",
		// 			"tagName": "龙年纪念币",
		// 			"spec": "精制币",
		// 			"desc": "2024年贺岁龙年纪念币精制版",
		// 			"specList": [{
		// 				"specId": "SP002",
		// 				"spec": "精制币",
		// 				"desc": "面值50元"
		// 			}],
		// 			"dayK": {
		// 				"t0": "2024-04-09 16:20:22",
		// 				"f0": 188.00,
		// 				"date": "2024-04-09",
		// 				"f1": 186.00,
		// 				"f2": 185.00,
		// 				"f3": 189.00,
		// 				"f4": 185.50,
		// 				"f5": 1.62,
		// 				"f6": 3.00,
		// 				"f7": 8000,
		// 				"f8": 1504000,
		// 				"f9": 188.00
		// 			}
		// 		},
		// 		{
		// 			"productCategoryId": "GC003",
		// 			"consecutiveType": "consecutive",
		// 			"productCategoryType": "grail_sell",
		// 			"tagName": "熊猫金币",
		// 			"spec": "30克",
		// 			"desc": "2024年熊猫金币30克",
		// 			"specList": [{
		// 				"specId": "SP003",
		// 				"spec": "30克",
		// 				"desc": "足金999.9"
		// 			}],
		// 			"dayK": {
		// 				"t0": "2024-04-09 16:20:22",
		// 				"f0": 12800.00,
		// 				"date": "2024-04-09",
		// 				"f1": 12750.00,
		// 				"f2": 12700.00,
		// 				"f3": 12850.00,
		// 				"f4": 12700.00,
		// 				"f5": 0.79,
		// 				"f6": 100.00,
		// 				"f7": 500,
		// 				"f8": 6400000,
		// 				"f9": 12800.00
		// 			}
		// 		},
		// 		{
		// 			"productCategoryId": "GC004",
		// 			"consecutiveType": "consecutive",
		// 			"productCategoryType": "grail_purchase",
		// 			"tagName": "熊猫银币",
		// 			"spec": "30克",
		// 			"desc": "2024年熊猫银币30克",
		// 			"specList": [{
		// 				"specId": "SP004",
		// 				"spec": "30克",
		// 				"desc": "足银999"
		// 			}],
		// 			"dayK": {
		// 				"t0": "2024-04-09 16:20:22",
		// 				"f0": 280.00,
		// 				"date": "2024-04-09",
		// 				"f1": 278.00,
		// 				"f2": 277.00,
		// 				"f3": 281.00,
		// 				"f4": 277.50,
		// 				"f5": -1.08,
		// 				"f6": -3.00,
		// 				"f7": 12000,
		// 				"f8": 3360000,
		// 				"f9": 280.00
		// 			}
		// 		},
		// 		{
		// 			"productCategoryId": "GC005",
		// 			"consecutiveType": "consecutive",
		// 			"productCategoryType": "grail_sell",
		// 			"tagName": "和字书法",
		// 			"spec": "普制币",
		// 			"desc": "2024年和字书法纪念币",
		// 			"specList": [{
		// 				"specId": "SP005",
		// 				"spec": "普制币",
		// 				"desc": "面值5元"
		// 			}],
		// 			"dayK": {
		// 				"t0": "2024-04-09 16:20:22",
		// 				"f0": 35.00,
		// 				"date": "2024-04-09",
		// 				"f1": 34.50,
		// 				"f2": 34.00,
		// 				"f3": 35.50,
		// 				"f4": 34.00,
		// 				"f5": -2.94,
		// 				"f6": -1.00,
		// 				"f7": 20000,
		// 				"f8": 700000,
		// 				"f9": 35.00
		// 			}
		// 		},
		// 		{
		// 			"productCategoryId": "GC006",
		// 			"consecutiveType": "consecutive",
		// 			"productCategoryType": "grail_purchase",
		// 			"tagName": "世界文化遗产",
		// 			"spec": "普制币",
		// 			"desc": "2024年世界文化遗产纪念币",
		// 			"specList": [{
		// 				"specId": "SP006",
		// 				"spec": "普制币",
		// 				"desc": "面值5元"
		// 			}],
		// 			"dayK": {
		// 				"t0": "2024-04-09 16:20:22",
		// 				"f0": 42.00,
		// 				"date": "2024-04-09",
		// 				"f1": 41.50,
		// 				"f2": 41.00,
		// 				"f3": 42.50,
		// 				"f4": 41.00,
		// 				"f5": 2.44,
		// 				"f6": 1.00,
		// 				"f7": 18000,
		// 				"f8": 756000,
		// 				"f9": 42.00
		// 			}
		// 		},
		// 		{
		// 			"productCategoryId": "GC007",
		// 			"consecutiveType": "consecutive",
		// 			"productCategoryType": "grail_sell",
		// 			"tagName": "生肖纪念币",
		// 			"spec": "普制币",
		// 			"desc": "2023年兔年纪念币",
		// 			"specList": [{
		// 				"specId": "SP007",
		// 				"spec": "普制币",
		// 				"desc": "面值10元"
		// 			}],
		// 			"dayK": {
		// 				"t0": "2024-04-09 16:20:22",
		// 				"f0": 55.00,
		// 				"date": "2024-04-09",
		// 				"f1": 54.50,
		// 				"f2": 54.00,
		// 				"f3": 55.50,
		// 				"f4": 54.00,
		// 				"f5": 0.00,
		// 				"f6": 0.00,
		// 				"f7": 16000,
		// 				"f8": 880000,
		// 				"f9": 55.00
		// 			}
		// 		},
		// 		{
		// 			"productCategoryId": "GC008",
		// 			"consecutiveType": "consecutive",
		// 			"productCategoryType": "grail_purchase",
		// 			"tagName": "航天纪念币",
		// 			"spec": "普制币",
		// 			"desc": "2024年航天纪念币",
		// 			"specList": [{
		// 				"specId": "SP008",
		// 				"spec": "普制币",
		// 				"desc": "面值5元"
		// 			}],
		// 			"dayK": {
		// 				"t0": "2024-04-09 16:20:22",
		// 				"f0": 38.00,
		// 				"date": "2024-04-09",
		// 				"f1": 37.50,
		// 				"f2": 37.00,
		// 				"f3": 38.50,
		// 				"f4": 37.00,
		// 				"f5": 2.70,
		// 				"f6": 1.00,
		// 				"f7": 19000,
		// 				"f8": 722000,
		// 				"f9": 38.00
		// 			}
		// 		},
		// 		{
		// 			"productCategoryId": "GC009",
		// 			"consecutiveType": "consecutive",
		// 			"productCategoryType": "grail_sell",
		// 			"tagName": "奥运纪念币",
		// 			"spec": "普制币",
		// 			"desc": "2024年冬奥会纪念币",
		// 			"specList": [{
		// 				"specId": "SP009",
		// 				"spec": "普制币",
		// 				"desc": "面值10元"
		// 			}],
		// 			"dayK": {
		// 				"t0": "2024-04-09 16:20:22",
		// 				"f0": 45.00,
		// 				"date": "2024-04-09",
		// 				"f1": 44.50,
		// 				"f2": 44.00,
		// 				"f3": 45.50,
		// 				"f4": 44.00,
		// 				"f5": 2.27,
		// 				"f6": 1.00,
		// 				"f7": 17000,
		// 				"f8": 765000,
		// 				"f9": 45.00
		// 			}
		// 		},
		// 		{
		// 			"productCategoryId": "GC010",
		// 			"consecutiveType": "consecutive",
		// 			"productCategoryType": "grail_purchase",
		// 			"tagName": "建军纪念币",
		// 			"spec": "普制币",
		// 			"desc": "2024年建军纪念币",
		// 			"specList": [{
		// 				"specId": "SP010",
		// 				"spec": "普制币",
		// 				"desc": "面值5元"
		// 			}],
		// 			"dayK": {
		// 				"t0": "2024-04-09 16:20:22",
		// 				"f0": 36.00,
		// 				"date": "2024-04-09",
		// 				"f1": 35.50,
		// 				"f2": 35.00,
		// 				"f3": 36.50,
		// 				"f4": 35.00,
		// 				"f5": 2.86,
		// 				"f6": 1.00,
		// 				"f7": 21000,
		// 				"f8": 756000,
		// 				"f9": 36.00
		// 			}
		// 		}
		// 	]
		// };
		let dayKTempList = [
			{
				"t0": "2024-01-01 15:00:00",
				"f0": 68.25,
				"date": "2024-01-01",
				"f1": 68.10,
				"f2": 67.95,
				"f3": 68.85,
				"f4": 67.80,
				"f5": 0.44,
				"f6": 0.30,
				"f7": 15234,
				"f8": 1042923.5,
				"f9": 68.25
			},
			// {
			// 	"t0": "2024-01-02 15:00:00",
			// 	"f0": 68.95,
			// 	"date": "2024-01-02",
			// 	"f1": 68.30,
			// 	"f2": 68.25,
			// 	"f3": 69.15,
			// 	"f4": 68.20,
			// 	"f5": 1.03,
			// 	"f6": 0.70,
			// 	"f7": 18567,
			// 	"f8": 1275435.75,
			// 	"f9": 68.95
			// },
			// {
			// 	"t0": "2024-01-03 15:00:00",
			// 	"f0": 69.45,
			// 	"date": "2024-01-03",
			// 	"f1": 69.00,
			// 	"f2": 68.95,
			// 	"f3": 69.75,
			// 	"f4": 68.85,
			// 	"f5": 0.73,
			// 	"f6": 0.50,
			// 	"f7": 16789,
			// 	"f8": 1161435.25,
			// 	"f9": 69.45
			// },
			// {
			// 	"t0": "2024-01-04 15:00:00",
			// 	"f0": 69.15,
			// 	"date": "2024-01-04",
			// 	"f1": 69.50,
			// 	"f2": 69.45,
			// 	"f3": 69.80,
			// 	"f4": 69.10,
			// 	"f5": -0.43,
			// 	"f6": -0.30,
			// 	"f7": 14532,
			// 	"f8": 1002987.8,
			// 	"f9": 69.15
			// },
			// {
			// 	"t0": "2024-01-05 15:00:00",
			// 	"f0": 69.85,
			// 	"date": "2024-01-05",
			// 	"f1": 69.20,
			// 	"f2": 69.15,
			// 	"f3": 70.05,
			// 	"f4": 69.10,
			// 	"f5": 1.01,
			// 	"f6": 0.70,
			// 	"f7": 17654,
			// 	"f8": 1231539.9,
			// 	"f9": 69.85
			// },
			// {
			// 	"t0": "2024-01-06 15:00:00",
			// 	"f0": 70.35,
			// 	"date": "2024-01-06",
			// 	"f1": 69.90,
			// 	"f2": 69.85,
			// 	"f3": 70.55,
			// 	"f4": 69.75,
			// 	"f5": 0.72,
			// 	"f6": 0.50,
			// 	"f7": 16234,
			// 	"f8": 1139039.9,
			// 	"f9": 70.35
			// },
			// {
			// 	"t0": "2024-01-07 15:00:00",
			// 	"f0": 70.15,
			// 	"date": "2024-01-07",
			// 	"f1": 70.40,
			// 	"f2": 70.35,
			// 	"f3": 70.60,
			// 	"f4": 70.05,
			// 	"f5": -0.28,
			// 	"f6": -0.20,
			// 	"f7": 13876,
			// 	"f8": 972398.4,
			// 	"f9": 70.15
			// },
			// {
			// 	"t0": "2024-01-08 15:00:00",
			// 	"f0": 70.65,
			// 	"date": "2024-01-08",
			// 	"f1": 70.20,
			// 	"f2": 70.15,
			// 	"f3": 70.85,
			// 	"f4": 70.10,
			// 	"f5": 0.71,
			// 	"f6": 0.50,
			// 	"f7": 15987,
			// 	"f8": 1127428.55,
			// 	"f9": 70.65
			// },
			// {
			// 	"t0": "2024-01-02 15:00:00",
			// 	"f0": 68.95,
			// 	"date": "2024-01-02",
			// 	"f1": 68.30,
			// 	"f2": 68.25,
			// 	"f3": 69.15,
			// 	"f4": 68.20,
			// 	"f5": 1.03,
			// 	"f6": 0.70,
			// 	"f7": 18567,
			// 	"f8": 1275435.75,
			// 	"f9": 68.95
			// },
			// {
			// 	"t0": "2024-01-03 15:00:00",
			// 	"f0": 69.45,
			// 	"date": "2024-01-03",
			// 	"f1": 69.00,
			// 	"f2": 68.95,
			// 	"f3": 69.75,
			// 	"f4": 68.85,
			// 	"f5": 0.73,
			// 	"f6": 0.50,
			// 	"f7": 16789,
			// 	"f8": 1161435.25,
			// 	"f9": 69.45
			// },
			// {
			// 	"t0": "2024-01-04 15:00:00",
			// 	"f0": 69.15,
			// 	"date": "2024-01-04",
			// 	"f1": 69.50,
			// 	"f2": 69.45,
			// 	"f3": 69.80,
			// 	"f4": 69.10,
			// 	"f5": -0.43,
			// 	"f6": -0.30,
			// 	"f7": 14532,
			// 	"f8": 1002987.8,
			// 	"f9": 69.15
			// },
			// {
			// 	"t0": "2024-01-09 15:00:00",
			// 	"f0": 71.05,
			// 	"date": "2024-01-09",
			// 	"f1": 70.70,
			// 	"f2": 70.65,
			// 	"f3": 71.25,
			// 	"f4": 70.55,
			// 	"f5": 0.57,
			// 	"f6": 0.40,
			// 	"f7": 16543,
			// 	"f8": 1173373.15,
			// 	"f9": 71.05
			// },
			{
				"t0": "2024-01-10 15:00:00",
				"f0": 70.75,
				"date": "2024-01-10",
				"f1": 71.10,
				"f2": 71.05,
				"f3": 71.30,
				"f4": 70.65,
				"f5": -0.42,
				"f6": -0.30,
				"f7": 14321,
				"f8": 1012211.75,
				"f9": 70.75
			}
		];
		// let tempList = res.data;
		// tempList.forEach(p => {
		// 	if (p.dayK.f5 > 0) {
		// 		p.trendColor = '#FF5500';
		// 		p.dayK.f5 = '+' + p.dayK.f5;
		// 	} else if (p.dayK.f5 < 0) {
		// 		p.trendColor = '#29C96E';
		// 	} else if (p.dayK.f5 == 0) {
		// 		p.trendColor = '#656565';
		// 	}
		// 	let dayList = [];
		// 	let priceList = [];
		// 	dayKTempList.forEach(d => {
		// 		dayList.push(d.date);
		// 		priceList.push(d.f9);
		// 	});

		// 	let charDataTemp = {
		// 		categories: dayList,
		// 		series: [{
		// 			name: "",
		// 			data: priceList
		// 		}]
		// 	};
		// 	p.chartData = JSON.parse(JSON.stringify(charDataTemp));
		// 	p.opts = {
		// 		padding: [5, 5, 5, 5],
		// 		color: [p.trendColor],
		// 		dataPointShape: false,
		// 		dataLabel: false,
		// 		enableScroll: false,
		// 		legend: {
		// 			show: false
		// 		},
		// 		xAxis: {
		// 			disableGrid: true,
		// 			disabled: true,
		// 			axisLine: false
		// 		},
		// 		yAxis: {
		// 			disableGrid: true,
		// 			disabled: true
		// 		},
		// 		extra: {
		// 			tooltip: {
		// 				showBox: false,
		// 				splitLine: false
		// 			},
		// 			line: {
		// 				type: 'straight',
		// 				width: 1
		// 			}
		// 		}
		// 	}
		// });

		// console.log("-----------tempList: " + JSON.stringify(tempList));
		// pagingFirstTrend.value.completeByNoMore([...tempList, ...tempList, ...tempList], false);


		getClosedDay({
			type: banknoteType.value,
			consecutiveType: consecutiveType.value
		}).then(res => {
			// console.log("res: " + JSON.stringify(res));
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
					// dayKTempList.forEach(d => {
					// 	dayList.push(d.date);
					// 	priceList.push(d.f9);
					// });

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
			url: `/pages/tray/secondTrend/secondTrend?spec=${item.spec}&desc=${item.desc}&tagNameVo=${item.tagName}&banknoteType=${banknoteType.value}&consecutiveType=${consecutiveType.value}&productName=${productName.value}`
		})
	}
	const checkTab = (selectTabVo) => {
		consecutiveType.value = selectTabVo;
		pagingFirstTrend.value.reload();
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
	onLoad((options) => {
		banknoteType.value = options.banknoteType;
		productName.value = options.productName;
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