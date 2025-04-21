<template>
	<view class="view-realTimeInfo">
		<image v-if="selectTab===1" class="image-snake" src="/static/images/realTimeInfo/snake-di.png"></image>
		<image v-if="selectTab===2" class="image-loong" src="/static/images/realTimeInfo/loong-di.png"></image>

		<view class="view-header-time">
			<view class="view-title">资讯</view>
			<view class="view-tab-box">
				<view class="view-little-box" @click="checkTab(1)">
					<image style="height: 48rpx;" v-if="selectTab===1" src="/static/images/realTimeInfo/snake-select.png" mode="heightFix"></image>
					<view class="view-text-op" :class="selectTab===1?'text-selected':'text-unselected'">2025蛇钞
						<view v-if="selectTab===1" class="view-select-yellow"></view>
					</view>
				</view>
				<view class="view-little-box" @click="checkTab(2)">
					<image style="height: 48rpx;" v-if="selectTab===2" src="/static/images/realTimeInfo/loong-select.png" mode="heightFix"></image>
					<view class="view-text-op" :class="selectTab===2?'text-selected':'text-unselected'">2024龙钞
						<view v-if="selectTab===2" class="view-select-yellow"></view>
					</view>
				</view>
				<view class="view-little-box" @click="checkTab(3)">
					<view class="view-text-op" :class="selectTab===3?'text-selected':'text-unselected'">贵金属纪念币
						<view v-if="selectTab===3" class="view-select-yellow"></view>
					</view>
				</view>
			</view>
		</view>
		<z-paging class="view-paging" ref="pagingTimeInfo" v-model="dataList" :default-page-no="0" :default-page-size="10" :fixed="false" @query="queryList">
			<template #refresher="{ refresherStatus }">
				<customRefresher :status="refresherStatus" />
			</template>
			<template #loadingMoreNoMore>
				<customNomore />
			</template>
			<view v-for="(item,index) in dataList">
				<view class="view-box">
					<view class="text-black">75,000不挑号诚求人民币大炮简之吧啦吧啦吧啦炮简之吧啦吧啦吧啦</view>
					<view class="text-grey">文章内容付呢看巴拉巴拉吧啦吧巴拉巴拉吧啦吧巴拉巴拉吧啦吧啦拉巴拉吧啦吧巴拉巴拉吧啦拉巴拉吧啦吧炮简之吧啦吧啦吧啦</view>
					<view class="text-little-trey">2025/04/10 13:51:00 来源:网络</view>
					
				</view>
				<view class="view-box" style="padding-right: 260rpx; padding-bottom: 100rpx;">
					<view class="text-black">85,000不挑号诚求人民币大炮简之吧啦吧啦吧啦炮简之吧啦吧啦吧啦</view>
					<view class="text-grey">文章内容付呢看巴拉巴拉吧啦吧巴拉巴拉吧啦吧巴拉巴拉吧啦吧啦拉巴拉吧啦吧巴拉巴拉吧啦拉巴拉吧啦吧炮简之吧啦吧啦吧啦</view>
					<view class="text-little-trey">2025/04/10 13:51:00 来源:网络</view>
					<image class="image-pic" style="position: absolute; right: 0;"></image>
				</view>
				<view class="view-box">
					<view class="text-black">95,000不挑号诚求人民币大炮简之吧啦吧啦吧啦炮简之吧啦吧啦吧啦</view>
					<view class="text-grey">文章内容付呢看巴拉巴拉吧啦吧巴拉巴拉吧啦吧巴拉巴拉吧啦吧啦拉巴拉吧啦吧巴拉巴拉吧啦拉巴拉吧啦吧炮简之吧啦吧啦吧啦</view>
					<view class="view-image-list">
						<image class="image-pic" v-for="i in 3"></image>
					</view>
					<view class="text-little-trey">2025/04/10 13:51:00 来源:网络</view>
				</view>
			</view>
		</z-paging>
	</view>
</template>

<script setup>
	import { ref, computed } from 'vue';
	import { onLoad, onShow } from "@dcloudio/uni-app";
	import customRefresher from '@/components/custom-refresher/custom-refresher.vue';
	import customNomore from '@/components/custom-nomore/custom-nomore.vue';
	const pagingTimeInfo = ref(null);
	const dataList = ref([]);
	const selectTab = ref(1);
	const checkTab = (tab) => {
		selectTab.value = tab;
	}


	const queryList = (pageNo, pageSize) => {
		pagingTimeInfo.value.completeByNoMore([1, 2, 3, 4, 5, 6, 7, 8, 9, 0], false);
	}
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
			left: 204rpx;
			top: 104rpx;
		}

		.image-snake {
			width: 254rpx;
			height: 168rpx;
			position: absolute;
			left: 14rpx;
			top: 104rpx;
		}

		.view-header-time {
			width: 100vw;
			height: 228rpx;
			border-bottom: 1rpx solid #F3F3F3;

			.view-title {
				font-weight: 600;
				font-size: 36rpx;
				color: #2C2E3A;
				line-height: 36rpx;
				margin: 108rpx 0 0 28rpx;
			}

			.view-tab-box {
				width: 100vw;
				height: 64rpx;
				margin-top: 20rpx;
				display: flex;
				align-items: flex-start;
				position: relative;
				padding-left: 28rpx;
				column-gap: 40rpx;

				.view-little-box {
					display: flex;
					position: relative;
					height: 54rpx;

					.text-selected {
						flex-grow: 0;
						flex-shrink: 0;
						font-weight: 600;
						font-size: 32rpx;
						color: #2C2E3A;
						line-height: 32rpx;
					}

					.view-text-op {
						height: 46rpx;
						margin-top: 8rpx;
						display: flex;
						flex-direction: column;
						justify-content: space-between;
						align-items: center;
					}

					.text-unselected {
						flex-grow: 0;
						flex-shrink: 0;
						font-weight: 400;
						font-size: 30rpx;
						color: #ABABAB;
						line-height: 30rpx;
					}

					.view-select-yellow {
						width: 68rpx;
						height: 8rpx;
						background: linear-gradient(270deg, rgba(255, 255, 255, 0) 0%, #FFC400 100%);
						border-radius: 4rpx;
					}
				}
			}
		}

		.view-paging {
			flex: 1;
			width: 100vw;

			.view-box {
				margin: 0 28rpx;
				padding: 30rpx 0;
				border-bottom: 1rpx solid #F3F3F3;
				// height: 248rpx;
				display: flex;
				flex-direction: column;
				position: relative;

				.text-black {
					font-weight: 500;
					font-size: 30rpx;
					color: #2C2E3A;
					line-height: 30rpx;
					overflow: hidden;
					white-space: nowrap;
					text-overflow: ellipsis;
				}

				.text-grey {
					font-weight: 400;
					font-size: 28rpx;
					color: #656565;
					line-height: 40rpx;
					margin-top: 16rpx;
					overflow: hidden;
					white-space: nowrap;
					text-overflow: ellipsis;
				}

				.text-little-trey {
					font-weight: 400;
					font-size: 22rpx;
					color: #ABABAB;
					line-height: 22rpx;
					margin-top: 16rpx;
					overflow: hidden;
					white-space: nowrap;
					text-overflow: ellipsis;
				}

				.image-pic {
					width: 228rpx;
					height: 198rpx;
					border-radius: 8rpx;
					border: 1rpx solid;
				}

				.view-image-list {
					display: flex;
					column-gap: 6rpx;
					margin-top: 16rpx;
				}
			}

			.view-box1 {}

			.view-box2 {}

			.view-box3 {}
		}
	}
</style>