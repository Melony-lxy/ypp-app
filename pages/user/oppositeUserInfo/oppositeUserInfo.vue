<template>
	<view class="container">
		<image @click="clickBack" class="back-button" src="/static/images/head/back_image.png"></image>
		<image @click="clickAddImage" class="image-avatar" :src="avatar"></image>
		<view class="text-nc">{{nick}}</view>
		<view class="view-operate" @click="openPop">
			<view class="text-jb">举报该用户</view>
			<image class="image-zk" src="/static/images/user/enter.png"></image>
		</view>
		<view>
			<uni-popup ref="popup" type="center">
				<view class="view-popup-sc">
					<view class="view-delete-title">提示</view>
					<view class="view-tishi-kuang">确认要举报该用户吗？</view>
					<view class="view-qx" @click="clickCloseJb">取消</view>
					<view class="view-qd" @click="clickJb">确定</view>
				</view>
			</uni-popup>
		</view>
	</view>

</template>

<script setup>
	import { ref } from 'vue';
	import { onLoad } from "@dcloudio/uni-app";
	const popup = ref(null);
	const nick = ref('');
	const avatar = ref('');


	const clickBack = () => {
		uni.navigateBack({
			delta: 1
		});
	};
	const openPop = () => {
		popup.value.open();
	};
	const clickCloseJb = () => {
		popup.value.close();
	};
	const clickJb = () => {
		popup.value.close();
		uni.showToast({
			icon: 'none',
			title: '您的举报已提交，感谢您的反馈'
		})
	};


	onLoad((options) => {
		let userProfile = JSON.parse(decodeURIComponent(options.userProfileStr));
		// console.log(JSON.stringify(userProfile))
		nick.value = userProfile.nick || userProfile.userID;
		avatar.value = userProfile.avatar || '/static/images/profile.png';

	});
</script>

<style scoped lang="scss">
	:deep(.uni-popup-dialog) {
		.uni-dialog-button {
			&.uni-button-color {
				color: #ff0000;
			}
		}
	}

	.container {
		width: 100vw;
		height: 100vh;
		display: flex;
		flex-direction: column;
		align-items: center;
		background: #F8F8F8;
		position: relative;
		font-family: PingFangSC, PingFang SC;

		.back-button {
			width: 48rpx;
			height: 48rpx;
			position: absolute;
			left: 28rpx;
			top: 128rpx;
		}

		.image-avatar {
			width: 140rpx;
			height: 140rpx;
			margin-top: 180rpx;
			border-radius: 100%;
		}

		.text-nc {
			margin-top: 16rpx;
			font-weight: 600;
			font-size: 32rpx;
			color: #2C2E3A;
			line-height: 32rpx;
		}

		.view-operate {
			width: 694rpx;
			height: 102rpx;
			margin-top: 40rpx;
			background: #FFFFFF;
			border-radius: 12rpx;
			display: flex;
			align-items: center;
			justify-content: space-between;
			padding-left: 24rpx;
			padding-right: 24rpx;

			.text-jb {
				font-weight: 400;
				font-size: 30rpx;
				color: #2C2E3A;
				line-height: 30rpx;
			}

			.image-zk {
				width: 16rpx;
				height: 28rpx;
			}
		}

		.view-popup-sc {
			width: 654rpx;
			height: 326rpx;
			background: #FFFFFF;
			border-radius: 12rpx;
			backdrop-filter: blur(10px);

			display: flex;
			flex-direction: row;
			flex-wrap: wrap;

			.view-delete-title {
				font-weight: 600;
				font-size: 34rpx;
				color: #2C2E3A;
				line-height: 34rpx;
				margin-left: 290rpx;
				margin-top: 36rpx;
			}

			.view-tishi-kuang {
				flex: 0 0 654rpx;
				height: 146rpx;
				padding-left: 20rpx;
				padding-right: 20rpx;
				border-bottom: 1rpx solid #EAEAEA;
				font-weight: 400;
				font-size: 30rpx;
				color: #2C2E3A;
				line-height: 46rpx;
				display: flex;
				align-items: center;
				justify-content: center;
			}

			.view-qx {
				flex: 0 0 325rpx;
				height: 110rpx;
				border-right: 1rpx solid #EAEAEA;
				display: flex;
				align-items: center;
				justify-content: center;
				font-weight: 600;
				font-size: 34rpx;
				color: #2C2E3A;
				line-height: 48rpx;
			}

			.view-qd {
				flex: 0 0 325rpx;
				height: 110rpx;
				display: flex;
				align-items: center;
				justify-content: center;
				font-weight: 600;
				font-size: 34rpx;
				color: #F4BC62;
				line-height: 48rpx;
			}
		}
	}
</style>