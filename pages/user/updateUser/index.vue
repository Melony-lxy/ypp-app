<template>
	<view class="container">
		<view class="header-little">
			<image @click="clickBack" class="back-button" src="/static/images/head/back_image.png"></image>
			<text class="title-text">编辑资料</text>
		</view>
		<image @click="clickAddImage" class="image-avatar" :src="touxiang"></image>
		<image class="image-xiangji" src="/static/images/head/xiangji.png"></image>

		<view class="view-nickname" @click="updateNc">
			<text class="text-nc">昵称</text>
			<text class="text-nc-tx">{{name}}</text>
			<image class="image-zk" src="/static/images/user/enter.png"></image>
		</view>


		<view class="view-popup" v-if="ifCaijian" :style="{height: windowHeight+'px'}">
			<scroll-view scroll-y="true" class="scroll-class" :style="{height: windowHeight+'px'}"
				@scroll="scrollMethod">
				<image class="image-old" :src="imageSrc" mode="widthFix"
					:style="{marginTop: topZFX+'px',marginBottom: topZFX+'px'}"></image>
			</scroll-view>
			<view class="view-1" :style="{height: topZFX+'px'}">
				<image @click="closePopup" class="back-close-pop" src="/static/images/head/back_image.png"></image>
			</view>
			<view class="view-fk" :style="{top: topZFX+'px'}"></view>
			<view class="view-2" :style="{height: topZFX+'px'}">
				<text class="text-wc" @click="captureImage">完成</text>
			</view>
		</view>

		<canvas canvas-id="captureCanvas" class="hidden-canvas"></canvas>

	</view>

</template>

<script setup>
	import {
		ref,
		computed
	} from 'vue';
	import {
		onShow,
		onLoad
	} from "@dcloudio/uni-app";
	import {
		updateUser
	} from '@/api/system/user.js';
	import {
		uploadPost
	} from '@/api/product/productTemp.js';
	import store from '@/store';

	const windowHeight = ref(0);
	const windowWidth = ref(0);
	const topZFX = ref(0);
	const x = ref(0);
	const y = ref(0);

	const ifCaijian = ref(false);

	const nickName = computed(() => store.state.user.nickName);
	const avatar = computed(() => store.state.user.avatar);

	const name = ref('');
	const touxiang = ref('');
	const imageSrc = ref('');

	const ifLoading = ref(false);




	const scrollMethod = (e) => {
		// console.log('e:'+JSON.stringify(e))
		// console.log('scrollTop:' + e.detail.scrollTop)
		y.value = e.detail.scrollTop;
	};
	const closePopup = () => {
		ifCaijian.value = false;
	};
	const clickBack = () => {
		uni.navigateBack({
			delta: 1
		});
	};
	const updateNc = () => {
		uni.navigateTo({
			url: '/pages/user/updateNickName/index'
		});
	};
	const jumpTest = () => {
		uni.navigateTo({
			url: '/pages/user/test/test'
		});
	};
	const clickAddImage = () => {
		uni.chooseImage({
			count: 1, //默认9
			sizeType: ['compressed'], //可以指定是原图还是压缩图，默认二者都有
			sourceType: ['album', 'camera'], //从相册选择
			success: function(res) {
				// console.log(JSON.stringify(res));
				imageSrc.value = res.tempFilePaths[0];
				ifCaijian.value = true;





			}
		});

	};

	// 截取图片
	const captureImage = () => {
		const ctx = uni.createCanvasContext('captureCanvas');
		if (ifLoading.value) {
			return;
		}
		ifLoading.value = true;
		uni.showLoading({
			title: '上传中'
		})
		uni.getImageInfo({
			src: imageSrc.value,
			success: (imageInfo) => {
				// console.log('imageInfo:' + JSON.stringify(imageInfo));
				const scale = imageInfo.width / uni.upx2px(750); // 计算图片实际宽度比例
				const juliTop = uni.upx2px(y.value) * scale
				ctx.drawImage(imageSrc.value,
					0,
					-juliTop,
					imageInfo.width / scale,
					imageInfo.height / scale);

				// 截取区域位置计算
				const cropX = x.value * scale;
				const cropY = uni.upx2px(y.value) * scale;

				const cropWidth = imageInfo.width;
				const cropHeight = imageInfo.width;

				// 绘制并截取
				ctx.draw(true, () => {
					uni.canvasToTempFilePath({
						x: 0,
						y: 0,
						width: cropWidth,
						height: cropHeight,
						destWidth: cropWidth,
						destHeight: cropHeight,
						fileType: 'jpg',
						quality: 0.5,
						canvasId: 'captureCanvas',
						success: (res) => {
							// console.log('截取成功：', res.tempFilePath);
							uploadPost({
								name: 'file',
								filePath: res.tempFilePath
							}).then(res => {
								// console.log(JSON.stringify(res));
								let imageTemp = res.data.url;
								updateUser({
									"avatar": imageTemp,
									"nickName": nickName.value
								}).then(res => {



									store.dispatch('GetIOSInfo').then(
										res => {

										}).finally(() => {
											uni.hideLoading();
											ifLoading.value =
											false;
											touxiang.value =
												imageTemp;
											ifCaijian.value =
											false;
										}

									);
								})
							})
						},
						fail: (err) => {
							// console.error('截取失败：', err);
						},
					});
				});
			},
		});
	};


	onShow(() => {
		name.value = nickName.value;
		touxiang.value = avatar.value;
	});
	onLoad(() => {
		uni.getSystemInfo({
			success: (res) => {
				// const windowHeight = res.windowHeight * (750 / res.windowWidth);
				// pageHeight.value = windowHeight - 206;
				// console.log('res:' + JSON.stringify(res))
				windowHeight.value = res.windowHeight;
				windowWidth.value = res.windowWidth;
				topZFX.value = (windowHeight.value - windowWidth.value) / 2;
			},
		});

	});
</script>

<style scoped lang="scss">
	.container {
		width: 750rpx;
		height: 100vh;
		display: flex;
		flex-direction: column;
		align-items: center;
		background: #FFFFFF;
		position: relative;

		.header-little {
			width: 750rpx;
			height: 60rpx;
			margin-top: 128rpx;
			display: flex;
			align-items: center;
			// border: 1rpx solid;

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

		.image-avatar {
			width: 168rpx;
			height: 168rpx;
			margin-top: 62rpx;
			// border: 1rpx solid;
			border-radius: 100%;
		}

		.image-xiangji {
			width: 40rpx;
			height: 40rpx;
			position: absolute;
			left: 410rpx;
			top: 370rpx;
		}

		.view-nickname {
			width: 694rpx;
			height: 68rpx;
			// border: 1rpx solid;
			margin-top: 68rpx;
			border-bottom: 2rpx solid #D8D8D8;
			position: relative;

			.text-nc {
				font-family: PingFangSC, PingFang SC;
				font-weight: 400;
				font-size: 28rpx;
				color: #2C2E3A;
				line-height: 28rpx;
			}

			.text-nc-tx {
				font-family: PingFangSC, PingFang SC;
				font-weight: 400;
				font-size: 28rpx;
				color: #ABABAB;
				line-height: 28rpx;

				position: absolute;
				right: 26rpx;
				top: 0;
			}


			.image-zk {
				width: 16rpx;
				height: 24rpx;
				position: absolute;
				right: 0;
				top: 1rpx;
			}

		}

		.view-popup {
			width: 750rpx;
			background: #FFFFFF;
			position: fixed;

			.scroll-class {
				width: 750rpx;
				border: 1rpx solid;

				.image-old {
					width: 750rpx;
					// position: absolute;
				}


			}

			.view-1 {
				position: absolute;
				width: 750rpx;
				left: 0;
				top: 0;
				background: rgba(44, 46, 58, 0.8);

				.back-close-pop {
					display: block;
					width: 48rpx;
					height: 48rpx;
					position: absolute;
					left: 30rpx;
					top: 80rpx;
				}
			}

			.view-2 {
				position: absolute;
				width: 750rpx;
				right: 0;
				bottom: 0;
				background: rgba(44, 46, 58, 0.8);

				.text-wc {
					// display: flex;
					font-family: PingFangSC, PingFang SC;
					font-weight: 600;
					font-size: 28rpx;
					color: #11ff00;
					line-height: 28rpx;
					position: absolute;
					right: 50rpx;
					bottom: 50rpx;
				}
			}

			.view-fk {
				position: absolute;
				width: 750rpx;
				height: 750rpx;
				border: 2rpx solid #FFFFFF;
				top: 0;
				left: 0;
				pointer-events: none;
			}
		}

		.hidden-canvas {
			position: absolute;
			top: 9999rpx;
			width: 750rpx;
			height: 750rpx;
			border: 1rpx solid;
		}
	}
</style>