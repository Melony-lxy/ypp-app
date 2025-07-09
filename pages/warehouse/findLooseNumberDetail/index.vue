<template>
	<view class="container">
		<view class="header">
			<view class="header-little">
				<image @click="clickBack" class="back-button" src="/static/images/head/back_image.png"></image>
				<text class="title-xq">{{productName}}</text>
				<label @click="clickEdit" class="label-glhm">{{ifEdit?'退出管理':'管理'}}</label>
			</view>
			<view class="all-jieshao">
				<text class="text-ck">仓库内散钞</text>
				<view class="view-tag-tiojian" v-if="headTagStr">
					<text class="text-tag-tioajian">{{headTagStr}}</text>
				</view>
				<text class="text-sbd">识别到{{headShuliang}}</text>
				<view>
					<text class="text-jg-mz">散钞总计：</text>
					<text class="text-jg-sz" style="font-size: 25rpx;">¥</text>
					<text class="text-jg-sz">{{headPrice}}</text>
				</view>
			</view>
		</view>
		<view class="view-no-baby" v-if="ifFirst">
			<image class="image-placeholder" src="../../../static/images/warehouse/placeholder_image.png">
			</image>
			<text class="text-shp">未查找到符合条件的号码，请先添加宝贝吧～</text>
			<label @click="jumpAdd2()" class="label-add-baby">添加宝贝</label>
		</view>
		<view class="view-page-loose" v-show="!ifFirst">
			<z-paging ref="pagingLoose" v-model="banknoteNumberGroupVoList" @query="queryList" :fixed="false" :default-page-no="0" :default-page-size="10" @onRefresh="refereshMethod">
				<template #refresher="{refresherStatus}">
					<customRefresher :status="refresherStatus" />
				</template>
				<template #loadingMoreNoMore>
					<customNomore />
				</template>
				<view class="foot1" v-if="!ifEdit">
					<view v-for="(shi,indexShi) in banknoteNumberGroupVoList" :key="indexShi">
						<view class="view-shi-box" :class="shi.ifContainGhpp?'view-shi-box2':'view-shi-box1'">
							<view class="view-shi" @click="jumpDetailPop('2',shi.firstNumber,shi.lastNumber,shi.ifGhpp,shi.ifHhpp,shi.ifBeizhu)">
								<image v-if="shi.ifContainGhpp" class="image-ghpp" src="/static/images/warehouse/numberDetail/gh-to-pp.png" />
								<text class="text-shi-name">{{shi.firstNumber}}</text>
								<view class="view-select-box">
									<view class="view-select-quan"></view>
									<text class="text-select">{{shi.selectCount}}张</text>
								</view>
							</view>
							<scroll-view class="view-ge-scroll-view" scroll-x="true" scroll-y="false">
								<view class="view-ge">
									<view class="view-ge-box" v-for="(ge,indexGe) in shi.numberList">
										<view @click="jumpDetailPop('1',ge.number,'',ge.ifGhpp,ge.ifHhpp,ge.ifBeizhu)" class="view-text-margin" :class="ge.viewTextMargin">
											<text class="text-ge" :class="ge.textGe">{{ge.twoLast}}</text>
											<!-- <text v-if="ge.ifGhpp" class="view-xhd">•</text> -->
											<text v-if="ge.ifGhpp" class="view-xhd" style="color: #FFC400;">•</text>
											<text v-if="ge.ifHhpp" class="view-xhd" style="color: #FF5500;">•</text>
										</view>
									</view>
								</view>
							</scroll-view>
						</view>
					</view>
				</view>

				<view class="foot1" v-else>
					<view v-for="(shi,indexShi) in banknoteNumberGroupVoList" :key="indexShi">
						<view class="view-shi-box view-shi-box2">
							<view class="view-shi" @click="clickQuanxuan('shi',indexShi,0)">
								<text class="text-shi-name">{{shi.firstNumber}}</text>
								<view class="view-select-box">
									<view class="view-select-quan"></view>
									<text class="text-select">{{shi.selectCount}}张</text>
								</view>
								<image v-if="shi.ifSelectShi" class="image-xieyi" src="/static/images/login/xieyi_.png" />
								<view v-if="!shi.ifSelectShi" class="view-quan">
								</view>
							</view>
							<scroll-view class="view-ge-scroll-view" scroll-x="true" scroll-y="false">
								<view class="view-ge">
									<view class="view-ge-box" @click="clickQuanxuan('ge',indexShi,indexGe)" v-for="(ge,indexGe) in shi.numberList">
										<view v-if="!ge.ifExist" class="view-text-margin" :class="ge.viewTextMargin">
											<text class="text-ge" :class="ge.textGe">{{ge.twoLast}}</text>
										</view>
										<view v-else class="view-text-margin" :class="ge.ifSelectGe?'view-text-margin4':'view-text-margin3'">
											<text class="text-ge" :class="ge.ifSelectGe?'text-ge4':'text-ge3'">{{ge.twoLast}}</text>
											<image v-if="ge.ifExist&&ge.ifOnsale" src="/static/images/warehouse/numberDetail/on-sale.png" class="image-onsale"></image>
										</view>
									</view>
								</view>
							</scroll-view>
						</view>
					</view>
				</view>
			</z-paging>
		</view>
		<view class="view-popup-bottom" v-if="ifEdit">
			<view class="view-box1" @click="clickQuanxuan('quan',0,0)">
				<image v-if="ifQUanxuan" class="image-xieyi" src="/static/images/login/xieyi_.png"></image>
				<view v-else class="view-quan"></view>
				<text class="text-quanxuan">页面全选</text>
			</view>
			<label class="class-sc class-opacity" v-if="deleteNumberCount==0">删除</label>
			<label class="class-sc" v-else @click="clickOpenPoupSc">删除</label>
			<label class="class-fb class-opacity" v-if="saleNumberCount==0||ifEightEqual">出售</label>
			<label class="class-fb" v-else @click="clickOpenPoupSale">出售</label>
		</view>
		<view>
			<uni-popup ref="popupDelete" type="center">
				<view class="view-popup-sc">
					<view class="view-delete-title">确认删除</view>
					<view class="view-tishi-kuang">
						<text>您已选中{{deleteNumberCount}}张号码,</text>
						<text style="color: #FF5500;" v-if="deleteNumberCount-saleNumberCount>0">含有{{deleteNumberCount-saleNumberCount}}张在售,</text>
						<text style="color: #FF5500;" v-if="selectTail8Count>0">含有{{selectTail8Count}}张可配8同号,</text>
						<text>确定要删除这{{deleteNumberCount}}张号码吗？</text>
					</view>
					<view class="view-qx" @click="clickClosePoupSc">取消</view>
					<view class="view-qd" @click="clickDelete">确定</view>
				</view>
			</uni-popup>
		</view>
		<view>
			<uni-popup ref="popupZhiyin" type="top" @change="changeZhiyinPop">
				<image @click="clickCloseZhiyin" class="view-ppts" src="/static/images/warehouse/numberDetail/pipei_tishi.png"></image>
			</uni-popup>
		</view>
		<view>
			<uni-popup ref="popupSale" type="center">
				<view class="view-popup-sc">
					<view class="view-delete-title">确认出售</view>
					<view class="view-tishi-kuang">
						<text>您已选中{{deleteNumberCount}}张号码,</text>
						<text style="color: #FF5500;" v-if="deleteNumberCount-saleNumberCount>0">含有{{deleteNumberCount-saleNumberCount}}张在售,</text>
						<text style="color: #FF5500;" v-if="selectTail8Count>0">含有{{selectTail8Count}}张可配8同号,</text>
						<text>确定要出售剩余的{{saleNumberCount}}张号码吗？</text>
					</view>
					<view class="view-qx" @click="clickClosePoupSale">重新选择</view>
					<view class="view-qd" @click="clickJumpSale">确定</view>
				</view>
			</uni-popup>
		</view>
		<NumberDetailPop v-if="numberDetailPop==true" @close="closePopNumberDetail" :crownType="numberCrownType" :numberFirst="numberFirst" :numberLast="numberLast" :ifBeizhu="ifBeizhu" :productName="productName" :productCategoryId="productCategoryId" />
		<NumberMixedMatch v-if="numberMixedMatchPop" @close="closePopNumberMixedMatch" :crownType="numberCrownType" :numberFirst="numberFirst" :numberLast="numberLast" :ifBeizhu="ifBeizhu" :productName="productName" :productCategoryId="productCategoryId" />
		<NumberDiscussPrice v-if="numberDiscussDetailPop" :numberFirst="numberFirst" @close="closePopDiscussNumberDetail" :productName="productName" :productCategoryId="productCategoryId" />
		<AddBaby v-if="showAddBabyPop" :productCategoryId="productCategoryId" :productName="productName" @close="clickCloseAddBabyPop" />
		<!-- 实名认证pop -->
		<custom-confirm ref="authPopDom" title="实名认证" @sumitEvent="goToNameAuth" :maskClick="false" confirmText="去实名">
			您还未实名认证，请先去实名哦～
		</custom-confirm>
		<sliderQRcode />
	</view>
</template>

<script setup>
	import { ref, reactive, computed } from 'vue';
	import customRefresher from '@/components/custom-refresher/custom-refresher.vue';
	import customNomore from '@/components/custom-nomore/custom-nomore.vue';
	import NumberDetailPop from '@/components/numberDetailPop/NumberDetailPop.vue';
	import NumberMixedMatch from '@/components/numberDetailPop/NumberMixedMatch.vue';
	import NumberDiscussPrice from '@/components/numberDetailPop/NumberDiscussPrice.vue';
	import AddBaby from '@/components/addBaby/AddBaby.vue';
	import { findNumberList, deleteStock } from '@/api/product/productTemp.js';
	import { onLoad, onShow } from "@dcloudio/uni-app";
	import { BanknoteCaregoryEnum } from '@/enum/BanknoteCaregoryEnum.js'

	import store from '@/store';
	import { goToNameAuth } from '@/utils/common.js'

	const isAuthenticationBank = computed(() => [2, 3].includes(store.state.user.finishLevel))

	const pagingLoose = ref(null);
	const ifFirst = ref(false);

	const popupBottom = ref(null);
	const ifEdit = ref(false);
	const ifEightEqual = ref(false);
	const ifQUanxuan = ref(false);
	const productTempId = ref('');
	const productCategoryId = ref('');
	const productName = ref('');
	const crownType = ref('2');
	const fuzzyStr = ref('');
	const tagIds = ref([]);

	const deleteNumberList = reactive(new Set());
	const saleNumberList = reactive(new Set());
	const selectTail8List = reactive(new Set());
	// 监听个数变化
	const deleteNumberCount = computed(() => deleteNumberList.size);
	const saleNumberCount = computed(() => saleNumberList.size);
	const selectTail8Count = computed(() => selectTail8List.size);
	const banknoteNumberGroupVoList = ref([]);
	const existAllNumCount = ref(0);

	const popupDelete = ref(null);
	const popupSale = ref(null);

	const headTitle = ref('');
	const headShuliang = ref('');
	const headPrice = ref(0);
	const headTagStr = ref('');

	const numberDetailPop = ref(false);
	const numberDiscussDetailPop = ref(false);
	const numberMixedMatchPop = ref(false);
	const numberCrownType = ref('');
	const numberFirst = ref('');
	const numberLast = ref('');
	const ifYijia = ref(false);
	const ifBeizhu = ref(false);
	const showAddBabyPop = ref(false);

	const deleteForm = ref({
		productCategoryId: "",
		productTempId: "",
		imageUrls: [],
		numbers: []
	});
	const authPopDom = ref(null)

	const refereshMethod = () => {
		if (ifEdit.value) {
			console.log('编辑刷新进来了')
			ifQUanxuan.value = false;
			deleteNumberList.clear();
			saleNumberList.clear();
			selectTail8List.clear();
			existAllNumCount.value = 0;
		} else {
			console.log('非编辑刷新进来了')
		}

	}

	const clickJumpSale = () => {
		deleteForm.value.productCategoryId = productCategoryId.value;
		deleteForm.value.productTempId = productTempId.value;
		deleteForm.value.productName = productName.value;
		deleteForm.value.numbers = [...saleNumberList];
		// console.log(JSON.stringify(deleteForm.value))
		uni.redirectTo({
			url: '/pages/publish2/detailNew/detailNew?sellVo=' + encodeURIComponent(JSON.stringify(deleteForm.value))
		})
	}
	const clickOpenPoupSc = () => {
		popupDelete.value.open()
	}
	const clickClosePoupSc = () => {
		popupDelete.value.close()
	}

	const clickOpenPoupSale = () => {
		//是否绑定银行卡判断
		// console.log('实名认证判断==', isAuthenticationBank.value)
		if (!isAuthenticationBank.value) {
			authPopDom.value.open()
			return
		}
		popupSale.value.open()
	}
	const clickClosePoupSale = () => {
		popupSale.value.close()
	}

	const queryList = (pageNo, pageSize) => {
		findNumberList({
			pageNum: pageNo,
			pageSize: pageSize
		}, {
			productTempId: productTempId.value,
			crownType: crownType.value,
			fuzzyStr: fuzzyStr.value,
			tagIds: tagIds.value
		}, productCategoryId.value).then(res => {
			// console.log('res: ' + JSON.stringify(res))
			if (res.code == 200) {
				const newItems = res.data.rows;
				if (res.data.hasContent) {
					ifFirst.value = false;
				} else {
					ifFirst.value = true;
				}
				if (res.data.hasNext) {
					pagingLoose.value.completeByNoMore(dealObj(newItems), false);
				} else {
					pagingLoose.value.completeByNoMore(dealObj(newItems), true);
				}
				headShuliang.value = formatNumber1000(res.data.otherData.count) + '张';
				headPrice.value = res.data.otherData.sumPrice;
			}
		}).catch(res => {
			pagingLoose.value.complete(false);
		})
	};

	// const jumpAdd = () => {
	// 	uni.navigateTo({
	// 		url: '/pages/warehouse/addWarehouse/index22?productCategoryId=' + productCategoryId.value + '&productName=' + productName.value
	// 	});
	// };

	const jumpAdd2 = () => {
		// uni.hideTabBar();
		showAddBabyPop.value = true;
	};
	const clickCloseAddBabyPop = () => {
		// uni.showTabBar();
		showAddBabyPop.value = false;
	};

	const jumpDetailPop = (crownType, first, last, ghpp, hhpp, ifbz) => {
		numberCrownType.value = crownType;
		numberFirst.value = first;
		numberLast.value = last;
		ifBeizhu.value = ifbz;
		// console.log('进来了跳转')
		if (ghpp) {
			numberDiscussDetailPop.value = true;
		} else if (hhpp) {
			numberMixedMatchPop.value = true;
		} else if (ifbz) {
			numberMixedMatchPop.value = true;
		} else {
			numberDetailPop.value = true;
		}
	};
	const closePopNumberDetail = () => {
		// console.log('进来了跳转222')
		numberDetailPop.value = false;
	};
	const closePopDiscussNumberDetail = () => {
		// console.log('进来了跳转222')
		numberDiscussDetailPop.value = false;
	};

	const closePopNumberMixedMatch = () => {
		// console.log('进来了跳转222')
		numberMixedMatchPop.value = false;
	};

	const clickQuanxuan = (opeType, shiIndex, geindex) => {
		let shiVo = banknoteNumberGroupVoList.value[shiIndex];
		let geVo = shiVo.numberList[geindex];
		switch (opeType) {
			case 'quan':
				ifQUanxuan.value = !ifQUanxuan.value;
				if (ifQUanxuan.value) {
					let userSelectSaleCountTemp = 0;
					banknoteNumberGroupVoList.value.forEach((groupShi) => {
						groupShi.ifSelectShi = true;
						groupShi.userSelectCount = groupShi.banknoteQuantities;
						groupShi.numberList.forEach((groupGe) => {
							if (groupGe.ifExist) {
								groupGe.ifSelectGe = true;
								deleteNumberList.add(groupGe.number);
								if (!groupGe.ifOnsale) {
									saleNumberList.add(groupGe.number);
									userSelectSaleCountTemp++;
								}
							}
						})
					});
					userSelectCount.value = existAllNumCount.value;
					userSelectSaleCount.value = userSelectSaleCountTemp;
				} else {
					banknoteNumberGroupVoList.value.forEach((groupShi) => {
						groupShi.ifSelectShi = false;
						groupShi.userSelectCount = 0;
						groupShi.numberList.forEach((groupGe) => {
							if (groupGe.ifExist) {
								groupGe.ifSelectGe = false;
								deleteNumberList.delete(groupGe.number);
								if (!groupGe.ifOnsale) {
									saleNumberList.delete(groupGe.number);
								}
							}
						})
					});
					userSelectCount.value = 0;
					userSelectSaleCount.value = 0;
				}
				break;
			case 'shi':
				if (shiVo.banknoteQuantities == 0) {
					break;
				}
				if (!shiVo.ifSelectShi) {
					shiVo.ifSelectShi = true;
					shiVo.userSelectCount = shiVo.banknoteQuantities;
					shiVo.numberList.forEach((groupGe) => {
						if (!groupGe.ifSelectGe && groupGe.ifExist) {
							groupGe.ifSelectGe = true;
							deleteNumberList.add(groupGe.number);
							userSelectCount.value++;
							if (!groupGe.ifOnsale) {
								saleNumberList.add(groupGe.number);
								userSelectSaleCount.value++;
							}
						}
					})
				} else {
					shiVo.ifSelectShi = false;
					shiVo.userSelectCount = 0;
					shiVo.numberList.forEach((groupGe) => {
						if (groupGe.ifSelectGe && groupGe.ifExist) {
							groupGe.ifSelectGe = false;
							deleteNumberList.delete(groupGe.number);
							userSelectCount.value--;
							if (!groupGe.ifOnsale) {
								saleNumberList.delete(groupGe.number);
								userSelectSaleCount.value--;
							}
						}
					})
				}

				break;
			case 'ge':
				if (!geVo.ifExist) {
					break;
				}
				if (!geVo.ifSelectGe) {
					geVo.ifSelectGe = true;
					deleteNumberList.add(geVo.number);
					userSelectCount.value++;
					shiVo.userSelectCount++;
					if (!geVo.ifOnsale) {
						saleNumberList.add(geVo.number);
						userSelectSaleCount.value++;
					}
				} else {
					geVo.ifSelectGe = false;
					deleteNumberList.delete(geVo.number);
					userSelectCount.value--;
					shiVo.userSelectCount--;
					if (!geVo.ifOnsale) {
						saleNumberList.delete(geVo.number);
						userSelectSaleCount.value--;
					}
				}
				break;
			default:
				// 其他情况的逻辑
				break;
		}
		if (shiVo.userSelectCount == shiVo.banknoteQuantities) {
			shiVo.ifSelectShi = true;
		} else {
			shiVo.ifSelectShi = false;
		}
		if (userSelectCount.value == existAllNumCount.value) {
			ifQUanxuan.value = true;
		} else {
			ifQUanxuan.value = false;
		}
	};

	const dealGe = (groupGe, boolType) => {
		if (groupGe.ifExist) {
			groupGe.ifSelectGe = boolType;
			if (boolType) {
				deleteNumberList.add(groupGe.number);
				if (!groupGe.ifOnsale) {
					saleNumberList.add(groupGe.number);
				}
				if (groupGe.ifAllTail8) {
					selectTail8List.add(groupGe.number);
				}
			} else {
				deleteNumberList.delete(groupGe.number);
				if (!groupGe.ifOnsale) {
					saleNumberList.delete(groupGe.number);
				}
				if (groupGe.ifAllTail8) {
					selectTail8List.delete(groupGe.number);
				}
			}
		}
	};

	const clickQuanxuan = (opeType, , shiIndex, geindex) => {
		let shiVo = banknoteNumberGroupVoList.value[shiIndex];
		let geVo = shiVo.numberList[geindex];
		switch (opeType) {
			case 'quan':
				ifQUanxuan.value = !ifQUanxuan.value;
				banknoteNumberGroupVoList.value.forEach((groupShi) => {
					groupShi.ifSelectShi = ifQUanxuan.value;
					groupShi.userSelectCount = ifQUanxuan.value ? groupShi.banknoteQuantities : 0;
					groupShi.numberList.forEach((groupGe) => {
						dealGe(groupGe, ifQUanxuan.value);
					})
				});
				break;
			case 'shi':
				if (shiVo.banknoteQuantities == 0) {
					break;
				}
				shiVo.ifSelectShi = !shiVo.ifSelectShi;
				shiVo.userSelectCount = shiVo.ifSelectShi ? shiVo.banknoteQuantities : 0;
				shiVo.numberList.forEach((groupGe) => {
					dealGe(groupGe, shiVo.ifSelectShi);
				})
				break;
			case 'ge':
				dealGe(geVo, !geVo.ifSelectGe);
				if (geVo.ifExist) {
					shiVo.userSelectCount = shiVo.numberList.filter(num => num.ifExist && num.ifSelectGe).length;
				}
				break;
			default:
				break;
		}
		if (shiVo.userSelectCount == shiVo.banknoteQuantities) {
			shiVo.ifSelectShi = true;
		} else {
			shiVo.ifSelectShi = false;
		}
		if (deleteNumberCount.value == existAllNumCount.value) {
			ifQUanxuan.value = true;
		} else {
			ifQUanxuan.value = false;
		}

		console.log('deleteNumberCount: ', deleteNumberCount.value);
		console.log('saleNumberCount: ', saleNumberCount.value);
		console.log('selectTail8Count: ', selectTail8Count.value);
	};

	const clickDelete = async () => {
		try {
			popupDelete.value.close()

			// 显示加载提示
			uni.showLoading({ title: '删除中...' });

			deleteForm.value.productCategoryId = productCategoryId.value;
			deleteForm.value.productTempId = productTempId.value;
			deleteForm.value.numbers = [...deleteNumberList];

			const res = await deleteStock(addForm.value, productCategoryId.value);
			// console.log('res: ' + JSON.stringify(res));

			if (res.code == 200) {
				uni.showToast({ title: res.msg, icon: 'none' })
				refereshMethod();
				pagingLoose.value.reload();
			}
		} catch (error) {
			console.error('删除失败：', error);
		} finally {
			uni.hideLoading();
		}
	};

	const clickEdit = () => {
		ifEdit.value = !ifEdit.value;
	};
	const switchState = (index, stateBool) => {
		banknoteNumberGroupVoList.value[index].ifDefault = stateBool;
	};
	// 格式化函数：固定位数，补0
	// 格式化函数：固定位数，补0
	const formatNumber = (wei, num) => {
		return num.toString().padStart(wei, '0');
	};
	// 格式化数字，保留两位小数
	const formatLittleNumber = (num) => {
		return num.toFixed(2);
	};
	const formatNumber1000 = (number) => {
		return number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
	}
	const clickBack = () => {
		uni.navigateBack({
			delta: 1
		});
	};
	const jumpJieshi = () => {
		uni.navigateTo({
			url: '/pages/warehouse/driect/index'
		});
	};


	onLoad((options) => {
		// console.log('options:' + JSON.stringify(options))
		if (options) {
			productTempId.value = options.productTempId || "";
			productCategoryId.value = options.productCategoryId || "";
			productName.value = options.productName || "";
			crownType.value = options.crownType || "";
			fuzzyStr.value = options.fuzzyStr || "";
			tagIds.value = JSON.parse(decodeURIComponent(options.tagIds)) || [];
			headTagStr.value = options.tagNames || "";
			if (![BanknoteCaregoryEnum.LOONG_2024_BANKNOTE.code, BanknoteCaregoryEnum.SNAKE_2025_BANKNOTE.code].includes(productCategoryId.value)) {
				ifEightEqual.value = true;
			}
		}

	});

	onShow(() => {
		if (ifFirst.value) {
			pagingLoose.value.reload();
		}
	});

	const dealObj = (obj) => {
		let banknoteNumberGroupList = obj;
		let tempList = [];
		banknoteNumberGroupList.forEach((group) => {
			const selectSet = new Set(group.selectedNumberList || []);
			let firstNumber = group.firstNumber;
			let sliceNum1 = parseInt(firstNumber.slice(1), 10);
			//已经有的号码列表
			const ownerSet = new Set(group.numberList || []);
			//龙龙配/蛇蛇配的号码列表
			const ghppSet = new Set(group.stockAllList || []);
			//可以龙蛇配的号码列表
			const hhppSet = new Set(group.stockAllList2 || []);
			//可以龙蛇配自己的号码列表
			const selfTail8Set = new Set(group.selfTail8List || []);
			//标百内所有的8同号的号码列表
			const allTail8Set = new Set(group.allTail8List || []);
			//在售的号码列表
			const onSaleSet = new Set(group.onSaleList || []);
			const banknoteNumberGroupVo = {
				"firstNumber": firstNumber,
				"lastNumber": group.lastNumber,
				"nineTop": firstNumber.slice(0, -1),
				"price": group.hitPrice || 0,
				"userSelectCount": 0,
				"banknoteQuantities": 0,
				"ifSelectShi": false,
				"ifContainGhpp": false,
				"ifContainHhpp": false,
				"ifGhpp": false,
				"ifHhpp": false,
				"ifBeizhu": true,
				"selectCount": group.selectedNumberList.length,
				"numberList": []
			};
			if (group.selectedNumberList.length > 0 && ifEdit.value && ifQUanxuan.value) {
				banknoteNumberGroupVo.ifSelectShi = true;
			}
			for (let ge = 0; ge < 10; ge++) {
				let number = 'J' + formatNumber(9, sliceNum1 + ge);
				let twoLast = number.slice(-2);
				let oneLast = number.slice(-1);
				const ifExist = ownerSet.has(number);
				const ifSelect = selectSet.has(number);
				let viewTextMargin = '';
				let textGe = '';
				let ifGhpp = false;
				let ifHhpp = false;
				let ifSelfTail8 = false;
				let ifAllTail8 = false;
				let ifOnsale = false;
				if (ifExist) {
					existAllNumCount.value++;
					banknoteNumberGroupVo.banknoteQuantities++;
					viewTextMargin = 'view-text-margin2';
					if (ifSelect) {
						textGe = 'text-ge2b';
					} else {
						textGe = 'text-ge2a';
					}
					ifHhpp = hhppSet.has(number);
					ifSelfTail8 = selfTail8Set.has(number);
					ifAllTail8 = allTail8Set.has(number);
					ifOnsale = onSaleSet.has(number);
					if (ifHhpp) {
						banknoteNumberGroupVo.ifContainHhpp = true;
					}
				} else {
					viewTextMargin = 'view-text-margin1';
					textGe = 'text-ge1';
					ifGhpp = ghppSet.has(number);
					if (ifGhpp) {
						banknoteNumberGroupVo.ifContainGhpp = true;
					}
				}
				const numberVo = {
					"number": number,
					"oneLast": oneLast,
					"twoLast": twoLast,
					"ifExist": ifExist,
					"ifSelect": ifSelect,
					"ifSelectGe": false,
					"ifGhpp": ifGhpp,
					"ifHhpp": ifHhpp,
					"ifSelfTail8": ifSelfTail8,
					"ifAllTail8": ifAllTail8,
					"ifBeizhu": ifExist,
					"ifOnsale": ifOnsale,
					"viewTextMargin": viewTextMargin,
					"textGe": textGe
				}
				if (ifExist && ifEdit.value && ifQUanxuan.value) {
					numberVo.ifSelectGe = true;
					deleteNumberList.add(number);
					if (!ifOnsale) {
						saleNumberList.add(number);
					}
				}
				banknoteNumberGroupVo.numberList.push(numberVo);
			}
			tempList.push(banknoteNumberGroupVo);
		});

		return tempList;
	};
</script>

<style scoped lang="scss">
	/* 自定义遮罩层样式 */
	.uni-popup-mask {
		width: 750rpx;
		/* 自定义宽度 */
		height: 400rpx;
		/* 自定义高度 */
		background-color: rgba(0, 0, 0, 0.5);
		/* 半透明背景 */
		position: fixed;
		/* 固定位置 */
		top: 0;
		left: 0;
		z-index: 1000;
		/* 在最上面 */
	}

	.image-ghpp {
		position: absolute;
		top: 0;
		left: 0;
		width: 156rpx;
		height: 40rpx;
	}

	.view-xhd {
		display: block;
		font-size: 40rpx;
		// color: #FFC400;
		// right: 0;
		// top: 0;
		left: 55rpx;
		bottom: 20rpx;
		margin: 0;
		padding: 0;
		// right: 0rpx;
		// top: 0rpx;
		position: absolute;
	}

	.image-onsale {
		position: absolute;
		top: -10rpx;
		right: -10rpx;
		width: 30rpx;
		height: 32rpx;
	}

	.container {
		width: 750rpx;
		height: 100vh;
		display: flex;
		flex-direction: column;

		.view-quan {
			display: inline-block;
			width: 32rpx;
			height: 32rpx;
			border-radius: 50%;
			border: 2rpx solid #C2C2C2;
		}

		.image-xieyi {
			width: 32rpx;
			height: 32rpx;
		}

		.weizhi-top {
			margin-top: 46rpx;
		}

		.header {
			width: 750rpx;
			// height: 376rpx;
			background: #FFFFFF;
			// border: 1rpx solid green;

			.header-little {
				width: 750rpx;
				height: 60rpx;
				margin-top: 118rpx;
				display: flex;
				align-items: center;
				justify-content: space-between;
				// border: 1rpx solid red;
				padding-left: 16rpx;
				padding-right: 28rpx;

				.back-button {
					width: 48rpx;
					height: 48rpx;
					// margin-left: 16rpx;
				}

				.title-xq {
					font-family: PingFangSC, PingFang SC;
					font-weight: 500;
					font-size: 34rpx;
					color: #2C2E3A;
					line-height: 34rpx;
					width: 100%;
					position: absolute;
					left: 0;
					text-align: center;
					pointer-events: none;
				}


				.label-glhm {
					display: flex;
					align-items: center;
					justify-content: flex-end;
					width: 125rpx;
					// border:1rpx solid black;

					font-family: PingFangSC, PingFang SC;
					font-weight: 500;
					font-size: 30rpx;
					color: #FFC400;
					line-height: 30rpx;
				}
			}

			.all-jieshao {
				width: 750rpx;
				background: linear-gradient(180deg, #FAECB8 0%, #FEFBEF 100%);
				border-radius: 12rpx 12rpx 0rpx 0rpx;
				margin-top: 17rpx;
				padding-left: 28rpx;
				padding-bottom: 24rpx;
				display: flex;
				flex-direction: column;
				align-items: flex-start;
				justify-content: center;

				.text-ck {
					font-family: PingFangSC, PingFang SC;
					font-weight: 600;
					font-size: 30rpx;
					color: #2C2E3A;
					line-height: 30rpx;
					margin-top: 32rpx;
				}

				.view-tag-tiojian {

					// white-space: nowrap;
					max-width: 694rpx;

					background: #FFFFFF;
					border-radius: 12rpx;
					opacity: 0.5;

					padding: 10rpx 20rpx;
					// margin: 10rpx 0rpx;
					margin-top: 12rpx;

					.text-tag-tioajian {
						font-family: PingFangSC, PingFang SC;
						font-weight: 400;
						font-size: 26rpx;
						color: #B6802B;
						line-height: 38rpx;
					}
				}



				.text-sbd {
					display: block;
					margin-top: 16rpx;
					margin-bottom: 20rpx;
					font-family: PingFangSC, PingFang SC;
					font-weight: 400;
					font-size: 28rpx;
					color: #656565;
					line-height: 28rpx;
					// border: 1rpx solid;
				}

				.text-jg-mz {
					font-family: PingFangSC, PingFang SC;
					font-weight: 400;
					font-size: 24rpx;
					color: #ABABAB;
					line-height: 24rpx;
				}

				.text-jg-sz {
					font-family: PingFangSC, PingFang SC;
					font-weight: 600;
					font-size: 34rpx;
					color: #EA3752;
					line-height: 24rpx;
				}
			}

		}

		.view-no-baby {
			flex: 1;
			display: flex;
			// border: 1rpx solid;
			width: 750rpx;
			flex-direction: column;
			align-items: center;

			.image-placeholder {
				width: 268rpx;
				height: 218rpx;
				margin-top: 54rpx;
			}

			.text-shp {
				// width: 448rpx;
				height: 28rpx;
				font-family: PingFangSC, PingFang SC;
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
				font-family: PingFangSC, PingFang SC;
				font-weight: 600;
				font-size: 30rpx;
				color: #FFFFFF;
				line-height: 30rpx;
				text-align: center;
				font-style: normal;

			}
		}

		.view-page-loose {
			flex: 1;
			width: 750rpx;
			display: flex;
			overflow-y: hidden;
			overflow-x: hidden;
		}

		.foot1 {
			overflow-x: hidden;

			// border: 1rpx solid red;
			.view-shi-box1 {
				height: 124rpx;
			}

			.view-shi-box2 {
				height: 176rpx;
			}

			.view-shi-box {
				margin-top: 20rpx;
				width: 750rpx;
				background: #FFFFFF;
				display: flex;
				flex-direction: row;
				overflow-x: hidden;


				.view-shi {
					width: 260rpx;
					height: 100%;
					border-right: 2rpx solid #D8D8D8;
					display: flex;
					flex-direction: column;
					align-items: center;
					justify-content: center;
					position: relative;

					.text-shi-name {
						margin-top: 16rpx;
						display: flex;
						align-items: center;
						justify-content: center;
						width: 204rpx;
						height: 56rpx;
						background: rgba(31, 173, 243, 0.05);
						border-radius: 8rpx;
					}


					.view-select-box {
						margin-top: 15rpx;
						margin-bottom: 10rpx;
						display: flex;
						flex-direction: row;
						align-items: center;

						.view-select-quan {
							// margin-left: 24rpx;
							width: 35rpx;
							height: 20rpx;
							border: 2rpx solid #FFC400;
							border-radius: 50%;
						}

						.text-select {
							display: block;
							margin-left: 5rpx;
							font-family: PingFangSC, PingFang SC;
							font-weight: 400;
							font-size: 24rpx;
							color: #2C2E3A;
							line-height: 24rpx;
						}
					}
				}

				.view-ge-scroll-view {
					width: 488rpx;
					height: 100%;
					white-space: nowrap;
					overflow-x: scroll;
				}

				.view-ge {
					width: 488rpx;
					height: 100%;
					display: flex;
					flex-shrink: 0;
					flex-direction: row;

					.view-ge-box {
						flex: 0 0 108rpx;
						height: 100%;
						display: flex;
						align-items: center;
						justify-content: center;

					}

					.view-text-margin {
						width: 74rpx;
						height: 55rpx;
						border-radius: 8rpx;
						display: flex;
						align-items: center;
						justify-content: center;
						position: relative;
						// border: 1rpx solid;
					}

					.text-ge {
						width: 62rpx;
						height: 36rpx;
						font-family: PingFangSC, PingFang SC;
						font-weight: 600;
						font-size: 28rpx;
						line-height: 28rpx;
						display: flex;
						align-items: center;
						justify-content: center;
					}

					.view-text-margin1 {
						background: rgba(31, 173, 243, 0.05);
					}

					.view-text-margin2 {
						background: rgba(255, 196, 0, 0.06);
					}

					.view-text-margin3 {
						border: 2rpx solid #2C2E3A;
					}

					.view-text-margin4 {
						background: #FFC400;
					}

					.text-ge1 {
						color: #1FADF3;
					}

					.text-ge2a {
						color: #2C2E3A;
					}

					.text-ge2b {
						color: #2C2E3A;
						border-radius: 50%;
						border: 2rpx solid #FFC400;
					}

					.text-ge3 {
						color: #2C2E3A;
					}

					.text-ge4 {
						color: #FFFFFF;
					}



				}

			}
		}


		.view-popup-bottom {
			width: 750rpx;
			height: 188rpx;
			background: #FFFFFF;
			box-shadow: 0rpx -1rpx 0rpx 0rpx #EBEBEB;
			// position: fixed;
			// bottom: 0rpx;
			// z-index: 888;
			// border: 1rpx solid #ABABAB;
			display: flex;
			align-items: center;

			.view-box1 {
				// border: 1rpx solid red;
				display: flex;
				flex-direction: row;
				align-items: center;
				margin-left: 24rpx;
			}

			.view-box2 {
				// border: 1rpx solid red;
				display: flex;
				flex-direction: row;
				align-items: center;
				margin-left: 512rpx;
			}



			.text-quanxuan {
				font-family: PingFangSC, PingFang SC;
				font-weight: 500;
				font-size: 28rpx;
				color: #161C1F;
				line-height: 28rpx;
				text-align: left;
				margin-left: 10rpx;
			}

			.class-sc {
				display: flex;
				justify-content: center;
				align-items: center;
				width: 180rpx;
				height: 74rpx;
				border-radius: 38rpx;
				border: 2rpx solid #FFC400;
				font-family: PingFangSC, PingFang SC;
				font-weight: 600;
				font-size: 30rpx;
				color: #FFC400;
				line-height: 30rpx;
				margin-left: 150rpx;
			}

			.class-opacity {
				opacity: 0.5;
			}

			.class-fb {
				display: flex;
				justify-content: center;
				align-items: center;
				width: 180rpx;
				height: 74rpx;
				background: #FFC400;
				border-radius: 38rpx;
				font-family: PingFangSC, PingFang SC;
				font-weight: 600;
				font-size: 30rpx;
				color: #FFFFFF;
				line-height: 30rpx;
				margin-left: 30rpx;
			}
		}

		.view-popup-sc {
			width: 654rpx;
			// height: 326rpx;
			background: #FFFFFF;
			border-radius: 12rpx;
			backdrop-filter: blur(10px);

			display: flex;
			flex-direction: row;
			flex-wrap: wrap;

			.view-delete-title {
				font-family: PingFangSC, PingFang SC;
				font-weight: 600;
				font-size: 34rpx;
				color: #2C2E3A;
				line-height: 34rpx;
				margin-left: 260rpx;
				margin-top: 36rpx;
			}

			.view-tishi-kuang {
				flex: 0 0 654rpx;
				// height: 146rpx;
				padding: 60rpx 20rpx;
				border-bottom: 1rpx solid #EAEAEA;
				font-family: PingFangSC, PingFang SC;
				font-weight: 400;
				font-size: 30rpx;
				color: #2C2E3A;
				line-height: 46rpx;
				display: flex;
				align-items: center;
				justify-content: center;
				white-space: pre-wrap;
				// border: 1rpx solid;
			}

			.view-qx {
				flex: 0 0 325rpx;
				height: 110rpx;
				border-right: 1rpx solid #EAEAEA;
				display: flex;
				align-items: center;
				justify-content: center;
				// border: 1rpx solid;
				font-family: PingFangSC, PingFang SC;
				font-weight: 600;
				font-size: 34rpx;
				color: #2C2E3A;
				line-height: 48rpx;
			}

			.view-qd {
				flex: 0 0 325rpx;
				height: 110rpx;
				display: flex;
				align-items: center;
				justify-content: center;
				// border: 1rpx solid;
				font-family: PingFangSC, PingFang SC;
				font-weight: 600;
				font-size: 34rpx;
				color: #F4BC62;
				line-height: 48rpx;
			}
		}
	}
</style>