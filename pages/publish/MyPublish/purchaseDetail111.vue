<!-- 求购详情 -->
<template>
	<view class="container-purchase">
		<view class="view-header">
			<image @click="clickBack" class="back-button" src="/static/images/head/back_image.png"></image>
			<text class="title-text">发布求购</text>
		</view>
	</view>
</template>

<script setup>
	import { ref, reactive, computed, nextTick } from 'vue';
	import { onLoad, onUnload, onBackPress } from "@dcloudio/uni-app";
	import store from '@/store';
	
	const clickBack = () => {
		uni.navigateBack({
			delta: 1
		});
	};
</script>
<style scoped lang="scss">
	@import "../MyPublish/scss/publishPurchase.scss";
</style>