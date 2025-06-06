<template>
	<view class="view-detail">
		<view class="view-head">
			<view class="view-tou">
				<image @click="backClick" class="image-back" src="/static/images/head/back_white_image.png"></image>
				<view class="view-tou-name">审核详情</view>
			</view>
		</view>
		<view class="view-body">
			<view class="view-record-box">
				<view style="display: flex;">
					<image class="image-ls" src="https://ypp-china-1325306284.cos.ap-shanghai.myqcloud.com/yph/common/loongSnake.jpg"></image>
					<view style="display: flex; flex-direction: column;">
						<view class="view-black">龙/蛇全同号</view>
						<view class="view-grey">数量:4对</view>
						<view class="view-grey">标签:通货散对</view>
						<view class="view-little-grey">2025-06-01 23:16:15</view>
					</view>
				</view>
				<!-- <image v-if="[53,55,59].includes(53)" class="image-zhang" :src="imageZhangMap[53]" mode="heightFix"></image>
				<image v-if="[50,51,52,53].includes(53)" class="image-left-tou" :src="imageMap[53]" mode="heightFix"></image> -->
				<view v-if="[52].includes(52)" class="text-24-hour">*平台将在72小时内完成藏品的验货与入库流程</view>
			</view>
			<view class="view-mx-box">
				<view class="text-zmx">总明细</view>
				<view class="text-sl">总数量:10对 实际入库数量:8对</view>
				<view class="text-thsl">退回数量:2对</view>
			</view>
			<view class="view-record-box">
				<view class="center-style">
					<image class="image-avatar" src="/static/images/profile.png"></image>
					<view>
						<view class="text-user-name">用户名称9866</view>
						<image class="bussiness-iamge" :src="1===1 ? '/static/images/information/personal.png' : '/static/images/information/enterprise.png'"></image>
					</view>
				</view>
				<view class="title-name" style="margin-top: 20rpx;">
					入库明细
				</view>
				<view class="view-grey-box">
					<view class="between-style">
						<view>标签:</view>
						<view class="text-black">通货散对</view>
					</view>
					<view class="between-style" style="margin-top: 32rpx;">
						<view>总数量:</view>
						<view class="text-black">8对</view>
					</view>
					<view class="between-style text-yellow" style="margin-top: 32rpx;">
						<view>合格数量:</view>
						<view>6对</view>
					</view>
					<view class="between-style text-red" style="margin-top: 32rpx;">
						<view>不合格数量:</view>
						<view>2对</view>
					</view>
					<view class="between-style" style="margin-top: 32rpx;">
						<view>创建时间:</view>
						<view class="text-black">2025-05-21 12:20:20</view>
					</view>
					<view class="between-style" style="margin-top: 32rpx;">
						<view>发货时间:</view>
						<view class="text-black">2025-05-22 12:20:20</view>
					</view>
					<view class="between-style" style="margin-top: 32rpx;">
						<view>订单编号：</view>
						<view class="center-style">
							<view>8123456783828474858&nbsp;|&nbsp;</view>
							<view class="text-black">复制</view>
						</view>
					</view>
				</view>
				<view class="title-name" style="margin-top: 20rpx;">
					已上传图片
				</view>
				<view class="center-style" style="margin-top: 16rpx;">
					<image style="width: 134rpx; height: 134rpx; border-radius: 12rpx; border: 1rpx solid;"></image>
				</view>
				<view class="title-name" style="margin-top: 20rpx;">
					备注
				</view>
				<view class="text-bznr">
					操作人员填写的内容
				</view>
			</view>
			<view class="view-record-box">
				<view class="between-style">
					<view class="title-name">
						退货明细
					</view>
					<view class="text-zdqs">用户自动签收</view>
				</view>
				<view class="view-grey-box">
					<view class="center-style">
						<view>标签:</view>
						<view class="text-black">通货散对</view>
						<view style="margin-left: 44rpx;">退货数量:</view>
						<view class="text-black">8对</view>
					</view>
					<view class="between-style" style="margin-top: 34rpx;">
						<view>快递单号：</view>
						<view class="center-style">
							<view>8123456783828474858&nbsp;|&nbsp;</view>
							<view class="text-black">复制</view>
						</view>
					</view>
				</view>
				<view class="title-name" style="margin-top: 20rpx;">
					已上传图片
				</view>
				<view class="center-style" style="margin-top: 16rpx;">
					<image style="width: 134rpx; height: 134rpx; border-radius: 12rpx; border: 1rpx solid;"></image>
				</view>
			</view>
			<view class="button-big">
				<button :disabled="false">退货发货</button>
				<view class="text-ts">*工作人员需在72小时内完成全部审核</view>
			</view>
		</view>


		<self-confirm ref="customConfirm" title="同意入库">
			<view class="view-qd-box">
				<view class="view-grey-box">
					<view class="center-style">
						<view class="text-grey">标签:</view>
						<view class="text-black">通货散对</view>
						<view class="text-grey" style="margin-left: 44rpx;">总数量:</view>
						<view class="text-black">8对</view>
					</view>
				</view>
				<view class="text-sfqd">是否确定入库已审核的数据？</view>
			</view>
		</self-confirm>
	</view>
</template>

<script setup>
	import { ref, onMounted } from "vue";
	import { onLoad } from "@dcloudio/uni-app";




	const customConfirm = ref(null)


	const backClick = () => {
		uni.navigateBack({ delta: 1 })
	}

	onMounted(() => {
		// popAuditRef.value.open();
		// popRejectRef.value.open();
		// popFahuoRef.value.open();

		// customConfirm.value.open();
	})
</script>

<style scoped lang="scss">
	.center-style {
		display: flex;
		align-items: center;
		// justify-content: center;
	}

	.shu-center-style {
		display: flex;
		flex-direction: column;
		align-items: center;
	}

	.between-style {
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	.view-detail {
		width: 100vw;
		height: 100vh;
		display: flex;
		flex-direction: column;
		background: #F8F8F8;
		font-family: PingFangSC, PingFang SC;

		.view-head {
			width: 100vw;
			height: 206rpx;
			background: #0F6EFF;

			.view-tou {
				display: flex;
				align-items: center;
				justify-content: center;
				position: relative;
				// height: 50rpx;
				margin-top: 116rpx;
				padding: 0 28rpx;
				position: relative;

				.image-back {
					width: 48rpx;
					height: 48rpx;
					position: absolute;
					left: 16rpx;
				}

				.view-tou-name {
					font-weight: 400;
					font-size: 34rpx;
					color: #FFFFFF;
					line-height: 34rpx;
				}
			}
		}

		.view-body {
			flex: 1;
			display: flex;
			flex-direction: column;
			padding: 0 28rpx;
			overflow-y: auto;

			.view-record-box {
				background: #FFFFFF;
				box-shadow: 0rpx 0rpx 8rpx 0rpx rgba(44, 46, 59, 0.05);
				border-radius: 12rpx;
				padding: 28rpx 20rpx;
				margin-top: 20rpx;
				position: relative;

				.image-ls {
					width: 160rpx;
					height: 160rpx;
					border-radius: 12rpx;
					// border: 1rpx solid;
					margin-right: 16rpx;
				}

				.view-black {
					font-weight: 600;
					font-size: 30rpx;
					color: #2C2E3A;
					line-height: 30rpx;
				}

				.view-grey {
					font-weight: 400;
					font-size: 26rpx;
					color: #656565;
					line-height: 26rpx;
					margin-top: 18rpx;
				}

				.view-little-grey {
					font-weight: 400;
					font-size: 24rpx;
					color: #ABABAB;
					line-height: 24rpx;
					margin-top: 16rpx;
				}

				.text-24-hour {
					font-weight: 400;
					font-size: 24rpx;
					color: #BF7D2B;
					line-height: 24rpx;
					margin-top: 20rpx;
				}

				.text-cs {
					font-weight: 400;
					font-size: 26rpx;
					color: #FF5500;
					line-height: 26rpx;
					margin-top: 20rpx;
				}

				.image-zhang {
					height: 120rpx;
					position: absolute;
					right: 20rpx;
					top: 32rpx;
				}

				.image-left-tou {
					height: 48rpx;
					position: absolute;
					left: 0;
					top: 0;
				}


				.image-avatar {
					width: 88rpx;
					height: 88rpx;
					margin-right: 8rpx;
				}

				.text-user-name {
					font-weight: 500;
					font-size: 28rpx;
					color: #2C2E3A;
					line-height: 28rpx;
				}

				.bussiness-iamge {
					width: 72rpx;
					height: 34rpx;
					margin-top: 10rpx;
				}

				.title-name {
					font-weight: 500;
					font-size: 26rpx;
					color: #2C2E3A;
					line-height: 26rpx;
				}

				.text-zdqs {
					font-weight: 500;
					font-size: 26rpx;
					color: #BF7D2B;
					line-height: 26rpx;
				}

				.text-bznr {
					font-weight: 400;
					font-size: 28rpx;
					color: #BF7D2B;
					line-height: 28rpx;
					margin-top: 16rpx;
				}

				.view-grey-box {
					margin-top: 16rpx;
					padding: 28rpx 16rpx 30rpx;
					background: #F8F8F8;
					border-radius: 12rpx;
					font-weight: 400;
					font-size: 24rpx;
					color: #ABABAB;
					line-height: 24rpx;

					.text-black {
						font-weight: 400;
						font-size: 26rpx;
						color: #2C2E3A;
						line-height: 26rpx;
					}

					.text-yellow {
						font-weight: 400;
						font-size: 24rpx;
						color: #BF7D2B;
						line-height: 24rpx;
					}

					.text-red {
						font-weight: 400;
						font-size: 24rpx;
						color: #FF5500;
						line-height: 24rpx;
					}
				}
			}

			.view-mx-box {
				margin-top: 20rpx;
				padding: 28rpx 20rpx 36rpx;
				background: #FFF3E1;
				box-shadow: 0rpx 0rpx 8rpx 0rpx rgba(44, 46, 59, 0.05);

				.text-zmx {
					font-weight: 600;
					font-size: 26rpx;
					color: #BF7D2B;
					line-height: 26rpx;
				}

				.text-sl {
					font-weight: 400;
					font-size: 28rpx;
					color: #BF7D2B;
					line-height: 28rpx;
					margin-top: 22rpx;
				}

				.text-thsl {
					font-weight: 400;
					font-size: 28rpx;
					color: #FF5500;
					line-height: 28rpx;
					margin-top: 20rpx;
				}
			}

			.button-big {
				margin: 44rpx 0;
				display: flex;
				flex-direction: column;
				align-items: center;

				button {
					width: 628rpx;
					height: 90rpx;
					background: #0F6EFF;
					border-radius: 42rpx;
					margin: 0;
					font-family: PingFangSC, PingFang SC;
					font-weight: 600;
					font-size: 32rpx;
					color: #FFFFFF;
					line-height: 32rpx;
					display: flex;
					align-items: center;
					justify-content: center;

					&:after {
						display: none;
					}
				}

				::v-deep {
					uni-button[disabled] {
						opacity: 0.3;
					}
				}

				.text-ts {
					font-weight: 400;
					font-size: 24rpx;
					color: #BF7D2B;
					line-height: 24rpx;
					margin-top: 16rpx;
				}
			}


		}

		.view-qd-box {
			.view-grey-box {
				padding: 28rpx 16rpx 30rpx;
				background: #F8F8F8;
				border-radius: 12rpx;

				.text-grey {
					font-weight: 400;
					font-size: 24rpx;
					color: #ABABAB;
					line-height: 24rpx;
				}

				.text-black {
					font-weight: 400;
					font-size: 26rpx;
					color: #2C2E3A;
					line-height: 26rpx;
				}

			}

			.text-sfqd {
				font-weight: 600;
				font-size: 30rpx;
				color: #2C2E3A;
				line-height: 30rpx;
				margin-top: 36rpx;
			}
		}
	}
</style>