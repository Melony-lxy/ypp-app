<template>
	<view class="view-purchase">
		<uni-popup ref="purchaseRef" type="bottom" @change="changePop" :safe-area="false">
			<view class="view-purchase-pop">
				<view class="view-head">
					<view class="center-style" style="height: 40rpx; margin: 18rpx 0 0 28rpx;">
						<image class="image-logo" src="/static/logo/mipmap-hdpi/1024-1024.png"></image>
						<text class="text-js">寄售/</text>
						<text class="text-slg">&nbsp;省时.省力.安心购</text>
					</view>
					<image class="image-close" @click="purchaseRef.close()" src="/static/images/head/close_grey.png"></image>
					<image class="image-jianbian" src="/static/images/consignmentWarehouse/jianbian_tou.png"></image>
				</view>
				<view class="view-body">
					<view class="text-fbqg">发布寄售求购</view>
					<view class="view-cpmc">藏品名称 {{props.productName}}</view>
					<view class="view-sp-box">
						<view class="view-tou-name">发布求购冠号详情</view>
						<view class="between-style style-line" style="margin-top: 28rpx;">
							<view>标签</view>
							<view class="text-grey">{{props.tagName}}</view>
						</view>
						<view class="between-style style-line">
							<view>单位</view>
							<view class="text-grey">{{objBody.unit}}</view>
						</view>
						<view class="between-style style-line">
							<view>求购数量</view>
							<view class="center-style">
								<input :disabled="true" style="#2C2E3A" v-model.number="objBody.identifyQuantity" type="digit" placeholder="请输入数量" @input="handleQuantityInput" />
								<view class="text-grey" v-if="objBody.identifyQuantity>0">{{objBody.unit}}</view>
							</view>
						</view>
						<view class="between-style style-line">
							<view>最小求购数量</view>
							<view class="center-style">
								<input style="color:#2C2E3A" :disabled="true" v-model.number="objBody.minimumConfirmationQuantity" type="digit" placeholder="请输入数量" @input="handleMinQuantityInput" />
								<view class="text-grey" v-if="objBody.minimumConfirmationQuantity>0">{{objBody.unit}}</view>
							</view>
						</view>
						<view class="between-style style-line">
							<view>单价</view>
							<view class="center-style">
								<input :disabled="Boolean(props.transactionUnitPrice)" v-model.number="objBody.transactionUnitPrice" style="color: #FF5500;" type="digit" placeholder="请输入" />
								<view class="text-grey" v-if="objBody.transactionUnitPrice>0">¥/{{objBody.unit}}</view>
							</view>
						</view>
						<view class="between-style" style="margin-top: 34rpx;">
							<view>求购总价</view>
							<view v-if="objBody.totalSellingPrice&&objBody.totalSellingPrice>0" class="text-red">¥{{ objBody.totalSellingPrice}}</view>
							<view v-else class="text-red">--</view>
						</view>
						<view class="center-style" style="margin-top: 36rpx;" @click="handlePrivacy(5, '保证金说明')">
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
							<view>保证金总金额<text style="color: #FF5500;">{{objBody.tradingMarginAmount}}</text>元</view>
							<view class="text-grey">(总价金额*保证金档数)</view>
						</view>
						<view class="center-style" style=" margin-top: 32rpx;">
							<image class="image-duihao" @click="objBody.agreeMarginRules=!objBody.agreeMarginRules" :src="objBody.agreeMarginRules?'/static/images/login/xieyi_.png' : '/static/images/login/xieyi_unselect.png'" mode="widthFix"></image>
							<view class="text-tybzj">同意保证金规则</view>
						</view>
					</view>
					<view class="view-sp-box">
						<view class="view-tou-name">其他</view>
						<view class="center-style" style="margin-top: 24rpx;">
							<view style="margin-right: 28rpx;">有效期</view>
							<view :class="validityType==0?'validity-select':'validity-no-select'" style="margin-right: 40rpx;" @click="checkValidityType(0)">当天有效</view>
							<view :class="validityType==1?'validity-select':'validity-no-select'" @click="checkValidityType(1)">指定时间前有效</view>
						</view>
						<view class="between-style" style="margin-top: 46rpx;" v-if="validityType==1">
							<view class="center-style">
								<view>时间</view>
								<view class="text-grey">(最长5天)</view>
							</view>
							<view class="center-style">
								<input style="#2C2E3A" v-model.number="objBody.validityPeriod" type="digit" placeholder="请输入天数" />
								<image src="/static/images/mine/extend-light-grey.png" style="width: 12rpx; height: 20rpx; margin-left: 8rpx;"></image>
							</view>
						</view>
					</view>
					<view class="center-style" style=" margin-top: 32rpx;">
						<image class="image-duihao" @click="objBody.agreeDeal=!objBody.agreeDeal" :src="objBody.agreeDeal?'/static/images/login/xieyi_.png' : '/static/images/login/xieyi_unselect.png'" mode="widthFix"></image>
						<view class="gou-grey">同意</view>
						<view class="gou-yellow" @click="handlePrivacy(4, '艺品品双方买卖协议')">《艺品品双方买卖协议》</view>
					</view>
					<label class="label-fb" @click="clickCheckLogin">发布</label>
				</view>
			</view>
		</uni-popup>
		<confirmPassword v-if="ifPassword" @close="ifPassword=false" @callSuccess="clickPublish" />
	</view>
</template>

<script setup>
	import { ref, computed, onMounted, watchEffect } from 'vue';
	import { onLoad, onUnload } from "@dcloudio/uni-app";
	import { consignPurchasePublish } from '@/api/publish/publish.js';
	import config from '@/config.js';
	const globalConfig = ref(config);
	const purchaseRef = ref(null);
	const progressList = ref([10])
	const validityType = ref(0);

	const ifAntiShake = ref(false);
	const ifAntiShakeLogin = ref(false);

	const ifPassword = ref(false);

	const objBody = ref({
		consignCategoryId: 0,
		productCategoryId: '',
		productCategoryType: 'grailConsignPurchase',
		consecutiveType: 0,
		tagName: '',
		unit: '',
		imageUrl: '',
		transactionUnitPrice: null,
		identifyQuantity: null,
		minimumConfirmationQuantity: 1,
		totalSellingPrice: null,
		needTradeMargin: true,
		agreeDeal: false, //同意买卖协议
		tradingMarginRatio: 0.1,
		tradingMarginAmount: 0,
		validityPeriodUnit: 1, //代表天
		validityPeriod: '0', //代表多少天
		agreeMarginRules: false //同意保证金规则
	});

	watchEffect(() => {
		objBody.value.totalSellingPrice = (objBody.value.transactionUnitPrice * objBody.value.identifyQuantity).toFixed(2)
	})
	watchEffect(() => {
		objBody.value.tradingMarginAmount = (objBody.value.transactionUnitPrice * objBody.value.identifyQuantity * objBody.value.tradingMarginRatio).toFixed(2)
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
		productCategoryId: {
			type: String,
			default: '',
		},
		tagName: {
			type: String,
			default: '',
		},
		productName: {
			type: String,
			default: '',
		},
		unit: {
			type: String,
			default: '',
		},
		identifyQuantity: {
			type: Number,
			default: 0,
		},
		transactionUnitPrice: {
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

	const checkValidityType = (type) => {
		if (validityType.value == type) return
		validityType.value = type
		if (type == 0) {
			objBody.value.validityPeriod = '0'
		} else if (type == 1) {
			objBody.value.validityPeriod = ''
		}
	}

	const clickCheckLogin = () => {
		try {
			if (ifAntiShakeLogin.value) {
				return;
			}
			const { transactionUnitPrice, identifyQuantity, minimumConfirmationQuantity, agreeMarginRules, agreeDeal } = objBody.value;
			// 验证单价
			if (!transactionUnitPrice || transactionUnitPrice <= 0) {
				uni.showToast({ title: '请输入有效单价', icon: 'none' });
				return;
			}

			// 验证数量
			if (!identifyQuantity || identifyQuantity <= 0) {
				uni.showToast({ title: '请输入有效数量', icon: 'none' });
				return;
			}

			// 验证最小求购数量
			if (!minimumConfirmationQuantity || minimumConfirmationQuantity <= 0) {
				uni.showToast({ title: '请输入有效最小求购数量', icon: 'none' });
				return;
			}

			if (minimumConfirmationQuantity > identifyQuantity) {
				uni.showToast({ title: '最小求购数量不能大于求购数量', icon: 'none' });
				return;
			}

			// 验证保证金规则
			if (!agreeMarginRules) {
				uni.showToast({ title: '请同意保证金规则', icon: 'none' });
				return;
			}

			// 验证协议同意
			if (!agreeDeal) {
				uni.showToast({ title: '请同意买卖协议', icon: 'none' });
				return;
			}

			// 验证有效期
			if (validityType.value == 1) {
				const validityPeriod = Number(objBody.value.validityPeriod);
				if (!objBody.value.validityPeriod || validityPeriod < 0 || validityPeriod > 5) {
					uni.showToast({ title: '有效期天数必须在0-5天之间', icon: 'none' });
					return;
				}
			}
			ifPassword.value = true;
		} catch (error) {
			console.error('发布失败:', error);
		} finally {
			ifAntiShakeLogin.value = false;
		}
	}


	const clickPublish = async () => {


		try {
			// 防抖处理
			if (ifAntiShake.value) return;
			ifAntiShake.value = true;
			// 显示加载状态
			uni.showLoading({ title: '发布中...' });

			// 调用发布接口
			const res = await consignPurchasePublish(objBody.value);
			console.log("res: " + JSON.stringify(res));

			// 关闭弹窗
			purchaseRef.value.close();

			// 跳转确认页面
			uni.redirectTo({
				url: `/pages/publish/goodsDetail/grailConfirm?id=${res.data.publishOrderId}`
			});

		} catch (error) {
			// 隐藏加载状态
			uni.hideLoading();
			console.error('发布失败:', error);
		} finally {
			uni.hideLoading();
			// 重置防抖状态
			ifAntiShake.value = false;
		}
	}

	const handlePrivacy = (index, title) => {
		let site = globalConfig.value.appInfo.agreements[index]
		uni.navigateTo({
			url: `/pages/common/webview/index?title=${title}&url=${site.url}`
		})
	}

	const handleQuantityInput = (e) => {
		let value = e.detail.value
		value = value.replace(/[^\d]/g, '')
		objBody.value.identifyQuantity = value
		// objBody.value.minimumConfirmationQuantity = value
	}
	const handleMinQuantityInput = (e) => {
		let value = e.detail.value
		value = value.replace(/[^\d]/g, '')
		objBody.value.minimumConfirmationQuantity = value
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
		objBody.value.identifyQuantity = props.identifyQuantity;
		objBody.value.transactionUnitPrice = props.transactionUnitPrice;


		console.log(' props.transactionUnitPrice: ', Boolean(props.transactionUnitPrice));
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
			height: 90vh;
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
				height: 110rpx;
				display: flex;
				border-radius: 20rpx 20rpx 0rpx 0rpx;
				background: linear-gradient(90deg, rgba(87, 91, 110, 0.8) 0%, rgba(44, 46, 58, 1) 100%);

				.image-logo {
					width: 40rpx;
					height: 40rpx;
					border-radius: 10rpx;
					margin-right: 10rpx;
				}

				.text-js {
					font-weight: 300;
					font-size: 26rpx;
					color: #FFC400;
					line-height: 26rpx;
				}

				.text-slg {
					font-weight: 300;
					font-size: 26rpx;
					color: #FFFFFF;
					line-height: 26rpx;
				}

				.image-close {
					width: 30rpx;
					height: 30rpx;
					position: absolute;
					right: 30rpx;
					top: 24rpx;
				}

				.image-jianbian {
					width: 352rpx;
					height: 110rpx;
					position: absolute;
					left: 0;
					top: 0;
				}
			}

			.view-body {
				flex: 1;
				// border: 1rpx solid;
				width: 100vw;
				overflow-y: auto;
				padding: 0 28rpx;
				margin-top: -24rpx;
				border-radius: 12rpx 12rpx 0rpx 0rpx;
				overflow-x: hidden;
				position: relative;
				background: #F8F8F8;

				.text-fbqg {
					font-weight: 600;
					font-size: 32rpx;
					color: #2C2E3A;
					line-height: 32rpx;
					margin-top: 24rpx;
					margin-bottom: 20rpx;
				}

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

					.text-jsbzjsm {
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

					.validity-no-select {
						padding: 12rpx 14rpx;
						background: #F8F8F8;
						border-radius: 12rpx;
						font-weight: 400;
						font-size: 26rpx;
						color: #2C2E3A;
						line-height: 26rpx;
						display: flex;
						align-items: center;
						justify-content: center;
						flex-grow: 0;
						flex-shrink: 0;
					}

					.validity-select {
						padding: 12rpx 14rpx;
						background: #FFF0DC;
						border-radius: 12rpx;
						font-weight: 600;
						font-size: 26rpx;
						color: #BF7D2B;
						line-height: 26rpx;
						display: flex;
						align-items: center;
						justify-content: center;
						flex-grow: 0;
						flex-shrink: 0;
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
					background: #FF5500;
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