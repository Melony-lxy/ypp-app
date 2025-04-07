<template>
	<view>
		<z-paging class="view-mine" ref="pagingMine" v-model="dataList" :default-page-no="0" :default-page-size="10" @query="queryList" @scroll="scrollMethod" @onRefresh="pullMethod" :auto-clean-list-when-reload="true" :auto-scroll-to-top-when-reload="false">
			<template #refresher="{ refresherStatus }">
				<customRefresher :status="refresherStatus" />
			</template>
			<template #loadingMoreNoMore>
				<customNomore />
			</template>
			<view class=" mine-header-big">
				<image class="image-setting" @click="clickSetting" src="/static/images/mine/gear.png"></image>
				<image class="image-avatar" :src="avatar"></image>
				<image class="image-vip-box" src="/static/images/mine/vip-member-decoration.png"></image>
				<view class="view-nickname">{{nickName}}</view>
				<view class="view-zshy">赠送会员有效期至:2025-05-01
					<image class="image-extend-grey" src="/static/images/mine/extend-dark-grey.png"></image>
				</view>
			</view>
			<view class=" mine-header-little" v-if="ifLittleHead">
				<image class="image-setting" src="/static/images/mine/gear.png"></image>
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
					<view class="view-member-4-little" style="margin-left: 14px;">
						<view class="view-yyqrs-text" @click="clickPoints">
							积分
							<image class="image-extend-yellow" src="/static/images/mine/extend-light-yellow.png"></image>
						</view>
						<view class="view-yyqrs-count">{{rewardPoint}}</view>
					</view>
				</view>
			</view>
			<view class="view-count">
				<view class="view-count-row1">
					<view class="view-black">{{totalAmount}}</view>
					<view class="view-grey">交易金额(元)</view>
					<view class="view-black" style="margin-left: 20px;">{{totalCount}}</view>
					<view class="view-grey">交易次数</view>
				</view>
				<view class="view-count-row2">
					<view class="view-wallet-warehouse view-wallet">
						<view class="text-wdqb">我的钱包</view>
						<view class="text-wsjs">{{ifWalletLook?totalAmount:'*****'}}</view>
						<view @click="clickViewBalance" class="text-zhye">账户余额(元)
							<image class="image-eye" :src="ifWalletLook?'/static/images/mine/open-eye.png':'/static/images/mine/close-eye.png'" mode="widthFix"></image>
						</view>
						<view class="view-go-tixian" @click="withdrawalHandle">
							去提现
							<image class="image-grey-extend" src="/static/images/mine/extend-light-grey.png"></image>
						</view>
					</view>
					<view class="view-wallet-warehouse view-warehouse">
						<view class="text-wdqb">我的仓库</view>
						<view class="text-wsjs">{{ifWarehouseLook?warehouseAssets:'*****'}}</view>
						<view @click="ifWarehouseLook=!ifWarehouseLook" class="text-zhye">总库存估值(元)
							<image class="image-eye" :src="ifWarehouseLook?'/static/images/mine/open-eye.png':'/static/images/mine/close-eye.png'" mode="widthFix"></image>
						</view>
						<view class="view-go-tixian" @click="gotoWarehouse">
							查看宝贝
							<image class="image-grey-extend" src="/static/images/mine/extend-light-grey.png"></image>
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
					<view class="view-jiayi-little-box" @click="clickJump('/pages/information/MyPublish/index')">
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
			<custom-waterfalls-flow class="view-list-box" ref="waterfallsFlowRef" :listStyle="boxStyle" columnSpace="1" :value="dataList">
				<template v-slot:default="item">
					<view class="view-sp-box" @click="goToProductDetail(item.id)">
						<image class="image-sp-ge" :src="item.firstItemImageUrl || (item.pictureDetails && item.pictureDetails.split(',')[0]) || '/static/images/common/logo-big.png'" mode="widthFix" />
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
				</template>
			</custom-waterfalls-flow>
		</z-paging>
		<MemberInvite v-if="showMemberInvite" @close="closePopupMember" />
		<custom-confirm ref="authenticationPopDom" title="" confirmText="立即认证" cancelText="稍后认证" @sumitEvent="goToAuth">
			<view style="text-align: center;">您还未实名认证，请先去实名哦～</view>
		</custom-confirm>
		<image v-if="ifShowTop" @click="clickUpTop" class="image-up" src="/static/images/mine/up-to-top.png"></image>
		<view>
			<uni-popup ref="popupCkZhiyin" type="right" @change="changeZhiyinPop">
				<view class="view-tishi-box" @click="clickCloseCkZhiyin" k>
					<view class="view-wdck">
						<view class="text-wdqb">我的仓库</view>
						<view class="text-wsjs">*****</view>
						<view @click="ifWarehouseLook=!ifWarehouseLook" class="text-zhye">总库存估值(元)
							<image class="image-eye" src="/static/images/mine/close-eye.png"></image>
						</view>
						<view class="view-go-tixian">
							查看宝贝
							<image class="image-grey-extend" src="/static/images/mine/extend-light-grey.png"></image>
						</view>
					</view>
					<image class="image-shou" src="/static/images/mine/shou.png"></image>
					<view class="view-white-zi">我的仓库移动到这里了，</view>
					<view class="view-white-zi">来这里添加宝贝哟～</view>
					<label class="label-zdl">我知道了</label>
				</view>

			</uni-popup>
		</view>
	</view>
</template>

<script setup>
	import { ref, computed, onMounted } from 'vue';
	import { onLoad, onShow, onUnload } from "@dcloudio/uni-app";
	import store from '@/store';
	import customRefresher from '@/components/custom-refresher/custom-refresher.vue';
	import customNomore from '@/components/custom-nomore/custom-nomore.vue';
	import { bargainingCount2 } from '@/api/trade/trade.js';
	import { queryOrderCount, statisticsOrderCountAndAmount } from '@/api/order/order.js';
	import { publishOrderMe } from '@/api/information/publish.js';
	import { balanceQuery } from '@/api/pay/pay.js';
	import { getWarehouseAssets } from '@/api/product/productTemp.js';
	import MemberInvite from '@/components/memberInvite/MemberInvite.vue';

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

	//交易个数统计
	const buyCount = ref(0);
	const sellCount = ref(0);
	const discussCount = ref(0);
	const totalAmount = ref(0);
	const totalCount = ref(0);
	const balanceAmt = ref(0);
	const warehouseAssets = ref(0);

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

	const withdrawalHandle = () => {
		const isAuthentication = store.state.user.finishLevel >= 2
		if (!isAuthentication) {
			authenticationPopDom.value.open()
			return
		}
		uni.navigateTo({
			url: '/pages/withdrawal/account'
		})
	};
	const clickViewBalance = () => {
		const isAuthentication = store.state.user.finishLevel >= 2
		if (!isAuthentication) {
			authenticationPopDom.value.open()
			return
		}
		ifWalletLook.value = !ifWalletLook.value;
	};
	const goToAuth = () => {
		uni.navigateTo({
			url: '/pages/information/personalNmaeAuth/index'
		})
	};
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
		const params = {
			orderStatus: 0,
			pageNum: pageNo,
			pageSize: pageSize
		}
		if (tabType.value === 1) {
			publishOrderMe(params).then((res) => {
				// console.log("res: " + JSON.stringify(res));
				const newItems = res.data.rows;
				newItems.forEach(item => {
					item.image = item.firstItemImageUrl || (item.pictureDetails && item.pictureDetails.split(',')[0]);
					//关闭默认图片展示，使用自己的图片样式
					item.hide = true;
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
			pagingMine.value.completeByNoMore([], true);
		}

	};

	//伸缩头部
	const ifLittleHead = ref(false);

	//查看金额
	const ifWalletLook = ref(false);
	const ifWarehouseLook = ref(false);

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
		if (scrollTop <= 41) {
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
	const gotoWarehouse = () => {
		uni.navigateTo({
			url: '/pages/warehouse/myWarehouse/index'
		});
	};

	const goToProductDetail = (id) => {
		uni.navigateTo({
			url: `/pages/information/goodsDetail/index?id=${id}`
		})
	};
	

	const initData = () => {
		store.dispatch('GetIOSInfo').then(res => {
			console.log("res: " + JSON.stringify(res));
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
		balanceQuery({ userId: userId.value }).then(res => {
			balanceAmt.value = res.data.accountVOS.balanceAmt;
		});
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
		uni.getSystemInfo({
			success: (res) => {
				console.log("res: " + JSON.stringify(res));
			},
		});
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
			height: 138px;
			width: 100vw;
			overflow: hidden;

			.image-setting {
				width: 22px;
				height: 22px;
				position: absolute;
				top: 49px;
				right: 13px;
			}

			.image-avatar {
				width: 49px;
				height: 49px;
				border-radius: 100%;
				position: absolute;
				top: 76px;
				left: 20px;
			}

			.image-vip-box {
				width: 60px;
				height: 60px;
				position: absolute;
				top: 70px;
				left: 14px;
			}

			.view-nickname {
				font-weight: 600;
				font-size: 16px;
				color: #2C2E3A;
				line-height: 16px;
				position: absolute;
				top: 83px;
				left: 79px;
			}

			.view-zshy {
				font-weight: 400;
				font-size: 12px;
				color: #656565;
				line-height: 12px;
				position: absolute;
				top: 107px;
				left: 79px;
				display: flex;
				align-items: center;

				.image-extend-grey {
					width: 5px;
					height: 8px;
					margin-left: 6px;
				}
			}
		}

		.mine-header-little {
			height: 97px;
			width: 100vw;
			position: fixed;
			top: 0;
			z-index: 99;
			background-image: url('/static/images/mine/head-background-up.png');
			background-repeat: no-repeat;
			background-size: 100% auto;
			overflow-y: hidden;


			.image-setting {
				width: 22px;
				height: 22px;
				position: absolute;
				top: 61px;
				right: 13px;
			}

			.image-avatar {
				width: 30px;
				height: 30px;
				border-radius: 100%;
				position: absolute;
				top: 58px;
				left: 17px;
			}

			.image-vip-box {
				width: 37px;
				height: 37px;
				position: absolute;
				top: 54px;
				left: 14px;
			}

			.view-nickname {
				font-weight: 600;
				font-size: 16px;
				color: #2C2E3A;
				line-height: 16px;
				position: absolute;
				top: 64px;
				left: 55px;
			}
		}

		.view-gchy {
			background-image: url('/static/images/mine/member-background.png');
			background-repeat: no-repeat;
			background-size: 100% 100%;
			margin: 0 14px;
			position: relative;
			padding: 14px 10px 0;
			border-radius: 6px;
			overflow: hidden;

			.image-medal {
				width: 122px;
				height: 84px;
				position: absolute;
				right: 0;
				top: 0;
				z-index: 1;
			}

			.view-member-1 {
				height: 24px;
				background: linear-gradient(180deg, #FEEED7 0%, #FCD1A5 100%);
				border-radius: 3px;
				display: inline-flex;
				align-items: center;

				.image-big-v {
					width: 27px;
					height: 24px;
				}

				.text-cwhy {
					font-weight: 500;
					font-size: 12px;
					color: #67310D;
					line-height: 12px;
				}

				.image-question {
					width: 14px;
					height: 14px;
					margin-left: 3px;
					margin-right: 3px;
				}
			}

			.view-member-2 {
				font-weight: 600;
				font-size: 14px;
				color: #FFC400;
				line-height: 14px;
				display: inline-flex;
				align-items: center;
				position: absolute;
				top: 19px;
				right: 10px;
				z-index: 1;

				.image-extend-yellow {
					width: 8px;
					height: 12px;
					margin-left: 2px;
				}
			}



			.view-member-3 {
				font-weight: 400;
				font-size: 12px;
				color: #FDE9CF;
				line-height: 12px;
				display: flex;
				align-items: center;
				margin-top: 13px;
				position: relative;
				z-index: 9;
				margin-bottom: 13px;

				.image-member-dui {
					width: 14px;
					height: 14px;
					margin-right: 2px;
				}
			}

			.view-member-4 {
				display: flex;
				margin-top: 7px;
				margin-bottom: 8px;

				.view-member-4-little {
					font-weight: 400;
					font-size: 11px;
					color: #FDE9CF;
					line-height: 11px;

					.view-yyqrs-text {
						.image-extend-yellow {
							width: 6px;
							height: 10px;
						}
					}

					.view-yyqrs-count {
						font-weight: 600;
						font-size: 13px;
						color: #FDE9CF;
						line-height: 13px;
						margin-top: 4px;
					}
				}

			}
		}

		.view-count {
			height: 120px;
			background: #FFFFFF;
			border-radius: 6px;
			margin: 14px 10px 0;
			padding: 14px 10px;

			.view-count-row1 {
				display: flex;
				align-items: center;

				.view-black {
					font-weight: bold;
					font-size: 15px;
					color: #2C2E3A;
					line-height: 15px;
				}

				.view-grey {
					font-weight: 400;
					font-size: 11px;
					color: #ABABAB;
					line-height: 11px;
					margin-left: 2px;
				}
			}

			.view-count-row2 {
				display: flex;
				align-items: center;
				justify-content: space-between;
				height: 67px;
				margin-top: 11px;

				.view-wallet-warehouse {
					height: 67px;
					width: 48%;
					background-repeat: no-repeat;
					background-size: 100% 100%;
					border-radius: 6px;
					overflow: hidden;
					padding: 10px 8px;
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
					font-size: 12px;
					color: #2C2E3A;
					line-height: 12px;
				}

				.text-wsjs {
					font-weight: bold;
					font-size: 13px;
					color: #2C2E3A;
					line-height: 13px;
					margin-top: 8px;
				}

				.text-zhye {
					font-weight: 400;
					font-size: 10px;
					color: #ABABAB;
					line-height: 10px;
					margin-top: 4px;
					display: inline-flex;
					align-items: center;

					.image-eye {
						width: 12px;
						// height: 8px;
						margin-left: 2px;
					}
				}

				.view-go-tixian {
					font-weight: 400;
					font-size: 11px;
					color: #ABABAB;
					line-height: 11px;
					display: flex;
					align-items: center;
					position: absolute;
					top: 10px;
					right: 8px;

					.image-grey-extend {
						width: 6px;
						height: 10px;
						margin-left: 2px;
					}
				}
			}

		}

		.view-wdjy {
			height: 94px;
			background: #FFFFFF;
			border-radius: 6px;
			margin: 14px 10px 0;
			display: flex;
			flex-direction: column;


			.text-wdjy {
				font-weight: 600;
				font-size: 14px;
				color: #2C2E3A;
				line-height: 14px;
				margin-left: 10px;
				margin-top: 12px;
			}

			.view-box-list {
				// border: 1px solid;
				display: flex;
				align-items: center;
				justify-content: space-between;
				margin-top: 17px;
				padding: 0 21px;

				.view-jiayi-little-box {
					font-weight: 400;
					font-size: 11px;
					color: #2C2E3A;
					line-height: 11px;
					display: flex;
					flex-direction: column;
					align-items: center;
					position: relative;

					.image-maidao {
						width: 22px;
						height: 22px;
						margin-bottom: 6px;
					}

					.text-hong-shu {
						top: -5px;
						right: 5rpx;
						position: absolute;
						background: #FF5500;
						color: #FFFFFF;
						height: 14px;
						min-width: 14px;
						line-height: 14px;
						border-radius: 14px;
						font-size: 11px;
						display: inline-block;
						text-align: center;
						padding: 0 1px;
						box-sizing: border-box;
					}
				}


			}
		}

		.view-title-tab {
			// border: 1rpx solid;
			width: 100vw;
			height: 37px;
			margin-top: 10px;
			background: #FFFFFF;
			border-radius: 16px 16px 0px 0px;
			display: flex;
			align-items: center;
			justify-content: space-around;
			position: sticky;
			top: 97px;
			z-index: 99;

			.view-sale {
				display: flex;
				flex-direction: column;
				align-items: center;
				justify-content: space-between;
				height: 22px;
				width: 30px;

				.view-sale-select {
					font-weight: 600;
					font-size: 15px;
					color: #2C2E3A;
					line-height: 15px;
				}

				.view-sale-unselect {
					font-weight: 400;
					font-size: 15px;
					color: #ABABAB;
					line-height: 15px;
				}

				.view-select-line {
					width: 26px;
					height: 4px;
					background: linear-gradient(270deg, #FFF8DF 0%, #FFC400 100%);
					border-radius: 2px;
				}
			}
		}

		.view-list-box {
			padding: 6px 14px 0 10px;
			overflow-x: visible;

			.view-sp-box {
				height: auto;

				margin-bottom: 10px;
				display: flex;
				flex-direction: column;
				position: relative;
				padding-left: 4px;

				.image-sp-ge {
					width: 100%;
					border-radius: 6px 6px 0 0;
					background: #FFFFFF;
				}

				.chao-mark {
					height: 17px;
					padding: 0 7px;
					background: #5C97E0;
					border-radius: 0px 100px 100px 0px;
					display: flex;
					align-items: center;
					justify-content: center;

					font-weight: 600;
					font-size: 11px;
					color: #FFFFFF;
					line-height: 11px;
					position: absolute;
					top: 12px;
					left: 0px;

					&:after {
						content: '';
						width: 0;
						height: 0;
						position: absolute;
						left: 0px;
						bottom: -4px;
						z-index: 1;

						border-top: 2px solid #3366A5;
						border-right: 2px solid transparent;
						border-bottom: 2px solid transparent;
						border-left: 2px solid #3366A5;
						transform: rotate(90deg);
					}
				}

				.text-box {
					background: #FFFFFF;
					border-radius: 0 0 6px 6px;
					// border: 1px solid;
					padding: 12px 8px;

					.text-productname {
						font-weight: 500;
						font-size: 15px;
						color: #2C2E3A;
						line-height: 15px;
					}

					.guarantee-row {
						display: flex;
						align-items: center;
						column-gap: 4px;
						margin-top: 8px;

						.zan-icon {
							width: 14px;
							height: 14px;
							flex-grow: 0;
							flex-shrink: 0;
						}

						.text-desc {
							font-weight: 400;
							font-size: 14px;
							color: #656565;
							line-height: 14px;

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
						font-size: 12px;
						color: #ABABAB;
						line-height: 12px;
						margin-top: 10px;
					}

					.price-total-row {
						font-weight: 600;
						font-size: 17px;
						color: #FF5500;
						line-height: 17px;
						margin-top: 8px;

						.text-yang {
							font-size: 12px;
							line-height: 12px;
						}
					}

				}
			}
		}
	}

	.image-up {
		width: 32px;
		height: 32px;
		position: fixed;
		right: 13px;
		bottom: 120px;
	}

	.view-tishi-box {
		// border: 1px solid red;
		height: 250px;
		width: calc(100vw - 20px);
		margin: 256px 10px 0;
		padding-top: 162px;
		position: relative;
		display: flex;
		flex-direction: column;
		align-items: center;
		font-family: PingFangSC, PingFang SC;

		.view-wdck {
			// border: 1px solid green;
			height: 98px;
			width: calc((100vw - 36px) * 0.5);
			position: absolute;
			top: 0;
			right: 8px;
			background: url('/static/images/mine/white_juxing.png');
			background-size: 100% 100%;
			background-repeat: no-repeat;
			padding: 25px 20px;

			.text-wdqb {
				font-weight: 600;
				font-size: 12px;
				color: #2C2E3A;
				line-height: 12px;
			}

			.text-wsjs {
				font-weight: bold;
				font-size: 13px;
				color: #2C2E3A;
				line-height: 13px;
				margin-top: 8px;
			}

			.text-zhye {
				font-weight: 400;
				font-size: 10px;
				color: #ABABAB;
				line-height: 10px;
				margin-top: 4px;
				display: inline-flex;
				align-items: center;

				.image-eye {
					width: 12px;
					height: 8px;
					margin-left: 2px;
				}
			}

			.view-go-tixian {
				font-weight: 400;
				font-size: 11px;
				color: #ABABAB;
				line-height: 11px;
				display: flex;
				align-items: center;
				position: absolute;
				top: 25px;
				right: 25px;

				.image-grey-extend {
					width: 6px;
					height: 10px;
					margin-left: 2px;
				}
			}
		}

		.image-shou {
			width: 51px;
			height: 89px;
			position: absolute;
			top: 75px;
			left: calc(50vw - 20px);
		}

		.view-white-zi {
			font-weight: 400;
			font-size: 15px;
			color: #FFFFFF;
			line-height: 21px;
		}

		.label-zdl {
			width: 106px;
			height: 36px;
			border-radius: 6px;
			border: 1px solid #FFC400;
			display: flex;
			justify-content: center;
			align-items: center;

			font-weight: 600;
			font-size: 14px;
			color: #FFC400;
			line-height: 20px;
			margin-top: 8px;
		}
	}
</style>