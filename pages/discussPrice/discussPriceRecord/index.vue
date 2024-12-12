<template>
	<view class="container">
		<view class="view-header">
			<image @click="clickBack" class="back-button" src="/static/images/head/back_image.png"></image>
			<text class="title-text">议价记录</text>
		</view>
		<view class="view-body">
			<!-- top-detail  start-->
			<view class="discussprice-section top-detail">
				<view class="avatar-info">
					<image class="avatar" src="../../../static/images/profile.png"></image>
					<view class="user-name">对方用户昵称</view>
				</view>
				<view class="info-row">商品名称：2024年贺岁纪念钞</view>
				<view class="info-row gray-color">创建时间：2024-11-18 12:10</view>

				<view class="selected-info">
					<view class="selected-title">已选冠号(共8张)</view>
					<view class="selected-main">
						J012345608、J012345608、J012345608
						J012345608、J012345608、J012345608
						J012345608、J012345608J012345608、J012345608、J012345608
					</view>
					<view class="total-price">
						<text class="t1">参考总价:</text> <text class="t2">¥290000.</text><text class="t3">00</text>
					</view>
				</view>
			</view>
			<!-- top-detail  start-->
			<!-- relate-info start -->
			<view class="discussprice-section relate-info">
				<view class="relate-title">相关议价记录</view>
				<view class="relate-main">
					<view class="relate-colum mine">
						<view class="sub-title">我的议价</view>
						<view class="item-row" v-for="(item, i) in 5" :key="`m-${i}`">
							<image class="number-icon" :src="`../../../static/images/discussPrice/number0${i+1}.png`"></image>
							<view class="right-info">
								<view class="price">¥2888.<text class="number_split">00</text></view>
								<view class="date">2024-12-12 10:25</view>
							</view>
						</view>
					</view>

					<view class="relate-colum sellers">
						<view class="sub-title">卖家议价</view>
						<view class="item-row" v-for="(item, i) in 3" :key="`s-${i}`">
							<view class="right-info">
								<view class="price yellow">¥2888.<text class="number_split">00</text></view>
								<view class="date">2024-12-12 10:25</view>
							</view>
						</view>
					</view>

				</view>
			</view>
			<!-- relate-info end -->
		</view>

	</view>
</template>

<script setup>
	import { ref } from 'vue';
	const selectType = ref(0)
	const clickBack = () => {
		uni.navigateBack({
			delta: 1
		});
	};
	const clickSelect = (typeVo) => {
		selectType.value = typeVo;
	};
	const clickJumpName = () => {
		if (selectType.value == 1) {
			uni.navigateTo({
				url: '/pages/information/personalNmaeAuth/index'
			});
		} else if (selectType.value == 2) {
			uni.navigateTo({
				url: '/pages/information/enterpriseNmaeAuth/index'
			});
		} else {
			uni.showToast({
				title: '请先选择实名认证的类型',
				icon: 'none'
			});
		}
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
			border-bottom: 4rpx solid #F3F3F3;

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
			padding: 20rpx 28rpx;
			background: #F8F8F8;


			.discussprice-section {
				padding: 20rpx;
				background: #fff;
				box-shadow: 2rpx 4rpx 8rpx 0rpx rgba(44, 46, 58, 0.04);
				border-radius: 12rpx;
				margin-bottom: 16rpx;
			}

			.top-detail {
				padding-bottom: 50rpx;
				position: relative;
				
				&::after, &::before {
					width: 14rpx;
					height: 56rpx;
					content: '';
					bottom: -40rpx;
					position: absolute;
				}
				&::after {
					background: url(../../../static/images/discussPrice/cal-left.png) no-repeat;
					background-size: 100% auto;
					left: 24rpx;
				}
				
				&::before {
					background: url(../../../static/images/discussPrice/cal-right.png) no-repeat;
					background-size: 100% auto;
					right: 24rpx;
				}
				
				.avatar-info {
					display: flex;
					justify-content: space-between;
					align-items: center;
					margin-bottom: 24rpx;

					.avatar {
						width: 56rpx;
						height: 56rpx;
						border-radius: 56rpx;
						display: block;
						margin-right: 10rpx;
					}

					.user-name {
						flex: 1;
						color: #656565;
						font-size: 28rpx;
						font-weight: 400;
					}
				}

				.info-row {
					line-height: 28rpx;
					margin-bottom: 20rpx;
					color: #2C2E3A;
					font-size: 28rpx;

					&.gray-color {
						color: #ABABAB;
						margin-bottom: 26rpx;
					}
				}

				.selected-info {
					background: #FFFDF7;
					border-radius: 12rpx;

					.selected-title {
						position: relative;
						background: url(../../../static/images/discussPrice/yellow_title_bg.png) no-repeat;
						background-size: 100% auto;
						width: 272rpx;
						height: 42rpx;
						padding: 6rpx 0 0 20rpx;
						color: #BF7D2B;
						font-size: 26rpx;
						border-radius: 12rpx 0 0 0;
						
					}

					.selected-main {
						font-size: 28rpx;
						font-weight: 400;
						font-size: 28rpx;
						color: #2C2E3A;
						line-height: 40rpx;
						padding: 20rpx;
					}

					.total-price {
						height: 84rpx;
						padding-right: 20rpx;
						line-height: 84rpx;
						background: #FFF8E3;
						border-radius: 12rpx 12rpx 0rpx 0rpx;
						text-align: right;

						.t1 {
							color: #BF7D2B;
							font-size: 26rpx;
						}

						.t2 {
							color: #FF5500;
							font-size: 34rpx;
						}

						.t3 {
							color: #FF5500;
							font-size: 24rpx;
						}
					}
				}
			}

			.relate-info {
				padding-top: 40rpx;
				.relate-title {
					margin-left: -20rpx;
					font-weight: 400;
					font-size: 30rpx;
					color: #2C2E3A;
					line-height: 30rpx;
					padding: 10rpx 0 10rpx 20rpx;
					margin-bottom: 10rpx;
					background: url(../../../static/images/discussPrice/brush_icon.png) no-repeat 12rpx center;
					background-size: 94rpx auto;
				}

				.relate-main {
					background: #FFF8E3;
					border-radius: 12rpx;
					display: flex;

					.relate-colum {
						flex: 1;
						padding: 0 28rpx;
						
					    &:first-child .item-row {  border: none !important;}
						
						&.mine {
							background: #FFFDF7;
							box-shadow: 4rpx 0rpx 10rpx 0rpx #FFF1C8;
							border-radius: 12rpx;
							border: 2rpx solid #FFEAAA;
						}

						.sub-title {
							font-family: PingFangSC, PingFang SC;
							font-weight: 600;
							font-size: 28rpx;
							color: #2C2E3A;
							line-height: 28rpx;
							text-align: center;
							padding: 26rpx 0;
							border-bottom: 1px dashed #D8D8D8;
						}
						
						.item-row {
							height: 114rpx;
							display: flex;
							border-top: 1px dashed #D8D8D8;
							align-items: center;
							justify-content: space-between;
						

							.number-icon {
								width: 26rpx;
								height: 26rpx;
								margin-right: 20rpx;
							}

							.right-info {
								flex: 1;
								font-size: 26rpx;

								.price {
									font-weight: 600;
									color: #2C2E3A;
									
									&.yellow { color: #BF7D2B;}
									
									.number_split { font-size: 24rpx; }
								}

								.date {
									color: #ABABAB;
								}
							}
						}
					}
				}
			}
		}
	}
</style>