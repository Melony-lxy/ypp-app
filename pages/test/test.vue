<template>
	<view class="container">
		<button @click="clickShare">分享</button>
	</view>
</template>

<script setup>
	import { ref } from 'vue'
	import { onLoad, onUnload, onBackPress } from "@dcloudio/uni-app"
	import { uploadToCloud } from '@/utils/uploadHelper';

	const clickShare = async () => {
		const res = await uni.request({
			url: '/aaa/yipinpin_com/regionsEnum.js'
		});
		// 使用配置
		console.log('远程配置:', res.data);
	};
	
</script>
<style scoped lang="scss">
	.container {
		width: 750rpx;
		height: 100vh;
		display: flex;
		flex-direction: column;
		font-family: PingFangSC, PingFang SC;
		overflow: hidden;
		background: #F8F8F8;
		align-items: center;
		justify-content: center;
	}
</style>