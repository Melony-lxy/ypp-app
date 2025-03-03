<script setup>
	import { TUIChatKit } from './TUIKit';
	import { TUILogin } from '@tencentcloud/tui-core';
	import TencentCloudChat from '@tencentcloud/chat';
	import * as Push from '@/uni_modules/TencentCloud-Push';
	import { onLoad, onLaunch, onShow, onHide } from "@dcloudio/uni-app";
	import { ref, computed } from 'vue';
	import { getQiangGeng } from '@/api/system/user.js';
	import store from '@/store';
	import publishView from '@/utils/publishView.js'
	import forceUpdateView from '@/utils/forceUpdateView.js';
	import disableUserView from '@/utils/disableUserView.js';
	import splashScreenView from '@/utils/splashScreenView.js';
	import config from '@/config.js';

	const ifLogin = computed(() => store.state.user.ifLogin);
	const chatId = computed(() => store.state.user.chatId);
	const userSign = computed(() => store.state.user.userSign);
	const status = computed(() => store.state.user.status);
	const flag = ref(0);
	// #ifdef APP-PLUS
	const openinstall = uni.requireNativePlugin('openinstall-plugin');
	const chat = TencentCloudChat.create({
		SDKAppID: config.appInfo.SDKAppID,
	});
	TUIChatKit.init();

	// 监听通知栏点击事件，获取推送扩展信息
	Push.addPushListener(Push.EVENT.NOTIFICATION_CLICKED, (res) => {
		// res 为推送扩展信息
		console.log('--------------------------------------------------------------------------------------------------');
		console.log('notification clicked', JSON.stringify(res));
	});

	// 监听在线推送
	Push.addPushListener(Push.EVENT.MESSAGE_RECEIVED, (res) => {
		// res 为消息内容
		console.log('--------------------------------------------------------------------------------------------------');
		console.log('message received', res);
	});

	// 监听在线推送被撤回
	Push.addPushListener(Push.EVENT.MESSAGE_REVOKED, (res) => {
		// res 为被撤回的消息 ID
		console.log('--------------------------------------------------------------------------------------------------');
		console.log('message revoked', res);
	});

	const onTotalUnreadMessageCountUpdated = (event) => {
		// console.log('未读消息个数：' + event.data);
		let count = event.data ? event.data : 0;
		let textMsg = count > 99 ? '99+' : count + '';

		if (count > 0) {
			// console.log('添加角标...');
			uni.setTabBarBadge({
				index: 2,
				text: textMsg,
				success: () => {
					// console.log('角标添加成功');
				},
				fail: (err) => {
					// console.error('角标添加失败', err);
				}
			});
		} else {
			// console.log('移除角标...');
			uni.removeTabBarBadge({
				index: 2,
				success: () => {
					// console.log('角标移除成功');
				},
				fail: (err) => {
					// console.error('角标移除失败', err);
				}
			});

		}
	};
	chat.on(TencentCloudChat.EVENT.TOTAL_UNREAD_MESSAGE_COUNT_UPDATED, onTotalUnreadMessageCountUpdated);
	// #endif




	// 页面显示时的操作
	onLaunch(() => {
		console.log('App Launch')

		uni.addInterceptor('switchTab', {
			invoke(e) {
				console.log('switchTab 拦截器', e)
				if (e.url.includes('/pages/price/price/index') || e.url.includes('/pages/index') || e.url == ('/') || ifLogin.value) {
					return true;
				} else {
					uni.navigateTo({
						url: `/pages/login?jumpType=switchTab&jumpUrl=${e.url}`
					})
					return false;
				}
			}
		});
		uni.addInterceptor('navigateTo', {
			invoke(e) {
				console.log('navigateTo 拦截器', e)
				const interceptorList = ['/pages/warehouse/findLooseNumberDetail/index',
					'/pages/warehouse/findNumberDetail/index',
					'/pages/information/MyPublish/detail'
				]
				let ifContain = false;
				interceptorList.forEach(p => {
					if (e.url.includes(p)) {
						ifContain = true;
					}
				})
				if (ifContain && !ifLogin.value && !e.url.includes('/pages/login')) {
					uni.navigateTo({
						url: `/pages/login?jumpType=navigateTo&jumpUrl=${e.url}`
					})
					return false;
				} else {
					return true;
				}
			}
		});

		// #ifdef APP-PLUS
		splashScreenView();

		openinstall.init();

		if (ifLogin.value) {
			TUILogin.login({
					SDKAppID: config.appInfo.SDKAppID,
					userID: chatId.value,
					userSig: userSign.value,
					useUploadPlugin: true, // If you need to send rich media messages, please set to true.
					framework: `vue3` // framework used vue2 / vue3
				})
				.catch(() => {});

			Push.setRegistrationID(chatId.value, () => {
				console.log('setRegistrationID ok', chatId.value);
				Push.registerPush(config.appInfo.SDKAppID, config.appInfo
					.appKey, (data) => {
						console.log('registerPush ok', data);
						Push.getRegistrationID((registrationID) => {
							console.log('getRegistrationID ok', registrationID);
						});
					}, (errCode, errMsg) => {
						console.error('registerPush failed', errCode, errMsg);
					});
			});
		}
		// #endif

		// tabbar中间按钮点击事件
		uni.onTabBarMidButtonTap((e) => {
			publishView()
			
			// disableUserView();
			
			forceUpdateView(1)
			
		});

	})

	// 页面显示时的操作
	onShow(() => {
		console.log('App Show')
		console.log('status.value:' + status.value)
		if (status.value == '1') {
			disableUserView();
		}


		getQiangGeng().then(res => {
			// console.log(JSON.stringify(res))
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