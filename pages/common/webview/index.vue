<template>
	<view>
		<web-view :webview-styles="webviewStyles" :fullscreen="true" :src="params.url"></web-view>
	</view>
</template>

<script setup>
	import {
		ref,
		reactive,
		onMounted
	} from 'vue';

	import {
		onLoad,
		onShow
	} from "@dcloudio/uni-app";


	const params = ref({
		title: '',
		url: ''
	});

	const webviewStyles = reactive({
		progress: {
			color: "#FF3333"
		}
	});

	onMounted(() => {

	});

	onLoad((options) => {
		if (options) {
			params.value.title = options.title;
			params.value.url = options.url;

			// 设置导航栏标题
			uni.setNavigationBarTitle({
				title: params.value.title // 设置页面标题为"页面标题"
			});


		}
	});


	// 返回上一页的方法
	const clickBack = () => {
		// console.log('进来back了');
		uni.navigateBack({
			delta: 1 // 返回上一页，delta 默认值是 1，表示返回上一页
		});
	};
</script>

<style lang="scss" scoped>
	.view-page {
		width: 750rpx;
		height: 100vh;
		display: flex;
		flex-direction: column;

		.view-header {
			width: 750rpx;
			height: 206rpx;
			background: #FFFFFF;
			display: flex;
			align-items: center;
			padding-top: 80rpx;
			border: 1rpx solid red;

			.image-back {
				width: 48rpx;
				height: 48rpx;
				margin-left: 16rpx;
			}

			.text-title {
				font-family: PingFangSC, PingFang SC;
				font-weight: 500;
				font-size: 34rpx;
				color: #2C2E3A;
				line-height: 34rpx;
				margin-left: 240rpx;
			}
		}

		.view-body {
			flex: 1;
			display: flex;
			border: 1rpx solid red;
			width: 750rpx;
			// overflow-y: scroll;
		}
	}
</style>