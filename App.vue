<script setup>
	//腾讯聊天IM
	import { TUIChatKit } from './TUIKit';
	TUIChatKit.init();
	uni.$SDKAppID = 1600042933;

	// 集成 TencentCloud-Push
	import * as Push from '@/uni_modules/TencentCloud-Push';
	const SDKAppID = 1600042933; // 您的 SDKAppID
	const appKey = 'quDiHq7bfrewaKul5ZGbJLQ9QgnafK6B2zErBC1au0pWaEp10wfV9WujZtZeodwU'; // 客户端密钥
	Push.registerPush(SDKAppID, appKey, (data) => {
		console.log('registerPush ok', data);
		Push.getRegistrationID((registrationID) => {
			console.log('getRegistrationID ok', registrationID);
		});
	}, (errCode, errMsg) => {
		console.error('registerPush failed', errCode, errMsg);
	});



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

		// 监听通知栏点击事件，获取推送扩展信息
		Push.addPushListener(Push.EVENT.NOTIFICATION_CLICKED, (res) => {
			// res 为推送扩展信息
			console.log('notification clicked', res);
		});

		// 监听在线推送
		Push.addPushListener(Push.EVENT.MESSAGE_RECEIVED, (res) => {
			// res 为消息内容
			console.log('message received', res);
		});

		// 监听在线推送被撤回
		Push.addPushListener(Push.EVENT.MESSAGE_REVOKED, (res) => {
			// res 为被撤回的消息 ID
			console.log('message revoked', res);
		});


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