<template>
	<view class="container">
		<view class="header">
			<view class="header-little">
				<image @click="clickBack" class="back-button" src="/static/images/head/back_image.png"></image>
				<text class="title-xq">{{productName}}</text>
				<label @click="clickEdit" class="label-glhm">{{ifEdit?'退出管理':'管理'}}</label>
			</view>
			<view class="all-jieshao">
				<view v-if="fuzzyStr" class="view-fuzzy">
					<text class="text-ghname">冠号：</text>
					<text class="text-ghzhi">{{fuzzyStr}}</text>
				</view>
				<text v-if="!fuzzyStr" class="text-ck">仓库内{{headTitle}}</text>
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
		<view class="view-wei-box" v-if="!ifEdit&&fuzzyStr">
			<view class="wei-tag" :class="item.ifSelect?'wei-tag-select':'wei-tag-unselect'" v-for="(item,index) in weiList" :key="index" @click="clickWeiList(index)">
				{{item.name}}
			</view>
		</view>
		<view class="view-page-shi-bai">
			<z-paging ref="pagingNumber" v-model="banknoteNumberGroupVoList" :default-page-no="0" @query="queryList" :fixed="false" :empty-view-center="false" @onRefresh="refereshMethod">
				<template #refresher="{refresherStatus}">
					<customRefresher :status="refresherStatus" />
				</template>
				<template #loadingMoreNoMore>
					<customNomore />
				</template>
				<template #empty>
					<view class="view-empty">
						<image class="image-placeholder" src="/static/images/warehouse/placeholder_image.png" />
						<text class="text-shp">未查找到符合条件的号码，请先添加宝贝吧～</text>
						<label @click="jumpAdd2()" class="label-add-baby">添加宝贝</label>
					</view>
				</template>
				<view class="foot1" v-if="!ifEdit">
					<view v-for="(bai,index) in banknoteNumberGroupVoList" :key="index">
						<view class="bai-box bai-box1" v-if="bai.ifDefault">
							<view class="view-bai-group view-bai-group-height-1" :class="bai.viewBaiGroup" @click="jumpDetailPop('3',bai.firstNumber,bai.lastNumber,bai.ifGhpp,bai.ifHhpp,bai.ifBeizhu)">
								<image v-if="bai.ifContainGhpp" class="image-ghpp" src="/static/images/warehouse/numberDetail/gh-to-pp.png" />
								<text class="text-bai-name" :class="bai.textBaiName">{{bai.firstNumber}}</text>
								<text class="text-bai-num">共{{bai.banknoteQuantities}}张</text>
								<view class="view-select-box">
									<view class="view-select-quan"></view>
									<text class="text-select">{{bai.selectCount}}张</text>
								</view>
								<text class="text-bai-price">{{formatLittleNumber(bai.price)}}</text>
								<text class="text-bai-num">总计价格</text>
								<image @click.stop="switchState(index,false)" class="image-close" src="/static/images/warehouse/numberDetail/close.png"></image>
							</view>
							<scroll-view class="shi-scroll-view" scroll-x="true" scroll-y="false">
								<view class="shi-scroll">
									<view class="shi-box shi-box1" v-for="(shi,indexShi) in bai.banknoteNumberTenGroupList" :key="indexShi">
										<view class="view-shi-group view-shi-group1" @click="jumpDetailPop('2',shi.firstNumber,shi.lastNumber,shi.ifGhpp,shi.ifHhpp,shi.ifBeizhu)">
											<text class=" text-shi" :class="shi.textShi">{{shi.tenNumber}}</text>
										</view>
										<view class="ge-box" :class="shi.geBox">
											<view class="view-ge" @click="jumpDetailPop('1',ge.number,'',ge.ifGhpp,ge.ifHhpp,ge.ifBeizhu)" v-for="(ge,indexGe) in shi.numberList" :key="indexGe">
												<text class="text-ge" :class="ge.textGe">{{ge.twoLast}}</text>
												<text v-if="ge.ifGhpp" class="view-xhd" style="color: #FFC400;">•</text>
												<text v-if="ge.ifHhpp" class="view-xhd" style="color: #FF5500;">•</text>
											</view>
										</view>
									</view>
								</view>
							</scroll-view>
						</view>

						<view class="bai-box bai-box2" v-if="!bai.ifDefault">
							<view class="view-bai-group view-bai-group-height-2" :class="bai.viewBaiGroup" @click="jumpDetailPop('3',bai.firstNumber,bai.lastNumber,bai.ifGhpp,bai.ifHhpp,bai.ifBeizhu)">
								<image v-if="bai.ifContainGhpp" class="image-ghpp" src="/static/images/warehouse/numberDetail/gh-to-pp.png" />
								<text class="text-bai-name" :class="bai.textBaiName">{{bai.firstNumber}}</text>
								<!-- <text class="text-bai-num">{{bai.banknoteQuantities}}张</text> -->
								<view class="view-select-box">
									<view class="view-select-quan"></view>
									<text class="text-select">{{bai.selectCount}}张</text>
								</view>
								<image @click.stop="switchState(index,true)" class="image-open" src="/static/images/warehouse/numberDetail/open.png"></image>
							</view>
							<scroll-view class="shi-scroll-view" scroll-x="true" scroll-y="false">
								<view class="shi-scroll">
									<view class="shi-box shi-box2" v-for="(shi,indexShi) in bai.banknoteTenBoxGroupList" :key="indexShi" @click="jumpDetailPop('2',shi.firstNumber,shi.lastNumber,shi.ifGhpp,shi.ifHhpp,shi.ifBeizhu)">
										<view class="view-shi-group view-shi-group2" v-if="shi.banknoteQuantities>0">
											<text class="text-shi" :class="shi.textShi">{{shi.tenNumber}}</text>

										</view>
									</view>
								</view>
							</scroll-view>
						</view>
					</view>

				</view>

				<view class="foot1" v-else>
					<view v-for="(bai,index) in banknoteNumberGroupVoList" :key="index">
						<view class="bai-box bai-box1">
							<view class="view-bai-group view-bai-group-height-1" :class="bai.viewBaiGroup" @click="clickQuanxuan('bai',index,0,0)">
								<text class="text-bai-name" :class="bai.textBaiName">{{bai.firstNumber}}</text>
								<text class="text-bai-num">共{{bai.banknoteQuantities}}张</text>
								<view class="view-select-box">
									<view class="view-select-quan"></view>
									<text class="text-select">{{bai.selectCount}}张</text>
								</view>
								<image v-if="bai.ifSelectBai&&bai.banknoteQuantities>0" class="image-xieyi  weizhi-top" src="/static/images/login/xieyi_.png" />
								<view v-if="!bai.ifSelectBai&&bai.banknoteQuantities>0" class="view-quan weizhi-top">
								</view>
							</view>
							<scroll-view class="shi-scroll-view" scroll-x="true" scroll-y="false">
								<view class="shi-scroll">
									<view class="shi-box shi-box1" v-for="(shi,indexShi) in bai.banknoteNumberTenGroupList" :key="indexShi">
										<view class="view-shi-group view-shi-group1" @click="clickQuanxuan('shi',index,indexShi,0)">
											<image v-if="shi.ifSelectShi&&shi.banknoteQuantities>0" class="image-xieyi" src="/static/images/login/xieyi_.png" />
											<view v-if="!shi.ifSelectShi&&shi.banknoteQuantities>0" class="view-quan" />
											<text class=" text-shi" :class="shi.textShi">{{shi.tenNumber}}</text>
										</view>
										<view class="ge-box" :class="shi.geBox">
											<view class="view-ge" @click="clickQuanxuan('ge',index,indexShi,indexGe)" v-for="(ge,indexGe) in shi.numberList" :key="indexGe">
												<text v-if="!ge.ifExist" class="text-ge" :class="ge.textGe">{{ge.twoLast}}</text>
												<text v-else class="text-ge" :class="ge.ifSelectGe?'text-user-ge1':'text-user-ge2'">{{ge.twoLast}}</text>
												<image v-if="ge.ifExist&&ge.ifOnsale" src="/static/images/warehouse/numberDetail/on-sale.png" class="image-onsale"></image>
											</view>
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
			<view class="view-box1" @click="clickQuanxuan('quan',0,0,0)">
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

	const weiList = ref([{ name: '全部', code: 0, ifSelect: true }, { name: '头号', code: 1, ifSelect: false }, { name: '尾号', code: 2, ifSelect: false }]);

	const pagingNumber = ref(null);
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
	const more = ref('0');
	const tagIds = ref([]);

	const deleteNumberList = reactive(new Set());
	const deleteOtherNumberList = reactive(new Set());
	const saleNumberList = reactive(new Set());
	const selectTail8List = reactive(new Set());
	// 监听个数变化
	const deleteNumberCount = computed(() => deleteNumberList.size);
	const saleNumberCount = computed(() => saleNumberList.size);
	const selectTail8Count = computed(() => selectTail8List.size);
	const banknoteNumberGroupVoList = ref([]);
	const existAllNumCount = ref(0);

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
	const ifBeizhu = ref(false);
	const showAddBabyPop = ref(false);

	const popupDelete = ref(null);
	const popupSale = ref(null);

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

	const clickWeiList = (index) => {
		for (let i = 0; i < weiList.value.length; i++) {
			if (index == i) {
				weiList.value[i].ifSelect = true;
			} else {
				weiList.value[i].ifSelect = false;
			}
		}
		pagingNumber.value.reload();
	}

	const clickJumpSale = () => {
		deleteForm.value.productCategoryId = productCategoryId.value;
		deleteForm.value.productTempId = productTempId.value;
		deleteForm.value.productName = productName.value;
		deleteForm.value.numbers = [...saleNumberList];
		console.log(JSON.stringify(deleteForm.value))
		uni.redirectTo({
			url: '/pages/publish2/detailNew/detailNew?sellVo=' + encodeURIComponent(JSON.stringify(deleteForm.value))
		})
	}

	// const jumpAdd = () => {
	// 	uni.navigateTo({
	// 		url: '/pages/warehouse/addWarehouse/index22?productCategoryId=' + productCategoryId.value + '&productName=' + productName.value
	// 	});
	// };
	const jumpAdd2 = () => {
		showAddBabyPop.value = true;
	};
	const clickCloseAddBabyPop = () => {
		showAddBabyPop.value = false;
	};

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
		let bodyVo = {
			productTempId: productTempId.value,
			crownType: crownType.value,
			fuzzyStr: fuzzyStr.value,
			tagIds: tagIds.value,
			more: more.value
		};
		if (fuzzyStr.value) {
			weiList.value.forEach(item => {
				if (item.ifSelect) {
					bodyVo.fuzzyLocation = item.code;
				}
			});
		}
		findNumberList({
			pageNum: pageNo,
			pageSize: pageSize
		}, bodyVo, productCategoryId.value).then(res => {
			// console.log('res: ' + JSON.stringify(res))
			if (res.code == 200) {
				const newItems = res.data.rows;

				const otherData = res.data.otherData;

				if (res.data.hasContent) {
					ifFirst.value = false;
				} else {
					ifFirst.value = true;
				}

				if (crownType.value == '1') {
					headTitle.value = '散钞';
					headShuliang.value = formatNumber1000(otherData.count) + '张';
				} else if (crownType.value == '2') {
					headTitle.value = '标十';
					headShuliang.value = formatNumber1000(otherData.count) + '组';
				} else if (crownType.value == '3') {
					headTitle.value = '标百';
					headShuliang.value = formatNumber1000(otherData.count) + '刀';
				}
				headPrice.value = otherData.sumPrice;

				if (res.data.hasNext) {
					pagingNumber.value.completeByNoMore(dealObj(newItems), false);
				} else {
					pagingNumber.value.completeByNoMore(dealObj(newItems), true);
				}
			}
		}).catch(res => {
			pagingNumber.value.complete(false);
		})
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

	// const dealGe = (groupGe, boolType) => {
	// 	if (groupGe.ifExist) {
	// 		groupGe.ifSelectGe = boolType;
	// 		if (boolType) {
	// 			deleteNumberList.add(groupGe.number);
	// 			if (!groupGe.ifOnsale) {
	// 				saleNumberList.add(groupGe.number);
	// 			}
	// 			if (groupGe.ifAllTail8) {
	// 				selectTail8List.add(groupGe.number);
	// 			}
	// 		} else {
	// 			deleteNumberList.delete(groupGe.number);
	// 			if (!groupGe.ifOnsale) {
	// 				saleNumberList.delete(groupGe.number);
	// 			}
	// 			if (groupGe.ifAllTail8) {
	// 				selectTail8List.delete(groupGe.number);
	// 			}
	// 		}
	// 	}
	// };

	const dealGe = (groupGe, boolType, opeType) => {
		if (groupGe.ifExist) {
			if (boolType) {
				if (opeType === 'ge') {
					if (groupGe.ifSelect) {
						deleteNumberList.add(groupGe.number);
					} else {
						deleteOtherNumberList.add(groupGe.number);
					}
				}
				if (['quan', 'bai', 'shi'].includes(opeType)) {
					if (groupGe.ifSelect) {
						deleteNumberList.add(groupGe.number);
					} else {
						return
					}
				}
				if (!groupGe.ifOnsale) {
					saleNumberList.add(groupGe.number);
				}
				if (groupGe.ifAllTail8) {
					selectTail8List.add(groupGe.number);
				}
			} else {
				deleteOtherNumberList.delete(groupGe.number);
				deleteNumberList.delete(groupGe.number);
				if (!groupGe.ifOnsale) {
					saleNumberList.delete(groupGe.number);
				}
				if (groupGe.ifAllTail8) {
					selectTail8List.delete(groupGe.number);
				}
			}
			groupGe.ifSelectGe = boolType;
		}
	};

	const clickQuanxuan = (opeType, baiIndex, shiIndex, geindex) => {
		let baiVo = banknoteNumberGroupVoList.value[baiIndex];
		let shiVo = baiVo.banknoteNumberTenGroupList[shiIndex];
		let geVo = shiVo.numberList[geindex];
		switch (opeType) {
			case 'quan':
				ifQUanxuan.value = !ifQUanxuan.value;
				banknoteNumberGroupVoList.value.forEach((groupBai) => {
					groupBai.ifSelectBai = ifQUanxuan.value;
					groupBai.userSelectCount = ifQUanxuan.value ? groupBai.banknoteSelectQuantities : 0;
					groupBai.banknoteNumberTenGroupList.forEach((groupShi) => {
						groupShi.ifSelectShi = ifQUanxuan.value;
						groupShi.userSelectCount = ifQUanxuan.value ? groupShi.banknoteSelectQuantities : 0;
						groupShi.numberList.forEach((groupGe) => {
							dealGe(groupGe, ifQUanxuan.value, opeType);
						})
					})
				});
				break;
			case 'bai':
				if (baiVo.banknoteSelectQuantities == 0) {
					break;
				}
				baiVo.ifSelectBai = !baiVo.ifSelectBai;
				baiVo.userSelectCount = baiVo.ifSelectBai ? baiVo.banknoteSelectQuantities : 0;
				baiVo.banknoteNumberTenGroupList.forEach((groupShi) => {
					groupShi.ifSelectShi = baiVo.ifSelectBai;
					groupShi.userSelectCount = baiVo.ifSelectBai ? groupShi.banknoteSelectQuantities : 0;
					groupShi.numberList.forEach((groupGe) => {
						dealGe(groupGe, baiVo.ifSelectBai, opeType);
					})
				});
				break;
			case 'shi':
				if (shiVo.banknoteSelectQuantities == 0) {
					break;
				}
				shiVo.ifSelectShi = !shiVo.ifSelectShi;
				shiVo.userSelectCount = shiVo.ifSelectShi ? shiVo.banknoteSelectQuantities : 0;
				shiVo.numberList.forEach((groupGe) => {
					dealGe(groupGe, shiVo.ifSelectShi, opeType);
				})
				baiVo.userSelectCount = baiVo.banknoteNumberTenGroupList.reduce((sum, groupShi) => sum + groupShi.userSelectCount, 0);
				break;
			case 'ge':
				dealGe(geVo, !geVo.ifSelectGe, opeType);
				if (geVo.ifExist) {
					shiVo.userSelectCount = shiVo.numberList.filter(num => num.ifExist && num.ifSelectGe && num.ifSelect).length;
					console.log("baiVo.banknoteNumberTenGroupList: " + JSON.stringify(baiVo.banknoteNumberTenGroupList));
					baiVo.userSelectCount = baiVo.banknoteNumberTenGroupList.reduce((sum, groupShi) => sum + groupShi.userSelectCount, 0);
					console.log('shiVo.userSelectCount: ', shiVo.userSelectCount);
					console.log('shiVo.banknoteSelectQuantities: ', shiVo.banknoteSelectQuantities);
					console.log('baiVo.userSelectCount: ', baiVo.userSelectCount);
					console.log('baiVo.banknoteSelectQuantities: ', baiVo.banknoteSelectQuantities);
				}
				break;
			default:
				break;
		}
		if (shiVo.userSelectCount == shiVo.banknoteSelectQuantities) {
			shiVo.ifSelectShi = true;
		} else {
			shiVo.ifSelectShi = false;
		}
		if (baiVo.userSelectCount == baiVo.banknoteSelectQuantities) {
			baiVo.ifSelectBai = true;
		} else {
			baiVo.ifSelectBai = false;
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
			deleteForm.value.numbers = [...deleteNumberList, ...deleteOtherNumberList];

			const res = await deleteStock(deleteForm.value, productCategoryId.value);
			// console.log('res: ' + JSON.stringify(res));

			if (res.code == 200) {
				uni.showToast({ title: res.msg, icon: 'none' })
				deleteNumberList.clear();
				saleNumberList.clear();
				selectTail8List.clear();
				existAllNumCount.value = 0;
				pagingNumber.value.reload();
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

	const formatNumber1000 = (number) => {
		return number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
	}

	onLoad((options) => {
		if (options) {
			productTempId.value = options.productTempId || "";
			productCategoryId.value = options.productCategoryId || "";
			productName.value = options.productName || "";
			crownType.value = options.crownType || "";
			fuzzyStr.value = options.fuzzyStr || "";
			more.value = options.more || "";
			tagIds.value = JSON.parse(decodeURIComponent(options.tagIds)) || [];
			headTagStr.value = options.tagNames || "";
			// console.log('tagIds.value:' + tagIds.value.length)
			if (![BanknoteCaregoryEnum.LOONG_2024_BANKNOTE.code, BanknoteCaregoryEnum.SNAKE_2025_BANKNOTE.code].includes(productCategoryId.value)) {
				ifEightEqual.value = true;
			}

		}
	});
	onShow(() => {
		if (ifFirst.value) {
			pagingNumber.value.reload();
		}
	});


	const dealObj = (obj) => {
		let banknoteNumberGroupList = obj;
		let tempList = [];
		banknoteNumberGroupList.forEach((group) => {
			const selectSet = new Set(group.selectedNumberList || []);
			let firstNumber = group.firstNumber;
			let banknoteQuantities = group.numberList.length;
			let banknoteSelectQuantities = group.selectedNumberList.length;
			let sliceNum1 = parseInt(firstNumber.slice(1, -1), 10);
			console.log("sliceNum1: " + JSON.stringify(sliceNum1));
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
			// const onSaleSet = new Set([]);

			let viewBaiGroup = '';
			let textBaiName = '';
			if (banknoteQuantities == 0) {
				viewBaiGroup = 'view-bai-group2';
				textBaiName = 'text-bai-name3';
			} else if (banknoteQuantities > 0 && banknoteQuantities < 100) {
				viewBaiGroup = 'view-bai-group2';
				textBaiName = 'text-bai-name2';
			} else if (banknoteQuantities == 100) {
				viewBaiGroup = 'view-bai-group1';
				textBaiName = 'text-bai-name1';
			} else {

			}
			// console.log('gruop.selectedNumberList.length:'+gruop.selectedNumberList.length)
			let baiGhppCount = 0;
			let baiHhppCount = 0;
			const banknoteNumberGroupVo = {
				"firstNumber": firstNumber,
				"lastNumber": group.lastNumber,
				"eightTop": group.eightTop,
				"banknoteQuantities": banknoteQuantities,
				"banknoteSelectQuantities": banknoteSelectQuantities,
				"price": group.hitPrice || 0,
				"viewBaiGroup": viewBaiGroup,
				"textBaiName": textBaiName,
				"ifDefault": false,
				"userSelectCount": 0,
				"ifSelectBai": false,
				"ifContainGhpp": false,
				"ifContainHhpp": false,
				"ifGhpp": false,
				"ifHhpp": false,
				"ifBeizhu": true,
				"selectCount": group.selectedNumberList.length,
				"banknoteNumberTenGroupList": [],
				"banknoteTenBoxGroupList": [],
			};
			if (banknoteSelectQuantities > 0 && ifEdit.value && ifQUanxuan.value) {
				banknoteNumberGroupVo.ifSelectBai = true;
				banknoteNumberGroupVo.userSelectCount = banknoteNumberGroupVo.banknoteSelectQuantities;
			}
			for (let ten = 0; ten < 10; ten++) {
				let sliceNum2 = sliceNum1 + ten;
				let nineTop = 'J' + formatNumber(8, sliceNum2);
				let tenStr = (ten * 10 + 1) + '-' + ((ten + 1) * 10)
				const banknoteNumberTen = {
					"tenNumber": tenStr,
					"firstNumber": 'J' + formatNumber(9, sliceNum2 * 10 + 1),
					"lastNumber": 'J' + formatNumber(9, sliceNum2 * 10 + 10),
					"nineTop": nineTop,
					"banknoteQuantities": 0,
					"banknoteSelectQuantities": 0,
					"textShi": '',
					"geBox": '',
					"viewGe": '',
					"userSelectCount": 0,
					"ifSelectShi": false,
					"ifGhpp": false,
					"ifHhpp": false,
					"ifBeizhu": false,
					"numberList": []
				};

				let tenGhppCount = 0;
				let tenHhppCount = 0;
				for (let ge = 0; ge < 10; ge++) {
					let twoLast = formatNumber(2, ten * 10 + ge + 1);
					if (twoLast == '100') {
						twoLast = '00';
					}
					let number = 'J' + formatNumber(9, sliceNum2 * 10 + 1 + ge);
					const ifExist = ownerSet.has(number);
					const ifSelect = selectSet.has(number);
					let ifGhpp = false;
					let ifHhpp = false;
					let ifSelfTail8 = false;
					let ifAllTail8 = false;
					let ifOnsale = false;
					if (ifExist) {
						banknoteNumberTen.banknoteQuantities++;
						if (ifSelect) {
							banknoteNumberTen.banknoteSelectQuantities++;
							existAllNumCount.value++;
						}
						ifHhpp = hhppSet.has(number);
						ifSelfTail8 = selfTail8Set.has(number);
						ifAllTail8 = allTail8Set.has(number);
						ifOnsale = onSaleSet.has(number);
						if (ifHhpp) {
							banknoteNumberGroupVo.ifContainHhpp = true;
							tenHhppCount += 1;
							baiHhppCount += 1;
						}

					} else {
						ifGhpp = ghppSet.has(number);
						if (ifGhpp) {
							banknoteNumberGroupVo.ifContainGhpp = true;
							tenGhppCount += 1;
							baiGhppCount += 1;
						}
					}
					const numberVo = {
						"number": number,
						"oneLast": ge + 1,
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
						"textGe": ''
					}
					if (ifExist && ifSelect && ifEdit.value && ifQUanxuan.value) {
						numberVo.ifSelectGe = true;
						deleteNumberList.add(number);
						if (!ifOnsale) {
							saleNumberList.add(number);
						}
					}
					banknoteNumberTen.numberList.push(numberVo);
				}
				if (tenGhppCount == 10) {
					banknoteNumberTen.ifGhpp = true;
				}
				if (tenHhppCount == 10) {
					banknoteNumberTen.ifHhpp = true;
				}
				let textShi = '';
				let geBox = '';
				let ifFull = 0;
				if (banknoteNumberTen.banknoteQuantities > 0) {
					banknoteNumberTen.ifBeizhu = true;
				}
				if (banknoteNumberTen.banknoteQuantities == 0) {
					textShi = 'text-shi3';
					geBox = 'ge-box2';
					ifFull = 3;
				} else if (banknoteNumberTen.banknoteQuantities > 0 &&
					banknoteNumberTen.banknoteQuantities < 10) {
					textShi = 'text-shi2';
					geBox = 'ge-box2';
					ifFull = 2;
				} else if (banknoteNumberTen.banknoteQuantities == 10) {
					textShi = 'text-shi1';
					geBox = 'ge-box1';
					ifFull = 1;
				} else {

				}
				if (banknoteNumberTen.banknoteQuantities > 0 && ifEdit.value && ifQUanxuan.value) {
					banknoteNumberTen.ifSelectShi = true;
					if (banknoteNumberTen.banknoteSelectQuantities > 0) {
						banknoteNumberTen.userSelectCount = banknoteNumberTen.banknoteSelectQuantities;
					}
				}
				banknoteNumberTen.textShi = textShi;
				banknoteNumberTen.geBox = geBox;
				banknoteNumberTen.numberList.forEach((numberVo) => {
					if (ifFull == 1) {
						if (numberVo.ifSelect) {
							numberVo.textGe = 'text-ge1-select';
						} else {
							numberVo.textGe = 'text-ge1';
						}
					} else if (ifFull == 3) {
						if (numberVo.ifSelect) {
							numberVo.textGe = 'text-ge3-select';
						} else {
							numberVo.textGe = 'text-ge3';
						}
					} else if (ifFull == 2) {
						if (numberVo.ifExist && numberVo.ifSelect) {
							numberVo.textGe = 'text-ge2-select';
						} else if (numberVo.ifExist && !numberVo.ifSelect) {
							numberVo.textGe = 'text-ge2';
						} else if (!numberVo.ifExist && numberVo.ifSelect) {
							numberVo.textGe = 'text-ge3-select';
						} else if (!numberVo.ifExist && !numberVo.ifSelect) {
							numberVo.textGe = 'text-ge3';
						} else {

						}
					} else {

					}

				});
				banknoteNumberGroupVo.banknoteNumberTenGroupList.push(banknoteNumberTen);
				if (banknoteNumberTen.banknoteQuantities > 0) {
					banknoteNumberGroupVo.banknoteTenBoxGroupList.push(banknoteNumberTen);
				}
			}
			if (baiGhppCount == 100) {
				banknoteNumberGroupVo.ifGhpp = true;
			}
			if (baiHhppCount == 100) {
				banknoteNumberGroupVo.ifHhpp = true;
			}
			tempList.push(banknoteNumberGroupVo);
		});
		console.log("tempList: " + JSON.stringify(tempList));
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
		font-size: 40rpx;
		// color: #FFC400;
		// margin-top: -20rpx;
		// margin-left: -17rpx;
		position: absolute;
		top: 0;
		right: 10rpx;
	}

	.image-onsale {
		position: absolute;
		top: 0;
		right: 0;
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
			// height: 206rpx;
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
				// height: 178rpx;
				background: linear-gradient(180deg, #FAECB8 0%, #FEFBEF 100%);
				border-radius: 12rpx 12rpx 0rpx 0rpx;
				margin-top: 17rpx;
				padding-left: 28rpx;
				padding-bottom: 24rpx;
				display: flex;
				flex-direction: column;
				align-items: flex-start;
				justify-content: center;

				.view-fuzzy {
					margin-top: 32rpx;

					// border: 1rpx solid;
					.text-ghname {
						font-family: PingFangSC, PingFang SC;
						font-weight: 400;
						font-size: 30rpx;
						color: #656565;
						line-height: 30rpx;
					}

					.text-ghzhi {
						font-family: PingFangSC, PingFang SC;
						font-weight: 600;
						font-size: 30rpx;
						color: #2C2E3A;
						line-height: 30rpx;
					}
				}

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
				// width: 448rpx;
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


		.view-wei-box {
			width: 750rpx;
			// height: 56rpx;
			padding-top: 24rpx;
			padding-bottom: 24rpx;
			display: flex;
			flex-direction: row;
			overflow-x: scroll;
			background: #FFFFFF;

			.wei-tag {
				flex-grow: 0;
				flex-shrink: 0;
				height: 54rpx;
				margin-left: 28rpx;
				padding-left: 20rpx;
				padding-right: 20rpx;

				border-radius: 28rpx;
				font-family: PingFangSC, PingFang SC;
				font-weight: 600;
				font-size: 26rpx;

				line-height: 26rpx;
				display: flex;
				justify-content: center;
				align-items: center;
			}

			.wei-tag-select {
				background: #FFF0DC;
				color: #BF7D2B;
			}

			.wei-tag-unselect {
				background: #F8F8F8;
				color: #2C2E3A;
			}
		}

		.view-page-shi-bai {
			flex: 1;
			width: 750rpx;
			display: flex;
			overflow-y: hidden;
		}

		.foot1 {
			width: 750rpx;
			padding-bottom: 50rpx;
			border-top: 1rpx solid #D8D8D8;

			.image-close {
				right: 0;
				bottom: 0;
				position: absolute;
				display: block;
				width: 32rpx;
				height: 36rpx;
				padding-left: 16rpx;
				padding-top: 18rpx;
				// border: 1rpx solid red;
			}

			.image-open {
				right: 0;
				bottom: 0;
				position: absolute;
				display: block;
				width: 32rpx;
				height: 36rpx;
				padding-left: 16rpx;
				padding-top: 18rpx;
				// border: 1rpx solid red;
			}

			.bai-box1 {
				height: 412rpx;
			}

			.bai-box2 {
				height: 145rpx;
			}

			.bai-box {
				width: 750rpx;

				margin-bottom: 22rpx;
				background: #FFFFFF;
				display: flex;
				flex-direction: row;

				.view-bai-group-height-1 {
					height: 410rpx;
				}

				.view-bai-group-height-2 {
					height: 143rpx;
				}

				.view-bai-group {
					flex: 0 0 202rpx;

					// height: 145rpx;
					// border-right: 1rpx solid #D8D8D8;
					display: flex;
					flex-direction: column;
					justify-content: center;
					align-items: center;
					position: relative;

					.text-bai-name {
						display: block;
						// margin-top: 100rpx;
						// margin-left: 24rpx;
						margin-top: 16rpx;
						width: 156rpx;
						font-family: PingFangSC, PingFang SC;
						font-weight: 600;
						font-size: 28rpx;
						line-height: 28rpx;
						text-align: center;
						font-style: normal;
					}

					.text-bai-num {
						display: block;
						width: 156rpx;
						// margin-left: 24rpx;
						margin-top: 12rpx;
						font-family: PingFangSC, PingFang SC;
						font-weight: 600;
						font-size: 24rpx;
						color: #ABABAB;
						line-height: 24rpx;
						text-align: center;
						font-style: normal;
					}

					.text-bai-price {
						display: block;
						// margin-left: 24rpx;
						margin-top: 28rpx;
						font-family: PingFangSC, PingFang SC;
						font-weight: 600;
						font-size: 34rpx;
						color: #EA3752;
						line-height: 24rpx;
						text-align: center;
					}

					.view-select-box {
						margin-top: 28rpx;
						display: flex;
						flex-direction: row;
						align-items: center;
						// justify-content: center;
						// border-style: solid;

						.view-select-quan {
							// margin-left: 24rpx;
							width: 44rpx;
							height: 24rpx;
							border: 4rpx solid #FFC400;
							border-radius: 50%;
						}

						.text-select {
							display: block;
							margin-left: 5rpx;
							font-family: PingFangSC, PingFang SC;
							font-weight: 600;
							font-size: 24rpx;
							color: #EA3752;
							line-height: 24rpx;
						}
					}

				}

				.shi-scroll-view {
					width: 546rpx;
					// height: 100%;
					white-space: nowrap;
					overflow-x: scroll;
					overflow-y: hidden;
				}

				.shi-scroll {
					// height: 412rpx;
					// overflow-x: scroll;
					// flex: 0 0 546rpx;
					width: 546rpx;
					display: flex;

					.shi-box1 {
						height: 410rpx;
					}

					.shi-box2 {
						height: 142rpx;
					}

					.shi-box {

						flex: 0 0 182rpx;

						.view-shi-group1 {
							height: 85rpx;
							border-bottom: 1rpx solid #D8D8D8;
						}

						.view-shi-group2 {
							height: 142rpx;
						}

						.view-shi-group {
							width: 182rpx;


							border-left: 1rpx solid #D8D8D8;
							display: flex;
							align-items: center;
							justify-content: space-around;

							.text-shi {
								display: flex;
								align-items: center;
								justify-content: center;
								width: 122rpx;
								height: 56rpx;
								border-radius: 8rpx;
							}
						}

						.ge-box {
							width: 182rpx;
							height: 325rpx;
							display: flex;
							flex-wrap: wrap;
							flex-direction: column;
							border-left: 1rpx solid #D8D8D8;

							.view-ge {
								width: 90rpx;
								height: 65rpx;
								display: flex;
								align-items: center;
								justify-content: center;
								position: relative;

								.text-ge {
									display: flex;
									align-items: center;
									justify-content: center;
									width: 66rpx;
									height: 36rpx;
									font-family: PingFangSC, PingFang SC;
									font-weight: 500;
									font-size: 28rpx;
								}
							}
						}
					}
				}
			}

			//百盒子全满
			.view-bai-group1 {
				background: rgba(255, 196, 0, 0.06)
			}

			//百盒子0到99
			.view-bai-group2 {
				background: #FFFFFF;
			}

			//十全满
			.text-shi1 {
				background: rgba(255, 196, 0, 0.06);
				color: #C8882F;
			}

			//十1到9
			.text-shi2 {
				background: #F8F8F8;
				color: #2C2E3A;
			}

			//十0
			.text-shi3 {
				background: rgba(31, 173, 243, 0.05);
				color: #1FADF3;
			}

			//个盒子全满
			.ge-box1 {
				background: rgba(255, 196, 0, 0.06)
			}

			//个盒子0到99
			.ge-box2 {
				background: #FFFFFF;
			}

			//百全满文字
			.text-bai-name1 {
				color: #C8882F;
			}

			//百1到99文字
			.text-bai-name2 {
				color: #2C2E3A;
			}

			//百0文字
			.text-bai-name3 {
				color: #1FADF3;
			}

			//个选择
			.text-user-ge1 {
				background: #FFC400;
				border-radius: 4rpx;
				color: #FFFFFF;
			}

			//个未选择
			.text-user-ge2 {
				border-radius: 4rpx;
				border: 2rpx solid #2C2E3A;
				color: #2C2E3A;
			}


			//十全满
			.text-ge1 {
				color: #2C2E3A;
			}

			//十1到9
			.text-ge2 {
				background: #FFFFFF;
				color: #2C2E3A;
			}

			//十0
			.text-ge3 {
				background: rgba(31, 173, 243, 0.05);
				color: #1FADF3;
			}

			//十全满选择
			.text-ge1-select {
				color: #2C2E3A;
				border: 4rpx solid #FFC400;
				border-radius: 50%;
			}

			//十1到9选择
			.text-ge2-select {
				background: #FFFFFF;
				color: #2C2E3A;
				border: 4rpx solid #FFC400;
				border-radius: 50%;
			}

			//十0选择
			.text-ge3-select {
				background: rgba(31, 173, 243, 0.05);
				color: #1FADF3;
				border: 4rpx solid #FFC400;
				border-radius: 50%;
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
				padding: 60rpx 20rpx;
				border-bottom: 1rpx solid #EAEAEA;
				font-family: PingFangSC, PingFang SC;
				font-weight: 400;
				font-size: 30rpx;
				color: #2C2E3A;
				line-height: 46rpx;
				white-space: pre-wrap;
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