<template>
	<view class="view-deliver">
		<view class="view-head">
			<image @click="backClick" class="image-head" src="/static/images/head/back_image.png"></image>
			<view class="text-th">我要发货</view>
			<label class="label-qd" @click="clickQd">确定</label>
		</view>
		<view class="view-body">
			<view class="product-box">
				<view class="text-spxx">商品信息</view>
				<view style="display: flex;">
					<image style="width: 160rpx; height: 160rpx; margin-right: 16rpx;" :src="firstItemImageUrl"></image>
					<view style="display: flex; flex: 1; flex-direction: column;">
						<view class="product-name">{{productName}}</view>
						<view class="product-desc" v-for="(tagVo,index) in recordInItemList">
							{{tagVo.tagName}}:{{tagVo.count}}{{tagVo.consecutiveType==2&&tagVo.count>0?'0':''}}{{tagVo.unit}}
						</view>
					</view>
				</view>
			</view>
			<view class="sh-box">
				<view class="center-style">
					<image style="width: 38rpx; height: 167rpx; margin-right: 6rpx;" src="/static/images/order/shou-line.png"></image>
					<view style="flex: 1;">
						<view class="between-style">
							<view class="sh-title">收件人信息</view>
							<view class="sh-copy">复制</view>
						</view>
						<view class="sh-contact">汪雨 15900988808</view>
						<view class="sh-address">上海&nbsp;上海市&nbsp;黄浦区&nbsp;龙华东路818号海外滩金融A座1607室易品品信息科技有限公司</view>
					</view>
				</view>
				<view class="text-wlxx">物流信息</view>
				<input class="input-kdh" v-model="trackingNumber" placeholder="请填写快递单号" />
				<view class="center-style" style="margin-top: 40rpx; margin-bottom: 24rpx;">
					<view class="text-sczp">上传照片</view>
					<view class="text-zdsc">*最多上传5张图片</view>
				</view>
				<custom-upload-image ref="uploadImg" @callBack="getUploadImg" :MAX_COUNT="5" />
			</view>
		</view>
	</view>
</template>

<script setup>
	import { ref } from "vue";
	import { onLoad } from "@dcloudio/uni-app";
	import { consignDelivery } from '@/api/publish/publish.js';
	import { uploadPost } from '@/api/file/file.js';

	const uploadedImgUrlList = ref([]);

	const firstItemImageUrl = ref('');
	const productName = ref('');
	const recordInItemList = ref([]);
	const publishId = ref('');
	const trackingNumber = ref('');

	const getUploadImg = (imgList) => {
		// formData.value.sentPictUrls = imgList.join(',')
		console.log("imgList: " + JSON.stringify(imgList));
		uploadedImgUrlList.value = imgList;
	}

	const backClick = () => {
		uni.navigateBack({ delta: 1 })
	}
	const clickQd = () => {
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
		// 校验是否上传了图片
		if (uploadedImgUrlList.value.length === 0) {
			uni.showToast({ title: '请至少上传一张图片', icon: 'none' })
			return
		}
		let obj = {
			publishId: publishId.value,
			trackingNumber: trackingNumber.value,
			imageUrls: uploadedImgUrlList.value
		}
		// console.log("obj: " + JSON.stringify(obj));
		consignDelivery(obj).then(res => {
			uni.redirectTo({
				url: '/pages/consignmentWarehouse/successPage/successPage?jumpType=2'
			})
		})
	}
	onLoad((options) => {
		let obj = JSON.parse(decodeURIComponent(options.objStr));
		// console.log("obj: " + JSON.stringify(obj));
		recordInItemList.value = obj.recordInItemList;
		firstItemImageUrl.value = recordInItemList.value[0].firstItemImageUrl;
		productName.value = recordInItemList.value[0].productName;
		publishId.value = obj.publishId;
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

	.view-deliver {
		width: 100vw;
		height: 100vh;
		display: flex;
		flex-direction: column;
		font-family: PingFangSC, PingFang SC;
		background: #F8F8F8;

		.view-head {
			width: 100vw;
			height: 226rpx;
			background: #FFFFFF;
			display: flex;
			justify-content: center;
			position: relative;

			.image-head {
				width: 48rpx;
				height: 48rpx;
				position: absolute;
				top: 118rpx;
				left: 16rpx;
			}

			.text-th {
				font-weight: 500;
				font-size: 34rpx;
				color: #2C2E3A;
				line-height: 34rpx;
				margin-top: 126rpx;
			}

			.label-qd {
				width: 112rpx;
				height: 52rpx;
				background: #FFC400;
				border-radius: 28rpx;
				font-weight: 600;
				font-size: 28rpx;
				color: #FFFFFF;
				line-height: 28rpx;
				display: flex;
				align-items: center;
				justify-content: center;
				position: absolute;
				top: 122rpx;
				right: 28rpx;
			}
		}

		.view-body {
			flex: 1;
			display: flex;
			flex-direction: column;

			.sh-box {
				margin: 20rpx 28rpx 0;
				padding: 28rpx 20rpx 32rpx;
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

				.text-wlxx {
					font-weight: 600;
					font-size: 28rpx;
					color: #2C2E3A;
					line-height: 28rpx;
					margin-top: 48rpx;
				}

				.input-kdh {
					margin-top: 24rpx;
					// width: 654rpx;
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


				.text-sczp {
					font-weight: 600;
					font-size: 28rpx;
					color: #2C2E3A;
					line-height: 28rpx;
				}

				.text-zdsc {
					font-weight: 400;
					font-size: 28rpx;
					color: #ABABAB;
					line-height: 28rpx;
				}

				.image-zp {
					width: 144rpx;
					height: 144rpx;
				}
			}



			.product-box {
				margin: 20rpx 28rpx 0;
				padding: 30rpx 20rpx;
				background: #FFFFFF;
				border-radius: 12rpx;

				.text-spxx {
					font-weight: 600;
					font-size: 28rpx;
					color: #2C2E3A;
					line-height: 28rpx;
					margin-bottom: 28rpx;
				}

				.product-name {
					font-weight: 600;
					font-size: 30rpx;
					color: #2C2E3A;
					line-height: 30rpx;
				}

				.product-desc {
					font-weight: 400;
					font-size: 26rpx;
					color: #656565;
					line-height: 26rpx;
					margin-top: 24rpx;
				}

				.product-price {
					font-weight: 400;
					font-size: 26rpx;
					color: #2C2E3A;
					line-height: 26rpx;
					margin-top: 24rpx;
				}
			}
		}
	}
</style>