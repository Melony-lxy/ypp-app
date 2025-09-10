<template>
	<view class="page-take">
		<image @click="backClick" class="image-back" src="/static/images/head/product_back.png"></image>


		<view class="view-up">
			<image v-if="[90].includes(dataObj?.consignStatus)" class="image-zhang" src="/static/images/consignmentWarehouse/yi-wancheng.png" mode="heightFix"></image>
			<image v-if="[59].includes(dataObj?.consignStatus)" class="image-zhang" src="/static/images/consignmentWarehouse/yi-quxiao.png" mode="heightFix"></image>
			<view v-if="[70,71,69,80,81,88,89].includes(dataObj?.consignStatus)" class="view-left-tou" :style="{background: colorMap[dataObj?.consignStatus]}">
				<image class="image-left-tou" :src="imageMap[dataObj?.consignStatus]"></image>{{textMap[dataObj?.consignStatus]}}
			</view>
			<image class="image-product-tou" :src="dataObj?.firstItemImageUrl" mode="aspectFit"></image>
			<view class="view-name">{{dataObj?.productName}}</view>
			<view v-if="[70,71].includes(dataObj?.consignStatus)" class="text-24-hour">预约提货时间:{{dataObj?.pickupTime}}</view>
			<view v-if="[81].includes(dataObj?.consignStatus)&&[174].includes(dataObj?.approveStatus)" class="text-24-hour">已发货</view>
			<view v-if="[80].includes(dataObj?.consignStatus)" class="text-24-hour">{{dataObj?.deadlineForMailing}}前发货</view>
			<view v-if="[177].includes(dataObj?.approveStatus)" class="text-cs">预约已超时</view>
			<view class="title-name" style="margin-top: 20rpx;">
				提货明细
			</view>
			<view class="view-tab-box">
				<view class="view-tab-ge">
					<view class="text-grey">标签</view>
					<view class="text-black" style="margin:30rpx 0; width: 100%;" v-for="(tagVo,indexTag) in tagOutItemList">{{tagVo.tagName}}</view>
				</view>
				<view class="view-tab-ge">
					<view class="text-grey">总数量</view>
					<view class="text-black" style="margin:30rpx 0;" v-for="(tagVo,indexTag) in tagOutItemList">{{tagVo.consignCount}}{{tagVo.unit}}</view>
				</view>
			</view>
			<view class="view-grey-box">
				<view class="between-style">
					<view>提货方式:</view>
					<view class="text-black">{{dataObj?.pickupMethod==1?'现场提货':'邮寄提货'}}</view>
				</view>
				<view class="between-style" style="margin-top: 32rpx;">
					<view>申请时间:</view>
					<view class="text-black">{{dataObj?.createTime}}</view>
				</view>
				<view v-if="dataObj?.pickupMethod==1" class="between-style" style="margin-top: 32rpx;">
					<view>预约提货时间:</view>
					<view class="text-black">{{dataObj?.pickupTime}}</view>
				</view>
				<view class="between-style" style="margin-top: 32rpx;" v-if="dataObj?.trackingNumbers">
					<view>快递单号：</view>
					<view class="center-style">
						<view>{{dataObj?.trackingNumbers}}&nbsp;|&nbsp;</view>
						<view class="text-black" @click="copyClipboar(dataObj?.trackingNumbers)">复制</view>
					</view>
				</view>
			</view>

			<view class="view-grey-box" v-if="dataObj?.pickupMethod==2&&dataObj?.toAddress">
				<view class="between-style">
					<view class="sh-contact">{{dataObj?.consignReceiver}} {{dataObj?.phone}}</view>
					<view class="sh-copy" @click="copyClipboar(`${dataObj?.consignReceiver} ${dataObj?.phone} ${dataObj?.toAddress}`)">复制</view>
				</view>
				<view class="sh-address">{{dataObj?.toAddress}}</view>
			</view>

			<view class="view-button">
				<label v-if="[71,81].includes(dataObj?.consignStatus)&&[273].includes(dataObj?.auditStatus)" class="label-yellow" @click="customConfirmTh.open()">完成提货</label>
				<label v-if="[81,88,89].includes(dataObj?.consignStatus)&&dataObj?.pickupMethod==2" class="label-white" @click="viewLogisticsTrail(dataObj)">查看物流</label>
				<label v-if="[69].includes(dataObj?.consignStatus)" class="label-white" @click="clickReTakeDelivery(dataObj?.productName)">重新预约</label>
				<label v-if="[70,80].includes(dataObj?.consignStatus)" class="label-white" @click="customConfirmThQx.open()">取消</label>
				<label v-if="[170].includes(dataObj?.approveStatus)&&dataObj?.pickupMethod==2&&![59].includes(dataObj?.consignStatus)" class="label-white" @click="addressHave=true">修改地址</label>
			</view>
		</view>
		<self-confirm ref="customConfirmTh" title="确认取消" @sumitEvent="confirmTh">
			<view style="width: 100%; display: flex; justify-content: center;">是否确定完成提货？</view>
		</self-confirm>
		<self-confirm ref="customConfirmThQx" title="确认取消提货" @sumitEvent="cancleThQx">
			<view style="width: 100%; display: flex; justify-content: center;">是否确定取消提货？</view>
		</self-confirm>
		<AddressPop v-if="addressHave" @close="addressHave=false" @updateAddress="updateAddress" />
	</view>
</template>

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
	import AddressPop from '@/components/addressPop/AddressPop.vue'
	import { outDetail, pickupComplete, cancelPickup, updatePickupAddress } from '@/api/publish/publish.js';
	const publishId = ref('');
	const dataObj = ref(null);
	const tagOutItemList = ref([]);
	const imageMap = ref({
		70: '/static/images/consignmentWarehouse/left-clock.png',
		71: '/static/images/consignmentWarehouse/left-clock.png',
		69: '/static/images/consignmentWarehouse/left-clock.png',
		80: '/static/images/consignmentWarehouse/left-clock.png',
		81: '/static/images/consignmentWarehouse/left-car.png',
		88: '/static/images/consignmentWarehouse/left-car.png',
		89: '/static/images/consignmentWarehouse/left-car.png'
	});

	const colorMap = ref({
		70: '#FFC400',
		71: '#FFC400',
		69: '#FF5500',
		80: '#FFC400',
		81: '#FFC400',
		88: '#FFC400',
		89: '#FFC400'
	});
	const textMap = ref({
		70: '待提货',
		71: '待完成',
		69: '待预约',
		80: '待邮寄',
		81: '邮寄中',
		88: '系统出库中',
		89: '系统出库中'
	});
	const backClick = () => {
		uni.navigateBack({ delta: 1 })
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
	const viewLogisticsTrail = (item) => {
		let trackingCompany = '';
		let trackingNumbers = item.trackingNumbers || '';
		let toAddress = item.toAddress || '';
		let phone = item.phone || '';
		const url = `/pages/consignmentWarehouse/logisticsTrail/logisticsTrail?trackingCompany=${trackingCompany}&trackingNumbers=${trackingNumbers}&toAddress=${toAddress}&phone=${phone}`
		uni.navigateTo({ url })
	}
	const clickReTakeDelivery = (productName) => {
		uni.navigateTo({
			url: `/pages/consignmentWarehouse/takeDelivery/takeDelivery?productName=${productName}`
		})
	}
	const customConfirmTh = ref(null);
	const confirmTh = async () => {
		try {
			uni.showLoading({ title: '确认中' })
			const res = await pickupComplete({ publishId: publishId.value });
			dealInit();
			customConfirmSh.value.close();
		} catch (error) {
			console.error('完成提货失败:', error);
		} finally {
			uni.hideLoading();
		}
	}
	const customConfirmThQx = ref(null);
	const cancleThQx = async () => {
		try {
			uni.showLoading({ title: '取消中' })
			const res = await cancelPickup({ publishId: publishId.value });
			dealInit();
			customConfirmThQx.value.close();
		} catch (error) {
			console.error('取消入库失败:', error);
		} finally {
			uni.hideLoading();
		}
	}
	const addressHave = ref(false);
	const updateAddress = async (addressVo) => {
		console.log("addressVo: " + JSON.stringify(addressVo));
		try {
			uni.showLoading({ title: '取消中' })
			const res = await updatePickupAddress({ publishId: publishId.value, addressId: addressVo.id });
			dealInit();
			customConfirmThQx.value.close();
		} catch (error) {
			console.error('取消入库失败:', error);
		} finally {
			uni.hideLoading();
		}
	}

	const dealInit = () => {
		outDetail({ publishId: publishId.value }).then(res => {
			res.data = {
				"publishId": 991,
				"recordOutItemList": [{
						"consignCategoryId": 6,
						"firstItemImageUrl": "https://ypp-china-1325306284.cos.ap-shanghai.myqcloud.com/yph/2025/07/08/4699169a-cf32-4a25-a5ab-2c9a416adae7.jpg",
						"productName": "国家宝藏（统一气象）",
						"tagName": "封装版（证书无347及以上）",
						"consecutiveType": 1,
						"unit": "套",
						"appraisalFee": 17.5,
						"technicalServiceFee": 35,
						"consignCount": 1,
						"approveQualifiedCount": 1,
						"approveNoQualifiedCount": 0
					},
					{
						"consignCategoryId": 7,
						"firstItemImageUrl": "https://ypp-china-1325306284.cos.ap-shanghai.myqcloud.com/yph/2025/07/08/4699169a-cf32-4a25-a5ab-2c9a416adae7.jpg",
						"productName": "国家宝藏（统一气象）",
						"tagName": "非封装版（证书带4、无4、无34）",
						"consecutiveType": 1,
						"unit": "套",
						"appraisalFee": 12.5,
						"technicalServiceFee": 25,
						"consignCount": 1,
						"approveQualifiedCount": 1,
						"approveNoQualifiedCount": 0
					}
				],
				"createTime": "2025-08-07 10:18:33",
				"pickupTime": "2025-08-07 10:18:33",
				"orderStatus": 1,
				"consignStatus": 70,
				"approveStatus": 170,
				"whOrderCodes": "WH2508071018321483",
				"totalFee": 90,
				"pickupMethod": 2,
				"consignReceiver": "古天乐",
				"trackingNumbers": "682067924860924862",
				"toAddress": "上海市黄浦区龙华东路818号海外滩金融A座1607室 汪雨（收）",
				"phone": "15900988808"
			};
			let recordOutItemList = res.data.recordOutItemList;
			res.data.firstItemImageUrl = recordOutItemList[0].firstItemImageUrl;
			res.data.productName = recordOutItemList[0].productName;
			dataObj.value = res.data;
			if (dataObj.value.orderStatus == 1) {
				dataObj.value.consignStatus = 59;
			}
			tagOutItemList.value = [...recordOutItemList];
		})
	}
	onLoad((options) => {
		publishId.value = options.publishId;
		dealInit();
	})
</script>

<style scoped lang="scss">
	.between-style {
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	.center-style {
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.page-take {
		width: 100vw;
		height: 100vh;
		display: flex;
		flex-direction: column;
		font-family: PingFangSC, PingFang SC;
		background: #FFFFFF;
		overflow: hidden;
		position: relative;

		.image-back {
			width: 56rpx;
			height: 56rpx;
			position: fixed;
			left: 28rpx;
			top: 108rpx;
			z-index: 10;
		}



		.view-up {
			flex: 1;
			display: flex;
			flex-direction: column;
			width: 100vw;
			overflow-y: auto;
			position: relative;

			.image-zhang {
				height: 120rpx;
				position: absolute;
				right: 46rpx;
				top: 788rpx;
			}

			.view-left-tou {
				height: 48rpx;
				border-radius: 12rpx;
				padding: 0 12rpx;
				display: inline-flex;
				align-items: center;
				position: absolute;
				right: 28rpx;
				top: 788rpx;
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

			.image-product-tou {
				width: 100vw;
				height: 762rpx;
				background: #FFF8DE;
				flex-grow: 0;
				flex-shrink: 0;
			}

			.view-name {
				font-weight: 600;
				font-size: 32rpx;
				color: #2C2E3A;
				line-height: 32rpx;
				margin-left: 28rpx;
				margin-top: 34rpx;
			}

			.text-24-hour {
				font-weight: 400;
				font-size: 24rpx;
				color: #BF7D2B;
				line-height: 24rpx;
				margin-top: 20rpx;
				margin-left: 28rpx;
			}

			.text-cs {
				font-weight: 400;
				font-size: 26rpx;
				color: #FF5500;
				line-height: 26rpx;
				margin-top: 20rpx;
				margin-left: 28rpx;
			}


			.title-name {
				font-weight: 500;
				font-size: 26rpx;
				color: #ABABAB;
				line-height: 26rpx;
				margin-left: 28rpx;
			}

			.view-tab-box {
				display: flex;
				align-items: center;
				overflow-x: auto;
				padding: 24rpx 20rpx;
				column-gap: 50rpx;
				border-radius: 12rpx;
				justify-content: space-between;
				margin: 18rpx 28rpx 0;
				background: #F8F8F8;
				flex-grow: 0;
				flex-shrink: 0;

				.text-black {
					font-weight: 400;
					font-size: 26rpx;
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

			.view-grey-box {
				margin: 16rpx 28rpx 0;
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

			.view-button {
				margin-top: 20rpx;
				margin-bottom: 50rpx;
				width: 100vw;
				height: 172rpx;
				background: #FFFFFF;
				// box-shadow: 0rpx -1rpx 0rpx 0rpx #EBEBEB;
				display: flex;
				flex-direction: row-reverse;
				column-gap: 24rpx;
				padding: 34rpx 28rpx 0;
				// border-top: 2rpx solid #F8F8F8;

				.label-white {
					width: 172rpx;
					height: 76rpx;
					border-radius: 46rpx;
					border: 2rpx solid #D8D8D8;
					font-weight: 400;
					font-size: 28rpx;
					color: #2C2E3A;
					line-height: 28rpx;
					display: flex;
					align-items: center;
					justify-content: center;
				}

				.label-yellow {
					width: 172rpx;
					height: 76rpx;
					background: #FFC400;
					border-radius: 38rpx;
					font-weight: 600;
					font-size: 28rpx;
					color: #FFFFFF;
					line-height: 28rpx;
					display: flex;
					align-items: center;
					justify-content: center;
				}

			}
		}



	}
</style>