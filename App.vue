<script setup>
	// import { TUILogin } from '@tencentcloud/tui-core';
	// import { TUIChatKit } from './TUIKit';
	// TUIChatKit.init();
	// uni.$SDKAppID = 1600042933;
	// uni.$userID = '666'; // Your userID
	// uni.$userSig = 'eJwtzF0LgjAUxvHvsuuQeea2FLoRoS6KQAuad9LO5CCFb8Ug*u6Zevn8Hvh-2OVYBG-sWcIg4Gwzb7L4HMnRzEqplQfbVG1LliWh4pxHEAuxPOhb6nFyKSVM16IjPf6mRQQSxBbWCtVT1aRNp-aQGY86Lk2e*xjLMavPhfPiFd70wQ33rhCn6rpj3x9Sti-4';

	
	import {
		onLoad,
		onLaunch,
		onShow,
		onHide
	} from "@dcloudio/uni-app";
	import {
		getQiangGeng
	} from '@/api/system/user.js';
	import {
		ref
	} from 'vue'
	// const openinstall = uni.requireNativePlugin('openinstall-plugin');

	const flag = ref(0)
	// 页面显示时的操作
	onLaunch(() => {
		console.log('App Launch')

		// openinstall.init();
		
		
		
		// tabbar中间按钮点击事件
		// uni.onTabBarMidButtonTap((e) => {
		// 	uni.navigateTo({
		// 		url: "/pages/price/price/index",
		// 		animationType: "auto", // 动画类型
		// 		animationDuration: 150, // 窗口动画持续时间，单位为 ms
		// 		fail(err) {
		// 			console.error(err)
		// 		}
		// 	})
		// });

		
		 // TUILogin.login({
			//    SDKAppID: uni.$SDKAppID,
			//    userID: uni.$userID, 
			//    userSig: uni.$userSig, 
			//    useUploadPlugin: true, // If you need to send rich media messages, please set to true.
			//    framework: `vue3` // framework used vue2 / vue3
			//  }).catch(() => {});
		
	})


	// 页面显示时的操作
	onShow(() => {
		console.log('App Show')
		getQiangGeng().then(res => {
			console.log(JSON.stringify(res))
			flag.value = res.data;
			// flag.value = 1;
			if (flag.value == 1) {
				uni.navigateTo({
					url: '/pages/user/forceUpdate/index'
				})
			} else if (flag.value == 2) {
				uni.reLaunch({
					url: '/pages/user/forceUpdate/index'
				})
			} else {

			}

		});
	})

	// 页面隐藏时的操作
	onHide(() => {
		console.log('App Hide')
	})

	// 页面加载时操作
	onLoad(() => {
		console.log('App Loaded')


	})
</script>

<style lang="scss">
@import '@/static/scss/index.scss';

::v-deep {
	.uni-tabbar-border {
		background: rgba(0,0,0,0.1) !important;
	}
}
</style>