<template>
	<view>
		<view>qrCodeUrl {{ qrCodeUrl }}</view>
		<view v-for="item in 100">{{ item }}</view>
		<label class="label-text" @click="gotoXcx">一个按钮</label>
		
		<view class="qrCode-box">
		  <image class="logo" src="/static/images/common/logo_small.png"></image>
		  <view class="sub-desc">
			 <view class="title">艺品品</view>
			 <view class="desc">每一次收藏都是传承的开始</view>
		  </view>
		  <view class="qr-code-cell"></view>
		</view>
	</view>
</template>

<script setup>
	import config from '@/config.js'
	import { ref, reactive, computed, nextTick } from 'vue'
	import QRCode from 'qrcode-generator';
	import { onLoad, onUnload } from "@dcloudio/uni-app"
	
	import {
		getToken
	} from '@/utils/auth'
	const gotoXcx = () => {
		// const data = [{
		// 		"id": "sinaweibo",
		// 		"description": "新浪微博",
		// 		"authenticated": false,
		// 		"accessToken": "",
		// 		"nativeClient": false
		// 	},
		// 	{
		// 		"id": "qq",
		// 		"description": "QQ",
		// 		"authenticated": false,
		// 		"accessToken": "",
		// 		"nativeClient": true
		// 	},
		// 	{
		// 		"id": "weixin",
		// 		"description": "微信",
		// 		"authenticated": true,
		// 		"accessToken": "",
		// 		"nativeClient": true
		// 	}
		// ];

		const objData = { 
			// "orderCode": "2412180942205001",
			"orderCode": "2412180942204001",
			"payType": "WECHAT",
			"token": 'Bearer ' + getToken(),
			"wxOpenId": "",
			"aliPayUserId": ""
		}
		
		let payObj = encodeURIComponent(JSON.stringify(objData))
		console.log(payObj)
		console.log('Bearer ' + getToken())

		plus.share.getServices(
			(data) => {
				console.log(JSON.stringify(data))
				let sweixin = null;
				data.forEach(item => {
					if (item.id === "weixin") {
						sweixin = item
					}
				})
				if (sweixin) {
					// 跳转到微信小程序
					sweixin.launchMiniProgram({
						id: "gh_83381fcddd3c", //微信小程序原生id
						path: '/pages/pay/pay?payObj='+payObj,
						// 可取值：0-正式版； 1-测试版； 2-体验版。默认值为0。
						type: 0, // 微信小程序版本类型，
					});
				} else {
					uni.showToast({
						title: "请安装微信",
						icon: "none",
					});
				}
			},
			(err) => {
				console.log("跳转失败");
			}
		);


	};
	
	const qrCodeUrl = ref(null)
	// 生成二维码函数
	const generateQRCode = (url) => {
	  const qr = QRCode(0, 'L') // 0: QR_CODE_VERSION, 'L': Error Correction Level
	  qr.addData(url)
	  qr.make()
	  const qrCodeImageUrl = qr.createDataURL(4) // 4: Image size
	  qrCodeUrl.value = qrCodeImageUrl
	}
	
onLoad(() => {
  generateQRCode(config.appInfo.invite_url)
})
</script>

<style scoped lang="scss">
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
.qrCode-box {
	position: fixed;
	right: 0;
	bottom: 286rpx;
	width: 486rpx;
	height: 136rpx;
	background: #fff;
	border-radius: 166rpx 0rpx 0rpx 166rpx;
	border: 2rpx solid #F3F3F3;
	display: flex;
	align-items: center;
	justify-content: space-between;
	
	// <view class="qrCode-box">
	//   <image class="logo" src="/static/images/common/logo_small.png"></image>
	//   <view class="sub-desc">
	// 	 <view class="title">艺品品</view>
	// 	 <view class="desc">每一次收藏都是传承的开始</view>
	//   </view>
	//   <view class="qr-code-cell"></view>
	// </view>
	.logo {
		width: 64rpx;
		height: 64rpx;
		border-radius: 20rpx;
		margin: 0 8rpx 0 30rpx;
	}
	.sub-desc {
		flex: 1;
		.title {
			font-weight: 600;
			font-size: 28rpx;
			color: #2C2E3A;
		}
		
		.desc {
			font-weight: 400;
			font-size: 20rpx;
			color: #ABABAB;
		}
	}
	.qr-code-cell {
		background: #ccc;
		width: 112rpx;
		height: 112rpx;
		margin: 0 20rpx 0 12rpx;
	}
}
</style>