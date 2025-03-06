<template>
	<view class="page-login">
		<image @click="goToBack" class="image-back" src="/static/images/head/close_grey.png" />
		<view class="view-container-login">

			<image class="image-logo" src="../static/images/login/firstPic.png" mode="widthFix" />

			<view class="title-text">每一次收藏都是传承的开始</view>

			<view class="view-input" style="margin-top: 134rpx;">
				<view class="input-style" style="margin-left: 44rpx;">+86</view>
				<input class="input-style" style="margin-left: 20rpx;  width: 520rpx;" v-model="loginForm.phone" type="tel" placeholder="请输入你的手机号" placeholder-class="input-placeholder-style" maxlength="11" />
			</view>
			<view class="view-input" style="margin-top: 50rpx;">
				<input class="input-style" style="padding-left: 44rpx; width: 410rpx;" v-model="loginForm.code" type="number" placeholder="请输入验证码" placeholder-class="input-placeholder-style" maxlength="6" />
				<view v-if="isCodeClick" class="yzm-style">
					{{!counting?'获取验证码': `${count}秒后重新获取`  }}
				</view>
				<view v-if="!isCodeClick" class="yzm-style" @click="getCode">
					获取验证码
				</view>
			</view>
			<view class="view-input" style="margin-top: 50rpx;">
				<input class="input-style" style="padding-left: 44rpx; width: 650rpx; " v-model="loginForm.inviteCode" type="input-style" placeholder="请输入邀请码（选填）" placeholder-class="input-placeholder-style" maxlength="6" />
			</view>
			<label @click="handleLogin" class="login-button">登录</label>
			<view class="view-xieyi" @click="handleSelectPrivacy">
				<image class="image-duihao" :src="selectImg" mode="widthFix"></image>
				<view class="xieyi-text">
					<text>新用户将自动注册艺品会平台，并同意</text>
					<text @click.stop="jumpToXieyi(0)" style="color: #FFC400;">《用户协议》</text>
					<text>和</text>
					<text @click.stop="jumpToXieyi(1)" style="color: #FFC400;">《隐私协议》</text>
				</view>
			</view>
		</view>
	</view>
</template>

<script setup>
	import { getCodePhone } from '@/api/login'
	import { ref, computed } from "vue";
	import { onLoad } from "@dcloudio/uni-app";
	import config from '@/config.js';
	import store from '@/store';
	const chatId = computed(() => store.state.user.chatId);
	const userSign = computed(() => store.state.user.userSign);
	const codeUrl = ref('');
	const isClick = ref(false); // 防止重复点击的状态
	const isCodeClick = ref(false); // 防止重复点击的状态
	const selectEnabled = ref(false);
	const selectImg = ref("/static/images/login/xieyi_unselect.png");
	const globalConfig = ref(config);
	const count = ref(60);
	const counting = ref(false);
	const jumpType = ref('');
	const jumpUrl = ref('');
	const loginForm = ref({
		phone: "",
		code: "",
		uuid: '',
		inviteCode: '',
	});
	import { TUILogin } from '@tencentcloud/tui-core';
	// #ifdef APP-PLUS
	import * as Push from '@/uni_modules/TencentCloud-Push';
	const openinstall = uni.requireNativePlugin('openinstall-plugin');
	// #endif

	const goToBack = () => {
		uni.navigateBack({
			delta: 1
		});
	}
	const jumpToXieyi = (index) => {
		const site = globalConfig.value.appInfo.agreements[1];
		uni.navigateTo({
			url: `/pages/common/webview/index?title=${site.title}&url=${site.url}`
		});
	};

	const handleSelectPrivacy = () => {
		selectEnabled.value = !selectEnabled.value;
		selectImg.value = selectEnabled.value ? "/static/images/login/xieyi_.png" : "/static/images/login/xieyi_unselect.png";
	};

	const getCode = async () => {
		try {
			if (!loginForm.value.phone) {
				throw new Error('请输入您的手机号');
			}
			const phoneReg = /^1[3456789]\d{9}$/;
			if (!phoneReg.test(loginForm.value.phone)) {
				throw new Error('请输入正确的手机格式');
			}
			if (counting.value) return;
			isCodeClick.value = true;
			uni.showLoading({
				title: '获取验证码...'
			});
			const res = await getCodePhone({ phone: loginForm.value.phone });
			if (res.code === 200) {
				console.log('验证码res:', JSON.stringify(res));
				counting.value = true;
				const timer = setInterval(() => {
					count.value--;
					if (count.value <= 0) {
						clearInterval(timer);
						counting.value = false;
						isCodeClick.value = false;
						count.value = 60;
					}
				}, 1000);
			} else {
				throw new Error(res.msg || '获取验证码失败');
			}
		} catch (err) {
			console.log(JSON.stringify(err))
			uni.showToast({
				title: err.message || '获取验证码失败',
				icon: 'none'
			});
			counting.value = false;
			isCodeClick.value = false;
		} finally {
			uni.hideLoading();
		}
	};

	const handleLogin = async () => {
		try {
			if (!loginForm.value.phone) {
				throw new Error('请输入您的账号');
			}
			if (!loginForm.value.code) {
				throw new Error('请输入验证码');
			}
			if (!selectEnabled.value) {
				throw new Error('请勾选协议');
			}

			// 防止重复点击
			if (isClick.value) return;
			isClick.value = true;

			uni.showLoading({ title: '登录中，请耐心等待...' });

			// 登录流程
			await store.dispatch('LoginPhone', loginForm.value);

			// 获取用户信息
			await store.dispatch('GetIOSInfo');

			// IM登录
			await TUILogin.login({
				SDKAppID: globalConfig.value.appInfo.SDKAppID,
				userID: chatId.value,
				userSig: userSign.value,
				useUploadPlugin: true,
				framework: 'vue3'
			});

			// #ifdef APP-PLUS
			// 推送注册
			Push.setRegistrationID(chatId.value, () => {
				Push.registerPush(
					globalConfig.value.appInfo.SDKAppID,
					globalConfig.value.appInfo.appKey,
					(data) => {
						console.log('registerPush ok', data);
						Push.getRegistrationID((registrationID) => {
							console.log('getRegistrationID ok', registrationID);
						});
					},
					(errCode, errMsg) => console.error('registerPush failed', errCode, errMsg)
				);
			});
			// #endif

			uni.$emit('reloadMyWarehouse');
			jumpToPage();

		} catch (err) {
			uni.showToast({
				title: err.message || '登录失败',
				icon: 'none'
			});
		} finally {
			isClick.value = false;
			uni.hideLoading();
		}
	};

	const jumpToPage = () => {
		console.log(jumpType.value)
		console.log(jumpUrl.value)




		if (['self', 'request', 'upload'].includes(jumpType.value)) {
			goToBack();
		} else if (['switchTab'].includes(jumpType.value)) {
			uni.switchTab({
				url: jumpUrl.value
			});
		} else if (['navigateTo'].includes(jumpType.value)) {
			uni.redirectTo({
				url: jumpUrl.value
			});
		} else {
			goToBack();
		}
	};


	onLoad((options) => {

		console.log(JSON.stringify(options))
		jumpUrl.value = options.jumpUrl || '';
		jumpType.value = options.jumpType || '';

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
	::v-deep .input-placeholder-style {
		font-weight: 400;
		font-size: 28rpx;
		color: #C2C2C2;
		line-height: 40rpx;
	}

	.page-login {
		width: 100vw;
		height: 100vh;
		position: relative;
		background: #FFFFFF;
		display: flex;
		justify-content: center;
		font-family: PingFangSC, PingFang SC;


		.image-back {
			width: 36rpx;
			height: 36rpx;
			left: 40rpx;
			top: 112rpx;
			position: absolute;
		}




		.view-container-login {
			width: 750rpx;
			height: 100vh;
			display: flex;
			flex-direction: column;
			align-items: center;

			.image-logo {
				width: 236rpx;
				height: 80rpx;
				margin-top: 264rpx;
			}

			.title-text {
				margin-top: 20rpx;
				font-weight: 300;
				font-size: 28rpx;
				color: #656565;
				line-height: 40rpx;
			}

			.input-style {
				font-weight: 500;
				font-size: 28rpx;
				color: #2C2E3A;
				line-height: 28rpx;
			}

			.view-input {
				width: 670rpx;
				height: 104rpx;
				background: #F8F8F8;
				border-radius: 52rpx;
				display: flex;
				align-items: center;
				position: relative;

				.yzm-style {
					position: absolute;
					right: 44rpx;
				}
			}

			.login-button {
				width: 670rpx;
				height: 104rpx;
				margin-top: 120rpx;
				display: flex;
				align-items: center;
				justify-content: center;
				background: #FFC400;
				border-radius: 52rpx;
				font-weight: 600;
				font-size: 34rpx;
				color: #FFFFFF;
				line-height: 34rpx;
			}

			.view-xieyi {
				display: flex;
				width: 670rpx;
				margin-top: 24rpx;

				.image-duihao {
					width: 36rpx;
					height: 36rpx;
					padding: 4rpx;
					margin-left: 10rpx;
					margin-right: 10rpx;
					flex-grow: 0;
					flex-shrink: 0;
				}

				.xieyi-text {
					font-weight: 400;
					font-size: 26rpx;
					color: #C2C2C2;
					line-height: 36rpx;
				}
			}


		}


	}
</style>