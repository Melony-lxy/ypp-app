<template>
	<view class="container">
		<view class="header">
			<view class="header-little">
				<image @click="clickBack" class="back-button" src="/static/images/head/back_image.png"></image>
				<text class="title-text">邀请好友</text>
			</view>
		</view>


		<view class="view-neck">
			<!-- <view class="view-qrcode">
				<QRCode url="https://example.com" :width="170" :height="170" />
			</view> -->
			<view class="view-white">
				<QRCode url="https://example.com" :width="170" :height="170" />
			</view>
			<label class="label-yaoqingma">{{inviteCode}}</label>
			
		</view>

		<view class="view-button">
			
		</view>
		<view class="view-temp">
			<label class="label-button">立即邀请</label>
		</view>
		
	</view>

</template>

<script setup>
	import {
		ref
	} from 'vue';
	import {
		getInviteCode
	} from '@/api/member/member.js'
	import QRCode from '@/components/qrcode/QRCode.vue';
	const inviteCode = ref("");
	const appUrl = ref("");

	const clickBack = () => {
		uni.navigateBack({
			delta: 1
		});
	};
	const cilckRecordDetail = () => {
		uni.navigateTo({
			url: '/pages/warehouse/recordDetail/index'
		});
	};

	const onLoad = () => {
		getInviteCode().then(res => {
			// console.log('res1:' + JSON.stringify(res))
			if (res.code == 200) {
				inviteCode.value = res.data.inviteCode;
				appUrl.value = res.data.url;
			}
		})

	};


	onLoad();
</script>

<style scoped lang="scss">
	.container {
		width: 750rpx;
		// height: 100vh;
		display: flex;
		flex-direction: column;
		// position: relative;

		.header {
			width: 750rpx;
			height: 206rpx;
			background: #FFFFFF;
			position: fixed;
			z-index: 5;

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

		.view-neck {
			margin-top: 226rpx;
			width: 670rpx;
			height: 1332rpx;
			margin-left: 40rpx;
			// margin-top: 20rpx;
			display: flex;
			flex-direction: column;
			background-image: url('/static/images/member/background_image.png');
			background-size: cover;
			background-position: center;
			background-repeat: no-repeat;
			z-index: 2;

			.view-white {
				width: 170rpx;
				height: 170rpx;
				background: #FFFFFF;
				margin-left: 250rpx;
				margin-top: 1046rpx;
			}

			.label-yaoqingma {
				display: inline-flex;
				align-items: center;
				justify-content: center;
				width: 170rpx;
				height: 40rpx;
				margin-left: 250rpx;
				margin-top: 26rpx;
				background: rgba(255, 255, 255, 0.3);
				border-radius: 22rpx;

				font-family: PingFangSC, PingFang SC;
				font-weight: 500;
				font-size: 28rpx;
				color: #F5C242;
				line-height: 28rpx;
				text-align: center;
				font-style: normal;
			}
			
			.view-qrcode{
				width: 170rpx;
				height: 170rpx;
				border-style: solid;
				margin-left: 150rpx;
				margin-top: 500rpx;
			}
		}

		.view-button {
			// position: fixed;
			
			width: 750rpx;
			height: 458rpx;
			margin-top: -230rpx;
			// border-style: dotted;
			background-image: url('/static/images/member/bottom_image.png');
			background-size: cover;
			background-position: center;
			background-repeat: no-repeat;
			z-index: 1;

			
		}
		
		.view-temp{
			width: 750rpx;
			height:200rpx;
			// border: 1rpx solid;
			// background: #FFFFFF;
			position: fixed;
			bottom: 0;
			z-index: 6;
			background: linear-gradient(to bottom, rgba(255, 196, 0, 0.1), rgba(255, 255, 255, 0.1));

			.label-button {
				width: 670rpx;
				height: 104rpx;
				background: #FFC400;
				border-radius: 52rpx;
				margin-left: 40rpx;
				margin-top: 40rpx;
				display: flex;
				align-items: center;
				justify-content: center;
			
				font-family: PingFangSC, PingFang SC;
				font-weight: 600;
				font-size: 34rpx;
				color: #FFFFFF;
				line-height: 34rpx;
				text-align: left;
				font-style: normal;
				
				
			}
			
		}
		

	}
</style>