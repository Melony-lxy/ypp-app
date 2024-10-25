<template>
	<view class="container">
		<view class="header">
			<view class="header-little">
				<image @click="clickBack" class="back-button" src="/static/images/head/back_image.png"></image>
				<text class="title-text">文本删除</text>
			</view>
		</view>

		<view class="view-line" />

		<view class="view-neck">
			<text class="text-shuru">输入或粘贴要删除的冠号</text>
			<label class="label-niantie">粘贴</label>
		</view>
		<textarea class="textarea-input" placeholder="请输入要删除的冠号"></textarea>
		<text class="text-tishi">*冠号之间支持空格、逗号、顿号区分号码</text>
		<label class="label-button">确定删除</label>
	</view>

</template>

<script setup>
	import {
		ref
	} from 'vue';
	import Pagination from '@/components/page/Pagination.vue';

	const clickBack = () => {
		uni.navigateBack({
			delta: 1
		});
	};
	const cilckRecordDetail = () => {
		uni.navigateTo({
			url: '/pages/warehouse/recordDetail/index'
		});
	};
</script>

<style scoped lang="scss">
	.container {
		width: 750rpx;
		height: 100vh;
		display: flex;
		flex-direction: column;
		// overflow: hidden;
		background: #FFFFFF;

		.header {
			width: 750rpx;
			height: 206rpx;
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
					width: 136rpx;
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

		.view-line {
			width: 750rpx;
			height: 2rpx;
			border: 1rpx solid #D8D8D8;

		}

		.view-neck {
			width: 690rpx;
			height: 56rpx;
			display: flex;
			align-items: center;
			margin-top: 20rpx;
			.text-shuru {
				font-family: PingFangSC, PingFang SC;
				font-weight: 600;
				font-size: 28rpx;
				color: #2C2E3A;
				line-height: 28rpx;
				text-align: left;
				font-style: normal;
				margin-left: 30rpx;
			}

			.label-niantie {
				width: 108rpx;
				height: 56rpx;
				margin-left: 240rpx;
				background: #FFC400;
				border-radius: 28rpx;
				display: flex;
				align-items: center;
				justify-content: center;

				font-family: PingFangSC, PingFang SC;
				font-weight: 400;
				font-size: 28rpx;
				color: #FFFFFF;
				line-height: 28rpx;
				text-align: left;
				font-style: normal;
			}
		}
		.textarea-input{
			width: 690rpx;
			height: 848rpx;
			margin-top: 18rpx;
			margin-left: 30rpx;
			padding: 24rpx;
			background: #F8F8F8;
			border-radius: 10rpx;
			border: 1rpx solid #DFE0E3;
		}
		.text-tishi{
			display: block;
			margin-top: 10rpx;
			margin-left: 30rpx;
			font-family: PingFangSC, PingFang SC;
			font-weight: 400;
			font-size: 24rpx;
			color: #ABABAB;
			line-height: 28rpx;
			text-align: left;
			font-style: normal;
		}
		.label-button{
			width: 670rpx;
			height: 104rpx;
			background: #FFC400;
			border-radius: 52rpx;
			margin-left: 40rpx;
			margin-top: 54rpx;
			display: flex;
			align-items: center;
			justify-content: center;
			
			font-family: PingFangSC, PingFang SC;
			font-weight: 600;
			font-size: 34rpx;
			color: #FFFFFF;
			line-height: 34rpx;
			text-align: left;
			font-style: normal;
		}

	}
</style>