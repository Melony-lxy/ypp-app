<template>
	<view>
		<uni-popup ref="popZhifu" type="bottom" @change="changePop" :safe-area="false">
			<view class="pop-zhifu-class">
				<view class="view-pop-head">
					<text class="text-tjshdz">支付</text>
					<image class="image-close" @click="clickClosePop" src="/static/images/head/close_grey.png"></image>
				</view>
				<text class="text-price2">¥{{price}}</text>
				<view class="view-pay-hang">
					<text class="text-xzzffs">选择支付方式</text>
				</view>
				<view class="view-pay-hang" @click="clickSelectPayType(0)" v-if="supportWechat=='Y'">
					<view class="view-pat-left">
						<image class="image-zhifu-biao" src="/static/images/pay/weixin_pay.png"></image>
						<text class="text-zhifu-zi">微信支付</text>
					</view>
					<image v-if="payType==0" class="image-select" src="/static/images/pay/dui_select.png"></image>
					<image v-else class="image-select" src="/static/images/pay/yuan_unselect.png"></image>
				</view>
				<view class="view-pay-hang" @click="clickSelectPayType(1)" v-if="supportAliPay=='Y'">
					<view class="view-pat-left">
						<image class="image-zhifu-biao" src="/static/images/pay/ali_pay.png"></image>
						<text class="text-zhifu-zi">支付宝支付</text>
					</view>
					<image v-if="payType==1" class="image-select" src="/static/images/pay/dui_select.png"></image>
					<image v-else class="image-select" src="/static/images/pay/yuan_unselect.png"></image>
				</view>
				<button class="btn-submit" :loading="isLoading" :disabled="isLoading" @click="goPay">立即支付</button>
			</view>
		</uni-popup>

		<uni-popup ref="popConfirmZhifu" type="center" @change="changeConfirm">
			<view class="view-popup-confirm-zhifu">
				<text class="text-qrjsyj">支付确认</text>
				<view class="view-yijia-chang">请完成支付，如果您已支付成功，请点击“我已支付”。</view>
				<view class="view-operation">
					<text class="text-qx" @click="clickQx">重新支付</text>
					<text class="text-qd" @click="clickWyzf">我已支付</text>
				</view>
			</view>
			<view class="view-pay-box" v-if="qrCodeUrl">
				<image :src="qrCodeUrl"></image>
			</view>
		</uni-popup>
	</view>

</template>

<script setup>
	import { ref, onMounted } from 'vue';
	import { onLoad, onShow } from "@dcloudio/uni-app";
	import { payScan, getPayChannelConfig, grailAccessMarginPaymentPage, accessMarginPaymentPage, payWarehouseOrderAmount } from '@/api/pay/pay.js';
	import { getToken } from '@/utils/auth';
	import QRCode from 'qrcode-generator';
	const selectType = ref(0);
	const popZhifu = ref(null);
	const popConfirmZhifu = ref(null);
	const payType = ref(null);
	const supportWechat = ref('N');
	const supportAliPay = ref('N');
	const isLoading = ref(false);
	const qrCodeUrl = ref('');

	const ifShowConfirm = ref(false);
	const isConfirmVisible = ref(false);

	const props = defineProps({
		type: {
			type: Number,
			default: 0
		},
		orderCode: {
			type: String,
			default: '',
		},
		jumpUrlParams: {
			type: String,
			default: '',
		},
		price: {
			type: Number,
			default: 0,
		},
		orderPageStatus: { // 1: 我买到了 2:我卖出的 8:大盘出售 16:大盘求购 9:寄售仓库出售  11:寄售仓库我买到的  12:寄售仓库我卖出的 13:寄售仓库订单详情
			type: Number,
			default: 1
		}
	});
	const emit = defineEmits(['close']);

	const clickBack = () => {
		uni.navigateBack({
			delta: 1
		});
	};
	const clickSelectPayType = (type) => {
		payType.value = type;
	};
	const clickSelect = (typeVo) => {
		selectType.value = typeVo;
	};
	const clickClosePop = () => {
		popZhifu.value.close();
	};
	const clickQx = () => {
		popConfirmZhifu.value.close();
	};
	const clickWyzf = () => {
		// const url = (props.orderPageStatus == 2) ? '/pages/order/mySold/index' : '/pages/order/myBought/index'
		// const url = (props.orderPageStatus == 2) ? '/pages/order/mySold/index' : '/pages/order/myBought/index'
		const _map = {
			1: '/pages/order/myBought/index',
			2: '/pages/order/mySold/index',
			8: '/pages/publish/myPublish/index?tabId=0&tabSecondId=1',
			11: '/pages/consignmentWarehouse/successPage/successPage?jumpType=6',
			12: '/pages/consignmentWarehouse/mySold/mySold',
			13: '/pages/consignmentWarehouse/orderDetail/orderDetail',
			16: '/pages/publish/myPublish/index?tabId=2&tabSecondId=1',
			18: '/pages/consignmentWarehouse/successPage/successPage?jumpType=4',
			801: '/pages/consignmentWarehouse/record/record',

		}
		let url = _map[props.orderPageStatus]
		url += props.jumpUrlParams

		uni.redirectTo({ url })
	};
	const goPay = () => {
		console.log('进来支付了')
		if (payType.value == 0) {
			gotoWeixin();
		} else if (payType.value == 1) {
			gotoZhifubao();
		} else {
			uni.showToast({
				title: '请先选择支付类型',
				icon: "none",
			})
		}
	};
	// const gotoZhifubao = () => {
	// 	console.log('进来支付了')
	// 	const objData = {
	// 		"orderCode": props.orderCode,
	// 		"payType": "ALIPAY"
	// 	};
	// 	payScan(objData).then(res => {
	// 		console.log(JSON.stringify(res))
	// 		console.log(res.data.qr_code_topic)
	// 		let qr_code_topic = res.data.qr_code_topic
	// 		if (uni.getSystemInfoSync().platform == "ios") {
	// 			qr_code_topic = qr_code_topic.replace(/^alipays/, 'alipay');
	// 		}
	// 		plus.runtime.openURL(qr_code_topic, function(error) {
	// 			console.error('打开第三方应用失败: ' + error.message);
	// 		})
	// 		popConfirmZhifu.value.open();
	// 	})
	// };
	const gotoZhifubao = async () => {
		// console.log('进来支付了')
		let objData = {
			// "orderCode": props.orderCode || '',
			"payType": "ALIPAY"
		};

		if (props.type == 2) {
			objData.publishOrderId = props.orderCode
		} else {
			objData.orderCode = props.orderCode
		}
		isLoading.value = true

		const _map = {
			0: payScan,
			1: accessMarginPaymentPage,
			2: grailAccessMarginPaymentPage,
			3: payWarehouseOrderAmount
		}

		const ajaxUrl = _map[props.type]
		const res = await ajaxUrl(objData).catch(() => { isLoading.value = false })
		// const res = (props.type === 1) ? await accessMarginPaymentPage(objData).catch(() => { isLoading.value = false })
		// 							   : await payScan(objData).catch(() => { isLoading.value = false })

		setTimeout(() => {
			isLoading.value = false
		}, 200)
		// console.log(JSON.stringify(res))
		// console.log(res.data.qr_code_topic)
		let qr_code_topic = res.data.qr_code_topic
		let qr_code = res.data.qr_code

		// #ifdef APP-HARMONY || APP-PLUS
		if (uni.getSystemInfoSync().platform == "ios") {
			qr_code_topic = qr_code_topic.replace(/^alipays/, 'alipay');
		}
		plus.runtime.openURL(qr_code_topic, function(error) {
			console.error('打开第三方应用失败: ' + error.message);
		})
		// #endif 

		// #ifdef H5
		generateQRCode(qr_code)
		popConfirmZhifu.value.open();
		// #endif


		ifShowConfirm.value = true;
	};

	const gotoWeixin = () => {
		// console.log('进来支付了')
		const objData = {
			"orderCode": props.orderCode,
			"payType": "WECHAT",
			"token": 'Bearer ' + getToken()
		}

		let payObj = encodeURIComponent(JSON.stringify(objData))
		// console.log(payObj)
		// console.log('Bearer ' + getToken())

		plus.share.getServices(
			(data) => {
				// console.log(JSON.stringify(data))
				let sweixin = null;
				data.forEach(item => {
					if (item.id === "weixin") {
						sweixin = item
					}
				})
				if (sweixin) {
					// 跳转到微信小程序
					sweixin.launchMiniProgram({
						id: "gh_83381fcddd3c", //微信小程序原生id
						path: '/pages/pay/pay?payObj=' + payObj,
						// 可取值：0-正式版； 1-测试版； 2-体验版。默认值为0。
						type: 2, // 微信小程序版本类型，
					});
					popConfirmZhifu.value.open();
				} else {
					uni.showToast({
						title: "请安装微信",
						icon: "none",
					});
				}
			},
			(err) => {
				console.log("跳转失败");
			}
		);

	};

	// 生成二维码
	const generateQRCode = (url) => {
		return new Promise((resolve) => {
			const qr = QRCode(0, 'L');
			qr.addData(url);
			qr.make();
			const qrCodeImageUrl = qr.createDataURL(4);
			qrCodeUrl.value = qrCodeImageUrl;
			resolve();
		});
	};

	const changePop = (e) => {
		if (!e.show) {
			emit('close');
		}
	};
	const changeConfirm = (e) => {
		isConfirmVisible.value = e.show;
	};
	onLoad(() => {
		getPayChannelConfig().then(res => {
			// console.log(JSON.stringify(res))
			supportWechat.value = res.data.supportWechat;
			supportAliPay.value = res.data.supportAliPay;
		})
	});
	onMounted(() => {
		popZhifu.value.open();
	});
	onShow(() => {
		// #ifdef APP-PLUS||APP-HARMONY
		if (ifShowConfirm.value && !isConfirmVisible.value) {
			popConfirmZhifu.value.open();
		}
		// #endif

	});
</script>

<style scoped lang="scss">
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

		.text-price2 {
			display: block;
			font-weight: 600;
			font-size: 52rpx;
			color: #FF5500;
			line-height: 52rpx;
			margin-top: 50rpx;
		}

		.view-pay-hang {
			width: 694rpx;
			height: 40rpx;
			margin-top: 40rpx;
			display: flex;
			flex-direction: row;
			align-items: center;
			justify-content: space-between;

			.text-xzzffs {
				font-weight: 400;
				font-size: 28rpx;
				color: #757C8B;
				line-height: 28rpx;
			}

			.view-pat-left {
				display: flex;
				flex-direction: row;
				align-items: center;

				.image-zhifu-biao {
					width: 40rpx;
					height: 40rpx;

				}

				.text-zhifu-zi {
					font-weight: 600;
					font-size: 30rpx;
					color: #2C2E3A;
					line-height: 30rpx;
					margin-left: 16rpx;
				}
			}

			.image-select {
				width: 32rpx;
				height: 32rpx;
			}
		}

		.btn-submit {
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

	}

	.view-popup-confirm-zhifu {
		width: 654rpx;
		height: 378rpx;
		background: #FFFFFF;
		border-radius: 12rpx;
		backdrop-filter: blur(10px);
		display: flex;
		flex-direction: column;

		.text-qrjsyj {
			font-weight: 600;
			font-size: 34rpx;
			color: #2C2E3A;
			line-height: 34rpx;
			margin-left: 260rpx;
			margin-top: 48rpx;
		}

		.view-yijia-chang {
			font-weight: 400;
			font-size: 30rpx;
			color: #2C2E3A;
			line-height: 46rpx;
			padding: 36rpx 28rpx 0rpx 28rpx;

			.text-qian-hong {
				color: #FF5500;
			}
		}

		.view-operation {
			width: 654rpx;
			height: 106rpx;
			font-weight: 600;
			font-size: 34rpx;
			line-height: 48rpx;
			display: flex;
			flex-direction: row;
			// border: 1rpx solid;
			margin-top: 60rpx;
			border-top: 2rpx solid #EAEAEA;

			.text-qd {
				color: #FFC400;
				width: 326rpx;
				display: flex;
				justify-content: center;
				align-items: center;
			}

			.text-qx {
				color: #2C2E3A;
				width: 326rpx;
				border-right: 2rpx solid #EAEAEA;
				display: flex;
				justify-content: center;
				align-items: center;
			}
		}

	}

	.view-pay-box {
		width: 654rpx;
		height: 300rpx;
		display: flex;
		align-items: center;
		justify-content: center;

		image {
			width: 250rpx;
			height: 250rpx;
			display: flex;
			flex-grow: 0;
			flex-shrink: 0;
		}
	}
</style>