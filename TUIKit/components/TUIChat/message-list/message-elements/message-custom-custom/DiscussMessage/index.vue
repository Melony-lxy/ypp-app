<template>
	<div class="product-box">
		<p class="text-black">{{ props.customData.productName }}</p>
		<p class="text-grey1">{{ props.customData.numStrs }}</p>
		<p class="div-price-box"><span class="text-grey2">参考总价:</span><span class="text-red">¥{{ props.customData.totalSellingPrice }}</span></p>
		<!-- <div v-if="props.flow=='in'" @click="clickNowBuy" class="div-button">立即购买</div> -->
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
</script>

<style lang="scss" scoped>
	.product-box {
		height: 75px;
		border-radius: 6px;
		display: flex;
		flex-direction: column;
		position: relative;
		font-family: PingFangSC, PingFang SC;
		overflow: hidden;
	}

	.div-button {
		background: #FFC400;
		border-radius: 14px;
		padding: 7px 14px;
		font-family: PingFangSC, PingFang SC;
		font-weight: 600;
		font-size: 13px;
		color: #FFFFFF;
		line-height: 13px;
		position: absolute;
		bottom: 0;
		right: 0;
	}

	.text-black {
		font-weight: 500;
		font-size: 14px;
		color: #2C2E3A;
		line-height: 14px;
	}

	.div-price-box {
		display: flex;
		flex-direction: row;
		align-items: center;
		margin-top: 15px;
	}

	.text-grey1 {
		margin-top: 8px;
		font-weight: 400;
		font-size: 13px;
		color: #656565;
		line-height: 13px;
		overflow: hidden;
		text-overflow: ellipsis;
		display: -webkit-box;
		-webkit-line-clamp: 1;
		-webkit-box-orient: vertical;
	}

	.text-grey2 {
		font-weight: 400;
		font-size: 12px;
		color: #ABABAB;
		line-height: 12px;
	}

	.text-red {
		font-weight: 600;
		font-size: 17px;
		color: #FF5500;
		line-height: 16px;
	}
</style>