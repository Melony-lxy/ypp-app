<script>
	export default {
		onLaunch: function() {
			// console.log('App Launch')

			// tabbar中间按钮点击事件
			uni.onTabBarMidButtonTap(function(e) {
				uni.navigateTo({
					url: "/pages/release/release/index",
					animationType: "slide-in-bottom", // 动画类型
					animationDuration: 150, // 窗口动画持续时间，单位为 ms
					fail(err) {
						// console.log(err)
					}
				})
			})
			
			
		},
		onShow: function() {
			// console.log('App Show')
		},
		onHide: function() {
			// console.log('App Hide')
		},
		onLoad() {
			
		},

	}
</script>

<style lang="scss">
	@import '@/static/scss/index.scss';
</style>