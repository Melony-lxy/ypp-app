<template>
	<view class="view-login">
		<view class="view-750-page">
			<view class="view-tu-box">
				<image class="image-back" @click="clickBack" src="/static/images/head/back_image.png"></image>
				<text class="text-glht">设置寄售仓库密码</text>
			</view>
			<template v-if="!disable">
				<view class="text-bt">旧密码</view>
				<view class="input-easyinput">
					<uni-easyinput v-model="oldPassword" :inputBorder="false" type="password" maxlength="18" primaryColor="#FFC400" placeholder="请输旧入密码"></uni-easyinput>
				</view>
			</template>
			<view class="text-bt">新密码</view>
			<view class="input-easyinput">
				<uni-easyinput v-model="newPassword" :inputBorder="false" type="password" maxlength="18" primaryColor="#FFC400" placeholder="请输入新密码"></uni-easyinput>
			</view>
			<view class="text-bt">确认密码</view>
			<view class="input-easyinput">
				<uni-easyinput v-model="confirmPassword" :inputBorder="false" type="password" maxlength="18" primaryColor="#FFC400" placeholder="请再次输入密码"></uni-easyinput>
			</view>
			<label v-if="disable" class="label-dl" @click="clickQd">确定</label>
			<label v-if="!disable" class="label-dl" @click="clickXg">修改密码</label>
		</view>
	</view>
</template>

<script setup>
	import { ref, computed } from 'vue';
	import { onLoad, onShow } from "@dcloudio/uni-app";
	import { hasLogin, resetPassword, setPassword } from '@/api/publish/publish.js';
	const disable = ref(true);
	const oldPassword = ref('');
	const newPassword = ref('');
	const confirmPassword = ref('');
	const clickBack = () => {
		uni.navigateBack({
			delta: 1
		});
	};
	const clickQd = () => {
		if (!newPassword.value) {
			uni.showToast({ icon: 'none', title: '新密码不能为空' })
			return
		}
		if (!confirmPassword.value) {
			uni.showToast({ icon: 'none', title: '确认密码不能为空' })
			return
		}
		if (confirmPassword.value != newPassword.value) {
			uni.showToast({ icon: 'none', title: '两次密码输入不一致' })
			return
		}

		setPassword({ password: newPassword.value, password2: confirmPassword.value }).then(res => {
			if (res.data) {
				uni.navigateBack({ delta: 1 })
			} else {
				uni.showToast({ icon: 'none', title: '修改失败' })
			}
		})

	}
	const clickXg = () => {
		if (!oldPassword.value) {
			uni.showToast({ icon: 'none', title: '旧密码不能为空' })
			return
		}
		if (!newPassword.value) {
			uni.showToast({ icon: 'none', title: '新密码不能为空' })
			return
		}
		if (!confirmPassword.value) {
			uni.showToast({ icon: 'none', title: '确认密码不能为空' })
			return
		}
		if (confirmPassword.value != newPassword.value) {
			uni.showToast({ icon: 'none', title: '两次密码输入不一致' })
			return
		}
		resetPassword({ oldPassword: oldPassword.value, newPassword: newPassword.value }).then(res => {
			if (res.data) {
				uni.navigateBack({ delta: 1 })
			} else {
				uni.showToast({ icon: 'none', title: '修改失败' })
			}
		})
	}

	const dealUpdate = () => {
		hasLogin().then(res => {
			console.log("res: " + JSON.stringify(res));
			if (res.data == 2 || res.data == 1) {
				disable.value = false;
			} else if (res.data == 3) {
				disable.value = true;
			}
		})
	}

	onLoad(() => {
		dealUpdate();
	})
	onShow(() => {
		dealUpdate();
	})
</script>

<style scoped lang="scss">
	.view-login {
		width: 100vw;
		height: 100vh;
		display: flex;
		flex-direction: column;
		align-items: center;
		background: #FFFFFF;
		font-family: PingFangSC, PingFang SC;

		.view-750-page {
			width: 750rpx;
			height: 100vh;
			display: flex;
			flex-direction: column;
			padding-top: 126rpx;
			// border: 1rpx solid;



			.view-tu-box {
				display: flex;
				align-items: center;
				justify-content: center;
				flex-direction: row;
				position: relative;

				.image-back {
					width: 48rpx;
					height: 48rpx;
					position: absolute;
					left: 16rpx;
				}

				.text-glht {
					font-weight: 500;
					font-size: 34rpx;
					color: #2C2E3A;
					line-height: 34rpx;
				}
			}

			.text-bt {
				font-weight: 400;
				font-size: 28rpx;
				color: #2C2E3A;
				line-height: 40rpx;
				margin-left: 60rpx;
				margin-top: 40rpx;
			}


			.input-easyinput {
				width: 670rpx;
				margin: 16rpx auto 0;

				::v-deep {
					.uni-input-input {
						height: 104rpx;
						margin: 0;
					}

					.uni-easyinput__content-input {
						padding-left: 30rpx !important;
					}

					.uni-easyinput__content {
						background: #F8F8F8 !important;
						border-radius: 52rpx;
						height: 104rpx;
					}

					.uni-input-placeholder {
						font-family: PingFangSC, PingFang SC;
						font-weight: 400;
						font-size: 28rpx;
						color: #C2C2C2;
						line-height: 40rpx;
						margin-left: 20rpx;
					}

					.uni-input-input {
						font-family: PingFangSC, PingFang SC;
						font-weight: 600;
						font-size: 28rpx;
						line-height: 28rpx;
					}
				}
			}

			.label-dl {
				width: 670rpx;
				height: 104rpx;
				background: #FFC400;
				border-radius: 52rpx;
				font-weight: 600;
				font-size: 36rpx;
				color: #FFFFFF;
				line-height: 36rpx;
				display: flex;
				align-items: center;
				justify-content: center;
				margin: 200rpx auto 0;
			}
		}
	}
</style>