<template>
	<view>
		<uni-popup type="center" ref="quantityPopRef" @change="changePop">
			<view class="view-quantity">
				<view class="confirm-title">请输入个数</view>
				<input class="input-style" type="digit" v-model="quantityCount" />
				<view class="confirm-group">
					<label class="cancel-button" @click="quantityPopRef.close()">取消</label>
					<label class="confirm-button" @click="submitHandle">确定</label>
				</view>
			</view>
		</uni-popup>
	</view>
</template>

<script setup>
	import { ref, onMounted } from 'vue';
	import { onLoad, onShow, onUnload } from "@dcloudio/uni-app";
	const props = defineProps({
		max: {
			type: Number,
			default: 0,
		},
		min: {
			type: Number,
			default: 0,
		},
		identifyQuantity: {
			type: Number,
			default: 0,
		}
	});
	const emits = defineEmits(['close', 'quantityCallback'])
	const quantityPopRef = ref(null);
	const quantityCount = ref(0);

	const submitHandle = () => {
		if (quantityCount.value > props.max) {
			uni.showToast({ icon: 'none', title: `不能超过${props.max}` })
			return
		}
		if (quantityCount.value < props.min) {
			uni.showToast({ icon: 'none', title: `不能小于${props.min}` })
			return
		}
		emits('quantityCallback', quantityCount.value);
		quantityPopRef.value.close();
	};

	const changePop = (e) => {
		if (!e.show) {
			emits('close');
		}
	};
	onMounted(() => {
		quantityPopRef.value.open();
	});
	onLoad(() => {
		quantityCount.value = props.identifyQuantity;
	});
</script>

<style scoped lang="scss">
	.view-quantity {
		background: #FFFFFF;
		width: 654rpx;
		border-radius: 16rpx;
		backdrop-filter: blur(10px);
		display: flex;
		flex-direction: column;
		overflow: hidden;
		font-family: PingFangSC, PingFang SC;
		padding: 38rpx 48rpx;

		.confirm-title {
			font-weight: 600;
			font-size: 34rpx;
			color: #2C2E3A;
			line-height: 34rpx;
			display: flex;
		}

		.input-style {
			border-bottom: 2rpx solid #FFC400;
			font-weight: 600;
			font-size: 28rpx;
			color: #2C2E3A;
			line-height: 28rpx;
			margin-top: 40rpx;
		}

		.confirm-group {
			display: flex;
			justify-content: end;
			margin-top: 50rpx;
			// border: 1rpx solid;

			.cancel-button {
				font-weight: 600;
				font-size: 34rpx;
				color: #2C2E3A;
				line-height: 48rpx;
				margin-right: 80rpx;
			}

			.confirm-button {
				font-weight: 600;
				font-size: 34rpx;
				color: #FFC400;
				line-height: 48rpx;

			}

		}
	}
</style>