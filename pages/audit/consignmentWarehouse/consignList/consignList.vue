<template>
	<view class="page-record">
		<view class="view-head">
			<view class="view-tou">
				<view class="view-tou-name">操作人员:账户名</view>
				<view class="view-tou-name" @click="clickQuit">退出</view>
			</view>
			<view class="view-xuan">
				<view class="view-xuan-box" v-for="(item,index) in tabList" @click="checkTab(item.code)">
					<view :class="tabCode===item.code?'view-xuan-name':'view-no-xuan-name'">{{item.name}}</view>
					<view :class="tabCode===item.code?'view-yellow':'view-yellow-no'"></view>
				</view>
			</view>
		</view>
		<z-paging class="view-paging" ref="pagingRecord" v-model="dataList" :default-page-no="0" :default-page-size="10" :fixed="false" @query="queryList">
			<template #refresher="{ refresherStatus }">
				<customRefresher :status="refresherStatus" />
			</template>
			<template #loadingMoreNoMore>
				<customNomore />
			</template>
			<view v-for="(item,index) in dataList">
				<view class="view-record-box" v-if="auditType === 'approve'">
					<view style="display: flex;" @click="jumpRecordInDetail(item.publishId)">
						<image class="image-ls" :src="item.imageUrl"></image>
						<view style="display: flex; flex-direction: column;">
							<view class="view-black">{{item.productName}}</view>
							<view class="view-grey" v-for="(tagVo,indexTag) in item.consignCategoryCountDTOList">
								{{tagVo.tagName}}:{{tagVo.count}}对
							</view>
							<view class="view-little-grey">{{item.createTime}}</view>
						</view>
					</view>
					<image v-if="[155,157,158].includes(item.approveStatus)" class="image-zhang" src="/static/images/consignmentWarehouse/yi-wancheng.png" mode="heightFix"></image>
					<view v-if="[151,152,153,154,156].includes(item.approveStatus)" class="view-left-tou" :style="{background: colorMap[item.approveStatus]}">
						<image class="image-left-tou" :src="imageMap[item.approveStatus]"></image>
						{{textMap[item.approveStatus]}}
					</view>
					<view v-if="[152].includes(item.approveStatus)&&[252].includes(item.auditStatus)" class="text-24-hour">*审核人员已拒，请重新操作</view>
					<view v-if="[153].includes(item.approveStatus)" class="text-24-hour">*货品有部分退货</view>
					<view v-if="[154].includes(item.approveStatus)" class="text-24-hour">*货品需全部退货</view>
					<view v-if="[157].includes(item.approveStatus)" class="text-24-hour">*用户签收</view>
					<view v-if="[158].includes(item.approveStatus)" class="text-24-hour">*超时系统自动签收</view>
					<view class="view-button-box">
						<button class="label-blue" v-if="[151].includes(item.approveStatus)" @click="openBeginAudit">开始审核</button>
						<button class="label-blue" v-if="[151,156].includes(item.approveStatus)" @click="viewLogisticsTrail(item)">查看物流</button>
						<button class="label-blue" v-if="[153,154].includes(item.approveStatus)" @click="openDeliverGoods">去退货</button>
						<button class="label-blue" v-if="[152].includes(item.approveStatus)&&[252].includes(item.auditStatus)">重新审核</button>
					</view>
				</view>
				<view class="view-record-box" v-if="auditType === 'audit'">
					<view style="display: flex;" @click="jumpRecordInDetail(item.publishId)">
						<image class="image-ls" :src="item.imageUrl"></image>
						<view style="display: flex; flex-direction: column;">
							<view class="view-black">{{item.productName}}</view>
							<view class="view-grey" v-for="(tagVo,indexTag) in item.consignCategoryCountDTOList">
								{{tagVo.tagName}}:{{tagVo.count}}对
							</view>
							<view class="view-little-grey">{{item.createTime}}</view>
						</view>
					</view>
					<view v-if="[251,252,253,262].includes(item.auditStatus)" class="view-left-tou" :style="{background: colorMap[item.auditStatus]}">
						<image class="image-left-tou" :src="imageMap[item.auditStatus]"></image>
						{{textMap[item.auditStatus]}}
					</view>
					<view v-if="[52].includes(item.auditStatus)" class="text-24-hour">*平台将在72小时内完成藏品的验货与入库流程</view>
					<view class="view-button-box">
						<button class="label-blue" v-if="[251].includes(item.auditStatus)" @click="viewLogisticsTrail(item)">查看物流</button>
						<button class="label-blue" v-if="[252].includes(item.auditStatus)" @click="customConfirmAdd.open()">同意入库</button>
						<button class=" label-white" v-if="[252].includes(item.auditStatus)" @click="openRejectAudit">拒绝</button>
					</view>
				</view>
			</view>
		</z-paging>
		<beginAudit v-if="ifBeginAudit" @close="closeBeginAudit" />
		<rejectAudit v-if="ifRejectAudit" @close="closeRejectAudit" />
		<deliverGoods v-if="ifDeliverGoods" @close="closeDeliverGoods" />
		<self-confirm ref="customConfirm" title="退出账户" @sumitEvent="confirmQuit">
			<view style="width: 100%; display: flex; justify-content: center;">是否确定退出账户？</view>
		</self-confirm>
		<self-confirm ref="customConfirmAdd" title="同意入库">
			<view class="view-qd-box">
				<view class="view-grey-box">
					<view class="center-style">
						<view >
							<view class="text-grey">标签:</view>
							<view class="text-black">通货散对</view>
							<view class="text-black">标十对(非尾41)</view>
						</view>
						<view class="shu-center-style" style="margin-left: 20rpx;">
							<view class="text-grey">入库数量:</view>
							<view class="text-black">8对</view>
							<view class="text-black">8对</view>
						</view>
					</view>
				</view>
				<view class="text-sfqd">是否确定入库已审核的数据？</view>
			</view>
		</self-confirm>
	</view>
</template>

<!-- //寄售入库状态
approveStatus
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

auditStatus
    //寄售审核状态
    CONSIGN_AUDIT_DELIVERING(251, "发货中", "待审核", 0),
    CONSIGN_AUDIT_AUDITING(252, "审核中", "可操作：同意入库｜拒绝", 252),
    CONSIGN_AUDIT_REFUSE(262, "审核中", "拒绝后等待操作人员重新审核", 252),
    //审核后有三种情况
    CONSIGN_AUDIT_OVER(253, "审核结束", "同意入库-入库成功", 0), -->

<script setup>
	import { ref } from "vue";
	import { onLoad } from "@dcloudio/uni-app";
	import customRefresher from '@/components/custom-refresher/custom-refresher.vue';
	import customNomore from '@/components/custom-nomore/custom-nomore.vue';
	import { approveList, auditList } from '@/api/publish/publish.js';
	import beginAudit from '../components/beginAudit.vue';
	import rejectAudit from '../components/rejectAudit.vue';
	import deliverGoods from '../components/deliverGoods.vue';

	const pagingRecord = ref(null);
	const dataList = ref([]);
	const tabList = ref();

	const tabCode = ref(0);
	const auditType = ref('approve');

	const customConfirm = ref(null);
	const customConfirmAdd = ref(null);
	const ifBeginAudit = ref(false);
	const openBeginAudit = () => {
		ifBeginAudit.value = true;
	}
	const closeBeginAudit = () => {
		ifBeginAudit.value = false;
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
		253: '/static/images/consignmentWarehouse/left-clock.png',
		262: '/static/images/consignmentWarehouse/left-guanbi.png',
	});

	const colorMap = ref({
		151: '#FFC400',
		152: '#FFC400',
		153: '#FF5500',
		154: '#FF5500',
		156: '#FF5500',
		251: '#FFC400',
		252: '#FFC400',
		253: '#FFC400',
		262: '#0ECBB3',
	});
	const textMap = ref({
		151: '发货中',
		152: '审核中',
		153: '部分退货',
		154: '待退货',
		156: '退货中',
		251: '发货中',
		252: '审核中',
		253: '审核中',
		262: '审核结束',
	});

	const checkTab = (code) => {
		tabCode.value = code;
		pagingRecord.value.reload();
	}

	const clickQuit = () => {
		customConfirm.value.open();
	}
	const confirmQuit = () => {
		uni.switchTab({
			url: '/pages/mine/mine'
		})
	}

	const viewLogisticsTrail = (item) => {
		let trackingCompany = 'shunfeng';
		let trackingNumbers = 'SF0282831574164';
		let toAddress = '北京';
		let phone = '15560005678';

		// let trackingCompany='shunfeng';
		// let trackingNumbers='SF0282831574164';
		// let toAddress='';
		// let phone='';

		// let trackingCompany = item.trackingCompany;
		// let trackingNumbers = item.trackingNumbers;
		// let toAddress = item.toAddress;
		// let phone = item.phone;
		const url = `/pages/consignmentWarehouse/logisticsTrail/logisticsTrail?trackingCompany=${trackingCompany}&trackingNumbers=${trackingNumbers}&toAddress=${toAddress}&phone=${phone}`
		uni.navigateTo({ url })
	}

	const jumpWantFahuo = (item) => {
		let objStr = encodeURIComponent(JSON.stringify(item))
		uni.redirectTo({
			url: `/pages/consignmentWarehouse/wantDeliverGoods/wantDeliverGoods?objStr=${objStr}`
		})
	}
	const jumpRecordInDetail = (id) => {
		uni.navigateTo({
			url: '/pages/audit/consignmentWarehouse/consignDetail/consignDetail'
		})
	}

	const queryList = (pageNo, pageSize) => {
		if (auditType.value === 'approve') {
			approveList({ approveStatus: tabCode.value }).then(res => {
				// console.log("res: " + JSON.stringify(res));
				pagingRecord.value.completeByNoMore(res.data.rows, !res.data.hasNext);
			}).catch(res => {
				pagingRecord.value.complete(false);
			});
		} else if (auditType.value === 'audit') {
			auditList({ auditStatus: tabCode.value }).then(res => {
				// console.log("res: " + JSON.stringify(res));
				pagingRecord.value.completeByNoMore(res.data.rows, !res.data.hasNext);
			}).catch(res => {
				pagingRecord.value.complete(false);
			});
		}
	}


	onLoad((options) => {
		auditType.value = options.auditType;
		if (auditType.value === 'approve') {
			tabList.value = [
				{ name: '全部', code: 0, count: 0 },
				{ name: '待审核', code: 1, count: 0 },
				{ name: '审核中', code: 2, count: 0 },
				{ name: '审核结束', code: 3, count: 0 },
				{ name: '退货', code: 4, count: 0 },
			]
		} else if (auditType.value === 'audit') {
			tabList.value = [
				{ name: '全部', code: 0, count: 0 },
				{ name: '待审核', code: 1, count: 0 },
				{ name: '审核中', code: 2, count: 0 },
				{ name: '审核结束', code: 3, count: 0 }
			]
		}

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
				margin-top: 46rpx;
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
					font-size: 26rpx;
					color: #2C2E3A;
					line-height: 26rpx;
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