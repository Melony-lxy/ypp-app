<template>
	<view class="container">
		<view class="header">
			<image @click="clickBack" class="back-button" src="/static/images/head/back_image.png"></image>
			<text class="title-text">邀请好友</text>
			<image @click="clickShare" class="share-button" src="/static/images/member/share.png"></image>
		</view>


		<view class="view-neck">
			<view class="view-content-box">
				<view class="view-content-head-box">
					<image class="avatar-image" :src="avatar"></image>
					<view class="text-name">{{nickName}}</view>
					<view class="text-member-code">会员码:{{memberNumber}}</view>
				</view>
				<image class="image-yinhao" style="margin-left: 46rpx; margin-top: 48rpx;" src="/static/images/member/up_yinhao.png"></image>
				<view class="view-ljnw"> 每一次收藏都是传承的开始，连接财富，连接你我……</view>
				<image class="image-yinhao" style="margin-left: 580rpx; margin-top: 0rpx;" src="/static/images/member/down_yinhao.png"></image>
				<view class="view-wd">我的邀请码</view>
				<view class="view-yqm">{{inviterCode2}}</view>
				<view class="view-smzcts">扫码注册或注册时填写邀请码， 即可接受邀请</view>
				<view class="view-invite-code">
					<image class="image-invite-code" :src="qrCodeUrl"></image>
					<image class="image-logo" src="/static/logo/mipmap-hdpi/1024-1024.png" />
				</view>
			</view>
			<view class="view-button" style="margin-left: 100rpx;" @click="saveToAlbum">
				<image class="image-button" src="/static/images/member/download.png"></image>
				下载到相册
			</view>
			<view class="view-button" style="margin-left: 270rpx;" @click="clickShare">
				<image class="image-button" src="/static/images/member/share_big.png"></image>
				分享
			</view>
		</view>
		<!-- <image style="width: 670rpx; height: 888rpx; z-index: 9999;" v-if="imagePath" :src="imagePath"></image> -->
	</view>
	<view class="container-huabu">
		<canvas canvas-id="myCanvas" style="width: 335px; height:444px;" @touchstart="handleCanvasTouchStart"></canvas>
	</view>
</template>

<script setup>
	import { ref, watch, computed } from 'vue';
	import { onLoad } from "@dcloudio/uni-app";
	import QRCode from 'qrcode-generator';
	import store from '@/store';
	import config from '@/config';

	const nickName = computed(() => store.state.user.nickName);
	const avatar = computed(() => store.state.user.avatar);
	const inviterCode2 = computed(() => store.state.user.inviterCode2);
	const memberNumber = computed(() => store.state.user.memberNumber);

	const qrCodeUrl = ref("");
	const imagePath = ref("");

	const source = ref('');

	// 生成二维码
	const generateQRCode = () => {
		return new Promise((resolve) => {
			const qr = QRCode(0, 'L');
			let url = config.appInfo.invite_url + '?inviteCode=' + inviterCode2.value;
			if (source.value) {
				url += '&source=' + source.value;
			}
			console.log("url: " + JSON.stringify(url));
			qr.addData(url);
			qr.make();
			const qrCodeImageUrl = qr.createDataURL(4);
			qrCodeUrl.value = qrCodeImageUrl;
			resolve();
		});
	};

	// 生成分享图片
	const generateImage = () => {
		return new Promise((resolve, reject) => {
			const ctx = uni.createCanvasContext('myCanvas');

			// 1. 绘制大背景
			const backgroundImage = '/static/images/member/background_big.png';
			ctx.drawImage(backgroundImage, 0, 0, 335, 444); // 670rpx -> 335px, 888rpx -> 444px

			// 2. 绘制头部背景
			const headBackground = '/static/images/member/background_head.png';
			ctx.drawImage(headBackground, 3, 0, 327, 177); // 654rpx -> 327px, 354rpx -> 177px

			// 3. 绘制头像
			ctx.drawImage('/static/images/profile.png', 20, 26, 58, 58);
			ctx.drawImage(avatar.value, 20, 26, 58, 58);

			// 4. 绘制名称
			ctx.setFillStyle('#FFFFFF');
			ctx.setFontSize(16); // 32rpx -> 16px
			ctx.fillText(nickName.value, 23, 106);

			// 5. 绘制会员码
			ctx.setFontSize(14); // 28rpx -> 14px
			ctx.fillText(`会员码:${memberNumber.value}`, 23, 132);

			// 6. 绘制引号和文字
			const quoteImage1 = '/static/images/member/up_yinhao.png';
			const quoteImage2 = '/static/images/member/down_yinhao.png';
			ctx.drawImage(quoteImage1, 23, 203, 20, 20); // 40rpx -> 20px
			ctx.drawImage(quoteImage2, 290, 248, 20, 20);

			// 绘制中间文字
			ctx.setFillStyle('#2C2E3A');
			ctx.setFontSize(14);
			ctx.fillText('每一次收藏都是传承的开始，连接财富，', 46, 237);
			ctx.fillText('连接你我……', 46, 253);

			// 7. 绘制邀请码部分
			ctx.setFillStyle('#ABABAB');
			ctx.setFontSize(13); // 26rpx -> 13px
			ctx.fillText('我的邀请码', 23, 338);

			ctx.setFillStyle('#323440');
			ctx.setFontSize(18); // 36rpx -> 18px
			ctx.fillText(inviterCode2.value, 24, 361);

			// 8. 绘制提示文字
			ctx.setFillStyle('#ABABAB');
			ctx.setFontSize(12); // 24rpx -> 12px
			ctx.fillText('扫码注册或注册时填写邀请码，', 23, 395);
			ctx.fillText('即可接受邀请', 23, 410);

			// 9. 绘制二维码区域
			// 绘制二维码背景
			ctx.setFillStyle('rgba(255, 196, 0, 0.2)');
			ctx.fillRect(218, 328, 92, 92); // 184rpx -> 92px

			// 绘制二维码
			ctx.drawImage(qrCodeUrl.value, 225, 334, 77, 80);

			// 绘制logo
			const logoImage = '/static/logo/mipmap-hdpi/1024-1024.png';
			ctx.drawImage(logoImage, 256, 367, 15, 15);

			// 完成绘制
			ctx.draw(false, () => {
				uni.canvasToTempFilePath({
					canvasId: 'myCanvas',
					success: (res) => {
						console.log(JSON.stringify(res))
						imagePath.value = res.tempFilePath;
						resolve(res.tempFilePath);
					},
					fail: (err) => {
						console.error('生成图片失败', err);
						reject(err);
					}
				});
			});
		});
	};

	// 初始化数据
	const initData = async () => {
		try {
			uni.showLoading({ title: '加载中...' });
			await generateQRCode();
			await generateImage();
			uni.hideLoading();
		} catch (error) {
			uni.hideLoading();
			uni.showToast({
				title: '生成失败，请重试',
				icon: 'none'
			});
		}
	};

	const clickBack = () => {
		uni.navigateBack({
			delta: 1
		});
	};
	// 分享按钮点击
	const clickShare = async () => {
		if (!imagePath.value) {
			uni.showToast({
				title: '图片生成中，请稍后重试',
				icon: 'none'
			});
			return;
		}

		try {
			await uni.shareWithSystem({
				type: 'image',
				summary: '邀请码分享',
				href: '',
				imageUrl: imagePath.value,
			});
		} catch (error) {
			uni.showToast({
				title: '分享失败',
				icon: 'none'
			});
		}
	};

	// 下载到相册
	const saveToAlbum = async () => {
		if (!imagePath.value) {
			uni.showToast({
				title: '图片生成中，请稍后重试',
				icon: 'none'
			});
			return;
		}

		try {
			await uni.saveImageToPhotosAlbum({
				filePath: imagePath.value
			});
			uni.showToast({
				title: '保存成功',
				icon: 'success'
			});
		} catch (error) {
			uni.showToast({
				title: '保存失败',
				icon: 'none'
			});
		}
	};

	// 页面加载
	onLoad((options) => {
		if (options.source) {
			source.value = options.source;
		}
		initData();
	});

	// 处理画布触摸事件（防止手势冲突）
	const handleCanvasTouchStart = (e) => {
		e.preventDefault();
	};
</script>

<style scoped lang="scss">
	.container {
		width: 750rpx;
		height: 100vh;
		display: flex;
		flex-direction: column;
		align-items: center;
		font-family: PingFangSC, PingFang SC;

		.header {
			width: 750rpx;
			height: 206rpx;
			background: #FFFFFF;
			position: relative;
			flex-grow: 0;
			flex-shrink: 0;

			.back-button {
				width: 48rpx;
				height: 48rpx;
				position: absolute;
				left: 16rpx;
				top: 118rpx;
			}

			.title-text {
				font-weight: 500;
				font-size: 34rpx;
				color: #2C2E3A;
				line-height: 34rpx;
				position: absolute;
				left: 308rpx;
				top: 126rpx;
			}

			.share-button {
				width: 36rpx;
				height: 36rpx;
				position: absolute;
				right: 28rpx;
				top: 126rpx;
			}

		}


		.view-neck {
			width: 750rpx;
			flex: 1;
			overflow-y: auto;


			.view-content-box {
				display: flex;
				flex-direction: column;
				width: 670rpx;
				height: 888rpx;
				margin-left: 42rpx;
				background-image: url('/static/images/member/background_big.png');
				background-size: cover;
				background-position: center;
				margin-top: 16rpx;
				position: relative;

				.view-content-head-box {
					width: 654rpx;
					height: 354rpx;
					margin-left: 6rpx;
					padding-left: 40rpx;
					background-image: url('/static/images/member/background_head.png');
					background-size: cover;
					background-position: center;
					display: flex;
					flex-direction: column;

					.avatar-image {
						width: 116rpx;
						height: 116rpx;
						border-radius: 100%;
						margin-top: 52rpx;
					}

					.text-name {
						font-weight: 600;
						font-size: 32rpx;
						color: #FFFFFF;
						line-height: 32rpx;
						margin-top: 20rpx;
					}

					.text-member-code {
						font-weight: 400;
						font-size: 28rpx;
						color: #FFFFFF;
						line-height: 28rpx;
						margin-top: 16rpx;
					}
				}

				.image-yinhao {
					width: 40rpx;
					height: 40rpx;
				}

				.view-ljnw {
					width: 504rpx;
					height: 80rpx;
					margin-left: 92rpx;
					font-weight: 300;
					font-size: 28rpx;
					color: #2C2E3A;
					line-height: 40rpx;
				}

				.view-wd {
					font-weight: 400;
					font-size: 26rpx;
					color: #ABABAB;
					line-height: 36rpx;
					margin-left: 46rpx;
					margin-top: 100rpx;
				}

				.view-yqm {
					font-weight: 400;
					font-size: 36rpx;
					color: #323440;
					line-height: 28rpx;
					margin-left: 48rpx;
					margin-top: 10rpx;
				}

				.view-smzcts {
					width: 336rpx;
					height: 60rpx;
					font-weight: 400;
					font-size: 24rpx;
					color: #ABABAB;
					line-height: 30rpx;
					margin-left: 46rpx;
					margin-top: 40rpx;
				}

				.view-invite-code {
					width: 184rpx;
					height: 184rpx;
					background: rgba(255, 196, 0, 0.2);
					border-radius: 20rpx;
					// opacity: 0.5;
					position: absolute;
					right: 50rpx;
					bottom: 48rpx;
					display: flex;
					align-items: center;
					justify-content: center;

					.image-invite-code {
						width: 155rpx;
						height: 160rpx;
						position: absolute;
					}

					.image-logo {
						width: 30rpx;
						height: 30rpx;
						position: absolute;
					}
				}

			}


			.view-button {
				font-weight: 400;
				font-size: 24rpx;
				color: #ABABAB;
				line-height: 24rpx;
				width: 130rpx;
				height: 132rpx;
				margin-top: 68rpx;
				display: inline-flex;
				flex-direction: column;
				align-items: center;
				justify-content: space-between;

				.image-button {
					width: 92rpx;
					height: 92rpx;
					flex-grow: 0;
					flex-shrink: 0;
				}
			}

		}


	}

	.container-huabu {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;

		position: fixed;
		z-index: 999;
	}
</style>