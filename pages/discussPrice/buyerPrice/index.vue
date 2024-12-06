<template>
	<view class="container">
		<view class="view-header">
			<image @click="clickBack" class="back-button" src="/static/images/head/back_image.png"></image>
			<text class="title-text">我的议价</text>
		</view>
		<view class="view-tab">
			<view class="view-tab-little" v-for="(item,index) in tabList" @click="clickSelectTab(index)">
				<view :class="index==selectTabIndex?'text-tab-title-selected':'text-tab-title-unselected'">{{item}}
				</view>
				<image class="image-xuanze" v-if="index==selectTabIndex"
					src="/static/images/discussPrice/xuanzhong_yellow.png" />
			</view>
		</view>
		<view class="view-body">
			<view class="view-yijia-box" v-for="(item,index) in negotiationList" :key="index">
				
			</view>
		</view>
	</view>
</template>

<script setup>
	import {
		ref
	} from 'vue';
	const selectTabIndex = ref(0)
	const tabList = ref(['全部', '已回复', '未回复', '已失效', '已完成']);
	const negotiationList = ref([{
			id: '1',
			status: 'SELLER_CANCELLED', // 卖家取消议价已失效
			avatar: '/static/images/profile.png',
			nickname: '用户A',
			productName: '2024年贺岁纪念钞',
			totalPrice: 280000,
			sellerPrice: 290000,
			negotiationTime: 3600,
			paymentTime: 7200,
			items: [{
					number: 'J012345608',
					price: 1990,
					label: '无光',
					isModified: false
				},
				{
					number: 'J012345608',
					price: 1990,
					label: '有折',
					isModified: true
				}
			]
		},
		{
			id: '2',
			status: 'SENT_CONFIRMATION', // 已发送确认商品
			avatar: '/static/images/profile.png',
			nickname: '用户B',
			productName: '2024年贺岁纪念钞',
			totalPrice: 280000,
			sellerPrice: 290000,
			negotiationTime: 7200,
			paymentTime: 10800,
			items: [{
					number: 'J012345608',
					price: 1990,
					label: '无光',
					isModified: true
				},
				{
					number: 'J012345608',
					price: 1990,
					label: '有折',
					isModified: false
				}
			]
		},
		{
			id: '3',
			status: 'NO_NEGOTIATION', // 已回复无议价
			avatar: '/static/images/profile.png',
			nickname: '用户C',
			productName: '2024年贺岁纪念钞',
			totalPrice: 280000,
			sellerPrice: 290000,
			negotiationTime: 1800,
			paymentTime: 3600,
			items: [{
					number: 'J012345608',
					price: 1990,
					label: '无光',
					isModified: false
				},
				{
					number: 'J012345608',
					price: 1990,
					label: '有折',
					isModified: true
				}
			]
		},
		{
			id: '4',
			status: 'QUOTED', // 已回复已报价
			avatar: '/static/images/profile.png',
			nickname: '用户D',
			productName: '2024年贺岁纪念钞',
			totalPrice: 280000,
			sellerPrice: 290000,
			negotiationTime: 5400,
			paymentTime: 7200,
			items: [{
					number: 'J012345608',
					price: 1990,
					label: '无光',
					isModified: true
				},
				{
					number: 'J012345608',
					price: 1990,
					label: '有折',
					isModified: false
				}
			]
		},
		{
			id: '5',
			status: 'EXPIRED', // 议价时间已失效
			avatar: '/static/images/profile.png',
			nickname: '用户E',
			productName: '2024年贺岁纪念钞',
			totalPrice: 280000,
			sellerPrice: 290000,
			negotiationTime: 0,
			paymentTime: 0,
			items: [{
					number: 'J012345608',
					price: 1990,
					label: '无光',
					isModified: false
				},
				{
					number: 'J012345608',
					price: 1990,
					label: '有折',
					isModified: true
				}
			]
		}
	]);
	const clickBack = () => {
		uni.navigateBack({
			delta: 1
		});
	};
	const clickSelectTab = (index) => {
		selectTabIndex.value = index;
	};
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
			flex: 0 0 206rpx;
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

		.view-tab {
			width: 750rpx;
			flex: 0 0 80rpx;
			background: #FFFFFF;
			display: flex;
			flex-direction: row;
			padding-left: 28rpx;

			.view-tab-little {
				display: flex;
				flex-direction: column;
				// border: 1rpx solid;
				align-items: center;
				justify-content: center;
				margin-right: 44rpx;

				.text-tab-title-selected {
					font-weight: 600;
					font-size: 32rpx;
					color: #2C2E3A;
					line-height: 32rpx;
				}

				.text-tab-title-unselected {

					font-weight: 400;
					font-size: 28rpx;
					color: #ABABAB;
					line-height: 28rpx;
				}

				.image-xuanze {
					width: 52rpx;
					height: 8rpx;
					margin-top: 4rpx;
				}
			}


		}

		.view-body {
			flex: 1;
			display: flex;
			flex-direction: column;
			padding-left: 40rpx;
			background: #F8F8F8;

			.view-yijia-box {
				width: 694rpx;
				height: 752rpx;
				background: #FFFFFF;
				box-shadow: 2rpx 4rpx 8rpx 0rpx rgba(44, 46, 58, 0.04);
			}

		}
	}
</style>