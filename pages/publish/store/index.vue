<template>
	<view>
		<z-paging class="view-store" ref="pagingMyStore" :hide-empty-view="true" @query="queryList" @onRefresh="pullMethod">
			<template #refresher="{ refresherStatus }">
				<customRefresher :status="refresherStatus" />
			</template>
			<view class="store-section">
				<view class="header-info">
					<image @click="navigateBackHandle" src="/static/images/head/back_image.png"></image>
					<view class="title">{{ userId == otherUserId ? '我的店铺' : '他的店铺' }}</view>
					<view class="text-ddd" @click="moreRef.open()" v-if="userId != otherUserId">...</view>
				</view>
				<view class="user-info">
					<view class="avatar-info">
						<image class="avatar" :src="statisticsInfo.userAvatar || '/static/images/profile.png'"></image>
						<view>
							<view class="name-box">
								<view class="user-name">{{ statisticsInfo.nickName }}</view>
								<view style="width: 140rpx; text-align: right;">
									<view class="contact" v-if="!chatId" @click="createChatEvent(otherUserId)">
										<image class="img" src="/static/images/information/contact-2.png"></image>
										私聊
									</view>
								</view>
							</view>
							<image class="icon-type" :src="(statisticsInfo.businessType == 0) ? '/static/images/information/personal.png' : '/static/images/information/enterprise.png'"></image>
						</view>
					</view>
					<view class="deal-info">
						<text class="label">交易金额</text><text class="value">{{ statisticsInfo.totalAmount > 10000 ? `${(statisticsInfo.totalAmount/10000).toFixed(2)}万` : `${(statisticsInfo.totalAmount*1).toFixed(2)}元` }}</text>
						<text class="label">交易次数</text><text class="value">{{ statisticsInfo.totalCount }}次</text>
					</view>
				</view>
			</view>
			<view class="sticky-box" id="tabId">
				<view class="view-menu-little" v-for="(item, i) in subTabMenu" @click="tabChange(i)">
					<text :class="currentTabIndex === i?'menu-select':'menu-unselect'">{{ item }}</text>
					<view v-if="currentTabIndex === i" class="view-select-yellow" :style="selectStyle"></view>
				</view>
			</view>

			<swiper class="swiper-view" duration="300" @transition="transitionMethd" @animationfinish="animationfinishMethod" :current="currentTabIndex">
				<swiper-item v-for="(itemSwiper,indexSwiper) in subTabMenu" :key="indexSwiper">
					<myStoreWater :ref="el => setMyStoreWaterRef(el, indexSwiper)" :selfTabIndex="indexSwiper" :otherUserId="Number(otherUserId)" />
				</swiper-item>
			</swiper>
		</z-paging>
		<uni-popup type="bottom" :safe-area="false" ref="moreRef">
			<view class="view-more">
				<view class="view-fxz">更多</view>
				<image class="image-close" src="/static/images/head/close_grey.png" @click="moreRef.close()"></image>
				<view class="view-ge-list">
					<view class="view-ge" @click="cancleLahei" v-if="blackList.includes(Number(otherUserId))">
						<image class="image-pyq" src="/static/images/information/jiechulahei.png"></image>
						取消拉黑
					</view>
					<view class="view-ge" @click="lhConfirmRef.open();" v-else>
						<image class="image-pyq" src="/static/images/information/lahei.png"></image>
						拉黑该用户
					</view>
				</view>
			</view>
		</uni-popup>
		<self-confirm ref="lhConfirmRef" title="将拉黑用户" @sumitEvent="confimLh">
			<view class="viw-mz">{{ statisticsInfo.nickName }}</view>
			<view class="view-ts">对方将无法查看你的发布，也无法与你互动。对方不会收到被拉黑的通知。</view>
		</self-confirm>
	</view>
</template>
<script setup>
	import { onLoad } from '@dcloudio/uni-app'
	import { ref, nextTick, computed } from 'vue'
	import { statisticsOrderCountAndAmount, contactBlackAdd, contactBlackDelete, contactBlackList } from '@/api/order/order.js'
	import myStoreWater from '@/components/myStoreWater/myStoreWater.vue';
	import { getUserIdByChatId } from '@/api/publish/publish.js'
	import { createChatEvent } from '@/utils/common.js'
	import customRefresher from '@/components/custom-refresher/custom-refresher.vue'
	import store from '@/store';
	const userId = computed(() => store.state.user.userId);

	const otherUserId = ref('')

	const screenWidth = ref('');

	const blackList = ref([]);

	const chatId = ref('')
	const statisticsInfo = ref({
		verificationType: '',
		nickName: ''
	})

	const ifLittleHead = ref(false);
	const littleHeaderHeight = ref(0);
	const upHeight = ref(0);
	const bigHeaderHeight = ref(0);
	const headerOpacity = ref(0);
	const pagingMyStore = ref(null);
	const ifShowTop = ref(false);
	const queryList = () => {
		pagingMyStore.value.complete(true);
	};
	const pullMethod = () => {
		myStoreWaterRefs.value[currentTabIndex.value].setReload();
	}

	//tab切换
	const subTabMenu = ref(['售卖中', '求购中'])
	const currentTabIndex = ref(0)
	const selectStyle = ref({});
	const ifClickCheck = ref(false);
	const myStoreWaterRefs = ref([]);
	const topValue = ref(0);
	const canScroll = ref(false);
	const setMyStoreWaterRef = (el, index) => {
		if (el) {
			myStoreWaterRefs.value[index] = el
		}
	}
	const tabChange = (i) => {
		ifClickCheck.value = true;
		currentTabIndex.value = i
	}
	const transitionMethd = (e) => {
		if (ifClickCheck.value) return;
		let dx = e.detail.dx;
		let per = Math.abs(dx) / screenWidth.value * 100;
		if (dx > 0) {
			if (currentTabIndex.value == 0) {
				selectStyle.value = {
					left: `calc((100% - 68rpx)/2 + ${per}%)`
				}
			}
		}
		if (dx < 0) {
			if (currentTabIndex.value == 1) {
				selectStyle.value = {
					right: `calc((100% - 68rpx)/2 + ${per}%)`
				}
			}
		}
	}
	const animationfinishMethod = (e) => {
		selectStyle.value = {};
		let index = e.detail.current;
		currentTabIndex.value = index;
		ifClickCheck.value = false;
	}


	const navigateBackHandle = () => {
		uni.navigateBack({
			delta: 1,
			animationType: 'pop-out',
			animationDuration: 200
		})
	}


	const moreRef = ref(null);
	const lhConfirmRef = ref(null);
	const confimLh = async () => {
		lhConfirmRef.value.close();
		const addRes = await contactBlackAdd({ userIds: [otherUserId.value] });
		uni.showToast({ icon: 'none', title: '已拉黑，可在设置-隐私中查看' })
		const listRes = await contactBlackList({ pageNum: 0, pageSize: 999 });
		const tempList = listRes.data.rows || [];
		if (tempList.length > 0) {
			blackList.value = tempList.map(item => item.userId);
		} else {
			blackList.value = [];
		}
	}
	const cancleLahei = async () => {
		const deleteRes = await contactBlackDelete({ userIds: [otherUserId.value] });
		const listRes = await contactBlackList({ pageNum: 0, pageSize: 999 });
		const tempList = listRes.data.rows || [];
		if (tempList.length > 0) {
			blackList.value = tempList.map(item => item.userId);
		} else {
			blackList.value = [];
		}
	}


	const statisticsOrderCountAndAmountHandle = async (userId) => {
		let params = { userId }
		const res = await statisticsOrderCountAndAmount(params)
		if (res.code !== 200) return
		statisticsInfo.value = res.data
	}

	const dealInit = async (e) => {
		const userId = e.userId || ''
		const _chatId = e.chatId || ''
		otherUserId.value = userId
		chatId.value = _chatId
		if (otherUserId.value) {
			nextTick(() => {
				myStoreWaterRefs.value[0].setReload();
				myStoreWaterRefs.value[1].setReload();
			})
			statisticsOrderCountAndAmountHandle(otherUserId.value)
		}
		if (!e.userId && e.chatId) {
			const res = await getUserIdByChatId({ chatId: e.chatId })
			otherUserId.value = res.data
			nextTick(() => {
				myStoreWaterRefs.value[0].setReload();
				myStoreWaterRefs.value[1].setReload();
			})
			statisticsOrderCountAndAmountHandle(otherUserId.value)
		}
	}

	onLoad((e) => {
		const systemInfo = uni.getSystemInfoSync();
		screenWidth.value = systemInfo.screenWidth;
		dealInit(e);

		contactBlackList({ pageNum: 0, pageSize: 999 }).then(res => {
			console.log("res: " + JSON.stringify(res));
			const tempList = res.data.rows || [];
			if (tempList.length > 0) {
				blackList.value = tempList.map(item => item.userId);
				console.log(blackList.value);
			} else {
				blackList.value = [];
			}
		});
	})
</script>
<style scoped lang="scss">
	.view-store {
		font-family: PingFangSC, PingFang SC;
		overflow: hidden;
		background: #F8F8F8;
		width: 100vw;
		height: 100vh;

		.store-section {
			background: #fff url('/static/images/information/store-bg.png') no-repeat left top;
			background-size: 100% 100%;
			padding-top: 118rpx;
			height: 448rpx;
			width: 100%;

			.header-info {
				position: relative;
				display: flex;
				align-items: center;
				justify-content: center;
				height: 48rpx;
				margin-bottom: 30rpx;

				image {
					width: 48rpx;
					height: 48rpx;
					position: absolute;
					left: 28rpx;
				}

				.title {
					font-weight: 500;
					font-size: 34rpx;
					color: #2C2E3A;
				}

				.text-ddd {
					font-size: 60rpx;
					color: #2C2E3A;
					position: absolute;
					right: 28rpx;
					top: -40rpx;
				}

			}

			.user-info {
				padding: 20rpx 28rpx 30rpx;
				height: 172rpx;
				margin-bottom: 16rpx;
				background: linear-gradient(to right, #FEF7DC, transparent);
				overflow: hidden;

				.avatar-info {
					display: flex;
					margin-bottom: 10rpx;
					height: 88rpx;

					.avatar {
						width: 88rpx;
						height: 88rpx;
						border-radius: 50%;
						margin-right: 12rpx;
					}


					.icon-type {
						width: 72rpx;
						height: 34rpx;
						margin-right: 6rpx;
					}

					.name-box {
						display: flex;
						align-items: center;
						margin-bottom: 5rpx;
					}

					.user-name {
						font-weight: 500;
						font-size: 28rpx;
						color: #2C2E3A;
					}


					.contact {
						font-weight: 600;
						font-size: 24rpx;
						color: #fff;
						height: 48rpx;
						line-height: 48rpx;
						background: #BF7D2B;
						border-radius: 24rpx;
						padding: 0 20rpx;
						display: inline-block;

						image {
							width: 24rpx;
							height: 24rpx;
							display: inline-block;
							vertical-align: middle;
							margin-top: -6rpx;
						}

					}
				}

				.deal-info {
					.label {
						color: #656565;
						font-size: 24rpx;
						margin-right: 6rpx;
					}

					.value {
						font-weight: 600;
						font-size: 28rpx;
						color: #FF5500;
						margin-right: 40rpx;
					}
				}
			}

		}

		.sticky-box {
			display: flex;
			width: 100vw;
			height: 74rpx;
			overflow-x: auto;
			border-radius: 28rpx 28rpx 0 0;
			background: #FFFFFF;
			margin-top: -80rpx;

			.view-menu-little {
				display: flex;
				justify-content: center;
				height: 74rpx;
				width: 50%;
				position: relative;
				padding-top: 20rpx;

				.menu-select {
					font-weight: 600;
					font-size: 32rpx;
					color: #2C2E3A;
					line-height: 32rpx;
				}

				.menu-unselect {
					font-weight: 600;
					font-size: 30rpx;
					color: #ABABAB;
					line-height: 30rpx;
				}

				.view-select-yellow {
					width: 68rpx;
					height: 8rpx;
					background: linear-gradient(270deg, #FFFFFF 0%, #FFC400 100%);
					border-radius: 4rpx;
					position: absolute;
					bottom: 10rpx;
				}
			}

		}

		.swiper-view {
			width: 100vw;
			height: calc(100vh - 442rpx);
			overflow: hidden;
			background: #F8F8F8;
		}

	}

	.view-more {
		width: 100vw;
		height: 358rpx;
		background: #FFFFFF;
		border-radius: 20rpx 20rpx 0rpx 0rpx;
		position: relative;

		.view-fxz {
			font-weight: 600;
			font-size: 32rpx;
			color: #2C2E3A;
			line-height: 32rpx;
			display: flex;
			// align-items: center;
			justify-content: center;
			padding: 32rpx 0;
		}

		.image-close {
			width: 34rpx;
			height: 34rpx;
			position: absolute;
			right: 24rpx;
			top: 34rpx;
		}

		.view-ge-list {
			display: flex;
			flex-wrap: wrap;

			.view-ge {
				font-weight: 400;
				font-size: 24rpx;
				color: #2C2E3A;
				line-height: 24rpx;
				display: flex;
				flex-direction: column;
				align-items: center;
				margin: 0 40rpx;
			}

			.image-pyq {
				width: 100rpx;
				height: 100rpx;
				margin-bottom: 18rpx;
			}
		}
	}

	.viw-mz {
		display: flex;
		justify-content: center;
		font-weight: 600;
		font-size: 34rpx;
		color: #2C2E3A;
		line-height: 34rpx;
	}

	.view-ts {
		margin-top: 30rpx;
		margin-bottom: 30rpx;
	}
</style>