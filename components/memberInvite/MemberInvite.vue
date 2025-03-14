<template>
	<view>
		<uni-popup ref="popupMemberRef" type="center" @change="changePop">
			<view class="view-popup-member">
				<image class="image-up-background" src="/static/images/member/up_background.png"></image>
				<view class="view-text-1">
					共创会员<br />
					是艺品品为用户打造的专属权益计划
				</view>
				<view class="view-text-2">
					助您轻松获取专属奖励！
				</view>
				<view class="view-text-3">
					3步完成邀请服务
				</view>
				<image class="image-xu-123" src="/static/images/member/xu_123.png"></image>
				<view class="view-text-4" style="top: 242rpx;">申请成为共创会员</view>
				<view class="view-text-4" style="top: 310rpx;">分享为您生成唯一的邀请码和二维码</view>
				<view class="view-text-4" style="top: 378rpx;">邀请他人加入艺品品APP</view>
				<view class="view-text-3" style="top: 432rpx;">
					绑定收益
				</view>
				<view class="view-hei-dian" style="top: 488rpx;" </view>
					<view class="view-hei-dian" style="top: 644rpx;"></view>
					<view class="view-hei-dian" style="top: 724rpx;" </view>
						<view class="view-text-5" style="top: 474rpx;">每位通过您的邀请码或二维码注册的用户都会与您绑定，您将立即获得100点积分作为奖励，相当于10元！积分可用于购买APP内所有增值服务，包括但不限于充值会员、交易帖置顶等。</view>
						<view class="view-text-5" style="top: 630rpx;">此外，当您邀请的用户充值会员时，您将获得20%的充值金额作为现金奖励！</view>
						<view class="view-text-5" style="top: 710rpx;">绑定收益永久有效，持续为您创造价值！</view>
						<view class="view-text-jrwm">
							共创会员，共创辉煌！<br />
							加入我们，轻松开启收益之旅！
						</view>
						<view v-if="!ifMember" class="view-button" @click="toMember">立即加入</view>
						<view v-else class="view-button" @click="clickInvite">立即邀请</view>
					</view>
					<image @click="closePopup" class="image-close" src="/static/images/first/guanbi_white.png"></image>
		</uni-popup>
	</view>


</template>

<script setup>
	import { ref, onMounted,computed } from 'vue'
	import store from '@/store';
	const ifMember = computed(() => store.state.user.ifMember);

	const emit = defineEmits(['close'])
	const popupMemberRef = ref(null)

	onMounted(() => {
		popupMemberRef.value.open()
	})

	const toMember = () => {
		popupMemberRef.value.close()
		uni.navigateTo({
			url: '/pages/member/member/index'
		});
	};
	const clickInvite = () => {
		popupMemberRef.value.close()
		uni.navigateTo({
			url: '/pages/member/invite/index'
		});
	};

	const closePopup = () => {
		popupMemberRef.value.close()
		// emit('close')
	}
	const changePop = (e) => {
		if (!e.show) {
			emit('close');
		}
	}
</script>

<style lang="scss" scoped>
	.view-popup-member {
		width: 620rpx;
		height: 986rpx;
		background: #FFFFFF;
		border-radius: 16rpx;
		font-family: PingFangSC, PingFang SC;
		position: relative;

		.image-up-background {
			width: 620rpx;
			height: 136rpx;
			position: absolute;
			left: 0;
			top: 0;
		}

		.view-text-1 {
			font-weight: 400;
			font-size: 28rpx;
			color: #C46200;
			line-height: 40rpx;
			position: absolute;
			left: 28rpx;
			top: 36rpx;
		}

		.view-text-2 {
			font-weight: 600;
			font-size: 34rpx;
			color: #FFC400;
			line-height: 34rpx;
			position: absolute;
			left: 28rpx;
			top: 130rpx;
		}

		.view-text-3 {
			font-weight: 600;
			font-size: 30rpx;
			color: #2C2E3A;
			line-height: 30rpx;
			position: absolute;
			top: 188rpx;
			width: 620rpx;
			display: flex;
			align-items: center;
			justify-content: center;

			&::before {
				content: '';
				width: 82rpx;
				height: 4rpx;
				margin-right: 12rpx;
				background: url('/static/images/member/bd_left.png') no-repeat center/cover;
			}

			&::after {
				content: '';
				width: 82rpx;
				height: 4rpx;
				margin-left: 12rpx;
				background: url('/static/images/member/bd_right.png') no-repeat center/cover;
			}
		}

		.view-text-4 {
			font-weight: 400;
			font-size: 26rpx;
			color: #2C2E3A;
			line-height: 26rpx;
			position: absolute;
			left: 82rpx;
		}

		.view-text-5 {
			width: 550rpx;
			font-weight: 400;
			font-size: 24rpx;
			color: #2C2E3A;
			line-height: 38rpx;
			position: absolute;
			left: 42rpx;
		}

		.view-hei-dian {
			width: 8rpx;
			height: 8rpx;
			border-radius: 100%;
			background: #17171A;
			position: absolute;
			left: 28rpx;
		}

		.image-xu-123 {
			width: 38rpx;
			height: 176rpx;
			position: absolute;
			left: 28rpx;
			top: 232rpx;
		}



		.view-text-jrwm {
			font-weight: 600;
			font-size: 28rpx;
			color: #FFC400;
			line-height: 40rpx;
			position: absolute;
			left: 28rpx;
			top: 756rpx;
		}

		.view-button {
			width: 440rpx;
			height: 84rpx;
			background: #FFC400;
			border-radius: 50rpx;
			font-weight: 600;
			font-size: 30rpx;
			color: #FFFFFF;
			line-height: 30rpx;
			display: flex;
			align-items: center;
			justify-content: center;
			position: absolute;
			left: 90rpx;
			bottom: 36rpx;
		}
	}
	.image-close{
		width: 56rpx;
		height: 56rpx;
		margin-left: 282rpx;
		margin-top: 40rpx;
	}
</style>