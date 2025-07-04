<template>
	<view class="container">
		<view v-if="ifLogin==null||ifLogin==0" class="header">
			<text class="title">智能生肖钞号码管理</text>
			<label @click="jmupToLogin" class="login-btn">登录</label>
		</view>
		<view v-if="ifLogin==1" class="header2">
			<view class="view-avator" @click="jumpUpdateUser">
				<image class="image-avatar" :src="avatar"></image>
				<text class="title-name">{{nickName}}</text>
			</view>
		</view>
		<view class="view-body">
			<z-paging ref="paging" v-model="dataList" :default-page-no="0" :fixed="false" @query="queryList" :auto-clean-list-when-reload="false" :auto-scroll-to-top-when-reload="false">
				<template #refresher="{ refresherStatus }">
					<customRefresher :status="refresherStatus" />
				</template>
				<template #loadingMoreNoMore>
					<customNomore />
				</template>

				<view>
					<view class="view-zixun" @click="jumpRedian">
						<image class="image-redian" src="/static/images/home/redian_zixun.png"></image>

						<swiper class="swiper-class" vertical :autoplay="true" :interval="3000" :duration="1000" circular>
							<swiper-item class="swiper-item-class" v-for="item in newsList">
								<text class="text-redian-ming">{{item.noticeTitle}}</text>
								<text class="text-redian-shijian">{{item.createTime}}</text>
							</swiper-item>
						</swiper>
						<image class="image-enter" src="/static/images/user/enter.png"></image>
					</view>
				</view>
				<view class="search-match-panel">
					<view class="left-search" @tap="clickOpenOneTouchSearch">
						<view class="times"><text class="cell">今日剩余{{ ifLogin?searchLoginTimes:searchTimes }}次</text></view>
						<view class="head-title">
							<image src="/static/images/home/cj-icon.png"></image>一键查价
						</view>
						<view class="sub-desc">识别号码/精准报价</view>
					</view>

					<view class="right-match">
						<view class="match-top" @tap="oneTouchMatchPop.open()">
							<view class="head-title">
								<image src="/static/images/home/ph-icon.png"></image>一键配号
							</view>
							<view class="sub-desc">生肖钞配号/价值翻倍</view>
						</view>

						<view class="findNumber-bottom" @tap="oneTouchFindJump">
							<view class="times"><text class="cell">今日剩余{{oneKeyTimes}}次</text></view>
							<view class="head-title">
								<image src="/static/images/home/xh-icon.png"></image>一键寻号
							</view>
							<view class="sub-desc">心仪号码/快速匹配</view>
						</view>
					</view>
				</view>

				<!-- <view class="view-pan" v-if="ifShowPan"> -->
				<view class="view-pan" v-if="ifShowPan">
					<view class="view-pan-select">
						<view :class="showPanType==0?'text-pan-yes':'text-pan-no'" @click="showPanType=0">龙蛇纪念钞大盘</view>
						<view :class="showPanType==1?'text-pan-yes':'text-pan-no'" @click="showPanType=1">寄售商城</view>
						<image class="image-jsqp" src="/static/images/first/js-qp.png"></image>
					</view>
					<view class="between-style" v-if="showPanType==0">
						<view class="view-no-js-pan-box" @click="clickJumpPan(1,'2024龙年贺岁纪念钞')">
							<view class="view-pan-name">
								2024龙年贺岁纪念钞
							</view>
							<view class="between-style" style="margin-top: 12rpx;">
								<view>
									<view class="text-grey-dl">龙跃云津掌市脉</view>
									<view class="text-grey-dl">首轮生肖掀金潮</view>
								</view>
								<image class="image-pan" src="/static/images/first/loong_pan.png"></image>
							</view>
							<label class="label-pan-btn">点击查看</label>
						</view>
						<view class="view-no-js-pan-box" @click="clickJumpPan(2,'2025蛇年贺岁纪念钞')">
							<view class="view-pan-name">
								2025蛇年贺岁纪念钞
							</view>
							<view class="between-style" style="margin-top: 12rpx;">
								<view>
									<view class="text-grey-dl">灵蛇盘金开财窦</view>
									<view class="text-grey-dl">蜕纹暗合市道玄</view>
								</view>
								<image class="image-pan" src="/static/images/first/snake_pan.png"></image>
							</view>
							<label class="label-pan-btn">点击查看</label>
						</view>
					</view>
					<view v-if="showPanType==1" class="view-js-pan-box" @click="clickJumpJsPan">
						<view class="between-style">
							<image class="image-pan-js" src="/static/images/first/l-s-hun.png"></image>
							<view class="shu-center" style="flex: 1; margin-left: 12rpx; display;">
								<view class="view-pan-name">
									龙蛇全同号
								</view>
								<view class="text-grey-dl center-style" style="margin-top: 22rpx;">龙驭天时｜蛇盘地利｜一脉同号定坤仪
									<image style="width: 16rpx; height: 24rpx; margin-left: 12rpx;" src="/static/images/mine/extend-light-grey.png"></image>
								</view>
							</view>
						</view>
						<view class="between-style">
							<view class="view-pan-bq center-style" v-for="(item,index) in consignDayKList">
								<view class="text-bq-tou">{{item.tagName}}&nbsp;&nbsp;</view>
								<image class="image-trend" :src="`/static/images/consignmentWarehouse/${item.dayK.f5>=0?'up':'down'}.png`"></image>
								<view :class="item.dayK.f5>=0?'text-big-red':'text-big-green'">{{item.dayK.f0}}&nbsp;</view>
								<text :class="item.dayK.f5>=0?'text-little-red':'text-little-green'">{{item.dayK.f5>=0?'+':''}}{{item.dayK.f6}} {{item.dayK.f5>=0?'+':''}}{{item.dayK.f5}}%</text>
							</view>
						</view>
					</view>
				</view>

				<!-- 热点直击 -->
				<view class="title-h3">
					<image class="img" src="/static/images/home/hot-title.png"></image>
				</view>
				<view class="hot-info">
					<view class="hot-cell" @tap="goToHot(item,'banknote')" v-for="(item,index) in banknoteCategoryVOList">
						<image class="img" :src="item.categoryUrl" mode="heightFix"></image>
						<view class="top-rank" v-if="index === 0"><text class="top-txt">TOP</text><text class="view-amount">25万+人浏览</text></view>
						<view v-else class="top-rank"></view>
						<view class="title">{{item.categoryName}}
							<uni-icons custom-prefix="custom-icon" color="#ABABAB" type="right" size="14"></uni-icons>
						</view>
					</view>
					<view class="hot-cell" @tap="goToHot(item,'coin')" v-for="(item,index) in souvenirCategoryVOList">
						<image class="img2" :src="item.categoryUrl" mode="heightFix"></image>
						<view style="height: 32rpx;">&nbsp;</view>
						<view class="title">{{item.categoryName}}
							<uni-icons custom-prefix="custom-icon" color="#ABABAB" type="right" size="14"></uni-icons>
						</view>
					</view>
					<view class="hot-cell" v-if="ifExpectMore">
						<image class="img" src="/static/images/home/more-hot.png" mode="heightFix"></image>
						<view style="height: 32rpx;">&nbsp;</view>
						<view class="more-qidai">期待更多热点...</view>
					</view>
				</view>
				<!-- 出售成交 -->
				<view class="sticky-box">
					<view class="menu-panel">
						<view class="sub-tab-menu">
							<view class="menu" v-for="(item, i) in subTabMenu" @click="tabChange(i)" :class="{ active: (currentTabIndex === i) }">
								{{ item }}
							</view>
						</view>
						<view class="sub-tab-menu small" v-if="currentTabIndex === 2">
							<view class="menu" v-for="(item, i) in SECOND_MENU" @click="secondTabChange(i)" :class="{ active: (currentSecondTab === i) }">{{ item }}</view>
						</view>
					</view>
					<view class="deal-info-header" v-if="currentTabIndex === 2">
						<view class="name-col">名称</view>
						<view class="count-col">数量</view>
						<view class="price-col">单价</view>
					</view>
				</view>
				<!-- 出售 -->
				<imageList ref="imageListDom" pageFrom="index" :dataList="dataList" :currentPageNo="currentPageNo" v-if="currentTabIndex === 0 && showImageList" />
				<!-- 成交 -->
				<view v-if="currentTabIndex === 2" class="section-box" style="padding-top: 6rpx;padding-bottom: 6rpx;">
					<DealList :dataList="dataList" :tabValue="currentSecondTab" />
				</view>
				<!-- 求购 -->
				<imageList pageFrom="index" :dataList="dataList" :currentPageNo="currentPageNo" :type="2" v-if="currentTabIndex === 1 && showImageList" />
				<view class="view-beian">沪ICP备2024081529号-3A</view>
			</z-paging>


			<!-- 一键查询pop -->
			<uni-popup ref="oneTouchSearchPop" class="pop-common search-pop" type="bottom" @change="searchPopChange" :safeArea="false">
				<view class="header-title">
					一键查价
					<uni-icons @tap="oneTouchSearchPop.close()" custom-prefix="custom-icon" type="closeempty" size="22" />
				</view>
				<view class="sub-title">选择模式</view>
				<view class="mode-panel">
					<view class="mode-cell" @tap="handleInput">
						<image class="icon" src="/static/images/home/input-icon.png"></image>
						<view class="txt-info">手动输入</view>
					</view>
					<view class="mode-cell" @tap="handlePhoto">
						<image class="icon" src="/static/images/home/camera-icon.png"></image>
						<view class="txt-info">拍照识别</view>
					</view>
				</view>
			</uni-popup>
			<!-- 一键配号pop -->
			<uni-popup ref="oneTouchMatchPop" class="pop-common match-pop" type="bottom" @change="searchPopChange" :safeArea="false">
				<view class="header-title">
					请选择您已有的品种
					<uni-icons @tap="oneTouchMatchPop.close()" custom-prefix="custom-icon" type="closeempty" size="22" />
				</view>
				<view class="list-item">
					<view class="link" data-type="1" @tap="goToMatchDetail(BanknoteCaregoryEnum.SNAKE_2025_BANKNOTE)">{{BanknoteCaregoryEnum.SNAKE_2025_BANKNOTE.info}}</view>
					<view class="link" @tap="goToMatchDetail(BanknoteCaregoryEnum.LOONG_2024_BANKNOTE)">{{BanknoteCaregoryEnum.LOONG_2024_BANKNOTE.info}}</view>
				</view>
			</uni-popup>
			<uni-popup ref="loginPopRef" type="center" @change="searchPopChange">
				<view class="view-login-pop">
					<image class="image-login" src="/static/images/first/goon_shibie.png"></image>
					<image @click="closeLoginPop" class="image-cha-white" src="/static/images/first/guanbi_white.png"></image>
					<view class="view-button-login" @click="jmupPopToLogin"></view>
				</view>
			</uni-popup>
		</view>
	</view>
</template>

<script setup>
	import { ref, computed } from "vue";
	import { onLoad, onShow } from "@dcloudio/uni-app";
	import { getSearchTimes } from '@/api/product/productTemp.js';
	import { toast } from '@/utils/common';
	import { getNoticeTop, getAudit } from '@/api/system/user.js';
	import { classify } from '@/api/file/file.js';
	import { uploadToCloud } from '@/utils/uploadHelper';
	import store from '@/store';
	import imageList from '@/pages/publish/store/components/imageList.vue'
	import { myPublishList, getPurchaseOrderList, getHotList, getConsignClosedDay, grailConsignShow } from '@/api/publish/publish.js'
	import DealList from '@/pages/order/components/DealList.vue'
	import { BanknoteCaregoryEnum } from '@/enum/BanknoteCaregoryEnum.js';
	import customRefresher from '@/components/custom-refresher/custom-refresher.vue'
	import customNomore from '@/components/custom-nomore/custom-nomore.vue'
	import { finishedOrderDetail } from '@/api/order/order.js'
	const nickName = computed(() => store.state.user.nickName);
	const avatar = computed(() => store.state.user.avatar);
	const ifLogin = computed(() => store.state.user.ifLogin);
	const userId = computed(() => store.state.user.userId);
	const searchTimes = ref(0);
	const searchLoginTimes = ref(0);
	const oneKeyTimes = ref(0);
	const subTabMenu = ref(['出售', '求购', '成交'])
	const SECOND_MENU = ref(['发布成交', '配号成交'])
	const currentTabIndex = ref(0)
	const currentSecondTab = ref(0)
	const currentPageNo = ref(0)
	const showImageList = ref(true)
	const platform = ref('');
	const paging = ref(null);
	const dataList = ref([]);
	const banknoteCategoryVOList = ref([]);
	const souvenirCategoryVOList = ref([]);
	const ifExpectMore = ref(false);
	const ifShowPan = ref(false);
	const ifShowJsPan = ref(true);
	const showPanType = ref(0);
	const consignDayKList = ref([]);
	const queryList = async (pageNo, pageSize) => {
		currentPageNo.value = pageNo
		const params = {
			pageNum: pageNo,
			pageSize
		}

		const _map = {
			0: ["002", "003", "004"],
			1: ["001"]
		}

		if (currentTabIndex.value === 0) params.orderStatus = 0
		if (currentTabIndex.value === 2) params.orderSourceIds = _map[currentSecondTab.value]
		const _ajaxMap = {
			0: myPublishList,
			1: getPurchaseOrderList,
			2: finishedOrderDetail
		}
		const _ajaxUrl = _ajaxMap[currentTabIndex.value]
		const res = await _ajaxUrl(params).catch(res => { paging.value.complete([]) })
		if (res.code !== 200) return
		const data = res.data
		const list = data.rows || []
		paging.value.complete(list)
	}

	const tabChange = (i) => {
		currentTabIndex.value = i
		paging.value.reload()
	}
	const secondTabChange = (i) => {
		currentSecondTab.value = i
		paging.value.reload()
	}

	const loginPopRef = ref(null)
	const openLoginPop = () => {
		loginPopRef.value.open();
	}
	const closeLoginPop = () => {
		loginPopRef.value.close();
	}
	const jmupPopToLogin = () => {
		loginPopRef.value.close();
		uni.navigateTo({
			url: '/pages/login?jumpType=self'
		});
	};

	// 资讯数据
	const newsList = ref([]);


	const clickSetting = () => {
		uni.navigateTo({
			url: '/pages/user/accountSet/index'
		});
	}
	const handleInput = () => {
		oneTouchSearchPop.value.close();
		uni.navigateTo({
			url: '/pages/first/input/index'
		});
	}
	//一键查询
	const oneTouchSearchPop = ref(null)
	const searchPopChange = (v) => {
		console.log('进来了！！！')
		console.log("v: " + JSON.stringify(v));
		v.show ? uni.hideTabBar({ animation: false }) :
			uni.showTabBar({ animation: true })
	}
	const clickOpenOneTouchSearch = () => {
		if (ifLogin.value) {
			if (searchLoginTimes.value > 0) {
				oneTouchSearchPop.value.open();
			} else {
				toast('今日次数用尽，请明日再来');
			}
		} else {
			if (searchTimes.value > 0) {
				oneTouchSearchPop.value.open();
			} else if (searchTimes.value === 0 && searchLoginTimes.value > 0) {
				openLoginPop();
			} else {
				toast('今日次数用尽，请明日再来');
			}
		}
	}

	//一键配号
	const oneTouchMatchPop = ref(null)
	const goToMatchDetail = (paramVo) => {
		// console.log(JSON.stringify(paramVo))
		// uni.setStorageSync('productType', paramVo.code);
		oneTouchMatchPop.value.close();
		uni.navigateTo({
			url: '/pages/warehouse/numberDefaultDetail/index?productTempId=' + '' +
				'&productCategoryId=' + paramVo.code + '&productName=' + paramVo.info
		});
	}


	const goToHot = (item, moneyType) => {
		let url = ``;
		if (moneyType === 'banknote') {
			url = `/pages/hotTopic/hotTopicOperate/hotTopicIndex?productCategoryId=${item.productCategoryId}` +
				`&productName=${item.categoryName}` +
				`&moneyType=${moneyType}` +
				`&productHeaderPic=${item.adUrl}`;
		} else if (moneyType === 'coin') {
			url = `/pages/hotTopic/hotTopicOperate/hotTopicIndex?categoryId=${item.categoryId}` +
				`&categoryName=${item.categoryName}` +
				`&productCategoryId=${item.productCategoryId}` +
				`&specificationsName=${item.specificationsName}` +
				`&year=${item.year}` +
				`&moneyType=${moneyType}` +
				`&productHeaderPic=${item.adUrl}` +
				`&coinPublishVo=${encodeURIComponent(JSON.stringify(item))}`;
		}

		uni.navigateTo({
			url: url
		});
	}
	const oneTouchFindJump = () => {
		uni.navigateTo({
			url: '/pages/first/searchNumber/searchNumber'
		});
	}


	const handlePhoto = async () => {
		try {
			oneTouchSearchPop.value.close();
			// 选择图片
			const chooseRes = await uni.chooseImage({
				count: 1,
				sizeType: ['original'],
				sourceType: ['album', 'camera']
			});

			// console.log(JSON.stringify(chooseRes));

			// 根据平台判断是否需要压缩
			let finalImagePath;
			if (platform.value === 'ios') {
				// iOS 平台进行压缩
				const compressRes = await uni.compressImage({
					src: chooseRes.tempFilePaths[0],
					quality: 60
				});
				// console.log('压缩后：', JSON.stringify(compressRes));
				finalImagePath = compressRes.tempFilePath;
			} else {
				// 安卓平台使用原图
				finalImagePath = chooseRes.tempFilePaths[0];
			}

			uni.showLoading({ title: '加载中' });
			// console.log('开始类型识别-----------------------------------------------');

			// 上传并识别
			const url = await uploadToCloud(finalImagePath);
			const classifyRes = await classify(url);

			// console.log(JSON.stringify(classifyRes));
			const productCategoryId = classifyRes.data.level3Id;
			const productName = classifyRes.data.level3;

			// console.log(classifyRes.data.level3Id);
			// console.log(classifyRes.data.level3);
			// console.log('结束类型识别-----------------------------------------------');

			let objTemp = {
				productCategoryId: productCategoryId,
				productName: productName,
				url: url,
				finalImagePath: finalImagePath
			}
			let objStr = encodeURIComponent(JSON.stringify(objTemp));
			// 跳转页面
			uni.navigateTo({
				url: `/pages/first/photo/index?objStr=${objStr}`
			});

		} catch (error) {
			console.error('处理图片失败：', error);
		} finally {
			uni.hideLoading();
		}
	};
	const clickJumpPan = (banknoteType, productName) => {
		uni.navigateTo({
			url: `/pages/tray/firstTrend/firstTrend?banknoteType=${banknoteType}&productName=${productName}`
		});
	}
	const clickJumpJsPan = () => {
		if (!ifLogin.value) {
			uni.showToast({
				title: '请先登录',
				icon: 'none'
			})
			return
		}
		if (!ifShowJsPan.value) {
			uni.showToast({
				title: '暂无体验权限',
				icon: 'none'
			})
			return
		}
		// uni.navigateTo({
		// 	url: `/pages/consignmentWarehouse/firstTrend/firstTrend`
		// });
		let item = consignDayKList.value[0];
		uni.navigateTo({
			url: `/pages/consignmentWarehouse/secondTrend/secondTrend?consecutiveType=${item.consecutiveType}&tagNameVo=${item.tagName}&consignCategoryId=${item.consignCategoryId}`
		})
	}
	const jumpUpdateUser = () => {
		uni.navigateTo({
			url: '/pages/user/updateUser/index'
		});

	}
	const jumpRedian = () => {
		uni.navigateTo({
			url: '/pages/first/noticeList/index'
		});

	}

	const jmupToLogin = () => {
		uni.navigateTo({
			url: '/pages/login?jumpType=self'
		});
	};
	const loginSuccess = () => {
		// 设置用户信息
		store.dispatch('GetIOSInfo').then(res => {
			grailConsignShow().then(res => {
				ifShowJsPan.value = res.data || false;
			})
		}).finally(() => {});
	}
	// onTabItemTap((e) => {
	// 	console.log(e)
	// })
	const initData = () => {
		uni.getSystemInfo({
			success: (res) => {
				// console.log("res: " + JSON.stringify(res));
				let keyStr = res.deviceId;
				platform.value = res.platform;
				getSearchTimes({
					keyStr: keyStr
				}, ifLogin.value).then(res => {
					// console.log("res: " + JSON.stringify(res));
					searchTimes.value = res.data.times;
					searchLoginTimes.value = res.data.loginTimes;
					oneKeyTimes.value = res.data.oneKeyTimes;
				})
			},
		});
		getNoticeTop().then(res => {
			newsList.value = res.data;
		});
		getAudit().then(res => {
			ifShowPan.value = res.data;
			// #ifdef APP-HARMONY
			ifShowPan.value = true;
			// #endif
			console.log("ifShowPan.value: " + JSON.stringify(ifShowPan.value));
		});
		getHotList().then(res => {
			banknoteCategoryVOList.value = res.data.banknoteCategoryVOList || [];
			souvenirCategoryVOList.value = res.data.souvenirCategoryVOList || [];
			ifExpectMore.value = (banknoteCategoryVOList.value.length + souvenirCategoryVOList.value.length) % 2 !== 0
		});
		getConsignClosedDay({}).then(res => {
			consignDayKList.value = res.data;
		})
	}
	onLoad(() => {
		initData();
	});
	onShow(() => {
		if (ifLogin.value) {
			loginSuccess();
		}
		initData();
	});
</script>

<style scoped lang="scss">
	.center-style {
		display: flex;
		align-items: center;
	}

	.shu-center-style {
		display: flex;
		flex-direction: column;
		align-items: center;
	}

	.between-style {
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	.search-match-panel {
		display: flex;
		justify-content: space-between;
		margin: 0 28rpx;
		padding-top: 20rpx;

		.left-search {
			width: 336rpx;
			height: 299rpx;
			background: url('/static/images/home/yjcj-bg.png') no-repeat;
			background-size: 100% 100%;
			margin-right: 22rpx;

			&:active {
				opacity: 0.9;
			}
		}

		.times {
			text-align: right;

			.cell {
				width: 176rpx;
				height: 40rpx;
				background: url('/static/images/home/times-bg1.png') no-repeat;
				background-size: 100 100%;
				display: inline-block;
				font-weight: 600;
				font-size: 20rpx;
				color: #FFF300;
				text-align: center;
				line-height: 40rpx;
				vertical-align: top;
				padding-left: 16rpx;
				box-sizing: border-box;
			}
		}

		.head-title {
			font-weight: 600;
			font-size: 30rpx;
			color: #FFFFFF;
			line-height: 40rpx;
			margin-left: 16rpx;
			margin-bottom: 12rpx;

			image {
				width: 30rpx;
				height: 32rpx;
				display: inline-block;
				margin-right: 6rpx;
				vertical-align: middle;
				margin-top: -6rpx;
			}
		}

		.sub-desc {
			background: rgba(255, 171, 0, 0.21);
			border-radius: 4rpx;
			width: 232rpx;
			height: 36rpx;
			padding-left: 8rpx;
			font-weight: 400;
			font-size: 24rpx;
			color: #FFFFFF;
			line-height: 36rpx;
			margin-left: 12rpx;
		}

		.right-match {
			flex: 1;

			.head-title {
				margin: 0;
			}

			.sub-desc {
				padding: 0;
				background: none;
				margin: 0;
				font-size: 22rpx;
			}

			.match-top,
			.findNumber-bottom {
				height: 140rpx;
				box-sizing: border-box;
				padding-left: 18rpx;

				&:active {
					opacity: 0.9;
				}
			}

			.match-top {
				background: url('/static/images/home/yjph-bg.png') no-repeat;
				background-size: 100% 100%;
				margin-bottom: 20rpx;
				padding-top: 24rpx;

				.head-title image {
					width: 32rpx;
					height: 30rpx;
				}
			}

			.findNumber-bottom {
				background: url('/static/images/home/yjxh-bg.png') no-repeat;
				background-size: 100% 100%;

				.times {
					.cell {
						color: #FF5500;
						background: url('/static/images/home/times-bg2.png') no-repeat;
						background-size: 100% 100%;
					}
				}

				.head-title {
					color: #2C2E3A;
					margin-top: -12rpx;

					image {
						width: 38rpx;
						height: 26rpx;
					}
				}

				.sub-desc {
					color: #2C2E3A;
				}
			}
		}
	}

	.hot-info {
		// padding: 0 !important;
		background: #fff;
		border-radius: 12rpx;
		margin: 0 28rpx 30rpx;
		display: grid;
		grid-template-columns: repeat(2, 1fr);

		.hot-cell {
			flex: 1;
			padding-bottom: 34rpx;
			display: flex;
			flex-direction: column;
			align-items: center;
			padding: 36rpx 0 28rpx 0;
			// border: 1rpx solid;
			// max-width: 300rpx;

			&:active {
				background: #fafafa;
			}

			&:nth-child(2n) {
				border-left: 1rpx solid #D8D8D8;
			}

			&:nth-child(n+3) {
				border-top: 1rpx solid #D8D8D8;
			}


			.img {
				height: 232rpx;
				width: 232rpx;
				display: block;
				margin: 0 auto;
			}

			.img2 {
				height: 232rpx;
				width: 300rpx;
				display: block;
				margin: 0 auto;
			}


			.top-rank {
				background: #f7f5ef;
				display: inline-block;
				height: 32rpx;
				line-height: 32rpx;
				border-radius: 6rpx;
				font-size: 24rpx;
				margin: 20rpx 24rpx 14rpx;
				margin-right: auto;

				.top-txt {
					display: inline-block;
					background: #272932;
					color: #f3b34c;
					padding: 0 14rpx;
					border-radius: 6rpx 0 0 6rpx;

				}

				.view-amount {
					color: #333;
					padding: 0 18rpx;
				}
			}

			.title {
				margin: 0 24rpx;
				font-size: 28rpx;
				color: #2C2E3A;
			}

			.more-qidai {
				margin: 0 24rpx;
				font-family: PingFangSC, PingFang SC;
				font-weight: 400;
				font-size: 28rpx;
				color: #ABABAB;
				line-height: 28rpx;
				margin-right: auto;
			}
		}
	}

	.label-temp {
		width: 224rpx;
		height: 60rpx;
		background: #FFC400;
		border-radius: 30rpx;
		display: block;
		margin-left: 56rpx;
		margin-top: 28rpx;

		display: inline-flex;
		align-items: center;
		justify-content: center;

		font-family: PingFangSC, PingFang SC;
		font-weight: 600;
		font-size: 28rpx;
		color: #FFFFFF;
		line-height: 28rpx;
		text-align: center;
	}

	.noData {
		text-align: center;
		padding: 50rpx 0;
		color: #ccc;
	}

	.deal-info-header {
		display: flex;
		font-weight: 400;
		font-size: 26rpx;
		color: #ABABAB;
		padding: 20rpx 66rpx 20rpx 48rpx;
		background: #F8F8F8;

		.name-col {
			width: calc(50% + 40rpx);
		}

		.count-col {
			flex: 1;
		}

		.price-col {}
	}

	.sticky-box {
		position: -webkit-sticky;
		position: sticky;
		top: 0;
		z-index: 10;
	}

	.menu-panel {
		background: linear-gradient(180deg, #fff 0%, #F9F8F7 100%);
		border-radius: 24rpx 24rpx 0rpx 0rpx;
	}

	.title-h3 {
		margin: 14rpx 28rpx;
		flex-shrink: 0;
		flex-grow: 0;

		.img {
			height: 36rpx;
			width: 170rpx;
		}
	}

	.sub-tab-menu {
		display: flex;

		.menu {
			flex: 1;
			font-weight: 600;
			font-size: 30rpx;
			line-height: 76rpx;
			height: 100%;
			display: inline-block;
			color: #ABABAB;
			padding: 0 40rpx;
			position: relative;
			text-align: center;

			&.active {
				font-weight: 600;
				font-size: 32rpx;
				color: #2C2E3A;

				&:after {
					content: '';
					width: 68rpx;
					height: 8rpx;
					background: linear-gradient(270deg, #FFFFFF 0%, #FFC400 100%);
					border-radius: 4rpx;
					position: absolute;
					bottom: 0;
					left: 50%;
					margin-left: -34rpx;
				}
			}
		}

		&.small {
			.menu {
				font-weight: 400;
				font-size: 28rpx;
			}
		}
	}

	.container {
		display: flex;
		flex-direction: column;
		width: 750rpx;
		margin-left: calc((100vw - 750rpx)/2);
		height: 100vh;
		background: #F8F8F8 url('/static/images/home/home-bg.png') no-repeat left top;
		background-size: 100% auto;



		.header {
			display: flex;
			justify-content: space-between;
			align-items: center;
			padding: 40rpx;
			margin-top: 126rpx;
			height: 80rpx;
			// border-style: dotted;

			.title {
				font-family: PingFangSC, PingFang SC;
				font-weight: 500;
				font-size: 34rpx;
				color: #2C2E3A;
				line-height: 34rpx;
			}
		}

		.header2 {
			height: 100rpx;
			display: flex;
			justify-content: space-between;
			align-items: center;
			padding: 40rpx;
			margin-top: 106rpx;
			// border-style: dotted;

			.view-avator {
				display: flex;
				align-items: center;
				// border-style: dotted;

				.image-avatar {
					width: 72rpx;
					height: 72rpx;
					border-radius: 100%;
				}

				.title-name {
					// border-style: solid;
					width: 300rpx;
					height: 30rpx;
					margin-left: 12rpx;
					font-family: PingFangSC, PingFang SC;
					font-weight: 500;
					font-size: 30rpx;
					color: #2C2E3A;
					line-height: 30rpx;
					text-align: left;
					font-style: normal;
				}
			}

		}

		.view-body {
			flex: 1;
			display: flex;
			flex-direction: column;
			overflow-y: scroll;
		}

		.view-zixun {
			width: 694rpx;
			height: 124rpx;
			flex: 0 0 124rpx;
			background: linear-gradient(180deg, #FFFDF4 0%, #FFFFFF 100%);
			border-radius: 12rpx;
			margin-left: 28rpx;
			position: relative;

			.image-redian {
				width: 68rpx;
				height: 68rpx;
				position: absolute;
				left: 18rpx;
				top: 28rpx;
			}

			.swiper-class {
				width: 540rpx;
				height: 68rpx;
				position: absolute;
				left: 98rpx;
				top: 28rpx;
				// border: 1rpx solid red;

				.swiper-item-class {
					width: 540rpx;
					height: 68rpx;
					display: flex;
					flex-direction: column;

					.text-redian-ming {
						font-family: PingFangSC, PingFang SC;
						font-weight: 400;
						font-size: 28rpx;
						color: #2C2E3A;
						line-height: 28rpx;
						overflow-x: hidden;
						text-overflow: ellipsis; // 超出显示省略号
						white-space: nowrap; // 不换行
					}

					.text-redian-shijian {
						font-family: PingFangSC, PingFang SC;
						font-weight: 400;
						font-size: 24rpx;
						color: #ABABAB;
						line-height: 24rpx;
						margin-top: 16rpx;
					}
				}

			}


			.image-enter {
				width: 16rpx;
				height: 24rpx;
				position: absolute;
				top: 30rpx;
				right: 18rpx;
			}
		}

		.pop-common {
			&.match-pop {
				::v-deep .uni-popup__wrapper {
					background: #fff !important;
				}
			}

			.mode-panel {
				display: flex;
				align-items: center;
				justify-content: space-between;
				margin: 0 28rpx;

				.mode-cell {
					width: 335rpx;
					height: 276rpx;
					background: #fff;
					border-radius: 12rpx;
					text-align: center;

					.txt-info {
						font-weight: 600;
						font-size: 30rpx;
						color: #2C2E3A;
					}

					.icon {
						width: 202rpx;
						height: 118rpx;
						margin: 44rpx 0 34rpx;
					}

					&:active {
						opacity: 0.85;
					}
				}
			}

			::v-deep {
				.uni-popup__wrapper {
					background: #F8F8F8 !important;
					border-radius: 20rpx 20rpx 0rpx 0rpx;
					padding-bottom: 106rpx;

					.header-title {
						font-weight: 500;
						font-size: 32rpx;
						color: #656565;
						padding: 40rpx 0;
						position: relative;
						text-align: center;

						.closeempty {
							position: absolute;
							top: 36rpx;
							right: 24rpx;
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

							&:active {
								background: #F9F9F9;
							}
						}
					}

					.sub-title {
						font-weight: 600;
						font-size: 28rpx;
						color: #ABABAB;
						margin: 0 28rpx 24rpx;
					}
				}
			}

		}

		.one-touch-panel {
			display: flex;
			justify-content: space-between;
			margin: 20rpx 0;
			padding: 0 28rpx;
			flex-grow: 0;
			flex-shrink: 0;

			.image-pic {
				width: 296rpx;
				height: 220rpx;
				margin: 28rpx 0 12rpx 20rpx;
			}

			.subimt-btn {
				margin: 0 auto;
				width: 224rpx;
				height: 60rpx;
				line-height: 60rpx;
				background: #FFC400;
				border-radius: 30rpx;
				text-align: center;
				padding: 0;
				border: none;
				color: #fff;
				font-weight: 600;
				font-size: 28rpx;

				&:active {
					opacity: 0.85;
				}

				&:after {
					display: none;
				}
			}

			.common-box {
				width: 336rpx;
				height: 340rpx;
				position: relative;

				&:active {
					opacity: 0.85;
				}
			}

			.search-panel {
				background: url('/static/images/home/one-serch-bg.png') no-repeat;
				background-size: 100% 100%;

				.left-times {
					position: absolute;
					top: 0;
					right: 0;
					height: 40rpx;
					line-height: 40rpx;
					font-weight: 400;
					font-size: 20rpx;
					color: #FF3200;
					background: url('/static/images/home/left-times-bg.png') no-repeat;
					background-size: 100% 100%;
					padding: 0 6rpx 0 22rpx;
				}
			}

			.match-panel {
				background: url('/static/images/home/math-bg.png') no-repeat;
				background-size: 100% 100%;
			}
		}

		.view-pan {
			width: 694rpx;
			height: 392rpx;
			margin: 20rpx 28rpx 0;
			padding: 76rpx 16rpx 0;
			background: url('/static/images/first/big_pan_di.png');
			background-repeat: no-repeat;
			background-size: contain;
			display: flex;
			flex-direction: column;

			.view-pan-select {
				width: 662rpx;
				height: 70rpx;
				padding: 0 6rpx;
				margin-bottom: 16rpx;
				background: #FFF8EF;
				border-radius: 36rpx;
				display: flex;
				align-items: center;
				justify-content: space-between;
				position: relative;

				.text-pan-yes {
					width: 308rpx;
					height: 58rpx;
					background: #FFDAAD;
					border-radius: 28rpx;
					font-weight: 600;
					font-size: 26rpx;
					color: #B16908;
					line-height: 26rpx;
					display: flex;
					align-items: center;
					justify-content: center;
				}

				.text-pan-no {
					width: 308rpx;
					height: 58rpx;
					border-radius: 28rpx;
					font-weight: 400;
					font-size: 26rpx;
					color: #ABABAB;
					line-height: 26rpx;
					display: flex;
					align-items: center;
					justify-content: center;
				}

				.image-jsqp {
					width: 96rpx;
					height: 42rpx;
					position: absolute;
					right: 22rpx;
					top: -22rpx;
				}
			}




			.view-no-js-pan-box {
				width: 320rpx;
				height: 214rpx;
				background: url('/static/images/first/pan_little_di.png');
				background-repeat: no-repeat;
				background-size: contain;
				padding: 26rpx 20rpx 20rpx;
			}

			.view-js-pan-box {
				width: 662rpx;
				height: 214rpx;
				background: url('/static/images/first/js-pan-background.png');
				background-size: contain;
				padding: 16rpx;
			}

			.image-pan {
				width: 86rpx;
				height: 86rpx;
			}

			.image-pan-js {
				width: 94rpx;
				height: 94rpx;
			}

			.view-pan-name {
				font-weight: 400;
				font-size: 28rpx;
				color: #2C2E3A;
				line-height: 28rpx;
				position: relative;
				z-index: 1;

				&::before {
					content: '';
					width: 80rpx;
					height: 10rpx;
					background: linear-gradient(270deg, #FFF8DF 0%, #FFC400 100%);
					border-radius: 6rpx;
					position: absolute;
					bottom: 0;
					left: 0;
					z-index: -1;
				}
			}

			.text-grey-dl {
				font-weight: 400;
				font-size: 22rpx;
				color: #ABABAB;
				line-height: 22rpx;
				margin-bottom: 13rpx;
			}

			.label-pan-btn {
				width: 136rpx;
				height: 44rpx;
				background: #FACF9A;
				box-shadow: 0rpx 8rpx 8rpx 0rpx #F6EADC;
				border-radius: 24rpx;
				font-weight: 400;
				font-size: 24rpx;
				color: #774400;
				line-height: 24rpx;
				display: flex;
				align-items: center;
				justify-content: center;
			}

			.view-pan-bq {
				width: 100%;
				height: 72rpx;
				border-radius: 12rpx;
				background: #F8F8F8;
				padding: 16rpx 10rpx;
				margin-top: 12rpx;

				.text-bq-tou {
					font-weight: 400;
					font-size: 24rpx;
					color: #2C2E3A;
					line-height: 24rpx;
				}

				.text-big-red {
					font-weight: 600;
					font-size: 24rpx;
					color: #FF5500;
					line-height: 24rpx;
				}

				.text-little-red {
					font-weight: 400;
					font-size: 22rpx;
					color: #FF5500;
					line-height: 22rpx;
				}

				.text-big-green {
					font-weight: 600;
					font-size: 24rpx;
					color: #29C96E;
					line-height: 24rpx;
				}

				.text-little-green {
					font-weight: 400;
					font-size: 22rpx;
					color: #29C96E;
					line-height: 22rpx;
				}

				.image-trend {
					width: 14rpx;
					height: 18rpx;
					margin-right: 4rpx;
				}
			}

			// <view class="view-pan-name">
			// 	2024龙年贺岁纪念钞
			// </view>
			// <view class="between-style">
			// 	<view class="shu-center-style">
			// 		<view>龙跃云津掌市脉</view>
			// 		<view>首轮生肖掀金潮</view>
			// 	</view>
			// 	<image class="image-pan" src="/static/images/first/loong_pan.png"></image>
			// </view>
			// <label class="label-pan-btn">点击查看</label>
		}


		.section-box {
			background: #fff;
			border-radius: 12rpx;
			margin: 0 28rpx 20rpx;
			padding: 20rpx;
		}

		.view-beian {
			flex: 0 0 60rpx;
			font-family: PingFangSC, PingFang SC;
			font-weight: 500;
			font-size: 24rpx;
			color: #ABABAB;
			line-height: 40rpx;
			display: flex;
			align-items: center;
			justify-content: center;
		}

		.view-login-pop {
			width: 750rpx;
			height: 899rpx;
			display: flex;
			flex-direction: column;
			align-items: center;
			position: relative;

			.image-login {
				width: 750rpx;
				height: 899rpx;
			}

			.image-cha-white {
				width: 56rpx;
				height: 56rpx;
				margin-top: -56rpx;
			}

			.view-button-login {
				width: 442rpx;
				height: 94rpx;
				position: absolute;
				top: 655rpx;
			}
		}

	}
</style>