<template>
	<view class="page-record">
		<view class="view-head">
			<view class="view-tou">
				<image @click="backClick" class="image-back" src="/static/images/head/back_image.png"></image>
				<view class="view-tou-name">记录</view>
			</view>
			<view class="view-xuan">
				<view class="view-xuan-box" @click="checkTab(0)">
					<view :class="xuanType===0?'view-xuan-name':'view-no-xuan-name'">入库记录</view>
					<view :class="xuanType===0?'view-yellow':'view-no-yellow'"></view>
				</view>
				<view class="view-xuan-box" @click="checkTab(2)">
					<view :class="xuanType===2?'view-xuan-name':'view-no-xuan-name'">交易记录</view>
					<view :class="xuanType===2?'view-yellow':'view-no-yellow'"></view>
				</view>
				<view class="view-xuan-box" @click="checkTab(1)">
					<view :class="xuanType===1?'view-xuan-name':'view-no-xuan-name'">提货记录</view>
					<view :class="xuanType===1?'view-yellow':'view-no-yellow'"></view>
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
				<view class="view-record-box" v-if="xuanType===0">
					<view style="display: flex;" @click="jumpRecordInDetail(item.publishId)">
						<image class="image-ls" :src="item.firstItemImageUrl" mode="aspectFit"></image>
						<view style="display: flex; flex-direction: column;">
							<view class="view-black">{{item.productName}}</view>
							<view class="view-grey" v-for="(tagVo,indexTag) in item.recordInItemList">
								{{tagVo.tagName}}:{{tagVo.consignCount}}{{tagVo.unit}}
							</view>
							<view class="view-little-grey">{{item.createTime}}</view>
						</view>
					</view>
					<image v-if="[56].includes(item.consignStatus)" class="image-zhang" src="/static/images/consignmentWarehouse/yi-wancheng.png" mode="heightFix"></image>
					<image v-if="[59].includes(item.consignStatus)" class="image-zhang" src="/static/images/consignmentWarehouse/yi-quxiao.png" mode="heightFix"></image>
					<view v-if="[49,50,51,52,53,54,55].includes(item.consignStatus)" class="view-left-tou" :style="{background: colorMap[item.consignStatus]}">
						<image class="image-left-tou" :src="imageMap[item.consignStatus]"></image>{{textMap[item.consignStatus]}}
					</view>
					<view v-if="[52].includes(item.consignStatus)" class="text-24-hour">*平台将在72小时内完成藏品的验货与入库流程</view>
					<view v-if="[55].includes(item.consignStatus)" class="text-24-hour">*审核已完成，稍后货品会完成入库</view>
					<view v-if="[53].includes(item.consignStatus)" class="text-24-hour">*货品有部分退货，请点击查看详情</view>
					<view v-if="[54].includes(item.consignStatus)" class="text-24-hour">*货品未通过审核已全部退回，请点击查看详</view>
					<view class="view-button-box">
						<label v-if="[53,54].includes(item.consignStatus)" class="label-yellow" @click="customConfirmSh.open();publishId=item.publishId;">确认收货</label>
						<label v-if="[51].includes(item.consignStatus)" class="label-yellow" @click="viewLogisticsTrail(item)">查看物流</label>
						<label v-if="[49].includes(item.consignStatus)" class="label-yellow" @click="jumpPayPop(item)">去支付</label>
						<label v-if="[50].includes(item.consignStatus)" class="label-yellow" @click="jumpWantFahuo(item)">去发货</label>
						<label v-if="[49,50].includes(item.consignStatus)" class="label-white" @click="customConfirmQx.open();publishId=item.publishId;">取消</label>
					</view>
				</view>
				<view class="view-record-box" v-if="xuanType===1">
					<view style="display: flex;" @click="jumpRecordOutDetail(item.publishId)">
						<image class="image-ls" :src="item.firstItemImageUrl" mode="aspectFit"></image>
						<view style="display: flex; flex-direction: column;">
							<view class="view-black">{{item.productName}}</view>
							<view class="view-grey" v-for="(tagVo,indexTag) in item.recordOutItemList">
								{{tagVo.tagName}}:{{tagVo.consignCount}}{{tagVo.unit}}
							</view>
							<view class="view-little-grey">{{item.createTime}}</view>
						</view>
					</view>
					<image v-if="[90].includes(item.consignStatus)" class="image-zhang" src="/static/images/consignmentWarehouse/yi-wancheng.png" mode="heightFix"></image>
					<image v-if="[59].includes(item.consignStatus)" class="image-zhang" src="/static/images/consignmentWarehouse/yi-quxiao.png" mode="heightFix"></image>
					<view v-if="[70,71,69,80,81,88,89].includes(item.consignStatus)" class="view-left-tou" :style="{background: colorMap[item.consignStatus]}">
						<image class="image-left-tou" :src="imageMap[item.consignStatus]"></image>{{textMap[item.consignStatus]}}
					</view>
					<view v-if="[70,71].includes(item.consignStatus)" class="text-24-hour">预约提货时间:{{item.pickupTime}}</view>
					<view v-if="[81].includes(item.consignStatus)&&[174].includes(item.approveStatus)" class="text-24-hour">已发货</view>
					<view v-if="[80].includes(item.consignStatus)" class="text-24-hour">{{item.deadlineForMailing}}前发货</view>
					<view v-if="[177].includes(item.approveStatus)" class="text-cs">预约已超时</view>
					<view class="view-button-box">
						<label v-if="[71,81].includes(item.consignStatus)&&[273].includes(item.auditStatus)" class="label-yellow" @click="customConfirmTh.open();publishId=item.publishId;">完成提货</label>
						<label v-if="[81,88,89].includes(item.consignStatus)&&item.pickupMethod==2" class="label-white" @click="viewLogisticsTrail(item)">查看物流</label>
						<label v-if="[69].includes(item.consignStatus)" class="label-white" @click="clickReTakeDelivery(item.productName)">重新预约</label>
						<label v-if="[70,80].includes(item.consignStatus)&&item.orderStatus==0" class="label-white" @click="customConfirmThQx.open();publishId=item.publishId;">取消</label>
					</view>
				</view>
				<view class="view-record-box" v-if="xuanType===2">
					<view style="display: flex;">
						<image class="image-ls" :src="item.itemImageUrl" mode="aspectFit"></image>
						<view style="display: flex; flex-direction: column; flex: 1;">
							<view class="view-black">{{item.productName}}</view>
							<view class="between-style">
								<view class="view-grey">标签:{{dealLabelInfos(item.labelInfos)}}</view>
							</view>
							<view class="between-style" style="margin-top: 18rpx;">
								<view style="margin-top: 0;" class="view-grey">单价:¥{{(item.total/item.quantity).toFixed(2)}}</view>
								<view class="view-jine">总金额:¥{{item.total}}</view>
							</view>
							<view class="between-style" style="margin-top: 18rpx;">
								<view style="margin-top: 0;" class="view-little-grey">{{item.finishTime}}</view>
								<view :class="item.isBuyer?'view-shul-red':'view-shul-green'">数量:{{item.isBuyer?'+':'-'}}{{item.quantity}}{{item.orderUnit}}</view>
							</view>
						</view>
					</view>
				</view>
			</view>
		</z-paging>

		<self-confirm ref="customConfirmSh" title="确认收货" @sumitEvent="confirmSh">
			<view style="width: 100%; display: flex; justify-content: center;">是否确定收货？</view>
		</self-confirm>
		<self-confirm ref="customConfirmQx" title="确认取消" @sumitEvent="cancleAdd">
			<view style="width: 100%; display: flex; justify-content: center;">是否确定取消入库？</view>
		</self-confirm>
		<self-confirm ref="customConfirmThQx" title="确认取消提货" @sumitEvent="cancleThQx">
			<view style="width: 100%; display: flex; justify-content: center;">是否确定取消提货？</view>
		</self-confirm>
		<self-confirm ref="customConfirmTh" title="确认取消" @sumitEvent="confirmTh">
			<view style="width: 100%; display: flex; justify-content: center;">是否确定完成提货？</view>
		</self-confirm>
		<PayPop v-if="payHave" @close="closePayPop" :orderCode="orderCode" :price="totalPrice" :type="3" :orderPageStatus="801" />
	</view>
</template>

<!-- 
	consignStatus
    CONSIGN_APPROVE_NO_DELIVERY(49, "待支付", "", 0),
    CONSIGN_APPROVE_NO_DELIVERY(50, "待发货", "入库未发货", 0),
    CONSIGN_DELIVERING(51, "发货中", "用户填了发货订单号后|151|251", 0),
    CONSIGN_AUDITING(52, "审核中", "", 0),
    //分三种情况入库
    CONSIGN_AUDITING_PART_SUCCESS(53, "部分退货", "部分入库-》部分退货", 53),
    CONSIGN_AUDITING_FAILING(54, "待退货", "全部退货-》待退货", 53),
    CONSIGN_IN_STORAGING(55, "入库中", "全部审核通过入库-待同步入库", 0),
    //增加入库中，将已入库-》已完成（包含全部入库，部分入库，全部退货三种情况）
    CONSIGN_IN_STORAGE(56, "已完成", "全部审核通过入库", 0),
    CONSIGN_CANCEL(59, "已取消", "发货前取消", 0), 
-->

<!-- 
	//region 寄售-提货状态
	//现场提货
	CONSIGN_PICKUP_PREPARE(70, "待提货", "提交提货申请-预约现场提货", 0),
	CONSIGN_PICKUP_TO_BE_DONE(71, "待完成", "审核通过-273-后-显示待完成", 0),
	CONSIGN_PICKUP_NONE(69, "待预约", "提货超时-过了提货日期当天算超时-预扣提货库存退回", -1),
	//邮寄提货
	CONSIGN_PICKUP_TO_BE_MAILED(80, "待邮寄", "提交提货申请-邮寄提货", 0),
	CONSIGN_PICKUP_MAILING(81, "邮寄中", "审核通过->审批人填完提货发货单->发货中174-邮寄中", 0),
	CONSIGN_PICKUP_OUT_STOCKING(88, "系统出库中", "点击->提货已完成（现场提货｜邮寄）-", 0),
	CONSIGN_PICKUP_TIMEOUT_COMPLETE(89, "系统出库中", "超时完成-审批通过的，过了提货时间｜发货超过N天，刷新为超时完成", -1),
	CONSIGN_PICKUP_OUT_STOCK_COMPLETE(90, "已完成", "超时完成-审批通过的，过了提货时间｜发货超过N天，刷新为超时完成", -1),
-->

<script setup>
	import { ref } from "vue";
	import { onLoad } from "@dcloudio/uni-app";
	import customRefresher from '@/components/custom-refresher/custom-refresher.vue';
	import customNomore from '@/components/custom-nomore/custom-nomore.vue';
	import { consignRecordIn, consignRecordOut, cancelConsignDelivery, confirmReturnDelivery, pickupComplete, cancelPickup, updatePickupAddress } from '@/api/publish/publish.js';
	import { saveWarehouseOrder, storageJyOrderList } from '@/api/order/order.js';
	import PayPop from '@/components/payPop/PayPop.vue';
	import { toast, dealLabelInfos } from "@/utils/common";
	const xuanType = ref(0);
	const pagingRecord = ref(null);
	const dataList = ref([]);
	const productCategoryId = ref('');

	//支付编码相关
	const orderCode = ref(0);
	const totalPrice = ref(0);
	const payHave = ref(false);

	const closePayPop = () => {
		payHave.value = false;
	}
	const jumpPayPop = async (item) => {
		orderCode.value = item.whOrderCodes || '';
		totalPrice.value = item.totalFee || '';
		if (!orderCode.value) {
			const resSave = await saveWarehouseOrder({ publishId: item.publishId });
			if (resSave.code !== 200) {
				toast(resSave.msg)
				return
			}
			orderCode.value = resSave.data.orderCode;
			totalPrice.value = resSave.data.totalPrice;
		}
		payHave.value = true;
	}

	const imageMap = ref({
		49: '/static/images/consignmentWarehouse/left-qianbao.png',
		50: '/static/images/consignmentWarehouse/left-fangkuai.png',
		51: '/static/images/consignmentWarehouse/left-clock.png',
		52: '/static/images/consignmentWarehouse/left-gth.png',
		53: '/static/images/consignmentWarehouse/left-gth.png',
		54: '/static/images/consignmentWarehouse/left-car.png',
		55: '/static/images/consignmentWarehouse/left-car.png',
		70: '/static/images/consignmentWarehouse/left-clock.png',
		71: '/static/images/consignmentWarehouse/left-clock.png',
		69: '/static/images/consignmentWarehouse/left-clock.png',
		80: '/static/images/consignmentWarehouse/left-clock.png',
		81: '/static/images/consignmentWarehouse/left-car.png',
		88: '/static/images/consignmentWarehouse/left-car.png',
		89: '/static/images/consignmentWarehouse/left-car.png'
	});

	const colorMap = ref({
		49: '#FFC400',
		50: '#FF5500',
		51: '#FFC400',
		52: '#FFC400',
		53: '#FF5500',
		54: '#FF5500',
		55: '#FFC400',
		70: '#FFC400',
		71: '#FFC400',
		69: '#FF5500',
		80: '#FFC400',
		81: '#FFC400',
		88: '#FFC400',
		89: '#FFC400'
	});
	const textMap = ref({
		49: '待支付',
		50: '待发货',
		51: '发货中',
		52: '审核中',
		53: '部分退货',
		54: '待退货',
		55: '入库中',
		70: '待提货',
		71: '待完成',
		69: '待预约',
		80: '待邮寄',
		81: '邮寄中',
		88: '系统出库中',
		89: '系统出库中'
	});

	const customConfirmSh = ref(null);
	const customConfirmQx = ref(null);
	const customConfirmTh = ref(null);
	const customConfirmThQx = ref(null);
	const publishId = ref('');

	const checkTab = (type) => {
		xuanType.value = type;
		pagingRecord.value.reload();
	}

	const clickReTakeDelivery = (productName) => {
		uni.navigateTo({
			url: `/pages/consignmentWarehouse/takeDelivery/takeDelivery?productName=${productName}`
		})
	}

	const viewLogisticsTrail = (item) => {
		let trackingCompany = '';
		let trackingNumbers = item.trackingNumbers || '';
		let toAddress = item.toAddress || '';
		let phone = item.phone || '';
		const url = `/pages/consignmentWarehouse/logisticsTrail/logisticsTrail?trackingCompany=${trackingCompany}&trackingNumbers=${trackingNumbers}&toAddress=${toAddress}&phone=${phone}`
		uni.navigateTo({ url })
	}

	const jumpWantFahuo = (item) => {
		let objStr = encodeURIComponent(JSON.stringify(item))
		uni.navigateTo({
			url: `/pages/consignmentWarehouse/wantDeliverGoods/wantDeliverGoods?objStr=${objStr}`
		})
	}

	const cancleAdd = async () => {
		try {
			uni.showLoading({ title: '取消中' })
			const res = await cancelConsignDelivery({ publishId: publishId.value });
			pagingRecord.value.reload();
			customConfirmQx.value.close();
		} catch (error) {
			console.error('取消入库失败:', error);
		} finally {
			uni.hideLoading();
		}
	}

	const cancleThQx = async () => {
		try {
			uni.showLoading({ title: '取消中' })
			const res = await cancelPickup({ publishId: publishId.value });
			pagingRecord.value.reload();
			customConfirmThQx.value.close();
		} catch (error) {
			console.error('取消入库失败:', error);
		} finally {
			uni.hideLoading();
		}
	}

	const confirmSh = async () => {
		try {
			uni.showLoading({ title: '确认中' })
			const res = await confirmReturnDelivery({ publishId: publishId.value });
			pagingRecord.value.reload();
			customConfirmSh.value.close();
		} catch (error) {
			console.error('确认收货失败:', error);
		} finally {
			uni.hideLoading();
		}
	}

	const confirmTh = async () => {
		try {
			uni.showLoading({ title: '确认中' })
			const res = await pickupComplete({ publishId: publishId.value });
			pagingRecord.value.reload();
			customConfirmSh.value.close();
		} catch (error) {
			console.error('完成提货失败:', error);
		} finally {
			uni.hideLoading();
		}
	}

	const jumpRecordInDetail = (id) => {
		// uni.navigateTo({
		// 	url: `/pages/consignmentWarehouse/addDetail/addDetail?publishId=${id}`
		// })
	}
	const jumpRecordOutDetail = (id) => {
		uni.navigateTo({
			url: `/pages/consignmentWarehouse/takeDeliveryDetail/takeDeliveryDetail?publishId=${id}`
		})
	}

	const queryList = async (pageNo, pageSize) => {
		try {
			if (xuanType.value == 0) {
				const res = await consignRecordIn();
				let recordInList = res.data.recordInList || [];
				recordInList.forEach(p => {
					let recordInItemList = p.recordInItemList || [];
					p.firstItemImageUrl = recordInItemList[0].firstItemImageUrl;
					p.productName = recordInItemList[0].productName;
				})
				pagingRecord.value.completeByNoMore(recordInList, true);
			} else if (xuanType.value == 1) {
				const res = await consignRecordOut();
				let recordOutList = res.data.recordOutList || [];
				recordOutList.forEach(p => {
					if (p.orderStatus == 1) {
						p.consignStatus = 59;
					}
					let recordOutItemList = p.recordOutItemList || [];
					p.firstItemImageUrl = recordOutItemList[0].firstItemImageUrl;
					p.productName = recordOutItemList[0].productName;
				})
				pagingRecord.value.completeByNoMore(recordOutList, true);
			} else if (xuanType.value == 2) {
				const res = await storageJyOrderList({ productId: productCategoryId.value, pageNum: pageNo, pageSize: pageSize });
				pagingRecord.value.completeByNoMore(res.data.rows, !res.data.hasNext);
			}
		} catch (error) {
			console.error('查询列表失败:', error);
			pagingRecord.value.complete(false);
		}
	}

	const backClick = () => {
		uni.navigateBack({ delta: 1 })
	}
	onLoad((options) => {
		productCategoryId.value = options.productCategoryId || ''
		xuanType.value = Number(options.xuanType) || 0;
	})
</script>

<style scoped lang="scss">
	.center-style {
		display: flex;
		align-items: center;
		justify-content: center;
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
			// height: 252rpx;
			background: #FFFFFF;

			.view-tou {
				display: flex;
				align-items: center;
				justify-content: center;
				position: relative;
				height: 50rpx;
				margin-top: 126rpx;

				.image-back {
					width: 48rpx;
					height: 48rpx;
					position: absolute;
					left: 16rpx;
				}

				.view-tou-name {
					font-weight: 500;
					font-size: 34rpx;
					color: #2C2E3A;
					line-height: 34rpx;
				}
			}

			.view-xuan {
				margin-top: 46rpx;
				display: flex;
				margin-bottom: 4rpx;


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
					// border: 1rpx solid;
					margin-right: 16rpx;
				}

				.view-shul-red {
					font-weight: 400;
					font-size: 26rpx;
					color: #FF5500;
					line-height: 26rpx;
				}

				.view-shul-green {
					font-weight: 400;
					font-size: 26rpx;
					color: #29C96E;
					line-height: 26rpx;
				}

				.view-jine {
					font-weight: 400;
					font-size: 26rpx;
					color: #2C2E3A;
					line-height: 26rpx;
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
					margin-top: 10rpx;

					.label-yellow {
						padding: 14rpx 28rpx;
						background: #FFC400;
						border-radius: 28rpx;
						font-weight: 400;
						font-size: 28rpx;
						color: #FFFFFF;
						line-height: 28rpx;
						display: inline-flex;
					}

					.label-white {
						padding: 14rpx 28rpx;
						border-radius: 28rpx;
						border: 2rpx solid #D8D8D8;
						font-weight: 400;
						font-size: 28rpx;
						color: #2C2E3A;
						line-height: 28rpx;
						display: inline-flex;
					}
				}
			}
		}
	}
</style>