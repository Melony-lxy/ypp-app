<template>
	<view class="view-purchase">
		<uni-popup ref="purchaseRef" type="bottom" @change="changePop" :safe-area="false">
			<view class="view-purchase-pop">
				<view class="view-head">
					<view class="text-fbqg">发布寄售出售</view>
					<image class="image-close" @click="purchaseRef.close()" src="/static/images/head/close_grey.png"></image>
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
							<view class="text-grey">{{objBody.unit}}</view>
						</view>
						<view class="between-style style-line">
							<view class="center-style">
								<view>出售数量</view>
								<view class="text-grey">&nbsp;库内剩余:{{props.inventoryCount}}{{objBody.unit}}</view>
							</view>
							<view class="center-style">
								<input style="color:#2C2E3A" v-model.number="objBody.identifyQuantity" type="digit" placeholder="请输入数量" />
								<view class="view-bu0" v-if="props.consecutiveType==2&&objBody.identifyQuantity>0">0</view>
								<view class="text-grey">{{objBody.unit}}</view>
							</view>
						</view>
						<view class="between-style style-line">
							<view>最小出售数量</view>
							<view class="center-style">
								<input style="color:#2C2E3A" v-model.number="objBody.minimumConfirmationQuantity" type="digit" placeholder="请输入数量" />
								<view class="view-bu0" v-if="props.consecutiveType==2&&objBody.minimumConfirmationQuantity>0">0</view>
								<view class="text-grey">{{objBody.unit}}</view>
							</view>
						</view>
						<view class="between-style style-line">
							<view>单价</view>
							<view class="center-style">
								<input style="color: #FF5500;" v-model.number="objBody.transactionUnitPrice" type="digit" placeholder="请输入" />
								<view class="text-grey">¥/{{objBody.unit}}</view>
							</view>
						</view>
						<view class="between-style" style="margin-top: 34rpx; margin-bottom: 222rpx;">
							<view>总价值</view>
							<view v-if="objBody.totalSellingPrice&&objBody.totalSellingPrice>0" class="text-red">¥{{ objBody.totalSellingPrice}}</view>
							<view v-else class="text-red">--</view>
						</view>
					</view>
					<view class="center-style" style=" margin-top: 32rpx;">
						<image class="image-duihao" @click="objBody.agreeDeal=!objBody.agreeDeal" :src="objBody.agreeDeal?'/static/images/login/xieyi_.png' : '/static/images/login/xieyi_unselect.png'" mode="widthFix"></image>
						<view class="gou-grey">同意</view>
						<view class="gou-yellow" @click="handlePrivacy(4, '艺品品双方买卖协议')">《艺品品双方买卖协议》</view>
					</view>
					<label class="label-fb" @click="clickPublish">发布</label>
				</view>
			</view>
		</uni-popup>
	</view>
</template>

<script setup>
	import { ref, computed, onMounted, watchEffect } from 'vue';
	import { onLoad, onUnload } from "@dcloudio/uni-app";
	import { consignSalePublish } from '@/api/publish/publish.js';
	import config from '@/config.js';
	const globalConfig = ref(config);

	const purchaseRef = ref(null);

	const objBody = ref({
		consignCategoryId: 0,
		productCategoryId: '',
		productCategoryType: 'grailConsignSale',
		consecutiveType: 0,
		tagName: '',
		unit: '',
		imageUrl: '',
		transactionUnitPrice: null,
		identifyQuantity: null,
		minimumConfirmationQuantity: null,
		totalSellingPrice: null,
		agreeDeal: false, //同意买卖协议
	});

	watchEffect(() => {
		objBody.value.totalSellingPrice = (objBody.value.transactionUnitPrice * objBody.value.identifyQuantity).toFixed(2)
	})


	const props = defineProps({
		consecutiveType: {
			type: Number,
			default: 0
		},
		consignCategoryId: {
			type: Number,
			default: 0
		},
		inventoryCount: {
			type: Number,
			default: 0
		},
		productCategoryId: {
			type: String,
			default: '',
		},
		tagName: {
			type: String,
			default: '',
		},
		unit: {
			type: String,
			default: '',
		}
	});
	const emit = defineEmits(['close']);

	const changePop = (e) => {
		if (!e.show) {
			emit('close');
		}
	}

	const clickPublish = () => {
		console.log("objBody.value: " + JSON.stringify(objBody.value));
		const { transactionUnitPrice, identifyQuantity, minimumConfirmationQuantity, agreeDeal } = objBody.value;

		if (!transactionUnitPrice || transactionUnitPrice <= 0) {
			uni.showToast({ title: '请输入有效单价', icon: 'none' });
			return
		}
		if (!identifyQuantity || identifyQuantity <= 0) {
			uni.showToast({ title: '请输入有效数量', icon: 'none' });
			return
		}
		if (identifyQuantity > props.inventoryCount) {
			uni.showToast({ title: '出售数量不能大于库内剩余数量', icon: 'none' });
			return
		}
		if (!minimumConfirmationQuantity || minimumConfirmationQuantity <= 0) {
			uni.showToast({ title: '请输入有效最小出售数量', icon: 'none' });
			return
		}
		if (minimumConfirmationQuantity > identifyQuantity) {
			uni.showToast({ title: '最小出售数量不能大于出售数量', icon: 'none' });
			return
		}
		if (!agreeDeal) {
			uni.showToast({ title: '请同意买卖协议', icon: 'none' });
			return
		}
		consignSalePublish(objBody.value).then(res => {
			console.log("res: " + JSON.stringify(res));
			uni.redirectTo({
				url: '/pages/consignmentWarehouse/successPage/successPage?jumpType=3'
			})
			purchaseRef.value.close();
		})
	}

	const handlePrivacy = (index, title) => {
		let site = globalConfig.value.appInfo.agreements[index]
		uni.navigateTo({
			url: `/pages/common/webview/index?title=${title}&url=${site.url}`
		})
	}

	onMounted(() => {
		purchaseRef.value.open();
	})

	onLoad(() => {
		objBody.value.consecutiveType = props.consecutiveType;
		objBody.value.consignCategoryId = props.consignCategoryId;
		objBody.value.productCategoryId = props.productCategoryId;
		objBody.value.tagName = props.tagName;
		objBody.value.unit = props.unit;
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


					.text-xybzj {
						width: 158rpx;
						height: 50rpx;
						margin-top: 24rpx;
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
					
					.view-bu0{
						font-weight: 600;
						font-size: 28rpx;
						color: #2C2E3A;
						line-height: 28rpx;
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

				}

				.image-duihao {
					width: 28rpx;
					height: 28rpx;
					margin-right: 10rpx;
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