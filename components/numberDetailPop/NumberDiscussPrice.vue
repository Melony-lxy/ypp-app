<template>
	<view>
		<uni-popup ref="popNumberDetail" type="bottom" @change="changePop">
			<view class="pop-number-detail">
				<view class="view-pop-head">
					<text class="text-title">配号</text>
					<image class="image-cha" @click="closePopNumberDetail" src="/static/images/head/close_grey.png" />
				</view>
				<view class="view-second-box">
					<text class="text-gh">冠号:J012345608</text>
					<image class="image-money" src="/static/components/numberDiscuss/green_money.png"></image>
					<view class="view-second-little-wai">
						<view class="view-second-little">
							<text class="text-ckjg-zhi">¥19900.00</text>
							<text class="text-ckjg">参考价格</text>
							<text class="text-ghbq">冠号标签</text>
							<view class="view-tag-box">
								<text class="text-tag">带4</text>
								<text class="text-tag">尾3</text>
								<text class="text-tag">全小号</text>
								<text class="text-tag">龙四带4(不含8)</text>
								<text class="text-tag">金马王(仅05689)</text>
							</view>
						</view>
					</view>
				</view>
				<view class="view-tishi">
					<image class="image-jian" src="../../static/components/numberDiscuss/jian_ba.png"></image>
					{{ifDan?'匹配到该用户标百数组内的所有标十':'检测到该号码同时存在于3个用户且匹配到标十数组内的所有散钞'}}
				</view>
				<view class="view-list"></view>
				<view class="view-button">
					<view class="view-unselect"></view>
					<text class="text-quanxuan">全选用户</text>
					<label class="label-qqrspxx">去确认商品信息</label>
				</view>
			</view>
		</uni-popup>



	</view>
</template>

<script setup>
	import {
		ref,
		computed,
		onMounted,
	} from 'vue';
	import {
		onLoad,
	} from "@dcloudio/uni-app";
	import {
		getNumDetail,
		updateRate,
		addRemark
	} from '@/api/product/productTemp.js';


	const popNumberDetail = ref(null);
	const ifDan = ref(true);


	const props = defineProps({
		crownType: {
			type: String,
			default: '1',
		},
		numberFirst: {
			type: String,
			default: '',
		},
		numberLast: {
			type: String,
			default: '',
		},
		ifBeizhu: {
			type: Boolean,
			default: false,
		},
		ifYijia: {
			type: Boolean,
			default: false,
		}
	});
	const emit = defineEmits(['close']);


	// 格式化数字，保留两位小数
	const formatLittleNumber = (num) => {
		return num.toFixed(2);
	};

	const openPopNumberDetail = () => {
		popNumberDetail.value.open();
	};
	const closePopNumberDetail = () => {
		popNumberDetail.value.close()
	}
	const changePop = (e) => {
		if (!e.show) {
			emit('close');
		}
	}






	onLoad(() => {


	});
	onMounted(() => {
		openPopNumberDetail();
		// openRemark();
	});
</script>

<style scoped lang="scss">
	.pop-number-detail {
		width: 750rpx;
		height: 90vh;
		background: #FFFFFF;
		border-radius: 20rpx 20rpx 0rpx 0rpx;
		display: flex;
		flex-direction: column;
		// position: relative;
		font-family: PingFangSC, PingFang SC;

		.view-pop-head {
			width: 750rpx;
			flex: 0 0 96rpx;
			display: flex;
			align-items: center;

			.text-title {
				font-family: PingFangSC, PingFang SC;
				font-weight: 600;
				font-size: 32rpx;
				color: #656565;
				line-height: 32rpx;
				margin-left: 320rpx;
			}

			.image-cha {
				width: 30rpx;
				height: 30rpx;
				margin-left: 300rpx;
				// background: #ABABAB;
				// border: 1rpx solid #ABABAB;
			}
		}

		.view-second-box {
			position: relative;
			width: 694rpx;
			margin-left: 28rpx;
			// background: rgba(255, 255, 255, 0);
			background-image: url('/static/components/numberDiscuss/yellow_head.png');
			background-size: 100% 100%;
			background-repeat: no-repeat;
			/* 不平铺背景 */
			background-position: top center;
			border-radius: 12rpx;

			// border: 1rpx solid;
			.text-gh {
				display: block;
				font-weight: 600;
				font-size: 32rpx;
				color: #FFFFFF;
				line-height: 32rpx;
				margin-left: 20rpx;
				margin-top: 20rpx;
			}

			.image-money {
				width: 85rpx;
				height: 76rpx;
				position: absolute;
				right: 40rpx;
				top: 8rpx;
			}

			.view-second-little-wai {
				width: 686rpx;
				background: rgba(255, 255, 255, 1);
				border-radius: 12rpx;
				margin-left: 4rpx;
				margin-top: 20rpx;
				margin-bottom: 4rpx;

				.view-second-little {
					width: 686rpx;
					background: linear-gradient(180deg, rgba(249, 225, 136, 0.3) 0%, #FFFFFF 100%);
					padding-top: 32rpx;
					padding-bottom: 32rpx;

					.text-ckjg-zhi {
						font-weight: 600;
						font-size: 34rpx;
						color: #FF5500;
						line-height: 24rpx;
						margin-left: 20rpx;
					}

					.text-ckjg {
						font-weight: 400;
						font-size: 24rpx;
						color: #ABABAB;
						line-height: 24rpx;
						margin-left: 10rpx;
					}

					.text-ghbq {
						font-weight: 400;
						font-size: 24rpx;
						color: #ABABAB;
						line-height: 24rpx;
						display: block;
						margin-left: 20rpx;
						margin-top: 32rpx;
					}

					.view-tag-box {
						width: 646rpx;
						display: flex;
						flex-wrap: wrap;
						flex-direction: row;

						.text-tag {
							font-weight: 400;
							font-size: 26rpx;
							color: #2C2E3A;
							line-height: 26rpx;
							margin-left: 20rpx;
							margin-top: 20rpx;

							background: #F8F8F8;
							border-radius: 12rpx;
							padding: 12rpx 14rpx;
						}
					}

				}
			}


		}

		.view-tishi {
			width: 694rpx;
			// height: 80rpx;
			font-weight: 600;
			font-size: 28rpx;
			color: #804E29;
			line-height: 40rpx;
			margin-left: 28rpx;
			margin-top: 16rpx;

			.image-jian {
				width: 27rpx;
				height: 27rpx;
			}
		}

		.view-list {
			flex: 1;
			border: 1rpx dashed;
		}

		.view-button {
			width: 750rpx;
			height: 176rpx;
			background: #FFFFFF;
			border: 1rpx solid;
			box-shadow: 0rpx -1rpx 0rpx 0rpx #EBEBEB;
			display: flex;
			align-items: center;

			.view-unselect {
				width: 32rpx;
				height: 32rpx;
				border: 2rpx solid #C2C2C2;
				border-radius: 100%;
				margin-left: 28rpx;
			}

			.text-quanxuan {
				font-weight: 500;
				font-size: 28rpx;
				color: #161C1F;
				line-height: 28rpx;
				margin-left: 10rpx;
			}

			.label-qqrspxx {
				font-weight: 600;
				font-size: 30rpx;
				color: #FFFFFF;
				line-height: 30rpx;
				width: 370rpx;
				height: 90rpx;
				background: #FFC400;
				border-radius: 52rpx;
				display: flex;
				align-items: center;
				justify-content: center;
				margin-left: 8rpx;
			}
		}


	}
</style>