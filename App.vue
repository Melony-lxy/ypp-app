<script setup>
	import { onLoad, onLaunch, onShow, onHide, onUnload } from "@dcloudio/uni-app";
	import { ref, computed } from 'vue';
	import { getQiangGeng } from '@/api/system/user.js';
	import store from '@/store';
	import config from '@/config.js';
	import TencentCloudChat from '@tencentcloud/chat';


	// #ifndef APP-HARMONY 
	import { TUIChatKit } from './TUIKit';
	import { TUILogin } from '@tencentcloud/tui-core';
	TUIChatKit.init();
	// #endif 

	// #ifdef APP-HARMONY 
	import TIMUploadPlugin from 'tim-upload-plugin';
	// #endif 

	// #ifdef APP-PLUS
	import publishView from '@/utils/publishView.js';
	import forceUpdateView from '@/utils/forceUpdateView.js';
	import disableUserView from '@/utils/disableUserView.js';
	import splashScreenView from '@/utils/splashScreenView.js';
	// #endif

	// #ifdef H5
	import publishViewH5 from '@/utils/publishViewH5.js';
	// #endif

	const ifLogin = computed(() => store.state.user.ifLogin);
	const chatId = computed(() => store.state.user.chatId);
	const userSign = computed(() => store.state.user.userSign);
	const status = computed(() => store.state.user.status);
	const flag = ref(0);
	const textMsg = ref('');

	const chat = TencentCloudChat.create({
		SDKAppID: config.appInfo.SDKAppID,
	});
	chat.setLogLevel(1); // 0普通级别，日志量较多，接入时建议使用     1release 级别，SDK 输出关键信息，生产环境时建议使用
	// #ifdef APP-HARMONY 
	// 注册腾讯云即时通信 IM 上传插件
	chat.registerPlugin({ 'tim-upload-plugin': TIMUploadPlugin });
	// #endif

	const onTotalUnreadMessageCountUpdated = (event) => {
		let count = event.data ? event.data : 0;
		if (count == 0) {
			textMsg.value = '';
		} else if (count > 0 && count < 99) {
			textMsg.value = count + '';
		} else {
			textMsg.value = '99+';
		}
		dealUnRead();
	};
	const dealUnRead = () => {
		// console.log('执行dealUnRead--------------------')
		uni.$emit('reloadGeShuCountOn', { textMsg: textMsg.value });
		if (textMsg.value) {
			uni.setTabBarBadge({
				index: 2,
				text: textMsg.value
			});
		} else {
			uni.removeTabBarBadge({
				index: 2
			});
		}
	}
	chat.on(TencentCloudChat.EVENT.TOTAL_UNREAD_MESSAGE_COUNT_UPDATED, onTotalUnreadMessageCountUpdated);
	// #ifdef APP-PLUS
	import * as Push from '@/uni_modules/TencentCloud-Push';
	const openinstall = uni.requireNativePlugin('openinstall-plugin');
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
	// #endif




	// 页面显示时的操作
	onLaunch(() => {
		console.log('App Launch')

		uni.addInterceptor('switchTab', {
			invoke(e) {
				if (e.url.includes('/pages/price/price/index') || e.url.includes('/pages/realTimeInfo/realTimeInfo') || e.url.includes('/pages/index') || e.url == ('/') || ifLogin.value) {
					return true;
				} else {
					uni.navigateTo({
						url: `/pages/login?jumpType=switchTab&jumpUrl=${e.url}`
					})
					return false;
				}
			},
			success(e) {
				setTimeout(() => {
					dealUnRead()
				}, 500)
			},
			fail(err) {
				console.log('切换失败:', err)
			}
		});
		uni.addInterceptor('navigateTo', {
			invoke(e) {
				const interceptorList = ['/pages/warehouse/findLooseNumberDetail/index',
					'/pages/warehouse/findNumberDetail/index',
					'/pages/warehouse/numberDefaultDetail/index',
					'/pages/warehouse/myWarehouse/index',
					'/pages/publish2/detailNew/detailNew',
					'/pages/publish2/purchaseDetailNew/purchaseDetailNew',
					'/pages/first/searchNumber/searchNumber',
					'/pages/member/lottery/lottery'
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
		uni.addInterceptor('request', {
			invoke(e) {
				// #ifdef APP-PLUS
				if (e.url.includes('/product/loongBanknote/matchNumber')) {
					openinstall.reportEffectPoint("matchNumber", 1);
				}
				if (e.url.includes('/product/match/oneKeySearchNumber')) {
					openinstall.reportEffectPoint("oneKeySearchNumber", 1);
				}
				// #endif
			}
		});

		if (ifLogin.value) {
			// #ifdef APP-PLUS || H5
			TUILogin.login({
					SDKAppID: config.appInfo.SDKAppID,
					userID: chatId.value,
					userSig: userSign.value,
					useUploadPlugin: true,
					framework: `vue3`
				})
				.catch(() => {});
			// #endif

			// #ifdef APP-HARMONY 
			// 登录 Chat
			let promise = chat.login({ userID: chatId.value, userSig: userSign.value });
			promise.then(function(imResponse) {
				console.log('---------成功登陆：' + JSON.stringify(imResponse)); // 登录成功
				if (imResponse.data.repeatLogin === true) {
					// 标识账号已登录，本次登录操作为重复登录。
					console.log('---------重复登陆：' + imResponse.data.errorInfo);
				}
			}).catch(function(imError) {
				console.warn('login error:', imError); // 登录失败的相关信息
			});
			// #endif
		}

		// #ifdef APP-PLUS
		splashScreenView();
		openinstall.init();
		openinstall.registerWakeUp(function(result) {
			console.log('-------------getWakeup : channel=' + result.channelCode + ', data=' + result.bindData);
			if (result && result.bindData) {
				let bindData = JSON.parse(result.bindData);
				let _jumpUrl = decodeURIComponent(bindData.jumpUrl).replace(/^"(.*)"$/, '$1');
				console.log('_jumpUrl: ', _jumpUrl);
				console.log('另外的值为: ', '/pages/publish/goodsDetail/index?id=7339');
				console.log("比值为: " + JSON.stringify(_jumpUrl == '/pages/publish/goodsDetail/index?id=7339'));
				uni.navigateTo({
					url: _jumpUrl
				})
			}
		});


		if (ifLogin.value) {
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
			// #ifdef APP-PLUS
			publishView()
			// #endif

			// #ifdef APP-HARMONY
			uni.navigateTo({
				url: '/pages/globalPage/publishMenu/publishMenu'
			})
			// #endif

			// #ifdef H5
			uni.hideTabBar()
			publishViewH5()
			// #endif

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
			// #ifdef APP-PLUS
			forceUpdateView(flag.value)
			// #endif

			// #ifdef APP-HARMONY
			if (flag.value == 2) {
				uni.reLaunch({
					url: '/pages/globalPage/updateVersion/updateVersion'
				})
			} else if (flag.value == 1) {
				uni.navigateTo({
					url: '/pages/globalPage/updateVersion/updateVersion'
				})
			}
			// #endif
		});
	})

	// 页面隐藏时的操作
	onHide(() => {
		// console.log('App Hide')
	})

	// 页面加载时操作
	onLoad(() => {
		// console.log('App Loaded')
	})
	onUnload(() => {
		// console.log('App onUnload')
	})
</script>

<style lang="scss">
	//有些样式在nvue中会报错，所以把它排除掉
	/* #ifndef APP-PLUS-NVUE */
	@import '@/static/scss/index.scss';
	/* #endif */
</style>