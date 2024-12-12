<template>
	<view>
		<uni-popup ref="popNumberDetail" type="bottom" @change="changePop">
			<view class="pop-number-detail">
				<view class="view-pop-head">
					<text class="text-title">配号</text>
					<image class="image-cha" @click="closePopNumberDetail" src="/static/images/head/close_grey.png" />
				</view>
			
			</view>
		</uni-popup>

		

	</view>
</template>

<script setup>
	import {
		ref,
		computed,
		onMounted,
	} from 'vue';
	import {
		onLoad,
	} from "@dcloudio/uni-app";
	import {
		getNumDetail,
		updateRate,
		addRemark
	} from '@/api/product/productTemp.js';
	

	const popNumberDetail = ref(null);
	


	const props = defineProps({
		crownType: {
			type: String,
			default: '1',
		},
		numberFirst: {
			type: String,
			default: '',
		},
		numberLast: {
			type: String,
			default: '',
		},
		ifBeizhu: {
			type: Boolean,
			default: false,
		},
		ifYijia: {
			type: Boolean,
			default: false,
		}
	});
	const emit = defineEmits(['close']);

	
	// 格式化数字，保留两位小数
	const formatLittleNumber = (num) => {
		return num.toFixed(2);
	};

	const openPopNumberDetail = () => {
		popNumberDetail.value.open();
	};
	const closePopNumberDetail = () => {
		popNumberDetail.value.close()
	}
	const changePop = (e) => {
		if (!e.show) {
			emit('close');
		}
	}

	


	

	onLoad(() => {
		

	});
	onMounted(() => {
		openPopNumberDetail();
		// openRemark();
	});
</script>

<style scoped lang="scss">
	.label-common {
		display: inline-flex;
		justify-content: center;
		align-items: center;
		padding: 12rpx 28rpx;
		margin-right: 20rpx;
		border-radius: 12rpx;
		white-space: nowrap;


		font-family: PingFangSC, PingFang SC;
		font-weight: 600;
		font-size: 26rpx;
		line-height: 26rpx;
		text-align: left;
		font-style: normal;
	}

	.label-common-big {
		display: inline-flex;
		justify-content: center;
		align-items: center;
		padding: 12rpx 28rpx;
		margin-right: 20rpx;
		border-radius: 12rpx;
		white-space: nowrap;


		font-family: PingFangSC, PingFang SC;
		font-weight: 600;
		font-size: 26rpx;
		line-height: 26rpx;
		text-align: left;
		font-style: normal;
	}

	.pop-number-detail {
		width: 750rpx;
		height: 90vh;
		background: #FFFFFF;
		border-radius: 20rpx 20rpx 0rpx 0rpx;
		display: flex;
		flex-direction: column;
		position: relative;

		.view-pop-head {
			width: 750rpx;
			height: 96rpx;
			display: flex;
			align-items: center;

			.text-title {
				font-family: PingFangSC, PingFang SC;
				font-weight: 600;
				font-size: 32rpx;
				color: #656565;
				line-height: 32rpx;
				margin-left: 320rpx;
			}

			.image-cha {
				width: 30rpx;
				height: 30rpx;
				margin-left: 300rpx;
				// background: #ABABAB;
				// border: 1rpx solid #ABABAB;
			}
		}

	
	}

</style>