<template>
	<view class="container">
		<view class="view-header">
			<image @click="clickBack" class="back-button" src="/static/images/head/back_image.png"></image>
			<text class="title-text">我的议价</text>
		</view>
		<view class="view-tab">
			<view class="view-tab-little" v-for="(item,index) in tabList" @click="clickSelectTab(index)">
				<view :class="index==selectTabIndex?'text-tab-title-selected':'text-tab-title-unselected'">{{item}}
				</view>
				<image class="image-xuanze" v-if="index==selectTabIndex"
					src="/static/images/discussPrice/xuanzhong_yellow.png" />
			</view>
		</view>
		<view class="view-body">

		</view>
	</view>
</template>

<script setup>
	import {
		ref
	} from 'vue';
	const selectTabIndex = ref(0)
	const tabList = ref(['全部', '已回复', '未回复', '已失效', '已完成']);
	const clickBack = () => {
		uni.navigateBack({
			delta: 1
		});
	};
	const clickSelectTab = (index) => {
		selectTabIndex.value=index;
	};
</script>

<style scoped lang="scss">
	.container {
		width: 750rpx;
		height: 100vh;
		background: #FFFFFF;
		display: flex;
		flex-direction: column;
		font-family: PingFangSC, PingFang SC;

		.view-header {
			width: 750rpx;
			height: 206rpx;
			padding-top: 80rpx;
			background: #FFFFFF;
			display: flex;
			flex-direction: row;
			align-items: center;
			border-bottom: 2rpx solid #F3F3F3;

			.back-button {
				width: 48rpx;
				height: 48rpx;
				margin-left: 16rpx;
			}

			.title-text {
				font-weight: 500;
				font-size: 34rpx;
				color: #2C2E3B;
				line-height: 34rpx;
				margin-left: 244rpx;
			}
		}

		.view-tab {
			width: 750rpx;
			height: 80rpx;
			background: #FFFFFF;
			display: flex;
			flex-direction: row;
			padding-left: 28rpx;

			.view-tab-little {
				display: flex;
				flex-direction: column;
				// border: 1rpx solid;
				align-items: center;
				justify-content: center;
				margin-right: 44rpx;

				.text-tab-title-selected {
					font-weight: 600;
					font-size: 32rpx;
					color: #2C2E3A;
					line-height: 32rpx;
				}

				.text-tab-title-unselected {

					font-weight: 400;
					font-size: 28rpx;
					color: #ABABAB;
					line-height: 28rpx;
				}

				.image-xuanze {
					width: 52rpx;
					height: 8rpx;
					margin-top: 4rpx;
				}
			}


		}

		.view-body {
			flex: 1;
			display: flex;
			flex-direction: column;
			padding-left: 40rpx;
			background: #F8F8F8;


		}
	}
</style>