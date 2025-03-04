<template>
	<view class="container-out">
		<view class="container">
			<view class="header">
				<view class="tabs-big">
					<label class="text-tab" @click="clickBigTab(BanknoteCaregoryEnum.LOONG_2024_BANKNOTE.code,1)">龙钞</label>
					<label class="text-tab" @click="clickBigTab(BanknoteCaregoryEnum.SNAKE_2025_BANKNOTE.code,2)">蛇钞</label>
					<image class="image-selected-heng" :style="{marginLeft: bigLeft}" src="/static/images/price/selected_heng.png"></image>
				</view>
				<view class="tabs">
					<label class="text-tab" @click="clickTab(1)">散钞</label>
					<label class="text-tab" @click="clickTab(2)">标十</label>
					<label class="text-tab" @click="clickTab(3)">标百</label>
					<image class="image-selected-heng" :style="{marginLeft: hengLeft}" src="/static/images/price/selected_heng.png"></image>
				</view>
			</view>
			<image class="image-selected-sanjiao" :style="{marginLeft: sanjiaoLeft}" src="/static/images/price/selected_sanjiao.png"></image>
			<view class="middle-view">
				<label :class="selectedLabelIndex === index ? 'label-classification-selected' : 'label-classification'" @click="getElementAttributes(index,item.id)" v-for="(item, index) in menus" :key="index">
					{{ item.name }}
				</label>
			</view>

			<view class="table-container" :style="{width: 750+'rpx'}">
				<!-- 表头行 -->
				<view class="tr-title" :style="{width: bigWidth+'rpx'}">
					<view class="th-title">名称/价格</view>
					<view class="th-content" v-for="(row, index) in rowHeaderList" :key="index">{{row}}</view>

				</view>
				<!-- 表格数据行 -->
				<!-- <view class="view-heng-zw"></view> -->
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
			<sliderQRcode />
		</view>
	</view>
</template>
<script setup>
	import { ref, computed } from 'vue';
	import { onLoad, onShow } from "@dcloudio/uni-app";
	import { getLoongBanknoteEvaluateMenus, getLoongBanknoteTagGroups } from '@/api/product/select.js';
	import { BanknoteCaregoryEnum } from '@/enum/BanknoteCaregoryEnum.js';
	import store from '@/store';
	const whetherAdmin = computed(() => store.state.user.whetherAdmin);
	const ifLogin = computed(() => store.state.user.ifLogin);


	const hengLeft = ref('100rpx');
	const sanjiaoLeft = ref('110rpx');
	const bigLeft = ref('195rpx');
	const containerHeight = ref(null);
	const allMenus = ref();
	const menus = ref([]);
	const selectedLabelIndex = ref(0);
	const selectedTabIndex = ref(1);
	const selectedBigTabIndex = ref(1);

	const rowHeaderList = ref([]);
	// const columnHeaderList = ref([]);
	const rowList = ref([]);

	const bigWidth = ref(0);

	//切换tab页
	const clickTab = (type) => {
		if (selectedTabIndex.value == type) {
			return;
		}
		if (type == 1) {
			hengLeft.value = '100rpx';
			sanjiaoLeft.value = '110rpx';
			menus.value = allMenus.value.sanchao;
		} else if (type == 2) {
			hengLeft.value = '350rpx';
			sanjiaoLeft.value = '360rpx';
			menus.value = allMenus.value.biaoshi;
		} else if (type == 3) {
			hengLeft.value = '600rpx';
			sanjiaoLeft.value = '610rpx';
			menus.value = allMenus.value.biaobai;
		} else {

		}
		selectedTabIndex.value = type;
		selectedLabelIndex.value = 0;
		dealPrice(menus.value[0].id);
	};

	const clickBigTab = (type, index) => {
		if (selectedBigTabIndex.value == index) {
			return;
		}
		if (index == 1) {
			bigLeft.value = '195rpx';
		} else if (index == 2) {
			bigLeft.value = '445rpx';
		} else {}
		uni.setStorageSync('productType', type);
		selectedBigTabIndex.value = index;

		hengLeft.value = '100rpx';
		sanjiaoLeft.value = '110rpx';
		selectedTabIndex.value = 0;
		selectedLabelIndex.value = 0;

		getLoongBanknoteEvaluateMenus(ifLogin.value, whetherAdmin.value).then(res => {
			// console.log('res:' + JSON.stringify(res));
			allMenus.value = res.data;
			menus.value = allMenus.value.sanchao;
			dealPrice(menus.value[0].id);
		})
	};

	//切换价格表
	const getElementAttributes = (index, id) => {
		if (selectedLabelIndex.value == index) {
			return;
		}
		selectedLabelIndex.value = index;
		dealPrice(id);
	};

	const clickBack = () => {
		uni.navigateBack({
			delta: 1
		});
	};
	const jumpTrend = (groupId) => {
		uni.navigateTo({
			url: '/pages/price/priceTrend/index?groupId=' + groupId
		})
	};

	const setActiveTab = (tab) => {
		activeTab.value = tab;
	};

	const setSubTab = (subTab) => {
		selectedSubTab.value = subTab;
	};

	const dealPrice = (evaluateMenuId) => {
		uni.showLoading({
			title: '加载中'
		});
		getLoongBanknoteTagGroups(evaluateMenuId, ifLogin.value).then(res => {
			// console.log('res:' + JSON.stringify(res))
			rowHeaderList.value = [];
			let priceList = res.data;
			priceList[0].secondTagList.forEach(priceVo => {
				rowHeaderList.value.push(priceVo.name);
				// console.log(priceVo.id+':'+priceVo.name)
			});
			rowList.value = [];
			// columnHeaderList.value = [];
			priceList.forEach(priceVo => {
				// columnHeaderList.value.push(priceVo.name);
				let columnName = priceVo.name;
				// console.log(priceVo.id+'--shu:--'+priceVo.name)
				let prices = [];
				priceVo.secondTagList.forEach(temp => {
					// console.log(temp.id+'--heng:--'+temp.name)
					let obj = {
						id: temp.loongBanknoteTagGroupVo.id,
						price: temp.loongBanknoteTagGroupVo.price
					}
					prices.push(obj);
				})
				rowList.value.push({
					prices: prices,
					columnName: columnName
				});

			});

			bigWidth.value = 240 + rowHeaderList.value.length * 200;
			// console.log('bigWidth.value:' + bigWidth.value);
			// console.log('rowHeaderList.value:' + JSON.stringify(rowHeaderList.value));
		}).finally(() => {
			uni.hideLoading();
		})

	}

	onLoad(() => {
		uni.setStorageSync('productType', BanknoteCaregoryEnum.LOONG_2024_BANKNOTE.code);
		getLoongBanknoteEvaluateMenus(ifLogin.value, whetherAdmin.value).then(res => {
			// console.log('res:' + JSON.stringify(res));
			allMenus.value = res.data;
			menus.value = allMenus.value.sanchao;
			dealPrice(menus.value[0].id);
		})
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

	.container-out {
		width: 100vw;
		height: 100vh;
		position: relative;
		background: #FFFFFF;
		display: flex;
		justify-content: center;
	}

	.container {
		width: 750rpx;
		padding-top: 0;
		display: flex;
		flex-direction: column;
		background: rgba(255, 255, 255, 1);
		font-family: PingFangSC, PingFang SC;
		height: 100vh;

		.header {
			width: 750rpx;
			height: 280rpx;
			background: #F5C142;

			.tabs-big {
				width: 750rpx;
				height: 60rpx;
				margin-top: 116rpx;
				// border: 1rpx solid;

				.text-tab {
					font-family: PingFangSC, PingFang SC;
					font-weight: 400;
					font-size: 30rpx;
					color: #656565;
					line-height: 30rpx;
					text-align: center;
					font-style: normal;
					margin-left: 190rpx;
					// margin-right: 60rpx;
				}

				.image-selected-heng {
					width: 52rpx;
					height: 8rpx;
					display: block;
					margin-top: 8rpx;
				}
			}

			.tabs {
				width: 750rpx;
				height: 60rpx;
				margin-top: 40rpx;
				// border: 1rpx solid;

				.text-tab {
					font-family: PingFangSC, PingFang SC;
					font-weight: 400;
					font-size: 30rpx;
					color: #656565;
					line-height: 30rpx;
					text-align: center;
					font-style: normal;
					margin-left: 94rpx;
					margin-right: 94rpx;
				}

				.image-selected-heng {
					width: 52rpx;
					height: 8rpx;
					display: block;
					margin-top: 8rpx;
				}
			}
		}

		.image-selected-sanjiao {
			width: 22rpx;
			height: 10rpx;
		}

		.middle-view {
			height: 80rpx;
			// border-style: dotted;
			margin-top: 24rpx;
			margin-bottom: 10rpx;
			display: flex;
			flex-wrap: nowrap;
			overflow-x: auto;
			white-space: nowrap;
			padding: 10rpx;
			// margin-left: 24rpx;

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



			.tr-title {
				display: flex;
				flex-direction: row;
				height: 92rpx;

				font-family: PingFangSC, PingFang SC;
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
				// border: 1rpx solid black;
				font-family: PingFangSC, PingFang SC;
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
					// background-color: aquamarine;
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