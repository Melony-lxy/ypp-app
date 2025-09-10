<template>
	<view>
		<uni-popup ref="popFahuoRef" type="bottom" :safe-area="false" @change="changePop">
			<view class="view-pop">
				<view class="view-pop-head">
					<text class="text-tou-name">提货发货</text>
					<image @click="popFahuoRef.close()" class="image-close" src="/static/images/head/close_grey.png"></image>
				</view>
				<view class="view-pop-body">
					<view class="op-box">

						<view class="sh-box center-style">
							<image style="width: 38rpx; height: 167rpx; margin-right: 6rpx;" src="/static/images/order/shou-line.png"></image>
							<view style="flex: 1;">
								<view class="between-style">
									<view class="sh-title">收件人信息</view>
									<view class="sh-copy" @click="copyAddress">复制</view>
								</view>
								<view class="sh-contact">{{consignReceiver}} {{consignReceiverPhone}}</view>
								<view class="sh-address">{{consignReceiverAddress}}</view>
							</view>
						</view>
						<view class="text-wlxx" style="margin-top: 48rpx;">物流信息</view>
						<input v-model="trackingNumber" class="input-kdh" placeholder="请填写快递单号" />
						<view class="center-style" style="margin-top: 40rpx; margin-bottom: 24rpx;">
							<view class="text-sczp">上传照片</view>
							<view class="text-zdsc">*最多上传5张图片</view>
						</view>
						<custom-upload-image ref="uploadImg" @callBack="getUploadImg" :MAX_COUNT="5" />
					</view>
					<label class="label-blue" @click="clickTh">确定</label>
				</view>
			</view>
		</uni-popup>
	</view>
</template>

<script setup>
	import { ref, onMounted } from "vue";
	import { onLoad } from "@dcloudio/uni-app";
	import { pickupDeliverySubmit, pickupToDelivery } from '@/api/publish/publish.js';
	const popFahuoRef = ref(null);
	const consignReceiver = ref('');
	const consignReceiverPhone = ref('');
	const consignReceiverAddress = ref('');
	const returnImages = ref([]);
	const trackingNumber = ref('');
	const emit = defineEmits(['close', 'reloadPage']);
	const props = defineProps({
		publishId: {
			type: String,
			default: '',
		}
	});
	const changePop = (e) => {
		if (!e.show) {
			emit('close');
		}
	};

	const getUploadImg = (uploadedImgUrlList) => {
		returnImages.value = uploadedImgUrlList;
	};

	const copyAddress = () => {
		uni.setClipboardData({
			data: `${consignReceiver.value} ${consignReceiverPhone.value} ${consignReceiverAddress.value}`,
			success: function() {
				console.log('success');
			}
		});
	};

	const ifDou = ref(false);
	const clickTh = async () => {
		try {
			if (ifDou.value) return
			ifDou.value = true;

			// 校验快递单号是否为空
			if (!trackingNumber.value) {
				uni.showToast({ title: '请输入快递单号', icon: 'none' })
				return
			}
			// 校验快递单号格式（只能包含字母和数字）
			if (!/^[a-zA-Z0-9]+$/.test(trackingNumber.value)) {
				uni.showToast({ title: '快递单号只能包含字母和数字', icon: 'none' })
				return
			}
			let dataBody = {
				publishId: props.publishId,
				trackingNumber: trackingNumber.value,
				pickupImageList: returnImages.value
			}
			const res = await pickupDeliverySubmit(dataBody);
			if (res.code == 200) {
				emit('reloadPage');
				popFahuoRef.value.close();
			}
		} catch (error) {
			console.error('提交失败:', error);
		} finally {
			uni.hideLoading();
			ifDou.value = false;
		}
	};
	onMounted(() => {
		popFahuoRef.value.open();
	});
	onLoad(() => {
		pickupToDelivery({ publishId: props.publishId }).then(res => {
			if (res.code == 200) {
				const pickupBeginApproveDTO = res.data?.pickupBeginApproveDTO;
				consignReceiver.value = pickupBeginApproveDTO.consignReceiver;
				consignReceiverPhone.value = pickupBeginApproveDTO.consignReceiverPhone;
				consignReceiverAddress.value = pickupBeginApproveDTO.consignReceiverAddress;
			}
		})
	});
</script>


<style scoped lang="scss">
	.center-style {
		display: flex;
		align-items: center;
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

	.view-pop {
		width: 100vw;
		height: 70vh;
		display: flex;
		flex-direction: column;
		background: #F8F8F8;
		border-radius: 20rpx 20rpx 0rpx 0rpx;
		font-family: PingFangSC, PingFang SC;

		.view-pop-head {
			width: 100vw;
			height: 110rpx;
			display: flex;
			align-items: center;
			justify-content: center;
			position: relative;

			.text-tou-name {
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

		.view-pop-body {
			flex: 1;
			width: 100vw;
			display: flex;
			flex-direction: column;
			padding: 0 28rpx;
			overflow-y: auto;

			.op-box {
				padding: 28rpx 20rpx;
				background: #FFFFFF;
				box-shadow: 0rpx 0rpx 8rpx 0rpx rgba(44, 46, 59, 0.05);
				border-radius: 12rpx;

				.sh-box {
					background: #FFFFFF;
					border-radius: 12rpx;

					.sh-title {
						font-weight: 600;
						font-size: 28rpx;
						color: #2C2E3A;
						line-height: 28rpx;
					}

					.sh-copy {
						font-weight: 400;
						font-size: 28rpx;
						color: #BF7D2B;
						line-height: 28rpx;
					}

					.sh-contact {
						font-weight: 400;
						font-size: 28rpx;
						color: #656565;
						line-height: 28rpx;
						margin-top: 24rpx;
					}

					.sh-address {
						font-weight: 400;
						font-size: 28rpx;
						color: #2C2E3A;
						line-height: 40rpx;
						height: 80rpx;
						margin-top: 10rpx;
					}
				}

				.text-wlxx {
					font-weight: 600;
					font-size: 28rpx;
					color: #2C2E3A;
					line-height: 28rpx;

				}

				.input-kdh {
					margin-top: 24rpx;
					height: 88rpx;
					background: #F8F8F8;
					border-radius: 10rpx;
					border: 1rpx solid #DFE0E3;

					::v-deep {
						.input-placeholder {
							font-family: PingFangSC, PingFang SC;
							font-weight: 400;
							font-size: 28rpx;
							color: #ABABAB;
							line-height: 28rpx;
							margin-left: 40rpx;
						}

						.uni-input-input {
							font-family: PingFangSC, PingFang SC;
							font-weight: 400;
							font-size: 28rpx;
							color: #2C2E3A;
							line-height: 40rpx;
							margin-left: 20rpx;
						}
					}
				}
			}

			.label-blue {
				flex-grow: 0;
				flex-shrink: 0;
				width: 628rpx;
				height: 90rpx;
				margin: 50rpx auto;
				background: #0F6EFF;
				border-radius: 42rpx;
				font-weight: 600;
				font-size: 32rpx;
				color: #FFFFFF;
				line-height: 32rpx;
				display: flex;
				align-items: center;
				justify-content: center;
			}
		}

	}
</style>