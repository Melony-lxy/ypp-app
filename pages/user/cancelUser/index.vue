<template>
	<view class="container">
		<view class="header">
			<view class="header-little">
				<image @click="clickBack" class="back-button" src="/static/images/head/back_image.png"></image>
				<text class="title-text">注销身份验证</text>
			</view>
		</view>

		<text class="text-tixing">我们将向您{{maskedPhone}}的手机</text>
		<text class="text-fasong">发送验证短信</text>
		<view class="view-yzm">
			<input v-model="deleteForm.code" class="input-yzm" placeholder="输入验证码" />
			<view class="text-hqyzm" @click="getCode">
				{{ counting ? `${count}秒后重新获取` : '获取验证码' }}
			</view>
		</view>

		<label @click="deleteUserClick" class="label-yzsjh">注销账号</label>


	</view>

</template>

<script setup>
	import { ref, computed } from 'vue';
	import { onUnload } from "@dcloudio/uni-app";
	import { destroyUserCode } from '@/api/login'
	import store from '@/store';
	import { toast } from '@/utils/common';
	const phonenumber = ref(store.state.user.phonenumber);
	const count = ref(120); // 倒计时时长，单位为秒
	const counting = ref(false); // 是否正在倒计时
	const isClick = ref(false); // 防止重复点击的状态
	const timer = ref(null);
	const deleteForm = ref({
		code: ""
	});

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

	const deleteUserClick = async () => {
		try {
			if (isClick.value) return;

			if (!deleteForm.value.code) {
				toast('验证码不能为空');
				return;
			}

			isClick.value = true;
			uni.showLoading({
				title: '注销中...'
			});

			await store.dispatch('DeleteUser', deleteForm.value);

			uni.switchTab({
				url: '/pages/index'
			});
		} catch (err) {
			// 错误处理
		} finally {
			isClick.value = false;
			uni.hideLoading();
		}
	};

	const getCode = async () => {
		if (counting.value) return;

		try {
			counting.value = true;
			uni.showLoading({
				title: '获取验证码...'
			});

			await destroyUserCode();

			timer.value = setInterval(() => {
				count.value--;
				if (count.value <= 0) {
					clearInterval(timer.value);
					counting.value = false;
					count.value = 60;
				}
			}, 1000);
		} catch (err) {
			counting.value = false;
			count.value = 60;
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
	.container {
		width: 750rpx;
		height: 100vh;
		background: #FFFFFF;
		display: flex;
		flex-direction: column;
		font-family: PingFangSC, PingFang SC;

		.header {
			width: 750rpx;
			height: 206rpx;
			background: #FFFFFF;
			border-bottom: 2rpx solid #F8F8F8;

			.header-little {
				width: 750rpx;
				height: 60rpx;
				margin-top: 118rpx;
				display: flex;
				align-items: center;

				.back-button {
					width: 48rpx;
					height: 48rpx;
					margin-left: 16rpx;
				}

				.title-text {
					width: 204rpx;
					height: 34rpx;
					font-weight: 500;
					font-size: 34rpx;
					color: #2C2E3A;
					line-height: 34rpx;
					margin-left: 211rpx;
				}
			}
		}

		.text-tixing {
			width: 476rpx;
			height: 54rpx;
			margin-left: 40rpx;
			margin-top: 50rpx;
			font-weight: 400;
			font-size: 34rpx;
			color: #2C2E3B;
			line-height: 54rpx;
		}

		.text-fasong {
			margin-left: 40rpx;
			margin-top: 28rpx;
			width: 204rpx;
			height: 34rpx;
			font-weight: 400;
			font-size: 34rpx;
			color: #17171A;
			line-height: 34rpx;
		}

		.view-yzm {
			width: 670rpx;
			display: flex;
			align-items: center;
			height: 104rpx;
			margin-left: 40rpx;
			margin-top: 60rpx;

			.input-yzm {
				width: 670rpx;
				height: 104rpx;
				padding-left: 44rpx;
				background: #F8F8F8;
				border-radius: 20rpx;

				font-weight: 400;
				font-size: 28rpx;
				line-height: 40rpx;
			}

			.text-hqyzm {
				display: flex;
				align-items: center;
				justify-content: center;
				position: absolute;
				right: 50rpx;
				width: 250rpx;
				height: 40rpx;
				font-weight: 400;
				font-size: 28rpx;
				color: #2C2E3B;
				line-height: 40rpx;
			}
		}

		.label-yzsjh {
			width: 670rpx;
			height: 104rpx;
			margin-left: 40rpx;
			margin-top: 160rpx;
			background: #FFC400;
			border-radius: 20rpx;
			display: flex;
			align-items: center;
			justify-content: center;

			font-weight: 600;
			font-size: 36rpx;
			color: #FFFFFF;
			line-height: 36rpx;
		}



	}
</style>