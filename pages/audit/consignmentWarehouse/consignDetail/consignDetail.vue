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
					<image class="image-ls" :src="imageUrl" mode="widthFix"></image>
					<view style="display: flex; flex-direction: column;">
						<view class="view-black">{{productName}}</view>
						<view class="view-grey" v-for="(tagVo,indexTag) in consignCategoryApproveDTOList">
							{{tagVo.tagName}}:{{tagVo.count}}{{tagVo.consecutiveType==2&&tagVo.approveQualifiedCount>0?'0':''}}{{tagVo.unit}}
						</view>
						<view class="view-little-grey">{{createTime}}</view>
					</view>
				</view>
				<image v-if="auditType==='approve'&&[155,157,158].includes(approveStatus)" class="image-zhang" src="/static/images/consignmentWarehouse/yi-wancheng.png" mode="heightFix"></image>
				<view v-if="auditType==='approve'&&[151,152,153,154,156].includes(approveStatus)" class="view-left-tou" :style="{background: colorMap[approveStatus]}">
					<image class="image-left-tou" :src="imageMap[approveStatus]"></image>
					{{textMap[approveStatus]}}
				</view>
				<view v-if="auditType==='audit'&&[251,252,253,262].includes(auditStatus)" class="view-left-tou" :style="{background: colorMap[auditStatus]}">
					<image class="image-left-tou" :src="imageMap[auditStatus]"></image>
					{{textMap[auditStatus]}}
				</view>
				<view v-if="[52].includes(52)" class="text-24-hour">*平台将在72小时内完成藏品的验货与入库流程</view>
			</view>
			<view class="view-mx-box" v-if="auditRefusalReason||auditRefusalReason2||auditRefusalImages.length>0||auditRefusalImages2.length>0">
				<view class="center-style">
					<image style="width: 44rpx; height: 32rpx;" src="/static/images/consignmentWarehouse/detail-tou.png"></image>
					<view class="text-zmx">审核人员拒绝原因如下</view>
				</view>
				<view class="text-sl" v-if="auditRefusalReason">{{auditRefusalReason}}</view>
				<view style="display: flex; align-items: center; overflow-x: auto;" v-if="auditRefusalImages&&auditRefusalImages.length>0">
					<image v-for="(imageVo,index) in auditRefusalImages" class="image-reject" style="margin-right: 20rpx;" :src="imageVo" mode="aspectFill" @click="previewImageClick(auditRefusalImages,imageVo)"></image>
				</view>
				<view class="text-sl" v-if="auditRefusalReason2">{{auditRefusalReason2}}</view>
				<view style="display: flex; align-items: center; overflow-x: auto;" v-if="auditRefusalImages2&&auditRefusalImages2.length>0">
					<image v-for="(imageVo,index) in auditRefusalImages2" class="image-reject" style="margin-right: 20rpx;" :src="imageVo" mode="aspectFill" @click="previewImageClick(auditRefusalImages2,imageVo)"></image>
				</view>
			</view>
			<view class="view-record-box">
				<view class="center-style">
					<image class="image-avatar" :src="userInfo?.avatar"></image>
					<view class="text-user-name">{{userInfo?.userName}}</view>
				</view>
				<view class="title-name" style="margin-top: 20rpx;">
					入库明细
				</view>
				<view class="view-tab-box" style="background: #F8F8F8; margin-top: 16rpx;">
					<view class="view-tab-ge">
						<view class="text-grey">标签</view>
						<view class="text-black" style="margin:30rpx 0; width: 100%;" v-for="(tagVo,indexTag) in consignCategoryApproveDTOList">{{tagVo.tagName}}</view>
					</view>
					<view class="view-tab-ge">
						<view class="text-grey">总数量</view>
						<view class="text-black" style="margin:30rpx 0;" v-for="(tagVo,indexTag) in consignCategoryApproveDTOList">
							{{tagVo.count}}{{tagVo.consecutiveType==2&&tagVo.count>0?'0':''}}{{tagVo.unit}}
						</view>
					</view>
					<view class="view-tab-ge">
						<view class="text-grey">合格数量</view>
						<view class="text-black" style="margin:30rpx 0;" v-for="(tagVo,indexTag) in consignCategoryApproveDTOList">
							{{tagVo.approveQualifiedCount}}{{tagVo.consecutiveType==2&&tagVo.approveQualifiedCount>0?'0':''}}{{tagVo.unit}}
						</view>
					</view>
					<view class="view-tab-ge">
						<view class="text-grey">不合格数量</view>
						<view class="text-black" style="margin:30rpx 0;" v-for="(tagVo,indexTag) in consignCategoryApproveDTOList">
							{{tagVo.approveNoQualifiedCount||0}}{{tagVo.consecutiveType==2&&tagVo.approveNoQualifiedCount>0?'0':''}}{{tagVo.unit}}
						</view>
					</view>
				</view>
				<view class="title-name" style="margin-top: 20rpx;">
					用户已上传图片
				</view>
				<view style="display: flex; align-items: center; overflow-x: auto;" v-if="trackingImages&&trackingImages.length>0">
					<image v-for="(imageVo,index) in trackingImages" class="image-reject" style="margin-right: 20rpx;" :src="imageVo" mode="aspectFill" @click="previewImageClick(trackingImages,imageVo)"></image>
				</view>
				<view v-else style="margin-top: 10rpx;">暂无图片</view>
				<view class="view-grey-box">
					<view class="between-style">
						<view>创建时间:</view>
						<view class="text-black">{{createTime}}</view>
					</view>
					<view class="between-style" style="margin-top: 32rpx;">
						<view>发货时间:</view>
						<view class="text-black">{{deliveryTime}}</view>
					</view>
					<view class="between-style" style="margin-top: 32rpx;">
						<view>订单编号：</view>
						<view class="center-style">
							<view>{{publishOrderNo}}&nbsp;|&nbsp;</view>
							<view class="text-black" @click="copyClipboar(publishOrderNo)">复制</view>
						</view>
					</view>
					<view class="between-style" style="margin-top: 32rpx;">
						<view>快递单号：</view>
						<view class="center-style">
							<view>{{trackingNumber}}&nbsp;|&nbsp;</view>
							<view class="text-black" @click="copyClipboar(trackingNumber)">复制</view>
						</view>
					</view>
				</view>
				<template v-if="approveRemark||approveRemark2||approveImages.length>0||approveImages2.length>0">
					<view class="title-name" style="margin-top: 20rpx;">
						操作人员意见
					</view>
					<view class="text-sl" v-if="approveRemark">{{approveRemark}}</view>
					<view style="display: flex; align-items: center; overflow-x: auto;" v-if="approveImages&&approveImages.length>0">
						<image v-for="(imageVo,index) in approveImages" class="image-reject" style="margin-right: 20rpx;" :src="imageVo" mode="aspectFill" @click="previewImageClick(approveImages,imageVo)"></image>
					</view>
					<view class="text-sl" v-if="approveRemark2">{{approveRemark2}}</view>
					<view style="display: flex; align-items: center; overflow-x: auto;" v-if="approveImages2&&approveImages2.length>0">
						<image v-for="(imageVo,index) in approveImages2" class="image-reject" style="margin-right: 20rpx;" :src="imageVo" mode="aspectFill" @click="previewImageClick(approveImages2,imageVo)"></image>
					</view>
				</template>
			</view>
			<view class="view-record-box" v-if="returnTrackingNumber">
				<view class="between-style">
					<view class="title-name">
						退货明细
					</view>
					<view v-if="[157].includes(approveStatus)" class="text-zdqs">用户自动签收</view>
					<view v-if="[158].includes(approveStatus)" class="text-zdqs">*超时系统自动签收</view>
				</view>
				<view class="view-tab-box" style="background: #F8F8F8; margin-top: 16rpx;">
					<view class="view-tab-ge">
						<view class="text-grey">标签</view>
						<view class="text-black" style="margin:30rpx 0;" v-for="(tagVo,indexTag) in consignCategoryApproveDTOList">{{tagVo.tagName}}</view>
					</view>
					<view class="view-tab-ge">
						<view class="text-grey">退货数量</view>
						<view class="text-black" style="margin:30rpx 0;" v-for="(tagVo,indexTag) in consignCategoryApproveDTOList">
							{{tagVo.approveNoQualifiedCount||0}}{{tagVo.consecutiveType==2&&tagVo.approveNoQualifiedCount>0?'0':''}}{{tagVo.unit}}
						</view>
					</view>
				</view>
				<view class="view-grey-box">
					<view class="between-style">
						<view>快递单号：</view>
						<view class="center-style">
							<view>{{returnTrackingNumber}}&nbsp;|&nbsp;</view>
							<view class="text-black" @click="copyClipboar(returnTrackingNumber)">复制</view>
						</view>
					</view>
				</view>
				<view class="title-name" style="margin-top: 20rpx;">
					已上传图片
				</view>
				<view style="display: flex; align-items: center; overflow-x: auto;" v-if="returnImages&&returnImages.length>0">
					<image v-for="(imageVo,index) in returnImages" class="image-reject" style="margin-right: 20rpx;" :src="imageVo" mode="aspectFill" @click="previewImageClick(returnImages,imageVo)"></image>
				</view>
			</view>
			<view class="button-big" v-if="auditType==='approve'">
				<view class="between-style" style="width: 100%;">
					<label class="label-white" v-if="[151].includes(approveStatus)" @click="viewLogisticsTrail()">查看物流</label>
					<label class="label-blue" v-if="[151].includes(approveStatus)" @click="openBeginAudit()">提交审核</label>
					<label class="label-blue-big" v-if="[156].includes(approveStatus)" @click="viewLogisticsTrailTh()">查看物流</label>
					<label class="label-blue-big" v-if="[153,154].includes(approveStatus)" @click="openDeliverGoods()">去退货</label>
					<label class="label-blue-big" v-if="[152].includes(approveStatus)&&[262].includes(auditStatus)" @click="renewBeginAudit()">重新审核</label>
				</view>
				<view class="text-ts">*工作人员需在72小时内完成全部审核</view>
			</view>
			<view class="button-big" v-if="auditType==='audit'">
				<view class="between-style" style="width: 100%;">
					<label class="label-white-big" v-if="[251].includes(auditStatus)" @click="viewLogisticsTrail()">查看物流</label>
					<label class="label-white" v-if="[252].includes(auditStatus)" @click="openRejectAudit()">拒绝</label>
					<label class="label-blue" v-if="[252].includes(auditStatus)" @click="openConfirmAdd()">同意</label>
				</view>
				<view class="text-ts">*工作人员需在72小时内完成全部审核</view>
			</view>
		</view>

		<beginAudit v-if="ifBeginAudit" :ifFirst="ifFirst" :publishId="publishId" @close="closeBeginAudit" @reloadPage="reloadMethod" />
		<rejectAudit v-if="ifRejectAudit" :publishId="publishId" @close="closeRejectAudit" @reloadPage="reloadMethod" />
		<deliverGoods v-if="ifDeliverGoods" :publishId="publishId" @close="closeDeliverGoods" @reloadPage="reloadMethod" />
		<self-confirm ref="customConfirmAdd" title="同意入库" @sumitEvent="confirmAdd">
			<view class="view-qd-box">
				<view class="view-grey-box">
					<view class="center-style">
						<view>
							<view class="text-grey">标签:</view>
							<view class="text-black2" v-for="(tag,index) in consignCategoryCountDTOList">{{tag.tagName}}</view>
						</view>
						<view class="shu-center-style" style="margin-left: 50rpx;">
							<view class="text-grey">入库数量:</view>
							<view class="text-black2" v-for="(tag,index) in consignCategoryCountDTOList">{{tag.approveQualifiedCount}}{{tag.consecutiveType==2&&tag.approveQualifiedCount>0?'0':''}}{{tag.unit}}</view>
						</view>
					</view>
				</view>
				<view class="text-sfqd">是否确定入库已审核的数据？</view>
			</view>
		</self-confirm>

	</view>
</template>

<script setup>
	import { ref, onMounted, computed } from "vue";
	import { onLoad } from "@dcloudio/uni-app";
	import { approveDetail, auditAgree } from '@/api/publish/publish.js';
	import beginAudit from '../components/beginAudit.vue';
	import rejectAudit from '../components/rejectAudit.vue';
	import deliverGoods from '../components/deliverGoods.vue';

	const productName = ref('');
	const imageUrl = ref('');
	const createTime = ref('');
	const deliveryTime = ref('');
	const consignCategoryApproveDTOList = ref([]);
	const approveStatus = ref(null);
	const auditStatus = ref(null);
	const userInfo = ref(null);
	const auditRefusalReason = ref('');
	const auditRefusalReason2 = ref('');
	const auditRefusalImages = ref([]);
	const auditRefusalImages2 = ref([]);
	const approveRemark = ref('');
	const approveRemark2 = ref('');
	const approveImages = ref([]);
	const approveImages2 = ref([]);
	const publishOrderNo = ref('');

	const returnImages = ref([]);
	const returnTrackingNumber = ref('');
	const returnAddress = ref('');
	const returnPhone = ref('');

	const trackingImages = ref([]);
	const trackingNumber = ref('');
	const consignReceiverAddress = ref('');
	const consignReceiverPhone = ref('');


	const previewImageClick = (list, currentModel) => {
		let urls = [...list];
		uni.previewImage({
			current: currentModel,
			urls: urls
		});
	};


	const auditType = ref('');
	const publishId = ref('');
	const customConfirmAdd = ref(null);
	const consignCategoryCountDTOList = ref([]);
	const openConfirmAdd = () => {
		consignCategoryCountDTOList.value = consignCategoryApproveDTOList.value;
		customConfirmAdd.value.open();
	}
	const confirmAdd = () => {
		auditAgree({ publishId: publishId.value }).then(res => {
			customConfirmAdd.value.close();
			getDetail();
		})
	}

	const ifBeginAudit = ref(false);
	const ifFirst = ref(true);
	const openBeginAudit = () => {
		ifFirst.value = true;
		ifBeginAudit.value = true;
	}
	const renewBeginAudit = () => {
		ifFirst.value = false;
		ifBeginAudit.value = true;
	}
	const closeBeginAudit = () => {
		ifBeginAudit.value = false;
	}
	const reloadMethod = () => {
		getDetail();
	}

	const ifRejectAudit = ref(false);
	const openRejectAudit = () => {
		ifRejectAudit.value = true;
	}
	const closeRejectAudit = () => {
		ifRejectAudit.value = false;
	}
	const ifDeliverGoods = ref(false);
	const openDeliverGoods = () => {
		ifDeliverGoods.value = true;
	}
	const closeDeliverGoods = () => {
		ifDeliverGoods.value = false;
	}

	const imageMap = ref({
		151: '/static/images/consignmentWarehouse/left-car.png',
		152: '/static/images/consignmentWarehouse/left-clock.png',
		153: '/static/images/consignmentWarehouse/left-gth.png',
		154: '/static/images/consignmentWarehouse/left-gth.png',
		156: '/static/images/consignmentWarehouse/left-car.png',
		251: '/static/images/consignmentWarehouse/left-car.png',
		252: '/static/images/consignmentWarehouse/left-clock.png',
		253: '/static/images/consignmentWarehouse/left-guanbi.png',
		262: '/static/images/consignmentWarehouse/left-clock.png',
	});

	const colorMap = ref({
		151: '#FFC400',
		152: '#FFC400',
		153: '#FF5500',
		154: '#FF5500',
		156: '#FF5500',
		251: '#FFC400',
		252: '#FFC400',
		253: '#0ECBB3',
		262: '#FFC400 ',
	});
	const textMap = ref({
		151: '发货中',
		152: '审核中',
		153: '部分退货',
		154: '待退货',
		156: '退货中',
		251: '发货中',
		252: '审核中',
		253: '审核结束',
		262: '审核中',
	});


	const backClick = () => {
		uni.navigateBack({ delta: 1 })
	}

	const viewLogisticsTrail = () => {
		let trackingCompany = '';
		let trackingNumbers = trackingNumber.value;
		let toAddress = consignReceiverAddress.value;
		let phone = consignReceiverPhone.value;
		const url = `/pages/consignmentWarehouse/logisticsTrail/logisticsTrail?trackingCompany=${trackingCompany}&trackingNumbers=${trackingNumbers}&toAddress=${toAddress}&phone=${phone}`
		uni.navigateTo({ url })
	}

	const viewLogisticsTrailTh = () => {
		let trackingCompany = '';
		let trackingNumbers = returnTrackingNumber.value;
		let toAddress = returnAddress.value;
		let phone = returnPhone.value;
		const url = `/pages/consignmentWarehouse/logisticsTrail/logisticsTrail?trackingCompany=${trackingCompany}&trackingNumbers=${trackingNumbers}&toAddress=${toAddress}&phone=${phone}`
		uni.navigateTo({ url })
	}

	// 复制
	const copyClipboar = async (value) => {
		uni.setClipboardData({
			data: value,
			success: function() {
				// console.log('success')
			}
		})
	}

	const getDetail = () => {
		approveDetail({ publishId: publishId.value }).then(res => {
			// console.log("res: " + JSON.stringify(res));
			let dataObj = res.data;
			auditStatus.value = dataObj.auditStatus;
			auditRefusalReason.value = dataObj.auditRefusalReason;
			auditRefusalReason2.value = dataObj.auditRefusalReason2;
			// auditRefusalImages.value = dataObj.auditRefusalImages;
			// auditRefusalImages2.value = dataObj.auditRefusalImages2;
			if (dataObj.returnImages) {
				returnImages.value = dataObj.returnImages.split(',');
			} else {
				returnImages.value = [];
			}
			if (dataObj.auditRefusalImages) {
				auditRefusalImages.value = dataObj.auditRefusalImages.split(',');
			} else {
				auditRefusalImages.value = [];
			}
			if (dataObj.auditRefusalImages2) {
				auditRefusalImages2.value = dataObj.auditRefusalImages2.split(',');
			} else {
				auditRefusalImages2.value = [];
			}

			returnTrackingNumber.value = dataObj.returnTrackingNumber;
			returnAddress.value = dataObj.returnAddress;
			returnPhone.value = dataObj.returnPhone;
			publishOrderNo.value = BigInt(dataObj.publishOrderNo).toString();

			let auditPageDTO = dataObj.auditPageDTO;
			let beginApproveDTO = auditPageDTO.beginApproveDTO;
			approveStatus.value = auditPageDTO.approveStatus;
			approveRemark.value = auditPageDTO.approveRemark;
			approveRemark2.value = auditPageDTO.approveRemark2;
			if (auditPageDTO.approveImages) {
				approveImages.value = auditPageDTO.approveImages.split(',');
			} else {
				approveImages.value = [];
			}
			if (auditPageDTO.approveImages2) {
				approveImages2.value = auditPageDTO.approveImages2.split(',');
			} else {
				approveImages2.value = [];
			}

			consignCategoryApproveDTOList.value = beginApproveDTO.consignCategoryApproveDTOList;
			userInfo.value = beginApproveDTO.userInfo;
			imageUrl.value = beginApproveDTO.imageUrl;
			productName.value = beginApproveDTO.productName;
			trackingNumber.value = beginApproveDTO.trackingNumber;
			trackingImages.value = beginApproveDTO.imageUrls;
			consignReceiverAddress.value = beginApproveDTO.consignReceiverAddress;
			consignReceiverPhone.value = beginApproveDTO.consignReceiverPhone;
			createTime.value = beginApproveDTO.createTime;
			deliveryTime.value = beginApproveDTO.deliveryTime;
		})
	}

	onLoad((options) => {
		publishId.value = options.publishId;
		auditType.value = options.auditType;
		getDetail();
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

			.text-sl {
				font-weight: 400;
				font-size: 28rpx;
				color: #BF7D2B;
				line-height: 28rpx;
				margin-top: 22rpx;
			}

			.image-reject {
				width: 134rpx;
				height: 134rpx;
				border-radius: 12rpx;
				margin-top: 8rpx;
				flex-grow: 0;
				flex-shrink: 0;
			}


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

				.view-left-tou {
					height: 48rpx;
					border-radius: 12rpx 0rpx 12rpx 0rpx;
					padding: 0 12rpx;
					display: inline-flex;
					align-items: center;
					position: absolute;
					left: 0;
					top: 0;
					font-weight: 600;
					font-size: 24rpx;
					color: #FFFFFF;
					line-height: 24rpx;

					.image-left-tou {
						width: 28rpx;
						height: 28rpx;
						margin-right: 6rpx;
					}
				}


				.image-avatar {
					width: 88rpx;
					height: 88rpx;
					margin-right: 8rpx;
					border-radius: 100%;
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

				.view-tab-box {
					display: flex;
					align-items: center;
					overflow-x: auto;
					padding: 24rpx 20rpx;
					column-gap: 50rpx;
					border-radius: 12rpx;
					// border: 1rpx solid;

					.text-black {
						font-weight: 400;
						font-size: 26rpx;
						color: #2C2E3A;
						line-height: 26rpx;
					}

					.text-grey {
						font-weight: 400;
						font-size: 24rpx;
						color: #ABABAB;
						line-height: 24rpx;
					}

					.view-tab-ge {
						// margin-right: 30rpx;
						display: flex;
						flex-direction: column;
						align-items: center;
						// flex-wrap: nowrap;
						white-space: nowrap;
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

				.label-blue {
					width: 296rpx;
					height: 90rpx;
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

				.label-blue-big {
					width: 100%;
					height: 90rpx;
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

				.label-white {
					width: 296rpx;
					height: 90rpx;
					background: #FFFFFF;
					border-radius: 42rpx;
					border: 2rpx solid #CCCBCF;
					font-weight: 600;
					font-size: 32rpx;
					color: #2C2E3A;
					line-height: 32rpx;
					display: flex;
					align-items: center;
					justify-content: center;
				}

				.label-white-big {
					width: 100%;
					height: 90rpx;
					background: #FFFFFF;
					border-radius: 42rpx;
					border: 2rpx solid #CCCBCF;
					font-weight: 600;
					font-size: 32rpx;
					color: #2C2E3A;
					line-height: 32rpx;
					display: flex;
					align-items: center;
					justify-content: center;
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

				.text-black2 {
					font-weight: 400;
					font-size: 26rpx;
					color: #2C2E3A;
					line-height: 26rpx;
					margin-top: 10rpx;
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