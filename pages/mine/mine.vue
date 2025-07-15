<template>
	<view>
		<z-paging class="view-mine" ref="pagingMine" v-model="dataList" :default-page-no="0" @query="queryList" @scroll="scrollMethod" @onRefresh="pullMethod" :auto-clean-list-when-reload="false" :auto-scroll-to-top-when-reload="false">
			<template #refresher="{ refresherStatus }">
				<customRefresher :status="refresherStatus" />
			</template>
			<template #loadingMoreNoMore>
				<customNomore />
			</template>
			<view class="mine-header-big">
				<image class="image-setting" @click="clickSetting" src="/static/images/mine/gear.png"></image>
				<image class="image-avatar" :src="avatar"></image>
				<image class="image-vip-box" src="/static/images/mine/vip-member-decoration.png"></image>
				<view class="view-nickname">{{nickName}}</view>
				<view class="view-zshy">赠送会员有效期至:2025-08-01
					<image class="image-extend-grey" src="/static/images/mine/extend-dark-grey.png"></image>
				</view>
			</view>
			<view class="mine-header-little" v-show="ifLittleHead">
				<image class="image-setting" @click="clickSetting" src="/static/images/mine/gear.png"></image>
				<image class="image-avatar" :src="avatar"></image>
				<image class="image-vip-box" src="/static/images/mine/vip-member-decoration.png"></image>
				<view class="view-nickname">{{nickName}}</view>
			</view>
			<view class="view-gchy">
				<image class="image-medal" src="/static/images/mine/medal_image.png"></image>
				<view class="view-member-1">
					<image class="image-big-v" src="/static/images/mine/big-v.png"></image>
					<text class="text-cwhy">{{ifMember?'共创会员码:'+memberNumber:'共创会员'}}</text>
					<image @click="clickMemberJieshi" class="image-question" src="/static/images/mine/question-mark.png"></image>
				</view>
				<view class="view-member-2" @click="toJumpMember">
					{{ifMember?'立即邀请':'成为共创会员'}}
					<image class="image-extend-yellow" src="/static/images/mine/extend-dark-yellow.png"></image>
				</view>
				<view v-if="!ifMember" class="view-member-3">
					<image class="image-member-dui" src="/static/images/mine/gouxuan.png"></image>
					成为共创会员，邀请他人注册，分享发展红利
				</view>
				<view v-if="ifMember" class="view-member-4">
					<view class="view-member-4-little">
						<view class="view-yyqrs-text" @click="clickInviteList">
							已邀请人数
							<image class="image-extend-yellow" src="/static/images/mine/extend-light-yellow.png"></image>
						</view>
						<view class="view-yyqrs-count">{{inviterCount}}</view>
					</view>
					<view class="view-member-4-little" style="margin-left: 28rpx;">
						<view class="view-yyqrs-text" @click="clickPoints">
							积分
							<image class="image-extend-yellow" src="/static/images/mine/extend-light-yellow.png"></image>
						</view>
						<view class="view-yyqrs-count">{{rewardPoint}}</view>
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
						<view class="text-ckbb" v-if="isAuthentication" @click="openPassword">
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
			<view class="view-title-tab">
				<view class="view-sale" @click="clickTab(1)">
					<view :class="tabType===1?'view-sale-select':'view-sale-unselect'">在售</view>
					<view v-if="tabType===1" class="view-select-line"></view>
				</view>
				<view class="view-sale" @click="clickTab(2)">
					<view :class="tabType===2?'view-sale-select':'view-sale-unselect'">求购</view>
					<view v-if="tabType===2" class="view-select-line"></view>
				</view>
			</view>
			<!-- <view style="height: 5000px;">
				<view style="height: 100rpx; width: 100rpx; border: 1rpx solid; margin-top: 50rpx; margin-left: 100rpx;" v-for="i in 100"></view>
			</view> -->
			<custom-waterfalls-flow class="view-list-box" ref="waterfallsFlowRef" :listStyle="boxStyle" columnSpace="1" :value="dataList">
				<template v-slot:default="item">
					<view v-if="tabType === 1" class="view-sp-box" @click="goToProductDetail(item.id)">
						<image class="image-sp-ge" :src="item.image" mode="widthFix" />
						<view class="chao-mark" v-if="item.identifyType">{{ map_identifyType[item.identifyType] }}</view>
						<view class="text-box">
							<view class="text-productname">{{ item.productName }}</view>
							<view class="guarantee-row">
								<image v-if="item.needTradeMargin" class="zan-icon" src="/static/images/information/bzj.png" mode="heightFix"></image>
								<image v-if="item.transactionMode" class="zan-icon" src="/static/images/information/dbjy.png" mode="heightFix"></image>
								<view class="text-desc">{{ item.descriptionDetails }}</view>
							</view>
							<view class="detail-row">
								<text>单价:{{ (item.totalSellingPrice/item.souvenirCoinNumber).toFixed(2) || 0 }}</text>
								<text>{{ item.souvenirCoinNumber }}{{ item.unit ? item.unit : '张' }}</text>
							</view>
							<view class="price-total-row">
								<text class="text-yang">¥</text>
								<text>{{ item.totalSellingPrice }}</text>
							</view>
						</view>
					</view>
					<view v-if="tabType === 2" class="view-sp-box" @click="goToProductDetail(item.id)">
						<image class="image-sp-ge" :src="item.image" mode="widthFix" />
						<view class="chao-mark" v-if="item.identifyType">{{ map_identifyType[item.identifyType] }}</view>
						<view class="text-box">
							<view class="text-productname">{{ item.productName }}</view>
							<view class="guarantee-row">
								<image v-if="item.needTradeMargin" class="zan-icon" src="/static/images/information/bzj.png" mode="heightFix"></image>
								<image v-if="item.transactionMode" class="zan-icon" src="/static/images/information/dbjy.png" mode="heightFix"></image>
								<view class="text-desc">{{ item.descriptionDetails }}</view>
							</view>
							<view class="detail-row">
								<text>单价:{{ item.transactionUnitPrice }}</text>
								<text>{{ item.identifyQuantity }}{{ item.unit ? item.unit : '张' }}</text>
							</view>
							<view class="price-total-row">
								<text class="text-yang">¥</text>
								<text>{{ item.totalPrice }}</text>
							</view>
						</view>
					</view>
				</template>
			</custom-waterfalls-flow>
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
							<!-- <image class="image-eye" src="/static/images/mine/close-eye.png"></image> -->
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
		<confirmPassword v-if="ifPassword" @close="ifPassword=false" @callSuccess="gotoJsWarehouse" />
	</view>
</template>

<script setup>
	import { ref, computed, onMounted } from 'vue';
	import { onLoad, onShow, onUnload } from "@dcloudio/uni-app";
	import store from '@/store';
	import customRefresher from '@/components/custom-refresher/custom-refresher.vue';
	import customNomore from '@/components/custom-nomore/custom-nomore.vue';
	import confirmPassword from '@/components/confirmPassword/confirmPassword.vue';
	import { bargainingCount2 } from '@/api/trade/trade.js';
	import { queryOrderCount, queryStorageOrderCount, statisticsOrderCountAndAmount } from '@/api/order/order.js';
	import { publishOrderMe, purchaseOrderPage, getInventoryList } from '@/api/publish/publish.js';
	import { balanceQuery } from '@/api/pay/pay.js';
	import { getWarehouseAssets } from '@/api/product/productTemp.js';
	import MemberInvite from '@/components/memberInvite/MemberInvite.vue';
	import { getCalculateRatio, getMoneyImgUrl, goToNameAuth } from '@/utils/common';

	//用户参数
	const nickName = computed(() => store.state.user.nickName);
	const avatar = computed(() => store.state.user.avatar);
	const ifLogin = computed(() => store.state.user.ifLogin);
	const ifSpecial = computed(() => store.state.user.ifSpecial);
	const ifMember = computed(() => store.state.user.ifMember);
	const memberNumber = computed(() => store.state.user.memberNumber);
	const rewardPoint = computed(() => store.state.user.rewardPoint);
	const inviterCount = computed(() => store.state.user.inviterCount);
	const userId = computed(() => store.state.user.userId);
	const isAuthentication = computed(() => [2, 3].includes(store.state.user.finishLevel));
	const ifWalletLook = ref(false);

	const topVo = ref(0);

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

	//分页相关参数
	const dataList = ref([]);
	const pagingMine = ref(null);
	const ifShowTop = ref(false);

	//瀑布流
	const waterfallsFlowRef = ref(null);
	const map_identifyType = ref({
		1: '散钞',
		2: '标十',
		3: '标百',
		4: '多规格'
	});
	const boxStyle = ref({ background: 'none', borderRadius: '0' });

	//会员
	const showMemberInvite = ref(false);

	//提现前实名认证
	const authenticationPopDom = ref(null);

	//仓库指引
	const popupCkZhiyin = ref(null);

	//密码校验
	const ifPassword = ref(false);
	const closePassword = () => {
		ifPassword.value = false;
	}
	const openPassword = () => {
		ifPassword.value = true;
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
	const gotoJsWarehouse = () => {
		uni.navigateTo({
			url: '/pages/consignmentWarehouse/myWarehouse/myWarehouse'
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

	}
	const clickCloseCkZhiyin = () => {
		popupCkZhiyin.value.close();
	}
	const changeZhiyinPop = (e) => {
		if (!e.show) {
			uni.setStorageSync('open_warehouse_tishi', 1);
			uni.showTabBar();
		}
	}


	//接口调用
	const queryList = (pageNo, pageSize) => {
		if (tabType.value === 1) {
			let params = {
				orderStatus: 0,
				pageNum: pageNo,
				pageSize: pageSize
			}
			publishOrderMe(params).then((res) => {
				// console.log("出售res: " + JSON.stringify(res));
				const newItems = res.data.rows;
				newItems.forEach(item => {
					item.image = item.firstItemImageUrl || (item.pictureDetails && item.pictureDetails.split(',')[0]) || '/static/images/common/logo-big.png';
					//关闭默认图片展示，使用自己的图片样式
					item.hide = true;
					// item.identifyType = 4;
				});
				if (res.data.hasNext) {
					pagingMine.value.completeByNoMore(newItems, false);
				} else {
					pagingMine.value.completeByNoMore(newItems, true);
				}
			}).catch(res => {
				pagingMine.value.complete(false)
			}).finally(() => {

			})
		} else {
			let params = {
				pageNum: pageNo,
				pageSize: pageSize
			}
			purchaseOrderPage(params).then((res) => {
				// console.log("求购res: " + JSON.stringify(res));
				const newItems = res.data.rows;
				newItems.forEach(item => {
					item.image = getMoneyImgUrl(item.productCategoryId, item.specItemList) || '/static/images/common/logo-big.png';
					//关闭默认图片展示，使用自己的图片样式
					item.hide = true;
					// item.identifyType = 4;
				});
				if (res.data.hasNext) {
					pagingMine.value.completeByNoMore(newItems, false);
				} else {
					pagingMine.value.completeByNoMore(newItems, true);
				}
			}).catch(res => {
				pagingMine.value.complete(false)
			}).finally(() => {

			})
		}

	};

	//伸缩头部
	const ifLittleHead = ref(false);



	//切换tab
	const tabType = ref(1);

	const clickTab = (type) => {
		if (tabType.value === type) return
		tabType.value = type;
		pagingMine.value.reload().then(res => {
			// console.log('reload执行完毕！！！')
			waterfallsFlowRef.value.refresh();
		});

	};

	const scrollMethod = (e) => {
		const scrollTop = e.detail.scrollTop;
		if (scrollTop <= topVo.value) {
			ifLittleHead.value = false;
			ifShowTop.value = false;
		} else {
			ifLittleHead.value = true;
			ifShowTop.value = true;
		}
	};
	const pullMethod = () => {
		waterfallsFlowRef.value.refresh();
	};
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
			url: '/pages/warehouse/inviteList/index'
		});
	};
	const clickPoints = () => {
		uni.navigateTo({
			url: '/pages/warehouse/inviteList/points'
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


	const goToProductDetail = (id) => {
		if (tabType.value === 1) {
			uni.navigateTo({
				url: `/pages/publish/goodsDetail/index?id=${id}`
			})
		} else if (tabType.value === 2) {
			uni.navigateTo({
				url: `/pages/publish/goodsDetail/purchaseIndex?id=${id}`
			})
		}

	};

	const initData = () => {
		store.dispatch('GetIOSInfo').then(res => {
			// console.log("res: " + JSON.stringify(res));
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
	});
	onShow(() => {
		initData();
	});

	onLoad(() => {
		getCalculateRatio().then(res => {
			topVo.value = 88 * res;
		})
	});
</script>

<style lang="scss" scoped>
	.view-mine {
		width: 100vw;
		height: 100vh;
		background: #F8F8F8;
		background-image: url('/static/images/mine/head-background-up.png');
		background-repeat: no-repeat;
		background-size: contain;
		position: relative;
		font-family: PingFangSC, PingFang SC;

		.mine-header {
			width: 100vw;
			position: sticky;
			top: 0;
			z-index: 99;
			overflow: hidden;
		}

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

		.mine-header-little {
			height: 194rpx;
			width: 100vw;
			position: fixed;
			top: 0;
			z-index: 99;
			background-image: url('/static/images/mine/head-background-up.png');
			background-repeat: no-repeat;
			background-size: 100% auto;
			overflow-y: hidden;

			.image-setting {
				width: 44rpx;
				height: 44rpx;
				position: absolute;
				top: 122rpx;
				right: 26rpx;
			}

			.image-avatar {
				width: 60rpx;
				height: 60rpx;
				border-radius: 100%;
				position: absolute;
				top: 116rpx;
				left: 34rpx;
			}

			.image-vip-box {
				width: 74rpx;
				height: 74rpx;
				position: absolute;
				top: 108rpx;
				left: 28rpx;
			}

			.view-nickname {
				font-weight: 600;
				font-size: 32rpx;
				color: #2C2E3A;
				line-height: 32rpx;
				position: absolute;
				top: 128rpx;
				left: 110rpx;
			}
		}

		.view-gchy {
			background-image: url('/static/images/mine/member-background.png');
			background-repeat: no-repeat;
			background-size: 100% 100%;
			margin: 0 28rpx;
			position: relative;
			padding: 28rpx 20rpx 0;
			border-radius: 12rpx;
			overflow: hidden;

			.image-medal {
				width: 244rpx;
				height: 168rpx;
				position: absolute;
				right: 0;
				top: 0;
				z-index: 1;
			}

			.view-member-1 {
				height: 48rpx;
				background: linear-gradient(180deg, #FEEED7 0%, #FCD1A5 100%);
				border-radius: 6rpx;
				display: inline-flex;
				align-items: center;

				.image-big-v {
					width: 54rpx;
					height: 48rpx;
				}

				.text-cwhy {
					font-weight: 500;
					font-size: 24rpx;
					color: #67310D;
					line-height: 24rpx;
				}

				.image-question {
					width: 28rpx;
					height: 28rpx;
					margin-left: 6rpx;
					margin-right: 6rpx;
				}
			}

			.view-member-2 {
				font-weight: 600;
				font-size: 28rpx;
				color: #FFC400;
				line-height: 28rpx;
				display: inline-flex;
				align-items: center;
				position: absolute;
				top: 38rpx;
				right: 20rpx;
				z-index: 1;

				.image-extend-yellow {
					width: 16rpx;
					height: 24rpx;
					margin-left: 4rpx;
				}
			}

			.view-member-3 {
				font-weight: 400;
				font-size: 24rpx;
				color: #FDE9CF;
				line-height: 24rpx;
				display: flex;
				align-items: center;
				margin-top: 26rpx;
				position: relative;
				z-index: 9;
				margin-bottom: 26rpx;

				.image-member-dui {
					width: 28rpx;
					height: 28rpx;
					margin-right: 4rpx;
				}
			}

			.view-member-4 {
				display: flex;
				margin-top: 14rpx;
				margin-bottom: 16rpx;
				// border: 1rpx solid;

				.view-member-4-little {
					font-weight: 400;
					font-size: 22rpx;
					color: #FDE9CF;
					line-height: 22rpx;
					// margin-left: 28rpx;

					.view-yyqrs-text {
						.image-extend-yellow {
							width: 12rpx;
							height: 20rpx;
						}
					}

					.view-yyqrs-count {
						font-weight: 600;
						font-size: 26rpx;
						color: #FDE9CF;
						line-height: 26rpx;
						margin-top: 8rpx;
					}
				}
			}
		}

		.view-count {
			// height: 240rpx;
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
				height: 134rpx;
				background: url('/static/images/mine/jsck-background.png');
				background-repeat: no-repeat;
				background-size: 100% 100%;
				// border: 1rpx solid;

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
					// color: #29C96E;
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

			}
		}

		.view-wdjy {
			height: 188rpx;
			background: #FFFFFF;
			border-radius: 12rpx;
			margin: 28rpx 20rpx 0;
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

		.view-title-tab {
			width: 100vw;
			height: 74rpx;
			margin-top: 20rpx;
			background: #FFFFFF;
			border-radius: 32rpx 32rpx 0 0;
			display: flex;
			align-items: center;
			justify-content: space-around;
			position: sticky;
			top: 194rpx;
			z-index: 99;

			.view-sale {
				display: flex;
				flex-direction: column;
				align-items: center;
				justify-content: space-between;
				height: 44rpx;
				// width: 50rpx;

				.view-sale-select {
					font-weight: 600;
					font-size: 30rpx;
					color: #2C2E3A;
					line-height: 30rpx;
				}

				.view-sale-unselect {
					font-weight: 400;
					font-size: 30rpx;
					color: #ABABAB;
					line-height: 30rpx;
				}

				.view-select-line {
					width: 52rpx;
					height: 8rpx;
					background: linear-gradient(270deg, #FFF8DF 0%, #FFC400 100%);
					border-radius: 4rpx;
				}
			}
		}

		.view-list-box {
			padding: 12rpx 28rpx 0 20rpx;
			overflow-x: visible;

			.view-sp-box {
				height: auto;
				margin-bottom: 20rpx;
				display: flex;
				flex-direction: column;
				position: relative;
				padding-left: 6rpx;

				.image-sp-ge {
					width: 100%;
					border-radius: 12rpx 12rpx 0 0;
					background: #FFFFFF;
				}

				.chao-mark {
					height: 34rpx;
					padding: 0 14rpx;
					background: #5C97E0;
					border-radius: 0 100rpx 100rpx 0;
					display: flex;
					align-items: center;
					justify-content: center;
					font-weight: 600;
					font-size: 22rpx;
					color: #FFFFFF;
					line-height: 22rpx;
					position: absolute;
					top: 24rpx;
					left: 0;
					z-index: 2;

					&:after {
						content: '';
						width: 0;
						height: 0;
						position: absolute;
						left: 0px;
						bottom: -7rpx;
						z-index: 1;

						border-top: 4rpx solid #3366A5;
						border-right: 4rpx solid transparent;
						border-bottom: 4rpx solid transparent;
						border-left: 4rpx solid #3366A5;
						transform: rotate(90deg);
					}

				}

				.text-box {
					background: #FFFFFF;
					border-radius: 0 0 12rpx 12rpx;
					padding: 24rpx 16rpx;

					.text-productname {
						font-weight: 500;
						font-size: 30rpx;
						color: #2C2E3A;
						line-height: 30rpx;
					}

					.guarantee-row {
						display: flex;
						align-items: center;
						column-gap: 8rpx;
						margin-top: 16rpx;

						.zan-icon {
							width: 28rpx;
							height: 28rpx;
							flex-grow: 0;
							flex-shrink: 0;
						}

						.text-desc {
							font-weight: 400;
							font-size: 28rpx;
							color: #656565;
							line-height: 28rpx;
							overflow: hidden;
							text-overflow: ellipsis;
							display: -webkit-box;
							-webkit-line-clamp: 1;
							-webkit-box-orient: vertical;
						}
					}

					.detail-row {
						display: flex;
						align-items: center;
						justify-content: space-between;
						font-weight: 400;
						font-size: 24rpx;
						color: #ABABAB;
						line-height: 24rpx;
						margin-top: 20rpx;
					}

					.price-total-row {
						font-weight: 600;
						font-size: 34rpx;
						color: #FF5500;
						line-height: 34rpx;
						margin-top: 16rpx;

						.text-yang {
							font-size: 24rpx;
							line-height: 24rpx;
						}
					}
				}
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