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
				<view class="view-record-box">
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
					<image v-if="[53,55,59].includes(item.consignStatus)" class="image-zhang" :src="imageZhangMap[item.consignStatus]" mode="heightFix"></image>
					<image v-if="[50,51,52,53].includes(item.consignStatus)" class="image-left-tou" :src="imageMap[item.consignStatus]" mode="heightFix"></image>
					<view v-if="[52].includes(item.consignStatus)" class="text-24-hour">*平台将在72小时内完成藏品的验货与入库流程</view>
					<view class="view-button-box">
						<button class="label-blue" @click.stop="viewLogisticsTrail(item)">查看物流</button>
						<button class="label-blue" :disabled="true" v-if="[0,50].includes(item.consignStatus)" @click="jumpWantFahuo(item)">去发货</button>
						<!-- <button class="label-white" :disabled="false" v-if="[0,50].includes(item.consignStatus)" @click="cancleAdd(item.publishId)">取消</button> -->
					</view>
				</view>
			</view>
		</z-paging>

		<self-confirm ref="customConfirm" title="退出账户" @sumitEvent="confirmQuit">
			<view style="width: 100%; display: flex; justify-content: center;">是否确定退出账户？</view>
		</self-confirm>
	</view>
</template>

<script setup>
	import { ref } from "vue";
	import { onLoad } from "@dcloudio/uni-app";
	import customRefresher from '@/components/custom-refresher/custom-refresher.vue';
	import customNomore from '@/components/custom-nomore/custom-nomore.vue';
	import { approveList, auditList } from '@/api/publish/publish.js';

	const pagingRecord = ref(null);
	const dataList = ref([]);
	const tabList = ref();

	const tabCode = ref(0);
	const auditType = ref('approve');

	const customConfirm = ref(null)

	const imageMap = ref({
		50: '/static/images/consignmentWarehouse/wai-dai-fahuo.png',
		51: '/static/images/consignmentWarehouse/wai-fahuo-zhong.png',
		52: '/static/images/consignmentWarehouse/wai-dai-fahuo.png',
		53: '/static/images/consignmentWarehouse/wai-shenhe-jieshu.png',
		60: '/static/images/consignmentWarehouse/wai-dai-yuyue.png',
		61: '/static/images/consignmentWarehouse/wai-dai-wancheng.png',
		62: '/static/images/consignmentWarehouse/wai-dai-youji.png',
		63: '/static/images/consignmentWarehouse/wai-youji-zhong.png',
		65: '/static/images/consignmentWarehouse/wai-yi-qianshou.png',
		66: '/static/images/consignmentWarehouse/wai-dai-tihuo.png',
	});
	const imageZhangMap = ref({
		55: '/static/images/consignmentWarehouse/yi-ruku.png',
		59: '/static/images/consignmentWarehouse/yi-quxiao.png',
		67: '/static/images/consignmentWarehouse/yi-tihuo.png'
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
			url: '/pages/audi/consignmentWarehouse/consignDetail/consignDetail'
		})
	}

	const queryList = (pageNo, pageSize) => {
		if (auditType.value === 'approve') {
			approveList({ approveStatus: tabCode.value }).then(res => {
				// console.log("res: " + JSON.stringify(res));
				pagingRecord.value.completeByNoMore(res.data, true);
			}).catch(res => {
				pagingRecord.value.complete(false);
			});
		} else if (auditType.value === 'audit') {
			auditList({ auditStatus: tabCode.value }).then(res => {
				// console.log("res: " + JSON.stringify(res));
				pagingRecord.value.completeByNoMore(res.data, true);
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

				.image-left-tou {
					height: 48rpx;
					position: absolute;
					left: 0;
					top: 0;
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
						font-weight: 600;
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
	}
</style>