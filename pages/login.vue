<template>
	<view class="page-login">
		<image @click="goToBack" class="image-back" src="/static/images/head/close_grey.png" />
		<view class="view-container-login">
			<view class="shu-center-style">
				<image class="image-logo" src="/static/images/login/firstPic.png" mode="heightFix" />
				<view class="title-text">每一次收藏都是传承的开始</view>
			</view>
			<view class="shu-center-style">
				<view class="wechat-view" @click="checkLoginThird('weixin')" v-if="hasWechat">
					<image src="/static/images/login/wechat-login.png" />
					<text>微信登录</text>
				</view>
				<view class="phone-view" @click="phoneLoginRef.open()">
					<image src="/static/images/login/phone-login.png" />
					<text>手机号登录</text>
				</view>
				<view class="center-style" @click="otherLoginRef.open()" v-if="platform==='ios'">
					<text class="text-qtfs">其他方式登录</text>
					<image class="image-extend" src="/static/images/mine/extend-light-grey.png" />
				</view>
				<view class="view-xieyi" @click="handleSelectPrivacyOpen">
					<image class="image-duihao" :src="`/static/images/login/xieyi_${selectEnabled?'':'unselect'}.png`" mode="aspectFit"></image>
					<view class="xieyi-text">
						新用户将自动注册艺品品平台，并同意<text @click.stop="jumpToXieyi(0)">《用户协议》</text>和<text @click.stop="jumpToXieyi(1)">《隐私协议》</text>
					</view>
				</view>
			</view>
		</view>
		<uni-popup type="bottom" ref="otherLoginRef" :safe-area="false">
			<view class="other-login-view">
				<view class="other-750-view">
					<image @click="otherLoginRef.close()" class="image-close" src="/static/images/head/close_grey.png" />
					<view class="text-title">其他方式登录</view>
					<view class="shu-center-style" @click="checkLoginThird('apple')">
						<image class="image-apple" src="/static/images/login/apple-login.png" />
						<view class="text-zhdl">Apple账号登录</view>
					</view>
					<view class="view-xieyi" @click="handleSelectPrivacyOpen">
						<image class="image-duihao" :src="`/static/images/login/xieyi_${selectEnabled?'':'unselect'}.png`" mode="aspectFit"></image>
						<view class="xieyi-text">
							新用户将自动注册艺品品平台，并同意<text @click.stop="jumpToXieyi(0)">《用户协议》</text>和<text @click.stop="jumpToXieyi(1)">《隐私协议》</text>
						</view>
					</view>
				</view>
			</view>
		</uni-popup>
		<uni-popup ref="phoneLoginRef" type="bottom" :safe-area="false" :is-mask-click="false">
			<view class="view-phone-login">
				<view class="phone-750-view">
					<image @click="phoneLoginRef.close()" class="image-close" src="/static/images/head/close_grey.png" />
					<view class="text-title">手机验证码登录</view>
					<view class="view-input" style="margin-top: 80rpx;">
						<view class="input-style" style="margin-left: 44rpx;">+86</view>
						<input class="input-style" style="margin-left: 20rpx;  width: 520rpx;" v-model="phone" type="tel" placeholder="请输入你的手机号" maxlength="11" />
					</view>
					<view class="view-input" style="margin-top: 50rpx;">
						<input class="input-style" style="padding-left: 44rpx; width: 410rpx;" v-model="code" type="number" placeholder="请输入验证码" maxlength="6" />
						<view @click="getSlider" class="yzm-style" v-if="Number(count)<=0">获取验证码</view>
						<view class="yzm-style" v-else>{{ `${count}秒后重新获取`  }}</view>
					</view>
					<view class="view-input" style="margin-top: 50rpx;">
						<input class="input-style" style="padding-left: 44rpx; width: 650rpx; " v-model="inviteCode" type="input-style" placeholder="请输入邀请码（选填）" maxlength="6" />
					</view>
					<label @click="checkLoginPhone('verificationCode')" class="login-button">登录</label>
					<view class="view-xieyi" @click="handleSelectPrivacyOpen">
						<image class="image-duihao" :src="`/static/images/login/xieyi_${selectEnabled?'':'unselect'}.png`" mode="aspectFit"></image>
						<view class="xieyi-text">
							新用户将自动注册艺品品平台，并同意<text @click.stop="jumpToXieyi(0)">《用户协议》</text>和<text @click.stop="jumpToXieyi(1)">《隐私协议》</text>
						</view>
					</view>
				</view>
			</view>
		</uni-popup>
		<uni-popup ref="phoneBindRef" type="bottom" :safe-area="false" :is-mask-click="false">
			<view class="view-phone-login">
				<view class="phone-750-view">
					<image @click="phoneBindRef.close()" class="image-close" src="/static/images/head/close_grey.png" />
					<view class="text-title">账号升级</view>
					<view class="text-zhaq">为确保您的账号安全，请立即绑定手机</view>
					<view class="view-input" style="margin-top: 40rpx;">
						<view class="input-style" style="margin-left: 44rpx;">+86</view>
						<input class="input-style" style="margin-left: 20rpx;  width: 520rpx;" v-model="phone" type="tel" placeholder="请输入你的手机号" maxlength="11" />
					</view>
					<view class="view-input" style="margin-top: 50rpx;">
						<input class="input-style" style="padding-left: 44rpx; width: 410rpx;" v-model="code" type="number" placeholder="请输入验证码" maxlength="6" />
						<view @click="getSlider" class="yzm-style" v-if="Number(count)<=0">获取验证码</view>
						<view class="yzm-style" v-else>{{ `${count}秒后重新获取`  }}</view>
					</view>
					<view class="view-input" style="margin-top: 50rpx;">
						<input class="input-style" style="padding-left: 44rpx; width: 650rpx; " v-model="inviteCode" type="input-style" placeholder="请输入邀请码（选填）" maxlength="6" />
					</view>
					<label @click="checkLoginPhone('upgradeAccount')" class="login-button">登录</label>
					<view class="view-xieyi" @click="handleSelectPrivacyOpen">
						<image class="image-duihao" :src="`/static/images/login/xieyi_${selectEnabled?'':'unselect'}.png`" mode="aspectFit"></image>
						<view class="xieyi-text">
							请阅读并同意<text @click.stop="jumpToXieyi(0)">《用户协议》</text>和<text @click.stop="jumpToXieyi(1)">《隐私协议》</text>
						</view>
					</view>
				</view>
			</view>
		</uni-popup>
		<uni-popup ref="agreePop" type="center">
			<view class="view-agree-pop">
				<view class="view-tou">服务协议和隐私政策</view>
				<view class="view-duan">请你务必审慎阅读、充分理解“服务协议”和“隐私政策”各条款，包括但不限于：为了更好的向你提供服务，我们需要收集你的设备标识、操作日志等信息用于分析、优化应用性能。</view>
				<view class="view-duan">
					你可阅读<text @click="jumpToXieyi(0)">《服务协议》</text>和<text @click="jumpToXieyi(1)">《隐私政策》</text>了解详细信息。如果你同意，请点击下面按钮开始接受我们的服务。
				</view>
				<view class="view-button">
					<label class="label-reject" @click="agreePop.close()">拒绝</label>
					<label class="label-agree" @click="handleSelectPrivacy">同意</label>
				</view>
			</view>
		</uni-popup>
		<sliderPop v-if="ifSliderPop" @close="ifSliderPop=false" @dealCode="getCode" />
	</view>
</template>

<script setup>
	import { ref, computed, onMounted, getCurrentInstance } from "vue";
	import { onLoad, onUnload } from "@dcloudio/uni-app";
	import config from '@/config.js';
	import store from '@/store';
	import { toast } from '@/utils/common';
	import sliderPop from '@/components/sliderPop/sliderPop.vue';
	import { getCodePhone } from '@/api/login';

	const globalConfig = ref(config);
	const ifLogin = computed(() => store.state.user.ifLogin);
	const chatId = computed(() => store.state.user.chatId);
	const userSign = computed(() => store.state.user.userSign);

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

	const platform = ref('');
	const hasWechat = ref(false);


	// weixin apple verificationCode upgradeAccount
	const loginType = ref('');
	const jumpType = ref('');
	const jumpUrl = ref('');
	const thirdUserInfo = ref({
		source: null,
		openId: "",
		email: "",
		nickName: "",
		avatarUrl: "",
		unionId: ""
	});

	const goToBack = () => {
		uni.navigateBack({
			delta: 1
		});
	}
	const jumpToXieyi = (index) => {
		const site = globalConfig.value.appInfo.agreements[index];
		uni.navigateTo({
			url: `/pages/common/webview/index?title=${site.title}&url=${site.url}`
		});
	};

	// 同意协议弹框
	const agreePop = ref(null);
	const selectEnabled = ref(false);
	const handleSelectPrivacyOpen = () => {
		if (!selectEnabled.value) {
			loginType.value = '';
			agreePop.value.open();
		} else {
			selectEnabled.value = false;
		}
	};
	const handleSelectPrivacy = () => {
		if (!loginType.value) {
			// console.log('未知类型！！！');
		} else if (loginType.value === 'weixin') {
			handleLoginThird();
		} else if (loginType.value === 'apple') {
			handleLoginThird();
		} else if (loginType.value === 'verificationCode') {
			handlePhoneLogin();
		} else if (loginType.value === 'upgradeAccount') {
			handlePhoneLogin();
		}
		selectEnabled.value = true;
		agreePop.value.close();
	};


	// 其它方式登录弹框
	const otherLoginRef = ref(null);

	//手机验证码登录
	const phoneLoginRef = ref(null);
	const phone = ref('');
	const code = ref('');
	const inviteCode = ref('');
	const source = ref('');
	const checkLoginPhone = (provider) => {
		if (!phone.value) {
			toast('请输入您的账号');
			return;
		}
		if (!code.value) {
			toast('请输入验证码');
			return;
		}
		loginType.value = provider;
		if (selectEnabled.value) {
			handlePhoneLogin();
		} else {
			agreePop.value.open();
		}
	}

	const ifLoginDou = ref(false);
	const handlePhoneLogin = async () => {
		try {
			if (ifLoginDou.value) return
			ifLoginDou.value = true;
			uni.showLoading({ title: '登录中，请耐心等待...' });
			const loginDataBody = { phone: phone.value, code: code.value, inviteCode: inviteCode.value, source: source.value };
			if (loginType.value === 'upgradeAccount') {
				loginDataBody.wxIosLogin = thirdUserInfo.value;
			}
			await store.dispatch('LoginPhone', loginDataBody);

			await dealLoginAfter();

		} catch (err) {
			console.log("err: " + JSON.stringify(err));
			uni.hideLoading();
			ifLoginDou.value = false;
		} finally {
			uni.hideLoading();
			ifLoginDou.value = false;
		}
	}

	// 绑定手机
	const phoneBindRef = ref(null);

	//滑块弹框
	const ifSliderPop = ref(false);
	const count = ref(0);
	const ifCodeClickDou = ref(false);
	const intervalTimer = ref(null);
	const timeoutTimer = ref(null);
	const getSlider = () => {
		if (ifCodeClickDou.value) return;
		if (!phone.value) {
			toast('请输入您的手机号');
			return;
		}
		const phoneReg = /^1[3456789]\d{9}$/;
		if (!phoneReg.test(phone.value)) {
			toast('请输入正确的手机格式');
			return;
		}
		ifSliderPop.value = true;
	}
	const getCode = async () => {
		if (ifCodeClickDou.value) return;
		try {
			uni.showLoading({ title: '获取验证码...' });
			ifCodeClickDou.value = true;
			timeoutTimer.value = setTimeout(() => {
				ifCodeClickDou.value = false;
			}, 10000)
			const res = await getCodePhone({ phone: phone.value });
			if (res.code === 200) {
				count.value = 120;
				intervalTimer.value = setInterval(() => {
					count.value--;
					if (count.value <= 0) {
						clearInterval(intervalTimer.value);
					}
				}, 1000);
			}
		} catch (err) {
			console.log("err: " + JSON.stringify(err));
		} finally {
			uni.hideLoading();
		}
	};

	const checkLoginThird = (provider) => {
		loginType.value = provider;
		if (selectEnabled.value) {
			handleLoginThird();
		} else {
			agreePop.value.open();
		}
	}

	const ifThirdLoginDou = ref(false);
	const handleLoginThird = async () => {
		try {
			if (ifThirdLoginDou.value) return
			ifThirdLoginDou.value = true;
			uni.showLoading({})
			const loginRes = await new Promise((resolve, reject) => {
				uni.login({
					provider: loginType.value,
					success: resolve,
					fail: (err) => {
						toast(`${loginType.value}授权失败`);
						reject(err)
					}
				});
			});
			// console.log(`${loginType.value}授权成功loginRes:`, loginRes);
			const userInfoRes = await new Promise((resolve, reject) => {
				uni.getUserInfo({
					provider: loginType.value,
					success: resolve,
					fail: (err) => {
						toast(`获取${loginType.value}用户信息失败`);
						reject(err)
					}
				});
			});
			// console.log(`获取${loginType.value}用户信息成功:`, userInfoRes);

			if (!userInfoRes.userInfo || !userInfoRes.userInfo.openId) {
				toast(`获取${loginType.value}用户信息失败`);
				return;
			}

			const userInfo = userInfoRes.userInfo;

			if (loginType.value === 'weixin') {
				thirdUserInfo.value = {
					source: 1,
					openId: userInfo.openId,
					email: '',
					nickName: userInfo.nickName || '',
					avatarUrl: userInfo.avatarUrl || '',
					unionId: userInfo.unionId || ''
				};
			} else if (loginType.value === 'apple') {
				thirdUserInfo.value = {
					source: 2,
					openId: userInfo.openId,
					email: userInfo.email || '',
					nickName: `${userInfo.fullName?.givenName||''} ${userInfo.fullName?.familyName||''}`,
					avatarUrl: "",
					unionId: ""
				};
			}

			const thirdLoginData = { source: thirdUserInfo.value.source, openId: thirdUserInfo.value.openId }
			await store.dispatch('ThirdLogin', thirdLoginData);

			if (ifLogin.value) {
				await dealLoginAfter();
			} else {
				phoneBindRef.value.open();
			}

		} catch (err) {
			console.log("登录失败:", JSON.stringify(err));
			uni.hideLoading();
			ifThirdLoginDou.value = false;
		} finally {
			uni.hideLoading();
			ifThirdLoginDou.value = false;
		}
	};
	const dealLoginAfter = async () => {
		// 获取用户信息
		const userInfo = await store.dispatch('GetIOSInfo');
		// console.log("userInfo: " + JSON.stringify(userInfo));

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
			// console.log('---------成功登陆：' + JSON.stringify(imResponse));
			if (imResponse.data.repeatLogin === true) {
				// console.log('---------重复登陆：' + imResponse.data.errorInfo);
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
	}
	const jumpToPage = () => {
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
		jumpUrl.value = options.jumpUrl || '';
		jumpType.value = options.jumpType || '';

		const systemInfo = uni.getSystemInfoSync();
		platform.value = systemInfo.platform;

		// #ifdef APP-PLUS
		if (plus.runtime.isApplicationExist({ pname: 'com.tencent.mm', action: 'weixin://' })) {
			hasWechat.value = true;
		} else {
			hasWechat.value = false;
		}
		// #endif


		// #ifdef APP-PLUS
		openinstall.getInstall(
			8,
			function(result) {
				console.log("result: " + JSON.stringify(result));
				if (!result || !result.bindData || result.bindData === '') {
					console.log("openinstall result 或 bindData 为空");
					return;
				}
				let bindData = JSON.parse(result.bindData);
				console.log("bindData: " + JSON.stringify(bindData));
				inviteCode.value = bindData.inviteCode || '';
				source.value = bindData.source || '';
			}
		);
		// #endif

	});
	onUnload(() => {
		if (intervalTimer.value) {
			clearInterval(intervalTimer.value);
		}
		if (timeoutTimer.value) {
			clearTimeout(timeoutTimer.value)
		}
	});
</script>

<style lang="scss" scoped>
	.center-style {
		display: flex;
		align-items: center;
	}

	.shu-center-style {
		display: flex;
		flex-direction: column;
		align-items: center;
	}

	.between-style {
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	.page-login {
		width: 100vw;
		height: 100vh;
		background: #FFFFFF;
		display: flex;
		justify-content: center;
		font-family: PingFangSC, PingFang SC;


		.image-back {
			width: 36rpx;
			height: 36rpx;
			left: 40rpx;
			top: 112rpx;
			position: fixed;
		}


		.view-container-login {
			width: 750rpx;
			height: 100vh;
			padding-top: 360rpx;
			padding-bottom: 92rpx;
			display: flex;
			flex-direction: column;
			align-items: center;
			justify-content: space-between;

			.image-logo {
				height: 90rpx;
			}

			.title-text {
				margin-top: 20rpx;
				font-weight: 300;
				font-size: 28rpx;
				color: #656565;
				line-height: 40rpx;
			}

			.wechat-view {
				width: 670rpx;
				height: 104rpx;
				background: #06BF5F;
				border-radius: 52rpx;
				display: flex;
				align-items: center;
				justify-content: center;

				image {
					width: 44rpx;
					height: 36rpx;
					margin-right: 16rpx;
				}

				text {
					font-weight: 400;
					font-size: 34rpx;
					color: #FFFFFF;
					line-height: 34rpx;
				}
			}

			.phone-view {
				width: 670rpx;
				height: 104rpx;
				margin-top: 40rpx;
				margin-bottom: 36rpx;
				background: #F8F8F8;
				border-radius: 52rpx;
				display: flex;
				align-items: center;
				justify-content: center;

				image {
					width: 24rpx;
					height: 40rpx;
					margin-right: 16rpx;
				}

				text {
					font-weight: 400;
					font-size: 32rpx;
					color: #2C2E3A;
					line-height: 32rpx;
				}
			}


			.text-qtfs {
				font-weight: 400;
				font-size: 26rpx;
				color: #999999;
				line-height: 26rpx;
			}

			.image-extend {
				width: 14rpx;
				height: 22rpx;
				margin-left: 10rpx;
			}

		}

		.view-xieyi {
			display: flex;
			width: 670rpx;
			margin-top: 42rpx;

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

				text {
					color: #FFC400;
				}
			}
		}

		.view-input {
			width: 670rpx;
			height: 104rpx;
			background: #F8F8F8;
			border-radius: 52rpx;
			display: flex;
			align-items: center;
			position: relative;

			font-weight: 500;
			font-size: 28rpx;
			color: #2C2E3A;
			line-height: 28rpx;
			flex-shrink: 0;

			.input-style {
				font-weight: 500;
				font-size: 28rpx;
				color: #2C2E3A;
				line-height: 28rpx;
			}


			.yzm-style {
				position: absolute;
				right: 44rpx;
			}

			::v-deep {
				.uni-input-placeholder {
					font-weight: 400;
					font-size: 28rpx;
					color: #C2C2C2;
					line-height: 28rpx;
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

				text {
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

		.other-login-view {
			width: 100vw;
			height: 516rpx;
			background: #FFFFFF;
			border-radius: 28rpx 28rpx 0rpx 0rpx;

			.other-750-view {
				width: 750rpx;
				height: 516rpx;
				margin: 0 auto;
				display: flex;
				flex-direction: column;
				align-items: center;
				position: relative;

				.image-close {
					position: absolute;
					right: 40rpx;
					top: 40rpx;
					width: 32rpx;
					height: 32rpx;
				}

				.text-title {
					font-weight: 600;
					font-size: 32rpx;
					color: #2C2E3A;
					line-height: 32rpx;
					margin-top: 40rpx;
				}

				.image-apple {
					width: 80rpx;
					height: 80rpx;
					margin-top: 60rpx;
				}

				.text-zhdl {
					font-weight: 400;
					font-size: 26rpx;
					color: #6D6D6D;
					line-height: 26rpx;
					margin-top: 16rpx;
				}
			}
		}

		.view-phone-login {
			width: 100vw;
			height: 1000rpx;
			overflow-y: auto;
			background: #FFFFFF;
			border-radius: 28rpx 28rpx 0rpx 0rpx;
			display: flex;

			.phone-750-view {
				width: 750rpx;
				height: 100%;
				margin: 0 auto;
				display: flex;
				flex-direction: column;
				align-items: center;
				position: relative;

				.image-close {
					position: absolute;
					right: 40rpx;
					top: 40rpx;
					width: 32rpx;
					height: 32rpx;
				}

				.text-title {
					font-weight: 600;
					font-size: 32rpx;
					color: #2C2E3A;
					line-height: 32rpx;
					margin-top: 40rpx;
				}

				.text-zhaq {
					font-weight: 600;
					font-size: 24rpx;
					// color: #FFC400;
					line-height: 24rpx;
					margin-top: 40rpx;
				}

				.login-button {
					width: 670rpx;
					height: 104rpx;
					margin-top: 100rpx;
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
			}
		}
	}
</style>