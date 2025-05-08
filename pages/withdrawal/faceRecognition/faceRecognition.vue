<template>
	<view class="view-face">
		<image class="image-close" src="/static/images/head/close.png"></image>
		<view class="view-little-box" v-if="opType==1">
			<image class="image-face" src="/static/images/withdrawal/face-image.png"></image>
			<view class="text-slrz">刷脸验证</view>
			<view class="text-qbbr"> 当前功能只有该银行卡实名本人（**华）才能使用，</view>
			<view class="text-qbbr">请确保本人操作。</view>
			<label class="label-yz" @click="clickOpenTyxy">验证</label>
		</view>
		<view class="view-little-box" v-if="opType==2">
			<view class="text-yzzskh">验证后将展示银行卡完整卡号</view>
			<view class="text-myjcrl">没有检测到人脸</view>
			<image class="image-yuan-kuang"></image>
		</view>
		<view class="view-little-box" v-if="opType==3">
			<image class="image-no-pass" src="/static/images/withdrawal/no-pass-image.png"></image>
			<view class="view-sbts">识别超时</view>
			<label class="label-yz">再试一次</label>
		</view>
		<view class="view-little-box" v-if="opType==4">
			<image class="image-pass" src="/static/images/withdrawal/pass-image.png"></image>
			<view class="view-sbts">已通过</view>
		</view>

		<uni-popup ref="opoTyxyRef" type="bottom" :safe-area="false">
			<view class="view-tyxy">
				<view class="view-xyty">使用刷脸服务需同意以下协议</view>
				<view class="view-xyls">《艺品品支付刷脸核身服务协议》</view>
				<view class="view-anhz">
					<label>不同意</label>
					<label>同意</label>
				</view>
			</view>
		</uni-popup>
	</view>
</template>

<script setup>
	import { ref } from "vue";
	import { onLoad } from "@dcloudio/uni-app";

	const opType = ref(4);
	const opoTyxyRef = ref(null);

	const clickOpenTyxy = () => {
		opoTyxyRef.value.open();
	}
</script>

<style scoped lang="scss">
	.view-face {
		width: 100vw;
		height: 100vh;
		display: flex;
		flex-direction: column;
		background: #F8F8F8;
		font-family: PingFangSC, PingFang SC;

		.image-close {
			width: 36rpx;
			height: 36rpx;
			position: fixed;
			left: 28rpx;
			top: 128rpx;
		}


		.view-little-box {
			display: flex;
			flex-direction: column;
			align-items: center;

			.image-face {
				width: 104rpx;
				height: 100rpx;
				margin-top: 254rpx;
			}

			.text-slrz {
				font-weight: 500;
				font-size: 36rpx;
				color: #2C2E3A;
				line-height: 36rpx;
				margin-top: 66rpx;
				margin-bottom: 28rpx;
			}

			.text-qbbr {
				font-weight: 400;
				font-size: 30rpx;
				color: #2C2E3A;
				line-height: 46rpx;
			}

			.label-yz {
				width: 310rpx;
				height: 78rpx;
				margin-top: 156rpx;
				background: #FFC400;
				border-radius: 44rpx;
				font-weight: 500;
				font-size: 30rpx;
				color: #FFFFFF;
				line-height: 30rpx;
				display: flex;
				align-items: center;
				justify-content: center;
			}

			.text-yzzskh {
				font-weight: 500;
				font-size: 36rpx;
				color: #2C2E3A;
				line-height: 36rpx;
				margin-top: 240rpx;
			}

			.text-myjcrl {
				font-weight: 400;
				font-size: 30rpx;
				color: #2C2E3A;
				line-height: 46rpx;
				margin-top: 28rpx;
			}

			.image-yuan-kuang {
				width: 406rpx;
				height: 406rpx;
				border: 1rpx solid;
				margin-top: 50rpx;
			}

			.image-no-pass {
				width: 176rpx;
				height: 128rpx;
				margin-top: 260rpx;
			}

			.image-pass {
				width: 92rpx;
				height: 92rpx;
				margin-top: 296rpx;
			}

			.view-sbts {
				font-weight: 500;
				font-size: 36rpx;
				color: #2C2E3A;
				line-height: 36rpx;
				margin-top: 32rpx;
			}

		}

		.view-tyxy {
			width: 100vw;
			height: 356rpx;
			background: #FFFFFF;
			border-radius: 20rpx 20rpx 0rpx 0rpx;
			display: flex;
			flex-direction: column;

			.view-xyty {
				font-weight: 500;
				font-size: 30rpx;
				color: #2C2E3A;
				line-height: 30rpx;
				margin-top: 38rpx;
				margin-left: 28rpx;
			}

			.view-xyls {
				font-weight: 400;
				font-size: 28rpx;
				color: #00B0F9;
				line-height: 28rpx;
				margin-top: 36rpx;
				margin-left: 28rpx;
			}

			.view-anhz {
				display: flex;
				align-items: center;
				margin: 64rpx auto;

				label {
					display: flex;
					align-items: center;
					justify-content: center;

					&:first-child {
						width: 308rpx;
						height: 84rpx;
						border-radius: 42rpx;
						border: 2rpx solid #ABABAB;
					}

					&:last-child {
						width: 308rpx;
						height: 84rpx;
						border-radius: 42rpx;
						background: #FFC400;
						margin-left: 38rpx;
					}
				}

			}
		}
	}
</style>