<template>
	<view class="container">
		<view class="header-little">
			<image @click="clickBack" class="back-button" src="/static/images/head/back_image.png"></image>
			<text class="title-text">编辑资料</text>
		</view>
		<image @click="clickAddImage" class="image-avatar" :src="avatar"></image>
		<image class="image-xiangji" src="/static/images/head/xiangji.png"></image>

		<view class="view-nickname" @click="updateNc">
			<text class="text-nc">昵称</text>
			<text class="text-nc-tx">{{nickName}}</text>
			<image class="image-zk" src="/static/images/user/enter.png"></image>
		</view>

	</view>

</template>

<script setup>
	import { ref, computed } from 'vue';
	import { onShow, onLoad } from "@dcloudio/uni-app";
	import { updateUser } from '@/api/system/user.js';
	import { uploadPost } from '@/api/file/file.js';
	import store from '@/store';

	const windowHeight = ref(0);
	const windowWidth = ref(0);


	const nickName = computed(() => store.state.user.nickName);
	const avatar = computed(() => store.state.user.avatar);

	const ifLoading = ref(false);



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


	const clickAddImage = async () => {
		try {
			const imageRes = await uni.chooseImage({
				count: 1,
				sizeType: ['compressed'],
				sourceType: ['album', 'camera'],
				crop: {
					quality: 50,
					width: windowWidth.value,
					height: windowWidth.value
				}
			});

			console.log(JSON.stringify(imageRes));

			uni.showLoading({
				title: '上传中...',
				mask: true
			});

			const uploadRes = await uploadPost({
				name: 'file',
				filePath: imageRes.tempFilePaths[0]
			});

			console.log(JSON.stringify(uploadRes));
			const imageTemp = uploadRes.data.url;

			await updateUser({
				"avatar": imageTemp,
				"nickName": nickName.value
			});

			await store.dispatch('GetIOSInfo');

			uni.showToast({
				title: '上传成功',
				icon: 'success',
				duration: 2000
			});

		} catch (error) {
			console.error('上传图片失败:', error);
			uni.showToast({
				title: '上传失败',
				icon: 'error',
				duration: 2000
			});
		} finally {
			uni.hideLoading();
		}
	};


	onLoad(() => {
		uni.getSystemInfo({
			success: (res) => {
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
				// width: 136rpx;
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