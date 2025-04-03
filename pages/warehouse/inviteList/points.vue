<template>
	<view class="container">
		<view class="view-header">
			<image @click="clickBack" class="back-button" src="/static/images/head/back_image.png"></image>
			<text class="title-text">积分明细</text>
		</view>
		<view class="view-body">
			<view class="view-list-box" v-for="item in invitedVOs">
				<image class="image-touxiang" :src="item.avatar||'/static/images/profile.png'" />
				<text class="text-nicheng">{{item.nickName||'未知'}}</text>
				<text class="text-phone">注册时间：{{item.createTime}}</text>
				<text class="text-shijian">+{{item.reward}}</text>
			</view>
		</view>
	</view>
</template>

<script setup>
	import { ref } from 'vue';
	import { onLoad, onShow } from "@dcloudio/uni-app";
	import { getPoints } from '@/api/member/member.js'
	const invitedVOs = ref([]);
	const clickBack = () => {
		uni.navigateBack({
			delta: 1
		});
	};
	onLoad(() => {
		getPoints().then(res => {
			console.log('res1:' + JSON.stringify(res))
			if (res.code == 200) {
				invitedVOs.value = res.rows;
			}
		})
	});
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
			height: 204rpx;
			padding-top: 80rpx;
			background-image: url('/static/images/warehouse/inviteList/invite_head.png');
			background-size: cover;
			background-position: center;
			display: flex;
			flex-direction: row;
			align-items: center;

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
			padding-left: 28rpx;
			overflow-y: scroll;

			.view-list-box {
				width: 696rpx;
				flex: 0 0 144rpx;
				border-bottom: 2rpx solid #F3F3F3;
				position: relative;

				display: flex;
				flex-direction: row;
				align-items: center;

				.image-touxiang {
					width: 80rpx;
					height: 80rpx;
					border-radius: 100%;
				}

				.text-nicheng {
					font-weight: 400;
					font-size: 30rpx;
					color: #2C2E3A;
					line-height: 30rpx;
					position: absolute;
					left: 92rpx;
					top: 38rpx;
				}

				.text-phone {
					font-weight: 400;
					font-size: 28rpx;
					color: #ABABAB;
					line-height: 28rpx;
					position: absolute;
					left: 92rpx;
					bottom: 34rpx;
				}

				.text-shijian {
					font-weight: 600;
					font-size: 32rpx;
					color: #FF5500;
					line-height: 32rpx;
					position: absolute;
					right: 0rpx;
					top: 44rpx;
				}
			}



		}
	}
</style>