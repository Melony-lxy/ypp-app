<template>
	<view class="view-hot">
		<view class="view-header" :style="{ opacity: headerOpacity, pointerEvents: headerOpacity<0.2 ? 'none' : 'auto' }">
			<image v-if="headerOpacity>=0.2" class="back-button" @click="clickBack" src="/static/images/head/back_image.png"></image>
			<text class="title-text">2024龙年贺岁纪念钞</text>
		</view>
		<z-paging class="view-body" ref="pagingHot" :fixed="false" v-model="dataList" :default-page-no="0" :default-page-size="10" @query="queryList" @scroll="scrollMethod" :auto-clean-list-when-reload="true" :auto-scroll-to-top-when-reload="false">
			<template #refresher="{ refresherStatus }">
				<customRefresher :status="refresherStatus" />
			</template>
			<template #loadingMoreNoMore>
				<customNomore />
			</template>

			<view class="view-pageing-head">
				<image v-if="headerOpacity<0.2" @click="clickBack" class="back-button" src="/static/images/head/product_back.png" />
				<view class="view-price-box">
					<view class="view-price">¥76.00</view>
					<view class="view-time">散钞价格 2025-04-03</view>
				</view>
			</view>
			<view class="view-content">
				<view class="view-select-tou" :style="{ }"></view>
				<view class="view-list-box">
					<view style=" height: 200rpx; margin-top: 50rpx;" v-for="(item,index) in dataList">{{item}}</view>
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
	import { ref, computed } from 'vue';
	import { onLoad } from "@dcloudio/uni-app";
	import { BanknoteCaregoryEnum } from '@/enum/BanknoteCaregoryEnum.js';
	import customRefresher from '@/components/custom-refresher/custom-refresher.vue';
	import customNomore from '@/components/custom-nomore/custom-nomore.vue';
	import FilterTag from '@/components/filterTag/FilterTag222.vue';
	import { getCalculateRatio } from '@/utils/common';

	const topVo = ref(0);
	const changeTop = ref(0);
	const headerOpacity = ref(0);

	const pagingHot = ref(null);
	const dataList = ref([]);

	const clickBack = () => {
		uni.navigateBack({
			delta: 1
		});
	};

	const scrollMethod = (e) => {
		const scrollTop = e.detail.scrollTop;
		if (scrollTop <= topVo.value) {
			headerOpacity.value = 1 - (topVo.value - scrollTop) / topVo.value;
		} else {
			if (headerOpacity.value < 1) {
				headerOpacity.value = 1;
			}
		}
	};

	//接口调用
	const queryList = (pageNo, pageSize) => {
		pagingHot.value.completeByNoMore([1, 2, 3, 4, 5, 6, 7, 8, 9], false);
	};

	onLoad(() => {
		getCalculateRatio().then(res => {
			topVo.value = 164 * res;
			changeTop.value = 206 * res;
		});
		// productCategoryId.value = options.productCategoryId || "";
		// if (BanknoteCaregoryEnum.SNAKE_2025_BANKNOTE.code == productCategoryId.value) {
		// 	productPic.value = '/static/images/hotTopic/snake_background.png';
		// 	productName.value = BanknoteCaregoryEnum.SNAKE_2025_BANKNOTE.info;
		// } else if (BanknoteCaregoryEnum.LOONG_2024_BANKNOTE.code == productCategoryId.value) {
		// 	productPic.value = '/static/images/hotTopic/loong_background.png';
		// 	productName.value = BanknoteCaregoryEnum.LOONG_2024_BANKNOTE.info;
		// } else {}
	});
</script>

<style scoped lang="scss">
	.view-hot {
		width: 100vw;
		height: 100vh;
		font-family: PingFangSC, PingFang SC;
		display: flex;
		flex-direction: column;
		overflow: hidden;
		background: #F8F8F8;

		.view-header {
			width: 100vw;
			height: 206rpx;
			padding-top: 126rpx;
			background: #FFFFFF;
			position: fixed;
			top: 0;
			z-index: 10;
			display: flex;
			justify-content: center;

			.back-button {
				width: 44rpx;
				height: 44rpx;
				position: absolute;
				left: 28rpx;
			}

			.title-text {
				font-weight: 500;
				font-size: 34rpx;
				color: #2C2E3A;
				line-height: 34rpx;
			}
		}


		.view-body {
			flex: 1;
			width: 100vw;
			position: relative;
			display: flex;
			flex-direction: column;
			overflow-y: auto;



			.view-pageing-head {
				width: 100vwx;
				height: 512rpx;
				background: url('/static/images/hotTopic/loong_header.png');
				background-repeat: repeat-x;
				background-size: contain;
				background-position: left;
				position: relative;
				display: flex;
				justify-content: center;

				.back-button {
					width: 56rpx;
					height: 56rpx;
					position: absolute;
					left: 28rpx;
					top: 108rpx;
				}

				.view-price-box {
					width: 552rpx;
					height: 60rpx;
					margin-top: 402rpx;
					background: #FFFFFF;
					border-radius: 30rpx;
					display: flex;
					align-items: center;

					.view-price {
						font-weight: 600;
						font-size: 28rpx;
						color: #FF5500;
						line-height: 36rpx;
						margin-left: 86rpx;
					}

					.view-time {
						font-weight: 400;
						font-size: 24rpx;
						color: #ABABAB;
						line-height: 24rpx;
						margin-left: 8rpx;
					}
				}

			}

			.view-content {
				width: 100vw;
				margin-top: -24rpx;
				background: #F8F8F8;
				border-radius: 24rpx 24rpx 0rpx 0rpx;
				position: relative;
				height: auto;
				display: flex;
				flex-direction: column;
				.view-select-tou {
					height: 136rpx;
					margin-top: 20rpx;
					margin-left: 28rpx; 
					margin-right: 28rpx;
					background: linear-gradient(180deg, #FFF6E9 0%, #FFFFFF 100%);
					box-shadow: inset 0rpx 2rpx 0rpx 0rpx #FFFFFF;
					border-radius: 12rpx 12rpx 0rpx 0rpx;
					position: sticky;
					top: 200rpx;
					z-index: 20;
				}

				.view-list-box {
					background: linear-gradient(180deg, #FFFFFF 0%, #FFFFFF 100%);
					border-radius: 0rpx 0rpx 12rpx 12rpx;
					margin: 0 28rpx;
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