<template>
	<view>
		<label class="label-text" @click="gotoXcx">支付宝一个按钮</label>
	</view>
</template>

<script setup>
	import {
		ref,
		computed
	} from 'vue';
	import {
		payScan
	} from '@/api/pay/pay.js';
	const gotoXcx = () => {
		const objData = {
			"orderCode": "2412180942204499",
			"payType": "ALIPAY",
			"wxOpenId": "",
			"aliPayUserId": ""
		};

		let topic = 'alipays://platformapi/startapp?saId=10000007&qrcode=https://qr.alipay.com/bax050446ev4rhprkydb00d8';

		// plus.runtime.openURL(encodeURI(`${this.pdfViewUrl}/onlinePreview?url=${res.data.picUrl}&flag=1`))

		if (uni.getSystemInfoSync().platform == "ios") {
			topic = topic.replace(/^alipays/, 'alipay');
		} else {
			topic = topic;
		}

		// console.log(topic)
		plus.runtime.openURL(topic, function(error) {
			// console.error('打开第三方应用失败: ' + error.message);
		})

		// payScan(objData).then(res => {
		// 	console.log(JSON.stringify(res))
		// 尝试转换为支付宝协议
		// 固定前缀
		// let topic = 'alipays://platformapi/startapp?saId=10000007&qrcode=';
		// let qrCodeUrl = res.data.qr_code;    

		// topic + qrCodeUrl = alipays://platformapi/startapp?saId=10000007&qrcode=https://qr.alipay.com/bax02347q7cilk5mozqa00d7

		// let topic = 'alipays://platformapi/startapp?saId=10000007&qrcode=https://qr.alipay.com/bax050446ev4rhprkydb00d8';

		// console.log(res.data.qr_code_topic)
		// plus.runtime.openURL(topic, function(error) {
		// 	console.error('打开第三方应用失败: ' + error.message);
		// })
		// })
	};
</script>

<style lang="scss" scoped>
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