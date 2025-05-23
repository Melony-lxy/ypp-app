<!-- 定义确认弹出窗组件 -->
<template>
	<uni-popup ref="customConfirm" type="center">
		<view class="confirm-confirm">
			<view class="confirm-title">{{ props.title }}</view>
			<view class="confirm-content">
				<slot></slot>
			</view>
			<view class="confirm-group">
				<label v-if="props.showCancelBtn" class="cancel-button" @click="close">{{ props.cancelText }}</label>
				<label class="confirm-button" @click="submitHandle">{{ props.confirmText }}</label>
			</view>
		</view>
	</uni-popup>
</template>

<script setup>
	import { ref } from 'vue'
	const customConfirm = ref(null)

	const props = defineProps({
		title: {
			type: String,
			default: "取消订单",
		},
		confirmText: {
			type: String,
			default: "确认",
		},
		cancelText: {
			type: String,
			default: "取消",
		},
		showCancelBtn: {
			type: Boolean,
			default: true
		}
	})

	const emits = defineEmits(['sumitEvent', 'cancelEvent'])

	const open = () => {
		customConfirm.value.open()
	}

	const close = () => {
		customConfirm.value.close()
	}
	const submitHandle = () => {
		emits('sumitEvent')
		customConfirm.value.close()
	}

	defineExpose({ open, close })
</script>

<style scoped lang="scss">
	.confirm-confirm {
		background: #FFFFFF;
		width: 654rpx;
		border-radius: 16rpx;
		backdrop-filter: blur(10px);
		display: flex;
		flex-direction: column;
		overflow: hidden;
		font-family: PingFangSC, PingFang SC;

		.confirm-title {
			font-weight: 600;
			font-size: 34rpx;
			color: #2C2E3A;
			line-height: 34rpx;
			display: flex;
			justify-content: center;
			padding: 36rpx 0 32rpx;
		}

		.confirm-content {
			font-weight: 400;
			font-size: 30rpx;
			color: #2C2E3A;
			line-height: 46rpx;
			padding: 0rpx 28rpx 52rpx;
			border-bottom: 1rpx solid #EAEAEA;
		}

		.confirm-group {
			display: flex;
			height: 106rpx;

			.cancel-button {
				font-weight: 600;
				font-size: 34rpx;
				color: #2C2E3A;
				line-height: 48rpx;
				flex: 1;
				display: flex;
				align-items: center;
				justify-content: center;
				border-right: 1rpx solid #EAEAEA;
			}

			.confirm-button {
				font-weight: 600;
				font-size: 34rpx;
				color: #FFC400;
				line-height: 48rpx;
				flex: 1;
				display: flex;
				align-items: center;
				justify-content: center;
			}

		}
	}
</style>