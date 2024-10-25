<template>
	<view class="container">
		<view class="header">
			<view class="header-little">
				<image @click="clickBack" class="back-button" src="/static/images/head/back_image.png"></image>
				<text class="title-text">记录</text>
			</view>
		</view>

		<view class="foot1">
			<view class="view-little" @click="cilckRecordDetail">
				<image class="record-image" src="/static/images/warehouse/loonge_example.png"></image>
				<view class="view-text">
					<text class="text1">2024年贺岁纪念钞</text>
					<text class="text2">实际入库数量1000</text>
					<text class="text2">2024-08-05 13:00</text>
				</view>
				<image class="delete-image" src="/static/images/warehouse/record/delete.png"></image>
			</view>
			<view class="view-little" @click="cilckRecordDetail">
				<image class="record-image" src="/static/images/warehouse/loonge_example.png"></image>
				<view class="view-text">
					<text class="text1">2024年贺岁纪念钞</text>
					<text class="text2">实际入库数量1000</text>
					<text class="text2">2024-08-05 13:00</text>
				</view>
			</view>
		</view>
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

<style lang="scss" scoped>
	.container {
		width: 750rpx;
		display: flex;
		flex-direction: column;
		overflow: hidden;
		background: #F8F8F8;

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
					margin-left: 278rpx;
				}
			}
		}



		.foot1 {
			width: 750rpx;
			height: 1000rpx;

			.view-little {
				width: 694rpx;
				height: 216rpx;
				background: #FFFFFF;
				box-shadow: 0rpx 0rpx 8rpx 0rpx rgba(44, 46, 58, 0.05);
				border-radius: 12rpx;
				margin-top: 20rpx;
				margin-left: 28rpx;

				display: flex;
				// justify-content: center;
				align-items: center;

				.record-image {
					width: 160rpx;
					height: 160rpx;
					border-radius: 12rpx;
					margin-left: 20rpx;
				}

				.view-text {
					width: 338rpx;
					height: 160rpx;
					margin-left: 16rpx;

					// border-style: dotted;
					.text1 {
						display: block;
						font-family: PingFangSC, PingFang SC;
						font-weight: 600;
						font-size: 30rpx;
						color: #2C2E3A;
						line-height: 30rpx;
						text-align: left;
						font-style: normal;
					}

					.text2 {
						display: block;
						margin-top: 24rpx;
						font-family: PingFangSC, PingFang SC;
						font-weight: 400;
						font-size: 24rpx;
						color: #ABABAB;
						line-height: 24rpx;
						text-align: left;
						font-style: normal;
					}

				}

				.delete-image {
					width: 136rpx;
					height: 118rpx;
				}
			}
		}
	}
</style>