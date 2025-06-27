<template>
	<div class="product-box" :class="!props.customData.img && 'noImg'">
		<img v-if="props.customData.img" class="image-product" :src="props.customData.img"></img>
		<p class="text-black">{{ props.customData.productName }}</p>
		<p class="text-grey1" v-if="props.customData.descriptionDetails">{{ props.customData.descriptionDetails }}</p>
		<p v-if="props.customData.numStrs" class="text-grey1">{{ props.customData.numStrs }}</p>
		<p class="text-red">¥{{ props.customData.totalSellingPrice }}</p>
		<view class="view-button-box">
			<!-- <div v-if="props.flow=='out' && props.customData.pageType !== 3" class="div-button" @click="clickNowBuy">{{props.customData.pageType==2?'立即出售':'立即购买'}}</div> -->
			<div v-if="props.flow=='in'||props.flow=='out'" class="div-button" @click="clickNowDetail">立即查看</div>
		</view>

	</div>
</template>

<script lang="ts" setup>
	interface Props {
		customData : any;
		flow ?: string;
	}
	const props = defineProps<Props>();
	const clickNowBuy = () => {
		uni.navigateTo({
			url: props.customData.payUrl
		})
	}
	const clickNowDetail = () => {
		let url = '';
		const _map = {
			'3': props.customData.jumpDetailUrl, //订单
			'2': `/pages/publish/goodsDetail/purchaseIndex?id=${props.customData.id}&orderType=${props.customData.orderType || 0}`, //求购
			'1': `/pages/publish/goodsDetail/index?id=${props.customData.id}&orderType=${props.customData.orderType || 0}`, //出售
		}

		if (props.customData.jumpDetailUrl) {
			url = props.customData.jumpDetailUrl
		} else {
			url = _map[props.customData.pageType] || `/pages/publish/goodsDetail/index?id=${props.customData.id}&orderType=${props.customData.orderType || 0}`
		}
		// const url = props.customData.pageType == 2 ? `/pages/publish/goodsDetail/purchaseIndex?id=${props.customData.id}`
		// 	: `/pages/publish/goodsDetail/index?id=${props.customData.id}`
		
		console.log(url);
		uni.navigateTo({ url })
	}
</script>

<style lang="scss" scoped>
	.product-box {
		height: 110px;
		border-radius: 6px;
		display: flex;
		flex-direction: column;
		position: relative;
		font-family: PingFangSC, PingFang SC;
		overflow: hidden;
		// padding-left: 70px;
		padding-top: 3px;

	}

	.image-product {
		background: #FFF7DE;
		width: 61px;
		height: 78px;
		object-fit: contain;
		border-radius: 6px;
		position: absolute;
		top: 0;
		left: 0;
	}

	.view-button-box {
		// border: 1rpx solid;
		display: flex;
		flex-direction: row-reverse;
		align-items: center;
		// justify-content: space-between;
		margin-top: 10px;
		height: 27px;
	}

	.div-button {
		background: #FFC400;
		height: 27px;
		width: 80px;
		border-radius: 14px;
		// padding: 7px 14px;
		font-family: PingFangSC, PingFang SC;
		font-weight: 600;
		font-size: 13px;
		color: #FFFFFF;
		line-height: 13px;
		display: flex;
		justify-content: center;
		align-items: center;
		margin-left: 15px;

		// position: absolute;
		// right: 0;
		// bottom: 0;
	}

	.text-black {
		font-weight: 500;
		font-size: 14px;
		color: #2C2E3A;
		line-height: 14px;
		margin-left: 70px;
	}

	.text-grey1 {
		margin-top: 10px;
		font-weight: 400;
		font-size: 13px;
		color: #656565;
		line-height: 13px;
		overflow: hidden;
		text-overflow: ellipsis;
		display: -webkit-box;
		-webkit-line-clamp: 1;
		-webkit-box-orient: vertical;
		margin-left: 70px;
	}

	.text-red {
		font-weight: 600;
		font-size: 17px;
		color: #FF5500;
		line-height: 16px;
		margin-top: 15px;
		margin-left: 70px;
	}

	.noImg {

		.text-black,
		.text-grey1,
		.text-red,
		.view-button-box {
			margin-left: 0 !important;
		}
	}
</style>