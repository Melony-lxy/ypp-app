<template>
	<view class="container">
		<view class="header">
			<view class="header-little">
				<image @click="clickBack" class="back-button" src="/static/images/head/back_image.png"></image>
				<text class="title-text">黑名单用户</text>
			</view>
		</view>
		<view class="view-body">
			<view v-for="(item,index) in dataList" :key="index" class="view-user">
				<view class="view-user-little">
					<image :src="item.avatar" class="image-avatar"></image>
					<view class="text-name">{{item.nickName}}</view>
				</view>
				<view class="view-qx" @click="cancleLahei(item.userId)">
					取消拉黑
				</view>
			</view>
		</view>
	</view>
</template>

<script setup>
	import { ref, computed } from 'vue';
	import { onShow } from "@dcloudio/uni-app";
	import { contactBlackAdd, contactBlackDelete, contactBlackList } from '@/api/order/order.js'

	const dataList = ref([]);

	const clickBack = () => {
		uni.navigateBack({
			delta: 1
		});
	};

	const cancleLahei = async (id) => {
		const deleteRes = await contactBlackDelete({ userIds: [id] });
		const listRes = await contactBlackList({ pageNum: 0, pageSize: 999 });
		dataList.value = listRes.data.rows || [];
	}

	onShow(() => {
		contactBlackList({ pageNum: 0, pageSize: 999 }).then(res => {
			console.log("res: " + JSON.stringify(res));
			dataList.value = res.data.rows || [];
		})
	})
</script>

<style scoped lang="scss">
	.container {
		width: 100vw;
		height: 100vh;
		display: flex;
		flex-direction: column;
		background: #FFFFFF;
		overflow-y: hidden;
		font-family: PingFangSC, PingFang SC;

		.header {
			width: 100vw;
			flex: 0 0 206rpx;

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
			display: flex;
			flex-direction: column;
			align-items: center;
			overflow-x: hidden;
			overflow-y: auto;

			.view-user {
				width: 100vw;
				display: flex;
				align-items: center;
				overflow-x: auto;
				flex-grow: 0;
				flex-shrink: 0;

				.view-user-little {
					flex-grow: 0;
					flex-shrink: 0;
					display: flex;
					align-items: center;
					width: calc(100vw - 56rpx);
					height: 116rpx;
					border-bottom: 3rpx solid #F8F8F8;
					margin: 0 28rpx;
					padding-bottom: 24rpx;
					padding-top: 24rpx;

					.image-avatar {
						width: 92rpx;
						height: 92rpx;
						border-radius: 100%;
						margin-right: 20rpx;
					}

					.text-name {
						font-weight: 400;
						font-size: 32rpx;
						color: #2C2E3A;
						line-height: 32rpx;
					}
				}

				.view-qx {
					flex-grow: 0;
					flex-shrink: 0;
					width: 30vw;
					height: 116rpx;
					background: #FFC400;
					display: flex;
					align-items: center;
					justify-content: center;
					font-weight: 600;
					font-size: 28rpx;
					color: #FFFFFF;
					line-height: 40rpx;

					&:active {
						opacity: 0.5;
					}
				}
			}
		}
	}
</style>