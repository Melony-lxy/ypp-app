<template>
	<view class="page-one-price">
		<!-- 一键查询pop -->
		<uni-popup ref="oneTouchSearchPop" type="bottom" @change="searchPopChange" :safeArea="false">
			<view class="view-chajia-pop">
				<view class="popup-header">
					<text class="text-title">一键查价</text>
					<image @click="oneTouchSearchPop.close()" class="image-cha" src="/static/images/head/close_grey.png"></image>
				</view>
				<view class="view-tiishi">
					<view class="text-tishi">选择模式</view>
					<view class="text-cishu">(今日剩余{{props.oneQueryTimes}}次)</view>
				</view>

				<view class="mode-panel">
					<view class="mode-cell" @tap="handleInput">
						<image class="icon" src="/static/images/home/input-icon.png"></image>
						<view class="txt-info">手动输入</view>
					</view>
					<view class="mode-cell" @tap="handlePhoto">
						<image class="icon" src="/static/images/home/camera-icon.png"></image>
						<view class="txt-info">拍照识别</view>
					</view>
				</view>
			</view>
		</uni-popup>

		<uni-popup ref="loginPopRef" type="center" @change="searchPopChange">
			<view class="view-login-pop">
				<image class="image-login" src="/static/images/first/goon_shibie.png"></image>
				<image @click="loginPopRef.close()" class="image-cha-white" src="/static/images/first/guanbi_white.png"></image>
				<view class="view-button-login" @click="jmupPopToLogin"></view>
			</view>
		</uni-popup>
	</view>
</template>

<script setup>
	import { ref, computed, onMounted } from "vue";
	import { onLoad, onShow } from "@dcloudio/uni-app";
	import { uploadToCloud } from "@/utils/uploadHelper.js";
	import { classify } from '@/api/file/file.js';

	const emit = defineEmits(['close']);

	const props = defineProps({
		oneQueryTimes: {
			type: Number,
			default: 0,
		},
		popType: {
			type: String,
			default: 'query',
		},
		platform: {
			type: String,
			default: '',
		}
	});

	const oneTouchSearchPop = ref(null);
	const loginPopRef = ref(null);

	const searchPopChange = (e) => {
		e.show ? uni.hideTabBar({ animation: false }) : uni.showTabBar({ animation: true });
		if (!e.show) {
			emit('close');
		};
	};

	const jmupPopToLogin = () => {
		loginPopRef.value.close();
		uni.navigateTo({
			url: '/pages/login?jumpType=self'
		});
	};

	const handleInput = () => {
		oneTouchSearchPop.value.close();
		uni.navigateTo({
			url: '/pages/first/input/index'
		});
	};

	const handlePhoto = async () => {
		try {
			oneTouchSearchPop.value.close();
			// 选择图片
			const chooseRes = await uni.chooseImage({
				count: 1,
				sizeType: ['original'],
				sourceType: ['album', 'camera']
			});

			// 根据平台判断是否需要压缩
			let finalImagePath;
			if (props.platform === 'ios') {
				// iOS 平台进行压缩
				const compressRes = await uni.compressImage({
					src: chooseRes.tempFilePaths[0],
					quality: 60
				});
				finalImagePath = compressRes.tempFilePath;
			} else {
				// 安卓平台使用原图
				finalImagePath = chooseRes.tempFilePaths[0];
			}

			uni.showLoading({ title: '加载中' });

			// 上传并识别
			const url = await uploadToCloud(finalImagePath);
			const classifyRes = await classify(url);

			const productCategoryId = classifyRes.data.level3Id;
			const productName = classifyRes.data.level3;

			let objTemp = {
				productCategoryId: productCategoryId,
				productName: productName,
				url: url,
				finalImagePath: finalImagePath
			}
			let objStr = encodeURIComponent(JSON.stringify(objTemp));
			// 跳转页面
			uni.navigateTo({
				url: `/pages/first/photo/index?objStr=${objStr}`
			});

		} catch (error) {
			console.error('处理图片失败：', error);
		} finally {
			uni.hideLoading();
		}
	};


	onMounted(() => {
		if (props.popType === 'query') {
			oneTouchSearchPop.value.open();
		} else if (props.popType === 'login') {
			loginPopRef.value.open();
		}
	})
</script>

<style scoped lang="scss">
	.page-one-price {
		font-family: PingFangSC, PingFang SC;

		.view-chajia-pop {
			width: 100vw;
			height: 574rpx;
			background: #F8F8F8;
			border-radius: 20rpx 20rpx 0rpx 0rpx;
			display: flex;
			flex-direction: column;

			.popup-header {
				display: flex;
				align-items: center;
				justify-content: center;
				margin-top: 34rpx;
				position: relative;

				.text-title {
					font-weight: 600;
					font-size: 28rpx;
					color: #656565;
					line-height: 28rpx;
				}

				.image-cha {
					width: 34rpx;
					height: 34rpx;
					position: absolute;
					right: 32rpx;
				}
			}

			.view-tiishi {
				display: flex;
				align-items: center;
				margin-top: 34rpx;
				margin-bottom: 20rpx;

				.text-tishi {
					margin-left: 28rpx;
					// margin: 34rpx 28rpx 20rpx;
					font-weight: 600;
					font-size: 28rpx;
					color: #ABABAB;
					line-height: 28rpx;
				}

				.text-cishu {
					font-weight: 600;
					font-size: 24rpx;
					color: #FF5500;
					line-height: 24rpx;
				}
			}


			.mode-panel {
				display: flex;
				align-items: center;
				justify-content: space-between;
				margin: 0 28rpx;

				.mode-cell {
					width: 335rpx;
					height: 276rpx;
					background: #fff;
					border-radius: 12rpx;
					text-align: center;

					.txt-info {
						font-weight: 600;
						font-size: 30rpx;
						color: #2C2E3A;
					}

					.icon {
						width: 202rpx;
						height: 118rpx;
						margin: 44rpx 0 34rpx;
					}

					&:active {
						opacity: 0.85;
					}
				}
			}
		}

		.view-login-pop {
			width: 750rpx;
			height: 899rpx;
			display: flex;
			flex-direction: column;
			align-items: center;
			position: relative;

			.image-login {
				width: 750rpx;
				height: 899rpx;
			}

			.image-cha-white {
				width: 56rpx;
				height: 56rpx;
				margin-top: -56rpx;
			}

			.view-button-login {
				width: 442rpx;
				height: 94rpx;
				position: absolute;
				top: 655rpx;
			}
		}

	}
</style>