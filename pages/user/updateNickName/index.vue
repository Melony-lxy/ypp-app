<template>
	<view class="container">
		<view class="header">
			<view class="header-little">
				<image @click="clickBack" class="back-button" src="/static/images/head/back_image.png"></image>
				<text class="title-text">账号设置</text>
				<text class="text-bc" @click="clickBc">保存</text>
			</view>
		</view>
		<view class="view-hezi">
			<input v-model="ncName" class="input-name" type="nickname" maxlength="16" />
			<image class="image-heicha" src="/static/images/head/quan_cha.png" @click="clickQk"></image>
		</view>
		<text class="text-tishi">4-16个字符，可由中英文、数字组成</text>
	</view>

</template>

<script setup>
	import { ref, computed } from 'vue';
	import { onLoad } from "@dcloudio/uni-app";
	import { updateUser } from '@/api/system/user.js';
	import store from '@/store';
	const nickName = computed(() => store.state.user.nickName);

	const ncName = ref('');

	const clickBack = () => {
		uni.navigateBack({
			delta: 1
		});
	};
	const clickQk = () => {
		ncName.value = '';
	};
	const clickBc = async () => {
		try {
			uni.showLoading({
				title: '更新中...',
				mask: true
			});

			await updateUser({
				"nickName": ncName.value
			});

			await store.dispatch('GetIOSInfo');

			uni.navigateBack({
				delta: 1
			});

		} catch (error) {
			console.error('更新失败:', error);
		} finally {
			uni.hideLoading();
		}
	};
	onLoad(() => {
		ncName.value = nickName.value;
	});
</script>

<style scoped lang="scss">
	.container {
		width: 750rpx;
		// height: 100vh;
		display: flex;
		flex-direction: column;

		.header {
			width: 750rpx;
			height: 206rpx;
			background: #FFFFFF;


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

				.text-bc {
					font-family: PingFangSC, PingFang SC;
					font-weight: 500;
					font-size: 30rpx;
					color: #FFC400;
					line-height: 30rpx;
					margin-left: 218rpx;
				}
			}
		}

		.view-hezi {
			width: 694rpx;
			height: 100rpx;
			margin-left: 28rpx;
			margin-top: 28rpx;
			position: relative;

			.input-name {

				background: #FFFFFF;
				border-radius: 10rpx;
				width: 694rpx;
				height: 100rpx;
				font-family: PingFangSC, PingFang SC;
				font-weight: 400;
				font-size: 28rpx;
				color: #2C2E3A;
				line-height: 28rpx;

				padding-left: 24rpx;
			}

			.image-heicha {
				width: 32rpx;
				height: 32rpx;
				position: absolute;
				right: 24rpx;
				top: 34rpx;
				// right: 52rpx;
				// top: 268rpx;
			}
		}

		.text-tishi {
			font-family: PingFangSC, PingFang SC;
			font-weight: 400;
			font-size: 24rpx;
			color: #ABABAB;
			line-height: 24rpx;
			margin-left: 28rpx;
			margin-top: 16rpx;
		}


	}
</style>