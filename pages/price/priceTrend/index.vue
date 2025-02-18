<template>
	<view class="container">
		<view class="header">
			<view class="header-little">
				<image class="back-button" @click="clickBack" src="/static/images/head/back_image.png"></image>
				<text class="title-text">价格走势</text>
			</view>
		</view>
		<view class="middle">
			<text class="text-name">{{name}}</text>
			<view class="view-price-little" :style="{color:priceColor}">
				<text class="text-price-a">¥{{price}}</text>
				<image v-if="imageSrc" class="image-trend" :src="imageSrc"></image>
				<text class="text-trend">{{priceVariance}}</text>
			</view>
			<text class="text-time">{{time}}</text>
		</view>
		<view class="leg">
			<text class="text-title">价格走势图(元)</text>
			<view class="view-tag">
				<label :class="selectTagId==index?'label-tag-select':'label-tag-no-select'" v-for="(tag,index) in tagList" @click="checkChart(index,tag.name,tag.type)">{{tag.name}}</label>
			</view>
			<view class="container-eCharts">
				<qiun-data-charts type="line" :opts="opts" :chartData="chartData" />
			</view>
		</view>
		<view class="foot1">
			<image class="image-horn" src="/static/images/price/priceTrend/remind.png"></image>
			<text class="text-remind">提示</text>
			<text class="text-intro">价格信息仅作为参考，交易时请按实际情况评估</text>
		</view>
	</view>
</template>
<script setup>
	import { onMounted, ref } from 'vue';
	import { onLoad, } from "@dcloudio/uni-app";
	import { getTrends, getLoongBanknoteEvaluates } from '@/api/product/select.js';
	const groupId = ref('');
	const dataObj = ref(null);
	const tagList = ref([{
			name: '1周',
			type: 'week'
		},
		{
			name: '1月',
			type: 'months'
		},
		{
			name: '1季',
			type: 'season'
		},
		{
			name: '1年',
			type: 'year'
		},
		{
			name: '3年',
			type: 'threeYear'
		},
		{
			name: '5年',
			type: 'fiveYear'
		},
		{
			name: '10年',
			type: 'tenYear'
		}
	]);
	const selectTagId = ref(0);

	const imageSrc = ref('');
	const name = ref('');
	const time = ref('');
	const price = ref('');
	const priceVariance = ref(0);
	const priceColor = ref('');



	const chartData = ref({});
	const opts = {
		color: ["#F5C142"],
		fontColor: "#F5C142",
		fontSize: 12,
		padding: [15, 10, 0, 15],
		enableScroll: false,
		legend: {
			show: false
		},
		xAxis: {
			disableGrid: true,
			fontColor: "#ABABAB",
			fontSize: 12,
			lineHeight: 12,
			scrollAlign: 'left', // 启用滚动对齐方式（left、right、center）
			enableScroll: true, // 开启横向滚动
			rotateLabel: true, // 开启旋转
			rotateAngle: 45, // 设置旋转角度（单位：度）
		},
		yAxis: {
			gridType: "solid",
			data: [{
				fontColor: "#ABABAB",
				fontSize: 12
			}]
		},
		extra: {
			line: {
				type: "straight",
				width: 2,
				activeType: "hollow"
			},
			tooltip: {
				showArrow: false,
				borderRadius: 6,
				bgColor: "#2C2E3A",
				bgOpacity: 0.6,
				legendShow: false,
				fontColor: "#FFFFFF",
				labelFontColor: "#F5C142",
			}
		}
	};

	const getServerData = (name, type) => {
		let tempObj = null;
		switch (type) {
			case 'week':
				tempObj = dataObj.value.week;
				break;
			case 'months':
				tempObj = dataObj.value.months;
				break;
			case 'season':
				tempObj = dataObj.value.season;
				break;
			case 'year':
				tempObj = dataObj.value.year;
				break;
			case 'threeYear':
				tempObj = dataObj.value.threeYear;
				break;
			case 'fiveYear':
				tempObj = dataObj.value.fiveYear;
				break;
			case 'tenYear':
				tempObj = dataObj.value.tenYear;
				break;
			default:
				break;
		}
		// 计算最大最小值
		const zongValues = tempObj.zong || [];
		if (zongValues.length > 0) {
			// 计算基础的最大最小值
			let maxValue = Math.max(...zongValues) * 1.1;
			let minValue = Math.min(...zongValues) / 1.1;

			// 向上取整到最接近的10的倍数
			maxValue = Math.ceil(maxValue / 10) * 10;

			// 向下取整到最接近的10的倍数
			minValue = Math.floor(minValue / 10) * 10;

			// 更新opts中的yAxis配置
			opts.yAxis.data[0].min = minValue;
			opts.yAxis.data[0].max = maxValue;
		}
		const res = {
			categories: tempObj.heng || [],
			series: [{
				name: name,
				data: tempObj.zong || []
			}]
		};
		chartData.value = JSON.parse(JSON.stringify(res));
	};
	const checkChart = (index, name, type) => {
		selectTagId.value = index;
		getServerData(name, type);
	}
	const clickBack = () => {
		uni.navigateBack({
			delta: 1
		});
	};

	onLoad((options) => {
		if (options) {
			groupId.value = options.groupId || "";
			getLoongBanknoteEvaluates(groupId.value).then(res => {
				dataObj.value = res.data;
				getServerData(tagList.value[0].name, tagList.value[0].type);
			})
			getTrends(groupId.value).then(res => {
				time.value = res.data.time;
				name.value = res.data.name;
				price.value = res.data.price;
				let trendPrice = res.data.priceVariance;
				if (trendPrice > 0) {
					priceColor.value = '#E74932';
					imageSrc.value = '/static/images/price/priceTrend/up.png';
					priceVariance.value = '+' + trendPrice;
				} else if (trendPrice < 0) {
					priceColor.value = '#00AD72';
					imageSrc.value = '/static/images/price/priceTrend/down.png';
					priceVariance.value = '-' + trendPrice;
				} else {
					priceColor.value = '#2C2E3A';
					imageSrc.value = '';
					priceVariance.value = '+' + trendPrice;
				}
			})
		}
	});
</script>
<style lang="scss" scoped>
	.container {
		width: 750rpx;
		display: flex;
		flex-direction: column;
		overflow: hidden;
		background: #F8F8F8;

		.header {
			width: 750rpx;
			height: 206rpx;
			background: #F5C142;

			.header-little {
				width: 750rpx;
				height: 60rpx;
				margin-top: 118rpx;
				display: flex;
				align-items: center;

				.back-button {
					width: 48rpx;
					height: 48rpx;
					margin-left: 16rpx;
				}

				.title-text {
					width: 136rpx;
					height: 34rpx;
					font-family: PingFangSC, PingFang SC;
					font-weight: 500;
					font-size: 34rpx;
					color: #2C2E3A;
					line-height: 34rpx;
					text-align: left;
					margin-left: 244rpx;
				}
			}
		}

		.middle {
			width: 694rpx;
			height: 198rpx;
			background: #FFFFFF;
			border-radius: 12rpx;
			margin: 20rpx 28rpx;

			.text-name {
				display: block;
				width: 526rpx;
				height: 32rpx;
				font-family: PingFangSC, PingFang SC;
				font-weight: 500;
				font-size: 32rpx;
				color: #2C2E3A;
				line-height: 32rpx;
				text-align: left;
				font-style: normal;
				margin-left: 20rpx;
				margin-top: 26rpx;
			}

			.view-price-little {
				margin-top: 20rpx;
				margin-bottom: 12rpx;



				.text-price-a {
					display: inline-block;
					font-family: DINAlternate, DINAlternate;
					font-weight: bold;
					font-size: 36rpx;
					line-height: 52rpx;
					margin-left: 20rpx;
				}



				.image-trend {
					display: inline-block;
					width: 18rpx;
					height: 28rpx;
					margin-left: 4rpx;

				}

				.text-trend {
					display: inline-block;
					font-family: PingFangSC, PingFang SC;
					font-weight: 400;
					font-size: 30rpx;
					line-height: 30rpx;
					margin-left: 8rpx;
				}
			}

			.text-time {
				width: 202rpx;
				height: 24rpx;
				font-family: PingFangSC, PingFang SC;
				font-weight: 400;
				font-size: 24rpx;
				color: #ABABAB;
				line-height: 24rpx;
				text-align: center;
				font-style: normal;
				margin-left: 20rpx;
			}


		}

		.leg {
			width: 694rpx;
			height: 820rpx;
			background: #FFFFFF;
			border-radius: 12rpx;
			margin-left: 28rpx;
			overflow: hidden;

			.text-title {
				display: block;
				width: 210rpx;
				height: 30rpx;
				font-family: PingFangSC, PingFang SC;
				font-weight: 500;
				font-size: 30rpx;
				color: #2C2E3A;
				line-height: 30rpx;
				text-align: left;
				font-style: normal;
				margin-left: 20rpx;
				margin-top: 38rpx;
			}

			.view-tag {
				width: 694rpx;
				height: 50rpx;
				margin-top: 28rpx;
				display: flex;
				// flex-wrap: nowrap;
				flex-direction: row;
				// border: 1rpx solid;
				overflow-x: scroll;

				.label-tag-select {
					// width: 82rpx;
					flex: 0 0 100rpx;
					height: 48rpx;
					background: #FDF1DE;
					border-radius: 12rpx;
					margin-left: 20rpx;

					display: inline-flex;
					align-items: center;
					justify-content: center;

					font-family: PingFangSC, PingFang SC;
					font-weight: 600;
					font-size: 24rpx;
					color: #B6802B;
					line-height: 24rpx;
				}

				.label-tag-no-select {
					// width: 82rpx;
					flex: 0 0 100rpx;
					height: 48rpx;
					background: #F8F8F8;
					border-radius: 12rpx;
					margin-left: 20rpx;

					display: inline-flex;
					align-items: center;
					justify-content: center;

					font-family: PingFangSC, PingFang SC;
					font-weight: 400;
					font-size: 24rpx;
					color: #2C2E3A;
					line-height: 24rpx;
				}
			}




			.container-eCharts {
				display: flex;
				justify-content: center;
				align-items: center;
				height: 620rpx;
				width: 694rpx;
				margin-top: 30rpx;
				overflow-x: scroll;
				// border: 1rpx solid red;
			}






		}

		.foot1 {
			width: 694rpx;
			height: 80rpx;
			background: #FEFBEB;
			border-radius: 12rpx;
			margin: 24rpx 28rpx 200rpx;
			display: flex;
			align-items: center;
			justify-content: center;

			.image-horn {
				width: 24rpx;
				height: 24rpx;
			}

			.text-remind {
				width: 48rpx;
				height: 24rpx;
				font-family: PingFangSC, PingFang SC;
				font-weight: 600;
				font-size: 24rpx;
				color: #B6802B;
				line-height: 24rpx;
				text-align: left;
				font-style: normal;
				margin-left: 8rpx;
				margin-right: 12rpx;
			}

			.text-intro {
				width: 504rpx;
				height: 24rpx;
				font-family: PingFangSC, PingFang SC;
				font-weight: 400;
				font-size: 24rpx;
				color: #B6802B;
				line-height: 24rpx;
				text-align: left;
				font-style: normal;
			}
		}
	}
</style>