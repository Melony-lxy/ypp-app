<template>
	<view class="page-record">
		<view class="view-head">
			<view class="view-tou">
				<view class="view-tou-name">{{nameType}}:{{nickName}}</view>
				<view class="view-tou-name" @click="clickQuit">退出</view>
			</view>
			<view class="view-op">
				<view class="view-op-box" v-for="(item,index) in opTypeList" @click="checkOpTab(item.code)">
					<view :class="opCode===item.code?'view-xuan-name':'view-no-xuan-name'">{{item.name}}</view>
					<view :class="opCode===item.code?'view-yellow':'view-yellow-no'"></view>
				</view>
			</view>
			<view class="view-xuan">
				<view class="view-xuan-box" v-for="(item,index) in tabList" @click="checkTab(item.code)">
					<view :class="tabCode===item.code?'view-xuan-name':'view-no-xuan-name'">{{item.name}}</view>
					<view :class="tabCode===item.code?'view-yellow':'view-yellow-no'"></view>
				</view>
			</view>
		</view>
		<z-paging class="view-paging" ref="pagingRecord" v-model="dataList" :default-page-no="0" :fixed="false" @query="queryList">
			<template #refresher="{ refresherStatus }">
				<customRefresher :status="refresherStatus" />
			</template>
			<template #loadingMoreNoMore>
				<customNomore />
			</template>
			<view v-for="(item,index) in dataList">
				<view class="view-record-box" v-if="auditType === 'approve' && opCode === 'warehousing'">
					<view style="display: flex;" @click="jumpRecordDetail(item.publishId)">
						<image class="image-ls" :src="item.imageUrl" mode="aspectFit"></image>
						<view style="display: flex; flex-direction: column;">
							<view class="view-black">{{item.productName}}</view>
							<view class="view-grey" v-for="(tagVo,indexTag) in item.consignCategoryCountDTOList">
								{{tagVo.tagName}}:{{tagVo.count}}{{tagVo.unit}}
							</view>
							<view class="view-little-grey">{{item.createTime}}</view>
						</view>
					</view>
					<image v-if="[157,158].includes(item.approveStatus)||([155].includes(item.approveStatus)&&item.consignStatus==56)" class="image-zhang" src="/static/images/consignmentWarehouse/yi-wancheng.png" mode="heightFix"></image>
					<image v-if="[155].includes(item.approveStatus)&&item.consignStatus==55" class="image-zhang" src="/static/images/consignmentWarehouse/rukuzhong.png" mode="heightFix"></image>
					<view v-if="[151,152,153,154,156].includes(item.approveStatus)" class="view-left-tou" :style="{background: colorMap[item.approveStatus]}">
						<image class="image-left-tou" :src="imageMap[item.approveStatus]"></image>
						{{textMap[item.approveStatus]}}
					</view>
					<view v-if="[152].includes(item.approveStatus)&&[262].includes(item.auditStatus)" class="text-24-hour">*审核人员已拒，请重新操作</view>
					<view v-if="[153].includes(item.approveStatus)" class="text-24-hour">*货品有部分退货</view>
					<view v-if="[154].includes(item.approveStatus)" class="text-24-hour">*货品需全部退货</view>
					<view v-if="[157].includes(item.approveStatus)" class="text-24-hour">*用户签收</view>
					<view v-if="[158].includes(item.approveStatus)" class="text-24-hour">*超时系统自动签收</view>
					<view class="view-button-box">
						<button class="label-blue" v-if="[151].includes(item.approveStatus)" @click="openBeginAudit(item.publishId)">提交审核</button>
						<button class="label-blue" v-if="[156].includes(item.approveStatus)" @click="viewLogisticsTrailTh(item)">查看物流</button>
						<button class="label-blue" v-if="[153,154].includes(item.approveStatus)" @click="openDeliverGoods(item.publishId)">去退货</button>
						<button class="label-blue" v-if="[152].includes(item.approveStatus)&&[262].includes(item.auditStatus)" @click="renewBeginAudit(item.publishId)">重新审核</button>
						<button class="label-white" v-if="[151].includes(item.approveStatus)" @click="viewLogisticsTrail(item)">查看物流</button>
					</view>
					<template v-if="[151].includes(item.approveStatus)">
						<view class="center-style" style="margin: 14rpx 0;">
							<view class="view-ban-yuan" style="margin-left: -42rpx;"></view>
							<view class="view-line"></view>
							<view class="view-ban-yuan" style="margin-right: -42rpx;"></view>
						</view>
						<view class="between-style">
							<view class="text-kddh-mz">快递单号:</view>
							<view class="text-kddh">{{item.trackingNumber}}</view>
						</view>
					</template>
				</view>
				<view class="view-record-box" v-if="auditType === 'audit' && opCode === 'warehousing'">
					<view style="display: flex;" @click="jumpRecordDetail(item.publishId)">
						<image class="image-ls" :src="item.imageUrl" mode="aspectFit"></image>
						<view style="display: flex; flex-direction: column;">
							<view class="view-black">{{item.productName}}</view>
							<view class="view-grey" v-for="(tagVo,indexTag) in item.consignCategoryCountDTOList">
								{{tagVo.tagName}}:{{tagVo.count}}{{tagVo.unit}}
							</view>
							<view class="view-little-grey">{{item.createTime}}</view>
						</view>
					</view>
					<image v-if="[253].includes(item.auditStatus)&&item.consignStatus==56" class="image-zhang" src="/static/images/consignmentWarehouse/yi-wancheng.png" mode="heightFix"></image>
					<image v-if="[253].includes(item.auditStatus)&&item.consignStatus==55" class="image-zhang" src="/static/images/consignmentWarehouse/rukuzhong.png" mode="heightFix"></image>
					<view v-if="[251,252,253,262].includes(item.auditStatus)" class="view-left-tou" :style="{background: colorMap[item.auditStatus]}">
						<image class="image-left-tou" :src="imageMap[item.auditStatus]"></image>
						{{textMap[item.auditStatus]}}
					</view>
					<view v-if="[52].includes(item.auditStatus)" class="text-24-hour">*平台将在72小时内完成藏品的验货与入库流程</view>
					<view class="view-button-box">
						<button class="label-white" v-if="[251].includes(item.auditStatus)" @click="viewLogisticsTrail(item)">查看物流</button>
						<button class="label-blue" v-if="[252].includes(item.auditStatus)" @click="openConfirmAdd(item.consignCategoryCountDTOList,item.publishId)">同意</button>
						<button class=" label-white" v-if="[252].includes(item.auditStatus)" @click="openRejectAudit(item.publishId)">拒绝</button>
					</view>
				</view>

				<view class="view-record-box" v-if="auditType === 'approve' && opCode === 'pickup'">
					<view style="display: flex;" @click="jumpRecordDetail(item.publishId)">
						<image class="image-ls" :src="item.imageUrl" mode="aspectFit"></image>
						<view style="display: flex; flex-direction: column;">
							<view class="view-black">{{item.productName}}</view>
							<view class="view-grey" v-for="(tagVo,indexTag) in item.consignCategoryCountDTOList">
								{{tagVo.tagName}}:{{tagVo.count}}{{tagVo.unit}}
							</view>
							<view class="view-little-grey">{{item.createTime}}</view>
						</view>
					</view>
					<image v-if="[178,179].includes(item.approveStatus)" class="image-zhang" src="/static/images/consignmentWarehouse/yi-wancheng.png" mode="heightFix"></image>
					<view v-if="[170,171,172,173,174,177].includes(item.approveStatus)" class="view-left-tou" :style="{background: colorMap[item.approveStatus]}">
						<image class="image-left-tou" :src="imageMap[item.approveStatus]"></image>
						{{textMap[item.approveStatus]}}
					</view>
					<view v-if="[170].includes(item.approveStatus)&&item.pickupMethod==1" class="text-24-hour">预约提货时间:{{item.pickupTime||''}}</view>
					<view v-if="[170].includes(item.approveStatus)&&item.pickupMethod==2" class="text-24-hour">{{item.deadlineForMailing||''}}前发货</view>
					<view v-if="[171].includes(item.approveStatus)&&[271].includes(item.auditStatus)" class="text-24-hour">*等待审核人员审核</view>
					<view v-if="[171].includes(item.approveStatus)&&[272].includes(item.auditStatus)" class="text-24-hour">*审核人员已拒，请重新操作</view>
					<view v-if="[177].includes(item.approveStatus)" class="text-24-hour">*超时用户未提货</view>
					<view v-if="[172].includes(item.approveStatus)" class="text-24-hour">预约提货时间:{{item.pickupTime||''}}</view>
					<view v-if="[173].includes(item.approveStatus)" class="text-24-hour">{{item.deadlineForMailing||''}}前发货</view>
					<view v-if="[174].includes(item.approveStatus)" class="text-24-hour">{{item.deadlineForMailing||''}}已发货</view>
					<view class="view-button-box">
						<button class="label-blue" v-if="[170].includes(item.approveStatus)" @click="openBeginAuditPickup(item.publishId)">开始审核</button>
						<button class="label-blue" v-if="[173].includes(item.approveStatus)" @click="openDeliverGoodsPickup(item.publishId)">去发货</button>
						<button class="label-blue" v-if="[171].includes(item.approveStatus)&&[272].includes(item.auditStatus)" @click="renewBeginAuditPickup(item.publishId)">重新审核</button>
						<button class="label-white" v-if="[174].includes(item.approveStatus)" @click="viewLogisticsTrail(item)">查看物流</button>
					</view>
					<template v-if="[174].includes(item.approveStatus)">
						<view class="center-style" style="margin: 14rpx 0;">
							<view class="view-ban-yuan" style="margin-left: -42rpx;"></view>
							<view class="view-line"></view>
							<view class="view-ban-yuan" style="margin-right: -42rpx;"></view>
						</view>
						<view class="between-style">
							<view class="text-kddh-mz">快递单号:</view>
							<view class="text-kddh">{{item.trackingNumber}}</view>
						</view>
					</template>
				</view>
				<view class="view-record-box" v-if="auditType === 'audit' && opCode === 'pickup'">
					<view style="display: flex;" @click="jumpRecordDetail(item.publishId)">
						<image class="image-ls" :src="item.imageUrl" mode="aspectFit"></image>
						<view style="display: flex; flex-direction: column;">
							<view class="view-black">{{item.productName}}</view>
							<view class="view-grey" v-for="(tagVo,indexTag) in item.consignCategoryCountDTOList">
								{{tagVo.tagName}}:{{tagVo.count}}{{tagVo.unit}}
							</view>
							<view class="view-little-grey">{{item.createTime}}</view>
						</view>
					</view>
					<image v-if="[273].includes(item.auditStatus)" class="image-zhang" src="/static/images/consignmentWarehouse/yi-wancheng.png" mode="heightFix"></image>
					<view v-if="[270,271,272,273,277].includes(item.auditStatus)" class="view-left-tou" :style="{background: colorMap[item.auditStatus]}">
						<image class="image-left-tou" :src="imageMap[item.auditStatus]"></image>
						{{textMap[item.auditStatus]}}
					</view>
					<view v-if="[270].includes(item.auditStatus)" class="text-24-hour">*请等待操作人员提交审核</view>
					<view v-if="[271].includes(item.auditStatus)&&item.pickupMethod==1" class="text-24-hour">预约提货时间:{{item.pickupTime||''}}</view>
					<view v-if="[271].includes(item.auditStatus)&&item.pickupMethod==2" class="text-24-hour">{{item.deadlineForMailing||''}}前发货</view>
					<view v-if="[272].includes(item.auditStatus)" class="text-24-hour">*请等待操作人员重新提交审核</view>
					<view v-if="[277].includes(item.auditStatus)" class="text-24-hour">*超时用户未提货</view>
					<view class="view-button-box">
						<button class="label-blue" v-if="[271].includes(item.auditStatus)" @click="openConfirmOut(item.consignCategoryCountDTOList,item.publishId)">同意出库</button>
						<button class=" label-white" v-if="[271].includes(item.auditStatus)" @click="openRejectAuditPickup(item.publishId)">拒绝</button>
					</view>
				</view>
			</view>
		</z-paging>
		<beginAudit v-if="ifBeginAudit" :ifFirst="ifFirst" :publishId="String(publishId)" @close="ifBeginAudit=false" @reloadPage="reloadMethod" />
		<rejectAudit v-if="ifRejectAudit" :publishId="String(publishId)" @close="ifRejectAudit=false;" @reloadPage="reloadMethod" />
		<deliverGoods v-if="ifDeliverGoods" :publishId="String(publishId)" @close="ifDeliverGoods=false" @reloadPage="reloadMethod" />
		<beginAuditPickup v-if="ifBeginAuditPickup" :ifFirst="ifFirst" :publishId="String(publishId)" @close="ifBeginAuditPickup=false" @reloadPage="reloadMethod" />
		<rejectAuditPickup v-if="ifRejectAuditPickup" :publishId="String(publishId)" @close="ifRejectAuditPickup=false;" @reloadPage="reloadMethod" />
		<deliverGoodsPickup v-if="ifDeliverGoodsPickup" :publishId="String(publishId)" @close="ifDeliverGoodsPickup=false" @reloadPage="reloadMethod" />
		<self-confirm ref="customConfirmAdd" title="同意入库" @sumitEvent="confirmAdd">
			<view class="view-qd-box">
				<view class="view-grey-box">
					<view class="center-style">
						<view>
							<view class="text-grey">标签:</view>
							<view class="text-black" v-for="(tag,index) in consignCategoryCountDTOList">{{tag.tagName}}</view>
						</view>
						<view class="shu-center-style" style="margin-left: 50rpx;">
							<view class="text-grey">入库数量:</view>
							<view class="text-black" v-for="(tag,index) in consignCategoryCountDTOList">{{tag.approveQualifiedCount}}{{tag.unit}}</view>
						</view>
					</view>
				</view>
				<view class="text-sfqd">是否确定入库已审核的数据？</view>
			</view>
		</self-confirm>
		<self-confirm ref="customConfirmOut" title="同意出库" @sumitEvent="confirmOut">
			<view class="view-qd-box">
				<view class="view-grey-box">
					<view class="center-style">
						<view>
							<view class="text-grey">标签:</view>
							<view class="text-black" v-for="(tag,index) in consignCategoryCountDTOList">{{tag.tagName}}</view>
						</view>
						<view class="shu-center-style" style="margin-left: 50rpx;">
							<view class="text-grey">出库数量:</view>
							<view class="text-black" v-for="(tag,index) in consignCategoryCountDTOList">{{tag.count}}{{tag.unit}}</view>
						</view>
					</view>
				</view>
				<view class="text-sfqd">是否确定出库已审核的数据？</view>
			</view>
		</self-confirm>
	</view>
</template>

<!-- 
	//寄售入库状态 approveStatus
    //寄售审批状态
    CONSIGN_APPROVE_DELIVERING(151, "发货中", "用户填了发货订单号后", 0),
    CONSIGN_APPROVE_AUDITING(152, "审核中", "操作员收到货拍照审核", 0),
    //分三种情况审核入库
    CONSIGN_APPROVE_AUDIT_PART_SUCCESS(153, "部分退货", "同意入库-部分入库-》部分退货", 153),
    CONSIGN_APPROVE_AUDIT_FAILING(154, "待退货", "同意入库-全部退货-》待退货", 153),
    CONSIGN_APPROVE_OVER(155, "已完成", "同意入库-全部入库-》已完成", 153),
    CONSIGN_APPROVE_RETURNING(156, "退货中", "操作员填写退货单-查看物流", 0),
    CONSIGN_APPROVE_RECEIPT(157, "已完成", "用户签收", 157),
    CONSIGN_APPROVE_RECEIPT_AUTO(158, "已完成", "超时系统自动签收", 157),

    //寄售审核状态 auditStatus
    CONSIGN_AUDIT_DELIVERING(251, "发货中", "待审核", 0),
    CONSIGN_AUDIT_AUDITING(252, "审核中", "可操作：同意入库｜拒绝", 252),
    CONSIGN_AUDIT_REFUSE(262, "审核中", "拒绝后等待操作人员重新审核", 252),
    //审核后有三种情况
    CONSIGN_AUDIT_OVER(253, "审核结束", "同意入库-入库成功", 0), 
-->

<!-- 
	//寄售提货-审批：
    //待审核，审核中，超时未提货
    //待审核（邮寄），待发货，发货中，
    CONSIGN_PICKUP_APPROVE_WAITING(170, "待审批", "提交提货申请-预约现场提货70|邮寄提货80", 0),
    CONSIGN_PICKUP_APPROVE_ING(171, "审核中", "提交审批后-171", 0),
    CONSIGN_PICKUP_APPROVE_WAIT_PICKUP(172, "待提货", "审核通过273-待现场提货", 0),
    CONSIGN_PICKUP_APPROVE_WAIT_DELIVER(173, "待发货", "审核通过273-邮寄提货-待发货173", 0),
    CONSIGN_PICKUP_APPROVE_DELIVERING(174, "发货中", "审批人填完提货发货单,用户的提货状态变为->81邮寄中", 0),
    CONSIGN_PICKUP_APPROVE_TIMEOUT(177, "超时未提货", "审核通过273-预约现场提货超过一定时间（当天）后-刷新为超时未提货", -1),
    CONSIGN_PICKUP_APPROVE_COMPLETE(178, "已完成", "审核通过273-现场提货后", 0),
    CONSIGN_PICKUP_APPROVE_COMPLETE_MAILING(179, "已完成", "审核通过273-邮寄提货-88,89操作后置179", 0),

    //寄售提货-审核：
    //待审核，审核中，审核通过，审核不通过
    CONSIGN_PICKUP_AUDIT_WAITING(270, "待审核", "提交提货申请-预约现场提货70|邮寄提货80", 0),
    CONSIGN_PICKUP_AUDIT_ING(271, "审核中", "提交审批后-271，才可以操作审核", 0),
    CONSIGN_PICKUP_AUDIT_REFUSE(272, "审核中", "审核未通过-272", 0),
    CONSIGN_PICKUP_AUDIT_PASS(273, "审核结束", "审核通过-273", 0),
    CONSIGN_PICKUP_AUDIT_TIMEOUT(277, "超时未提货", "审核通过273-预约现场提货超过一定时间（当天）后-刷新为超时未提货", -1),
-->

<script setup>
	import { ref, computed } from "vue";
	import { onLoad } from "@dcloudio/uni-app";
	import customRefresher from '@/components/custom-refresher/custom-refresher.vue';
	import customNomore from '@/components/custom-nomore/custom-nomore.vue';
	import { approveList, auditList, auditAgree, pickupAuditAgree, pickupApproveList, pickupAuditList } from '@/api/publish/publish.js';
	import beginAudit from '../components/beginAudit.vue';
	import beginAuditPickup from '../components/beginAuditPickup.vue';
	import rejectAudit from '../components/rejectAudit.vue';
	import rejectAuditPickup from '../components/rejectAuditPickup.vue';
	import deliverGoods from '../components/deliverGoods.vue';
	import deliverGoodsPickup from '../components/deliverGoodsPickup.vue';
	import store from '@/store';
	const nickName = computed(() => store.state.user.nickName);
	const nameType = ref('');
	const pagingRecord = ref(null);
	const dataList = ref([]);
	const tabList = ref();

	const opTypeList = ref(
		[{ name: '入库', code: 'warehousing' }, { name: '提货', code: 'pickup' }]
	);
	const opCode = ref('warehousing');

	const tabCode = ref(0);
	const auditType = ref('approve');

	const publishId = ref('');

	const reloadMethod = () => {
		pagingRecord.value.reload();
	}
	const consignCategoryCountDTOList = ref([]);

	//确认入库
	const customConfirmAdd = ref(null);
	const openConfirmAdd = (consignCategoryCountDTOTempList, id) => {
		consignCategoryCountDTOList.value = consignCategoryCountDTOTempList;
		publishId.value = id;
		customConfirmAdd.value.open();
	}
	const confirmAdd = async () => {
		try {
			uni.showLoading({});
			customConfirmAdd.value.close();
			const res = await auditAgree({ publishId: publishId.value });
			if (res.code == 200) {
				pagingRecord.value.reload();
			}
		} catch (error) {
			console.error('操作失败:', error);
		} finally {
			uni.hideLoading();
		}
	}

	//确认出库
	const customConfirmOut = ref(null);
	const openConfirmOut = (consignCategoryCountDTOTempList, id) => {
		consignCategoryCountDTOList.value = consignCategoryCountDTOTempList;
		publishId.value = id;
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

	//入库开始审核 重新审核
	const ifBeginAudit = ref(false);
	const ifFirst = ref(true);
	const openBeginAudit = (id) => {
		publishId.value = id;
		ifFirst.value = true;
		ifBeginAudit.value = true;
	}
	const renewBeginAudit = (id) => {
		publishId.value = id;
		ifFirst.value = false;
		ifBeginAudit.value = true;
	}

	//提货开始审核 重新审核
	const ifBeginAuditPickup = ref(false);
	const openBeginAuditPickup = (id) => {
		publishId.value = id;
		ifFirst.value = true;
		ifBeginAuditPickup.value = true;
	}
	const renewBeginAuditPickup = (id) => {
		publishId.value = id;
		ifFirst.value = false;
		ifBeginAuditPickup.value = true;
	}

	//拒绝入库审核
	const ifRejectAudit = ref(false);
	const openRejectAudit = (id) => {
		publishId.value = id;
		ifRejectAudit.value = true;
	}

	//拒绝出库审核
	const ifRejectAuditPickup = ref(false);
	const openRejectAuditPickup = (id) => {
		publishId.value = id;
		ifRejectAuditPickup.value = true;
	}

	//退货发货
	const ifDeliverGoods = ref(false);
	const openDeliverGoods = (id) => {
		publishId.value = id;
		ifDeliverGoods.value = true;
	}

	//提货发货
	const ifDeliverGoodsPickup = ref(false);
	const openDeliverGoodsPickup = (id) => {
		publishId.value = id;
		ifDeliverGoodsPickup.value = true;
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
		151: '#FFC400',
		152: '#FFC400',
		153: '#FF5500',
		154: '#FF5500',
		156: '#FF5500',
		251: '#FFC400',
		252: '#FFC400',
		253: '#0ECBB3',
		262: '#FFC400 ',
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
		151: '发货中',
		152: '审核中',
		153: '部分退货',
		154: '待退货',
		156: '退货中',
		251: '发货中',
		252: '审核中',
		253: '审核结束',
		262: '审核中',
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

	const checkTab = (code) => {
		tabCode.value = code;
		pagingRecord.value.reload();
	}

	const checkOpTab = (code) => {
		if (opCode.value === code) return
		opCode.value = code;
		dealTabList();
		pagingRecord.value.reload();
	}

	const clickQuit = () => {
		uni.navigateBack({ delta: 1 })
	}

	const viewLogisticsTrail = (item) => {
		let trackingCompany = '';
		let trackingNumbers = item.trackingNumber || '';
		let toAddress = item.consignReceiverAddress || '';
		let phone = item.consignReceiverPhone || '';
		const url = `/pages/consignmentWarehouse/logisticsTrail/logisticsTrail?trackingCompany=${trackingCompany}&trackingNumbers=${trackingNumbers}&toAddress=${toAddress}&phone=${phone}`
		uni.navigateTo({ url })
	}

	const viewLogisticsTrailTh = (item) => {
		let trackingCompany = '';
		let trackingNumbers = item.returnTrackingNumber || '';
		let toAddress = item.returnAddress || '';
		let phone = item.returnPhone || '';
		const url = `/pages/consignmentWarehouse/logisticsTrail/logisticsTrail?trackingCompany=${trackingCompany}&trackingNumbers=${trackingNumbers}&toAddress=${toAddress}&phone=${phone}`
		uni.navigateTo({ url })
	}

	const jumpWantFahuo = (item) => {
		let objStr = encodeURIComponent(JSON.stringify(item))
		uni.redirectTo({
			url: `/pages/consignmentWarehouse/wantDeliverGoods/wantDeliverGoods?objStr=${objStr}`
		})
	}
	const jumpRecordDetail = (id) => {
		if (opCode.value === 'warehousing') {
			uni.navigateTo({
				url: `/pages/audit/consignmentWarehouse/consignDetail/consignDetail?publishId=${id}&auditType=${auditType.value}`
			})
		} else if (opCode.value === 'pickup') {
			uni.navigateTo({
				url: `/pages/audit/consignmentWarehouse/consignPickupDetail/consignPickupDetail?publishId=${id}&auditType=${auditType.value}`
			})
		}

	}

	const queryList = async (pageNo, pageSize) => {
		try {
			let res = null;
			if (auditType.value === 'approve' && opCode.value === 'warehousing') {
				res = await approveList({ approveStatus: tabCode.value });
			} else if (auditType.value === 'audit' && opCode.value === 'warehousing') {
				res = await auditList({ auditStatus: tabCode.value });
			} else if (auditType.value === 'approve' && opCode.value === 'pickup') {
				res = await pickupApproveList({ approveStatus: tabCode.value });
			} else if (auditType.value === 'audit' && opCode.value === 'pickup') {
				res = await pickupAuditList({ auditStatus: tabCode.value });
			}
			if (res.code == 200) {
				pagingRecord.value.completeByNoMore(res.data.rows, !res.data.hasNext);
			} else {
				pagingRecord.value.completeByNoMore([], true);
			}
		} catch (error) {
			console.error('查询列表失败:', error);
			pagingRecord.value.complete(false);
		}
	}

	const dealTabList = () => {
		if (auditType.value === 'approve' && opCode.value === 'warehousing') {
			nameType.value = '操作人员';
			tabList.value = [
				{ name: '全部', code: 0, count: 0 },
				{ name: '待审核', code: 1, count: 0 },
				{ name: '审核中', code: 2, count: 0 },
				{ name: '审核结束', code: 3, count: 0 },
				{ name: '退货', code: 4, count: 0 },
			]
		} else if (auditType.value === 'audit' && opCode.value === 'warehousing') {
			nameType.value = '审核人员';
			tabList.value = [
				{ name: '全部', code: 0, count: 0 },
				{ name: '待审核', code: 1, count: 0 },
				{ name: '审核中', code: 2, count: 0 },
				{ name: '审核结束', code: 3, count: 0 }
			]
		} else if (auditType.value === 'approve' && opCode.value === 'pickup') {
			nameType.value = '操作人员';
			tabList.value = [
				{ name: '全部', code: 0, count: 0 },
				{ name: '待审核', code: 1, count: 0 },
				{ name: '审核中', code: 2, count: 0 },
				{ name: '已完成', code: 3, count: 0 },
				{ name: '未提货', code: 4, count: 0 },
			]
		} else if (auditType.value === 'audit' && opCode.value === 'pickup') {
			nameType.value = '审核人员';
			tabList.value = [
				{ name: '全部', code: 0, count: 0 },
				{ name: '待审核', code: 1, count: 0 },
				{ name: '审核中', code: 2, count: 0 },
				{ name: '审核结束', code: 3, count: 0 },
				{ name: '未提货', code: 4, count: 0 }
			]
		}
		tabCode.value = 0;
	}

	onLoad((options) => {
		auditType.value = options.auditType;
		dealTabList();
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

	.page-record {
		width: 100vw;
		height: 100vh;
		display: flex;
		flex-direction: column;
		background: #F8F8F8;
		font-family: PingFangSC, PingFang SC;

		.view-head {
			width: 100vw;
			background: #0F6EFF;

			.view-tou {
				display: flex;
				align-items: center;
				justify-content: space-between;
				position: relative;
				height: 50rpx;
				margin-top: 116rpx;
				padding: 0 28rpx;

				.view-tou-name {
					font-weight: 400;
					font-size: 30rpx;
					color: #FFFFFF;
					line-height: 30rpx;
				}
			}

			.view-xuan {
				display: flex;
				padding-top: 36rpx;
				background: #FFFFFF;
				height: 90rpx;
				border-radius: 24rpx 24rpx 0rpx 0rpx;

				.view-xuan-box {
					display: flex;
					flex-direction: column;
					align-items: center;
					margin: 0 auto;
				}

				.view-xuan-name {
					font-weight: 600;
					font-size: 30rpx;
					color: #2C2E3A;
					line-height: 30rpx;
				}

				.view-no-xuan-name {
					font-weight: 400;
					font-size: 30rpx;
					color: #ABABAB;
					line-height: 30rpx;
					margin-top: 4rpx;
				}

				.view-yellow {
					width: 52rpx;
					height: 8rpx;
					background: linear-gradient(270deg, #FFF8DF 0%, #FFC400 100%);
					border-radius: 4rpx;
					margin-top: 4rpx;
				}

				.view-no-yellow {
					width: 52rpx;
					height: 8rpx;
					border-radius: 4rpx;
					margin-top: 4rpx;
				}
			}

			.view-op {
				display: flex;
				padding-top: 30rpx;
				height: 78rpx;
				border-radius: 24rpx 24rpx 0rpx 0rpx;

				.view-op-box {
					display: flex;
					flex-direction: column;
					align-items: center;
					margin: 0 auto;
				}

				.view-xuan-name {
					font-weight: 600;
					font-size: 34rpx;
					color: #FFFFFF;
					line-height: 34rpx;
				}

				.view-no-xuan-name {
					font-weight: 400;
					font-size: 30rpx;
					color: #FFFFFF;
					line-height: 30rpx;
				}

				.view-yellow {
					width: 52rpx;
					height: 8rpx;
					background: linear-gradient(270deg, #FFF8DF 0%, #FFC400 100%);
					border-radius: 4rpx;
					margin-top: 4rpx;
				}

				.view-no-yellow {
					width: 52rpx;
					height: 8rpx;
					border-radius: 4rpx;
					margin-top: 4rpx;
				}
			}
		}

		.view-paging {
			flex: 1;
			width: 100vw;
			padding: 0 28rpx;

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

				.view-button-box {
					display: flex;
					flex-direction: row-reverse;
					column-gap: 24rpx;

					button {
						height: 56rpx;
						border-radius: 28rpx;
						margin: 0;
						font-family: PingFangSC, PingFang SC;
						font-weight: 400;
						font-size: 28rpx;
						line-height: 28rpx;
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

					.label-blue {
						background: #0F6EFF;
						color: #FFFFFF;
					}

					.label-white {
						background: #FFFFFF;
						color: #2C2E3A;
						border: 2rpx solid #D8D8D8;
					}
				}

				.view-ban-yuan {
					width: 44rpx;
					height: 44rpx;
					background: #F8F8F8;
					border-radius: 100%;
				}

				.view-line {
					flex: 1;
					height: 1rpx;
					border-bottom: 2rpx dashed #F3F3F3;
				}

				.text-kddh-mz {
					font-weight: 400;
					font-size: 28rpx;
					color: #2C2E3A;
					line-height: 28rpx;
				}

				.text-kddh {
					font-weight: 400;
					font-size: 28rpx;
					color: #BF7D2B;
					line-height: 28rpx;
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
					font-size: 24rpx;
					color: #2C2E3A;
					line-height: 24rpx;
					margin-top: 20rpx;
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