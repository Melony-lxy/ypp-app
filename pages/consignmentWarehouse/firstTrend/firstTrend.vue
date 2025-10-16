<template>
	<view class="view-first-trend">
		<view class="view-first-header">
			<view class="center-style view-title">
				<image src="/static/images/tray/back_image.png" @click="clickBack()"></image>
				寄售商城
			</view>
			<view class="center-style" @click="clickJumpJsgz">
				<image class="image-jsgz" src="/static/images/consignmentWarehouse/jsgz.png"></image>
				<view class="text-jsgz">交易规则</view>
			</view>
		</view>
		<view class="view-xuan-box">
			<view v-for="(item,index) in categoryNameList" :key="index" :class="['view-nr', { active: categoryNameSelect === item }]">
				<text @click="clickSelect(item)">{{item}}</text>
			</view>
		</view>
		<view class="view-paging">
			<view v-for="(bigItem,bigIndex) in dataList" style="margin-bottom: 40rpx;">
				<view v-if="!categoryNameSelect||categoryNameSelect===bigItem.categoryName">
					<view class="center-style" @click="clickJump(bigItem.list[0])">
						<image class="image-dpz" :src="bigItem.imageUrl" mode="heightFix" />
						<view>
							<view class="text-spmc">{{bigItem.productName}}</view>
							<view class="text-pzgs">品种个数：{{bigItem.count}}</view>
						</view>
					</view>
					<view class="view-biaoti between-style">
						<view class="view-width1">品种</view>
						<view class="view-width2"></view>
						<view class="view-width3">最新成交价(元)</view>
						<view class="view-width4">涨跌幅</view>
					</view>
					<view class="view-box between-style" v-for="(item,index) in bigItem.list" @click="clickJump(item)">
						<view class=" view-width1">
							<view v-if="item.tagCategory" class="view-zs">{{item.tagCategory}}</view>
							<view class="view-tag">{{item.briefTagName||item.tagName||''}}</view>
						</view>
						<view class="view-chart view-width2">
							<qiun-data-charts type="line" :opts="item.opts" :chartData="item.chartData" />
						</view>
						<view class="view-cjj view-width3" :style="{ color: item.trendColor }">{{item.dayK.f0}}</view>
						<view class="view-zdf view-width4" :style="{ backgroundColor: item.trendColor }">{{item.dayK.f5}}%</view>
					</view>
				</view>


			</view>
		</view>
	</view>
</template>

<script setup>
	import { ref, onMounted } from 'vue';
	import { onLoad, onShow, onUnload, onHide } from "@dcloudio/uni-app";
	import customRefresher from '@/components/custom-refresher/custom-refresher.vue';
	import customNomore from '@/components/custom-nomore/custom-nomore.vue';
	import { getConsignClosedDay, categoryNames2 } from '@/api/publish/publish.js';
	import { getPayChannelConfig } from '@/api/pay/pay.js';
	const pagingFirstTrend = ref(null);
	const dataList = ref([]);

	import config from '@/config.js';
	const globalConfig = ref(config);

	const intervalTimer = ref(null);
	const ifHide = ref(false);


	const clickBack = () => {
		uni.navigateBack({
			delta: 1
		})
	}

	const queryList = async (pageNo, pageSize) => {
		try {
			// uni.showLoading({});
			const res = await getConsignClosedDay({});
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
						animation: false,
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

				const map = new Map();
				for (const item of tempList) {
					const key = item.productName;
					const group = map.get(key);
					if (group) {
						group.list.push(item);
						group.count++;
					} else {
						map.set(key, {
							productName: key,
							imageUrl: item.imageUrl,
							unit: item.unit,
							count: 1,
							list: [item],
							categoryName: item.categoryName
						});
					}
				}
				const groupedList = Array.from(map.values());
				dataList.value = groupedList;
			}
		} catch (error) {

		} finally {
			// uni.hideLoading();
		}
	}

	const clickJumpJsgz = () => {
		let site = globalConfig.value.appInfo.agreements[8]
		uni.navigateTo({
			url: `/pages/common/webview/index?title=${site.title}&url=${site.url}`
		})
	}

	const clickJump = (item) => {
		uni.navigateTo({
			url: `/pages/consignmentWarehouse/secondTrend/secondTrend?consignCategoryId=${item.consignCategoryId}&productName=${item.productName}`
		})
	}

	const categoryNameList = ref([]);
	const categoryNameSelect = ref('');
	const clickSelect = (name) => {
		if (categoryNameSelect.value === name) {
			categoryNameSelect.value = '';
		} else {
			categoryNameSelect.value = name;
		}
	};

	onShow(() => {
		queryList();
		ifHide.value = false;
		categoryNames2().then(res => {
			categoryNameList.value = res.data || [];
		})
	})
	onHide(() => {
		ifHide.value = true;
	})

	onMounted(() => {
		getPayChannelConfig().then(res => {
			let refreshTime = res.data.refreshTime || 0;
			if (refreshTime > 0 && !intervalTimer.value) {
				intervalTimer.value = setInterval(() => {
					if (!ifHide.value) {
						queryList();
					}
				}, refreshTime * 1000);
			}
		})
	});

	onUnload(() => {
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

	.view-width1 {
		width: 36%;
	}

	.view-width2 {
		width: 15%;
		display: flex;
		justify-content: center;
	}

	.view-width3 {
		width: 30%;
		display: flex;
		justify-content: center;
	}

	.view-width4 {
		width: 17%;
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
			justify-content: space-between;
			padding: 118rpx 28rpx 40rpx 16rpx;

			.view-title {
				height: 50rpx;
				font-weight: 500;
				font-size: 34rpx;
				color: #2C2E3A;
				line-height: 34rpx;

				image {
					width: 48rpx;
					height: 48rpx;
				}
			}

			.image-jsgz {
				width: 28rpx;
				height: 32rpx;
				margin-right: 8rpx;
			}

			.text-jsgz {
				font-weight: 400;
				font-size: 30rpx;
				color: #ABABAB;
				line-height: 30rpx;
			}
		}

		.view-xuan-box {
			width: 100vw;
			padding: 0 28rpx;
			height: 60rpx;
			margin-bottom: 24rpx;
			display: flex;
			align-items: center;
			overflow-x: auto;
			column-gap: 20rpx;

			.view-nr {
				background: #F5F5F5;
				border-radius: 12rpx;
				padding: 12rpx 16rpx;
				font-weight: 400;
				font-size: 26rpx;
				color: #2C2E3A;
				line-height: 26rpx;
				display: flex;
				flex-grow: 0;
				flex-shrink: 0;

				&.active {
					background: #FFF0DC;
					font-weight: 600;
					color: #BF7D2B;
				}
			}
		}



		.view-paging {
			flex: 1;
			width: 100vw;
			padding: 0 28rpx;
			overflow-y: auto;


			.image-dpz {
				// width: 148rpx;
				height: 84rpx;
				margin-right: 12rpx;
			}

			.text-spmc {
				font-weight: 600;
				font-size: 30rpx;
				color: #2C2E3A;
				line-height: 30rpx;
			}

			.text-pzgs {
				font-weight: 400;
				font-size: 24rpx;
				color: #ABABAB;
				line-height: 24rpx;
				margin-top: 22rpx;
			}

			.view-biaoti {
				width: 100%;
				height: 74rpx;
				font-weight: 400;
				font-size: 24rpx;
				color: #C7C7C7;
				line-height: 24rpx;
			}

			.view-box {
				height: 136rpx;
				background: linear-gradient(180deg, #FFFFFF 0%, #FFFFFF 100%);
				border-bottom: 1rpx solid #D8D8D8;

				.view-zs {
					font-weight: 600;
					font-size: 24rpx;
					color: #2C2E3A;
					line-height: 40rpx;
				}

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