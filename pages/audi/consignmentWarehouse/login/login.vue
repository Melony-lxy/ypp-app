<template>
	<view class="view-login">
		<view class="view-750-page">
			<image class="image-close" @click="clickBack" src="/static/images/head/close_grey.png"></image>
			<view class="view-tu-box">
				<image style="width: 140rpx; height: 140rpx;" src="/static/images/audit/ypp-tubiao.png"></image>
				<text class="text-glht">管理后台</text>
			</view>
			<view class="text-bt">账户</view>
			<input class="input-shu" placeholder="请输入账户名" />
			<view class="text-bt">密码</view>
			<input class="input-shu" placeholder="请输入密码" />
			<label class="label-dl" @click="clickLogin">登录</label>
		</view>
	</view>
</template>

<script setup>
	import { ref, computed } from 'vue';
	const clickBack = () => {
		uni.navigateBack({
			delta: 1
		});
	};
	const clickLogin = () => {
		uni.reLaunch({
			// url: '/pages/audi/consignmentWarehouse/consignList/consignList?auditType=approve'
			url: '/pages/audi/consignmentWarehouse/consignList/consignList?auditType=audit'
		})
	}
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
			// border: 1rpx solid;

			.image-close {
				width: 36rpx;
				height: 36rpx;
				margin-left: 40rpx;
				margin-top: 114rpx;
			}

			.view-tu-box {
				display: flex;
				align-items: center;
				flex-direction: column;
				margin-top: 48rpx;

				.text-glht {
					font-weight: 300;
					font-size: 28rpx;
					color: #656565;
					line-height: 40rpx;
					margin-top: 8rpx;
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

			.input-shu {
				width: 670rpx;
				height: 104rpx;
				background: #F8F8F8;
				border-radius: 52rpx;
				margin: 16rpx auto 0;

				::v-deep {
					.input-placeholder {
						font-family: PingFangSC, PingFang SC;
						font-weight: 400;
						font-size: 28rpx;
						color: #C2C2C2;
						line-height: 40rpx;
						margin-left: 40rpx;
					}

					.uni-input-input {
						font-family: PingFangSC, PingFang SC;
						font-weight: 600;
						font-size: 28rpx;
						line-height: 28rpx;
						margin-left: 30rpx;
					}
				}
			}

			.label-dl {
				width: 670rpx;
				height: 104rpx;
				background: #0F6EFF;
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