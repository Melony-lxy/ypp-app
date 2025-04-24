<template>
	<view class="popup-container">
		<view class="mask" @click="closePopup"></view>
		<view class="content">
			<button @click="showDialog">弹出对话框</button>
			<button @click="scanCode">扫码</button>
			<button @click="closePopup">关闭弹框</button>
		</view>
	</view>
</template>

<script setup>
	// import { useRouter } from '@uni/router';

	// const router = useRouter();

	function closePopup() {
		// router.back();
	}

	function showDialog() {
		uni.showModal({
			title: '提示',
			content: '这是一个自定义对话框',
			showCancel: false,
		});
	}

	function scanCode() {
		uni.scanCode({
			success(res) {
				uni.showToast({ title: `扫码成功: ${res.result}`, icon: 'none' });
			},
		});
	}
</script>

<style lang="scss" scoped>
	.popup-container {
		position: fixed;
		top: 0;
		left: 0;
		right: 0;
		bottom: 0;
		display: flex;
		justify-content: center;
		align-items: center;
		z-index: 1000;
	}

	.mask {
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		bottom: 0;
		background-color: rgba(0, 0, 0, 0.5);
	}

	.content {
		position: relative;
		z-index: 1001;
		background-color: #fff;
		padding: 20rpx;
		border-radius: 10rpx;
		box-shadow: 0 4rpx 10rpx rgba(0, 0, 0, 0.1);
		min-width: 600rpx;
	}
</style>