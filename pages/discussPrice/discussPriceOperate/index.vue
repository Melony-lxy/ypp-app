<template>
	<view class="container">
		<view class="view-header">
			<image @click="clickBack" class="back-button" src="/static/images/head/back_image.png"></image>
			<text class="title-text">提出议价</text>
		</view>
		<view class="view-body">
			<view class="view-guanhao-box">
				<text class="text-bhgh">包含冠号：</text>
				<view class="view-numberList">
					<text class="text-num" v-for="item in numberList">{{item}}</text>
				</view>
			</view>
			<view class="view-yijia-box">
				<text class="text-zxmj-wenben">最新卖价</text>
				<text class="text-zxmj">¥2888.00</text>
				<image class="image-jiantou" src="/static/images/discussPrice/yijia_xia_jiantou.png"></image>
				<text class="text-yj-wenben">请输入您的议价</text>
				<text class="text-yj">¥0</text>
				<view class="view-line"></view>
				<text class="text-yj-tishi">*还可提出5次议价</text>
				<label class="label-fs">发送议价</label>
			</view>
		</view>
	</view>
</template>

<script setup>
	import {
		ref
	} from 'vue';
	const clickBack = () => {
		uni.navigateBack({
			delta: 1
		});
	};
	const numberList = (['J012345609', 'J012345609', 'J012345609', 'J012345609', 'J012345609', 'J012345609', 'J012345609',
		'J012345609'
	]);
</script>

<style scoped lang="scss">
	.container {
		width: 750rpx;
		height: 100vh;
		background: #FFFFFF;
		display: flex;
		flex-direction: column;
		font-family: PingFangSC, PingFang SC;

		.view-header {
			width: 750rpx;
			height: 206rpx;
			padding-top: 80rpx;
			background: #FFFFFF;
			display: flex;
			flex-direction: row;
			align-items: center;
			border-bottom: 2rpx solid #F3F3F3;

			.back-button {
				width: 48rpx;
				height: 48rpx;
				margin-left: 16rpx;
			}

			.title-text {
				font-weight: 500;
				font-size: 34rpx;
				color: #2C2E3B;
				line-height: 34rpx;
				margin-left: 244rpx;
			}
		}

		.view-body {
			flex: 1;
			display: flex;
			flex-direction: column;
			align-items: center;
			background: #F9F9F9;
			padding: 18rpx 28rpx;
			overflow-y: auto;

			.view-guanhao-box {
				width: 694rpx;
				background: linear-gradient(180deg, #FFFDF5 0%, #FFFFFF 100%);
				border-radius: 12rpx 12rpx 0rpx 0rpx;
				padding: 24rpx 0rpx 34rpx;

				.text-bhgh {
					font-family: PingFangSC, PingFang SC;
					font-weight: 400;
					font-size: 28rpx;
					color: #ABABAB;
					line-height: 28rpx;
					padding-left: 20rpx;
				}

				.view-numberList {
					display: flex;
					flex-direction: row;
					flex-wrap: wrap;
					font-family: PingFangSC, PingFang SC;
					font-weight: 400;
					font-size: 26rpx;
					color: #2C2E3A;
					line-height: 26rpx;
					// padding-top: 16rpx;

					.text-num {
						margin-left: 18rpx;
						margin-top: 16rpx;
					}
				}
			}

			.view-yijia-box {
				width: 694rpx;
				height: 986rpx;
				background: #FFFFFF;
				border-radius: 0rpx 0rpx 12rpx 12rpx;
				display: flex;
				flex-direction: column;
				align-items: center;
				position: relative;
				
				.text-zxmj-wenben{
					font-family: PingFangSC, PingFang SC;
					font-weight: 400;
					font-size: 28rpx;
					color: #ABABAB;
					line-height: 28rpx;
					margin-top: 20rpx;
				}
				.text-zxmj{
					font-family: PingFangSC, PingFang SC;
					font-weight: 600;
					font-size: 34rpx;
					color: #2C2E3A;
					line-height: 34rpx;
					margin-top: 16rpx;
				}
				.image-jiantou{
					width: 32rpx;
					height: 32rpx;
					margin-top: 28rpx;
				}
				.text-yj-wenben{
					font-family: PingFangSC, PingFang SC;
					font-weight: 400;
					font-size: 28rpx;
					color: #ABABAB;
					line-height: 28rpx;
					margin-top: 26rpx;
				}
				.text-yj{
					font-family: PingFangSC, PingFang SC;
					font-weight: 600;
					font-size: 34rpx;
					color: #FF5500;
					line-height: 34rpx;
					margin-top: 36rpx;
				}
				.view-line{
					width: 638rpx;
					height: 2rpx;
					border: 1rpx solid #D8D8D8;
					margin-top: 12rpx;
				}
				.text-yj-tishi{
					font-family: PingFangSC, PingFang SC;
					font-weight: 400;
					font-size: 26rpx;
					color: #804E29;
					line-height: 26rpx;
					margin-top: 18rpx;
					margin-left: -420rpx;
				}
				.label-fs{
					width: 618rpx;
					height: 104rpx;
					background: #FFC400;
					border-radius: 52rpx;
					margin-top: 252rpx;
					
					font-family: PingFangSC, PingFang SC;
					font-weight: 600;
					font-size: 34rpx;
					color: #FFFFFF;
					line-height: 34rpx;
					display: flex;
					align-items: center;
					justify-content: center;
				}
			}
		}
	}
</style>