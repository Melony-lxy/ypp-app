<template>
	<view class="view-realTimeInfo">
		<image class="image-loong" src="/static/images/realTimeInfo/loong-di.png"></image>
		<image class="image-snake" src="/static/images/realTimeInfo/snake-di.png"></image>


		<view class="view-header-time">
			<view class="view-first-hang">
				<view class="view-title">全网行情</view>
				<view class="view-hqan" v-if="[0,1].includes(selectTab)&&ifTouShow" @click="clickJumpPrice">
					<image src="/static/images/realTimeInfo/rmb-little.png" style="width: 40rpx; height: 36rpx; margin-right: 4rpx;" />
					<view class="text-hqjg">行情价格</view>
					<image src="/static/images/realTimeInfo/price-expand.png" style="width: 16rpx; height: 24rpx; margin-left: 6rpx;" />
				</view>
			</view>

			<view class="view-tab-box">
				<view v-for="(item,index) in tabList">
					<view class="view-little-box" @click="checkTab(index)" v-if="index===0">
						<image style="height: 48rpx;" src="/static/images/realTimeInfo/loong-select.png" mode="heightFix"></image>
						<view class="view-text-op" :class="selectTab===index?'text-selected':'text-unselected'">{{item.name}}
							<view v-if="selectTab===index" class="view-select-yellow" :style="selectStyle"></view>
						</view>
					</view>
					<view class="view-little-box" @click="checkTab(index)" v-if="index===1">

						<image style="height: 48rpx;" src="/static/images/realTimeInfo/snake-select.png" mode="heightFix"></image>
						<view class="view-text-op" :class="selectTab===index?'text-selected':'text-unselected'">{{item.name}}
							<view v-if="selectTab===index" class="view-select-yellow" :style="selectStyle"></view>
						</view>
					</view>
					<view class="view-little-box" @click="checkTab(index)" v-if="index>1">
						<view class="view-text-op" :class="selectTab===index?'text-selected':'text-unselected'">{{item.name}}
							<view v-if="selectTab===index" class="view-select-yellow" :style="selectStyle"></view>
						</view>
					</view>
				</view>
			</view>
		</view>

		<view class="view-body-box" id="bodyId">
			<swiper style="width: 100%; height: 100%; overflow: hidden;" duration="300" @transition="transitionMethd" @animationfinish="animationfinishMethod" :current="selectTab">
				<swiper-item class="swiper-item" v-for="(itemSwiper,indexSwiper) in tabList">
					<pagingItem ref="listRef" :selectTab="selectTab" :currentIndex="indexSwiper" :heightShu="heightShu" :bankType="itemSwiper.bankType"></pagingItem>
				</swiper-item>
			</swiper>
		</view>
	</view>
</template>

<script setup>
	import { ref, computed, getCurrentInstance, onMounted } from 'vue';
	import { onLoad, onShow, onUnload } from "@dcloudio/uni-app";
	import pagingItem from '@/components/page/pagingItem.vue';

	const instance = getCurrentInstance();
	const tabList = ref([
		{ name: '2024龙钞', code: 'dragon2024', selected: false, bankType: 1 },
		{ name: '2025蛇钞', code: 'snake2025', selected: false, bankType: 2 },
		{ name: '贵金属纪念币', code: 'precious_metal', selected: false, bankType: 3 }
	]);
	const selectStyle = ref({});
	const screenWidth = ref(uni.getSystemInfoSync().screenWidth);
	const selectTab = ref(0);
	const heightShu = ref(0);
	const listRef = ref([]);
	const ifClickCheck = ref(false);
	const ifTouShow = ref(false);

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

	const clickJumpPrice = () => {
		uni.navigateTo({
			url: '/pages/price/price/index'
		})
	};

	const upateShowTou = (ifShow) => {
		ifTouShow.value = ifShow;
	};

	onLoad(() => {
		uni.$on('upateShowTouEmit', upateShowTou);
	});
	onUnload(() => {
		uni.$off('upateShowTouEmit', upateShowTou);
	});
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
	.view-realTimeInfo {
		width: 100vw;
		height: 100vh;
		display: flex;
		flex-direction: column;
		background: #FFFFFF;
		font-family: PingFangSC, PingFang SC;
		position: relative;

		.image-loong {
			width: 254rpx;
			height: 168rpx;
			position: absolute;
			left: 18rpx;
			top: 110rpx;
		}

		.image-snake {
			width: 254rpx;
			height: 168rpx;
			position: absolute;
			left: 234rpx;
			top: 110rpx;
		}

		.view-header-time {
			width: 100vw;
			height: 228rpx;
			border-bottom: 1rpx solid #F3F3F3;

			.view-first-hang {
				margin: 108rpx 28rpx 0;
				// border: 1rpx solid;
				display: flex;
				align-items: center;
				justify-content: space-between;

				.view-title {
					font-weight: 600;
					font-size: 36rpx;
					color: #2C2E3A;
					line-height: 36rpx;
				}

				.view-hqan {
					display: flex;
					align-items: center;

					.text-hqjg {
						font-weight: 600;
						font-size: 28rpx;
						color: #FFC400;
						line-height: 28rpx;
					}
				}

			}


			.view-tab-box {
				width: 100vw;
				height: 64rpx;
				margin-top: 20rpx;
				display: flex;
				align-items: flex-start;
				position: relative;
				padding-left: 28rpx;
				column-gap: 36rpx;
				// outline: 1rpx solid;


				.view-little-box {
					display: flex;

					height: 54rpx;
					// border: 1rpx solid;

					.text-selected {
						flex-grow: 0;
						flex-shrink: 0;
						font-weight: 600;
						font-size: 30rpx;
						color: #2C2E3A;
						line-height: 30rpx;
					}

					.view-text-op {
						height: 46rpx;
						margin-top: 8rpx;
						display: flex;
						flex-direction: column;
						justify-content: space-between;
						align-items: center;
						position: relative;

						.view-select-yellow {
							position: absolute;
							bottom: 0;
							// left: calc((100% - 68rpx)/2);
							// right: calc((100% - 68rpx)/2);
							width: 68rpx;
							height: 8rpx;
							background: linear-gradient(270deg, rgba(255, 255, 255, 0) 0%, #FFC400 100%);
							border-radius: 4rpx;
						}
					}

					.text-unselected {
						flex-grow: 0;
						flex-shrink: 0;
						font-weight: 400;
						font-size: 30rpx;
						color: #ABABAB;
						line-height: 30rpx;
					}



				}
			}

			.view-select-box-line {
				height: 10rpx;
				width: 100vw;
				display: flex;
				flex-direction: row;
			}

		}

		.view-body-box {
			flex: 1;
			width: 100vw;
			// height: 800rpx;
			overflow: hidden;
			background: #F8F8F8;

			.swiper-item {
				width: 100%;
				height: 100%;
				flex: 1;
				overflow: hidden;
			}
		}

	}
</style>