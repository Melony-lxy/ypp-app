<script setup>
	
	import { TUIChatKit } from './TUIKit';
	TUIChatKit.init();
	uni.$SDKAppID = 1600042933;
	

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
	const openinstall = uni.requireNativePlugin('openinstall-plugin');
	import publishView from '@/utils/publishView.js'
	import forceUpdateView from '@/utils/forceUpdateView.js'


	const flag = ref(0)
	// 页面显示时的操作
	onLaunch(() => {
		console.log('App Launch')

		openinstall.init();



		// tabbar中间按钮点击事件
		uni.onTabBarMidButtonTap((e) => {
			publishView()
			
		});

		

	})


	// 页面显示时的操作
	onShow(() => {
		console.log('App Show')
		getQiangGeng().then(res => {
			console.log(JSON.stringify(res))
			flag.value = res.data;
			// flag.value = 1;
			forceUpdateView(flag.value)
			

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
			background: rgba(0, 0, 0, 0.1) !important;
		}
	}
</style>