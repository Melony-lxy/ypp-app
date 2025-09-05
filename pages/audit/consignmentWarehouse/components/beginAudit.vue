<template>
	<view>
		<uni-popup ref="popAuditRef" type="bottom" :safe-area="false" @change="changePop">
			<view class="view-pop">
				<view class="view-pop-head">
					<text class="text-tou-name">提交审核</text>
					<image @click="popAuditRef.close()" class="image-close" src="/static/images/head/close_grey.png"></image>
				</view>
				<view class="view-pop-body">
					<view class="op-box">
						<view class="text-wlxx">入库明细</view>
						<view class="view-grey-box" v-for="(item,index) in consignCategoryApproveDTOList">
							<view class="center-style">
								<view class="text-grey">标签:</view>
								<view class="text-black">{{item.tagName}}</view>
								<view class="text-grey" style="margin-left: 44rpx;">总数量:</view>
								<view class="text-black">{{item.count}}{{item.unit}}</view>
							</view>
							<view class="between-style" style="margin-top: 32rpx;">
								<view class="shu-center-style">
									<view class="center-style text-yellow">合格数量</view>
									<view class="view-shu-add">
										<image :src="`/static/images/consignmentWarehouse/subtract${item.approveQualifiedCount==0?'-none':''}.png`" @click="clickSubtract(item,true)"></image>
										<view>{{item.approveQualifiedCount}}</view>
										<image :src="`/static/images/consignmentWarehouse/add.png`" @click="clickAdd(item,true)"></image>
									</view>
								</view>
								<view class="shu-center-style">
									<view class="center-style text-yellow">不合格数量</view>
									<view class="view-shu-add">
										<image :src="`/static/images/consignmentWarehouse/subtract${item.approveNoQualifiedCount==0?'-none':''}.png`" @click="clickSubtract(item,false)"></image>
										<view>{{item.approveNoQualifiedCount}}</view>
										<image :src="`/static/images/consignmentWarehouse/add.png`" @click="clickAdd(item,false)"></image>
									</view>
								</view>
							</view>
						</view>
						<view class="center-style" style="margin-top: 40rpx; margin-bottom: 24rpx;">
							<view class="text-sczp">上传照片</view>
							<view class="text-zdsc">*最多上传5张图片</view>
						</view>
						<custom-upload-image ref="uploadImg" @callBack="getUploadImg" :MAX_COUNT="5" />
						<view class="text-wlxx" style="margin-top: 30rpx;">添加备注补充(非必填)</view>
						<textarea class="input-jjyy" v-model="approveRemark" placeholder="可以写点什么，比如为什么不合格～" />
					</view>
					<label class="label-blue" @click="clickAudit">提交审核</label>
				</view>
			</view>
		</uni-popup>
	</view>
</template>

<script setup>
	import { ref, onMounted } from "vue";
	import { onLoad } from "@dcloudio/uni-app";
	import { beginApprove, approveSubmit, renewApprove } from '@/api/publish/publish.js';
	const props = defineProps({
		publishId: {
			type: String,
			default: '',
		},
		ifFirst: {
			type: Boolean,
			default: true,
		}
	});
	const popAuditRef = ref(null);
	const emit = defineEmits(['close', 'reloadPage']);
	const quantity = ref(0);

	const approveImages = ref('');
	const approveRemark = ref('');

	const consignCategoryApproveDTOList = ref([]);

	const clickAdd = (item, ifQualified) => {
		let count = item.count;
		if (ifQualified) {
			if (item.approveQualifiedCount < count) {
				item.approveQualifiedCount++;
				item.approveNoQualifiedCount--;
			}
		} else {
			if (item.approveNoQualifiedCount < count) {
				item.approveNoQualifiedCount++;
				item.approveQualifiedCount--;
			}
		}
	};
	const clickSubtract = (item, ifQualified) => {
		let count = item.count;
		if (ifQualified) {
			if (item.approveQualifiedCount > 0) {
				item.approveQualifiedCount--;
				item.approveNoQualifiedCount++;
			}
		} else {
			if (item.approveNoQualifiedCount > 0) {
				item.approveNoQualifiedCount--;
				item.approveQualifiedCount++;
			}
		}
	};
	const getUploadImg = (uploadedImgUrlList) => {
		approveImages.value = uploadedImgUrlList.join(',');
	};
	const changePop = (e) => {
		if (!e.show) {
			emit('close');
		}
	};


	const ifDou = ref(false);
	const clickAudit = async () => {
		try {
			if (ifDou.value) return
			ifDou.value = true;
			uni.showLoading({ title: '提交中...' });
			let dataBody = {
				publishId: props.publishId,
				consignCategoryApproveDTOList: consignCategoryApproveDTOList.value,
				approveImages: approveImages.value,
				approveRemark: approveRemark.value
			};
			let res = null;
			if (props.ifFirst) {
				res = await approveSubmit(dataBody);
			} else {
				res = await renewApprove(dataBody);
			}
			if (res.code == 200) {
				console.log('1111111111');
				emit('reloadPage');
				popAuditRef.value.close();
			}
		} catch (error) {
			console.error('提交失败:', error);
		} finally {
			uni.hideLoading();
			ifDou.value = false;
		}
	};
	onMounted(() => {
		popAuditRef.value.open();
	});
	onLoad(() => {
		beginApprove({ publishId: props.publishId }).then(res => {
			consignCategoryApproveDTOList.value = res.data.consignCategoryApproveDTOList;
			consignCategoryApproveDTOList.value.forEach(p => {
				p.approveNoQualifiedCount = p.count - p.approveQualifiedCount;
			})
		})
	});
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

	.view-pop {
		width: 100vw;
		height: 80vh;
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

				.input-jjyy {
					margin: 24rpx 0 0;
					padding: 28rpx 20rpx;
					width: 100%;
					display: flex;
					height: 186rpx;
					background: #F8F8F8;
					border-radius: 10rpx;
					border: 1rpx solid #DFE0E3;

					::v-deep {
						.input-placeholder {
							font-family: PingFangSC, PingFang SC;
							font-weight: 400;
							font-size: 28rpx;
							color: #ABABAB;
							line-height: 40rpx;
							margin-left: 20rpx;
						}

						.uni-input-input {
							font-family: PingFangSC, PingFang SC;
							font-weight: 400;
							font-size: 28rpx;
							color: #2C2E3A;
							line-height: 40rpx;
							// margin-left: 20rpx;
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

				.view-grey-box {
					background: #F8F8F8;
					border-radius: 12rpx;
					margin-top: 16rpx;
					padding: 28rpx 16rpx;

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

					.text-yellow {
						font-weight: 400;
						font-size: 24rpx;
						color: #BF7D2B;
						line-height: 24rpx;
					}

					.view-shu-add {
						display: flex;
						align-items: center;
						justify-content: space-between;
						width: 214rpx;
						height: 60rpx;
						background: #EFEFEF;
						border-radius: 12rpx;
						padding: 0 8rpx;
						font-weight: 600;
						font-size: 28rpx;
						color: #2C2E3A;
						line-height: 28rpx;
						margin-top: 16rpx;

						image {
							width: 40rpx;
							height: 40rpx;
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