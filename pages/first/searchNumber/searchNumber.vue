<template>
	<view class="container-xunhao">
		<!-- <view class="view-header-box">
			<view class="view-header1">
				<image @click="clickBack" class="back-button" src="/static/images/head/back_image.png"></image>
				<view class="title-xq">一键寻号</view>
			</view>
			<view class="view-header2">
				<view class="view-pp" @click="clickPipei">
					<view class="text-kpp">{{matchSelectList[selectIndex]}}
						<image class="image-kpp" src="/static/images/warehouse/numberDetail/up_down_blue.png"></image>
					</view>
				</view>
				<image class="image-search" src="/static/images/warehouse/numberDetail/search.png"></image>
				<input v-model="fuzzyStr" type="text" maxlength="10" class="number-serach-input" confirm-type="search" @confirm="clickSearch" placeholder="输入至少3位号码" placeholder-style="font-family: PingFangSC, PingFang SC;font-weight: 500;font-size: 26rpx;color: #C2C2C2;line-height: 26rpx; margin-left: 15rpx;" />
				<image v-if="fuzzyStr" @click="clickClearNum" class="image-clear" src="/static/images/warehouse/numberDetail/num-clear.png"></image>
				<image class="image-split-line" src="/static/images/warehouse/numberDetail/split-line.png"></image>
				<text class="text-search" @click="clickSearch">搜索</text>
			</view>
			<view class="view-header3"></view>
		</view> -->
		<!-- <view>
			<uni-popup ref="popChaxun" type="left" mask-background-color="rgba(248, 248, 248, 0)">
				<view class="pop-chaxun">
					<image class="image-heijian" src="/static/images/warehouse/numberDetail/white_jian.png"></image>
					<view class="view-box">
						<text class="text-xuanze-zi" :class="selectIndex==index?'text-xuanze-zi-select':''" @click="clickXuanze(index)" v-for="(item,index) in matchSelectList" :key="index">{{item}}</text>
					</view>
				</view>
			</uni-popup>
		</view> -->
		<sliderQRcode />
	</view>
</template>

<script setup>
	import { ref, reactive, computed } from 'vue';
	import customRefresher from '@/components/custom-refresher/custom-refresher.vue';
	import customNomore from '@/components/custom-nomore/custom-nomore.vue';
	import { onLoad, onShow } from "@dcloudio/uni-app";

	const fuzzyStr = ref('');

	const clickBack = () => {
		uni.navigateBack({
			delta: 1
		});
	};
	const clickSearch = () => {
		if (fuzzyStr.value.length < 3) {
			uni.showToast({
				title: '号码位数至少3位',
				icon: 'none'
			})
			return;
		}

	};
	const clickClearNum = () => {
		fuzzyStr.value = '';
	};
	const clickPipei = () => {
		popChaxun.value.open();
	}
</script>

<style scoped lang="scss">
	.container-xunhao {
		width: 750rpx;
		height: 100vh;
		display: flex;
		flex-direction: column;
		font-family: PingFangSC, PingFang SC;

		.view-header-box {
			width: 750rpx;
			background: #FFFFFF;
			display: flex;
			flex-direction: column;

			.view-header1 {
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

				.title-xq {
					font-weight: 500;
					font-size: 34rpx;
					color: #2C2E3A;
					line-height: 34rpx;
					margin-left: 244rpx;
				}
			}

			.view-header2 {
				width: 694rpx;
				height: 72rpx;
				margin-top: 35rpx;
				margin-left: 28rpx;
				display: flex;
				flex-direction: row;
				align-items: center;
				background: #F8F8F8;
				border-radius: 12rpx;
				position: relative;

				.view-pp {
					display: flex;
					align-items: center;
					left: 28rpx;

					.image-kpp {
						width: 20rpx;
						height: 24rpx;
						margin-left: 4rpx;
					}

					.text-kpp {
						margin-left: 2rpx;
						font-weight: 600;
						font-size: 30rpx;
						color: #1FADF3;
						line-height: 30rpx;
						display: flex;
						align-items: center;
						justify-content: center;
					}
				}



				.image-search {
					width: 28rpx;
					height: 28rpx;
					position: absolute;
					left: 20rpx;
				}

				.image-clear {
					width: 84rpx;
					height: 72rpx;
					padding: 22rpx 28rpx;
				}

				.image-split-line {
					width: 2rpx;
					height: 68rpx;
					margin-top: 2rpx;
					margin-bottom: 2rpx;
				}

				.number-serach-input {
					height: 72rpx;
					padding-left: 64rpx;
					flex: 1;
					font-weight: 500;
					font-size: 26rpx;
					line-height: 26rpx;
				}

				.text-search {
					font-weight: 500;
					font-size: 30rpx;
					color: #FFC400;
					line-height: 30rpx;
					width: 108rpx;
					height: 72rpx;
					display: flex;
					align-items: center;
					justify-content: center;
				}
			}

			.view-header3 {}
		}


	}
</style>