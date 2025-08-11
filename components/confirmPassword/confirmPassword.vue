<template>
	<view>
		<uni-popup ref="popRejectRef" type="bottom" :safe-area="false" @change="changePop">
			<view class="view-pop">
				<view class="view-pop-head">
					<text class="text-tou-name">密码确认</text>
					<image @click="popRejectRef.close()" class="image-close" src="/static/images/head/close_grey.png"></image>
				</view>
				<view class="view-pop-body">
					<!-- <view class="view-zh">账户：{{phonenumber}}</view> -->
					<!-- <view class="text-bt">密码</view> -->
					<view class="input-easyinput">
						<uni-easyinput v-model="realValue" :inputBorder="false" type="password" maxlength="18" primaryColor="#FFC400" placeholder="请输入密码"></uni-easyinput>
					</view>
					<button @click="clickLogin">确定</button>
					<view class="center-style" style="justify-content: center; width: 100%; margin-top: 28rpx;" v-if="disable">
						<view class="text-wsz">还未设置密码？</view>
						<view class="text-qsz" @click="clickTosz">去设置</view>
						<image class="image-qsz" src="/static/images/head/blue_kuozhan.png"></image>
					</view>
					<view class="center-style" style="justify-content: center; width: 100%; margin-top: 28rpx;" v-if="!disable">
						<view class="text-qsz" @click="clickTosz">去修改密码</view>
						<image class="image-qsz" src="/static/images/head/blue_kuozhan.png"></image>
					</view>
				</view>
			</view>
		</uni-popup>
	</view>
</template>

<script setup>
	import { ref, onMounted, computed } from "vue";
	import { onLoad, onShow } from "@dcloudio/uni-app";
	import { hasLogin, consignLogin } from '@/api/publish/publish.js';
	const popRejectRef = ref(null);
	import store from '@/store';
	const phonenumber = computed(() => store.state.user.phonenumber);

	const realValue = ref('');
	const disable = ref(true);

	const emit = defineEmits(['close', 'callSuccess']);
	const props = defineProps({
		jumpType: {
			type: String,
			default: '',
		}
	});

	const changePop = (e) => {
		if (!e.show) {
			emit('close');
		}
	}

	const clickTosz = () => {
		uni.navigateTo({
			url: '/pages/audit/consignmentWarehouse/changePassword/changePassword'
		})
	}
	const clickLogin = () => {
		consignLogin({ password: realValue.value }).then(res => {
			if (res.data) {
				emit('callSuccess');
				emit('close');
			} else {
				uni.showToast({ icon: 'none', title: '登陆失败，密码错误' })
			}
		})
	}

	onMounted(async () => {
		try {
			console.log("111: ");
			uni.showLoading({ title: '校验中' });
			//1=登录;2=未登录有密码｜登陆过期了；3=未登录无密码
			const res = await hasLogin();
			console.log("res: " + JSON.stringify(res));
			if (res.code == 200) {
				if (res.data == 1) {
					// 已登录状态，可以添加相应的处理逻辑
				} else if (res.data == 2) {
					popRejectRef.value.open();
				} else if (res.data == 3) {
					uni.navigateTo({
						url: '/pages/audit/consignmentWarehouse/changePassword/changePassword'
					})
				}
			}
		} catch (error) {
			console.error('登录校验失败:', error);
			emit('close');
		} finally {
			uni.hideLoading();
		}
	})
	onLoad(() => {

	})

	onShow(async () => {
		try {
			const res = await hasLogin();
			console.log("res: " + JSON.stringify(res));
			if (res.code == 200) {
				if (res.data == 1) {
					emit('callSuccess');
					emit('close');
					disable.value = false;
				} else if (res.data == 2) {
					disable.value = false;
				} else if (res.data == 3) {
					disable.value = true;
				}
			}
		} catch (error) {
			console.error('登录校验失败:', error);
		}
	})
</script>


<style scoped lang="scss">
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

	.view-pop {
		width: 100vw;
		height: 1030rpx;
		display: flex;
		flex-direction: column;
		background: #FFFFFF;
		border-radius: 20rpx 20rpx 0rpx 0rpx;
		font-family: PingFangSC, PingFang SC;

		.view-pop-head {
			width: 100vw;
			height: 110rpx;
			display: flex;
			align-items: center;
			justify-content: center;
			position: relative;

			.text-tou-name {
				font-weight: 600;
				font-size: 32rpx;
				color: #656565;
				line-height: 32rpx;
			}

			.image-close {
				width: 34rpx;
				height: 34rpx;
				position: absolute;
				right: 26rpx;
			}
		}

		.view-pop-body {
			flex: 1;
			width: 100vw;
			display: flex;
			flex-direction: column;
			padding: 0 60rpx;

			.view-zh {
				font-weight: 600;
				font-size: 28rpx;
				color: #2C2E3A;
				line-height: 40rpx;
			}

			.text-bt {
				font-weight: 400;
				font-size: 28rpx;
				color: #2C2E3A;
				line-height: 40rpx;
				margin-top: 48rpx;
			}

			.input-easyinput {
				width: 100%;
				margin-top: 16rpx;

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

			button {
				width: 100%;
				height: 104rpx;
				background: #FFC400;
				border-radius: 52rpx;
				margin: 194rpx 0 0 0;
				font-family: PingFangSC, PingFang SC;
				font-weight: 600;
				font-size: 34rpx;
				color: #FFFFFF;
				line-height: 34rpx;
				display: flex;
				align-items: center;
				justify-content: center;

				&:after {
					display: none;
				}
			}

			::v-deep {
				uni-button[disabled] {
					opacity: 0.3;
				}
			}

			.label-qd {
				width: 100%;
				height: 104rpx;
				background: #FFC400;
				border-radius: 52rpx;
				font-weight: 600;
				font-size: 34rpx;
				color: #FFFFFF;
				line-height: 34rpx;
				display: flex;
				align-items: center;
				justify-content: center;
				margin-top: 194rpx;
			}

			.text-wsz {
				font-weight: 400;
				font-size: 28rpx;
				color: #ABABAB;
				line-height: 28rpx;
			}

			.text-qsz {
				font-weight: 400;
				font-size: 28rpx;
				color: #5C97E0;
				line-height: 28rpx;
			}

			.image-qsz {
				width: 16rpx;
				height: 24rpx;
			}
		}

	}
</style>