<template>
  <view>
   <web-view  :fullscreen="true" :src="url"></web-view>
  </view>
</template>

<script setup>
	import {
		ref
	} from 'vue';
	import {
		onLoad
	} from "@dcloudio/uni-app";
	const url = ref('');
	
	onLoad((options)=>{
		// console.log(options)
		url.value = JSON.parse(decodeURIComponent(options.noticeLink)) || '';
	})
</script>

<style scoped lang="scss">
	.container {
		width: 750rpx;
		height: 100vh;
		background: #FFFFFF;
		display: flex;
		flex-direction: column;
		font-family: PingFangSC, PingFang SC;

		
	}
</style>