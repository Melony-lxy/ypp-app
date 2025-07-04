<template>
	<view class="container">
		<view class="header">
			<view class="header-little">
				<image @click="clickBack" class="back-button" src="/static/images/head/back_image.png"></image>
				<text class="title-text">账号与安全</text>
			</view>
		</view>

		<view class="view-body">
			<view class="view-little-many">
				<view class="view-line-box" @click="clickOpenPhone">
					<text class="text-name">手机号</text>
					<view class="view-bian">
						<view class="text-sjh">
							+86 {{maskedPhone}}
						</view>
						<image class="image-enter" src="/static/images/user/enter.png"></image>
					</view>
				</view>
				<view class="view-line-box" @click="clickSmrzSelf">
					<text class="text-name">实名认证</text>
					<view class="view-bian">
						<image class="image-dun-dui" v-if="finishLevel==2||finishLevel==3" src="/static/images/user/dun_dui.png"></image>
						<view class="text-ysm" v-if="finishLevel==2||finishLevel==3">已实名认证{{businessType==1?'企业用户':'个人用户'}}</view>
						<image class="image-enter" src="/static/images/user/enter.png"></image>
					</view>

				</view>
				<view class="view-line-box" @click="clickBdyhk">
					<text class="text-name">绑定银行卡</text>
					<view class="view-bian">
						<view class="text-ysm" v-if="finishLevel==3">已绑定</view>
						<!-- <view class="text-ysm">已绑定</view> -->
						<image class="image-enter" src="/static/images/user/enter.png"></image>
					</view>
				</view>
			</view>

			<view @click="cancleUser" class="view-out">
				<text class="text-name">注销账号</text>
				<image class="image-enter" src="/static/images/user/enter.png"></image>
			</view>

			<view class="view-out" @click="changePassword">
				<text class="text-name">寄售仓库密码</text>
				<image class="image-enter" src="/static/images/user/enter.png"></image>
			</view>
		</view>


		<view>
			<uni-popup ref="popupDestroy" type="center">
				<view class="view-popup">
					<image class="image-gantanhao" src="/static/images/user/gantanhao.png"></image>
					<text class="text-article-title">用户注销</text>
					<text class="text-article-content">
						&nbsp;&nbsp;&nbsp;注销成功后，您的账户及相关信息（包括个人资料、库存记录等）将被永久删除，且无法恢复。您将无法再次通过此账户登录或使用平台的任何服务。账户中的所有权益（包括但不限于积分、虚拟资产、会员资格等）将全部清零，无法转移或恢复。
					</text>
					<text class="text-jinggao">
						是否确认继续注销？
					</text>
					<view class="view-xieyi" @click="handleSelectPrivacy">
						<image class="image-duihao" :src="selectImg" mode="widthFix" />
						<text class="text-putong">阅读并同意</text>
						<text @click.stop="clickPolicy(3)" class="text-kuohao">《账号注销协议》</text>
					</view>
					<view class="view-button">
						<label @click="closePopup" class="view-button-text">取消</label>
						<label @click="jumpCancelUser" class="view-button-text">确定</label>
					</view>

				</view>
			</uni-popup>
		</view>
		<view>
			<uni-popup ref="popupYhk" type="center">
				<view class="view-popup-yhk">
					<image class="iamge-laba" src="/static/images/head/laba.png"></image>
					<text class="text-bdthk">绑定银行卡</text>
					<text class="text-tishi">绑定银行卡之前，需要先进行实名认证。</text>
					<view class="view-button">
						<label @click="closePopupYhk" class="view-button-text">取消</label>
						<label @click="clickSmrz" class="view-button-text">去实名</label>
					</view>
				</view>
			</uni-popup>
		</view>

		<view>
			<uni-popup ref="popupPhone" type="center">
				<view class="view-popup-phone">
					<text class="text-sfgh">是否要更换绑定的手机号？</text>
					<text class="text-dqbd">当前绑定的手机号码为</text>
					<text class="text-dqbd">+86 {{maskedPhone}}</text>
					<view class="view-button">
						<label @click="clickClosePhone" class="view-button-text">取消</label>
						<label @click="clickCheck" class="view-button-text">更换</label>
					</view>
				</view>
			</uni-popup>
		</view>
	</view>

</template>

<script setup>
	import { ref, computed } from 'vue';
	import { onShow } from "@dcloudio/uni-app";
	import config from '@/config.js';
	import store from '@/store';
	import { TUILogin } from '@tencentcloud/tui-core';
	const ifLogin = computed(() => store.state.user.ifLogin);
	const finishLevel = computed(() => store.state.user.finishLevel);
	const phonenumber = computed(() => store.state.user.phonenumber);
	const businessType = computed(() => store.state.user.businessType);
	const globalConfig = ref(config);
	const popupDestroy = ref(null);
	const popupYhk = ref(null);
	const popupPhone = ref(null);
	const selectImg = ref("/static/images/login/xieyi_unselect.png");
	const selectEnabled = ref(false);

	const maskPhoneNumber = (phoneNumber) => {
		if (!phoneNumber || phoneNumber.length !== 11) {
			return phoneNumber; // 返回原号码或处理错误
		}
		return phoneNumber.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2');
	};
	const maskedPhone = computed(() => {
		return maskPhoneNumber(phonenumber.value);
	});

	const handleSelectPrivacy = () => {
		selectEnabled.value = !selectEnabled.value;
		if (selectEnabled.value) {
			selectImg.value = "/static/images/login/xieyi_.png"
		} else {
			selectImg.value = "/static/images/login/xieyi_unselect.png"
		}
	};
	const clickPolicy = (index) => {
		let site = globalConfig.value.appInfo.agreements[index]
		uni.navigateTo({
			url: `/pages/common/webview/index?title=${site.title}&url=${site.url}`
		});
	};
	const changePassword = () => {
		uni.navigateTo({
			url: '/pages/audit/consignmentWarehouse/changePassword/changePassword'
		})
	};

	const jumpCancelUser = () => {
		if (!selectEnabled.value) {
			uni.showToast({
				title: '请先勾选账号注销协议',
				icon: 'none'
			})
			return;
		}
		uni.navigateTo({
			url: '/pages/user/cancelUser/index'
		});
	};


	const clickSmrz = () => {
		popupYhk.value.close();
		uni.navigateTo({
			url: '/pages/information/nameAuth/index'
		});
	};
	const clickSmrzSelf = () => {
		if (!finishLevel.value || finishLevel.value == 1) {
			uni.navigateTo({
				url: '/pages/information/nameAuth/index'
			});
		} else if (finishLevel.value == 2 || finishLevel.value == 3) {
			if (!businessType.value || businessType.value == 0) {
				uni.navigateTo({
					url: '/pages/information/personalNmaeAuth/index'
				})
			} else if (businessType.value == 1) {
				uni.navigateTo({
					url: '/pages/information/enterpriseNmaeAuth/index'
				})
			}
		}
	};

	const clickBdyhk = () => {
		if (!finishLevel.value || finishLevel.value == 1) {
			popupYhk.value.open()
		} else if (finishLevel.value == 3) {
			uni.navigateTo({
				url: '/pages/withdrawal/bankCardMany/bankCardMany'
			});
		} else if (finishLevel.value == 2) {
			if (!businessType.value || businessType.value == 0) {
				uni.navigateTo({
					url: '/pages/information/personalBankCard/index'
				})
			} else if (businessType.value == 1) {
				uni.navigateTo({
					url: '/pages/information/enterpriseBankCard/index'
				})
			}
		}
	};

	const clickOpenPhone = (e) => {
		popupPhone.value.open()
	};
	const clickClosePhone = () => {
		popupPhone.value.close()
	};
	const clickCheck = () => {
		uni.navigateTo({
			url: '/pages/user/accountPhone/oldPhone'
		});
		popupPhone.value.close();
	}

	const closePopupYhk = () => {
		popupYhk.value.close()
	}

	const cancleUser = (e) => {
		popupDestroy.value.open()
	};
	const closePopup = () => {
		popupDestroy.value.close()
	}

	const clickBack = () => {
		uni.navigateBack({
			delta: 1
		});
	};
	const loginSuccess = () => {
		store.dispatch('GetIOSInfo')
			.then(res => {})
			.finally(() => {});
	}
	onShow(() => {
		if (ifLogin.value) {
			loginSuccess();
		}
	})
</script>

<style scoped lang="scss">
	.container {
		width: 750rpx;
		height: 100vh;
		display: flex;
		flex-direction: column;
		background: #F8F8F8;
		overflow-y: hidden;
		font-family: PingFangSC, PingFang SC;

		.header {
			width: 750rpx;
			flex: 0 0 206rpx;
			background: #FFFFFF;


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
					height: 34rpx;
					font-weight: 500;
					font-size: 34rpx;
					color: #2C2E3A;
					line-height: 34rpx;
					text-align: left;
					margin-left: 224rpx;
				}
			}
		}

		.view-body {
			flex: 1;
			width: 750rpx;
			display: flex;
			flex-direction: column;
			padding: 28rpx;
			overflow-y: scroll;

			.image-enter {
				width: 16rpx;
				height: 28rpx;
			}

			.text-name {
				font-weight: 400;
				font-size: 30rpx;
				color: #2C2E3A;
				line-height: 30rpx;
			}

			.view-little-many {
				width: 694rpx;
				display: flex;
				flex-direction: column;
				align-items: center;
				background: #FFFFFF;
				border-radius: 12rpx;

				.view-line-box {
					width: 646rpx;
					height: 102rpx;
					display: flex;
					flex-direction: row;
					align-items: center;
					justify-content: space-between;
					border-bottom: 1rpx solid #F3F3F3;

					&:last-child {
						border-bottom: none;
					}


					.view-bian {
						display: flex;
						flex-direction: row;
						align-items: center;
						column-gap: 10rpx;

						.text-sjh {
							font-weight: 400;
							font-size: 28rpx;
							color: #ABABAB;
							line-height: 30rpx;
						}

						.image-dun-dui {
							width: 28rpx;
							height: 32rpx;
						}

						.text-ysm {
							font-weight: 400;
							font-size: 28rpx;
							color: #ABABAB;
							line-height: 28rpx;
						}

					}
				}
			}

			.view-out {
				display: flex;
				align-items: center;
				justify-content: space-between;
				width: 694rpx;
				height: 102rpx;
				margin-top: 20rpx;
				padding: 0 24rpx;
				background: #FFFFFF;
				border-radius: 12rpx;
				font-weight: 400;
				font-size: 30rpx;
				color: #2C2E3A;
				line-height: 30rpx;
			}

		}





		.view-popup {
			width: 620rpx;
			background: #FFFFFF;
			border-radius: 24rpx;
			display: flex;
			flex-direction: column;

			.image-gantanhao {
				display: flex;
				width: 176rpx;
				height: 128rpx;
				margin-left: 222rpx;
				margin-top: 28rpx;
			}

			.text-article-title {
				margin-left: 238rpx;
				margin-top: 20rpx;
				font-weight: 600;
				font-size: 36rpx;
				color: #2C2E3B;
				line-height: 36rpx;
			}

			.text-article-content {
				width: 548rpx;
				font-weight: 400;
				font-size: 30rpx;
				color: #2C2E3B;
				line-height: 50rpx;
				margin-left: 36rpx;
				margin-top: 28rpx;
				text-align: justify;
			}

			.text-jinggao {
				font-weight: 600;
				font-size: 30rpx;
				color: #FF114D;
				line-height: 42rpx;
				margin-left: 36rpx;
				margin-top: 16rpx;
			}

			.view-xieyi {
				margin-top: 24rpx;
				margin-bottom: 40rpx;
				display: flex;
				flex-direction: row;
				align-items: center;

				.image-duihao {
					width: 30rpx;
					height: 30rpx;
					margin-left: 40rpx;
					margin-right: 10rpx;
				}

				.text-putong {
					font-weight: 400;
					font-size: 26rpx;
					color: #C2C2C2;
					line-height: 36rpx;
				}

				.text-kuohao {
					font-weight: 400;
					font-size: 26rpx;
					color: #FFC400;
					line-height: 36rpx;
				}

			}

		}



		.view-popup-yhk {
			width: 620rpx;
			background: #FFFFFF;
			border-radius: 24rpx;
			display: flex;
			flex-direction: column;
			align-items: center;


			.iamge-laba {
				width: 234rpx;
				height: 188rpx;
				margin-top: 20rpx;
			}

			.text-bdthk {
				font-weight: 600;
				font-size: 36rpx;
				color: #2C2E3B;
				line-height: 36rpx;
				margin-top: 10rpx;
			}

			.text-tishi {
				font-weight: 400;
				font-size: 30rpx;
				color: #2C2E3B;
				line-height: 50rpx;
				margin-top: 24rpx;
				margin-bottom: 62rpx;
			}
		}


		.view-popup-phone {
			width: 620rpx;
			background: #FFFFFF;
			border-radius: 24rpx;
			display: flex;
			flex-direction: column;
			align-items: center;

			.text-sfgh {
				font-weight: 600;
				font-size: 36rpx;
				color: #2C2E3A;
				line-height: 36rpx;
				margin-top: 36rpx;
			}

			.text-dqbd {
				font-weight: 400;
				font-size: 30rpx;
				color: #2C2E3A;
				line-height: 44rpx;
				margin-top: 24rpx;

				&:nth-child(3) {
					margin-top: 10rpx;
					margin-bottom: 30rpx;
				}
			}


		}



		.view-button {
			flex-grow: 0;
			flex-shrink: 0;
			height: 106rpx;
			width: 100%;
			border-top: 1rpx solid #EAEAEA;
			font-weight: 600;
			font-size: 34rpx;
			line-height: 48rpx;
			display: flex;
			flex-direction: row;

			.view-button-text {
				display: flex;
				align-items: center;
				justify-content: center;
				width: calc(50% - (1rpx / 2));

				&:nth-child(1) {
					color: #2C2E3A;
					border-right: 1rpx solid #EAEAEA;
				}

				&:nth-child(2) {
					color: #FFC400;
				}
			}
		}


	}
</style>