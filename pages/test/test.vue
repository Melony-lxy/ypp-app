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
		uni.share({
			provider: "weixin",
			scene: "WXSceneSession",
			type: 0,
			href: "https://yipinhui.shop/",
			title: "2025年国家宝藏(统一气象)",
			summary: "国家宝藏15克金币NGC首日69级，实物如图，盒证全！",
			imageUrl: "https://ypp-china-1325306284.cos.ap-shanghai.myqcloud.com/yph/2025/08/05/b7f8a4cb-4ccf-4c36-adc2-4e54301903cc.png?imageSlim",
			success: function(res) {
				console.log("success:" + JSON.stringify(res));
			},
			fail: function(err) {
				console.log("fail:" + JSON.stringify(err));
			}
		});
	}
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