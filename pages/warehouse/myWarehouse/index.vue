<template>
	<view class="normal-login-container">
		<view class="view-my">
			<image @click="clickBack" class="image-back" src="/static/images/head/back_image.png"></image>
			<text class="text-my-title">我的仓库</text>
			<view v-if="ifSpecial==1" class="view-bmd" @click="clickGoPei8t">
				<image class="image-bmd" src="/static/images/warehouse/pei_8t.png"></image>
				<text class="text-bmd">白名单</text>
			</view>
			<view class="view-tjbb" @click="jumpAdd()">
				<image class="image-tjbb" src="/static/images/warehouse/baoxiang.png"></image>
				<text class="text-tjbb">添加宝贝</text>
			</view>
		</view>

		<view class="view-page-warehouse">
			<z-paging ref="pagingWarehouse" v-model="items" @query="queryList" :fixed="false" :default-page-no="0" :empty-view-center="false">
				<template #refresher="{refresherStatus}">
					<customRefresher :status="refresherStatus" />
				</template>
				<template #loadingMoreNoMore>
					<customNomore />
				</template>
				<template #empty>
					<view class="view-empty">
						<image class="image-placeholder" src="/static/images/warehouse/placeholder_image.png" />
						<text class="text-shp">仓库里还没宝贝呢，立马上新好品吧</text>
						<label @click="jumpAdd2()" class="label-add-baby">添加宝贝</label>
					</view>
				</template>
				<view v-for="item in items" :key="item.id">
					<view v-if="[BanknoteCaregoryEnum.LOONG_2024_BANKNOTE.code,BanknoteCaregoryEnum.SNAKE_2025_BANKNOTE.code,BanknoteCaregoryEnum.LOONG_SNAKE_BANKNOTE.code].includes(item.productCategoryId)" class="loong-view">
						<view class="loong-big">
							<image class="image-loong" :src="item.imageUrls[0]"></image>
							<view class="loong-right">
								<view class="loong-text-category">{{item.productName}}</view>
								<view class="loong-text-stock">总库存:{{item.stock}}</view>
								<view class="loong-text-price">
									<text style="color: #ABABAB;">总计价格:</text>
									<text style="color: #FF5500;">¥{{item.asset}}</text>
								</view>
								<view class="view-button-box">
									<label class="loong-label" @click="clickDelete(item.id,item.productCategoryId)">删除</label>
									<label v-if="[BanknoteCaregoryEnum.LOONG_2024_BANKNOTE.code,BanknoteCaregoryEnum.SNAKE_2025_BANKNOTE.code].includes(item.productCategoryId)" class="loong-label" @click="cilckRecord(item.productCategoryId)">记录</label>
									<label class="loong-label" @click="cilckDetail(item.id,item.productCategoryId,item.productName)">详情</label>
								</view>
							</view>
						</view>
						<view class="loong-little">
							<text class="loong-type-num">类型/数量</text>
							<view class="loong-bank-big">
								<view class="view-san">
									<label class="label-san-name" @click="cilckNumberDetail('1',item.id,'',item.productCategoryId,'',item.productName)">{{item.jsonObject.san.name}}</label>
									<view class="view-little-num-image" @click="check('1',item)">
										<text class="text-san-num" :style="{ color: item.crownType=='1'?'#B6802B':'#ABABAB' }">x{{item.jsonObject.san.allCount}}</text>
										<image class="image-san-driect" :src="item.crownType=='1'?'/static/images/warehouse/type_number_open.png':'/static/images/warehouse/type_number_close.png'"></image>
									</view>
									<image v-if="item.crownType=='1'" class="image-driect" src="/static/images/warehouse/direct.png"></image>
								</view>
								<view class="view-san">
									<label class="label-san-name" @click="cilckNumberDetail('2',item.id,'',item.productCategoryId,'',item.productName)">{{item.jsonObject.shi.name}}</label>
									<view class="view-little-num-image" @click="check('2',item)">
										<text class="text-san-num" :style="{ color: item.crownType=='2'?'#B6802B':'#ABABAB' }">x{{item.jsonObject.shi.allCount}}</text>
										<image class="image-san-driect" :src="item.crownType=='2'?'/static/images/warehouse/type_number_open.png':'/static/images/warehouse/type_number_close.png'">
										</image>
									</view>
									<image v-if="item.crownType=='2'" class="image-driect" src="/static/images/warehouse/direct.png"></image>
								</view>
								<view class="view-san">
									<label class="label-san-name" @click="cilckNumberDetail('3',item.id,'',item.productCategoryId,'',item.productName)">{{item.jsonObject.bai.name}}</label>
									<view class="view-little-num-image" @click="check('3',item)">
										<text class="text-san-num" :style="{ color: item.crownType=='3'?'#B6802B':'#ABABAB' }">x{{item.jsonObject.bai.allCount}}</text>
										<image class="image-san-driect" :src="item.crownType=='3'?'/static/images/warehouse/type_number_open.png':'/static/images/warehouse/type_number_close.png'">
										</image>
									</view>
									<image v-if="item.crownType=='3'" class="image-driect" src="/static/images/warehouse/direct.png"></image>
								</view>
							</view>

							<view class="loong-bank-little">
								<label v-for="litleItem in (item.tagLittleList)" :key="litleItem.id" class="label-tag" @click="cilckNumberDetail(item.crownType,item.id,litleItem.id,item.productCategoryId,litleItem.name,item.productName)">
									<text class="text-tag-name">{{litleItem.name}}</text>
									<text class="text-tag-num">x{{litleItem.count}}</text>
								</label>
							</view>
						</view>
					</view>
				</view>
			</z-paging>
		</view>

		<view>
			<uni-popup ref="popup" type="bottom" :safeArea="false">
				<view class="view-popup">
					<view class="popup-header">
						<text class="text-title">删除</text>
						<image @click="closePopup" class="image-cha" src="/static/images/head/close_grey.png"></image>
					</view>
					<text class="text-tishi">选择删除模式</text>
					<view class="popup-content">
						<image class="image-cha" @click="clickText" src="/static/images/warehouse/text_delete.png">
						</image>
						<image class="image-cha" @click="clickPhoto" src="/static/images/warehouse/photo_delete.png">
						</image>
					</view>
				</view>
			</uni-popup>
		</view>

		<view>
			<uni-popup ref="popupPeihao" type="center">
				<view class="view-popup-peihao view-popup-peihao_pt">
					<view class="view-ph-list-box">
						<view class="view-ph-list" v-for="item in matchSuccessList">
							<text class="text-aa">{{item.type=='2'?'标十':'标百'}}</text>
							<text class="text-bb">{{item.firstNumber}}…{{item.lastNumber}}</text>
						</view>
					</view>
					<view class="view-button" @click="jumpRecordetail"></view>
				</view>
				<image class="image-guanbi" @click="clickClosePeihao" src="/static/images/first/guanbi_white.png">
				</image>
			</uni-popup>
		</view>

		<view>
			<uni-popup ref="popupPeihao100" type="center">
				<view class="view-popup-peihao view-popup-peihao_100">
					<view class="view-ph-list-box">
						<view class="view-ph-list" v-for="item in tag100AddedList">
							<text class="text-aa">{{item.type=='2'?'标十':'标百'}}</text>
							<text class="text-bb">{{item.firstNumber}}…{{item.lastNumber}}</text>
						</view>
					</view>
					<view class="view-button" @click="jumpRecordetail"></view>
				</view>
				<image class="image-guanbi" @click="clickClosePeihao100" src="/static/images/first/guanbi_white.png">
				</image>
			</uni-popup>
		</view>
		<view>
			<uni-popup ref="popupPeihaoSelf8t" type="center">
				<view class="view-popup-peihao view-popup-peihao_8t_self">
					<view class="view-ph-list-box" style="margin-left: 68rpx; margin-top: 430rpx;">
						<view class="view-ph-list" v-for="item in tail8SameSelfList">
							<text class="text-aa">散钞</text>
							<text class="text-bb">{{item.firstNumber}}</text>
						</view>
					</view>
					<view class="view-button" style="margin-left: 68rpx;" @click="clickClosePeihaoSelf8t"></view>
				</view>
				<image class="image-guanbi" style="margin-left: 280rpx;" @click="clickClosePeihaoSelf8t" src="/static/images/first/guanbi_white.png">
				</image>
			</uni-popup>
		</view>
		<Pei8Tong v-if="popupPeihao8t" @close="clickClosePeihao8t" :tail8SameList="tail8SameList" :productName="productName" :productCategoryId="productCategoryId" />
		<AddBaby v-if="showAddBabyPop" @close="clickCloseAddBabyPop" />
		<view>
			<uni-popup ref="popXuanRuku" type="right" mask-background-color="rgba(248, 248, 248, 0)">
				<view class="pop-chaxun">
					<image class="image-heijian" src="/static/images/warehouse/numberDetail/white_jian.png"></image>
					<view class="view-box">
						<view class="text-xuanze-zi" @click="jumpAddIamge">
							<image class="image-qian1" src="/static/images/warehouse/addWarehouseExcel/photo_import.png"></image>
							拍照录入
						</view>
						<view class="text-xuanze-zi" @click="jumpAddExcel">
							<image class="image-qian2" src="/static/images/warehouse/addWarehouseExcel/excel_import.png"></image>表格录入
						</view>
					</view>
				</view>
			</uni-popup>
		</view>
	</view>
</template>

<script setup>
	import store from '@/store';
	import customRefresher from '@/components/custom-refresher/custom-refresher.vue';
	import customNomore from '@/components/custom-nomore/custom-nomore.vue';
	import { warehouseStatistic } from '@/api/product/productTemp.js';
	import { ref, computed, onMounted } from "vue";
	import { onLoad, onShow, onUnload } from "@dcloudio/uni-app";
	import { BanknoteCaregoryEnum } from '@/enum/BanknoteCaregoryEnum.js';
	import Pei8Tong from '@/components/pei8Tong/Pei8Tong.vue';
	import AddBaby from '@/components/addBaby/AddBaby.vue';

	//常规参数
	const ifSpecial = computed(() => store.state.user.ifSpecial);

	const isRuku = ref(0);
	const popup = ref(null);
	const popupPeihao = ref(null);
	const popupPeihao100 = ref(null);
	const popupPeihao8t = ref(false);
	const popupPeihaoSelf8t = ref(null);
	const popXuanRuku = ref(null);
	const showAddBabyPop = ref(false);

	const matchSuccessList = ref([]);
	const tag100AddedList = ref([]);
	const tail8SameList = ref([]);
	const tail8SameSelfList = ref([]);
	const recordDetailId = ref('');
	const productName = ref('');

	//分页相关参数
	const items = ref([]);
	const pagingWarehouse = ref(null);

	const productCategoryId = ref('');
	const productTempId = ref('');

	const queryList = async (pageNo, pageSize) => {
		try {
			const res = await warehouseStatistic();
			if (res.code == 200) {
				if (!res.data.every(item => item === null)) {
					const newItems = res.data.filter(item => item !== null);
					newItems.forEach(item => {
						item.crownType = '1';
						item.tagLittleList = item.jsonObject.san.countList;
					});
					pagingWarehouse.value.completeByNoMore(newItems, true);
				} else {
					// 处理所有数据都为null的情况
					pagingWarehouse.value.completeByNoMore([], true);
				}
			} else {
				pagingWarehouse.value.complete([]);
			}
		} catch (error) {
			console.error('查询仓库统计失败:', error);
			pagingWarehouse.value.complete([]);
		}
	};

	const clickBack = () => {
		uni.navigateBack({
			delta: 1
		})
	}

	const check = (type, item) => {
		if (item.crownType == type) return
		item.crownType = type;
		if (type == '1') {
			item.tagLittleList = item.jsonObject.san.countList;
		} else if (type == '2') {
			item.tagLittleList = item.jsonObject.shi.countList;
		} else if (type == '3') {
			item.tagLittleList = item.jsonObject.bai.countList;
		} else {

		}
	};

	const jumpAdd = () => {
		popXuanRuku.value.open();
	};
	const jumpAdd2 = () => {
		showAddBabyPop.value = true;
	};
	const clickCloseAddBabyPop = () => {
		showAddBabyPop.value = false;
	};
	const jumpAddIamge = () => {
		popXuanRuku.value.close();
		uni.navigateTo({
			url: '/pages/warehouse/addWarehouse/index'
		});
	};
	const jumpAddExcel = () => {
		popXuanRuku.value.close();
		uni.navigateTo({
			url: '/pages/warehouse/addWarehouseExcel/addExcel'
		});
	};
	const clickGoPei8t = () => {
		uni.navigateTo({
			url: '/pages/warehouse/addWarehouse/queryNumber'
		});
	};
	const clickText = () => {
		uni.showTabBar();
		popup.value.close();
		uni.navigateTo({
			url: `/pages/warehouse/deleteText/index?productCategoryId=${productCategoryId.value}&productTempId=${productTempId.value}`
		});
	};
	const clickPhoto = () => {
		uni.showTabBar();
		popup.value.close();
		uni.navigateTo({
			url: '/pages/warehouse/deletePhoto/index?productCategoryId=' + productCategoryId.value +
				'&productTempId=' + productTempId.value
		});
	};
	const cilckRecord = (productCategoryIdCan) => {
		productCategoryId.value = productCategoryIdCan;
		// uni.setStorageSync('productType', productCategoryId.value);
		uni.navigateTo({
			url: '/pages/warehouse/record/index?productCategoryId=' + productCategoryId.value
		});
	};
	const cilckDetail = (id, productCategoryIdCan, productName) => {
		productCategoryId.value = productCategoryIdCan;
		// uni.setStorageSync('productType', productCategoryId.value);
		uni.navigateTo({
			url: '/pages/warehouse/numberDefaultDetail/index?productTempId=' + id +
				'&productCategoryId=' + productCategoryId.value + '&productName=' + productName
		});
	};
	const cilckNumberDetail = (crownType, id, tagId, productCategoryIdCan, tagNames, productName) => {
		productCategoryId.value = productCategoryIdCan;
		// uni.setStorageSync('productType', productCategoryId.value);
		const tagIds = [];
		if (tagId) {
			tagIds.push(tagId);
		}
		let tagIdsStr = encodeURIComponent(JSON.stringify(tagIds))
		if (crownType == '1') {
			uni.navigateTo({
				url: '/pages/warehouse/findLooseNumberDetail/index?productTempId=' + id + '&crownType=' +
					crownType + '&fuzzyStr=' + '&tagIds=' + tagIdsStr + '&productCategoryId=' +
					productCategoryId.value + '&tagNames=' + tagNames + '&productName=' + productName
			});
		} else {
			uni.navigateTo({
				url: '/pages/warehouse/findNumberDetail/index?productTempId=' + id + '&crownType=' +
					crownType + '&fuzzyStr=' + '' + '&tagIds=' + tagIdsStr + '&productCategoryId=' +
					productCategoryId.value + '&tagNames=' + tagNames + '&productName=' + productName
			});
		}
	};

	const jumpRecordetail = () => {
		uni.navigateTo({
			url: `/pages/warehouse/recordDetail/index?id=${recordDetailId.value}&opType=0&productCategoryId=${productCategoryId.value}`
		});
	};

	const clickDelete = (productTempIdCan, productCategoryIdCan) => {
		productCategoryId.value = productCategoryIdCan;
		productTempId.value = productTempIdCan;
		// uni.setStorageSync('productType', productCategoryId.value);
		popup.value.open();
	};
	const closePopup = () => {
		popup.value.close()
	}
	const clickClosePeihao = () => {
		popupPeihao.value.close()
	}
	const clickClosePeihao100 = () => {
		popupPeihao100.value.close()
	}
	const clickClosePeihao8t = () => {
		uni.showTabBar();
		popupPeihao8t.value = false

	}
	const clickClosePeihaoSelf8t = () => {
		popupPeihaoSelf8t.value.close()
	}

	const reloadMyWarehouse = (options) => {
		// console.log('页面刷新000')
		// console.log("options: " + JSON.stringify(options));
		pagingWarehouse.value.reload();

		recordDetailId.value = options.recordDetailId || '';
		productCategoryId.value = options.productCategoryId || '';
		productName.value = options.productName || '';
		matchSuccessList.value = options.matchSuccessList ? JSON.parse(decodeURIComponent(options.matchSuccessList)) : [];
		tag100AddedList.value = options.tag100AddedList ? JSON.parse(decodeURIComponent(options.tag100AddedList)) : [];
		tail8SameList.value = options.tail8SameList ? JSON.parse(decodeURIComponent(options.tail8SameList)) : [];
		tail8SameSelfList.value = options.tail8SameSelfList ? JSON.parse(decodeURIComponent(options.tail8SameSelfList)) : [];

		// console.log("tail8SameList.value: " + JSON.stringify(tail8SameList.value));
		let msg = options.msg || '';
		if (tail8SameList.value.length > 0) {
			popupPeihao8t.value = true;
		} else if (tag100AddedList.value.length > 0) {
			popupPeihao100.value.open();
		} else if (matchSuccessList.value.length > 0) {
			popupPeihao.value.open();
		} else if (tail8SameSelfList.value.length > 0) {
			popupPeihaoSelf8t.value.open();
		} else if (msg) {
			uni.showToast({
				title: msg,
				icon: 'none'
			})
		} else {}
	}


	onLoad(() => {
		uni.$on('reloadMyWarehouse', reloadMyWarehouse);
	});

	onUnload(() => {
		uni.$off('reloadMyWarehouse', reloadMyWarehouse)
	})
</script>

<style lang="scss" scoped>
	.normal-login-container {
		width: 750rpx;
		height: 100vh;
		margin-left: calc((100vw - 750rpx)/2);
		display: flex;
		flex-direction: column;
		align-items: center;
		font-family: PingFangSC, PingFang SC;


		.view-my {
			width: 750rpx;
			height: 226rpx;
			background: linear-gradient(217deg, #F1FCFF 0%, #FCEFD3 100%);
			background-image: url('/static/images/warehouse/head_image.png');
			background-size: cover;
			position: relative;
			z-index: 1;

			.image-back {
				width: 48rpx;
				height: 48rpx;
				position: absolute;
				left: 16rpx;
				top: 118rpx;
			}

			.text-my-title {
				display: inline-block;
				padding: 0;
				height: 34rpx;
				font-weight: 500;
				font-size: 34rpx;
				color: #2C2E3A;
				line-height: 34rpx;
				position: absolute;
				top: 126rpx;
				left: 300rpx;
			}

			.view-bmd {
				position: absolute;
				top: 98rpx;
				right: 176rpx;
				display: flex;
				flex-direction: column;
				align-items: center;

				.image-bmd {
					width: 84rpx;
					height: 58rpx;
					flex-grow: 0;
					flex-shrink: 0;
				}

				.text-bmd {
					font-weight: 600;
					font-size: 24rpx;
					color: #BF7D2B;
					line-height: 24rpx;
					margin-top: 8rpx;
				}
			}

			.view-tjbb {
				position: absolute;
				top: 78rpx;
				right: 46rpx;
				display: flex;
				flex-direction: column;
				align-items: center;

				.image-tjbb {
					width: 92rpx;
					height: 80rpx;
					flex-grow: 0;
					flex-shrink: 0;
				}

				.text-tjbb {
					font-weight: 600;
					font-size: 24rpx;
					color: #BF7D2B;
					line-height: 24rpx;
					margin-top: 6rpx;
				}
			}

		}




		.view-page-warehouse {
			flex: 1;
			display: flex;
			flex-direction: column;
			align-items: center;
			width: 750rpx;
			overflow-y: hidden;
			margin-top: -22rpx;
			border-radius: 24rpx 24rpx 0rpx 0rpx;
			padding-top: 22rpx;
			z-index: 99;
			background: #F8F8F8;
			// border: 1rpx solid;
		}

		.view-empty {
			display: flex;
			flex-direction: column;
			align-items: center;
			margin-top: 84rpx;

			.image-placeholder {
				width: 268rpx;
				height: 218rpx;
			}

			.text-shp {
				width: 448rpx;
				height: 28rpx;
				font-weight: 400;
				font-size: 28rpx;
				color: #2C2E3A;
				line-height: 28rpx;
				text-align: center;
				font-style: normal;
				margin-top: 6rpx;
			}

			.label-add-baby {
				width: 296rpx;
				height: 76rpx;
				background: #FFC400;
				border-radius: 40rpx;
				margin-top: 80rpx;
				display: flex;
				justify-content: center;
				align-items: center;
				font-weight: 600;
				font-size: 30rpx;
				color: #FFFFFF;
				line-height: 30rpx;
				text-align: center;
				font-style: normal;
			}
		}


		.loong-view {
			width: 694rpx;
			margin-left: 28rpx;
			margin-bottom: 30rpx;

			.loong-big {
				width: 694rpx;
				height: 284rpx;
				background: #FFFFFF;
				box-shadow: 0rpx 6rpx 8rpx 0rpx rgba(44, 46, 58, 0.05);
				border-radius: 12rpx;
				display: flex;
				flex-direction: row;

				.image-loong {
					width: 160rpx;
					height: 160rpx;
					border-radius: 12rpx;
					margin-left: 20rpx;
					margin-top: 32rpx;
				}

				.loong-right {
					margin-left: 16rpx;
					margin-top: 32rpx;
					width: 500rpx;

					.loong-text-category {
						font-weight: 600;
						font-size: 30rpx;
						color: #2C2E3A;
						line-height: 30rpx;
					}

					.loong-text-stock {
						margin-top: 20rpx;
						font-weight: 400;
						font-size: 24rpx;
						color: #C46200;
						line-height: 24rpx;
					}

					.loong-text-price {
						margin-top: 36rpx;
						font-weight: 400;
						font-size: 24rpx;
						line-height: 28rpx;
					}

					.view-button-box {
						margin-top: 34rpx;
						display: flex;
						flex-direction: row;
						justify-content: flex-end;
						font-weight: 400;
						font-size: 28rpx;
						color: #2C2E3A;
						line-height: 28rpx;

						.loong-label {
							width: 112rpx;
							height: 56rpx;
							border-radius: 12rpx;
							border: 2rpx solid #D8D8D8;
							display: flex;
							justify-content: center;
							align-items: center;
							margin-left: 20rpx;
							margin-right: 20rpx;
						}
					}
				}
			}

			.loong-little {
				width: 662rpx;
				margin-left: 16rpx;
				background: #FFFFFF;
				box-shadow: 0rpx 0rpx 8rpx 0rpx rgba(44, 46, 59, 0.05);
				border-radius: 0rpx 0rpx 12rpx 12rpx;
				padding-bottom: 30rpx;
				padding-left: 24rpx;

				.loong-type-num {
					display: inline-block;
					margin-top: 24rpx;
					margin-bottom: 16rpx;
					height: 24rpx;
					font-weight: 400;
					font-size: 24rpx;
					color: #ABABAB;
					line-height: 24rpx;
					text-align: left;
					font-style: normal;
				}

				.loong-bank-big {
					width: 614rpx;
					height: 102rpx;
					display: flex;
					flex-direction: row;
					justify-content: space-between;

					.view-san {
						width: 188rpx;
						display: flex;
						flex-direction: column;
						align-items: center;

						.label-san-name {
							width: 188rpx;
							height: 50rpx;
							flex-grow: 0;
							flex-shrink: 0;
							background: #F8F8F8;
							border-radius: 12rpx;
							display: inline-flex;
							justify-content: center;
							align-items: center;
							font-weight: 400;
							font-size: 26rpx;
							color: #2C2E3A;
							line-height: 26rpx;
							font-style: normal;
						}

						.view-little-num-image {
							margin-top: 10rpx;
							display: flex;
							justify-content: center;
							align-items: center;
							width: 188rpx;

							.text-san-num {
								height: 24rpx;
								font-weight: 500;
								font-size: 24rpx;
								line-height: 24rpx;
								text-align: left;
								font-style: normal;
							}

							.image-san-driect {
								width: 14rpx;
								height: 10rpx;
								margin-left: 8rpx;
							}
						}

						.image-driect {
							width: 38rpx;
							height: 16rpx;
							display: block;
						}
					}
				}



				.loong-bank-little {
					width: 614rpx;
					background-color: rgba(200, 136, 46, 0.1);

					display: flex;
					flex-wrap: wrap;
					/* 如果 label 太多，自动换行 */
					justify-content: space-between;
					/* 让 label 之间均匀分布 */
					padding: 10rpx;
					margin-top: -3rpx;

					.label-tag {
						// width: 172rpx;
						height: 50rpx;
						background: #FFFFFF;
						border-radius: 12rpx;
						margin: 10rpx;
						display: inline-block;
						/* 保证 label 是内联块级元素 */
						margin-bottom: 10rpx;
						/* 控制上下间距 */
						padding: 12rpx 28rpx;
						// text-align: center;
						display: flex;
						align-items: center;

						.text-tag-name {
							font-weight: 400;
							font-size: 26rpx;
							color: #C8882F;
							line-height: 26rpx;
							text-align: left;
							font-style: normal;
						}

						.text-tag-num {
							font-weight: 400;
							font-size: 26rpx;
							color: #ABABAB;
							line-height: 26rpx;
							text-align: left;
							font-style: normal;
						}
					}

				}
			}
		}

		.view-popup {
			width: 750rpx;
			height: 574rpx;
			background: #F8F8F8;
			border-radius: 20rpx 20rpx 0rpx 0rpx;
			display: flex;
			flex-direction: column;

			.popup-header {
				display: flex;
				align-items: center;
				margin-top: 34rpx;
				margin-left: 348rpx;

				.text-title {
					font-weight: 600;
					font-size: 28rpx;
					color: #656565;
					line-height: 28rpx;
					text-align: left;
					font-style: normal;
				}

				.image-cha {
					width: 34rpx;
					height: 34rpx;
					margin-left: 270rpx;
				}
			}

			.text-tishi {
				display: block;
				margin-top: 34rpx;
				margin-left: 28rpx;
				font-weight: 600;
				font-size: 28rpx;
				color: #ABABAB;
				line-height: 28rpx;
				text-align: left;
				font-style: normal;
			}

			.popup-content {
				display: flex;
				flex-direction: row;
				margin-top: 30rpx;

				.image-cha {
					display: block;
					width: 336rpx;
					height: 276rpx;
					margin-left: 25rpx;
				}
			}


		}



		.view-popup-peihao_pt {
			background: url('/static/images/warehouse/addWarehouse/peihao_pop.png');
			width: 712rpx;
			height: 754rpx;
		}

		.view-popup-peihao_100 {
			background: url('/static/images/warehouse/addWarehouse/peihao_pop_100.png');
			width: 712rpx;
			height: 754rpx;
		}

		.view-popup-peihao_8t_self {
			background: url('/static/images/warehouse/addWarehouse/peihao_pop_mixed_self.png');
			width: 640rpx;
			height: 832rpx;
		}

		.view-popup-peihao {

			// border: 1rpx solid;

			background-repeat: no-repeat;
			background-size: cover;
			display: flex;
			flex-direction: column;

			.view-ph-list-box {
				// border: 1rpx solid;
				margin-left: 100rpx;
				margin-top: 350rpx;
				width: 500rpx;
				height: 256rpx;
				overflow-y: scroll;

				.view-ph-list {
					width: 500rpx;
					height: 40rpx;
					display: flex;
					align-items: center;
					// justify-content: center;
					padding-left: 25rpx;
					margin-top: 20rpx;
					overflow-y: scroll;

					.text-aa {
						background: rgba(196, 98, 0, 0.12);
						border-radius: 8rpx;
						padding: 8rpx 16rpx;

						font-weight: 600;
						font-size: 24rpx;
						color: #C46200;
						line-height: 24rpx;
					}

					.text-bb {
						font-weight: 400;
						font-size: 28rpx;
						color: #2C2E3A;
						line-height: 40rpx;
						margin-left: 10rpx;
					}

				}

			}

			.view-button {
				margin-left: 100rpx;
				width: 500rpx;
				height: 145rpx;
				// border: 1rpx solid;
			}
		}

		.image-guanbi {
			width: 56rpx;
			height: 56rpx;
			margin-top: 60rpx;
			margin-left: 330rpx;
		}

		.pop-chaxun {
			width: 232rpx;
			display: flex;
			flex-direction: column;

			margin-right: 30rpx;
			margin-top: 190rpx;

			.view-box {
				background: #F8F8F8;
				box-shadow: 0rpx 10rpx 16rpx 0rpx rgba(44, 46, 59, 0.16);
				border-radius: 8rpx;
				display: flex;
				flex-direction: column;
				padding-top: 5rpx;
				padding-bottom: 5rpx;
				margin-top: -2rpx;
				// border: 1rpx solid;

			}

			.image-heijian {
				width: 20rpx;
				height: 14rpx;
				margin-left: 180rpx;
			}

			.text-xuanze-zi {
				font-weight: 400;
				font-size: 28rpx;
				color: #2C2E3A;
				line-height: 28rpx;
				height: 76rpx;
				// padding-left: 28rpx;
				display: flex;
				align-items: center;
				justify-content: center;

				// 点击时的样式
				&:active {
					background: #EEEEEE;
				}

				.image-qian1 {
					width: 28rpx;
					height: 28rpx;
					margin-right: 14rpx;
				}

				.image-qian2 {
					width: 26rpx;
					height: 30rpx;
					margin-right: 18rpx;
				}
			}
		}

	}
</style>