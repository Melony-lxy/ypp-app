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
		<view class="middle-view" v-if="ifSan==true">
			<label :class="selectedLabelIndex === index ? 'label-classification-selected' : 'label-classification'"
				@click="getElementAttributes(index)" v-for="(item, index) in menus" :key="index">
				{{ item.name }}
			</label>
		</view>
		<view class="table-container" :style="{ height: containerHeight}">
		    <view class="table">
		      <!-- 表头 -->
		      <view class="row header-row">
		        <view class="cell header-cell" v-for="(header, index) in headers" :key="index">{{ header }}</view>
		      </view>
		      <!-- 表格内容 -->
		      <view class="row" v-for="(row, rowIndex) in rows" :key="rowIndex">
		        <view class="cell sticky-col">{{ row.name }}</view>
		        <view class="cell" v-for="(cell, cellIndex) in row.data" :key="cellIndex">{{ cell }}</view>
		      </view>
		    </view>
		  </view>
	</view>
</template>
<script setup>
	import {
		ref
	} from 'vue';
	import {
		getLoongBanknoteEvaluateMenus
	} from '@/api/product/select.js';
	const hengLeft = ref('100rpx');
	const sanjiaoLeft = ref('110rpx');
	const containerHeight = ref(null);
	const ifSan = ref(true);
	const menus = ref([]);
	const selectedLabelIndex = ref(0);
	
	const headers = ref(["名称 价格", "带4", "无4", "无47", "带4", "无4", "无47", "带4", "无4", "无47"]);
	const rows = ref([
	  { name: "尾 (101、201、501)", data: ["2345", "1998099", "1998099","2345", "1998099", "1998099","2345", "1998099", "1998099"] },
	  { name: "标签名称2", data: ["2345", "1998099", "1998099","2345", "1998099", "1998099","2345", "1998099", "1998099"] },
	  { name: "标签名称3", data: ["2345", "1998099", "1998099","2345", "1998099", "1998099","2345", "1998099", "1998099"] },
	  { name: "标签名称3", data: ["2345", "1998099", "1998099","2345", "1998099", "1998099","2345", "1998099", "1998099"] },
	  { name: "标签名称3", data: ["2345", "1998099", "1998099","2345", "1998099", "1998099","2345", "1998099", "1998099"] },
	  { name: "标签名称3", data: ["2345", "1998099", "1998099","2345", "1998099", "1998099","2345", "1998099", "1998099"] },
	  { name: "标签名称3", data: ["2345", "1998099", "1998099","2345", "1998099", "1998099","2345", "1998099", "1998099"] },
	  { name: "标签名称3", data: ["2345", "1998099", "1998099","2345", "1998099", "1998099","2345", "1998099", "1998099"] },
	  { name: "标签名称3", data: ["2345", "1998099", "1998099","2345", "1998099", "1998099","2345", "1998099", "1998099"] },
	  { name: "标签名称3", data: ["2345", "1998099", "1998099","2345", "1998099", "1998099","2345", "1998099", "1998099"] },
	  { name: "标签名称3", data: ["2345", "1998099", "1998099","2345", "1998099", "1998099","2345", "1998099", "1998099"] },
	  { name: "标签名称3", data: ["2345", "1998099", "1998099","2345", "1998099", "1998099","2345", "1998099", "1998099"] },
	  { name: "标签名称3", data: ["2345", "1998099", "1998099","2345", "1998099", "1998099","2345", "1998099", "1998099"] },
	  { name: "标签名称3", data: ["2345", "1998099", "1998099","2345", "1998099", "1998099","2345", "1998099", "1998099"] },
	  { name: "标签名称3", data: ["2345", "1998099", "1998099","2345", "1998099", "1998099","2345", "1998099", "1998099"] },
	  { name: "标签名称3", data: ["2345", "1998099", "1998099","2345", "1998099", "1998099","2345", "1998099", "1998099"] },
	  { name: "标签名称3", data: ["2345", "1998099", "1998099","2345", "1998099", "1998099","2345", "1998099", "1998099"] },
	  { name: "标签名称3", data: ["2345", "1998099", "1998099","2345", "1998099", "1998099","2345", "1998099", "1998099"] },
	  { name: "标签名称4", data: ["--", "1998099", "1998099","--", "1998099", "1998099","--", "1998099", "1998099"] },
	]);

	const clickTab = (type) => {
		if (type == 1) {
			hengLeft.value = '100rpx';
			sanjiaoLeft.value = '110rpx';
		} else if (type == 2) {
			hengLeft.value = '350rpx';
			sanjiaoLeft.value = '360rpx';
		} else if (type == 3) {
			hengLeft.value = '600rpx';
			sanjiaoLeft.value = '610rpx';
		} else {

		}
	};
	
	const clickBack = () => {
		uni.navigateBack({
			delta: 1
		});
	};

	const getElementAttributes = (index) => {
		selectedLabelIndex.value = index;
	};

	const setActiveTab = (tab) => {
		activeTab.value = tab;
	};

	const setSubTab = (subTab) => {
		selectedSubTab.value = subTab;
	};

	const onLoad = () => {
		getLoongBanknoteEvaluateMenus().then(res => {
			sanjiaoLeft.value = true;
			menus.value = res.data.sanchao;
		})
		uni.getSystemInfo({
			success: function (res) {
				// console.log(res)
				const windowHeight = res.windowHeight;
				const windowWidth = res.windowWidth;
				const bei = 750/windowWidth;
				const height = bei*windowHeight;
				const heightTemp =  height - 420;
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
		overflow: hidden;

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

			overflow: auto;

			width: 100%;
			  height: 600rpx; 
			  margin-bottom: 0;

			.table {
				display: table;
				width: 100%;
				border-collapse: collapse;

				.row {
					display: table-row;
				}

				.cell {
					display: table-cell;
					padding: 10px;
					border: 1px solid #ddd;
					text-align: center;
				}

				.header-cell {
					background-color: #f5f5f5;
					font-weight: bold;
					position: sticky;
					top: 0;
					/* 固定表头 */
					z-index: 2;
					/* 确保表头位于内容上层 */
				}

				.sticky-col {
					background-color: #fff;
					position: sticky;
					left: 0;
					/* 固定第一列 */
					z-index: 1;
					/* 确保列固定后在表头下方 */
				}
			}

		}



	}
</style>