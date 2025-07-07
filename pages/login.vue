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
				<view @click="getCode" class="yzm-style">
					{{!counting?'获取验证码': `${count}秒后重新获取`  }}
				</view>
			</view>
			<view class="view-input" style="margin-top: 50rpx;">
				<input class="input-style" style="padding-left: 44rpx; width: 650rpx; " v-model="loginForm.inviteCode" type="input-style" placeholder="请输入邀请码（选填）" placeholder-class="input-placeholder-style" maxlength="6" />
			</view>
			<label @click="handleLogin" class="login-button">登录</label>
			<view class="view-xieyi" @click="handleSelectPrivacyOpen">
				<image class="image-duihao" :src="selectEnabled ? '/static/images/login/xieyi_.png' : '/static/images/login/xieyi_unselect.png'" mode="widthFix"></image>
				<view class="xieyi-text">
					<text>新用户将自动注册艺品品平台，并同意</text>
					<text @click.stop="jumpToXieyi(0)" style="color: #FFC400;">《用户协议》</text>
					<text>和</text>
					<text @click.stop="jumpToXieyi(1)" style="color: #FFC400;">《隐私协议》</text>
				</view>
			</view>
		</view>
		<uni-popup ref="agreePop" type="center">
			<view class="view-agree-pop">
				<view class="view-tou">服务协议和隐私政策</view>
				<view class="view-duan">请你务必审慎阅读、充分理解“服务协议”和“隐私政策”各条款，包括但不限于：为了更好的向你提供服务，我们需要收集你的设备标识、操作日志等信息用于分析、优化应用性能。</view>
				<view class="view-duan">你可阅读<text class="yellow-font" @click="jumpToXieyi(0)">《服务协议》</text>和<text class="yellow-font" @click="jumpToXieyi(1)">《隐私政策》</text>了解详细信息。如果你同意，请点击下面按钮开始接受我们的服务。</view>
				<view class="view-button">
					<label class="label-reject" @click="handleRejectPrivacy">拒绝</label>
					<label class="label-agree" @click="handleSelectPrivacy">同意</label>
				</view>
			</view>
		</uni-popup>
		<uni-popup ref="sliderPop" type="center">
			<view class="view-slider">
				<image class="back-image" src="/static/images/verificationCode/back_1.jpg"></image>
				<image class="back-re" src="/static/images/verificationCode/refresh.png"></image>
				<image id="lightId" class="puzzle-image-light" src="/static/images/verificationCode/lightPuzzle.png"></image>
				<view class="view-box-slider">
					向右拖动滑块填充拼图
				</view>
				<movable-area class="area-box">
					<movable-view direction="horizontal" class="area-view-box" @touchstart="touchstartMethod" @touchmove="touchmoveMethod" @touchend="touchendMethod">
						<image class="puzzle-image" src="/static/images/verificationCode/darkPuzzle.png"></image>
						<image class="slider-image" src="/static/images/verificationCode/notSliding.png"></image>
					</movable-view>
				</movable-area>
			</view>
		</uni-popup>
	</view>
</template>

<script setup>
	import { getCodePhone } from '@/api/login'
	import { ref, computed, onMounted, getCurrentInstance } from "vue";
	import { onLoad, onUnload } from "@dcloudio/uni-app";
	import config from '@/config.js';
	import store from '@/store';
	import { toast } from '@/utils/common';
	const chatId = computed(() => store.state.user.chatId);
	const userSign = computed(() => store.state.user.userSign);
	const instance = getCurrentInstance();

	const codeUrl = ref('');
	const isClick = ref(false); // 防止重复点击的状态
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
	const timer = ref(null);
	const agreePop = ref(null);
	const sliderPop = ref(null);
	const puzzleX = ref(0);
	// #ifdef APP-PLUS||H5
	import { TUILogin } from '@tencentcloud/tui-core';
	// #endif
	import TencentCloudChat from '@tencentcloud/chat';
	const chat = TencentCloudChat.create({
		SDKAppID: config.appInfo.SDKAppID,
	});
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

	const handleSelectPrivacyOpen = () => {
		if (!selectEnabled.value) {
			agreePop.value.open();
		} else {
			selectEnabled.value = false;
		}

	};
	const handleSelectPrivacy = () => {
		selectEnabled.value = true;
		agreePop.value.close();
	};
	const handleRejectPrivacy = () => {
		agreePop.value.close();
	};

	const getCode = async () => {
		if (counting.value) return;

		try {
			if (!loginForm.value.phone) {
				toast('请输入您的手机号');
				return;
			}
			const phoneReg = /^1[3456789]\d{9}$/;
			if (!phoneReg.test(loginForm.value.phone)) {
				toast('请输入正确的手机格式');
				return;
			}

			counting.value = true;
			uni.showLoading({
				title: '获取验证码...'
			});

			const res = await getCodePhone({ phone: loginForm.value.phone });

			if (res.code === 200) {
				console.log('验证码res:', JSON.stringify(res));
				// 请求成功后启动定时器
				timer.value = setInterval(() => {
					count.value--;
					if (count.value <= 0) {
						clearInterval(timer.value);
						counting.value = false;
						count.value = 60;
					}
				}, 1000);
			}
		} catch (err) {
			// 请求失败时重置状态
			counting.value = false;
			count.value = 60;
		} finally {
			uni.hideLoading();
		}
	};

	const handleLogin = async () => {
		try {
			if (!loginForm.value.phone) {
				toast('请输入您的账号');
				return;
			}
			if (!loginForm.value.code) {
				toast('请输入验证码');
				return;
			}
			if (!selectEnabled.value) {
				toast('请勾选协议');
				return;
			}

			// 防止重复点击
			if (isClick.value) return;
			isClick.value = true;

			uni.showLoading({ title: '登录中，请耐心等待...' });

			// 登录流程
			await store.dispatch('LoginPhone', loginForm.value);

			// 获取用户信息
			await store.dispatch('GetIOSInfo');

			// #ifdef APP-PLUS||H5
			// IM登录
			await TUILogin.login({
				SDKAppID: globalConfig.value.appInfo.SDKAppID,
				userID: chatId.value,
				userSig: userSign.value,
				useUploadPlugin: true,
				framework: 'vue3'
			});
			// #endif

			// #ifdef APP-HARMONY
			try {
				const imResponse = await chat.login({ userID: chatId.value, userSig: userSign.value });
				console.log('---------成功登陆：' + JSON.stringify(imResponse));
				if (imResponse.data.repeatLogin === true) {
					console.log('---------重复登陆：' + imResponse.data.errorInfo);
				}
			} catch (imError) {
				console.warn('login error:', imError);
			}
			// #endif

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

			jumpToPage();

		} catch (err) {
			isClick.value = false;
			uni.hideLoading();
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
	const touchstartMethod = (e) => {
		console.log("----------e开始触摸: " + JSON.stringify(e));
	}
	const touchmoveMethod = (e) => {
		console.log("---------------e触摸中: " + JSON.stringify(e));
	}
	const touchendMethod = (e) => {
		console.log("---------------e结束触摸: " + JSON.stringify(e));
	}
	onUnload(() => {
		if (timer.value) {
			clearInterval(timer.value);
		}
	});
	onMounted(() => {
		sliderPop.value.open();

		setTimeout(() => {
			const query = uni.createSelectorQuery().in(instance);
			query
				.select("#lightId")
				.boundingClientRect((data) => {
					console.log("data: " + JSON.stringify(data));
				})
				.exec();
		}, 1000)

	})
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

		.view-agree-pop {
			width: 654rpx;
			background: #FFFFFF;
			border-radius: 12rpx;
			backdrop-filter: blur(10px);
			padding-left: 30rpx;
			padding-right: 30rpx;

			.view-tou {
				height: 98rpx;
				font-weight: 600;
				font-size: 34rpx;
				color: #2C2E3A;
				line-height: 34rpx;
				display: flex;
				justify-content: center;
				align-items: center;
			}

			.view-duan {
				font-weight: 400;
				font-size: 30rpx;
				color: #2C2E3A;
				line-height: 46rpx;
				text-align: justify;
				text-indent: 2em;

				.yellow-font {
					color: #FFC400;
				}
			}

			.view-button {
				height: 164rpx;
				display: flex;
				align-items: center;
				justify-content: space-between;

				.label-reject {
					width: 280rpx;
					height: 86rpx;
					border-radius: 52rpx;
					border: 2rpx solid #D8D8D8;
					font-weight: 400;
					font-size: 34rpx;
					color: #2C2E3A;
					line-height: 34rpx;
					display: flex;
					align-items: center;
					justify-content: center;
				}

				.label-agree {
					width: 280rpx;
					height: 86rpx;
					background: #FFC400;
					border-radius: 52rpx;
					font-weight: 600;
					font-size: 34rpx;
					color: #FFFFFF;
					line-height: 34rpx;
					display: flex;
					align-items: center;
					justify-content: center;
				}
			}
		}

		.view-slider {
			background: #FFFFFF;
			border-radius: 12rpx;
			backdrop-filter: blur(10px);
			padding: 16rpx 16rpx 30rpx;
			position: relative;
			display: flex;
			flex-direction: column;


			.back-image {
				width: 620rpx;
				height: 350rpx;
				border-radius: 12rpx;
			}

			.back-re {
				width: 68rpx;
				height: 68rpx;
				position: absolute;
				right: 30rpx;
				top: 32rpx;
				z-index: 20;
			}

			.puzzle-image {
				width: 112rpx;
				height: 112rpx;
			}

			.puzzle-image-light {
				width: 112rpx;
				height: 112rpx;
				position: absolute;
				top: 150rpx;
				right: 100rpx;
				z-index: 20;
			}

			.slider-image {
				width: 116rpx;
				height: 104rpx;
			}


			.view-box-slider {
				width: 620rpx;
				height: 104rpx;
				background: #F8F8F8;
				border-radius: 12rpx;
				border: 1rpx solid #D8D8D8;
				margin-top: 30rpx;
				font-weight: 400;
				font-size: 28rpx;
				color: #2C2E3A;
				line-height: 40rpx;
				display: flex;
				align-items: center;
				justify-content: center;
			}

			.area-box {
				width: 504rpx;
				height: 348rpx;
				position: absolute;
				top: 150rpx;
				left: 16rpx;
				border: 1rpx solid red;

				.area-view-box {
					height: 348rpx;
					width: 116rpx;
					display: flex;
					flex-direction: column;
					align-items: center;
					justify-content: space-between;
					// border: 1rpx solid green;
				}
			}
		}
	}
</style>