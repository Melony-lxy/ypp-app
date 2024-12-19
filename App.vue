<script setup>
	import {
		onLoad,
		onLaunch,
		onShow,
		onHide
	} from "@dcloudio/uni-app";
	import {
		getQiangGeng
	} from '@/api/system/user.js';
	// 页面显示时的操作
	onLaunch(() => {
		console.log('App Launch')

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

	})


	// 页面显示时的操作
	onShow(() => {
		console.log('App Show')
		// uni.showModal({
		// 	title: '提示',
		// 	content: '这是一个模态弹窗',
		// 	success: function (res) {
		// 		if (res.confirm) {
		// 			console.log('用户点击确定');
		// 		} else if (res.cancel) {
		// 			console.log('用户点击取消');
		// 		}
		// 	}
		// });

		// getQiangGeng().then(res => {
		// 	console.log(JSON.stringify(res))
		
		// });
		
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
</style>