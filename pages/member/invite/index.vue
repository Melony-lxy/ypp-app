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
					<view class="view-member-1" v-if="memberNumber">
						<image class="image-big-v" src="/static/images/mine/big-v.png"></image>
						<text class="text-cwhy">会员码:{{memberNumber}}</text>
					</view>
				</view>
				<image class="image-yinhao" style="margin-left: 46rpx; margin-top: 28rpx;" src="/static/images/member/up_yinhao.png"></image>
				<view class="view-ljnw">我们用Al拆掉艺术的高墙，用区块链重写交易的规则。在这里，您收藏的每一笔色彩，都将汇入人类文明的璀璨星河。</view>
				<image class="image-yinhao" style="margin-left: 580rpx;" src="/static/images/member/down_yinhao.png"></image>
				<view class="view-xia">
					<view>
						<image class="image-ypp-zi" src="/static/images/member/ypp-zi.png"></image>
						<view class="view-zffl">输入我的邀请码 <text>【{{inviterCode2}}】</text></view>
						<view class="view-zffl">解锁专属福利！</view>
					</view>
					<view class="view-invite-code">
						<image class="image-invite-code" :src="qrCodeUrl"></image>
						<image class="image-logo" src="/static/logo/mipmap-hdpi/1024-1024.png" />
					</view>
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
		<!-- <image style="width: 670rpx; height: 888rpx; z-index: 9999; position: fixed; top: 200rpx; left: 40rpx;" v-if="imagePath" :src="imagePath"></image> -->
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
			ctx.save();
			ctx.beginPath();
			ctx.arc(20 + 29, 26 + 29, 29, 0, 2 * Math.PI); // 圆心在头像中心，半径29
			ctx.clip();
			ctx.drawImage(avatar.value || '/static/images/profile.png', 20, 26, 58, 58);
			ctx.restore();

			// 4. 绘制名称
			ctx.setFillStyle('#FFFFFF');
			ctx.setFontSize(16); // 32rpx -> 16px
			ctx.fillText(nickName.value, 23, 106);

			// 5. 绘制会员码
			if (memberNumber.value) {
				ctx.drawImage('/static/images/member/member-number.png', 23, 125, 137, 24);

				ctx.setFillStyle('#67310D');
				ctx.setFontSize(10); // 28rpx -> 14px
				ctx.fillText(`会员码:${memberNumber.value}`, 50, 141);
			}

			// 6. 绘制引号和文字
			const quoteImage1 = '/static/images/member/up_yinhao.png';
			const quoteImage2 = '/static/images/member/down_yinhao.png';
			ctx.drawImage(quoteImage1, 23, 193, 20, 20); // 40rpx -> 20px
			ctx.drawImage(quoteImage2, 290, 279, 20, 20);

			// 7.绘制中间文字
			ctx.setFillStyle('#2C2E3A');
			ctx.setFontSize(14);
			ctx.fillText('我们用Al拆掉艺术的高墙，用区块链重写', 41, 227);
			ctx.fillText('交易的规则。在这里，您收藏的每一笔色', 41, 247);
			ctx.fillText('彩，都将汇入人类文明的璀璨星河。', 41, 267);

			// 8.绘制艺品品3个字
			ctx.drawImage('/static/images/member/ypp-zi.png', 19, 344, 54, 18); // 654rpx -> 327px, 354rpx -> 177px

			// 9. 输入我的邀请码 解锁专属福利！
			ctx.setFillStyle('#ABABAB');
			ctx.setFontSize(13); // 26rpx -> 13px
			ctx.fillText('输入我的邀请码', 19, 378);
			ctx.fillText('解锁专属福利！', 19, 396);

			// 10. 邀请码
			ctx.setFillStyle('#323440');
			ctx.setFontSize(14);
			ctx.fillText('【' + inviterCode2.value + '】', 110, 378);

			// 11. 绘制二维码区域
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
		width: 100vw;
		height: 100vh;
		display: flex;
		flex-direction: column;
		align-items: center;
		font-family: PingFangSC, PingFang SC;

		.header {
			width: 100vw;
			height: 206rpx;
			background: #FFFFFF;
			position: relative;
			flex-grow: 0;
			flex-shrink: 0;
			display: flex;
			justify-content: center;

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
				margin-top: 126rpx;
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

					.view-member-1 {
						height: 48rpx;
						background: linear-gradient(180deg, #FEEED7 0%, #FCD1A5 100%);
						border-radius: 6rpx;
						display: inline-flex;
						align-items: center;
						margin-top: 18rpx;
						width: fit-content;

						.image-big-v {
							width: 54rpx;
							height: 48rpx;
						}

						.text-cwhy {
							font-weight: 500;
							font-size: 24rpx;
							color: #67310D;
							line-height: 24rpx;
							margin-right: 10rpx;
						}
					}
				}

				.image-yinhao {
					width: 40rpx;
					height: 40rpx;
				}

				.view-ljnw {
					width: 504rpx;
					margin-left: 92rpx;
					font-weight: 300;
					font-size: 28rpx;
					color: #2C2E3A;
					line-height: 40rpx;
				}


				.view-xia {
					display: flex;
					justify-content: space-between;
					align-items: center;
					margin-top: 70rpx;
					padding-left: 38rpx;
					padding-right: 50rpx;

					.image-ypp-zi {
						width: 108rpx;
						height: 36rpx;
						margin-bottom: 12rpx;
					}

					.view-zffl {
						font-weight: 400;
						font-size: 26rpx;
						color: #ABABAB;
						line-height: 36rpx;

						text {
							font-weight: 500;
							font-size: 28rpx;
							color: #323440;
							line-height: 28rpx;
						}
					}

					.view-invite-code {
						width: 184rpx;
						height: 184rpx;
						background: rgba(255, 196, 0, 0.2);
						border-radius: 20rpx;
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