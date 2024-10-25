<template>
	<view class="container">
		<!-- 顶部导航栏 -->
		<view class="header">
			<text class="title">智能生钞号码管理</text>
			<label class="login-btn">登录</label>
		</view>

		<!-- 功能按钮区域 -->
		<view class="button-area">
			<view class="btn-item1" @click="handleInput">
				<view class="text-shengyu1">今日剩余10次</view>
				<image class="image-input" src="/static/images/home/input.png"></image>
				<label class="label-input">一键输入</label>
			</view>
			<view class="btn-item2" @click="handlePhoto">
				<view class="text-shengyu2">今日剩余10次</view>
				<image class="image-photo" src="/static/images/home/photograph.png"></image>
				<label class="label-photo">一键拍照</label>
			</view>
		</view>

		<!-- 仓库管理部分 -->
		<view class="warehouse">
			<label class="manage-btn">立即管理</label>

		</view>

	</view>
</template>

<script setup>
	const handleInput = () => {
		uni.navigateTo({
			url: '/pages/first/input/index'
		});
	}

	const handlePhoto = () => {
		uni.navigateTo({
			url: '/pages/first/photo/index'
		});
	}
</script>

<style scoped lang="scss">
	.label-temp {
		width: 224rpx;
		height: 60rpx;
		background: #FFC400;
		border-radius: 30rpx;
		display: block;
		margin-left: 56rpx;
		margin-top: 28rpx;
		
		display: inline-flex;
		align-items: center;
		justify-content: center;

		font-family: PingFangSC, PingFang SC;
		font-weight: 600;
		font-size: 28rpx;
		color: #FFFFFF;
		line-height: 28rpx;
		text-align: center;
	}

	.container {
		display: flex;
		flex-direction: column;
		width: 750rpx;
		// height: 1624rpx;
		background-image: url('/static/images/home/background.png');
		background-size: cover;
		background-position: center;
		overflow: hidden;

		.header {
			display: flex;
			justify-content: space-between;
			padding: 40rpx;
			margin-top: 126rpx;
			// border-style: dotted;

			.title {
				font-family: PingFangSC, PingFang SC;
				font-weight: 500;
				font-size: 34rpx;
				color: #2C2E3A;
				line-height: 34rpx;
			}

			.login-btn {
				font-family: PingFangSC, PingFang SC;
				font-weight: 500;
				font-size: 30rpx;
				color: #2C2E3A;
				line-height: 30rpx;
			}
		}

		.button-area {
			display: flex;
			// justify-content: space-around;
			margin: 40rpx 0;
			width: 694rpx;
			height: 384rpx;
			margin-left: 28rpx;
			// border-style: dotted;


			.btn-item1 {
				width: 336rpx;
				height: 384rpx;
				background-image: url('/static/images/home/input_recognition.png');
				background-size: cover;
				background-position: center;

				.text-shengyu1 {
					width: 162rpx;
					height: 40rpx;
					margin-left: 174rpx;
					background-image: url('/static/images/home/input_recognition_remaining.png');
					background-size: cover;
					background-position: center;
					display: flex;
					align-items: center;
					justify-content: center;
					
					font-family: PingFangSC, PingFang SC;
					font-weight: 400;
					font-size: 20rpx;
					color: #FE4B02;
					line-height: 20rpx;
					text-align: left;
				}

				.image-input {
					width: 298rpx;
					height: 236rpx;
					margin-left: 18rpx;
					margin-top: -10rpx;
				}

				.label-input {
					@extend .label-temp;
				}
			}

			.btn-item2 {
				width: 336rpx;
				height: 384rpx;
				margin-left: 22rpx;
				background-image: url('/static/images/home/photo_recognition.png');
				background-size: cover;
				background-position: center;

				.text-shengyu2 {
					width: 162rpx;
					height: 40rpx;
					margin-left: 174rpx;
					background-image: url('/static/images/home/photo_recognition_remaining.png');
					background-size: cover;
					background-position: center;
					
					display: flex;
					align-items: center;
					justify-content: center;
					
					font-family: PingFangSC, PingFang SC;
					font-weight: 400;
					font-size: 20rpx;
					color: #018FFF;
					line-height: 20rpx;
					text-align: left;
				}

				.image-photo {
					width: 298rpx;
					height: 236rpx;
					margin-left: 18rpx;
					margin-top: -10rpx;
				}

				.label-photo {
					@extend .label-temp;
				}
			}
		}

		.warehouse {
			width: 694rpx;
			height: 832rpx;
			margin-left: 28rpx;
			margin-top: 20rpx;
			background-image: url('/static/images/home/warehouse_manage.png');
			background-size: cover;
			background-position: center;
			.manage-btn {
				display: inline-flex;
				align-items: center;
				justify-content: center;
				margin-top: 720rpx;
				margin-left: 200rpx;
				
				width: 296rpx;
				height: 76rpx;
				background: #FFC400;
				border-radius: 42rpx;
				
				font-family: PingFangSC, PingFang SC;
				font-weight: 600;
				font-size: 28rpx;
				color: #FFFFFF;
				line-height: 40rpx;
				text-align: center;
			}

		}


	}
</style>