<template>
	<view>
		<uni-popup ref="popupAddBaby" type="bottom" @change="changePop" :safeArea="false">
			<view class="view-popup-add-baby">
				<view class="header-title11">
					请选择添加方式
					<image class="image-add-type" src="/static/images/head/close_grey.png" @click="closePopup1"></image>
				</view>


				<view class="view-box" @click="jumpAddIamge">
					<image class="image-qian1" src="/static/images/warehouse/addWarehouseExcel/photo_import.png"></image>
					拍照录入
				</view>
				<view class="view-box" @click="jumpAddExcel">
					<image class="image-qian2" src="/static/images/warehouse/addWarehouseExcel/excel_import.png"></image>
					表格录入
				</view>

			</view>
		</uni-popup>
	</view>
</template>

<script setup>
	import { ref, onMounted, computed } from 'vue'

	const emit = defineEmits(['close'])
	const props = defineProps({
		productCategoryId: {
			type: String,
			default: '',
		},
		productName: {
			type: String,
			default: '',
		}
	});
	const popupAddBaby = ref(null)

	onMounted(() => {
		popupAddBaby.value.open()
	})

	const jumpAddIamge = () => {
		popupAddBaby.value.close();
		if (props.productCategoryId) {
			uni.navigateTo({
				url: '/pages/warehouse/addWarehouse/index22?productCategoryId=' + props.productCategoryId + '&productName=' + props.productName
			});
		} else {
			uni.navigateTo({
				url: '/pages/warehouse/addWarehouse/index'
			});
		}

	};
	const jumpAddExcel = () => {
		popupAddBaby.value.close();
		uni.navigateTo({
			url: '/pages/warehouse/addWarehouseExcel/addExcel'
		});
	};

	const closePopup1 = () => {
		console.log('进来关闭111');
		popupAddBaby.value.close()
	}
	const changePop = (e) => {
		if (!e.show) {
			emit('close');
		}
	}
</script>
<style scoped lang="scss">
	.view-popup-add-baby {
		width: 100vw;
		height: 350rpx;
		background: #FFFFFF;
		border-radius: 32rpx 32rpx 0rpx 0rpx;
		overflow: hidden;
		font-family: PingFangSC, PingFang SC;

		.header-title11 {
			width: 100vw;
			height: 112rpx;
			border-bottom: 2rpx solid #F9F9F9;
			font-weight: 500;
			font-size: 32rpx;
			color: #656565;
			line-height: 32rpx;
			display: flex;
			justify-content: center;
			align-items: center;
			position: relative;

			.image-add-type {
				width: 34rpx;
				height: 34rpx;
				margin: 30rpx 0;
				position: absolute;
				right: 28rpx;
				pointer-events: auto;
			}
		}



		.view-box {
			width: 100vw;
			height: 112rpx;
			// border: 1rpx solid;
			display: flex;
			justify-content: center;
			align-items: center;
			font-weight: 600;
			font-size: 32rpx;
			color: #2C2E3A;
			line-height: 32rpx;

			// 点击时的样式
			&:active {
				background: #EEEEEE;
			}

			.image-qian1 {
				width: 28rpx;
				height: 28rpx;
				margin-right: 14rpx;
			}

			.image-qian2 {
				width: 26rpx;
				height: 30rpx;
				margin-right: 18rpx;
			}
		}
	}
</style>