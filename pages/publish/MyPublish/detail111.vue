<template>
	<view class="container-sell">
		<view class="view-header">
			<image @click="clickBack" class="back-button" src="/static/images/head/back_image.png"></image>
			<text class="title-text">发布出售</text>
		</view>
		<view class="view-body">
			<view class="section-card" style="padding-bottom: 28rpx;">
				<view class="title-h1">分类/鉴定机构</view>
				<view class="title-h1" style="margin-top: 30rpx; margin-bottom: 26rpx;">分类</view>
				<OrdinaryPublishProduct />
			</view>
		</view>
	</view>
</template>

<script setup>
	import { ref, reactive, computed, nextTick } from 'vue';
	import { onLoad, onUnload, onBackPress } from "@dcloudio/uni-app";
	import store from '@/store';
	import { getPublishPackageDetails, getPurchaseDetail, savePublishPackage, gePublishDetail, updatePublishPackage, saveNormalPublishPackage, updateNormalPublishPackage, savePurchaseOrder, getPublishSouvenirCoinOrderDetails, queryCacheCityAndProvince } from '@/api/publish/publish.js';
	import { getPublishPackageItemDTOList, goToNameAuth, getUnitByNumType, deepCopy } from '@/utils/common.js';
	import OrdinaryPublishProduct from './components/OrdinaryPublishProduct.vue';
	import PackagePublishProduct from './components/PackagePublishProduct.vue';
	const isAuthenticationBank = computed(() => [2, 3].includes(store.state.user.finishLevel));

	const orderType = ref(-1); // -1默认  0:打包发布订单,从我的仓库号码列表进入   1:纸币普通发布   4:金币的普通发布    8：大盘出售
	const operateType = ref('add'); //add新增 update修改
	const tabCategoryType = ref('all'); //paper_money纸币  coins_money贵金属纪念币  all全部

	const formData = ref({
		lastSentDays: '',
		lastSentDate: '',
		productCategoryId: '',
		productCategoryType: '',
		productName: '',
		consecutiveNumType: '',
		productCondition: '',
		priceModel: 0, //价格模式 0一口价 1:议git价
		transactionMode: 1, //交易方式 0:不担保 1 担保
		needTradeMargin: true, //交易保证金
		descriptionDetails: '', //描述
		agreeMarginRules: true, //同意保证金
		agreeDeal: true, //同意买卖协议
		currentCargoStatus: 0, //当前货物状态 0 现货
		shippingProvince: null, //发货省份
		shippingCity: null, //发货城市
		delivery: 0, //发货方式 0: 包邮  1预售
		tradingMarginRatio: 0, //保证金比例
		pictureDetails: '',
		validityPeriodUnit: 1, //有效期单位
		validityPeriod: '', //有效期
		appraisalInstitutionId: '', //鉴定机构id
		appraisalInstitutionName: '', //鉴定机构名称
		userAddressId: ''
	});

	const clickBack = () => {
		uni.navigateBack({
			delta: 1
		});
	};

	onLoad((e) => {
		orderType.value = e.orderType * 1 || -1;
		if (e.id) {
			operateType.value = 'update';
		} else {
			operateType.value = 'add';
		}
	});
</script>
<style scoped lang="scss">
	// @import "../MyPublish/scss/publishSell.scss";
	.container-sell {
		background: #F8F8F8;
		width: 100vw;
		height: 100vh;
		display: flex;
		flex-direction: column;
		overflow: hidden;
		font-family: PingFangSC, PingFang SC;

		.view-header {
			width: 100vw;
			flex: 0 0 206rpx;
			padding-top: 126rpx;
			background: #FFFFFF;
			display: flex;
			flex-direction: row;
			justify-content: center;
			border-bottom: 4rpx solid #F3F3F3;
			position: relative;

			.back-button {
				width: 48rpx;
				height: 48rpx;
				left: 16rpx;
				top: 118rpx;
				position: absolute;
			}

			.title-text {
				font-weight: 500;
				font-size: 34rpx;
				color: #2C2E3B;
				line-height: 34rpx;
			}
		}

		.view-body {
			flex: 1;
			width: 100vw;
			display: flex;
			flex-direction: column;
			padding: 20rpx 28rpx 68rpx;
			// border: 1rpx solid;
			overflow-y: auto;

			.section-card {
				background: #FFFFFF;
				border-radius: 12rpx;
				padding: 32rpx 20rpx 0;
				display: flex;
				flex-direction: column;

				.title-h1 {
					font-weight: 600;
					font-size: 28rpx;
					color: #2C2E3A;
					line-height: 28rpx;
				}
			}

		}
	}
</style>