<template>
	<view class="normal-login-container">
		<image @click="backClick" class="image-back" src="/static/images/head/close_grey.png" />
		<image class="image-member" src="/static/images/member/toMember.png" mode="widthFix" />
		<text class="text-1">成为共创会员</text>
		<text class="text-2">成为共创会员，邀请他人注册，分享发展红利</text>

		<view class="view-tuomin">
			<text class="text-phone-head">+86</text>
			<text class="text-phone-tuomin">{{maskedPhone}}</text>
		</view>
		<input v-model="loginForm.phone" type="number" class="input-style" placeholder="请输入登录手机号" maxlength="11" />
		<label @click="checkBody" class="login-btn">
			成为共创会员
		</label>
		<view class="xieyi">
			<image class="image-duihao" @click="handleSelectPrivacy" :src="selectImg" mode="widthFix"></image>
			<view class="xieyi-limian">
				<text class="text-putong">阅读并同意</text>
				<text @click="handleMemberAgrement" class="text-kuohao">《共创会员协议》</text>
			</view>
		</view>
	</view>
</template>

<script setup>
	import {
		registryMember
	} from '@/api/member/member.js'
	import {
		ref,
		computed
	} from "vue";
	import config from '@/config.js'
	import store from '@/store'
	import storage from '@/utils/storage';
	const phonenumber = ref(store.state.user.phonenumber);
	const isClick = ref(false);
	const selectEnabled = ref(false);
	const selectImg = ref("/static/images/login/xieyi_unselect.png");
	const globalConfig = ref(config);
	const nickName = ref(store.state.user.nickName);
	const loginForm = ref({
		phone: ""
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

	const handleMemberAgrement = () => {
		let site = globalConfig.value.appInfo.agreements[2]
		uni.navigateTo({
			url: `/pages/common/webview/index?title=${site.title}&url=${site.url}`
		});
	};

	const handleLogin = () => {

	};

	const handleSelectPrivacy = () => {
		selectEnabled.value = !selectEnabled.value;
		if (selectEnabled.value) {
			selectImg.value = "/static/images/login/xieyi_.png"
		} else {
			selectImg.value = "/static/images/login/xieyi_unselect.png"
		}
	};

	const backClick = () => {
		uni.navigateBack({
			delta: 1
		});
	};

	
	
	const checkBody = () => {
		// console.log('loginForm.value.phone: '+loginForm.value.phone)
		if (loginForm.value.phone == null || loginForm.value.phone == "") {
			uni.showToast({
				title: '手机号不能为空',
				icon: 'none'
			})
			return;
		}
		if (loginForm.value.phone != phonenumber.value) {
			uni.showToast({
				title: '手机号输入有误',
				icon: 'none'
			})
			return;
		}
		if (!selectEnabled.value) {
			uni.showToast({
				title: '请勾选共创会员协议',
				icon: 'none'
			})
			return;
		}
		toMember();
	};
	
	// 密码登录
	const toMember = () => {
		if (isClick.value) return;
		isClick.value = true;
		uni.showLoading({
			title: '加载中'
		});
		registryMember(loginForm.value).then(res => {
			// console.log('res1:' + JSON.stringify(res))
			if(res.code==200){
				// 设置用户信息
				store.dispatch('GetIOSInfo').then(res => {
					uni.navigateBack({
						delta: 1
					});
				})
				
			}
		}).catch(res => {
			// console.log('res2:' + res)
			isClick.value = false;
			uni.hideLoading();
		});
		isClick.value = false;
		uni.hideLoading();
	};
	
</script>

<style lang="scss" scoped>
	page {
		background-color: #ffffff;
	}

	.normal-login-container {
		display: flex;
		flex-direction: column;
		background-color: #ffffff;
		width: 750rpx;
		height: 100vh;

		.image-back {
			width: 36rpx;
			height: 36rpx;
			margin-left: 40rpx;
			margin-top: 112rpx;
			display: block;
		}


		.image-member {
			display: block;
			width: 510rpx;
			height: 332rpx;
			border-radius: 4px;
			margin-bottom: 20rpx;
			margin-left: 120rpx;
			margin-top: 40rpx;
		}

		.text-1 {
			display: block;
			width: 216rpx;
			height: 36rpx;
			margin-left: 268rpx;
			margin-top: 16rpx;
			font-family: PingFangSC, PingFang SC;
			font-weight: 600;
			font-size: 36rpx;
			color: #C46200;
			line-height: 36rpx;
			text-align: center;
			font-style: normal;
		}

		.text-2 {
			display: block;
			width: 520rpx;
			height: 26rpx;
			margin-left: 117rpx;
			margin-top: 28rpx;
			font-family: PingFangSC, PingFang SC;
			font-weight: 400;
			font-size: 26rpx;
			color: #C46200;
			line-height: 26rpx;
			text-align: left;
			font-style: normal;
		}

		.view-tuomin {
			width: 670rpx;
			height: 104rpx;
			margin-left: 40rpx;
			margin-top: 68rpx;
			background: #F8F8F8;
			border-radius: 20rpx;
			display: flex;
			align-items: center;

			.text-phone-head {
				margin-left: 44rpx;
				font-family: PingFangSC, PingFang SC;
				font-weight: 500;
				font-size: 28rpx;
				color: #2C2E3B;
				line-height: 28rpx;
				text-align: left;
			}

			.text-phone-tuomin {
				margin-left: 18rpx;
				font-family: PingFangSC, PingFang SC;
				font-weight: 400;
				font-size: 28rpx;
				color: #2C2E3B;
				line-height: 40rpx;
				text-align: left;
			}
		}

		.input-style {
			width: 670rpx;
			height: 104rpx;
			margin-left: 40rpx;
			margin-top: 50rpx;
			background: #F8F8F8;
			border-radius: 20rpx;
			padding-left: 44rpx;
			// padding-top: 32rpx;

			font-family: PingFangSC, PingFang SC;
			font-weight: 400;
			font-size: 28rpx;
			// color: #C2C2C2;
			line-height: 40rpx;
			text-align: left;
		}

		.login-btn {
			display: flex;
			align-items: center;
			justify-content: center;
			margin-left: 40rpx;
			margin-top: 120rpx;
			width: 670rpx;
			height: 104rpx;
			background: #FFC400;
			border-radius: 20rpx;

			font-family: PingFangSC, PingFang SC;
			font-weight: 600;
			font-size: 36rpx;
			color: #FFFFFF;
			line-height: 36rpx;
			text-align: left;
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