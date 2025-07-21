<template>
	<view class="page-loong-snake">
		<!-- 一键查询pop -->
		<uni-popup ref="popRef" type="bottom" @change="searchPopChange" :safeArea="false">
			<view class="view-pop">
				<view class="popup-header">
					<text class="text-title">请选择品种</text>
					<image @click="popRef.close()" class="image-cha" src="/static/images/head/close_grey.png"></image>
				</view>
				<view class="list-item" v-if="props.popType=='oneFind'">
					<view class="link" @tap="goToMatchDetail(BanknoteCaregoryEnum.LOONG_2024_BANKNOTE)">{{BanknoteCaregoryEnum.LOONG_2024_BANKNOTE.info}}</view>
					<view class="link" @tap="goToMatchDetail(BanknoteCaregoryEnum.SNAKE_2025_BANKNOTE)">{{BanknoteCaregoryEnum.SNAKE_2025_BANKNOTE.info}}</view>
				</view>
				<view class="list-item" v-if="props.popType=='bigPan'">
					<view class="link" data-type="1" @click="clickJumpPan(1,BanknoteCaregoryEnum.LOONG_2024_BANKNOTE.info)">{{BanknoteCaregoryEnum.LOONG_2024_BANKNOTE.info}}</view>
					<view class="link" @click="clickJumpPan(2,BanknoteCaregoryEnum.SNAKE_2025_BANKNOTE.info)">{{BanknoteCaregoryEnum.SNAKE_2025_BANKNOTE.info}}</view>
				</view>
			</view>

		</uni-popup>
	</view>
</template>

<script setup>
	import { ref, computed, onMounted } from "vue";
	import { onLoad, onShow } from "@dcloudio/uni-app";
	import { BanknoteCaregoryEnum } from '@/enum/BanknoteCaregoryEnum.js';
	const props = defineProps({
		popType: {
			type: String,
			default: 'oneFind',
		}
	});

	const emit = defineEmits(['close']);

	const popRef = ref(null);

	const searchPopChange = (e) => {
		e.show ? uni.hideTabBar({ animation: false }) : uni.showTabBar({ animation: true });
		if (!e.show) {
			emit('close');
		};
	};

	const goToMatchDetail = (paramVo) => {
		popRef.value.close();
		uni.navigateTo({
			url: '/pages/warehouse/numberDefaultDetail/index?productTempId=' + '' + '&productCategoryId=' + paramVo.code + '&productName=' + paramVo.info
		});
	};
	const clickJumpPan = (banknoteType, productName) => {
		popRef.value.close();
		uni.navigateTo({
			url: `/pages/tray/firstTrend/firstTrend?banknoteType=${banknoteType}&productName=${productName}`
		});
	}

	onMounted(() => {
		popRef.value.open();
	})
</script>

<style scoped lang="scss">
	.page-loong-snake {
		font-family: PingFangSC, PingFang SC;

		.view-pop {
			width: 100vw;
			background: #FFFFFF;
			border-radius: 20rpx 20rpx 0rpx 0rpx;
			display: flex;
			flex-direction: column;
			padding-bottom: 80rpx;

			.popup-header {
				display: flex;
				align-items: center;
				justify-content: center;
				margin-top: 34rpx;
				margin-bottom: 34rpx;
				position: relative;


				.text-title {
					font-weight: 600;
					font-size: 28rpx;
					color: #656565;
					line-height: 28rpx;
				}

				.image-cha {
					width: 28rpx;
					height: 28rpx;
					position: absolute;
					right: 32rpx;
				}
			}

			.list-item {
				.link {
					height: 110rpx;
					line-height: 114rpx;
					text-align: center;
					font-weight: 600;
					font-size: 32rpx;
					color: #2C2E3A;
					border-top: 2rpx solid #F9F9F9;
					// border: 1rpx solid;

					&:active {
						background: #F9F9F9;
					}
				}
			}

		}

	}
</style>