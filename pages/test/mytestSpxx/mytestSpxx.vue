<template>
	<view class="view-container">
		<label class="label-text" @click="gotoXcx">一个按钮</label>
		
		<NumberDiscussPrice v-if="numberDetailPop==true" @close="closePopNumberDetail" >
		</NumberDiscussPrice>
	</view>
</template>

<script setup>
	import {
		ref,
		computed
	} from 'vue';
	import NumberDiscussPrice from '@/components/numberDetailPop/NumberDiscussPrice.vue';
	const numberDetailPop = ref(false);
	const closePopNumberDetail = () => {
		// console.log('进来了跳转222111444666')
		numberDetailPop.value = false;
	};
	const gotoXcx = () => {
		numberDetailPop.value = true;
	};
</script>

<style lang="scss" scoped>
	.view-container{
		width: 750rpx;
		height: 100vh;
		display: flex;
		align-items: center;
		justify-content: center;
		
		.label-text{
			width: 200rpx;
			height: 100rpx;
			display: flex;
			align-items: center;
			justify-content: center;
			background: yellow;
		}
	}
</style>