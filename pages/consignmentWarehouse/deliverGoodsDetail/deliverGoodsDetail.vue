<template>
	<view class="view-deliver">
		<view class="view-head">
			<image @click="backClick" class="image-head" src="/static/images/head/back_image.png"></image>
			<view class="text-th">发货详情</view>
		</view>
		<view class="view-body">
			<view class="sh-box center-style">
				<image style="width: 38rpx; height: 167rpx; margin-right: 6rpx;" src="/static/images/order/shou-line.png"></image>
				<view style="flex: 1;">
					<view class="between-style">
						<view class="sh-title">收件人信息</view>
						<view class="sh-copy" @click="copyAddress">复制</view>
					</view>
					<view class="sh-contact">汪雨 15900988808</view>
					<view class="sh-address">上海 上海市 黄浦区 龙华东路818号海外滩金融A座1607室易品品信息科技有限公司</view>
				</view>
			</view>
			<view class="product-title">寄存商品信息</view>
			<view class="product-box" v-for="(item,index) in consignList">
				<view class="center-style">
					<image style="width: 160rpx; height: 160rpx; margin-right: 16rpx; border-radius: 12rpx;" :src="item.imageUrl" mode="aspectFit"></image>
					<view style="flex: 1;">
						<view class="product-name">{{item.productName}}</view>
						<view class="product-desc">数量:{{item.count10}}{{item.unit}} 标签:{{item.tagName}}</view>
						<view class="product-price">单价:¥{{item.price}}</view>
					</view>
				</view>
				<view class="between-style" style="margin-top: 26rpx;">
					<view class="center-style">
						<view class="fee-label">鉴定费用</view>
						<view class="fee-formula">{{item.price}}*{{item.count10}}*{{item.appraisalFeePercent}}%</view>
					</view>
					<view class="fee-amount">¥{{item.appraisalFee}}</view>
				</view>
				<view class="between-style" style="margin-top: 26rpx;">
					<view class="center-style">
						<view class="fee-label">技术服务费</view>
						<view class="fee-formula">{{item.price}}*{{item.count10}}*{{item.technicalServiceFeePercent}}%</view>
					</view>
					<view class="fee-amount">¥{{item.technicalServiceFee}}</view>
				</view>
			</view>
			<view class="price-box">
				<view class="title-first-name">价格明细</view>
				<view class="between-style" style="margin-top: 28rpx;">
					<view class="center-style">
						<view class="text-black-name">鉴定费用</view>
						<view class="text-fenshu">{{appraisalFeeCount}}份</view>
					</view>
					<view class="text-black-shu">¥{{appraisalFee}}</view>
				</view>
				<view class="between-style" style="margin-top: 36rpx;">
					<view class="center-style">
						<view class="text-black-name">技术服务费</view>
						<view class="text-fenshu">{{technicalServiceFeeCount}}份</view>
					</view>
					<view class="text-black-shu">¥{{technicalServiceFee}}</view>
				</view>
				<view class="text-gz">
					*不合格藏品已缴纳的技术服务费将原路退回支付账户，鉴定费用不予退回。
				</view>
				<view class="between-style" style="margin-top: 36rpx;">
					<view class="text-black-name">合计</view>
					<view class="text-red-shu">¥{{totalFee}}</view>
				</view>
			</view>
			<view class="center-style" style="margin:32rpx 28rpx 20rpx;">
				<image @click="agreeMarginRules=!agreeMarginRules" class="image-duihao" :src="agreeMarginRules?'/static/images/login/xieyi_.png' : '/static/images/login/xieyi_unselect.png'" mode="widthFix"></image>
				<view class="gou-grey">支付即同意</view>
				<view class="gou-yellow" @click="clickJumpJsgz">《寄售仓库规则》</view>
			</view>
		</view>
		<view class="view-foot">
			<label class="label-zf" @click="createOrder">立即支付¥{{totalFee}}</label>
		</view>
		<PayPop v-if="payHave" @close="closePayPop" :orderCode="orderCode" :price="totalPrice" :type="3" :orderPageStatus="801" />
	</view>
</template>

<script setup>
	import { ref } from "vue";
	import { onLoad } from "@dcloudio/uni-app";
	import { consign2Pay, consignNextStep } from '@/api/publish/publish.js';
	import { saveWarehouseOrder } from '@/api/order/order.js';
	import { toast } from "@/utils/common";
	import PayPop from '@/components/payPop/PayPop.vue';
	import config from '@/config.js';
	const globalConfig = ref(config);

	//支付详情
	const agreeMarginRules = ref(false);
	const appraisalFee = ref(0);
	const technicalServiceFee = ref(0);
	const totalFee = ref(0);
	const appraisalFeeCount = ref(0);
	const technicalServiceFeeCount = ref(0);
	const consignList = ref([]);
	const dataObj = ref(null);

	//支付编码相关
	const orderCode = ref(0);
	const totalPrice = ref(0);
	const payHave = ref(false);
	const objStr = ref('');

	const backClick = () => {
		uni.navigateBack({
			delta: 1
		})
	};
	const copyAddress = () => {
		uni.setClipboardData({
			data: '汪雨 15900988808 上海 黄浦区 龙华东路818号海外滩金融A座1607室易品品信息科技有限公司',
			success: function() {
				console.log('success');
			}
		});
	};
	const clickJumpJsgz = () => {
		let site = globalConfig.value.appInfo.agreements[7]
		uni.navigateTo({
			url: `/pages/common/webview/index?title=${site.title}&url=${site.url}`
		})
	}
	const closePayPop = () => {
		payHave.value = false;
	}
	const createOrder = async (options) => {
		try {
			uni.showLoading({
				title: '加载中'
			});

			//如果已经创建订单，就不用重复创建了，直接拉取支付就行
			if (!orderCode.value) {
				dataObj.value.agreeMarginRules = agreeMarginRules.value;
				const res = await consign2Pay(dataObj.value);
				if (res.code !== 200) {
					throw new Error('请求失败');
					toast(res.msg)
				}
				let publishId = res.data.publishId;

				const resSave = await saveWarehouseOrder({ publishId });
				if (resSave.code !== 200) {
					throw new Error('请求失败');
					toast(resSave.msg)
				}
				orderCode.value = resSave.data.orderCode;
				totalPrice.value = resSave.data.totalPrice;

				let firstItemImageUrl = consignList.value[0].imageUrl;
				let productName = consignList.value[0].productName;
				let tagName = consignList.value.map(item => item.tagName).join('、');
				let count = consignList.value.reduce((sum, item) => sum + item.count10, 0);
				let objVo = {
					publishId,
					firstItemImageUrl,
					productName,
					tagName,
					count
				}
				objStr.value = encodeURIComponent(JSON.stringify(objVo))
			}
			payHave.value = true;

		} catch (error) {
			console.log("error: " + JSON.stringify(error));
		} finally {
			uni.hideLoading();
		}
	};
	onLoad((options) => {
		let dataBody = JSON.parse(decodeURIComponent(options.objStr));
		consignNextStep(dataBody).then(res => {
			let dataVo = res.data;
			consignList.value = dataVo.consignProductDTOList;
			appraisalFee.value = dataVo.appraisalFee;
			technicalServiceFee.value = dataVo.technicalServiceFee;
			totalFee.value = dataVo.totalFee;
			appraisalFeeCount.value = dataVo.appraisalFeeCount;
			technicalServiceFeeCount.value = dataVo.technicalServiceFeeCount;
			dataObj.value = dataVo;
		})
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
		}

		.view-body {
			flex: 1;
			overflow-y: auto;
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
			}

			.product-title {
				font-weight: 600;
				font-size: 28rpx;
				color: #2C2E3A;
				line-height: 28rpx;
				margin: 28rpx 28rpx 0;
			}

			.product-box {
				margin: 20rpx 28rpx 0;
				padding: 30rpx 20rpx;
				background: #FFFFFF;
				border-radius: 12rpx;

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

				.fee-label {
					font-weight: 400;
					font-size: 26rpx;
					color: #2C2E3A;
					line-height: 26rpx;
				}

				.fee-formula {
					font-weight: 400;
					font-size: 24rpx;
					color: #ABABAB;
					line-height: 24rpx;
					margin-left: 12rpx;
				}

				.fee-amount {
					font-weight: 600;
					font-size: 28rpx;
					color: #2C2E3A;
					line-height: 28rpx;
				}
			}

			.price-box {
				margin: 20rpx 28rpx 0;
				padding: 30rpx 20rpx;
				background: #FFFFFF;
				border-radius: 12rpx;

				.title-first-name {
					font-weight: 600;
					font-size: 28rpx;
					color: #2C2E3A;
					line-height: 28rpx;
				}

				.text-black-name {
					font-weight: 500;
					font-size: 28rpx;
					color: #2C2E3A;
					line-height: 28rpx;
				}

				.text-fenshu {
					font-weight: 500;
					font-size: 24rpx;
					color: #ABABAB;
					line-height: 24rpx;
					margin-left: 8rpx;
				}

				.text-black-shu {
					font-weight: 600;
					font-size: 34rpx;
					color: #2C2E3A;
					line-height: 34rpx;
				}

				.text-red-shu {
					font-weight: 600;
					font-size: 34rpx;
					color: #FF5500;
					line-height: 34rpx;
				}

				.text-gz {
					font-weight: 400;
					font-size: 24rpx;
					color: #ABABAB;
					line-height: 36rpx;
					margin-top: 16rpx;
				}
			}

			.image-duihao {
				width: 28rpx;
				height: 28rpx;
				margin-right: 10rpx;
			}

			.gou-yellow {
				font-weight: 400;
				font-size: 26rpx;
				color: #FFC400;
				line-height: 36rpx;
			}

			.gou-grey {
				font-weight: 400;
				font-size: 26rpx;
				color: #C2C2C2;
				line-height: 36rpx;
			}
		}

		.view-foot {
			width: 100vw;
			height: 172rpx;
			background: #FFFFFF;
			box-shadow: 0rpx -1rpx 0rpx 0rpx #EBEBEB;

			.label-zf {
				margin: 24rpx auto 0;
				width: 694rpx;
				height: 90rpx;
				background: #FF5500;
				border-radius: 52rpx;
				display: flex;
				align-items: center;
				justify-content: center;
				font-weight: 600;
				font-size: 30rpx;
				color: #FFFFFF;
				line-height: 30rpx;
			}
		}
	}
</style>