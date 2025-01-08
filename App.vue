<script setup>
	//腾讯聊天IM
	import {
		TUIChatKit
	} from './TUIKit';
	import {
		TUILogin
	} from '@tencentcloud/tui-core';
	import TencentCloudChat from '@tencentcloud/chat';



	TUIChatKit.init();
	uni.$SDKAppID = 1600042933;
	uni.$appKey = 'quDiHq7bfrewaKul5ZGbJLQ9QgnafK6B2zErBC1au0pWaEp10wfV9WujZtZeodwU';
	const chat = TencentCloudChat.create({
		SDKAppID: uni.$SDKAppID,
	});

	// 集成 TencentCloud-Push
	import * as Push from '@/uni_modules/TencentCloud-Push';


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

	const onTotalUnreadMessageCountUpdated = (event) => {
		console.log('未读消息个数：' + event.data);
		let count = event.data ? event.data : 0;
		let textMsg = count > 99 ? '99+' : count + '';

		if (count > 0) {
			console.log('添加角标...');
			uni.setTabBarBadge({
				index: 2,
				text: textMsg,
				success: () => {
					console.log('角标添加成功');
				},
				fail: (err) => {
					console.error('角标添加失败', err);
				}
			});
		} else {
			console.log('移除角标...');
			// uni.removeTabBarBadge({
			// 	index: 2,
			// 	success: () => {
			// 		console.log('角标移除成功');
			// 	},
			// 	fail: (err) => {
			// 		console.error('角标移除失败', err);
			// 	}
			// });
			uni.setTabBarBadge({
				index: 2,
				text: textMsg,
				success: () => {
					console.log('角标添加成功');
				},
				fail: (err) => {
					console.error('角标添加失败', err);
				}
			});
		}
	};

	chat.on(TencentCloudChat.EVENT.TOTAL_UNREAD_MESSAGE_COUNT_UPDATED, onTotalUnreadMessageCountUpdated);





	import {
		onLoad,
		onLaunch,
		onShow,
		onHide,
		onTabItemTap
	} from "@dcloudio/uni-app";
	import {
		getQiangGeng
	} from '@/api/system/user.js';
	import {
		ref,
		computed
	} from 'vue';
	import store from '@/store';
	const ifLogin = computed(() => store.state.user.ifLogin);
	const chatId = computed(() => store.state.user.chatId);
	const userSign = computed(() => store.state.user.userSign);
	const openinstall = uni.requireNativePlugin('openinstall-plugin');
	import publishView from '@/utils/publishView.js'
	import forceUpdateView from '@/utils/forceUpdateView.js'


	const flag = ref(0)
	// 页面显示时的操作
	onLaunch(() => {
		console.log('App Launch')

		openinstall.init();

		if (ifLogin.value) {
			uni.$userID = chatId.value;
			uni.$userSig = userSign.value;
			TUILogin.login({
					SDKAppID: uni.$SDKAppID,
					userID: uni.$userID,
					userSig: uni.$userSig,
					useUploadPlugin: true, // If you need to send rich media messages, please set to true.
					framework: `vue3` // framework used vue2 / vue3
				})
				.catch(() => {});
		}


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
</style>