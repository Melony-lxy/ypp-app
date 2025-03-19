<template>
	<view class="view-phone-container">
		<view class="text-little">原手机号验证</view>
		<image @click="clickBack" class="back-button" src="/static/images/head/back_image.png"></image>
		<view class="view-tishiyu">请输入该账号绑定的原手机号{{maskedPhone}}，完成手机验证</view>
		<view class="view-input-box">
			<text class="text-qianzhui">+86</text>
			<input class="input-input-aa" v-model="oldPhone" placeholder="请输入原手机号" maxlength="11" type="number" placeholder-style="font-family: PingFangSC, PingFang SC;font-weight: 400;font-size: 28rpx;color: #C2C2C2;line-height: 40rpx;" />
		</view>
		<view class="view-input-box" style="margin-top: 50rpx;">
			<input class="input-input-aa" v-model="code" placeholder="输入验证码" maxlength="6" type="number" placeholder-style="font-family: PingFangSC, PingFang SC;font-weight: 400;font-size: 28rpx;color: #C2C2C2;line-height: 40rpx; margin-left:16rpx" />
			<view class="text-hqyzm" @click="getCode">
				{{!counting?'获取验证码': `${count}秒后重新获取`  }}
			</view>
		</view>
		<label class="label-xyb" @click="clickJumpNext">下一步</label>
	</view>
</template>

<script setup>
	import { ref, computed } from 'vue';
	import { onUnload } from "@dcloudio/uni-app";
	import config from '@/config.js';
	import store from '@/store';
	import { phoneCaptcha, confirmPhoneCaptcha } from '@/api/login';
	import { toast } from '@/utils/common';
	const phonenumber = computed(() => store.state.user.phonenumber);
	const counting = ref(false); // 是否正在倒计时
	const count = ref(120); // 倒计时时长，单位为秒
	const isClick = ref(false); // 防止重复点击的状态
	const timer = ref(null);

	const oldPhone = ref('');
	const code = ref('');

	const maskPhoneNumber = (phoneNumber) => {
		if (!phoneNumber || phoneNumber.length !== 11) {
			return phoneNumber; // 返回原号码或处理错误
		}
		return phoneNumber.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2');
	};
	const maskedPhone = computed(() => {
		return maskPhoneNumber(phonenumber.value);
	});

	const clickBack = () => {
		uni.navigateBack({
			delta: 1
		});
	};
	const clickJumpNext = async () => {
		try {
			if (isClick.value) return;
			if (!oldPhone.value || !code.value) {
				toast('手机号和验证码不能为空！');
				return;
			}

			isClick.value = true;
			uni.showLoading({
				title: '验证中...'
			});

			const res = await confirmPhoneCaptcha({
				phone: oldPhone.value,
				captcha: code.value,
				type: 'exchange'
			});

			uni.navigateTo({
				url: '/pages/user/accountPhone/newPhone'
			});
		} catch (err) {
			isClick.value = false;
			uni.hideLoading();
		} finally {
			isClick.value = false;
			uni.hideLoading();
		}
	};
	const getCode = async () => {
		if (counting.value) return;

		try {
			if (!oldPhone.value) {
				toast('请输入原手机号');
				return;
			}
			const phoneReg = /^1[3456789]\d{9}$/;
			if (!phoneReg.test(oldPhone.value)) {
				toast('原手机号格式不正确');
				return;
			}
			if (oldPhone.value != phonenumber.value) {
				toast('原手机号和输入手机号不一致');
				return;
			}

			// 在发起请求前设置counting为true
			counting.value = true;
			uni.showLoading({
				title: '获取验证码...'
			});

			const res = await phoneCaptcha({
				type: 'exchange',
				phone: oldPhone.value
			});

			// 请求成功后启动定时器
			timer.value = setInterval(() => {
				count.value--;
				if (count.value <= 0) {
					clearInterval(timer.value);
					counting.value = false;
					count.value = 120;
				}
			}, 1000);
		} catch (err) {
			// 请求失败时立即重置状态
			counting.value = false;
			count.value = 120;
			uni.hideLoading();
		} finally {
			uni.hideLoading();
		}
	};
	onUnload(() => {
		if (timer.value) {
			clearInterval(timer.value);
		}
	});
</script>

<style scoped lang="scss">
	.view-phone-container {
		width: 750rpx;
		height: 100vh;
		background: #FFFFFF;
		display: flex;
		flex-direction: column;
		align-items: center;
		position: relative;
		font-family: PingFangSC, PingFang SC;

		.text-little {
			height: 34rpx;
			margin-top: 126rpx;
			font-weight: 500;
			font-size: 34rpx;
			color: #2C2E3A;
			line-height: 34rpx;
		}

		.back-button {
			width: 48rpx;
			height: 48rpx;
			position: absolute;
			left: 16rpx;
			top: 118rpx;
		}

		.view-tishiyu {
			width: 670rpx;
			font-weight: 400;
			font-size: 30rpx;
			color: #2C2E3A;
			line-height: 46rpx;
			margin-top: 42rpx;
		}

		.view-input-box {
			width: 670rpx;
			height: 104rpx;
			background: #F8F8F8;
			border-radius: 20rpx;
			margin-top: 24rpx;
			display: flex;
			flex-direction: row;
			align-items: center;

			font-size: 28rpx;
			color: #2C2E3A;
			line-height: 28rpx;
			font-weight: 400;

			.input-input-aa {
				font-size: 28rpx;
				color: #2C2E3A;
				line-height: 28rpx;
				font-weight: 400;
				flex: 1;
				padding-left: 28rpx;
			}

			.text-qianzhui {
				margin-left: 44rpx;
			}

			.text-hqyzm {
				margin-right: 44rpx;
			}

		}

		.label-xyb {
			width: 670rpx;
			height: 104rpx;
			background: #FFC400;
			border-radius: 52rpx;
			font-weight: 600;
			font-size: 34rpx;
			color: #FFFFFF;
			line-height: 34rpx;
			display: flex;
			justify-content: center;
			align-items: center;
			margin-top: 120rpx;
		}
	}
</style>