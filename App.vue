<script setup>
	import {
		onLoad,
		onLaunch,
		onShow,
		onHide,
		onTabItemTap
	} from "@dcloudio/uni-app";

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