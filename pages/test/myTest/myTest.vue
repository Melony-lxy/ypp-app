<template>
	<view>
		<view @click="selectSouvenir">选择纪念币</view>
		<label class="label-text">一个按钮</label>
		<view v-for="item in 100" style="background: pink; margin-bottom: 20rpx;" @click="test">{{ item }}</view>
		<!-- <sliderQRcode /> -->
		
		 <souvenir-coin v-if="souvenirCoinVisible" ref="souvenirCoinDom"></souvenir-coin>
	</view>
</template>

<script setup>
	import config from '@/config.js'
	import { ref, reactive, computed, nextTick } from 'vue'
	import { onLoad, onUnload } from "@dcloudio/uni-app"
	
	import {
		getToken
	} from '@/utils/auth'
	
	const souvenirCoinVisible = ref(false)
	const souvenirCoinDom = ref(null)
	const selectSouvenir = () => {
		souvenirCoinVisible.value = true
		nextTick(() => {
		  souvenirCoinDom.value.openPop()
		})
	}
	
	const test = () => {
		alert()
	}
	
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
		// console.log(payObj)
		// console.log('Bearer ' + getToken())

		plus.share.getServices(
			(data) => {
				// console.log(JSON.stringify(data))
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
				// console.log("跳转失败");
			}
		);


	};
	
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
	
</style>