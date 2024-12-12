<template>
	<view class="container">
		<view class="view-header">
			<image @click="clickBack" class="back-button" src="/static/images/head/back_image.png"></image>
			<text class="title-text">确认订单</text>
		</view>
		<view class="view-body">
			<view class="view-dizhi-box">
				<view class="view-little-dizhi">
					<view class="view-dizhi">
						<image class="image-dizhi" src="/static/images/order/address.png"></image>
						上海市黄浦区龙华东路818号海外滩金融A座1607室
					</view>
					<view class="view-ope">
						<text class="text-nicheng">用户昵称张三sghrsgsnjgnj</text>
					</view>
				</view>

				<image class="image-enter" src="/static/images/user/enter.png"></image>
			</view>

			<view class="view-dizhi-box-wei">
				<image class="image-dizhi" src="/static/images/order/address.png"></image>
				<view class="view-dizhi">
					添加收货地址
				</view>
				<image class="image-enter" src="/static/images/user/enter.png"></image>
			</view>
			<view class="view-spxx">
				<text class="text-mc">商品名称：2024年贺岁纪念钞</text>
				<text class="text-gh">冠号</text>
				<view class="view-num-list">
					<text class="text-number">J0988776655</text>
					<text class="text-number">J0988776655</text>
					<text class="text-number">J0988776655</text>
					<text class="text-number">J0988776655</text>
					<text class="text-number">J0988776655</text>
					<text class="text-number">J0988776655</text>
					<text class="text-number">J0988776655</text>
					<text class="text-number">J0988776655</text>
				</view>
				<view class="view-mc">
					<view class="view-hei">货品金额</view>
					<view class="view-hong">¥288800.00</view>
				</view>
				<view class="view-mc">
					<view class="view-hei">邮费</view>
					<view class="view-hei">到付</view>
				</view>
				<view class="view-mc">
					<view class="view-hei">合计</view>
					<view class="view-hong">¥288800.00</view>
				</view>
			</view>
		</view>
		<view class="foot-button">
			<label class="label-zhifu" @click="clickOpenPopZhifu">立即支付</label>
		</view>

		<view>
			<uni-popup ref="popZhifu" type="bottom">
				<view class="pop-zhifu-class">
					<view class="view-pop-head">
						<text class="text-tjshdz">支付</text>
						<image class="image-close" src="/static/images/head/close_grey.png"></image>
					</view>
					<text class="text-price2">¥288800.00</text>
					<view class="view-pay-hang">
						<text class="text-xzzffs">选择支付方式</text>
					</view>
					<view class="view-pay-hang" @click="clickSelectPayType(0)">
						<view class="view-pat-left">
							<image class="image-zhifu-biao" src="/static/images/pay/weixin_pay.png"></image>
							<text class="text-zhifu-zi">微信支付</text>
						</view>
						<image v-if="payType==0" class="image-select" src="/static/images/pay/dui_select.png"></image>
						<image v-else class="image-select" src="/static/images/pay/yuan_unselect.png"></image>
					</view>
					<view class="view-pay-hang" @click="clickSelectPayType(1)">
						<view class="view-pat-left">
							<image class="image-zhifu-biao" src="/static/images/pay/ali_pay.png"></image>
							<text class="text-zhifu-zi">支付宝支付</text>
						</view>
						<image v-if="payType==1" class="image-select" src="/static/images/pay/dui_select.png"></image>
						<image v-else class="image-select" src="/static/images/pay/yuan_unselect.png"></image>
					</view>
					<label class="label-zhifu">立即支付</label>
				</view>
			</uni-popup>
		</view>
	</view>
</template>

<script setup>
	import {
		ref
	} from 'vue';
	const selectType = ref(0);
	const popZhifu = ref(null);
	const payType = ref(0);
	const clickBack = () => {
		uni.navigateBack({
			delta: 1
		});
	};
	const clickSelectPayType = (type) => {
		payType.value=type;
	};const clickOpenPopZhifu = () => {
		popZhifu.value.open();
	};
	const clickSelect = (typeVo) => {
		selectType.value = typeVo;
	};
	const ifAddress = ref(false);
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
			padding-left: 28rpx;
			overflow-y: auto;
			background: #F8F8F8;

			.view-dizhi-box {
				width: 694rpx;
				margin-top: 32rpx;
				padding: 20rpx;
				border-radius: 12rpx;
				background: #FFFFFF;
				display: flex;
				flex-direction: row;
				align-items: center;

				.view-little-dizhi {
					// border: 1rpx solid;
					width: 600rpx;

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
						position: absolute;
						left: 0rpx;
						top: 0rpx;
					}



					.view-dizhi {
						font-weight: 600;
						width: 600rpx;
						// border: 1rpx solid;
						font-size: 32rpx;
						color: #2C2E3A;
						line-height: 32rpx;
						display: flex;
						align-items: flex-start;
						flex-direction: row;
						position: relative;

						.image-dizhi {
							flex: 0 0 30rpx;
							height: 32rpx;
							padding-right: 6rpx;
							vertical-align: top;
						}
					}

					.view-ope {
						display: flex;
						align-items: center;
						margin-top: 22rpx;
						position: relative;

						.text-nicheng {
							font-weight: 400;
							font-size: 28rpx;
							color: #ABABAB;
							line-height: 28rpx;
						}
					}
				}

				.image-enter {
					width: 16rpx;
					height: 24rpx;
					margin-left: 20rpx;
				}

			}

			.view-dizhi-box-wei {
				width: 694rpx;
				height: 112rpx;
				margin-top: 32rpx;
				// margin-left: 30rpx;
				background: #FFFFFF;
				border-radius: 12rpx;
				display: flex;
				flex-direction: row;
				align-items: center;

				.image-dizhi {
					width: 26rpx;
					height: 32rpx;
					margin-left: 20rpx;
				}

				.view-dizhi {
					font-weight: 600;
					font-size: 32rpx;
					color: #FFC400;
					line-height: 32rpx;
					display: flex;
					flex-direction: row;
					margin-left: 8rpx;


				}

				.image-enter {
					width: 16rpx;
					height: 24rpx;
					margin-left: 400rpx;
				}
			}

			.view-spxx {
				width: 694rpx;
				// height: 456rpx;
				background: #FFFFFF;
				box-shadow: 0rpx 0rpx 8rpx 0rpx rgba(44, 46, 58, 0.05);
				border-radius: 12rpx;
				margin-top: 20rpx;
				padding: 28rpx 20rpx;

				.text-mc {
					font-weight: 400;
					font-size: 30rpx;
					color: #2C2E3A;
					line-height: 30rpx;
				}

				.text-gh {
					display: block;
					margin-top: 16rpx;
					font-weight: 400;
					font-size: 28rpx;
					color: #ABABAB;
					line-height: 36rpx;
				}

				.view-num-list {
					width: 654rpx;
					margin-top: 10rpx;
					display: flex;
					flex-wrap: wrap;

					.text-number {
						font-weight: 400;
						font-size: 28rpx;
						color: #ABABAB;
						line-height: 36rpx;
					}
				}

				.view-mc {
					width: 654rpx;
					height: 35rpx;
					margin-top: 30rpx;
					display: flex;
					flex-direction: row;
					align-items: center;
					justify-content: space-between;

					.view-hei {
						font-weight: 400;
						font-size: 28rpx;
						color: #111118;
						line-height: 28rpx;
					}

					.view-hong {
						font-weight: 600;
						font-size: 34rpx;
						color: #FF5500;
						line-height: 34rpx;
					}
				}

			}


		}

		.foot-button {
			width: 750rpx;
			height: 172rpx;
			background: #FFFFFF;
			box-shadow: 0rpx -1rpx 0rpx 0rpx #EBEBEB;

			.label-zhifu {
				width: 694rpx;
				height: 90rpx;
				margin-left: 28rpx;
				margin-top: 24rpx;
				background: #FF5500;
				border-radius: 52rpx;

				font-weight: 600;
				font-size: 30rpx;
				color: #FFFFFF;
				line-height: 30rpx;

				display: flex;
				align-items: center;
				justify-content: center;
			}
		}

		.pop-zhifu-class {
			width: 750rpx;
			height: 894rpx;
			padding-top: 10rpx;
			background: #FFFFFF;
			border-radius: 20rpx 20rpx 0rpx 0rpx;
			display: flex;
			flex-direction: column;
			align-items: center;

			.view-pop-head {
				width: 750rpx;
				height: 82rpx;
				// border: 1rpx solid;
				display: flex;
				flex-direction: row;
				align-items: center;

				.text-tjshdz {
					font-weight: 600;
					font-size: 28rpx;
					color: #656565;
					line-height: 28rpx;
					margin-left: 348rpx;
				}

				.image-close {
					width: 34rpx;
					height: 34rpx;
					margin-left: 250rpx;
				}
			}
			
			.text-price2{
				display: block;
				font-weight: 600;
				font-size: 52rpx;
				color: #FF5500;
				line-height: 52rpx;
				margin-top: 50rpx;
			}
			.view-pay-hang{
				width: 694rpx;
				height: 40rpx;
				margin-top: 40rpx;
				display: flex;
				flex-direction: row;
				align-items: center;
				justify-content: space-between;
				.text-xzzffs{
					font-weight: 400;
					font-size: 28rpx;
					color: #757C8B;
					line-height: 28rpx;
				}
				.view-pat-left{
					display: flex;
					flex-direction: row;
					align-items: center;
					.image-zhifu-biao{
						width: 40rpx;
						height: 40rpx;
						
					}
					.text-zhifu-zi{
						font-weight: 600;
						font-size: 30rpx;
						color: #2C2E3A;
						line-height: 30rpx;
						margin-left: 16rpx;
					}
				}
				.image-select{
					width: 32rpx;
					height: 32rpx;
				}
			}
			
			.label-zhifu{
				width: 694rpx;
				height: 90rpx;
				background: #FF5500;
				border-radius: 52rpx;
				font-weight: 600;
				font-size: 30rpx;
				color: #FFFFFF;
				line-height: 30rpx;
				display: flex;
				align-items: center;
				justify-content: center;
				position: absolute;
				bottom: 80rpx;
			}

			// <text class="text-price">¥288800.00</text>
			// <view class="view-pay-hang">
			// 	<text class="text-xzzffs">选择支付方式</text>
			// </view>
			// <view class="view-pay-hang">
			// 	<view class="view-pat-left">
			// 		<image class="image-zhifu-biao" src="/static/images/pay/weixin_pay.png"></image>
			// 		<text class="text-zhifu-zi">微信支付</text>
			// 	</view>
			// 	<image class="image-select" src="/static/images/pay/yuan_unselect.png"></image>
			// 	<image class="image-select" src="/static/images/pay/dui_select.png"></image>
			// </view>
			// <view class="view-pay-hang">
			// 	<view class="view-pat-left">
			// 		<image class="image-zhifu-biao" src="/static/images/pay/ali_pay.png"></image>
			// 		<text class="text-zhifu-zi">支付宝支付</text>
			// 	</view>
			// 	<image class="image-select" src="/static/images/pay/yuan_unselect.png"></image>
			// 	<image class="image-select" src="/static/images/pay/dui_select.png"></image>
			// </view>
			// <label class="label-zhifu">立即支付</label>
		}


	}
</style>