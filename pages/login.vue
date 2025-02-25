<template>
	<view class="normal-login-container">
		<image @click="goToIndex" class="image-back" src="/static/images/head/close_grey.png"></image>
		<image class="image-logo" src="../static/images/login/firstPic.png" mode="widthFix">
		</image>
		<text class="title">每一次收藏都是传承的开始</text>

		<view class="login-form-content">
			<view class="input-item flex align-center">
				<view class="text-phone-head">+86</view>
				<input v-model="loginForm.phone" class="input" type="tel" placeholder="请输入你的手机号" maxlength="11" />
			</view>
			<view class="input-item flex align-center">
				<input v-model="loginForm.code" type="number" class="input input-style" placeholder="请输入验证码" maxlength="6" />
				<view class="text-code" @click="getCode" :disabled="counting">
					{{ counting ? `${count}秒后重新获取` : '获取验证码' }}
				</view>
			</view>
			<view class="input-item flex align-center">
				<input v-model="loginForm.inviteCode" type="input" class="input input-style" placeholder="请输入邀请码（选填）" maxlength="6" />
			</view>
			<view class="action-btn">
				<label @click="handleLogin" class="login-btn">
					<view class="login-text">登录</view>
				</label>
			</view>
		</view>

		<view class="xieyi">
			<image class="image-duihao" @click="handleSelectPrivacy" :src="selectImg" mode="widthFix"></image>
			<view class="xieyi-limian">
				<text class="text-putong">新用户将自动注册艺品会平台，并同意</text>
				<text @click="handleUserAgrement" class="text-kuohao">《用户协议》</text>
				<text class="text-putong">和</text>
				<text @click="handlePrivacy" class="text-kuohao">《隐私协议》</text>
			</view>
		</view>
	</view>
</template>

<script setup>
	import {
		getCodeImg,
		getCodePhone
	} from '@/api/login'
	import {
		ref,
		computed
	} from "vue";
	import {
		onLoad
	} from "@dcloudio/uni-app";


	import user from '@/store/modules/user';
	import config from '@/config.js';
	import store from '@/store';
	// #ifdef APP-PLUS
	import {
		TUILogin
	} from '@tencentcloud/tui-core';
	import * as Push from '@/uni_modules/TencentCloud-Push';
	import publishView from '@/utils/publishView.js'
	const openinstall = uni.requireNativePlugin('openinstall-plugin');
	// #endif
	const chatId = computed(() => store.state.user.chatId);
	const userSign = computed(() => store.state.user.userSign);
	const codeUrl = ref("");
	const tabNum = ref(0);
	const isClick = ref(false); // 防止重复点击的状态
	const selectEnabled = ref(false);
	const selectImg = ref("/static/images/login/xieyi_unselect.png");
	const globalConfig = ref(config);
	const count = ref(60); // 倒计时时长，单位为秒
	const counting = ref(false); // 是否正在倒计时
	const loginForm = ref({
		phone: "",
		code: "",
		uuid: '',
		inviteCode: '',
	});
	// 隐私协议
	function handlePrivacy() {
		let site = globalConfig.value.appInfo.agreements[1];
		uni.navigateTo({
			url: `/pages/common/webview/index?title=${site.title}&url=${site.url}`
		});
	};
	// 用户协议
	function handleUserAgrement() {
		let site = globalConfig.value.appInfo.agreements[0]
		uni.navigateTo({
			url: `/pages/common/webview/index?title=${site.title}&url=${site.url}`
		});
	};
	// 勾选协议
	function handleSelectPrivacy() {
		selectEnabled.value = !selectEnabled.value;
		if (selectEnabled.value) {
			selectImg.value = "/static/images/login/xieyi_.png"
		} else {
			selectImg.value = "/static/images/login/xieyi_unselect.png"
		}
	};

	// 获取图形验证码
	function getCode() {
		if (loginForm.value.phone === "") {
			uni.showToast({
				title: '请输入您的手机号',
				icon: 'none',
				mask: false,
				duration: 1000
			});
			// this.$modal.msgError("请输入您的账号")
		} else {
			if (counting.value) return;
			var reg = /^1[3456789]\d{9}$/;
			if (!reg.test(loginForm.value.phone)) {
				uni.showToast({
					title: '请输入正确的手机格式',
					icon: 'none'
				})
				return
			}
			counting.value = true;
			const timer = setInterval(() => {
				count.value--;
				if (count.value <= 0) {
					clearInterval(timer);
					counting.value = false;
					count.value = 60; // 重置倒计时时长
				}
			}, 1000);
			getCaptcha();

		}
	};

	// 获取验证码的接口
	async function getCaptcha() {
		try {
			let res = await getCodePhone({ //调用后台接口，把参数传给后台
				phone: loginForm.value.phone
			});
			if (res.code == 200) { //调用成功之后的操作
				console.log('验证码res:' + JSON.stringify(res))
			}
		} catch (err) {
			// console.log(err);
			//TODO handle the exception
		}
	}

	async function handleLogin() {
		if (loginForm.value.phone === "") {
			uni.showToast({
				title: '请输入您的账号',
				mask: false,
				icon: 'none',
				duration: 1000
			});
		} else if (loginForm.value.code === "") {
			uni.showToast({
				title: '请输入验证码',
				icon: 'none',
				mask: false,
				duration: 1000
			});
		} else if (!selectEnabled.value) {
			uni.showToast({
				title: '请勾选协议',
				icon: 'none',
				mask: false,
				duration: 1000
			});
		} else {
			// uni.showToast({
			// 	title: '登录中，请耐心等待...',
			// 	mask: false,
			// 	duration: 1000
			// });
			uni.showLoading({
				title: '登录中，请耐心等待...'
			});
			pwdLogin()
		}
	};
	// 密码登录
	async function pwdLogin() {
		/* this.$modal.closeLoading() */
		// console.log('loginForm:' + JSON.stringify(loginForm.value))
		if (isClick.value) return; // 如果正在执行登录函数，则直接返回，防止重复点击
		isClick.value = true; // 开始执行登录操作，设置状态为真
		store.dispatch('LoginPhone', loginForm.value).then(res => {
			// console.log('res1:' + res)
			loginSuccess();
		}).catch(res => {
			// console.log('res2:' + res)
			// 登录成功或失败后的操作
			isClick.value = false; // 重置状态，允许再次点击
		})
	};

	async function loginSuccess(result) {
		// 设置用户信息
		store.dispatch('GetIOSInfo').then(res => {
			// console.log('获取用户res1:' + res)
			// 登录成功或失败后的操作
			isClick.value = false; // 重置状态，允许再次点击
			// #ifdef APP-PLUS
			TUILogin.login({
					SDKAppID: globalConfig.value.appInfo.SDKAppID,
					userID: chatId.value,
					userSig: userSign.value,
					useUploadPlugin: true, // If you need to send rich media messages, please set to true.
					framework: `vue3` // framework used vue2 / vue3
				})
				.catch(() => {});

			Push.setRegistrationID(chatId.value, () => {
				console.log('setRegistrationID ok', chatId.value);
				Push.registerPush(globalConfig.value.appInfo.SDKAppID, globalConfig.value.appInfo
					.appKey, (data) => {
						console.log('registerPush ok', data);
						Push.getRegistrationID((registrationID) => {
							console.log('getRegistrationID ok', registrationID);
						});
					}, (errCode, errMsg) => {
						console.error('registerPush failed', errCode, errMsg);
					});
			});

			// #endif

			if (tabNum.value == 3) {
				uni.navigateBack({
					delta: 1
				});
				return;
			}

			if (tabNum.value == 2) publishView()
			const url_map = {
				0: '/pages/index',
				1: '/pages/warehouse/myWarehouse/index',
				2: '/pages/index',
				3: '/pages/hotTopic/hotTopicOperate/index',
			}

			const redirectUrl = url_map[tabNum.value]
			uni.switchTab({ url: redirectUrl })

			// uni.navigateBack({
			// 	delta: 1
			// });
		}).finally(() => {
				uni.hideLoading();
			}

		);

	}

	const goToIndex = () => {
		uni.switchTab({
			url: '/pages/index'
		});
	}

	onLoad((options) => {
		if (options) {
			tabNum.value = options.tabNum;
		}

		// #ifdef APP-PLUS
		openinstall.getInstall(
			8,
			function(result) {
				let bindData = JSON.parse(result.bindData);
				loginForm.value.inviteCode = bindData.inviteCode;
				console.log('loginForm:' + JSON.stringify(loginForm.value))
			}
		);
		// #endif

	});
</script>

<style lang="scss" scoped>
	page {
		background-color: #ffffff;
	}

	.normal-login-container {
		width: 100%;

		.image-back {
			width: 36rpx;
			height: 36rpx;
			margin-left: 40rpx;
			margin-top: 112rpx;
			display: block;
		}


		.image-logo {
			display: block;
			width: 236rpx;
			height: 80rpx;
			// border-radius: 4px;
			margin-bottom: 20rpx;
			margin-left: 258rpx;
			margin-top: 116rpx;
		}

		.title {
			display: block;
			margin-left: 208rpx;
			margin-top: 20rpx;
			width: 336rpx;
			height: 40rpx;
			font-family: PingFangSC, PingFang SC;
			font-weight: 300;
			font-size: 28rpx;
			color: #656565;
			line-height: 40rpx;
			text-align: left;
			font-style: normal;
		}

		.login-form-content {
			text-align: center;
			margin: 20px auto;
			margin-top: 15%;
			width: 670rpx;
			// border-style: solid;

			.input-item {
				margin: 20px auto;
				background-color: #f5f6f7;
				height: 104rpx;
				border-radius: 52px;

				.text-phone-head {
					margin-left: 44rpx;
					width: 52rpx;
					height: 28rpx;
					font-family: PingFangSC, PingFang SC;
					font-weight: 500;
					font-size: 28rpx;
					color: #2C2E3A;
					line-height: 28rpx;
					text-align: left;
					font-style: normal;
				}

				.input-style {
					margin-left: 44rpx;
				}

				.text-code {
					width: 400rpx;
					height: 40rpx;
					font-family: PingFangSC, PingFang SC;
					font-weight: 400;
					font-size: 28rpx;
					color: #2C2E3B;
					line-height: 40rpx;
					text-align: center;
					font-style: normal;
					margin-right: 44rpx;
					// border-color: red;
					// border-style: solid;
				}

				.icon {
					font-size: 38rpx;
					margin-left: 20rpx;
					color: #999;
				}

				.input {
					width: 100%;
					font-size: 28rpx;
					line-height: 40rpx;
					text-align: left;
					padding-left: 30rpx;
					font-family: PingFangSC, PingFang SC;
				}

			}

			.action-btn {
				margin-top: 132rpx;
				width: 670rpx;

				.login-btn {
					margin-left: 0;
					width: 670rpx;
					height: 104rpx;
					background: #FFC200;
					border-radius: 52rpx;
					display: flex;
					flex-direction: column;
					justify-content: center;
					/* 水平居中 */
					align-items: center;
					/* 垂直居中 */

					.login-text {
						// width: 72rpx;
						height: 36rpx;
						font-family: PingFangSC, PingFang SC;
						font-weight: 600;
						font-size: 36rpx;
						color: #FFFFFF;
						line-height: 36rpx;
						text-align: left;
						font-style: normal;
					}
				}
			}

			.login-code {
				height: 38px;
				float: right;

				.login-code-img {
					height: 38px;
					position: absolute;
					margin-left: 10px;
					width: 200rpx;
				}
			}
		}

		.xieyi {
			// color: #333;
			margin-top: 24rpx;
			display: flex;
			flex-direction: row;


			.image-duihao {
				width: 30rpx;
				height: 30rpx;
				margin-top: 3rpx;
				margin-left: 45rpx;
				margin-right: 10rpx;
			}

			.xieyi-limian {


				width: 624rpx;
				height: 72rpx;

				.text-putong {
					font-family: PingFangSC, PingFang SC;
					font-weight: 400;
					font-size: 26rpx;
					color: #C2C2C2;
					line-height: 36rpx;
					text-align: left;
					font-style: normal;
				}

				.text-kuohao {
					font-family: PingFangSC, PingFang SC;
					font-weight: 400;
					font-size: 26rpx;
					color: #FFC400;
					line-height: 36rpx;
					text-align: left;
					font-style: normal;
				}
			}

		}
	}
</style>