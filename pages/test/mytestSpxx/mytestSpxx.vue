<template>
	<view>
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

<style>
	.label-text {
		width: 100rpx;
		height: 100rpx;
		border: 1rpx solid;
		margin-top: 300rpx;
		margin-left: 200rpx;
		display: flex;
		align-items: center;
		justify-content: center;
	}
</style>