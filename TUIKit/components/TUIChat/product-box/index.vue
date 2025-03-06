<template>
	<div class="product-box">
		<image class="image-product" src="https://ypp-china-1325306284.cos.ap-shanghai.myqcloud.com/yph/2024/11/16/b61c761b-58cc-48e7-a030-ea8e7f793ad9.jpeg"></image>
		<p class="text-black">2024龙年贺岁纪念钞</p>
		<p class="text-grey1">详细描述信息吧啦吧啦吧啦显示一行详细描述信息吧啦吧啦吧啦显示一行</p>
		<p class="text-red">¥2888</p>
		<image class="image-close" src="/static/images/head/close_grey.png"></image>
		<div class="div-button">发送商品</div>
	</div>
</template>

<script lang="ts" setup>

</script>

<style lang="scss" scoped>
	.product-box {
		height: 106px;
		background: #FFFFFF;
		border: 1rpx solid;
		border-radius: 6px;
		margin: 0 16px 10px;
		padding: 14px 10px;
		display: flex;
		flex-direction: column;
		position: relative;
		font-family: PingFangSC, PingFang SC;
		overflow: hidden;
		padding-left: 94px;
	}

	.image-product {
		width: 78px;
		height: 78px;
		border-radius: 6px;
		position: absolute;
		top: 14px;
		left: 10px;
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
		bottom: 13px;
		right: 10px;
	}

	.image-close {
		width: 12px;
		height: 12px;
		position: absolute;
		top: 14px;
		right: 10px;
	}

	.text-black {
		font-weight: 500;
		font-size: 14px;
		color: #2C2E3A;
		line-height: 14px;
	}

	.text-grey1 {
		// border: 1rpx solid;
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
	}

	.text-red {
		font-weight: 600;
		font-size: 17px;
		color: #FF5500;
		line-height: 16px;
		margin-top: 18px;
	}
</style>