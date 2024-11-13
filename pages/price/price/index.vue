<template>
	<view class="container">
		<view class="header">
			<view class="header-little">
				<image class="back-button" @click="clickBack" src="/static/images/head/back_image.png"></image>
				<text class="title-text">价格</text>
			</view>

			<view class="tabs">
				<label class="text-tab" @click="clickTab(1)">散钞</label>
				<label class="text-tab" @click="clickTab(2)">标十</label>
				<label class="text-tab" @click="clickTab(3)">标百</label>
				<image class="image-selected-heng" :style="{marginLeft: hengLeft}"
					src="/static/images/price/selected_heng.png"></image>
			</view>
		</view>
		<image class="image-selected-sanjiao" :style="{marginLeft: sanjiaoLeft}"
			src="/static/images/price/selected_sanjiao.png"></image>
		<view class="middle-view">
			<label :class="selectedLabelIndex === index ? 'label-classification-selected' : 'label-classification'"
				@click="getElementAttributes(index,item.id)" v-for="(item, index) in menus" :key="index">
				{{ item.name }}
			</label>
		</view>

		<view class="table-container">
			<view class="view-box-head">
				<view class="view-header-first">{{headerVo.name}}</view>
				<scroll-view :scroll-x="true" class="scroll-gd" :scroll-left="scrollLeft" @scroll="updateScroll">
					<view class="view-header" v-for="(header, index) in headerVo.littleHeaders" :key="index">
						{{ header }}
					</view>
				</scroll-view>
			</view>

			<view class="view-zw"></view>

			<view class="view-box-body" :class="rowIndex%2==0?'row-white':'row-yellow'" 
			v-for="(row, rowIndex) in rows" :key="rowIndex">
				<view class="view-header-cell">{{ row.name }}</view>
				<scroll-view scroll-x="true" class="scroll-list" :scroll-left="scrollLeft" @scroll="updateScroll">
					<view class="content-cell" v-for="(cell, cellIndex) in row.prices" :key="cellIndex">
						{{ cell==0?'--':cell }}
					</view>
				</scroll-view>
			</view>


		</view>

	</view>
</template>
<script setup>
	import {
		ref,
		watch,
		nextTick
	} from 'vue';
	import {
		getLoongBanknoteEvaluateMenus,
		getLoongBanknoteTagGroups
	} from '@/api/product/select.js';
	const hengLeft = ref('100rpx');
	const sanjiaoLeft = ref('110rpx');
	const containerHeight = ref(null);
	// const ifSan = ref(true);
	const allMenus = ref();
	const menus = ref([]);
	const selectedLabelIndex = ref(0);

	const headerVo = ref({
		name: '名称/价格',
		littleHeaders: []
	});
	const rows = ref([]);
	const scrollLeft = ref(0);
	// const throttleTimer = ref(null); // 节流标志

	// 更新滚动偏移量
	const updateScroll = (event) => {
		// console.log('event:' + JSON.stringify(event))
		scrollLeft.value = event.detail.scrollLeft;


	}

	const clickTab = (type) => {
		if (type == 1) {
			hengLeft.value = '100rpx';
			sanjiaoLeft.value = '110rpx';
			menus.value = allMenus.value.sanchao;
		} else if (type == 2) {
			hengLeft.value = '350rpx';
			sanjiaoLeft.value = '360rpx';
			menus.value = allMenus.value.biaoshi;
		} else if (type == 3) {
			hengLeft.value = '600rpx';
			sanjiaoLeft.value = '610rpx';
			menus.value = allMenus.value.biaobai;
		} else {

		}
		selectedLabelIndex.value
		dealPrice(menus.value[0].id);
	};

	const clickBack = () => {
		uni.navigateBack({
			delta: 1
		});
	};

	const getElementAttributes = (index, id) => {
		selectedLabelIndex.value = index;
		dealPrice(id);
	};

	const setActiveTab = (tab) => {
		activeTab.value = tab;
	};

	const setSubTab = (subTab) => {
		selectedSubTab.value = subTab;
	};

	const dealPrice = (evaluateMenuId) => {
		uni.showLoading({
			title: '加载中'
		});
		getLoongBanknoteTagGroups(evaluateMenuId).then(res => {
			// console.log('res:' + JSON.stringify(res))
			headerVo.value.littleHeaders = [];
			let priceList = res.data;
			priceList[0].secondTagList.forEach(priceVo => {
				headerVo.value.littleHeaders.push(priceVo.name);
			});
			rows.value = [];
			priceList.forEach(priceVo => {
				let name = priceVo.name;
				let prices = [];
				priceVo.secondTagList.forEach(temp => {
					prices.push(temp.loongBanknoteTagGroupVo.price);
				})
				rows.value.push({
					name: name,
					prices: prices
				});
			});
		}).finally(() => {
			uni.hideLoading();
			// console.log('headerVo.value:' + JSON.stringify(headerVo.value))
			// console.log('rows.value:' + JSON.stringify(rows.value))
		})

	}

	const onLoad = () => {
		getLoongBanknoteEvaluateMenus().then(res => {
			// console.log('res:' + JSON.stringify(res))
			allMenus.value = res.data;
			menus.value = allMenus.value.sanchao;
			dealPrice(menus.value[0].id);
		})
		uni.getSystemInfo({
			success: function(res) {
				// console.log(res)
				const windowHeight = res.windowHeight;
				const windowWidth = res.windowWidth;
				const bei = 750 / windowWidth;
				const height = bei * windowHeight;
				const heightTemp = height - 420;
				containerHeight.value = heightTemp + 'rpx';
			}
		});


	};


	onLoad();
</script>
<style lang="scss" scoped>
	.label-common-big {
		display: inline-flex;
		justify-content: center;
		align-items: center;
		padding: 12rpx 28rpx;
		margin-right: 20rpx;
		border-radius: 12rpx;
		white-space: nowrap;


		font-family: PingFangSC, PingFang SC;
		font-weight: 600;
		font-size: 26rpx;
		line-height: 26rpx;
		text-align: left;
		font-style: normal;
		height: 50rpx;
	}

	.container {
		width: 750rpx;
		display: flex;
		flex-direction: column;
		// overflow: hidden;
		background: rgba(255, 255, 255, 1);
		height: 100vh;

		.header {
			width: 750rpx;
			height: 272rpx;
			background: #F5C142;

			.header-little {
				width: 750rpx;
				height: 60rpx;
				margin-top: 100rpx;
				display: flex;
				align-items: center;

				.back-button {
					width: 48rpx;
					height: 48rpx;
					margin-left: 16rpx;
				}

				.title-text {
					width: 68rpx;
					height: 34rpx;
					font-family: PingFangSC, PingFang SC;
					font-weight: 500;
					font-size: 34rpx;
					color: #2C2E3A;
					line-height: 34rpx;
					text-align: left;
					margin-left: 278rpx;
				}
			}

			.tabs {
				width: 750rpx;
				height: 60rpx;
				margin-top: 50rpx;

				.text-tab {
					font-family: PingFangSC, PingFang SC;
					font-weight: 400;
					font-size: 30rpx;
					color: #656565;
					line-height: 30rpx;
					text-align: center;
					font-style: normal;
					margin-left: 94rpx;
					margin-right: 94rpx;
				}

				.image-selected-heng {
					width: 52rpx;
					height: 8rpx;
					display: block;
					margin-top: 10rpx;
				}
			}
		}

		.image-selected-sanjiao {
			width: 22rpx;
			height: 10rpx;
		}

		.middle-view {
			height: 80rpx;
			// border-style: dotted;
			margin-top: 24rpx;
			margin-bottom: 10rpx;
			display: flex;
			flex-wrap: nowrap;
			overflow-x: auto;
			white-space: nowrap;
			padding: 10rpx;
			// margin-left: 24rpx;

			.label-classification {
				@extend .label-common-big;
				background: #F8F8F8;
				color: #2C2E3A;
			}

			.label-classification-selected {
				@extend .label-common-big;
				background: #FDF1DE;
				color: #B6802B;
			}
		}


		.table-container {
			width: 750rpx;
			flex: 1;
			overflow-y: auto;
			padding-bottom: 0;
			margin-bottom: 0;

			.view-box-head {
				width: 750rpx;
				height: 92rpx;
				display: flex;
				flex-direction: row;
				position: fixed;
				z-index: 20;
				background: #F8F8F8;

				.view-header-first {
					display: inline-flex;
					align-items: center;
					justify-content: center;
					font-family: PingFangSC, PingFang SC;
					font-weight: 400;
					font-size: 28rpx;
					color: #ABABAB;
					line-height: 28rpx;
					width: 240rpx;
					// flex: 0 0 240rpx;
					height: 92rpx;
					white-space: normal;
					border-right: 1rpx solid #D8D8D8;
				}

				.scroll-gd {

					// width: 700rpx;
					border: 1rpx red;
					width: 510rpx;
					height: 92rpx;

					white-space: nowrap;
					overflow-x: scroll;

					.view-header {
						display: inline-flex;
						align-items: center;
						justify-content: center;
						// flex-wrap: wrap;
						text-align: center;
						vertical-align: middle;
						font-family: PingFangSC, PingFang SC;
						font-weight: 400;
						font-size: 28rpx;
						color: #ABABAB;
						line-height: 28rpx;
						width: 200rpx;
						// flex: 0 0 200rpx;
						height: 92rpx;
						border-left: 1rpx solid #D8D8D8;
						white-space: normal
					}
				}
			}

			.view-zw {
				margin-top: 92rpx;
			}

			.view-box-body {
				width: 750rpx;
				height: 124rpx;
				display: flex;
				flex-direction: row;

				.view-header-cell {
					display: inline-flex;
					align-items: center;
					justify-content: center;
					text-align: center;
					vertical-align: middle;
					font-family: PingFangSC, PingFang SC;
					font-weight: 400;
					font-size: 28rpx;
					color: #2C2E3A;
					line-height: 28rpx;
					width: 240rpx;
					height: 124rpx;
					white-space: normal;
					border-right: 1rpx solid #D8D8D8;
				}

				.scroll-list {
					width: 510rpx;
					white-space: nowrap;
					overflow-x: scroll;

					.content-cell {
						display: inline-flex;
						align-items: center;
						justify-content: center;
						text-align: center;
						vertical-align: middle;
						font-family: PingFangSC, PingFang SC;
						font-weight: 400;
						font-size: 28rpx;
						color: #2C2E3A;
						line-height: 28rpx;
						width: 200rpx;
						height: 124rpx;
						white-space: normal;
						border-left: 1rpx solid #D8D8D8;
						// border-left: 1rpx solid red;
						// border-bottom: 1rpx solid #D8D8D8;
					}

				}


			}














			.row-white {
				background: #FFFFFF;
			}

			.row-yellow {
				background: #FEFBEB;
			}

		}

	}
</style>