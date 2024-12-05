<template>
	<view class="container">
		<view class="view-header">
			<image @click="clickBack" class="back-button" src="/static/images/head/back_image.png"></image>
			<text class="title-text">热点咨讯</text>
		</view>
		<view class="view-body">
			<view class="view-little-box" v-for="item in newsList" :key="index" @click="goToDetail(item)">
				<view class="content">
					<view class="main-title">{{ item.title }}</view>
					<view class="sub-title">{{ item.subTitle }}</view>
					<view class="time">{{ item.time }}</view>
				</view>
				<image v-if="item.image" class="news-image" :src="item.image"></image>
			</view>
		</view>
	</view>
</template>

<script setup>
	import {
		ref
	} from 'vue';
	// 新闻列表数据
	const newsList = ref([{
			title: '中国人民银行公告〔2023〕第21号吧啦吧啦吧啦吧啦...',
			subTitle: '副标题内容可是你阿莱克斯付款呢看巴拉巴拉吧啦吧...',
			time: '2024-03-12 12:00',
			image: ''
		},
		{
			title: '中国人民银行蛇纱发行通知吧啦吧啦吧啦吧啦...',
			subTitle: '副标题内容可是你阿莱克斯付款呢看...',
			time: '2024-03-12 12:00',
			image: '/static/images/profile.png'
		},
		{
			title: '中国人民银行蛇纱发行通知',
			subTitle: '副标题内容可是你阿莱克斯付款呢看...',
			time: '2024-03-12 12:00',
			image: '/static/images/profile.png'
		}
	])
	const clickBack = () => {
		uni.navigateBack({
			delta: 1
		});
	};
	// 跳转详情页
	const goToDetail = (item) => {
		uni.navigateTo({
			url: '/pages/common/noticeview/index'
		})
	}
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
			overflow-y: auto;

			.view-little-box {
				width: 694rpx;
				flex: 0 0 232rpx;
				border-bottom: 2rpx solid #F3F3F3;
				display: flex;
				flex-direction: row;
				align-items: center;

				.content {
					flex: 1;
					// border: 1rpx solid red;

					.main-title {
						font-family: PingFangSC, PingFang SC;
						font-weight: 500;
						font-size: 30rpx;
						color: #2C2E3A;
						line-height: 44rpx;
					}

					.sub-title {
						font-family: PingFangSC, PingFang SC;
						font-weight: 400;
						font-size: 28rpx;
						color: #656565;
						line-height: 28rpx;
						margin-top: 12rpx;
					}

					.time {
						font-family: PingFangSC, PingFang SC;
						font-weight: 400;
						font-size: 24rpx;
						color: #ABABAB;
						line-height: 24rpx;
						margin-top: 20rpx;
					}
				}

				.news-image {
					flex: 0 0 180rpx;
					height: 170rpx;
					border-radius: 12rpx;
					margin-left: 26rpx;
					// border: 1rpx solid greenyellow;
				}
			}

		}
	}
</style>