<template>
	<view class="container">
		<view class="header">
			<view class="header-little">
				<image @click="clickBack" class="back-button" src="/static/images/head/back_image.png"></image>
				<text class="title-text">账户设置</text>
			</view>
		</view>

		<view class="view-body">
			<view class="view-little-many">
				<view class="view-line-box" @click="clickJumpSafe">
					<view class="view-name">
						<image style="width: 32rpx; height: 36rpx;" src="/static/images/information/account-safe.png"></image>
						账号与安全
					</view>
					<image class="image-enter" src="/static/images/user/enter.png"></image>
				</view>
				<view class="view-line-box" @click="clickJumpAddress">
					<view class="view-name">
						<image style="width: 30rpx; height: 36rpx;" src="/static/images/information/address-image.png"></image>
						收货地址
					</view>
					<image class="image-enter" src="/static/images/user/enter.png"></image>
				</view>
				<view class="view-line-box" @click="clickJumpAbout">
					<view class="view-name">
						<image style="width: 32rpx; height: 32rpx;" src="/static/images/information/about-ypp.png"></image>
						关于艺品品
					</view>
					<image class="image-enter" src="/static/images/user/enter.png"></image>
				</view>
				<view class="view-line-box" @click="clickJumpPrivacy">
					<view class="view-name">
						<image style="width: 32rpx; height: 36rpx;" src="/static/images/user/yssz.png"></image>
						隐私设置
					</view>
					<image class="image-enter" src="/static/images/user/enter.png"></image>
				</view>
			</view>
			<!-- <view class="view-little-many" style="margin-top: 20rpx;">
				<view class="view-line-box">
					<view class="view-name">
						<image style="width: 36rpx; height: 32rpx;" src="/static/images/user/hdfh.png"></image>
						活动发货
					</view>
					<image class="image-enter" src="/static/images/user/enter.png"></image>
				</view>
			</view> -->
			<view class="view-little-many" style="margin-top: 20rpx;" v-if="roles.includes('approve')">
				<view class="view-line-box" @click="openPassword('approve')">
					<view class="view-name">
						<image style="width: 32rpx; height: 36rpx;" src="/static/images/user/consign-menu.png"></image>
						操作员管理
					</view>
					<image class="image-enter" src="/static/images/user/enter.png"></image>
				</view>
			</view>
			<view class="view-little-many" style="margin-top: 20rpx;" v-if="roles.includes('audit')">
				<view class="view-line-box" @click="openPassword('audit')">
					<view class="view-name">
						<image style="width: 32rpx; height: 36rpx;" src="/static/images/user/consign-menu.png"></image>
						审核员管理
					</view>
					<image class="image-enter" src="/static/images/user/enter.png"></image>
				</view>
			</view>
			<view class="view-little-many" style="margin-top: 20rpx;" v-if="roles.includes('audit')||roles.includes('approve')">
				<view class="view-line-box" @click="clickJumpOcr">
					<view class="view-name">
						<image style="width: 32rpx; height: 36rpx;" src="/static/images/user/consign-menu.png"></image>
						ocr识别
					</view>
					<image class="image-enter" src="/static/images/user/enter.png"></image>
				</view>
			</view>
			<view @click="outUser" class="view-out">
				退出登录
			</view>
		</view>

		<view>
			<uni-popup ref="popupOut" type="center">
				<view class="view-popup-out">
					<text class="view-title">是否确认退出登录</text>
					<view class="view-button">
						<label @click="closePopupOut" class="view-button-text">取消</label>
						<label @click="clickuserOut" class="view-button-text">确定</label>
					</view>
				</view>
			</uni-popup>
		</view>
		<confirmPassword v-if="ifPassword" @close="ifPassword=false" @callSuccess="callSuccess" />
	</view>

</template>

<script setup>
	import { ref, computed } from 'vue';
	import { onShow } from "@dcloudio/uni-app";
	import config from '@/config.js';
	import store from '@/store';
	const globalConfig = ref(config);
	const roles = computed(() => store.state.user.roles);
	// #ifdef APP-PLUS||H5
	import { TUILogin } from '@tencentcloud/tui-core';
	// #endif
	// #ifdef APP-PLUS
	import * as Push from '@/uni_modules/TencentCloud-Push';
	// #endif

	// #ifdef APP-HARMONY
	import TencentCloudChat from '@tencentcloud/chat';
	const chat = TencentCloudChat.create({
		SDKAppID: config.appInfo.SDKAppID,
	});
	// #endif

	const popupOut = ref(null);
	const outUser = (e) => {
		popupOut.value.open()
	};
	const closePopupOut = () => {
		popupOut.value.close()
	}

	//密码校验
	const ifPassword = ref(false);
	const auditType = ref('');
	const callSuccess = () => {
		uni.navigateTo({
			url: `/pages/audit/consignmentWarehouse/consignList/consignList?auditType=${auditType.value}`
		})
	}
	const openPassword = (type) => {
		auditType.value = type;
		ifPassword.value = true;
	}


	const clickuserOut = async () => {
		try {
			uni.showLoading({
				title: '加载中'
			});

			// 等待登出操作完成
			await store.dispatch('LogOut');

			// 退出 TUI 登录
			try {
				// #ifdef APP-PLUS||H5
				await TUILogin.logout();
				// #endif

				// #ifdef APP-HARMONY
				try {
					const imResponse = await chat.logout();
					console.log(imResponse.data); // 登出成功
				} catch (imError) {
					console.warn('logout error:', imError);
				}
				// #endif

				// #ifdef APP-PLUS
				// 取消注册推送
				Push.unRegisterPush(
					() => {
						console.log('unRegisterPush success');
					},
					(errCode, errMsg) => {
						console.error('unRegisterPush failed', errCode, errMsg);
					}
				);
				// #endif
			} catch (tuiErr) {
				console.error('TUI 登出失败:', tuiErr);
			}

			//退出登录需要杀死所有tab页，否则会有页面展示老数据，不能及时更新
			uni.reLaunch({
				url: '/pages/index'
			})

		} catch (err) {
			// 错误处理
			uni.showToast({
				title: '退出失败',
				icon: 'none'
			});
		} finally {
			// 确保加载提示被关闭
			uni.hideLoading();
		}
	};
	const clickJumpSafe = () => {
		uni.navigateTo({
			url: '/pages/user/accountSet/accountSafe'
		})
	};
	const clickJumpAddress = () => {
		uni.navigateTo({
			url: '/pages/order/shippingAddress/index'
		})
	};
	const clickJumpAbout = () => {
		uni.navigateTo({
			url: '/pages/user/accountSet/accountAbout'
		})
	};
	const clickJumpOcr = () => {
		uni.navigateTo({
			url: '/pages/tool/ocrIndex/ocrIndex'
		})
	};
	const clickJumpPrivacy = () => {
		uni.navigateTo({
			url: '/pages/user/privacySet/privacySet'
		})
	};
	const clickBack = () => {
		uni.navigateBack({
			delta: 1
		});
	};
</script>

<style scoped lang="scss">
	.container {
		width: 100vw;
		height: 100vh;
		display: flex;
		flex-direction: column;
		background: #F8F8F8;
		overflow-y: hidden;
		font-family: PingFangSC, PingFang SC;

		.header {
			width: 100vw;
			flex: 0 0 206rpx;
			background: #FFFFFF;


			.header-little {
				width: 100vw;
				height: 60rpx;
				display: flex;
				justify-content: center;
				position: relative;

				.back-button {
					width: 48rpx;
					height: 48rpx;
					position: absolute;
					left: 16rpx;
					top: 118rpx;
				}

				.title-text {
					margin-top: 126rpx;
					font-weight: 500;
					font-size: 34rpx;
					color: #2C2E3A;
					line-height: 34rpx;
				}
			}
		}

		.view-body {
			flex: 1;
			width: 100vw;
			display: flex;
			flex-direction: column;
			padding: 28rpx;
			overflow-y: scroll;

			.view-little-many {
				display: flex;
				flex-direction: column;
				align-items: center;
				background: #FFFFFF;
				border-radius: 12rpx;

				.view-line-box {
					width: 100%;
					height: 102rpx;
					padding: 0 28rpx;
					display: flex;
					flex-direction: row;
					align-items: center;
					justify-content: space-between;
					border-bottom: 1rpx solid #F3F3F3;

					&:last-child {
						border-bottom: none;
					}

					.view-name {
						display: flex;
						flex-direction: row;
						align-items: center;
						column-gap: 10rpx;
					}

					.image-enter {
						width: 16rpx;
						height: 28rpx;
					}
				}
			}

			.view-out {
				display: flex;
				align-items: center;
				justify-content: center;
				height: 102rpx;
				margin-top: 20rpx;
				background: #FFFFFF;
				border-radius: 12rpx;
				font-weight: 400;
				font-size: 30rpx;
				color: #2C2E3A;
				line-height: 30rpx;
			}



		}



		.view-popup-out {
			width: 654rpx;
			background: #FFFFFF;
			font-family: PingFangSC, PingFang SC;
			overflow: hidden;
			display: flex;
			flex-direction: column;
			border-radius: 24rpx;

			.view-title {
				flex-grow: 0;
				flex-shrink: 0;
				width: 654rpx;
				height: 200rpx;
				display: flex;
				align-items: center;
				justify-content: center;
				font-weight: 600;
				font-size: 32rpx;
				color: #2C2E3A;
				line-height: 32rpx;
			}

			.view-button {
				flex-grow: 0;
				flex-shrink: 0;
				width: 654rpx;
				height: 106rpx;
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
					width: 326rpx;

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




	}
</style>