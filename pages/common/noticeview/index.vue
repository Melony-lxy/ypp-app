<template>
  <view>
   <web-view  :fullscreen="true" :src="url"></web-view>
  </view>
</template>

<script setup>
	import {
		ref
	} from 'vue';
	
	const url = ref('http://www.pbc.gov.cn/huobijinyinju/147948/2991918/5165999/index.html');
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