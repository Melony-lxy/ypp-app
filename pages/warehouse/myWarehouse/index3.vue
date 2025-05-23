<template>
	<view class="container-warehouse">
		<view class="view-my">
			<image @click="clickBack" class="image-back" src="/static/images/head/back_image.png"></image>
			<text class="text-my-title">我的仓库</text>
			<view class="view-bmd" @click="clickGoPei8t">
				<!-- 			<view v-if="ifSpecial==1" class="view-bmd" @click="clickGoPei8t"> -->
				<image class="image-bmd" src="/static/images/warehouse/pei_8t.png"></image>
				<text class="text-bmd">白名单</text>
			</view>
			<view class="view-tjbb" @click="jumpAdd()">
				<image class="image-tjbb" src="/static/images/warehouse/baoxiang.png"></image>
				<text class="text-tjbb">添加宝贝</text>
			</view>
			<view class="view-cp">
				<view class="view-mz">藏品总数</view>
				<view class="view-sl">1.6万</view>
			</view>
		</view>
		<!-- <view class="view-tab">
			<view class="view-tab-box" @click="checkTab(0)">
				<view :class="selectTab===0?'text-select':'text-unselect'">个人仓库</view>
				<view v-if="selectTab===0" class="view-yellow" :style="selectStyle"></view>
			</view>
			<view class="view-tab-box" @click="checkTab(1)">
				<view :class="selectTab===1?'text-select':'text-unselect'">寄售仓库</view>
				<view v-if="selectTab===1" class="view-yellow" :style="selectStyle"></view>
			</view>
		</view> -->

		<view class="view-body-box" id="bodyId">
			<swiper style="width: 100%; height: 100%; overflow: hidden;" @transition="transitionMethd" @animationfinish="animationfinishMethod" :current="selectTab">
				<swiper-item class="swiper-item">
					<personWarehouse :heightShu="heightShu" />
				</swiper-item>
				<!-- <swiper-item class="swiper-item">
					<depositWarehouse :heightShu="heightShu" />
				</swiper-item> -->
			</swiper>
		</view>
		<view>
			<uni-popup ref="popXuanRuku" type="right" mask-background-color="rgba(248, 248, 248, 0)">
				<view class="pop-chaxun">
					<image class="image-heijian" src="/static/images/warehouse/numberDetail/white_jian.png"></image>
					<view class="view-box">
						<view class="text-xuanze-zi" @click="jumpAddIamge">
							<image class="image-qian1" src="/static/images/warehouse/addWarehouseExcel/photo_import.png"></image>
							拍照录入
						</view>
						<view class="text-xuanze-zi" @click="jumpAddExcel">
							<image class="image-qian2" src="/static/images/warehouse/addWarehouseExcel/excel_import.png"></image>表格录入
						</view>
					</view>
				</view>
			</uni-popup>
		</view>
	</view>
</template>

<script setup>
	import store from '@/store';
	import { ref, computed, onMounted, getCurrentInstance } from "vue";
	import { onLoad, onShow, onUnload } from "@dcloudio/uni-app";
	import personWarehouse from '@/components/warehouse/personWarehouse.vue';
	import depositWarehouse from '@/components/warehouse/depositWarehouse.vue';
	const instance = getCurrentInstance();

	//常规参数
	const ifSpecial = computed(() => store.state.user.ifSpecial);

	const selectStyle = ref({});
	const screenWidth = ref(uni.getSystemInfoSync().screenWidth);
	const selectTab = ref(0);
	const heightShu = ref(0);
	const ifClickCheck = ref(false);
	const popXuanRuku = ref(null);

	const clickBack = () => {
		uni.navigateBack({
			delta: 1
		})
	};
	const clickGoPei8t = () => {
		uni.navigateTo({
			url: '/pages/warehouse/addWarehouse/queryNumber'
		});
	};

	const transitionMethd = (e) => {
		if (ifClickCheck.value) return;
		let dx = e.detail.dx;
		let per = Math.abs(dx) / screenWidth.value * 100;
		if (dx > 0) {
			selectStyle.value = {
				left: `calc((100% - 68rpx)/2 + ${per}%)`
			}
		}
		if (dx < 0) {
			selectStyle.value = {
				right: `calc((100% - 68rpx)/2 + ${per}%)`
			}
		}
	}
	const animationfinishMethod = (e) => {
		selectStyle.value = {};
		selectTab.value = e.detail.current;
		if (ifClickCheck.value) {
			ifClickCheck.value = false;
		}
	}
	const checkTab = (tab) => {
		ifClickCheck.value = true;
		selectTab.value = tab;
	}
	const jumpAdd = () => {
		popXuanRuku.value.open();
	};
	const jumpAddIamge = () => {
		popXuanRuku.value.close();
		uni.navigateTo({
			url: '/pages/warehouse/addWarehouse/index'
		});
	};
	const jumpAddExcel = () => {
		popXuanRuku.value.close();
		uni.navigateTo({
			url: '/pages/warehouse/addWarehouseExcel/addExcel'
		});
	};


	onMounted(() => {
		const query = uni.createSelectorQuery().in(instance.proxy);
		query
			.select("#bodyId")
			.boundingClientRect((data) => {
				heightShu.value = data.height;
			})
			.exec();
	});
</script>

<style lang="scss" scoped>
	.container-warehouse {
		width: 100vw;
		height: 100vh;
		display: flex;
		flex-direction: column;
		align-items: center;
		font-family: PingFangSC, PingFang SC;
		background: #F8F8F8;


		.view-my {
			width: 100vw;
			height: 268rpx;
			background: linear-gradient(217deg, #F1FCFF 0%, #FCEFD3 100%);
			background-image: url('/static/images/warehouse/head_image.png');
			background-size: cover;
			position: relative;
			z-index: 1;
			display: flex;
			justify-content: center;

			.image-back {
				width: 48rpx;
				height: 48rpx;
				position: absolute;
				left: 16rpx;
				top: 118rpx;
			}

			.text-my-title {
				display: inline-block;
				padding: 0;
				height: 34rpx;
				font-weight: 500;
				font-size: 34rpx;
				color: #2C2E3A;
				line-height: 34rpx;
				margin-top: 126rpx;
			}

			.view-bmd {
				position: absolute;
				top: 98rpx;
				right: 176rpx;
				display: flex;
				flex-direction: column;
				align-items: center;

				.image-bmd {
					width: 84rpx;
					height: 58rpx;
					flex-grow: 0;
					flex-shrink: 0;
				}

				.text-bmd {
					font-weight: 600;
					font-size: 24rpx;
					color: #BF7D2B;
					line-height: 24rpx;
					margin-top: 8rpx;
				}
			}

			.view-tjbb {
				position: absolute;
				top: 78rpx;
				right: 46rpx;
				display: flex;
				flex-direction: column;
				align-items: center;

				.image-tjbb {
					width: 92rpx;
					height: 80rpx;
					flex-grow: 0;
					flex-shrink: 0;
				}

				.text-tjbb {
					font-weight: 600;
					font-size: 24rpx;
					color: #BF7D2B;
					line-height: 24rpx;
					margin-top: 6rpx;
				}
			}

			.view-cp {
				display: flex;
				align-items: center;
				position: absolute;
				left: 28rpx;
				bottom: 24rpx;

				.view-mz {
					font-weight: 400;
					font-size: 24rpx;
					color: #656565;
					line-height: 24rpx;
				}

				.view-sl {
					font-weight: 600;
					font-size: 28rpx;
					color: #2C2E3A;
					line-height: 28rpx;
					margin-left: 8rpx;
				}
			}


		}

		.view-tab {
			width: 100vw;
			height: 76rpx;
			background: #FFFFFF;
			border-radius: 12rpx 12rpx 0rpx 0rpx;
			display: flex;

			.view-tab-box {
				width: 50%;
				display: flex;
				flex-direction: column;
				align-items: center;
				// border: 1rpx solid;
				padding-top: 30rpx;
				position: relative;

				.view-yellow {
					width: 52rpx;
					height: 8rpx;
					background: linear-gradient(270deg, #FFF8DF 0%, #FFC400 100%);
					border-radius: 4rpx;
					margin-top: 4rpx;
					position: absolute;
					bottom: 0;
				}

				.view-yellow-no {
					width: 52rpx;
					height: 8rpx;
					border-radius: 4rpx;
					margin-top: 4rpx;
				}

				.text-select {
					font-weight: 600;
					font-size: 30rpx;
					color: #2C2E3A;
					line-height: 30rpx;
				}

				.text-unselect {
					font-weight: 400;
					font-size: 30rpx;
					color: #ABABAB;
					line-height: 30rpx;
				}
			}
		}

		.view-body-box {
			flex: 1;
			width: 100vw;
			overflow: hidden;
			background: #F8F8F8;

			.swiper-item {
				width: 100%;
				height: 100%;
				flex: 1;
				overflow: hidden;
			}
		}


		.pop-chaxun {
			width: 232rpx;
			display: flex;
			flex-direction: column;

			margin-right: 30rpx;
			margin-top: 190rpx;

			.view-box {
				background: #F8F8F8;
				box-shadow: 0rpx 10rpx 16rpx 0rpx rgba(44, 46, 59, 0.16);
				border-radius: 8rpx;
				display: flex;
				flex-direction: column;
				padding-top: 5rpx;
				padding-bottom: 5rpx;
				margin-top: -2rpx;

			}

			.image-heijian {
				width: 20rpx;
				height: 14rpx;
				margin-left: 180rpx;
			}

			.text-xuanze-zi {
				font-weight: 400;
				font-size: 28rpx;
				color: #2C2E3A;
				line-height: 28rpx;
				height: 76rpx;
				display: flex;
				align-items: center;
				justify-content: center;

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
	}
</style>