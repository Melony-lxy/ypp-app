<template>
	<view class="view-purchase">
		<uni-popup ref="purchaseRef" type="bottom" :safe-area="false">
			<view class="view-purchase-pop">
				<view class="view-head">
					<view class="text-fbqg">发布寄售求购</view>
					<image class="image-close" src="/static/images/head/close_grey.png"></image>
				</view>
				<view class="view-body">
					<view class="view-cpmc">藏品名称 龙/蛇全同号</view>
					<view class="view-sp-box">
						<view class="view-tou-name">发布出售冠号详情</view>
						<view class="between-style style-line" style="margin-top: 28rpx;">
							<view>标签</view>
							<view class="text-grey">通货标十对(非尾41)</view>
						</view>
						<view class="between-style style-line">
							<view>单位</view>
							<view class="text-grey">对</view>
						</view>
						<view class="between-style style-line">
							<view>单价</view>
							<view class="center-style">
								<input style="color: #FF5500;" placeholder="请输入" />
								<view class="text-grey">¥/对</view>
							</view>
						</view>
						<view class="between-style style-line">
							<view>求购数量</view>
							<view class="center-style">
								<input style="#2C2E3A" placeholder="请输入数量" />
								<view class="text-grey">对</view>
							</view>
						</view>
						<view class="between-style style-line">
							<view>最小求购数量</view>
							<view>1对</view>
						</view>
						<view class="between-style" style="margin-top: 34rpx;">
							<view>求购总价</view>
							<view class="text-red">¥5088</view>
						</view>
						<view class="center-style" style="margin-top: 36rpx;">
							<view>交易保证金</view>
							<image style="width: 28rpx; height: 28rpx; margin:0 4rpx;" src="/static/images/consignmentWarehouse/wen-hao.png"></image>
							<view class="text-blue">保证金说明</view>
						</view>
						<view class="center-style" style=" margin-top: 24rpx;">
							<view class="text-xybzj">需要保证金</view>
							<view class="text-jsbzjsm">寄售模式保证金固定10%</view>
						</view>
						<view style="margin-top: 12rpx;">
							<view class="text-jindu">
								<view v-for="item in progressList">{{item}}%</view>
							</view>
							<slider :disabled="true" :step="10" min="0" value="10" max="10" />
						</view>

						<view class="center-style" style="margin-top: 32rpx;">
							<view>保证金总金额<text style="color: #FF5500;">0</text>元</view>
							<view class="text-grey">(总价金额*保证金档数)</view>
						</view>
						<view class="center-style" style=" margin-top: 32rpx;">
							<image class="image-duihao" :src="1===1?'/static/images/login/xieyi_.png' : '/static/images/login/xieyi_unselect.png'" mode="widthFix"></image>
							<view class="text-tybzj">同意保证金规则</view>
						</view>
					</view>
					<view class="center-style" style=" margin-top: 32rpx;">
						<image class="image-duihao" :src="1===1?'/static/images/login/xieyi_.png' : '/static/images/login/xieyi_unselect.png'" mode="widthFix"></image>
						<view class="gou-grey">同意</view>
						<view class="gou-yellow">《艺品品双方买卖协议》</view>
					</view>
					<label class="label-fb">发布</label>
				</view>
			</view>
		</uni-popup>
	</view>
</template>

<script setup>
	import { ref, reactive, onMounted } from 'vue';
	import { onLoad, onUnload } from "@dcloudio/uni-app";

	const purchaseRef = ref(null);
	const progressList = ref([10])

	onMounted(() => {
		purchaseRef.value.open();
	})
</script>

<style scoped lang="scss">
	.center-style {
		display: flex;
		flex-direction: row;
		align-items: center;
	}

	.shu-center-style {
		display: flex;
		flex-direction: column;
		align-items: center;
	}

	.between-style {
		display: flex;
		flex-direction: row;
		align-items: center;
		justify-content: space-between;
	}

	.view-purchase {
		font-family: PingFangSC, PingFang SC;

		.view-purchase-pop {
			height: 80vh;
			width: 100vw;
			background: #F8F8F8;
			border-radius: 20rpx 20rpx 0rpx 0rpx;
			overflow-x: hidden;
			overflow-y: hidden;
			display: flex;
			flex-direction: column;

			.view-head {
				position: relative;
				width: 100vw;
				height: 92rpx;
				display: flex;
				align-items: center;
				justify-content: center;

				.text-fbqg {
					font-weight: 600;
					font-size: 32rpx;
					color: #656565;
					line-height: 32rpx;
				}

				.image-close {
					width: 34rpx;
					height: 34rpx;
					position: absolute;
					right: 26rpx;
				}
			}

			.view-body {
				flex: 1;
				// border: 1rpx solid;
				width: 100vw;
				overflow-y: auto;
				padding: 0 28rpx;

				.view-cpmc {
					font-weight: 400;
					font-size: 28rpx;
					color: #ABABAB;
					line-height: 28rpx;
					width: 694rpx;
					height: 100rpx;
					padding-left: 20rpx;
					background: #FFFFFF;
					border-radius: 12rpx;
					display: flex;
					align-items: center;
				}

				.view-sp-box {
					background: #FFFFFF;
					border-radius: 12rpx;
					padding: 30rpx 20rpx;
					margin-top: 20rpx;

					font-weight: 400;
					font-size: 28rpx;
					color: #2C2E3A;
					line-height: 28rpx;

					.style-line {
						margin-top: 34rpx;
						padding-bottom: 36rpx;
						border-bottom: 2rpx solid #F3F3F3;
					}

					.view-tou-name {
						font-weight: 600;
						font-size: 28rpx;
						color: #2C2E3A;
						line-height: 28rpx;
					}

					.text-grey {
						font-weight: 400;
						font-size: 28rpx;
						color: #ABABAB;
						line-height: 28rpx;
					}

					.text-red {
						font-weight: 600;
						font-size: 28rpx;
						color: #FF5500;
						line-height: 28rpx;
					}

					.text-blue {
						font-weight: 400;
						font-size: 24rpx;
						color: #5C97E0;
						line-height: 24rpx;
					}

					.text-xybzj {
						width: 158rpx;
						height: 50rpx;
						background: #FFF0DC;
						border-radius: 12rpx;
						font-weight: 400;
						font-size: 26rpx;
						color: #BF7D2B;
						line-height: 26rpx;
						display: flex;
						align-items: center;
						justify-content: center;
					}
					
					.text-jsbzjsm{
						font-weight: 400;
						font-size: 24rpx;
						color: #ABABAB;
						line-height: 24rpx;
						margin-left: 10rpx;
					}

					::v-deep {
						.input-placeholder {
							font-family: PingFangSC, PingFang SC;
							font-weight: 400;
							font-size: 28rpx;
							color: #ABABAB;
							line-height: 28rpx;
							text-align: right;
						}

						.uni-input-input {
							font-family: PingFangSC, PingFang SC;
							font-weight: 600;
							font-size: 28rpx;
							// color: #2C2E3A;
							line-height: 28rpx;
							text-align: right;
						}
					}

					.text-jindu {
						display: flex;
						align-items: center;
						flex-direction: row-reverse;
						// justify-content: space-between;
						font-weight: 400;
						font-size: 24rpx;
						color: #ABABAB;
						line-height: 24rpx;
					}

					uni-slider {
						margin: 0 !important;

						::v-deep {
							.uni-slider-handle-wrapper {
								height: 16rpx;
							}

							.uni-slider-track {
								background: #FFC400 !important;
							}

							.uni-slider-handle {
								display: none;
							}

							.uni-slider-handle,
							.uni-slider-thumb {
								width: 24rpx !important;
								height: 24rpx !important;
								background: #FFFFFF;
								box-shadow: 2rpx 4rpx 8rpx 0rpx rgba(255, 193, 0, 0.53);
								border: 6rpx solid #FFC400;
								display: inline-block;
								border-radius: 50%;
								box-sizing: border-box;
							}

							.uni-slider-handle,
							.uni-slider-thumb {
								margin-top: -12rpx !important;
								margin-left: -10rpx !important;
							}
						}
					}
				}

				.image-duihao {
					width: 28rpx;
					height: 28rpx;
					margin-right: 10rpx;
				}

				.text-tybzj {
					font-weight: 400;
					font-size: 24rpx;
					color: #2C2E3A;
					line-height: 34rpx;
				}

				.gou-yellow {
					font-weight: 400;
					font-size: 26rpx;
					color: #FFC400;
					line-height: 36rpx;
				}

				.gou-grey {
					font-weight: 400;
					font-size: 26rpx;
					color: #C2C2C2;
					line-height: 36rpx;
				}

				.label-fb {
					// width: 694rpx;
					height: 104rpx;
					margin-bottom: 54rpx;
					margin-top: 32rpx;
					background: #FFC400;
					border-radius: 52rpx;
					font-weight: 600;
					font-size: 34rpx;
					color: #FFFFFF;
					line-height: 34rpx;
					display: flex;
					align-items: center;
					justify-content: center;
				}
			}

		}
	}
</style>