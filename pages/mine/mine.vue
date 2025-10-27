<template>
	<view>
		<view class="mine-header-little" id="littleHeaderId" :style="{ opacity: headerOpacity}">
			<template v-if="headerOpacity>=1">
				<image class="image-avatar" :src="avatar"></image>
				<image class="image-vip-box" src="/static/images/mine/vip-member-decoration.png" @click="jumpUpdateUser"></image>
				<view class="view-nickname">{{nickName}}</view>
			</template>
		</view>
		<image class="image-setting" @click="clickSetting()" src="/static/images/mine/gear.png"></image>
		<image class="image-share" @click="clickInvite()" src="/static/images/mine/share.png"></image>
		<z-paging class="view-mine" ref="pagingMine" :hide-empty-view="true" @query="queryList" @scroll="scrollMethod" @onRefresh="pullMethod" @scrolltolower="loadingStatusChangeMethod" id="pageId" back-to-top-img="/static/images/mine/up-to-top.png" :auto-show-back-to-top="true">
			<template #refresher="{ refresherStatus }">
				<customRefresher :status="refresherStatus" />
			</template>
			<view class="view-up-box" id="upId">
				<view class="mine-header-big" id="bigHeaderId">
					<image class="image-avatar" :src="avatar"></image>
					<image class="image-vip-box" src="/static/images/mine/vip-member-decoration.png" @click="jumpUpdateUser"></image>
					<view class="view-nickname">{{nickName}}</view>
					<view class="view-zshy">赠送会员有效期至:2026-01-01
						<image class="image-extend-grey" src="/static/images/mine/extend-dark-grey.png"></image>
					</view>
				</view>
				<view class="view-hy-jf">
					<view class="view-jf">
						<view style="margin-right: 166rpx; margin-top: 30rpx;">
							<image class="image-jfzx" src="/static/images/mine/jfzx.png" @click="clickPoints"></image>
							<view class="text-zjf">总积分</view>
							<view class="text-zjf">{{rewardPoint}}</view>
						</view>
						<view class="view-zjf-ab-hz" @click="ifInvitePoint=true">
							<view class="text-zjf-btn">赚积分</view>
							<image class="image-ydyb" src="/static/images/mine/fudai.png"></image>
						</view>
					</view>
					<view class="view-member" v-if="ifMember">
						<view class="view-hym">
							<view class="text-cwhy">会员码:{{memberNumber}}</view>
							<image @click="clickMemberJieshi" class="image-question" src="/static/images/mine/question-mark.png"></image>
						</view>
						<view class="view-yyqrs-text" @click="clickInviteList">
							已邀请人数
							<image class="image-extend-yellow" src="/static/images/mine/yellow-enter.png"></image>
						</view>
						<view class="view-yyqrs-count">{{inviterCount}}</view>
					</view>
					<view class="view-member" v-else>
						<image class="image-cwgchy" src="/static/images/mine/cwgchy.png" @click="toJumpMember"></image>
						<view class="center-style" @click="clickMemberJieshi">
							<view class="text-smgchy">什么是共创会员</view>
							<image class="image-question" src="/static/images/mine/yellow-question-mark.png"></image>
						</view>
					</view>
				</view>
				<view class="view-count">
					<view class="view-zc" @click="clickViewBalance">资产
						<image class="image-eye" :src="ifWalletLook?'/static/images/mine/open-eye.png':'/static/images/mine/close-eye.png'" mode="widthFix"></image>
					</view>
					<view class="view-count-row1">
						<view class="view-black">{{totalAmount}}</view>
						<view class="view-grey">交易金额(元)</view>
						<view class="view-black" style="margin-left: 20px;">{{totalCount}}</view>
						<view class="view-grey">交易次数</view>
					</view>
					<view class="view-count-row2">
						<view class="view-wallet-warehouse view-wallet">
							<view class="text-wdqb">我的钱包</view>
							<view v-if="isAuthentication" class="text-wsjs">{{ifWalletLook?balanceAmt:'****'}}</view>
							<view v-else class="text-wsjs">- -</view>
							<view class="text-zhye">账户余额(元)
							</view>
							<view class="view-go-tixian" @click="withdrawalHandle" v-if="isAuthentication">
								去提现
								<image class="image-grey-extend" src="/static/images/mine/extend-dark-yellow.png"></image>
							</view>
							<view class="view-go-tixian" @click="openPopAuth" v-else>
								去认证
								<image class="image-grey-extend" src="/static/images/mine/extend-dark-yellow.png"></image>
							</view>
						</view>
						<view class="view-wallet-warehouse view-warehouse">
							<view class="text-wdqb">我的仓库</view>
							<view class="text-wsjs">{{ifWalletLook?warehouseAssets:'****'}}</view>
							<view class="text-zhye">总库存估值(元)
							</view>
							<view class="view-go-tixian" @click="gotoWarehouse">
								查看宝贝
								<image class="image-grey-extend" src="/static/images/mine/extend-dark-yellow.png"></image>
							</view>
						</view>
					</view>
					<view class="view-jsck">
						<view style="display: flex; align-items: flex-end; justify-content: space-between;">
							<view class="text-jsck">
								寄售仓库
								<text class="text-hong-shu" v-if="jsCount&&jsCount>0">{{jsCount}}</text>
								<image style="height: 36rpx;" mode="heightFix" src="/static/images/consignmentWarehouse/js-wd.png"></image>
							</view>
							<view class="text-ckbb" v-if="isAuthentication" @click="openPassword(1)">
								查看仓库
								<image class="image-grey-extend" src="/static/images/mine/extend-dark-yellow.png"></image>
							</view>
							<view class="text-ckbb" v-else @click="openPopAuth">
								去认证
								<image class="image-grey-extend" src="/static/images/mine/extend-dark-yellow.png"></image>
							</view>
						</view>
						<view style="display: flex; margin-top: 16rpx;">
							<view style="display: flex; flex-direction: column;">
								<view v-if="isAuthentication" class="text-kczy-zhi">{{ifWalletLook?amount:'****'}}</view>
								<view v-else class="text-kczy-zhi">- -</view>
								<view class="text-kczj">库存总计(元)</view>
							</view>
							<view style="display: flex; flex-direction: column; margin-left: 100rpx;" v-if="isAuthentication&&ifWalletLook">
								<view class="view-up">
									<image class="image-jt" :src="profitAndLossRate>=0?'/static/images/consignmentWarehouse/up.png':'/static/images/consignmentWarehouse/down.png'"></image>
									<text :style="{color: profitAndLossRate>=0?'#FF5500':'#29C96E'}">{{profitAndLossAmount}}({{profitAndLossRate>=0?'+':''}}{{profitAndLossRate}}%)</text>
								</view>
								<view class="text-jryk">今日盈亏(元)</view>
							</view>
						</view>
						<view class="view-js-qc">
							<view @click="openPassword(2)" class="qg-box">求购中
								<image style="width: 12rpx; height: 20rpx;margin-left: 4rpx;" src="/static/images/mine/extend-light-grey.png"></image>
							</view>
							<view @click="openPassword(3)" class="qg-box">出售中
								<image style="width: 12rpx; height: 20rpx;margin-left: 4rpx;" src="/static/images/mine/extend-light-grey.png"></image>
							</view>
						</view>
					</view>

				</view>
				<view class="view-wdjy">
					<view class="text-wdjy">我的交易</view>
					<view class="view-box-list">
						<view class="view-jiayi-little-box" @click="clickJump('/pages/order/myBought/index')">
							<image class="image-maidao" src="/static/images/mine/maidao.png"></image>
							我买到的
							<text class="text-hong-shu" v-if="buyCount&&buyCount>0">{{buyCount}}</text>
						</view>
						<view class="view-jiayi-little-box" @click="clickJump('/pages/order/mySold/index')">
							<image class="image-maidao" src="/static/images/mine/maichu.png"></image>
							我卖出的
							<text class="text-hong-shu" v-if="sellCount&&sellCount>0">{{sellCount}}</text>
						</view>
						<view class="view-jiayi-little-box" @click="clickJump('/pages/discussPrice/sellerPrice/index')">
							<image class="image-maidao" src="/static/images/mine/yijia.png"></image>
							我的议价
							<text class="text-hong-shu" v-if="discussCount&&discussCount>0">{{discussCount}}</text>
						</view>
						<view class="view-jiayi-little-box" @click="clickJump('/pages/publish/myPublish/index')">
							<image class="image-maidao" src="/static/images/mine/fabu.png"></image>
							我的发布
						</view>
					</view>
				</view>
			</view>
			<view class="sticky-box" id="tabId">
				<view class="view-menu-little" v-for="(item, i) in subTabMenu" @click="tabChange(i)">
					<text :class="currentTabIndex === i?'menu-select':'menu-unselect'">{{ item }}</text>
					<view v-if="currentTabIndex === i" class="view-select-yellow" :style="selectStyle"></view>
				</view>
			</view>

			<swiper class="swiper-view" duration="300" @transition="transitionMethd" @animationfinish="animationfinishMethod" :disable-touch="true" :current="currentTabIndex" :style="{height: swiperHeightReal+'px'}">
				<swiper-item v-for="(itemSwiper,indexSwiper) in subTabMenu" :key="indexSwiper" class="swiper-item-view">
					<mineWater :ref="el => setMineWaterRef(el, indexSwiper)" :selfTabIndex="indexSwiper" :currentTabIndex="currentTabIndex" @setParentHeight="setParentHeight" />
				</swiper-item>
			</swiper>
		</z-paging>
		<MemberInvite v-if="showMemberInvite" @close="closePopupMember" />
		<custom-confirm ref="authenticationPopDom" title="" confirmText="立即认证" cancelText="稍后认证" @sumitEvent="goToNameAuth">
			<view style="text-align: center;">您还未实名认证，请先去实名哦～</view>
		</custom-confirm>
		<image v-if="ifShowTop" @click="clickUpTop" class="image-up" src="/static/images/mine/up-to-top.png"></image>
		<view>
			<uni-popup ref="popupCkZhiyin" type="right" @change="changeZhiyinPop">
				<view class="view-tishi-box" @click="clickCloseCkZhiyin" k>
					<view class="view-wdck">
						<view class="text-wdqb">我的仓库</view>
						<view class="text-wsjs">*****</view>
						<view class="text-zhye">总库存估值(元)
						</view>
						<view class="view-go-tixian">
							查看宝贝
							<image class="image-grey-extend" src="/static/images/mine/extend-dark-yellow.png"></image>
						</view>
					</view>
					<image class="image-shou" src="/static/images/mine/shou.png"></image>
					<view class="view-white-zi">我的仓库移动到这里了，</view>
					<view class="view-white-zi">来这里添加宝贝哟～</view>
					<label class="label-zdl">我知道了</label>
				</view>
			</uni-popup>
		</view>
		<confirmPassword v-if="ifPassword" @close="ifPassword=false" @callSuccess="passwordJump" />
		<operatePoints v-if="ifInvitePoint" @close="ifInvitePoint=false" />
	</view>
</template>

<script setup>
	import { ref, computed, onMounted, getCurrentInstance, nextTick } from 'vue';
	import { onLoad, onShow, onUnload } from "@dcloudio/uni-app";
	import store from '@/store';
	import customRefresher from '@/components/custom-refresher/custom-refresher.vue';
	import customNomore from '@/components/custom-nomore/custom-nomore.vue';
	import mineWater from '@/components/mineWater/mineWater.vue';
	import confirmPassword from '@/components/confirmPassword/confirmPassword.vue';
	import { bargainingCount2 } from '@/api/trade/trade.js';
	import { myTotalPoint } from '@/api/member/member.js';
	import { taskToInvite } from '@/api/lottery/lottery.js';
	import { queryOrderCount, queryStorageOrderCount, statisticsOrderCountAndAmount } from '@/api/order/order.js';
	import { getInventoryList } from '@/api/publish/publish.js';
	import { balanceQuery } from '@/api/pay/pay.js';
	import { getWarehouseAssets } from '@/api/product/productTemp.js';
	import MemberInvite from '@/components/memberInvite/MemberInvite.vue';
	import { getMoneyImgUrl, goToNameAuth } from '@/utils/common';
	import operatePoints from '@/components/operatePoints/operatePoints.vue';
	const instance = getCurrentInstance().proxy;

	//用户参数
	const nickName = computed(() => store.state.user.nickName);
	const avatar = computed(() => store.state.user.avatar);
	const ifLogin = computed(() => store.state.user.ifLogin);
	const ifSpecial = computed(() => store.state.user.ifSpecial);
	const ifMember = computed(() => store.state.user.ifMember);
	const memberNumber = computed(() => store.state.user.memberNumber);
	const inviterCount = computed(() => store.state.user.inviterCount);
	const userId = computed(() => store.state.user.userId);
	const isAuthentication = computed(() => [2, 3].includes(store.state.user.finishLevel));
	const ifWalletLook = ref(false);

	const screenWidth = ref('');
	const timer = ref(null);

	const rewardPoint = ref(0);

	const ifInvitePoint = ref(false);

	//交易个数统计
	const jsCount = ref(0);
	const buyCount = ref(0);
	const sellCount = ref(0);
	const discussCount = ref(0);
	const totalAmount = ref(0);
	const totalCount = ref(0);
	const balanceAmt = ref(0);
	const warehouseAssets = ref(0);

	//寄售仓库
	const profitAndLossAmount = ref(0);
	const profitAndLossRate = ref(0);
	const amount = ref(0);


	//伸缩头部
	const ifLittleHead = ref(false);
	const littleHeaderHeight = ref(0);
	const upHeight = ref(0);
	const bigHeaderHeight = ref(0);
	const pageHeight = ref(0);
	const tabHeight = ref(0);
	const headerOpacity = ref(0);
	const swiperHeight = ref([0, 0]);
	const swiperHeightReal = ref(0);
	const scrollTopList = ref([0, 0]);

	//分页相关参数
	const pagingMine = ref(null);
	const ifShowTop = ref(false);
	const queryList = () => {
		pagingMine.value.complete(true);
	};
	const pullMethod = () => {
		mineWaterRefs.value[currentTabIndex.value].setReload();
	}
	const loadingStatusChangeMethod = () => {
		mineWaterRefs.value[currentTabIndex.value].setLoadmore();
	}
	const scrollMethod = (e) => {
		const scrollTop = e.detail.scrollTop;
		if (scrollTop < (bigHeaderHeight.value - littleHeaderHeight.value)) {
			headerOpacity.value = scrollTop / (bigHeaderHeight.value - littleHeaderHeight.value);
		} else {
			if (headerOpacity.value < 1) {
				headerOpacity.value = 1;
			}
		}

		if (e.detail.scrollTop + 1 >= upHeight.value) {
			ifSticky.value = true;
			for (var index = 0; index < scrollTopList.value.length; index++) {
				var p = scrollTopList.value[index];
				if (index == currentTabIndex.value) {
					scrollTopList.value[index] = e.detail.scrollTop;
				} else {
					if (p <= upHeight.value) {
						scrollTopList.value[index] = upHeight.value;
					}
				}
			}
		} else {
			ifSticky.value = false;
			for (var index = 0; index < scrollTopList.value.length; index++) {
				scrollTopList.value[index] = e.detail.scrollTop;
			}
		}
	}


	//会员
	const showMemberInvite = ref(false);

	//提现前实名认证
	const authenticationPopDom = ref(null);

	//仓库指引
	const popupCkZhiyin = ref(null);

	//密码校验
	const ifPassword = ref(false);
	const jumpType = ref('');
	const closePassword = () => {
		ifPassword.value = false;
	}
	const openPassword = (type) => {
		jumpType.value = type;
		ifPassword.value = true;
	}
	const passwordJump = () => {
		if (jumpType.value == 1) {
			uni.navigateTo({
				url: '/pages/consignmentWarehouse/myWarehouse/myWarehouse'
			});
		} else if (jumpType.value == 2) {
			uni.navigateTo({
				url: '/pages/consignmentWarehouse/myPublish/myPublish?tabId=2'
			})
		} else if (jumpType.value == 3) {
			uni.navigateTo({
				url: '/pages/consignmentWarehouse/myPublish/myPublish?tabId=0'
			})
		}
	}

	const mineWaterRefs = ref([]);
	const setMineWaterRef = (el, index) => {
		if (el) {
			mineWaterRefs.value[index] = el
		}
	}
	const setParentHeight = (obj) => {
		console.log("obj: " + JSON.stringify(obj));
		console.log("swiperHeight.value[currentTabIndex.value]: " + JSON.stringify(swiperHeight.value[currentTabIndex.value]));
		if (obj.height > swiperHeight.value[currentTabIndex.value]) {
			swiperHeight.value[obj.index] = obj.height
			swiperHeightReal.value = swiperHeight.value[currentTabIndex.value]			
		}
	}

	//tab切换
	const subTabMenu = ref(['出售', '求购'])
	const currentTabIndex = ref(0)
	const selectStyle = ref({});
	const ifClickCheck = ref(false);
	const topValue = ref(0);
	const ifSticky = ref(false);
	const tabChange = (i) => {
		ifClickCheck.value = true;
		currentTabIndex.value = i;

		swiperHeightReal.value = swiperHeight.value[currentTabIndex.value]
		pagingMine.value.scrollToY(scrollTopList.value[currentTabIndex.value])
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
		let oldIndex = currentTabIndex.value;
		selectStyle.value = {};
		let index = e.detail.current;
		currentTabIndex.value = index;
		if (e.detail.current != oldIndex) {
			swiperHeightReal.value = swiperHeight.value[currentTabIndex.value]
			pagingMine.value.scrollToY(scrollTopList.value[currentTabIndex.value])
		}
		ifClickCheck.value = false;
	}



	const withdrawalHandle = () => {
		uni.navigateTo({
			url: '/pages/withdrawal/account'
		})
	};
	const gotoWarehouse = () => {
		uni.navigateTo({
			url: '/pages/warehouse/myWarehouse/index'
		});
	};


	const clickViewBalance = () => {
		ifWalletLook.value = !ifWalletLook.value;
	};

	const openPopAuth = () => {
		authenticationPopDom.value.open()
	}
	const clickJump = (url) => {
		uni.navigateTo({
			url
		})
	};
	const clickSetting = () => {
		uni.navigateTo({
			url: '/pages/user/accountSet/index'
		});

	};
	const jumpUpdateUser = () => {
		uni.navigateTo({
			url: '/pages/user/updateUser/index'
		});
	};
	const clickCloseCkZhiyin = () => {
		popupCkZhiyin.value.close();
	}
	const changeZhiyinPop = (e) => {
		if (!e.show) {
			uni.setStorageSync('open_warehouse_tishi', 1);
			uni.showTabBar();
		}
	}

	const clickUpTop = () => {
		pagingMine.value.scrollToTop();
	};

	const clickInvite = () => {
		uni.navigateTo({
			url: '/pages/member/invite/index'
		});
	};
	const toJumpMember = () => {
		if (ifMember.value) {
			uni.navigateTo({
				url: '/pages/member/invite/index'
			});
		} else {
			uni.navigateTo({
				url: '/pages/member/member/index'
			});
		}
	};
	const clickInviteList = () => {
		uni.navigateTo({
			url: '/pages/member/inviteList/index'
		});
	};
	const clickPoints = () => {
		uni.navigateTo({
			url: '/pages/member/points/points'
		});
	};


	const clickMemberJieshi = (e) => {
		uni.hideTabBar();
		showMemberInvite.value = true;
	};
	const closePopupMember = () => {
		showMemberInvite.value = false;
		uni.showTabBar();
	};

	const source = ref('');
	const toInviteShare = () => {
		if (!source.value) return
		uni.navigateTo({
			url: `/pages/member/invite/index?source=${source.value}`
		});
	};



	const initData = () => {
		store.dispatch('GetIOSInfo');
		taskToInvite().then(res => {
			source.value = res.data?.source;
		});

		bargainingCount2().then(res => {
			discussCount.value = res.data[0];
		});
		queryOrderCount().then(res => {
			buyCount.value = res.data.buyerTotalCount;
			sellCount.value = res.data.sellerTotalCount;
		});
		statisticsOrderCountAndAmount({ userId: userId.value }).then(res => {
			totalAmount.value = res.data.totalAmount;
			totalCount.value = res.data.totalCount;
		});
		queryStorageOrderCount().then(res => {
			jsCount.value = (res.data.buyerTotalCount || 0) + (res.data.sellerTotalCount || 0)
		});
		myTotalPoint().then(res => {
			rewardPoint.value = res.data;
		})
		const isAuthentication = store.state.user.finishLevel >= 2
		if (isAuthentication) {
			balanceQuery({ userId: userId.value }).then(res => {
				balanceAmt.value = res.data.accountVOS[0].balanceAmt;
			});
			getInventoryList().then(res => {
				if (res.code == 200) {
					if (res.data) {
						profitAndLossAmount.value = res.data.profitAndLossAmount || 0;
						profitAndLossRate.value = res.data.profitAndLossRate || 0;
						amount.value = res.data.amount || 0;
					}
				}
			})
		}
		getWarehouseAssets().then(res => {
			warehouseAssets.value = res.data || 0;
		});
	};

	onMounted(() => {
		let tishiFlag = uni.getStorageSync('open_warehouse_tishi');
		if (!tishiFlag) {
			popupCkZhiyin.value.open();
			uni.hideTabBar();
		}

		timer.value = setTimeout(() => {
			const query = uni.createSelectorQuery().in(instance);
			query
				.selectAll("#pageId,#littleHeaderId,#upId,#bigHeaderId,#tabId")
				.boundingClientRect((data) => {
					littleHeaderHeight.value = data[0].height;
					pageHeight.value = data[1].height;
					upHeight.value = data[2].height;
					bigHeaderHeight.value = data[3].height;
					tabHeight.value = data[4].height;

					for (var index = 0; index < swiperHeight.value.length; index++) {
						swiperHeight.value[index] = pageHeight.value - littleHeaderHeight.value - tabHeight.value;
					}
					swiperHeightReal.value = swiperHeight.value[0];
				})
				.exec();
		}, 300)

	});
	onShow(() => {
		initData();
	});

	onLoad(() => {
		const systemInfo = uni.getSystemInfoSync();
		screenWidth.value = systemInfo.screenWidth;
	});
	onUnload(() => {
		if (timer.value) {
			clearTimeout(timer.value);
		}
	})
</script>

<style lang="scss" scoped>
	.center-style {
		display: flex;
		flex-direction: row;
		align-items: center;
	}

	.shu-center-style {
		display: flex;
		flex-direction: column;
		align-items: center;
	}

	.between-style {
		display: flex;
		flex-direction: row;
		align-items: center;
		justify-content: space-between;
	}

	.image-setting {
		width: 44rpx;
		height: 44rpx;
		position: fixed;
		top: 80rpx;
		right: 26rpx;
		z-index: 100;
	}

	.image-share {
		width: 40rpx;
		height: 40rpx;
		position: fixed;
		top: 80rpx;
		right: 128rpx;
		z-index: 100;
	}

	.mine-header-little {
		height: 160rpx;
		width: 100vw;
		position: fixed;
		top: 0;
		z-index: 99;
		background-image: url('/static/images/mine/head-background-up.png');
		background-repeat: no-repeat;
		background-size: 100% auto;
		overflow-y: hidden;
		font-family: PingFangSC, PingFang SC;

		.image-avatar {
			width: 60rpx;
			height: 60rpx;
			border-radius: 100%;
			position: absolute;
			top: 75rpx;
			left: 34rpx;
		}

		.image-vip-box {
			width: 74rpx;
			height: 74rpx;
			position: absolute;
			top: 70rpx;
			left: 28rpx;
		}

		.view-nickname {
			font-weight: 600;
			font-size: 32rpx;
			color: #2C2E3A;
			line-height: 32rpx;
			position: absolute;
			top: 90rpx;
			left: 110rpx;
		}
	}

	.view-mine {
		width: 100vw;
		height: 100vh;
		background: #F8F8F8;
		background-image: url('/static/images/mine/head-background-up.png');
		background-repeat: no-repeat;
		background-size: contain;
		font-family: PingFangSC, PingFang SC;
		display: flex;
		flex-direction: column;
		overflow-y: hidden;

		.view-up-box {
			width: 100vw;
			display: flex;
			flex-direction: column;

			.mine-header-big {
				height: 276rpx;
				width: 100vw;
				overflow: hidden;

				.image-setting {
					width: 44rpx;
					height: 44rpx;
					position: absolute;
					top: 98rpx;
					right: 26rpx;
				}

				.image-avatar {
					width: 98rpx;
					height: 98rpx;
					border-radius: 100%;
					position: absolute;
					top: 152rpx;
					left: 40rpx;
				}

				.image-vip-box {
					width: 120rpx;
					height: 120rpx;
					position: absolute;
					top: 140rpx;
					left: 28rpx;
				}

				.view-nickname {
					font-weight: 600;
					font-size: 32rpx;
					color: #2C2E3A;
					line-height: 32rpx;
					position: absolute;
					top: 166rpx;
					left: 158rpx;
				}

				.view-zshy {
					font-weight: 400;
					font-size: 24rpx;
					color: #656565;
					line-height: 24rpx;
					position: absolute;
					top: 214rpx;
					left: 158rpx;
					display: flex;
					align-items: center;

					.image-extend-grey {
						width: 10rpx;
						height: 16rpx;
						margin-left: 12rpx;
					}
				}
			}

			.view-hy-jf {
				margin: 0 28rpx;
				position: relative;
				display: flex;
				justify-content: space-between;

				.view-member {
					width: 358rpx;
					height: 160rpx;
					background-image: url('/static/images/mine/member_di.png');
					background-repeat: no-repeat;
					background-size: 100% 100%;
					position: absolute;
					left: 0;
					top: 0;


					.image-cwgchy {
						width: 268rpx;
						height: 30rpx;
						margin-left: 16rpx;
						margin-top: 36rpx;
						margin-bottom: 24rpx;
					}

					.text-smgchy {
						font-weight: 400;
						font-size: 22rpx;
						color: #FDE9CF;
						line-height: 22rpx;
						margin-left: 16rpx;
						margin-right: 4rpx;
					}

					.image-question {
						width: 24rpx;
						height: 24rpx;
					}


					.view-hym {
						width: 316rpx;
						height: 48rpx;
						background-image: url('/static/images/mine/hym-di.png');
						background-repeat: no-repeat;
						background-size: 100% 100%;
						display: flex;
						align-items: center;
						margin-top: 28rpx;
						margin-left: 16rpx;

						.text-cwhy {
							font-weight: 500;
							font-size: 22rpx;
							color: #603416;
							line-height: 22rpx;
							margin-left: 56rpx;
							margin-right: 4rpx;
						}
					}

					.view-yyqrs-text {
						font-weight: 400;
						font-size: 22rpx;
						color: #FDE9CF;
						line-height: 22rpx;
						margin-left: 16rpx;
						margin-top: 14rpx;

						.image-extend-yellow {
							width: 20rpx;
							height: 20rpx;
						}
					}

					.view-yyqrs-count {
						font-weight: 400;
						font-size: 24rpx;
						color: #FDE9CF;
						line-height: 24rpx;
						margin-left: 16rpx;
						margin-top: 8rpx;
					}

				}

				.view-jf {
					width: 100%;
					height: 152rpx;
					background: linear-gradient(162deg, #DEA75C 0%, #FFE1B9 100%);
					border-radius: 12rpx;
					margin-top: 8rpx;
					display: flex;
					justify-content: end;
					position: relative;

					.image-jfzx {
						width: 170rpx;
						height: 26rpx;
						margin-bottom: 10rpx;
					}

					.text-zjf {
						font-weight: 400;
						font-size: 22rpx;
						color: #603416;
						line-height: 30rpx;
					}

					.view-zjf-ab-hz {
						display: flex;
						align-items: end;
						height: 90rpx;
						margin-right: 10rpx;
						position: absolute;
						right: 10rpx;
						top: 45rpx;

						.text-zjf-btn {
							width: 130rpx;
							height: 46rpx;
							background: #FFC400;
							border-radius: 26rpx;
							font-weight: 600;
							font-size: 24rpx;
							color: #FFFFFF;
							line-height: 24rpx;
							display: flex;
							align-items: center;
							padding-left: 20rpx;
						}

						.image-ydyb {
							width: 60rpx;
							height: 86rpx;
							margin-left: -40rpx;
						}
					}
				}
			}



			.view-count {
				background: #FFFFFF;
				border-radius: 12rpx;
				margin: 28rpx 20rpx 0;
				padding: 28rpx 20rpx;

				.view-zc {
					font-weight: 600;
					font-size: 28rpx;
					color: #2C2E3A;
					line-height: 28rpx;
					display: flex;
					align-items: center;
					margin-bottom: 20rpx;

					.image-eye {
						width: 24rpx;
						margin-left: 12rpx;
					}
				}


				.view-count-row1 {
					display: flex;
					align-items: center;

					.view-black {
						font-weight: bold;
						font-size: 30rpx;
						color: #2C2E3A;
						line-height: 30rpx;
					}

					.view-grey {
						font-weight: 400;
						font-size: 22rpx;
						color: #ABABAB;
						line-height: 22rpx;
						margin-left: 4rpx;
					}
				}

				.view-count-row2 {
					display: flex;
					align-items: center;
					justify-content: space-between;
					height: 134rpx;
					margin-top: 22rpx;

					.view-wallet-warehouse {
						height: 134rpx;
						width: 48%;
						background-repeat: no-repeat;
						background-size: 100% 100%;
						border-radius: 12rpx;
						overflow: hidden;
						padding: 20rpx 16rpx;
						position: relative;
					}

					.view-wallet {
						background-image: url('/static/images/mine/my-wallet-background.png');
					}

					.view-warehouse {
						background-image: url('/static/images/mine/my-warehouse-background.png');
					}

					.text-wdqb {
						font-weight: 600;
						font-size: 24rpx;
						color: #2C2E3A;
						line-height: 24rpx;
					}

					.text-wsjs {
						font-weight: bold;
						font-size: 26rpx;
						color: #2C2E3A;
						line-height: 26rpx;
						margin-top: 16rpx;
					}

					.text-zhye {
						font-weight: 400;
						font-size: 20rpx;
						color: #ABABAB;
						line-height: 20rpx;
						margin-top: 8rpx;
						display: inline-flex;
						align-items: center;


					}

					.view-go-tixian {
						font-weight: 600;
						font-size: 22rpx;
						color: #FFC400;
						line-height: 22rpx;
						display: flex;
						align-items: center;
						position: absolute;
						top: 20rpx;
						right: 16rpx;

						.image-grey-extend {
							width: 12rpx;
							height: 20rpx;
							margin-left: 4rpx;
						}
					}
				}

				.view-jsck {
					margin: 20rpx 0 0;
					padding: 8rpx 16rpx 0;
					height: 190rpx;
					background: url('/static/images/mine/jsck-background.png');
					background-repeat: no-repeat;
					background-size: 100% 100%;
					border-radius: 12rpx;
					position: relative;

					.text-jsck {
						font-weight: 600;
						font-size: 24rpx;
						color: #2C2E3A;
						line-height: 24rpx;
						position: relative;

						.text-hong-shu {
							top: 0rpx;
							left: -10rpx;
							position: absolute;
							background: #FF5500;
							color: #FFFFFF;
							height: 28rpx;
							min-width: 28rpx;
							line-height: 28rpx;
							border-radius: 28rpx;
							font-size: 22rpx;
							display: inline-block;
							text-align: center;
							padding: 0 2rpx;
							box-sizing: border-box;
						}
					}

					.text-ckbb {
						font-weight: 600;
						font-size: 22rpx;
						color: #FFC400;
						line-height: 22rpx;
						display: flex;
						align-items: center;

						.image-grey-extend {
							width: 12rpx;
							height: 20rpx;
							margin-left: 4rpx;
						}
					}

					.text-kczy-zhi {
						font-weight: bold;
						font-size: 26rpx;
						color: #2C2E3A;
						line-height: 26rpx;
					}

					.text-kczj {
						font-weight: 400;
						font-size: 20rpx;
						color: #ABABAB;
						line-height: 20rpx;
						margin-top: 8rpx;
					}

					.view-up {
						font-family: DINAlternate, DINAlternate;
						font-weight: bold;
						font-size: 26rpx;
						color: #FF5500;
						line-height: 26rpx;
						display: flex;
						align-items: center;

						.image-jt {
							width: 14rpx;
							height: 20rpx;
							margin-right: 4rpx;
						}
					}

					.text-jryk {
						font-weight: 400;
						font-size: 20rpx;
						color: #ABABAB;
						line-height: 20rpx;
						margin-top: 8rpx;
					}

					.view-js-qc {
						width: 100%;
						height: 58rpx;
						background: #F8F8F8;
						border-radius: 12rpx;
						display: flex;
						align-items: center;
						margin-top: 16rpx;
						position: absolute;
						left: 0;
						bottom: 0;

						.qg-box {
							width: 50%;
							display: flex;
							align-items: center;
							justify-content: center;
							font-weight: 400;
							font-size: 24rpx;
							color: #ABABAB;
							line-height: 24rpx;

							&:first-child {
								border-right: 1rpx solid #E8E7E7;
							}
						}
					}
				}
			}

			.view-wdjy {
				height: 188rpx;
				background: #FFFFFF;
				border-radius: 12rpx;
				margin: 28rpx 20rpx 20rpx;
				display: flex;
				flex-direction: column;

				.text-wdjy {
					font-weight: 600;
					font-size: 28rpx;
					color: #2C2E3A;
					line-height: 28rpx;
					margin-left: 20rpx;
					margin-top: 24rpx;
				}

				.view-box-list {
					display: flex;
					align-items: center;
					justify-content: space-between;
					margin-top: 34rpx;
					padding: 0 42rpx;

					.view-jiayi-little-box {
						font-weight: 400;
						font-size: 22rpx;
						color: #2C2E3A;
						line-height: 22rpx;
						display: flex;
						flex-direction: column;
						align-items: center;
						position: relative;

						.image-maidao {
							width: 44rpx;
							height: 44rpx;
							margin-bottom: 12rpx;
						}

						.text-hong-shu {
							top: -10rpx;
							right: 10rpx;
							position: absolute;
							background: #FF5500;
							color: #FFFFFF;
							height: 28rpx;
							min-width: 28rpx;
							line-height: 28rpx;
							border-radius: 28rpx;
							font-size: 22rpx;
							display: inline-block;
							text-align: center;
							padding: 0 2rpx;
							box-sizing: border-box;
						}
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
			position: sticky;
			top: 160rpx;
			z-index: 222;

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
			display: flex;
			flex-direction: column;
			overflow: hidden;
			background: #F8F8F8;

			.swiper-item-view {
				display: flex;
				flex-direction: column;
			}
		}

	}

	.image-up {
		width: 64rpx;
		height: 64rpx;
		position: fixed;
		right: 26rpx;
		bottom: 240rpx;
	}

	.view-tishi-box {
		height: 500rpx;
		width: calc(100vw - 40rpx);
		margin: 512rpx 20rpx 0;
		padding-top: 324rpx;
		position: relative;
		display: flex;
		flex-direction: column;
		align-items: center;
		font-family: PingFangSC, PingFang SC;

		.view-wdck {
			height: 196rpx;
			width: calc((100vw - 72rpx) * 0.5);
			position: absolute;
			top: 0;
			right: 16rpx;
			background: url('/static/images/mine/white_juxing.png');
			background-size: 100% 100%;
			background-repeat: no-repeat;
			padding: 50rpx 40rpx;

			.text-wdqb {
				font-weight: 600;
				font-size: 24rpx;
				color: #2C2E3A;
				line-height: 24rpx;
			}

			.text-wsjs {
				font-weight: bold;
				font-size: 26rpx;
				color: #2C2E3A;
				line-height: 26rpx;
				margin-top: 16rpx;
			}

			.text-zhye {
				font-weight: 400;
				font-size: 20rpx;
				color: #ABABAB;
				line-height: 20rpx;
				margin-top: 8rpx;
				display: inline-flex;
				align-items: center;

				.image-eye {
					width: 24rpx;
					height: 16rpx;
					margin-left: 4rpx;
				}
			}

			.view-go-tixian {
				font-weight: 600;
				font-size: 22rpx;
				color: #FFC400;
				line-height: 22rpx;
				display: flex;
				align-items: center;
				position: absolute;
				top: 50rpx;
				right: 50rpx;

				.image-grey-extend {
					width: 12rpx;
					height: 20rpx;
					margin-left: 4rpx;
				}
			}
		}

		.image-shou {
			width: 102rpx;
			height: 178rpx;
			position: absolute;
			top: 150rpx;
			left: calc(50vw - 40rpx);
		}

		.view-white-zi {
			font-weight: 400;
			font-size: 30rpx;
			color: #FFFFFF;
			line-height: 42rpx;
		}

		.label-zdl {
			width: 212rpx;
			height: 72rpx;
			border-radius: 12rpx;
			border: 2rpx solid #FFC400;
			display: flex;
			justify-content: center;
			align-items: center;
			font-weight: 600;
			font-size: 28rpx;
			color: #FFC400;
			line-height: 40rpx;
			margin-top: 16rpx;
		}
	}
</style>