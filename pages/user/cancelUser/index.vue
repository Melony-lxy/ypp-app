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
			<view class="text-hqyzm" @click="getCode" :disabled="counting">
				{{ counting ? `${count}秒后重新获取` : '获取验证码' }}
			</view>
		</view>

		<label @click="deleteUserClick" class="label-yzsjh">注销账号</label>


	</view>

</template>

<script setup>
	import {
		ref,
		computed
	} from 'vue';
	import {
		destroyUserCode
	} from '@/api/login'
	import Pagination from '@/components/page/Pagination.vue';
	import store from '@/store';
	const phonenumber = ref(store.state.user.phonenumber);
	const count = ref(60); // 倒计时时长，单位为秒
	const counting = ref(false); // 是否正在倒计时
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

	const deleteUserClick = () => {
		if(deleteForm.value.code==null||deleteForm.value.code==""){
			uni.showToast({
				title: '验证码不能为空',
				icon: 'none'
			});
			return;
		}
		uni.showLoading({
			title: '加载中'
		});
		store.dispatch('DeleteUser', deleteForm.value).then(res => {
			uni.switchTab({
				url: '/pages/index'
			});
		}).finally(() => {
				uni.hideLoading();
			}

		);

	};
	// 获取图形验证码
	const getCode = () => {
		if (counting.value) return;
		counting.value = true;
		const timer = setInterval(() => {
			count.value--;
			if (count.value <= 0) {
				clearInterval(timer);
				counting.value = false;
				count.value = 60; // 重置倒计时时长
			}
		}, 1000);
		destroyUserCode().then(res => {
			// console.log('res' + JSON.stringify(res))
		})

	};
</script>

<style scoped lang="scss">
	.container {
		width: 750rpx;
		height: 100vh;
		background: #FFFFFF;
		display: flex;
		flex-direction: column;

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
					font-family: PingFangSC, PingFang SC;
					font-weight: 500;
					font-size: 34rpx;
					color: #2C2E3A;
					line-height: 34rpx;
					text-align: left;
					margin-left: 211rpx;
				}
			}
		}

		.text-tixing {
			width: 476rpx;
			height: 54rpx;
			margin-left: 40rpx;
			margin-top: 50rpx;
			font-family: PingFangSC, PingFang SC;
			font-weight: 400;
			font-size: 34rpx;
			color: #2C2E3B;
			line-height: 54rpx;
			text-align: left;
			font-style: normal;
		}

		.text-fasong {
			margin-left: 40rpx;
			margin-top: 28rpx;
			width: 204rpx;
			height: 34rpx;
			font-family: PingFangSC, PingFang SC;
			font-weight: 400;
			font-size: 34rpx;
			color: #17171A;
			line-height: 34rpx;
			text-align: left;
			font-style: normal;
		}

		.view-yzm {
			width: 670rpx;
			display: flex;
			align-items: center;
			// flex-wrap: nowrap;
			height: 104rpx;
			// border-style: dotted;
			margin-left: 40rpx;
			margin-top: 60rpx;

			.input-yzm {
				width: 670rpx;
				height: 104rpx;
				padding-left: 44rpx;
				background: #F8F8F8;
				border-radius: 20rpx;

				font-family: PingFangSC, PingFang SC;
				font-weight: 400;
				font-size: 28rpx;
				// color: #C2C2C2;
				line-height: 40rpx;
				text-align: left;
				font-style: normal;
			}

			.text-hqyzm {
				// border-style: solid;
				display: flex;
				align-items: center;
				justify-content: center;
				position: absolute;
				right: 50rpx;
				width: 250rpx;
				height: 40rpx;
				font-family: PingFangSC, PingFang SC;
				font-weight: 400;
				font-size: 28rpx;
				color: #2C2E3B;
				line-height: 40rpx;
				text-align: left;
				font-style: normal;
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

			font-family: PingFangSC, PingFang SC;
			font-weight: 600;
			font-size: 36rpx;
			color: #FFFFFF;
			line-height: 36rpx;
			text-align: left;
			font-style: normal;
		}



	}
</style>