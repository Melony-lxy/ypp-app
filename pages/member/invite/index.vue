<template>
	<view class="container">
		<view class="header">
			<view class="header-little">
				<image @click="clickBack" class="back-button" src="/static/images/head/back_image.png"></image>
				<text class="title-text">邀请好友</text>
			</view>
		</view>


		<view class="view-neck">
			<view class="view-white">
				<!-- <QRCode :url="'https://www.yipinhui.shop/jump_download_android.html?inviteCode='+inviteCode"
					:width="170" :height="170" /> -->
				<image :src="qrCodeUrl" style="width: 170rpx;height: 170rpx" />
				<image class="image-logo" src="/static/logo/mipmap-hdpi/1024-1024.png" />
			</view>
			<label class="label-yaoqingma">{{inviteCode}}</label>

		</view>

		<view class="view-button">

		</view>
		<view class="view-temp">
			<label class="label-button" @click="clickShare">立即邀请</label>
		</view>
		<!-- <image v-if="imagePath" :src="imagePath"
			style="width: 335px; height:666px; border: 1rpx solid red; background: red;" /> -->
	</view>
	<view class="container-huabu">
		<canvas canvas-id="myCanvas" style="width: 335px; height:666px;" @touchstart="handleCanvasTouchStart"></canvas>

	</view>
</template>

<script setup>
	import {
		ref,
		watch
	} from 'vue';
	import {
		getInviteCode
	} from '@/api/member/member.js'
	import {
		onLoad,
	} from "@dcloudio/uni-app";
	import QRCode from 'qrcode-generator';
	const inviteCode = ref("");
	const appUrl = ref("");
	const qrCodeUrl = ref("");
	const imagePath = ref("");

	const clickBack = () => {
		uni.navigateBack({
			delta: 1
		});
	};
	const clickShare = () => {

		generateImage();
	};

	// 生成图片
	const generateImage = () => {
		const ctx = uni.createCanvasContext('myCanvas');

		const backgroundImage = '/static/images/member/background_image.png'; // 替换为你的背景图路径
		ctx.drawImage(backgroundImage, 0, 0, 335, 666); // 画布的宽高



		// 绘制背景框
		ctx.setFillStyle('rgba(255, 255, 255, 0.3)'); // 背景框的颜色
		ctx.fillRect(125, 618, 85, 20); // 绘制背景框
		ctx.setLineJoin('round'); // 设置线条连接处为圆角
		ctx.setLineCap('round'); // 设置线条端点为圆角


		ctx.setFillStyle('#F5C242'); // 文字颜色
		ctx.setFontSize(14); // 字体大小
		ctx.fillText(inviteCode.value, 140, 633); // 绘制每个号码


		const qrCodeSize = 85; // 二维码的大小
		// 绘制二维码
		ctx.drawImage(qrCodeUrl.value, 125, 523, qrCodeSize, qrCodeSize);

		const backgroundImageLogo = '/static/logo/mipmap-hdpi/1024-1024.png'; // 替换为你的背景图路径
		ctx.drawImage(backgroundImageLogo, 160, 558, 15, 15); // 画布的宽高

		// 完成绘制后，导出图片
		ctx.draw(false, () => {
			uni.canvasToTempFilePath({
				canvasId: 'myCanvas',
				success: (res) => {
					imagePath.value = res.tempFilePath;
					// console.log(JSON.stringify(res.tempFilePath))

					uni.shareWithSystem({
						summary: '',
						// href: 'https://www.yipinhui.shop/privacy_policy.html',
						imageUrl: imagePath.value,
						success() {
							// 分享完成，请注意此时不一定是成功分享
						},
						fail() {
							// 分享失败
						}
					})



				},
				fail: (err) => {
					// console.log('生成图片失败', err);
				}
			});
		});


	};




	// 生成二维码函数
	const generateQRCode = (inviteCode) => {
		const qr = QRCode(0, 'L'); // 0: QR_CODE_VERSION, 'L': Error Correction Level
		qr.addData(appUrl.value);
		qr.make();
		const qrCodeImageUrl = qr.createDataURL(4); // 4: Image size
		qrCodeUrl.value = qrCodeImageUrl;
	};


	onLoad(() => {
		getInviteCode().then(res => {
			// console.log('res1:' + JSON.stringify(res))
			if (res.code == 200) {
				inviteCode.value = res.data.inviteCode;
				appUrl.value = res.data.url;

				generateQRCode(inviteCode.value);
			}
		})

		// let res = {
		// 	"msg": "操作成功",
		// 	"code": 200,
		// 	"data": {
		// 		"inviteCode": "000030",
		// 		"url": "https://www.yipinhui.shop/jump_download.html?inviteCode=000030"
		// 	}
		// };
		// inviteCode.value = res.data.inviteCode;
		// appUrl.value = res.data.url;
		// generateQRCode(inviteCode.value);


	});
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
				position: relative;
				// border: 1rpx solid red;
				display: flex;
				align-items: center;
				justify-content: center;

				.image-logo {
					width: 30rpx;
					height: 30rpx;
					position: absolute;
					// left: 70rpx;
					// top: 70rpx;
				}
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

			.view-qrcode {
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

		.view-temp {
			width: 750rpx;
			height: 200rpx;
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

	.container-huabu {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		// padding: 20rpx;

		position: fixed;
		z-index: 999;
	}
</style>