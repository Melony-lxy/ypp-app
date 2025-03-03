<template>
	<view class="container-out">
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
				<image @click="clickSetting" class="image-setting" src="/static/images/home/setting.png"></image>
			</view>
			<view class="view-body">
				<!-- :default-page-no="0" :default-page-size="2" -->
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
					<!-- 一键查价配号 -->
					<view class="one-touch-panel">
						<view class="common-box search-panel" @tap="oneTouchSearchPop.open()">
							<view class="left-times">今日剩余{{ searchTimes }}次</view>
							<image class="image-pic" src="/static/images/home/input.png"></image>
							<button class="subimt-btn">靓号识别</button>
						</view>
						<view class="common-box match-panel" @tap="oneTouchMatchPop.open()">
							<image class="image-pic" src="/static/images/home/match-icon.png"></image>
							<button class="subimt-btn">立即匹配</button>
						</view>
					</view>
					<!-- 仓库管理 -->
					<view class="warehouse-title">
						<image class="warehouse-title-image" src="/static/images/home/warehouse-title.png"></image>
					</view>
					<view class="section-box">
						<view class="warehouse" @click="clickManage">
							<image class="image-ai" src="/static/images/first/AISmart.png"></image>
						</view>
						<view @click="clickManage" class="warehouse-info">
							<view>一键管理号码，大数据配号，助力价值飞跃提升！</view>
							<uni-icons custom-prefix="custom-icon" color="#ABABAB" type="right" size="14"></uni-icons>
						</view>
					</view>
					<!-- 热点直击 -->
					<view class="title-h3">
						<image class="img" src="/static/images/home/hot-title.png"></image>
					</view>
					<view class="section-box hot-info">
						<view class="hot-cell" @tap="goToHot(BanknoteCaregoryEnum.SNAKE_2025_BANKNOTE)">
							<view class="img-cell">
								<image class="img" src="/static/images/home/snake-note.png"></image>
							</view>
							<view class="top-rank"><text class="top-txt">TOP</text><text class="view-amount">25万+人浏览</text></view>
							<view class="title">{{BanknoteCaregoryEnum.SNAKE_2025_BANKNOTE.info}}</view>
						</view>
						<view class="hot-cell" @tap="goToHot(BanknoteCaregoryEnum.LOONG_2024_BANKNOTE)">
							<view class="img-cell">
								<image class="img" src="/static/images/home/dragon-note.png"></image>
							</view>
							<view style="height: 32rpx;">&nbsp;</view>
							<view class="title">{{BanknoteCaregoryEnum.LOONG_2024_BANKNOTE.info}}</view>
						</view>
					</view>
					<!-- 出售成交 -->
					<view class="sticky-box">
						<view class="menu-panel">
							<view class="sub-tab-menu">
								<view class="menu" v-for="(item, i) in subTabMenu" style="width: 50%;" @click="tabChange(i)" :class="{ active: (currentTabIndex === i) }">
									{{ item }}
								</view>
							</view>
							<view class="sub-tab-menu small" v-if="currentTabIndex === 1">
								<view class="menu" v-for="(item, i) in SECOND_MENU" @click="secondTabChange(i)" :class="{ active: (currentSecondTab === i) }">{{ item }}</view>
							</view>
						</view>
						<view class="deal-info-header" v-if="currentTabIndex === 1">
							<view class="name-col">名称</view>
							<view class="count-col">数量</view>
							<view class="price-col">单价</view>
						</view>
					</view>
					<!-- 出售 -->
					<imageList ref="imageListDom" :dataList="dataList" :currentPageNo="currentPageNo" v-if="currentTabIndex === 0 && showImageList" />
					<!-- 成交 -->
					<view v-if="currentTabIndex === 1" class="section-box" style="padding-top: 6rpx;padding-bottom: 6rpx;">
						<DealList :dataList="dataList" :tabValue="currentSecondTab" />
					</view>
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
			</view>
		</view>
	</view>
</template>

<script setup>
	import { ref, reactive, onMounted, computed, nextTick, watch, watchEffect } from "vue";
	import { onLoad, onShow, onHide, onTabItemTap } from "@dcloudio/uni-app";
	import { getSearchTimes } from '@/api/product/productTemp.js';
	import { getNoticeTop, getQiangGeng } from '@/api/system/user.js';
	import { classify } from '@/api/file/file.js';
	import { uploadToCloud } from '@/utils/uploadHelper';
	import store from '@/store';
	import imageList from '@/pages/information/store/components/imageList.vue'
	import { data } from '@/pages/information/store/components/data.js'
	import { myPublishList } from '@/api/information/publish.js'
	import DealList from '@/pages/order/components/DealList.vue'
	import { BanknoteCaregoryEnum } from '@/enum/BanknoteCaregoryEnum.js';
	import customRefresher from '@/components/custom-refresher/custom-refresher.vue'
	import customNomore from '@/components/custom-nomore/custom-nomore.vue'
	import { finishedOrderDetail } from '@/api/order/order.js'
	const nickName = computed(() => store.state.user.nickName);
	const avatar = computed(() => store.state.user.avatar);
	const ifLogin = computed(() => store.state.user.ifLogin);
	const searchTimes = ref(0);
	const subTabMenu = ref(['出售', '成交'])
	const SECOND_MENU = ref(['发布成交', '配号成交'])
	const currentTabIndex = ref(0)
	const currentSecondTab = ref(0)
	const currentPageNo = ref(0)
	const showImageList = ref(true)
	const platform = ref('');
	const paging = ref(null)
	const dataList = ref([])
	const queryList = async (pageNo, pageSize) => {
		currentPageNo.value = pageNo
		const params = {
			pageNum: pageNo,
			pageSize
		}

		const _map = {
			0: ["002", "003"],
			1: ["001"]
		}

		if (currentTabIndex.value === 0) {
			params.orderStatus = 0
		} else {
			params.orderSourceIds = _map[currentSecondTab.value]
		}

		const res = (currentTabIndex.value === 0) ? await myPublishList(params).catch(res => { paging.value.complete([]) }) :
			await finishedOrderDetail(params).catch(res => { paging.value.complete([]) })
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
	// watch([currentTabIndex, currentSecondTab], (newValue, oldValue) => {
	//     if(newValue[0] == 0) {
	//   		showImageList.value = false
	//   		showImageList.value = true
	//   	}
	//   paging.value.reload() 
	// })

	// 资讯数据
	const newsList = ref([]);


	const clickSetting = () => {
		uni.navigateTo({
			url: '/pages/user/accountSet/index'
		});
	}
	const handleInput = () => {
		uni.navigateTo({
			url: '/pages/first/input/index'
		});
	}
	//一键查询
	const oneTouchSearchPop = ref(null)
	const searchPopChange = (v) => {
		v.show ? uni.hideTabBar({ animation: false }) :
			uni.showTabBar({ animation: true })
	}

	//一键配号
	const oneTouchMatchPop = ref(null)
	const goToMatchDetail = (paramVo) => {
		// console.log(JSON.stringify(paramVo))
		uni.setStorageSync('productType', paramVo.code);
		uni.navigateTo({
			url: '/pages/warehouse/numberDefaultDetail/index?productTempId=' + '' +
				'&productCategoryId=' + paramVo.code + '&productName=' + paramVo.info
		});
	}
	const goToHot = (paramVo) => {
		// console.log(JSON.stringify(paramVo))
		uni.setStorageSync('productType', paramVo.code);
		uni.navigateTo({
			url: '/pages/hotTopic/hotTopicOperate/index?productCategoryId=' + paramVo.code
		});
		// uni.showToast({
		// 	icon: 'none',
		// 	title: '热点功能即将开放，敬请期待'
		// })
	}


	const handlePhoto = async () => {
		try {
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
	const clickManage = () => {
		uni.switchTab({
			url: '/pages/warehouse/myWarehouse/index'
		});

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
			url: '/pages/login?tabNum=0?jumpType=self'
		});
	};
	const loginSuccess = () => {
		// 设置用户信息
		store.dispatch('GetIOSInfo').then(res => {
			console.log('获取用户res1:' + JSON.stringify(res))
			// 登录成功或失败后的操作
			// isClick.value = false; // 重置状态，允许再次点击
			// uni.switchTab({
			// 	url: '/pages/warehouse/myWarehouse/index'
			// });
			// uni.navigateBack({
			// 	delta: 1
			// });
		}).finally(() => {
				// uni.hideLoading();
			}

		);

	}
	// onTabItemTap((e) => {
	// 	console.log(e)
	// })
	onLoad(() => {
		uni.getSystemInfo({
			success: (res) => {
				let keyStr = res.deviceId;
				platform.value = res.platform;
				// console.log('res:' + JSON.stringify(res))
				getSearchTimes({
					keyStr: keyStr
				}, ifLogin.value).then(res => {
					if (!ifLogin.value) {
						searchTimes.value = res.data.times;
					} else {
						searchTimes.value = res.data.loginTimes;
					}
				})
			},
		});

		getNoticeTop().then(res => {
			// console.log(JSON.stringify(res))
			newsList.value = res.data;
		});
	});
	// onHide(() => {
	// 	currentTabIndex.value = ''
	// })
	onShow(() => {
		// currentTabIndex.value = 0
		getNoticeTop().then(res => {
			// console.log(JSON.stringify(res))
			newsList.value = res.data;
		});
		if (ifLogin.value) {
			loginSuccess();
		}

		uni.getSystemInfo({
			success: (res) => {
				let keyStr = res.deviceId;
				// console.log('res:' + JSON.stringify(res))
				getSearchTimes({
					keyStr: keyStr
				}, ifLogin.value).then(res => {
					if (!ifLogin.value) {
						searchTimes.value = res.data.times;
					} else {
						searchTimes.value = res.data.loginTimes;
					}
				})
			},
		});


	});
</script>

<style scoped lang="scss">
	.hot-info {
		padding: 0 !important;
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 30rpx;

		.hot-cell {
			flex: 1;
			padding-bottom: 34rpx;

			&:active {
				background: #fafafa;
			}

			&:first-child {
				border-right: 2rpx solid #F3F3F3;
			}

			.img-cell {
				padding: 36rpx 0 20rpx;
				text-align: center;

				.img {
					width: 234rpx;
					height: 222rpx;
					display: block;
					margin: 0 auto;
				}
			}

			.top-rank {
				background: #f7f5ef;
				display: inline-block;
				height: 32rpx;
				line-height: 32rpx;
				border-radius: 6rpx;
				font-size: 24rpx;
				margin: 0 24rpx 10rpx;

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
		.menu {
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

	.container-out {
		width: 100vw;
		height: 100vh;
		position: relative;
		background: #FFFFFF;
		display: flex;
		justify-content: center;
	}

	.container {
		display: flex;
		flex-direction: column;
		width: 750rpx;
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

			.image-setting {
				width: 44rpx;
				height: 44rpx;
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

		.warehouse-title {
			margin: 20rpx 0 18rpx 22rpx;
			flex-shrink: 0;
			flex-grow: 0;
			height: 56rpx;
			// width: 750rpx;
			// border: 1rpx solid red;

			.warehouse-title-image {
				width: 176rpx;
				height: 56rpx;
			}
		}

		.section-box {
			background: #fff;
			border-radius: 12rpx;
			margin: 0 28rpx 20rpx;
			padding: 20rpx;
		}

		.warehouse {
			background: url('/static/images/home/warehouse_manage01.png') no-repeat;
			background-size: 100% auto;
			position: relative;
			height: 230rpx;

			.image-ai {
				position: absolute;
				top: 24rpx;
				left: 12rpx;
				width: 151rpx;
				height: 48rpx;
			}

		}

		.warehouse-info {
			font-weight: 400;
			font-size: 26rpx;
			color: #2C2E3A;
			display: flex;
			align-items: center;
			justify-content: space-between;
			padding: 24rpx 0 6rpx;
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
	}
</style>