<template>
	<view class="view-second-trend">
		<view class="view-first-header ">
			<view class="center-style view-title">
				<image src="/static/images/tray/back_image.png" @click="clickBack()"></image>
				龙蛇全同号
			</view>
			<view class="view-tab-box">
				<view class="tab-column text-select">{{tagName}}</view>
			</view>
		</view>
		<view class="view-body ">
			<view class="view-ms-tou">
				<view class="between-style" style="margin-top: 10rpx;">
					<view class="between-style">
						<text :class="classBigMap[ifUp]">{{volumeLastest}}</text>
						<image v-if="ifUp !== 0" class="image-up" :src="`/static/images/price/priceTrend/${ifJiantouUp === 1 ? 'up' : 'down'}.png`"></image>
					</view>
					<view style="display: flex; flex-direction: column; align-items: end;">
						<text class="text-grey">交易时段 早上9:30～11:30</text>
						<text class="text-grey" style="margin-top: 10rpx;">下午13:00～15:00</text>
					</view>
					<!-- <text class="text-grey">交易时段 {{tradeTime}}</text> -->
				</view>
				<view class="between-style" :class="classLittlegMap[ifUp]" style="margin-top: 12rpx;"> {{chgPrice}} {{chaPercentage}}%</view>
				<view class="view-gdksc">
					<view class="between-column-style">
						<view class="between-style">
							<text class="text-grey" style="margin-right: 14rpx;">最高</text>
							<text :class="classMiddleMap[ifUp]">{{highestDesc||'--'}}</text>
						</view>
						<view class="between-style">
							<text class="text-grey" style="margin-right: 14rpx;">最低</text>
							<text :class="classMiddleMap[ifUp]">{{lowestDesc||'--'}}</text>
						</view>
					</view>
					<view class="between-column-style">
						<view class="between-style">
							<text class="text-grey" style="margin-right: 14rpx;">今开</text>
							<text :class="classMiddleMap[ifUp]">{{openDesc||'--'}}</text>
						</view>
						<view class="between-style">
							<text class="text-grey" style="margin-right: 14rpx;">昨收</text>
							<text :class="classMiddleMap[ifUp]">{{closeDesc||'--'}}</text>
						</view>
					</view>
					<view class="between-column-style">
						<view class="center-style">
							<text class="text-grey" style="margin-right: 14rpx;">成交量</text>
							<text :class="classMiddleMap[ifUp]">{{volumeDesc}}{{unit}}</text>
						</view>
						<view class="center-style">
							<text class="text-grey" style="margin-right: 14rpx;">总库存量</text>
							<text :class="classMiddleMap[ifUp]">{{allStock}}{{unit}}</text>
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
			<view class="view-cjl" @click="clickJumpCj">
				<image style="width: 142rpx; height: 80rpx;" src="/static/images/tray/image-zxcj.png"></image>
				<swiper class="swiper-cj" :autoplay="true" :vertical="true">
					<swiper-item v-for="(cj,index) in cjList" class="swiper-item-cj">
						<text class="text-jg">¥{{cj.f0}}</text>
						<text class="text-dw">/{{cj.unit}}</text>
						<text class="text-sl">{{cj.quantity}}{{cj.unit}}</text>
						<text class="text-sj">{{cj.t0}}</text>
					</swiper-item>
				</swiper>
				<image style="width: 16rpx; height: 24rpx; margin-right: 18rpx;" src="/static/images/mine/extend-light-grey.png"></image>
			</view>
			<view class="view-nian-tou">
				<view class="between-style view-cs-qg">
					<view>求购</view>
					<view>出售</view>
				</view>
				<view class="center-style view-cs-qg-rate">
					<view>{{purchasePct}}</view>
					<view class="center-style" style="flex: 1; margin: 0 4rpx;">
						<view class="line-blue" :style="{width: purchasePct}"></view>
						<view class="line-red" :style="{width: sellPct}"></view>
					</view>
					<view>{{sellPct}}</view>
				</view>
			</view>

			<view class="view-little-box center-style" v-for="(item,index) in dataList">
				<view class="view-blue between-style" :style="{background: index===0?'#E8F2F9':'#F6F8FC', borderRadius: index === 0 ? '12rpx 0 0 0' : '0'}" @click="clickJumpBuySell(item.purchase,'grailConsignPurchase')">
					<view class="center-style" v-if="item.purchase">
						<text class="text-blue">{{item.purchase?.price}}</text>
						<text class="text-grey">/{{item.purchase?.countUnit}}</text>
					</view>
					<text class="text-black">{{item.purchase?.count}}{{item.purchase?.countUnit}}</text>
				</view>
				<view class="view-red between-style" :style="{background: index===0?'#FFEFF0':'#FFF9F9', borderRadius: index === 0 ? '0 12rpx 0 0' : '0'}" @click="clickJumpBuySell(item.sell,'grailConsignSale')">
					<view class=" center-style" v-if="item.sell">
						<text class="text-red">{{item.sell?.price}}</text>
						<text class="text-grey">/{{item.sell?.countUnit}}</text>
					</view>
					<text class="text-black">{{item.sell?.count}}{{item.sell?.countUnit}}</text>
				</view>
			</view>
		</view>
		<view class="view-foot">
			<image class="image-button" src="/static/images/hotTopic/publish_buy.png" @click="clickPublishPurchase"></image>
			<image class="image-button" src="/static/images/hotTopic/publish_sell.png" @click="clickPublishSell"></image>
		</view>
		<uni-popup ref="nonePopRef" type="center">
			<view class="view-none-pop">
				<view class="none-pop-title">当前标签暂无库存</view>
				<view class="none-pop-desc">当前标签未开通入库</view>
				<view class="none-pop-desc">您可以先购买再出售</view>
				<view class="view-label">
					<label class="none-pop-btn" @click="clickAdd">去购买</label>
				</view>
				<image @click="nonePopRef.close()" class="none-pop-close" src="/static/images/first/guanbi_white.png"></image>
			</view>
		</uni-popup>
		<publishPurchase v-if="ifPurchase" @close="clickPublishPurchaseClose" :productCategoryId="productCategoryId" :consignCategoryId="consignCategoryId" :tagName="tagName" :consecutiveType="consecutiveType" :unit="unit" />
		<publishSell v-if="ifSell" @close="clickPublishSellClose" :inventoryCount="inventoryCount" :productCategoryId="productCategoryId" :consignCategoryId="consignCategoryId" :tagName="tagName" :consecutiveType="consecutiveType" :unit="unit" />
		<confirmPassword v-if="ifPassword" @close="ifPassword=false" @callSuccess="clickPublishSell" />
	</view>
</template>

<script setup>
	import { ref, reactive, onMounted } from 'vue';
	import { onLoad, onUnload } from "@dcloudio/uni-app";
	import customRefresher from '@/components/custom-refresher/custom-refresher.vue';
	import customNomore from '@/components/custom-nomore/custom-nomore.vue';
	import UcCharts from '@/components/uc-charts/uc-charts.vue';
	import publishSell from '@/components/publish/publishSell.vue';
	import publishPurchase from '@/components/publish/publishPurchase.vue';
	import confirmPassword from '@/components/confirmPassword/confirmPassword.vue';
	import { getConsignClosedDayDetail, getConsignCjRecords, queryUserFloatStock } from '@/api/publish/publish.js';
	import { getPayChannelConfig } from '@/api/pay/pay.js';

	//发布相关参数
	const ifPurchase = ref(false);
	const ifSell = ref(false);
	const nonePopRef = ref(null);
	const inventoryCount = ref(10);

	const intervalTimer = ref(null);

	const pagingSecondTrend = ref(null);
	const dataList = ref([]);
	const selectTab = ref(1);
	const cjList = ref([]);

	//密码校验
	const ifPassword = ref(false);
	const closePassword = () => {
		ifPassword.value = false;
	}
	const openPassword = () => {
		ifPassword.value = true;
	}

	const allStock = ref(2520);
	const ifUp = ref(0);
	const ifJiantouUp = ref(0);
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
	const specList = ref([]);
	const banknoteType = ref(0);
	const consecutiveType = ref(1);
	const productCategoryId = ref('');
	const productCategoryType = ref('');
	const consignCategoryId = ref('');
	const unit = ref('');
	const panPublishVo = ref(null);
	const purchasePct = ref(null);
	const sellPct = ref(null);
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
		0: 'text-middle-black',
		1: 'text-middle-red',
		2: 'text-middle-green'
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
			let bizhiCode = 0;
			let dayKVo = shuJuList.value[i];
			if (Number(dayKVo.f9) < Number(dayKVo.f1)) {
				bizhiCode = -1;
			} else if (Number(dayKVo.f9) > Number(dayKVo.f1)) {
				bizhiCode = 1;
			} else {
				if (Number(dayKVo.f9) >= Number(dayKVo.f2)) {
					bizhiCode = 1;
				} else {
					bizhiCode = -1;
				}
			}
			volumes.push([i, rawData[i][4], bizhiCode]);
		};
		return {
			categoryData,
			values,
			volumes
		}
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
		let obj = shuJuList.value[dataIndex];
		if (Number(obj.f9) < Number(obj.f1)) {
			ifUp.value = 2;
		} else if (Number(obj.f9) > Number(obj.f1)) {
			ifUp.value = 1;
		} else {
			if (Number(obj.f9) >= Number(obj.f2)) {
				ifUp.value = 1;
			} else {
				ifUp.value = 2;
			}
		}
		if (Number(obj.f9) >= Number(obj.f2)) {
			ifJiantouUp.value = 1;
		} else {
			ifJiantouUp.value = 2;
		}
		openDesc.value = obj.f1;
		closeDesc.value = obj.f2;
		lowestDesc.value = obj.f4;
		highestDesc.value = obj.f3;
		volumeDesc.value = obj.f7;
		tradeTime.value = obj.t0;
		volumeLastest.value = obj.f0;
		if (Number(obj.f6) > 0) {
			chgPrice.value = '+' + obj.f6;
		} else {
			chgPrice.value = obj.f6;
		}
		if (Number(obj.f5) > 0) {
			chaPercentage.value = '+' + obj.f5;
		} else {
			chaPercentage.value = obj.f5;
		}
	}


	const clickBack = () => {
		uni.navigateBack({
			delta: 1
		})
	}
	const clickJumpCj = () => {
		let obj = {
			consecutiveType: consecutiveType.value,
			tagName: tagName.value
		};
		let objStr = encodeURIComponent(JSON.stringify(obj))
		uni.navigateTo({
			url: `/pages/consignmentWarehouse/transacted/transacted?consecutiveType=${consecutiveType.value}&tagNameVo=${tagName.value}&consignCategoryId=${consignCategoryId.value}`
		})
	}
	const clickPublishSell = () => {
		if (!inventoryCount.value || inventoryCount.value == 0) {
			nonePopRef.value.open();
		} else {
			ifSell.value = true;
		}
	}

	const clickAdd = () => {
		nonePopRef.value.close();
		pagingSecondTrend.value.scrollToBottom();
	}
	const clickPublishPurchase = () => {
		ifPurchase.value = true;
	}
	const clickPublishSellClose = () => {
		ifSell.value = false;
	}
	const clickPublishPurchaseClose = () => {
		ifPurchase.value = false;
	}
	const clickJumpBuySell = (objVo, productCategoryType) => {
		if (objVo == null) return;
		let grailPublishStatisticDTO = encodeURIComponent(JSON.stringify(objVo))
		uni.navigateTo({
			url: `/pages/consignmentWarehouse/buySells/buySells?consecutiveType=${consecutiveType.value}&grailPublishStatisticDTO=${grailPublishStatisticDTO}&tagNameVo=${tagName.value}&productCategoryType=${productCategoryType}&consignCategoryId=${consignCategoryId.value}`
		})
	}

	const dealKlineOptions = (data) => {
		const processedData = splitData(data);
		option.value = {
			animation: false,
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
						color: upColor
					},
					{
						value: -1,
						color: downColor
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
					boundaryGap: true,
					axisLine: {
						onZero: false,
						lineStyle: {
							color: '#ABABAB'
						}
					},
					splitLine: { show: false },
					// min: 'dataMin',
					// max: 'dataMax',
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
					boundaryGap: true,
					axisLine: { show: false },
					axisTick: { show: false },
					splitLine: { show: false },
					axisLabel: { show: false },
					// min: 'dataMin',
					// max: 'dataMax'
				}
			],
			yAxis: [{
					show: true,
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
				start: 60,
				end: 100,
				disabled: false
			}, ],
			series: [{
					name: '交易盘',
					type: 'candlestick',
					barWidth: 8, // 固定蜡烛图宽度为8像素
					barCategoryGap: '20%', // 柱子间距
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
					barWidth: 8, // 固定蜡烛图宽度为8像素
					barCategoryGap: '20%', // 柱子间距
				}
			]
		};
	}


	const queryList = () => {
		getConsignClosedDayDetail({
			consignCategoryId: consignCategoryId.value
		}).then(res => {
			if (res.code == 200) {
				let obj = res.data;
				if (Number(obj.dayK.f9) < Number(obj.dayK.f1)) {
					ifUp.value = 2;
				} else if (Number(obj.dayK.f9) > Number(obj.dayK.f1)) {
					ifUp.value = 1;
				} else {
					if (Number(obj.dayK.f9) >= Number(obj.dayK.f2)) {
						ifUp.value = 1;
					} else {
						ifUp.value = 2;
					}
				}
				if (Number(obj.dayK.f9) >= Number(obj.dayK.f2)) {
					ifJiantouUp.value = 1;
				} else {
					ifJiantouUp.value = 2;
				}
				productCategoryType.value = obj.productCategoryType;
				productCategoryId.value = obj.productCategoryId;
				consignCategoryId.value = obj.consignCategoryId;
				unit.value = obj.unit;
				allStock.value = obj.allStock || 2520;
				purchasePct.value = obj.purchasePct;
				sellPct.value = obj.sellPct;
				openDesc.value = obj.dayK.f1;
				closeDesc.value = obj.dayK.f2;
				lowestDesc.value = obj.dayK.f4;
				highestDesc.value = obj.dayK.f3;
				volumeDesc.value = obj.dayK.f7;
				tradeTime.value = obj.dayK.t0;
				volumeLastest.value = obj.dayK.f0;

				if (Number(obj.dayK.f6) > 0) {
					chgPrice.value = '+' + obj.dayK.f6;
				} else {
					chgPrice.value = obj.dayK.f6;
				}
				if (Number(obj.dayK.f5) > 0) {
					chaPercentage.value = '+' + obj.dayK.f5;
				} else {
					chaPercentage.value = obj.dayK.f5;
				}
				specList.value = obj.specList;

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

				let tempDataList = [];
				obj.dayKList.forEach(p => {
					let tempKList = [p.t1, Number(p.f1), Number(p.f9), Number(p.f4), Number(p.f3), Number(p.f7)];
					tempDataList.push(tempKList);
				});
				shuJuList.value = obj.dayKList;
				dealKlineOptions(tempDataList);

				dataList.value = mergedList;
			}
		}).catch(res => {});

		try {
			getConsignCjRecords({
				consignCategoryId: consignCategoryId.value
			}).then(res => {

				cjList.value = res.data;
			})

		} catch (error) {
			console.log(error);
		};

		try {
			queryUserFloatStock({
				consignCategoryId: consignCategoryId.value
			}).then(res => {
				console.log("res: " + JSON.stringify(res));
				inventoryCount.value = res.data.remainingStock;
			})

		} catch (error) {
			console.log(error);
		};

	}

	onMounted(() => {
		getPayChannelConfig().then(res => {
			let refreshTime = res.data.refreshTime || 0;
			if (refreshTime > 0) {
				intervalTimer.value = setInterval(() => {
					queryList();
					console.log('执行定时器。。。');
				}, refreshTime * 1000);
			}
		})
	})
	onLoad((options) => {
		consecutiveType.value = Number(options.consecutiveType || '');
		tagName.value = options.tagNameVo || '';
		consignCategoryId.value = options.consignCategoryId || '';
		uni.$on('getDataIndex', handleDataIndexChange)

		queryList();
	});
	onUnload(() => {
		uni.$off('getDataIndex', handleDataIndexChange)
		if (intervalTimer.value) {
			clearInterval(intervalTimer.value);
		}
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
			overflow-y: auto;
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

				.text-middle-red {
					font-weight: 500;
					font-size: 28rpx;
					color: #FF5500;
					line-height: 28rpx;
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

				.text-middle-green {
					font-weight: 500;
					font-size: 28rpx;
					color: #29C96E;
					line-height: 28rpx;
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

				.text-middle-black {
					font-weight: 500;
					font-size: 28rpx;
					color: #656565;
					line-height: 28rpx;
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
				// padding: 0 2%;
				display: flex;
				flex-direction: column;
			}

			.view-cjl {
				margin: 0 28rpx;
				height: 84rpx;
				background: #F8F8F8;
				border-radius: 12rpx;
				display: flex;
				align-items: center;

				.swiper-cj {
					flex: 1;
					// border: 1rpx solid;
					height: 84rpx;

					.swiper-item-cj {
						display: flex;
						align-items: center;

						.text-jg {
							font-weight: 600;
							font-size: 24rpx;
							color: #FF5500;
							line-height: 28rpx;
							margin-left: 6rpx;
						}

						.text-dw {
							font-weight: 400;
							font-size: 24rpx;
							color: #ABABAB;
							line-height: 24rpx;
						}

						.text-sl {
							font-weight: 400;
							font-size: 26rpx;
							color: #2C2E3A;
							line-height: 26rpx;
							margin-left: 20rpx;
						}

						.text-sj {
							font-weight: 400;
							font-size: 26rpx;
							color: #ABABAB;
							line-height: 26rpx;
							margin-left: 50rpx;
						}
					}
				}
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

		.view-none-pop {
			width: 886rpx;
			height: 786rpx;
			background: url('/static/images/consignmentWarehouse/none-bottom.png');
			background-repeat: no-repeat;
			background-size: 100% 100%;
			display: flex;
			flex-direction: column;
			align-items: center;

			.none-pop-title {
				font-family: AlibabaPuHuiTi_2_105_Heavy;
				font-weight: 600;
				font-size: 40rpx;
				color: #B05202;
				line-height: 56rpx;
				margin-top: 376rpx;
			}

			.none-pop-desc {
				font-family: AlibabaPuHuiTi_2_45_Light;
				font-size: 28rpx;
				color: #B05202;
				line-height: 40rpx;
				margin-top: 14rpx;
			}

			.view-label {
				width: 442rpx;
				height: 94rpx;
				margin-top: 10rpx;
				background: linear-gradient(180deg, #FFFDED 0%, #FFB900 37%, #FFB700 100%);
				border-radius: 48rpx;
				border: 4rpx solid #FFFFFF;
				font-family: AlibabaPuHuiTi_2_105_Heavy;
				font-size: 34rpx;
				font-weight: 600;
				color: #FFFFFF;
				line-height: 48rpx;
				display: flex;
				align-items: center;
				justify-content: center;

				.none-pop-btn {
					display: flex;
					align-items: center;
					justify-content: center;
					width: 442rpx;
					height: 94rpx;
					background: linear-gradient(180deg, #FFFDED 0%, #FFB900 37%, #FFB700 100%);
					border-radius: 48rpx;
					border: 4rpx solid #FFFFFF;
				}
			}

			.none-pop-close {
				width: 56rpx;
				height: 56rpx;
				margin-top: 80rpx;
			}
		}
	}
</style>