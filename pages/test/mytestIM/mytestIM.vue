<template>
	<view class="view-container">
		<view class="view-label" @click="openRecognition('1')">添加图片识别</view>
		<view class="view-label" @click="openRecognition('2')">号码输入识别</view>

		<Recognition v-if="ifRecognition" :classificationId="classificationId" :productName="productName" :recognitionType="recognitionType" @close="closeRecognition()" />
	</view>
</template>

<script setup>
	import config from '@/config.js';
	import { ref } from 'vue';
	import { onLoad } from "@dcloudio/uni-app";
	import Recognition from '@/components/recognition/Recognition.vue';

	//识别类型 1图片识别  2号码识别
	const recognitionType = ref('');
	const ifRecognition = ref(false);
	const classificationId = ref('dc2456b4c0c246eeadfa8161e394f93a');
	const productName = ref('2024龙年贺岁纪念钞');

	const openRecognition = (type) => {
		recognitionType.value = type;
		ifRecognition.value = true;
	}
	const closeRecognition = () => {
		ifRecognition.value = false;
	}
</script>

<style scoped lang="scss">
	.view-container {
		width: 100vw;
		height: 100vh;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;


		.view-label {
			background: yellow;
			width: 200rpx;
			height: 80rpx;
			border-radius: 50rpx;
			margin-bottom: 200rpx;

			display: flex;
			justify-content: center;
			align-items: center;
		}
	}
</style>