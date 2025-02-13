<template>
	<view class="container">
		<view class="header">
			<view class="header-little">
				<image @click="clickBack" class="back-button" src="/static/images/head/back_image.png"></image>
				<text class="title-text">账号设置</text>
			</view>
		</view>

		<view class="view-body">
			<view @click="buyTimes" class="view-little">
				<text class="text-name">购买搜索次数</text>
				<image class="image-enter" src="/static/images/user/enter.png"></image>
			</view>

			<view class="view-little-two">
				<!-- <view class="view-little" @click="clickBdyhk" style="margin-top: 0rpx;margin-left: 0rpx; border-radius: 0rpx;">
					<text class="text-name">违约记录</text>
					<view class="text-wc">
						1次
					</view>
					<image class="image-enter" src="/static/images/user/enter.png"></image>
				</view> -->
				<!-- <view class="view-line"></view> -->
				<!--{{verificationType==1?'个人用户':'企业用户'}}-->
				<view class="view-little" @click="clickSmrz" style="margin-top: 0rpx;margin-left: 0rpx;">
					<text class="text-name">实名认证</text>
					<view class="text-wc" v-if="finishLevel==2||finishLevel==3">
						<image class="image-dun-dui" src="/static/images/user/dun_dui.png"></image>
						已实名认证
					</view>
					<image class="image-enter" src="/static/images/user/enter.png"></image>
				</view>
				<view class="view-line2"></view>
				<view class="view-little" @click="clickBdyhk" style="margin-top: 0rpx;margin-left: 0rpx; border-radius: 0rpx;">
					<text class="text-name">绑定银行卡</text>
					<view class="text-wc" v-if="finishLevel==3">
						已绑定
					</view>
					<image class="image-enter" src="/static/images/user/enter.png"></image>
				</view>
			</view>


			<view @click="outUser" class="view-little">
				<text class="text-name">退出登陆</text>
				<image class="image-enter" src="/static/images/user/enter.png"></image>
			</view>
			<view @click="cancleUser" class="view-little">
				<text class="text-name">注销账号</text>
				<image class="image-enter" src="/static/images/user/enter.png"></image>
			</view>


			<view class="xieyi-limian-aa">
				<text @click="handleUserAgrement" class="text-kuohao-aa">《艺品品用户协议》</text>
				<text @click="handlePrivacy" class="text-kuohao-aa">《艺品品隐私协议》</text>
			</view>

			<view class="view-lxwm">联系我们 400-6080-660</view>
		</view>


		<view>
			<uni-popup ref="popup" type="center">
				<view class="view-popup">
					<image class="image-gantanhao" src="/static/images/user/gantanhao.png"></image>
					<text class="text-article-title">用户注销</text>
					<text class="text-article-content">
						&nbsp;&nbsp;&nbsp;&nbsp;注销成功后，您的账户及相关信息（包括个人资料、库存记录等）将被永久删除，且无法恢复。您将无法再次通过此账户登录或使用平台的任何服务。账户中的所有权益（包括但不限于积分、虚拟资产、会员资格等）将全部清零，无法转移或恢复。
					</text>
					<text class="text-jinggao">
						是否确认继续注销？
					</text>
					<view class="xieyi">
						<image class="image-duihao" @click="handleSelectPrivacy" :src="selectImg" mode="widthFix">
						</image>
						<view class="xieyi-limian">
							<text class="text-putong">阅读并同意</text>
							<text @click="handleUserZhuxiao" class="text-kuohao">《账号注销协议》</text>
						</view>
					</view>
					<view class="view-button">
						<label @click="closePopup" class="label-quxiao">取消</label>
						<label @click="jumpCancelUser" class="label-queding">确定</label>
					</view>

				</view>
			</uni-popup>
		</view>

		<view>
			<uni-popup ref="popupOut" type="center">
				<view class="view-popup-out">
					<text class="text-tuichu">是否确认退出登录</text>
					<view class="view-button">
						<label @click="closePopupOut" class="label-quxiao">取消</label>
						<label @click="clickuserOut" class="label-queding">确定</label>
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
						<label @click="closePopupYhk" class="label-quxiao">取消</label>
						<label @click="clickSmrz" class="label-queding">去实名</label>
					</view>
				</view>
			</uni-popup>
		</view>

	</view>

</template>

<script setup>
	import {
		ref,
		computed
	} from 'vue';
	import {
		onShow
	} from "@dcloudio/uni-app";
	import config from '@/config.js';
	import store from '@/store';
	const ifLogin = computed(() => store.state.user.ifLogin);
	const finishLevel = computed(() => store.state.user.finishLevel);
	const verificationType = computed(() => store.state.user.verificationType);
	const chatId = computed(() => store.state.user.chatId);
	const userSign = computed(() => store.state.user.userSign);
	const globalConfig = ref(config);
	const popup = ref(true);
	const popupOut = ref(true);
	const popupYhk = ref(true);
	const selectImg = ref("/static/images/login/xieyi_unselect.png");
	const selectEnabled = ref(false);
	// 勾选协议
	const handleSelectPrivacy = () => {
		selectEnabled.value = !selectEnabled.value;
		if (selectEnabled.value) {
			selectImg.value = "/static/images/login/xieyi_.png"
		} else {
			selectImg.value = "/static/images/login/xieyi_unselect.png"
		}
	};
	// 用户协议
	const handleUserZhuxiao = () => {
		let site = globalConfig.value.appInfo.agreements[3]
		uni.navigateTo({
			url: `/pages/common/webview/index?title=${site.title}&url=${site.url}`
		});
	};
	// 用户协议
	const jumpCancelUser = () => {
		// console.log(selectEnabled.value)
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
			// url: '/pages/information/nameAuth/index'
			url: '/pages/information/personalNmaeAuth/index'
		});
	};

	const clickBdyhk = () => {
		if (!finishLevel.value || finishLevel.value == 1) {
			popupYhk.value.open()
		} else {
			uni.navigateTo({
				url: '/pages/information/personalBankCard/index'
			});
		}
	};

	// 隐私协议
	const handlePrivacy = () => {
		let site = globalConfig.value.appInfo.agreements[1];
		uni.navigateTo({
			url: `/pages/common/webview/index?title=${site.title}&url=${site.url}`
		});
	};
	// 用户协议
	const handleUserAgrement = () => {
		let site = globalConfig.value.appInfo.agreements[0]
		uni.navigateTo({
			url: `/pages/common/webview/index?title=${site.title}&url=${site.url}`
		});
	};

	const closePopupYhk = () => {
		popupYhk.value.close()
	}

	const cancleUser = (e) => {
		popup.value.open()
	};
	const closePopup = () => {
		popup.value.close()
	}
	const outUser = (e) => {
		popupOut.value.open()
	};
	const closePopupOut = () => {
		popupOut.value.close()
	}
	const clickuserOut = () => {
		uni.showLoading({
			title: '加载中'
		});
		store.dispatch('LogOut').then(res => {
			uni.navigateBack({
				delta: 1
			});
		}).finally(() => {
			uni.hideLoading();
		});

	};
	const clickBack = () => {
		uni.navigateBack({
			delta: 1
		});
	};
	const buyTimes = () => {
		uni.showToast({
			title: '购买搜索次数功能开发中，敬请期待',
			icon: 'none'
		})
	};
	const loginSuccess = () => {
		// 设置用户信息
		store.dispatch('GetIOSInfo').then(res => {
			// console.log('获取用户res1:' + JSON.stringify(res))
			// console.log('ifLogin.value:' + ifLogin.value)
			// console.log('finishLevel.value:' + finishLevel.value)
			// console.log('verificationType.value:' + verificationType.value)
			// console.log('chatId.value:' + chatId.value)
			// console.log('userSign.value:' + userSign.value)
		}).finally(() => {
				// uni.hideLoading();
			}

		);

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
					// width: 136rpx;
					height: 34rpx;
					font-family: PingFangSC, PingFang SC;
					font-weight: 500;
					font-size: 34rpx;
					color: #2C2E3A;
					line-height: 34rpx;
					text-align: left;
					margin-left: 244rpx;
				}
			}
		}

		.view-body {
			flex: 1;
			width: 750rpx;

			display: flex;
			flex-direction: column;
			overflow-y: scroll;

			.view-little-two {
				width: 694rpx;
				margin-top: 28rpx;
				margin-left: 28rpx;
				border-radius: 12rpx;
				display: flex;
				flex-direction: column;
				// overflow: hidden;
				// border: 1rpx solid;
				position: relative;
			}

			.view-little {
				width: 694rpx;
				// height: 102rpx;
				flex: 0 0 102rpx;
				background: #FFFFFF;
				border-radius: 12rpx;
				display: flex;
				flex-direction: row;
				justify-content: space-between;
				align-items: center;
				margin-top: 28rpx;
				margin-left: 28rpx;
				padding-left: 24rpx;
				padding-right: 24rpx;


			}

			.view-line {
				width: 646rpx;
				border: 1rpx solid #F3F3F3;
				position: absolute;
				left: 24rpx;
				top: 102rpx;
			}

			.view-line2 {
				width: 646rpx;
				border: 1rpx solid #F3F3F3;
				position: absolute;
				left: 24rpx;
				bottom: 102rpx;
			}

			.text-name {
				display: block;
				// width: 120rpx;
				height: 30rpx;
				font-family: PingFangSC, PingFang SC;
				font-weight: 400;
				font-size: 30rpx;
				color: #2C2E3B;
				line-height: 30rpx;
				text-align: left;
				font-style: normal;
			}

			.image-enter {
				display: block;
				width: 16rpx;
				height: 28rpx;
			}

			.image-dun-dui {
				width: 28rpx;
				height: 32rpx;
				margin-right: 10rpx;
			}

			.text-wc {
				font-family: PingFangSC, PingFang SC;
				font-weight: 400;
				font-size: 28rpx;
				color: #ABABAB;
				line-height: 28rpx;
				display: flex;
				align-items: center;
				right: 50rpx;
				position: absolute;
			}

			.xieyi-limian-aa {


				width: 750rpx;
				flex: 0 0 100rpx;
				display: flex;
				flex-direction: row;
				align-items: center;
				justify-content: center;

				.text-kuohao-aa {
					font-family: PingFangSC, PingFang SC;
					font-weight: 400;
					font-size: 26rpx;
					color: #FFC400;
					line-height: 36rpx;
					text-align: left;
					font-style: normal;
				}
			}

			.view-lxwm {
				font-weight: 500;
				font-size: 24rpx;
				color: #ABABAB;
				line-height: 40rpx;
				display: flex;
				align-items: center;
				justify-content: center;
				// border: 1rpx solid;
			}

		}



		.view-popup {
			width: 620rpx;
			height: 850rpx;
			background: #FFFFFF;
			border-radius: 24rpx;
			display: flex;
			flex-direction: column;

			.image-gantanhao {
				display: block;
				width: 176rpx;
				height: 128rpx;
				margin-left: 222rpx;
				margin-top: 28rpx;
			}

			.text-article-title {
				width: 144rpx;
				height: 36rpx;
				margin-left: 238rpx;
				margin-top: 20rpx;
				font-family: PingFangSC, PingFang SC;
				font-weight: 600;
				font-size: 36rpx;
				color: #2C2E3B;
				line-height: 36rpx;
				text-align: center;
				font-style: normal;
			}

			.text-article-content {
				width: 548rpx;
				height: 350rpx;
				font-family: PingFangSC, PingFang SC;
				font-weight: 400;
				font-size: 30rpx;
				color: #2C2E3B;
				line-height: 50rpx;
				text-align: justify;
				font-style: normal;
				margin-left: 36rpx;
				margin-top: 28rpx;
			}

			.text-jinggao {
				width: 270rpx;
				height: 42rpx;
				font-family: PingFangSC, PingFang SC;
				font-weight: 600;
				font-size: 30rpx;
				color: #FF114D;
				line-height: 42rpx;
				text-align: justify;
				font-style: normal;
				margin-left: 36rpx;
				margin-top: 16rpx;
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
					margin-left: 40rpx;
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

			.view-button {
				width: 620rpx;
				height: 108rpx;
				// border-style: dotted;
				display: flex;
				flex-direction: row;

				.label-quxiao {
					width: 309rpx;
					height: 108rpx;
					border-top: 1rpx solid #EAEAEA;
					border-right: 1rpx solid #EAEAEA;
					font-family: PingFangSC, PingFang SC;
					font-weight: 600;
					font-size: 34rpx;
					color: #2C2E3B;
					line-height: 48rpx;
					display: flex;
					align-items: center;
					justify-content: center;
				}

				.label-queding {
					width: 309rpx;
					height: 108rpx;
					border-top: 1rpx solid #EAEAEA;
					border-left: 1rpx solid #EAEAEA;
					font-family: PingFangSC, PingFang SC;
					font-weight: 600;
					font-size: 34rpx;
					color: #FFC400;
					line-height: 48rpx;
					display: flex;
					align-items: center;
					justify-content: center;
				}
			}



		}


		.view-popup-out {
			width: 654rpx;
			// height: 292rpx;
			background: #FFFFFF;
			border-radius: 24rpx;
			display: flex;
			flex-direction: column;

			.text-tuichu {
				width: 654rpx;
				height: 184rpx;
				display: flex;
				align-items: center;
				justify-content: center;
				font-family: PingFangSC, PingFang SC;
				font-weight: 400;
				font-size: 34rpx;
				color: #2C2E3A;
				line-height: 34rpx;
				text-align: left;
				font-style: normal;
			}


			.view-button {
				width: 100%;
				height: 108rpx;
				margin-top: 0;
				// border-style: dotted;
				display: flex;
				flex-direction: row;

				.label-quxiao {
					width: 309rpx;
					height: 108rpx;
					border-top: 1rpx solid #EAEAEA;
					border-right: 1rpx solid #EAEAEA;
					font-family: PingFangSC, PingFang SC;
					font-weight: 600;
					font-size: 34rpx;
					color: #2C2E3B;
					line-height: 108rpx;
					flex: 1;
					// display: flex;
					// align-items: center;
					// justify-content: center;
				}

				.label-queding {
					width: 309rpx;
					height: 108rpx;
					border-top: 1rpx solid #EAEAEA;
					border-left: 1rpx solid #EAEAEA;
					font-family: PingFangSC, PingFang SC;
					font-weight: 600;
					font-size: 34rpx;
					color: #FFC400;
					line-height: 108rpx;
					flex: 1;
					// display: flex;
					// align-items: center;
					// justify-content: center;
				}
			}

		}


		.view-popup-yhk {
			width: 620rpx;
			height: 500rpx;
			background: #FFFFFF;
			border-radius: 24rpx;
			display: flex;
			flex-direction: column;
			align-items: center;
		}

		.iamge-laba {
			width: 234rpx;
			height: 188rpx;
			margin-top: 20rpx;
		}

		.text-bdthk {
			font-family: PingFangSC, PingFang SC;
			font-weight: 600;
			font-size: 36rpx;
			color: #2C2E3B;
			line-height: 36rpx;
			margin-top: 10rpx;
		}

		.text-tishi {
			font-family: PingFangSC, PingFang SC;
			font-weight: 400;
			font-size: 30rpx;
			color: #2C2E3B;
			line-height: 50rpx;
			margin-top: 24rpx;
		}

		.view-button {
			width: 620rpx;
			height: 108rpx;
			margin-top: 62rpx;
			border-top: 2rpx solid #EAEAEA;
			display: flex;
			flex-direction: row;

			.label-quxiao {
				width: 309rpx;
				height: 108rpx;
				border-right: 2rpx solid #EAEAEA;
				display: flex;
				justify-content: center;
				align-items: center;
				font-family: PingFangSC, PingFang SC;
				font-weight: 400;
				font-size: 34rpx;
				color: #2C2E3B;
				line-height: 48rpx;
			}

			.label-queding {
				width: 309rpx;
				height: 108rpx;
				display: flex;
				justify-content: center;
				align-items: center;
				font-family: PingFangSC, PingFang SC;
				font-weight: 600;
				font-size: 34rpx;
				color: #FFC400;
				line-height: 48rpx;
			}
		}


	}
</style>