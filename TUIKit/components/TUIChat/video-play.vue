<template>
	<div class="dialog-video">

		<video v-if="isShow" id="videoEle" class="video-box" :src="videoData" controls autoplay :show-fullscreen-btn="false">
			<cover-image class="image-close" @click="clickBack" src="/static/images/head/close_grey.png"></cover-image>
		</video>
	</div>
</template>

<script lang="ts" setup>
	import { ref } from '../../adapter-vue';
	import { TUIGlobal } from '@tencentcloud/universal-api';
	import { onLoad, onReady } from '@dcloudio/uni-app';

	const videoData = ref();
	const isShow = ref(false);
	const videoContext = ref();
	onLoad((option : any) => {
		const decodedUrl = decodeURIComponent(option?.videoUrl);
		videoData.value = decodedUrl;
		isShow.value = true;
	});
	const clickBack = () => {
		uni.navigateBack({
			delta: 1
		})
	}

	onReady(() => {
		isShow.value = true;
		videoContext.value = TUIGlobal.createVideoContext('videoEle');
	});
</script>
<style lang="scss" scoped>
	.dialog-video {
		position: fixed;
		z-index: 999;
		width: 100vw;
		height: 100vh;
		background: rgba(#000, 1);
		top: 0;
		left: 0;
		right: 0;
		bottom: 0;
		display: flex;
		justify-content: center;
		align-items: center;

		.image-close {
			position: absolute;
			left: 20px;
			top: 0px;
			z-index: 1111;
			border: 1rpx solid;
			width: 20px;
			height: 20px;
		}


		.video-box {
			position: relative;
			width: 100vw;
			height: 85vh;
			// border: 1px solid red;
			// top: 0;
			// left: 0;
			// right: 0;
			// bottom: 0;
		}
	}
</style>