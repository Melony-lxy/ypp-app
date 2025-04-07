<template>
	<view class="container">
		<view class="header">
			<view class="tabs-big">
				<view class="text-tab" @click="clickBigTab(BanknoteCaregoryEnum.LOONG_2024_BANKNOTE.code,1)">龙钞
					<image v-if="selectedBigTabIndex===1" class="image-selected-heng" src="/static/images/price/selected_heng.png"></image>
				</view>
				<view class="text-tab" @click="clickBigTab(BanknoteCaregoryEnum.SNAKE_2025_BANKNOTE.code,2)">蛇钞
					<image v-if="selectedBigTabIndex===2" class="image-selected-heng" src="/static/images/price/selected_heng.png"></image>
				</view>

			</view>
			<view class="tab-little">
				<view class="view-jiao-box">
					<view class="text-tab" @click="clickTab(1)">散钞
						<image v-if="selectedTabIndex===1" class="image-selected-heng" src="/static/images/price/selected_heng.png"></image>
					</view>
					<image v-if="selectedTabIndex===1" class="image-selected-sanjiao" src="/static/images/price/selected_sanjiao.png"></image>
				</view>
				<view class="view-jiao-box">
					<view class="text-tab" @click="clickTab(2)">标十
						<image v-if="selectedTabIndex===2" class="image-selected-heng" src="/static/images/price/selected_heng.png"></image>
					</view>
					<image v-if="selectedTabIndex===2" class="image-selected-sanjiao" src="/static/images/price/selected_sanjiao.png"></image>
				</view>
				<view class="view-jiao-box">
					<view class="text-tab" @click="clickTab(3)">标百
						<image v-if="selectedTabIndex===3" class="image-selected-heng" src="/static/images/price/selected_heng.png"></image>
					</view>
					<image v-if="selectedTabIndex===3" class="image-selected-sanjiao" src="/static/images/price/selected_sanjiao.png"></image>
				</view>
			</view>
		</view>

		<view class="middle-view">
			<label :class="selectedLabelIndex === index ? 'label-classification-selected' : 'label-classification'" @click="getElementAttributes(index,item.id)" v-for="(item, index) in menus" :key="index">
				{{ item.name }}
			</label>
		</view>

		<view class="table-container">
			<!-- 表头行 -->
			<view class="tr-title" :style="{width: bigWidth+'rpx'}">
				<view class="th-title">名称/价格</view>
				<view class="th-content" v-for="(row, index) in rowHeaderList" :key="index">{{row}}</view>

			</view>
			<!-- 表格数据行 -->
			<view v-for="(item, index) in rowList" :key="index">
				<view class="tr-content" :style="{width: bigWidth+'rpx'}" :class="index%2==0?'row-white':'row-yellow'">
					<view class="td-title" :class="index%2==0?'row-white':'row-yellow'">{{item.columnName}}
					</view>
					<view class="td-content" v-for="(vo, indexVo) in item.prices" :key="indexVo" @click="jumpTrend(vo.id)">
						{{ vo.price==0?'--':vo.price }}
					</view>
				</view>
			</view>
		</view>
		<sliderQRcode @touchmove.stop/>
	</view>
</template>
<script setup>
	import { ref, computed } from 'vue';
	import { onLoad, onShow, onPullDownRefresh } from "@dcloudio/uni-app";
	import { getLoongBanknoteEvaluateMenus, getLoongBanknoteTagGroups } from '@/api/product/select.js';
	import { BanknoteCaregoryEnum } from '@/enum/BanknoteCaregoryEnum.js';
	import store from '@/store';

	// 状态管理
	const whetherAdmin = computed(() => store.state.user.whetherAdmin);
	const ifLogin = computed(() => store.state.user.ifLogin);

	// 页面数据
	const loading = ref(false);
	const allMenus = ref(null);
	const menus = ref([]);
	const rowHeaderList = ref([]);
	const rowList = ref([]);
	const bigWidth = ref(0);

	// 选中状态
	const selectedLabelIndex = ref(0);
	const selectedTabIndex = ref(1);
	const selectedBigTabIndex = ref(1);

	// 数据处理方法
	const dealPrice = async (evaluateMenuId) => {
		try {
			loading.value = true;
			uni.showLoading({ title: '加载中' });

			const res = await getLoongBanknoteTagGroups(evaluateMenuId, ifLogin.value);
			const priceList = res.data;

			// 处理表头
			rowHeaderList.value = priceList[0].secondTagList.map(priceVo => priceVo.name);

			// 处理表格数据
			rowList.value = priceList.map(priceVo => ({
				columnName: priceVo.name,
				prices: priceVo.secondTagList.map(temp => ({
					id: temp.loongBanknoteTagGroupVo.id,
					price: temp.loongBanknoteTagGroupVo.price
				}))
			}));

			// 计算表格宽度
			bigWidth.value = 240 + rowHeaderList.value.length * 200;
		} catch (error) {
			uni.showToast({
				title: '加载失败',
				icon: 'none'
			});
		} finally {
			loading.value = false;
			uni.hideLoading();
		}
	};

	// Tab切换处理
	const clickTab = async (type) => {
		if (selectedTabIndex.value === type) return;

		selectedTabIndex.value = type;
		selectedLabelIndex.value = 0;

		const menuMap = {
			1: 'sanchao',
			2: 'biaoshi',
			3: 'biaobai'
		};

		if (allMenus.value && allMenus.value[menuMap[type]]) {
			menus.value = allMenus.value[menuMap[type]];
			await dealPrice(menus.value[0].id);
		}
	};

	// 大类切换处理
	const clickBigTab = async (type, index) => {
		if (selectedBigTabIndex.value === index) return;

		try {
			uni.setStorageSync('productType', type);
			selectedBigTabIndex.value = index;
			selectedTabIndex.value = 1;
			selectedLabelIndex.value = 0;

			const res = await getLoongBanknoteEvaluateMenus(ifLogin.value, whetherAdmin.value);
			allMenus.value = res.data;
			menus.value = allMenus.value.sanchao;
			await dealPrice(menus.value[0].id);
		} catch (error) {
			uni.showToast({
				title: '切换失败',
				icon: 'none'
			});
		}
	};

	// 价格表切换
	const getElementAttributes = async (index, id) => {
		if (selectedLabelIndex.value === index) return;
		selectedLabelIndex.value = index;
		await dealPrice(id);
	};

	// 跳转处理
	const jumpTrend = (groupId) => {
		uni.navigateTo({
			url: `/pages/price/priceTrend/index?groupId=${groupId}`
		});
	};

	// 刷新处理
	const refresh = async () => {
		try {
			uni.setStorageSync('productType', BanknoteCaregoryEnum.LOONG_2024_BANKNOTE.code);
			const res = await getLoongBanknoteEvaluateMenus(ifLogin.value, whetherAdmin.value);
			allMenus.value = res.data;
			menus.value = allMenus.value.sanchao;
			await dealPrice(menus.value[0].id);
		} catch (error) {
			uni.showToast({
				title: '刷新失败',
				icon: 'none'
			});
		} finally {
			uni.stopPullDownRefresh();
		}
	};

	// 生命周期
	onLoad(async () => {
		await refresh();
	});

	onPullDownRefresh(() => {
		refresh();
	});
</script>
<style lang="scss" scoped>
	.label-common-big {
		display: inline-flex;
		justify-content: center;
		align-items: center;
		padding: 12rpx 28rpx;
		margin-right: 20rpx;
		border-radius: 12rpx;
		white-space: nowrap;


		font-family: PingFangSC, PingFang SC;
		font-weight: 600;
		font-size: 26rpx;
		line-height: 26rpx;
		text-align: left;
		font-style: normal;
		height: 50rpx;
	}


	.container {
		width: 100vw;
		padding-top: 0;
		display: flex;
		flex-direction: column;
		background: rgba(255, 255, 255, 1);
		font-family: PingFangSC, PingFang SC;
		height: 100vh;

		.header {
			width: 100vw;
			display: flex;
			flex-direction: column;

			.tabs-big {
				width: 100vw;
				height: 176rpx;
				padding-top: 116rpx;
				background: #F5C142;
				display: flex;
				flex-grow: 0;
				flex-shrink: 0;
				align-items: center;
				justify-content: space-around;

				.text-tab {
					font-weight: 400;
					font-size: 30rpx;
					color: #656565;
					line-height: 30rpx;
					display: flex;
					flex-direction: column;
					align-items: center;
					justify-content: space-between;
					height: 46rpx;
					flex-grow: 0;
					flex-shrink: 0;

					.image-selected-heng {
						width: 52rpx;
						height: 8rpx;
						display: block;
						flex-grow: 0;
						flex-shrink: 0;
					}

				}


			}

			.tab-little {
				width: 100vw;
				display: flex;
				flex-direction: row;
				justify-content: space-around;

				.view-jiao-box {
					height: 100rpx;
					display: flex;
					flex-direction: column;
					align-items: center;
					justify-content: space-between;
					flex: 1;

					.text-tab {
						width: 100%;
						font-weight: 400;
						font-size: 30rpx;
						color: #656565;
						line-height: 30rpx;

						display: flex;
						flex-direction: column;
						align-items: center;
						justify-content: space-between;
						height: 96rpx;
						padding-bottom: 10rpx;
						padding-top: 40rpx;
						background: #F5C142;
						flex-grow: 0;
						flex-shrink: 0;

						.image-selected-heng {
							width: 52rpx;
							height: 8rpx;
							display: block;
							flex-grow: 0;
							flex-shrink: 0;
						}
					}



					.image-selected-sanjiao {
						width: 22rpx;
						height: 10rpx;
						display: block;
						flex-grow: 0;
						flex-shrink: 0;
					}
				}

			}
		}



		.middle-view {
			height: 80rpx;
			margin-top: 24rpx;
			margin-bottom: 10rpx;
			display: flex;
			flex-wrap: nowrap;
			overflow-x: auto;
			white-space: nowrap;
			padding: 10rpx;

			.label-classification {
				@extend .label-common-big;
				background: #F8F8F8;
				color: #2C2E3A;
			}

			.label-classification-selected {
				@extend .label-common-big;
				background: #FDF1DE;
				color: #B6802B;
			}
		}



		.table-container {
			flex: 1;
			display: flex;
			flex-direction: column;
			overflow: auto;
			width: 100vw;



			.tr-title {
				display: flex;
				flex-direction: row;
				height: 92rpx;

				font-weight: 400;
				font-size: 28rpx;
				color: #ABABAB;
				line-height: 28rpx;


				position: sticky;
				top: 0;
				z-index: 1;

				.th-title {
					flex: 0 0 240rpx;
					height: 92rpx;
					display: flex;
					align-items: center;
					justify-content: center;
					text-align: center;
					vertical-align: middle;
					border-right: 1rpx solid #D8D8D8;

					position: sticky;
					left: 0;
					background-color: #F8F8F8;
				}

				.th-content {
					flex: 0 0 200rpx;
					height: 92rpx;
					background-color: #F8F8F8;
					border-left: 1rpx solid #D8D8D8;
					text-align: center;
					vertical-align: middle;

					display: flex;
					align-items: center;
					justify-content: center;
				}
			}

			.view-heng-zw {
				margin-top: 92rpx;
			}



			.tr-content {
				display: flex;
				flex-direction: row;
				height: 124rpx;
				font-weight: 400;
				font-size: 28rpx;
				color: #2C2E3A;
				line-height: 28rpx;



				.td-title {
					width: 240rpx;
					height: 124rpx;
					display: flex;
					align-items: center;
					justify-content: center;
					text-align: center;
					vertical-align: middle;
					border-right: 1rpx solid #D8D8D8;

					position: sticky;
					left: 0;
				}

				.td-content {
					width: 200rpx;
					height: 124rpx;
					display: flex;
					align-items: center;
					justify-content: center;
					text-align: center;
					vertical-align: middle;
					border-left: 1rpx solid #D8D8D8;
				}
			}



			.row-white {
				background: #FFFFFF;
			}

			.row-yellow {
				background: #FEFBEB;
			}


		}






	}
</style>