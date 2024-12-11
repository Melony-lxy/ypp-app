<template>
	<view>
		<label class="label-text" @click="gotoXcx">一个按钮</label>
	</view>
</template>

<script setup>
	import {
		ref,
		computed
	} from 'vue';
	const gotoXcx = () => {
		var weixinShare = null;
		plus.share.getServices(function(services) {
			for (var i in services) {
				var service = services[i];
				// 获取微信分享对象
				if (service.id == 'weixin') {
					weixinShare = service;
					break;
				}
			}
			weixinShare.send( {
				content: '我正在使用HBuilderX开发App，赶紧跟我一起来体验！'
			}, function(){
				// 分享成功
			}, function(err) {
		    // 分享操作失败
		    // err.code是错误码
			})
		}, function(err) {
			// 获取 services 失败
		})


	};
</script>

<style>
	.label-text {
		width: 100rpx;
		height: 100rpx;
		border: 1rpx solid;
		margin-top: 300rpx;
		margin-left: 200rpx;
		display: flex;
		align-items: center;
		justify-content: center;
	}
</style>