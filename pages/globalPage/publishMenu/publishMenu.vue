<template>
	<view class="view-publish-menu">
		<view class="view-cd-box">
			<view class="view-cz-box">
				<view class="view-cd-ge" @click="clickPurchase">
					<image class="image-cd-tu" src="/static/images/tabbar/buy.png"></image>
					<view class="text-qg">求购</view>
				</view>
				<view class="view-cd-ge" @click="clickSell">
					<image class="image-cd-tu" src="/static/images/tabbar/sell.png"></image>
					<view class="text-qg">出售</view>
				</view>
			</view>
			<image @click="clickBack" style="width: 30rpx; height: 30rpx; margin-top: 50rpx;" src="/static/images/head/close.png"></image>
		</view>
		<view class="view-tishi">
			<label @click="clickBack" class="label-fh">返回</label>
		</view>
	</view>
</template>

<script setup>
	import { ref } from 'vue';
	import { onLoad } from "@dcloudio/uni-app";
	const clickBack = () => {
		uni.navigateBack({
			delta: 1
		})
	};
	const clickSell = () => {
		uni.navigateTo({
			url: '/pages/publish2/detailNew/detailNew?orderType=1'
		})
	}
	const clickPurchase = () => {
		uni.navigateTo({
			url: '/pages/publish2/purchaseDetailNew/purchaseDetailNew?orderType=2'
		});
	}
</script>

<style scoped lang="scss">
	.view-publish-menu {
		display: flex;
		flex-direction: column-reverse;
		align-items: center;
		width: 750rpx;
		height: 100vh;
		font-family: PingFangSC, PingFang SC;
		overflow: hidden;
		margin-left: calc((100vw - 750rpx)/2);

		.view-tishi {
			display: flex;
			flex-direction: column;
			align-items: center;
			width: 750rpx;
			height: 1160rpx;
			background: url('/static/images/tabbar/tip_background.png');
			background-repeat: no-repeat;
			background-size: contain;

			.label-fh {
				height: 84rpx;
				width: 440rpx;
				background: #FFC400;
				border-radius: 48rpx;
				display: flex;
				flex-grow: 0;
				flex-shrink: 0;
				align-items: center;
				justify-content: center;

				color: #FFFFFF;
				font-size: 30rpx;
				font-weight: 400;
				margin-top: 50rpx;
				margin: 750rpx;
			}
		}

		.view-cd-box {
			background: #FFFFFF;
			width: 2250rpx;
			height: 2250rpx;
			border-radius: 300%;
			margin-bottom: -1900rpx;
			display: flex;
			flex-direction: column;
			align-items: center;

			.view-cz-box {
				width: 750rpx;
				display: flex;
				justify-content: space-around;
				margin-top: 80rpx;

				.view-cd-ge {
					display: flex;
					flex-direction: column;
					align-items: center;


					.image-cd-tu {
						width: 80rpx;
						height: 80rpx;
					}

					.text-qg {
						font-size: 28rpx;
						margin-top: 5rpx;
					}
				}

			}
		}
	}
</style>