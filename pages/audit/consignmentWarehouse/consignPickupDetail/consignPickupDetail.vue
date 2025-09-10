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
							{{tagVo.tagName}}:{{tagVo.count}}{{tagVo.unit}}
						</view>
						<view class="view-little-grey">{{createTime}}</view>
					</view>
				</view>
				<image v-if="auditType==='approve'&&[178,179].includes(approveStatus)" class="image-zhang" src="/static/images/consignmentWarehouse/yi-wancheng.png" mode="heightFix"></image>
				<image v-if="auditType==='audit'&&[273].includes(auditStatus)" class="image-zhang" src="/static/images/consignmentWarehouse/yi-wancheng.png" mode="heightFix"></image>
				<view v-if="auditType==='approve'&&[170,171,172,173,174,177].includes(approveStatus)" class="view-left-tou" :style="{background: colorMap[approveStatus]}">
					<image class="image-left-tou" :src="imageMap[approveStatus]"></image>
					{{textMap[approveStatus]}}
				</view>
				<view v-if="auditType==='audit'&&[270,271,272,273,277].includes(auditStatus)" class="view-left-tou" :style="{background: colorMap[auditStatus]}">
					<image class="image-left-tou" :src="imageMap[auditStatus]"></image>
					{{textMap[auditStatus]}}
				</view>
				<template v-if="auditType==='approve'">
					<view v-if="[170].includes(approveStatus)&&pickupMethod==1" class="text-24-hour">预约提货时间:{{pickupTime||''}}</view>
					<view v-if="[170].includes(approveStatus)&&pickupMethod==2" class="text-24-hour">{{deadlineForMailing||''}}前发货</view>
					<view v-if="[171].includes(approveStatus)&&[271].includes(auditStatus)" class="text-24-hour">*等待审核人员审核</view>
					<view v-if="[171].includes(approveStatus)&&[272].includes(auditStatus)" class="text-24-hour">*审核人员已拒，请重新操作</view>
					<view v-if="[177].includes(approveStatus)" class="text-24-hour">*超时用户未提货</view>
					<view v-if="[172].includes(approveStatus)" class="text-24-hour">预约提货时间:{{pickupTime||''}}</view>
					<view v-if="[173].includes(approveStatus)" class="text-24-hour">{{deadlineForMailing||''}}前发货</view>
					<view v-if="[174].includes(approveStatus)" class="text-24-hour">{{deadlineForMailing||''}}已发货</view>
				</template>
				<template v-if="auditType==='audit'">
					<view v-if="[270].includes(auditStatus)" class="text-24-hour">*请等待操作人员提交审核</view>
					<view v-if="[271].includes(auditStatus)&&pickupMethod==1" class="text-24-hour">预约提货时间:{{pickupTime||''}}</view>
					<view v-if="[271].includes(auditStatus)&&pickupMethod==2" class="text-24-hour">{{deadlineForMailing||''}}前发货</view>
					<view v-if="[272].includes(auditStatus)" class="text-24-hour">*请等待操作人员重新提交审核</view>
					<view v-if="[277].includes(auditStatus)" class="text-24-hour">*超时用户未提货</view>
				</template>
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
					提货明细
				</view>
				<view class="view-tab-box" style="background: #F8F8F8; margin-top: 16rpx;">
					<view class="view-tab-ge">
						<view class="text-grey">标签</view>
						<view class="text-black" style="margin:30rpx 0; width: 100%;" v-for="(tagVo,indexTag) in consignCategoryApproveDTOList">{{tagVo.tagName}}</view>
					</view>
					<view class="view-tab-ge">
						<view class="text-grey">总数量</view>
						<view class="text-black" style="margin:30rpx 0;" v-for="(tagVo,indexTag) in consignCategoryApproveDTOList">
							{{tagVo.count}}{{tagVo.unit}}
						</view>
					</view>
				</view>

				<view class="view-grey-box">
					<view class="between-style">
						<view>提货方式:</view>
						<view class="text-black">{{pickupMethod==1?'现场提货':'邮寄提货'}}</view>
					</view>
					<view class="between-style" style="margin-top: 32rpx;">
						<view>申请时间:</view>
						<view class="text-black">{{createTime}}</view>
					</view>
					<view v-if="pickupMethod==1" class="between-style" style="margin-top: 32rpx;">
						<view>预约提货时间:</view>
						<view class="text-black">{{pickupTime}}</view>
					</view>
					<view class="between-style" style="margin-top: 32rpx;">
						<view>订单编号：</view>
						<view class="center-style">
							<view>{{publishOrderNo}}&nbsp;|&nbsp;</view>
							<view class="text-black" @click="copyClipboar(publishOrderNo)">复制</view>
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
			<view class="view-record-box" v-if="pickupMethod==2">
				<view class="title-name">
					邮寄地址
				</view>
				<view class="view-grey-box">
					<view class="between-style">
						<view class="sh-contact">{{consignReceiver}} {{consignReceiverPhone}}</view>
						<view class="sh-copy" @click="copyClipboar(`${consignReceiver} ${consignReceiverPhone} ${consignReceiverAddress}`)">复制</view>
					</view>
					<view class="sh-address">{{consignReceiverAddress}}</view>
				</view>
				<view class="view-grey-box">
					<view class="between-style">
						<view>发货时间:</view>
						<view class="text-black">{{pickupDeliveryTime}}</view>
					</view>
					<view class="between-style" style="margin-top: 32rpx;">
						<view>快递单号：</view>
						<view class="center-style">
							<view>{{trackingNumber}}&nbsp;|&nbsp;</view>
							<view class="text-black" @click="copyClipboar(trackingNumber)">复制</view>
						</view>
					</view>
				</view>
				<view class="title-name" style="margin-top: 20rpx;">
					发货已上传图片
				</view>
				<view style="display: flex; align-items: center; overflow-x: auto;" v-if="trackingImages&&trackingImages.length>0">
					<image v-for="(imageVo,index) in trackingImages" class="image-reject" style="margin-right: 20rpx;" :src="imageVo" mode="aspectFill" @click="previewImageClick(trackingImages,imageVo)"></image>
				</view>
				<view v-else style="margin-top: 10rpx;">暂无图片</view>
			</view>
			<view class="button-big" v-if="auditType==='approve'">
				<view class="between-style" style="width: 100%;">
					<button class="label-blue-big" v-if="[170].includes(approveStatus)" @click="openBeginAuditPickup()">开始审核</button>
					<button class="label-blue-big" v-if="[173].includes(approveStatus)" @click="openDeliverGoodsPickup()">去发货</button>
					<button class="label-blue-big" v-if="[171].includes(approveStatus)&&[272].includes(auditStatus)" @click="renewBeginAuditPickup()">重新审核</button>
					<button class="label-white-big" v-if="[174].includes(approveStatus)" @click="viewLogisticsTrail()">查看物流</button>
				</view>
				<view class="text-ts">*工作人员需在72小时内完成全部审核</view>
			</view>
			<view class="button-big" v-if="auditType==='audit'">
				<view class="between-style" style="width: 100%;">
					<button class="label-blue" v-if="[271].includes(auditStatus)" @click="openConfirmOut()">同意出库</button>
					<button class=" label-white" v-if="[271].includes(auditStatus)" @click="openRejectAuditPickup()">拒绝</button>
				</view>
				<view class="text-ts">*工作人员需在72小时内完成全部审核</view>
			</view>
		</view>

		<beginAuditPickup v-if="ifBeginAuditPickup" :ifFirst="ifFirst" :publishId="String(publishId)" @close="ifBeginAuditPickup=false" @reloadPage="reloadMethod" />
		<rejectAuditPickup v-if="ifRejectAuditPickup" :publishId="String(publishId)" @close="ifRejectAuditPickup=false;" @reloadPage="reloadMethod" />
		<deliverGoodsPickup v-if="ifDeliverGoodsPickup" :publishId="String(publishId)" @close="ifDeliverGoodsPickup=false" @reloadPage="reloadMethod" />
		<self-confirm ref="customConfirmOut" title="同意出库" @sumitEvent="confirmOut">
			<view class="view-qd-box">
				<view class="view-grey-box">
					<view class="center-style">
						<view>
							<view class="text-grey">标签:</view>
							<view class="text-black2" v-for="(tag,index) in consignCategoryCountDTOList">{{tag.tagName}}</view>
						</view>
						<view class="shu-center-style" style="margin-left: 50rpx;">
							<view class="text-grey">出库数量:</view>
							<view class="text-black2" v-for="(tag,index) in consignCategoryCountDTOList">{{tag.count}}{{tag.unit}}</view>
						</view>
					</view>
				</view>
				<view class="text-sfqd">是否确定出库已审核的数据？</view>
			</view>
		</self-confirm>
	</view>
</template>

<script setup>
	import { ref, onMounted, computed } from "vue";
	import { onLoad } from "@dcloudio/uni-app";
	import { pickupApproveDetail, pickupAuditAgree } from '@/api/publish/publish.js';
	import beginAuditPickup from '../components/beginAuditPickup.vue';
	import rejectAuditPickup from '../components/rejectAuditPickup.vue';
	import deliverGoodsPickup from '../components/deliverGoodsPickup.vue';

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
	const consignReceiver = ref('');

	//1=自提;2=送货上门
	const pickupMethod = ref('');
	const pickupTime = ref('');
	const pickupDeliveryTime = ref('');
	const deadlineForMailing = ref('');

	const auditType = ref('');
	const publishId = ref('');
	const consignCategoryCountDTOList = ref([]);

	const previewImageClick = (list, currentModel) => {
		let urls = [...list];
		uni.previewImage({
			current: currentModel,
			urls: urls
		});
	};

	const reloadMethod = () => {
		getDetail();
	}

	//确认出库
	const customConfirmOut = ref(null);
	const openConfirmOut = () => {
		consignCategoryCountDTOList.value = consignCategoryApproveDTOList.value;
		customConfirmOut.value.open();
	}
	const confirmOut = async () => {
		try {
			uni.showLoading({});
			customConfirmOut.value.close();
			const res = await pickupAuditAgree({ publishId: publishId.value });
			if (res.code == 200) {
				pagingRecord.value.reload();
			}
		} catch (error) {
			console.error('操作失败:', error);
		} finally {
			uni.hideLoading();
		}
	}

	//提货开始审核 重新审核
	const ifBeginAuditPickup = ref(false);
	const ifFirst = ref(true);
	const openBeginAuditPickup = () => {
		ifFirst.value = true;
		ifBeginAuditPickup.value = true;
	}
	const renewBeginAuditPickup = () => {
		ifFirst.value = false;
		ifBeginAuditPickup.value = true;
	}

	//拒绝出库审核
	const ifRejectAuditPickup = ref(false);
	const openRejectAuditPickup = () => {
		ifRejectAuditPickup.value = true;
	}

	//提货发货
	const ifDeliverGoodsPickup = ref(false);
	const openDeliverGoodsPickup = () => {
		ifDeliverGoodsPickup.value = true;
	}

	const imageMap = ref({
		170: '/static/images/consignmentWarehouse/left-clock.png',
		171: '/static/images/consignmentWarehouse/left-clock.png',
		172: '/static/images/consignmentWarehouse/left-clock.png',
		173: '/static/images/consignmentWarehouse/left-clock.png',
		174: '/static/images/consignmentWarehouse/left-car.png',
		177: '/static/images/consignmentWarehouse/left-clock.png',
		270: '/static/images/consignmentWarehouse/left-clock.png',
		271: '/static/images/consignmentWarehouse/left-clock.png',
		272: '/static/images/consignmentWarehouse/left-clock.png',
		273: '/static/images/consignmentWarehouse/left-guanbi.png',
		277: '/static/images/consignmentWarehouse/left-clock.png',
	});

	const colorMap = ref({
		170: '#FFC400',
		171: '#FFC400',
		172: '#FFC400',
		173: '#FFC400',
		174: '#FFC400',
		177: '#FF5500',
		270: '#FFC400',
		271: '#FFC400',
		272: '#FFC400',
		273: '#0ECBB3',
		277: '#FF5500',
	});
	const textMap = ref({
		170: '待审核',
		171: '审核中',
		172: '待提货',
		173: '待发货',
		174: '发货中',
		177: '超时未提货',
		270: '待审核',
		271: '审核中',
		272: '审核中',
		273: '审核结束',
		277: '超时未提货',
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
		pickupApproveDetail({ publishId: publishId.value }).then(res => {

			let dataObj = res.data;

			auditStatus.value = dataObj.auditStatus;
			auditRefusalReason.value = dataObj.auditRefusalReason;
			auditRefusalReason2.value = dataObj.auditRefusalReason2;
			auditRefusalImages.value = dataObj.auditRefusalImages || [];
			auditRefusalImages2.value = dataObj.auditRefusalImages2 || [];
			returnTrackingNumber.value = dataObj.returnTrackingNumber;
			returnAddress.value = dataObj.returnAddress;
			returnPhone.value = dataObj.returnPhone;
			publishOrderNo.value = BigInt(dataObj.publishOrderNo).toString();

			let pickupAuditPageDTO = dataObj.pickupAuditPageDTO;
			let pickupBeginApproveDTO = pickupAuditPageDTO.pickupBeginApproveDTO;
			approveStatus.value = pickupAuditPageDTO.approveStatus;
			approveRemark.value = pickupAuditPageDTO.approveRemark;
			approveRemark2.value = pickupAuditPageDTO.approveRemark2;
			approveImages.value = pickupAuditPageDTO.approveImages || [];
			approveImages2.value = pickupAuditPageDTO.approveImages2 || [];

			consignCategoryApproveDTOList.value = pickupBeginApproveDTO.consignCategoryApproveDTOList;
			userInfo.value = pickupBeginApproveDTO.userInfo;
			imageUrl.value = pickupBeginApproveDTO.imageUrl;
			productName.value = pickupBeginApproveDTO.productName;
			trackingNumber.value = pickupBeginApproveDTO.trackingNumber;
			trackingImages.value = pickupBeginApproveDTO.pickupImageList || [];
			consignReceiverAddress.value = pickupBeginApproveDTO.consignReceiverAddress;
			consignReceiverPhone.value = pickupBeginApproveDTO.consignReceiverPhone;
			consignReceiver.value = pickupBeginApproveDTO.consignReceiver;
			createTime.value = pickupBeginApproveDTO.createTime;
			deliveryTime.value = pickupBeginApproveDTO.deliveryTime;
			pickupMethod.value = pickupBeginApproveDTO.pickupMethod;
			pickupTime.value = pickupBeginApproveDTO.pickupTime;
			pickupDeliveryTime.value = pickupBeginApproveDTO.pickupDeliveryTime;
			deadlineForMailing.value = pickupBeginApproveDTO.deadlineForMailing;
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

					.sh-contact {
						font-weight: 400;
						font-size: 26rpx;
						color: #2C2E3A;
						line-height: 28rpx;
					}

					.sh-copy {
						font-weight: 400;
						font-size: 28rpx;
						color: #BF7D2B;
						line-height: 28rpx;
					}

					.sh-address {
						font-weight: 400;
						font-size: 26rpx;
						color: #656565;
						line-height: 40rpx;
						margin-top: 10rpx;
					}

				}

				.view-tab-box {
					display: flex;
					align-items: center;
					overflow-x: auto;
					padding: 24rpx 20rpx;
					column-gap: 50rpx;
					border-radius: 12rpx;
					justify-content: space-between;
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
						display: flex;
						flex-direction: column;
						align-items: center;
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
				display: flex;

				.text-grey {
					font-weight: 400;
					font-size: 24rpx;
					color: #ABABAB;
					line-height: 24rpx;
				}

				.text-black2 {
					font-weight: 400;
					font-size: 24rpx;
					color: #2C2E3A;
					line-height: 24rpx;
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