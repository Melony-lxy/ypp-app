<template>
	<view class="container">
		<view class="view-header">
			<image @click="clickBack" class="back-button" src="/static/images/head/back_image.png"></image>
			<text class="title-text">收货地址</text>
			<image class="image-jia" src="/static/images/order/yellow_blod_jia.png"></image>
			<text class="text-xzdz">新增地址</text>
		</view>
		<view class="view-body">
			<view class="view-dizhi-box" :class="item.isDefault?'view-dizhi-box-yellow':'view-dizhi-box-white'"
				v-for="(item,index) in addresssList" :key="index">
				<view class="view-moren" v-if="item.isDefault">默认</view>
				<view class="view-zhanwei" v-if="item.isDefault"></view>
				<view class="view-dizhi">
					<image class="image-dizhi" src="/static/images/order/address.png"></image>
					{{item.address}}
				</view>
				<view class="view-ope">
					<text class="text-nicheng">用户昵称 {{item.nickname}}</text>
					<image class="image-edit" src="/static/images/head/brown_edit.png"></image>
					<text class="text-bianji">编辑</text>
					<image class="image-shanchu" src="/static/images/head/brown_delete.png"></image>
					<text class="text-shanchu">删除</text>
				</view>
			</view>
		</view>
	</view>
</template>

<script setup>
	import {
		ref
	} from 'vue';
	const addresssList = ref([{
			"address": "上海市黄浦区龙华东路818号海外滩金融A座1607室",
			"isDefault": true,
			"nickname": "张三sghrsgsnjgnj"
		},
		{
			"address": "北京市朝阳区望京街道",
			"isDefault": false,
			"nickname": "李四"
		},
		{
			"address": "广州市天河区天河北路",
			"isDefault": false,
			"nickname": "王五"
		}
	]);
	const clickBack = () => {
		uni.navigateBack({
			delta: 1
		});
	};
	const clickSelect = () => {

	};
	const clickJumpName = () => {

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

			.image-jia {
				width: 24rpx;
				height: 24rpx;
				margin-left: 100rpx;
			}

			.text-xzdz {
				font-weight: 500;
				font-size: 34rpx;
				color: #FFC400;
				line-height: 34rpx;
				margin-left: 8rpx;
			}

		}

		.view-body {
			flex: 1;
			display: flex;
			flex-direction: column;
			align-items: center;
			overflow-y: scroll;

			.view-dizhi-box-yellow {
				background: #FFFDF7;
				// flex: 0 0 224rpx;
			}

			.view-dizhi-box-white {
				background: #FFFFFF;
				// flex: 0 0 196rpx;
			}

			.view-dizhi-box {
				width: 694rpx;
				// height: 196rpx;
				margin-top: 32rpx;
				padding: 20rpx;
				border: 1rpx solid;
				border-radius: 12rpx;
				position: relative;

				.view-moren {
					width: 96rpx;
					height: 48rpx;
					background: #FFC400;
					border-radius: 12rpx 0rpx 12rpx 0rpx;
					display: flex;
					align-items: center;
					justify-content: center;
					font-weight: 600;
					font-size: 28rpx;
					color: #FFFFFF;
					line-height: 28rpx;
					// margin-bottom: 10rpx;
					position: absolute;
					left: 0rpx;
					top: 0rpx;
				}
				.view-zhanwei{
					height: 40rpx;
				}
				.view-dizhi {
					font-weight: 600;
					font-size: 32rpx;
					color: #2C2E3A;
					line-height: 32rpx;
					display: flex;
					align-items: center;
					flex-direction: row;

					.image-dizhi {
						flex: 0 0 26rpx;
						height: 32rpx;
						padding-right: 6rpx;
					}
				}

				.view-ope {
					display: flex;
					align-items: center;
					margin-top: 22rpx;
					// padding-left: 20rpx;
					// padding-right: 20rpx;
					position: relative;

					.text-nicheng {
						font-weight: 400;
						font-size: 28rpx;
						color: #ABABAB;
						line-height: 28rpx;
					}

					.image-edit {
						width: 28rpx;
						height: 28rpx;
						position: absolute;
						right: 180rpx;
					}

					.text-bianji {
						font-weight: 400;
						font-size: 26rpx;
						color: #BF7D2B;
						line-height: 26rpx;
						position: absolute;
						right: 120rpx;
					}

					.image-shanchu {
						width: 22rpx;
						height: 30rpx;
						position: absolute;
						right: 60rpx;
					}

					.text-shanchu {
						font-weight: 400;
						font-size: 26rpx;
						color: #BF7D2B;
						line-height: 26rpx;
						position: absolute;
						right: 0rpx;
					}
				}

			}



		}
	}
</style>