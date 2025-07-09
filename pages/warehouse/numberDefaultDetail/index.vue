<template>
	<view class="container">
		<view class="header">
			<view class="header-little">
				<image @click="clickBack" class="back-button" src="/static/images/head/back_image.png"></image>
				<view class="title-xq">{{productName}}
					<image v-if="!ifEdit" @click="jumpJieshi" class="image-wenhao" src="/static/images/warehouse/numberDetail/direct.png" />
				</view>
				<image v-if="!ifEdit" @click="clickShaiXUan" class="image-shaixuan" src="/static/images/warehouse/numberDetail/shaixuan.png" />
				<text v-if="!ifEdit" @click="clickShaiXUan" class="title-shaixuan">筛选</text>
			</view>
			<view class="view-search" v-if="!ifEdit">
				<image class="image-search" src="/static/images/warehouse/numberDetail/search.png"></image>
				<input v-model="fuzzyStr" type="text" maxlength="10" class="number-serach-input" confirm-type="search" @input="clearNoNum" @confirm="clickSearch" placeholder="输入搜索号码" placeholder-style="font-family: PingFangSC, PingFang SC;font-weight: 500;font-size: 26rpx;color: #C2C2C2;line-height: 26rpx; margin-left: 15rpx;" />
				<image v-if="fuzzyStr" @click="clickClearNum" class="image-clear" src="/static/images/warehouse/numberDetail/num-clear.png"></image>
				<image class="image-split-line" src="/static/images/warehouse/numberDetail/split-line.png"></image>
				<text class="text-search" @click="clickSearch">搜索</text>
			</view>
			<view class="view-neck">
				<label v-if="!ifFirst" @click="clickEdit" class="label-glhm">{{ifEdit?'退出管理':'管理'}}</label>
				<view class="view-pp-hang" v-show="!ifEdit&&!ifEightEqual">
					<view class="text-xuanze-zi" :class="selectIndex==index?'text-xuanze-zi-select':''" @click="clickXuanze(index)" v-for="(item,index) in matchSelectList" :key="index">
						{{item}}
						<view class="view-heng-bottom" v-if="selectIndex==index"></view>
					</view>
				</view>
			</view>
			<view class="view-wei-box" v-if="!ifEdit&&selectIndex==2">
				<view class="wei-tag" :class="item.ifSelect?'wei-tag-select':'wei-tag-unselect'" v-for="(item,index) in weiList" :key="index" @click="clickWeiList(index)">
					{{item.name}}
				</view>
			</view>
		</view>
		<view class="view-no-baby" v-if="ifFirst">
			<image class="image-placeholder" src="../../../static/images/warehouse/placeholder_image.png">
			</image>
			<text class="text-shp" v-if="!selectIndex||selectIndex==0">仓库里还没宝贝呢，立马上新好品吧~</text>
			<text class="text-shp" v-else>暂时没有匹配到呢，立马添加更多宝贝吧~</text>
			<label @click="jumpAdd2()" class="label-add-baby">添加宝贝</label>
		</view>
		<view class="view-page-class" v-show="!ifFirst">
			<z-paging ref="paging" v-model="banknoteNumberGroupVoList" @query="queryList" :fixed="false" :default-page-no="0" :default-page-size="10" @onRefresh="refereshMethod">
				<template #refresher="{refresherStatus}">
					<customRefresher :status="refresherStatus" />
				</template>
				<template #loadingMoreNoMore>
					<customNomore />
				</template>

				<view class="foot1" v-if="!ifEdit">
					<view v-for="(bai,index) in banknoteNumberGroupVoList" :key="index">
						<view class="bai-box bai-box1" v-if="bai.ifDefault">
							<view class="view-bai-group view-bai-group-height-1" :class="bai.viewBaiGroup" @click="jumpDetailPop('3',bai.firstNumber,bai.lastNumber,bai.ifGhpp,bai.ifHhpp,bai.ifBeizhu)">
								<image v-if="selectIndex==1" class="image-ghpp" src="/static/images/warehouse/numberDetail/gh-to-pp.png" />
								<image v-if="selectIndex==2" class="image-ghpp" src="/static/images/warehouse/numberDetail/gh-to-hhpp.png" />
								<view class="text-bai-name" :class="bai.textBaiName">
									<text>{{tailNum&&selectIndex==2?bai.firstNumber.slice(0,-tailNum):bai.firstNumber}}</text>
									<text style="color: #FF5500;">{{tailNum&&selectIndex==2?bai.firstNumber.slice(-tailNum):''}}</text>
								</view>
								<text class="text-bai-num">共{{bai.banknoteQuantities}}张</text>
								<text class="text-bai-price">¥{{formatLittleNumber(bai.price)}}</text>
								<text class="text-bai-num">总计价格</text>
								<image @click.stop="switchState(index,false)" class="image-close" src="/static/images/warehouse/numberDetail/close.png"></image>
							</view>
							<scroll-view class="shi-scroll-view" scroll-x="true" scroll-y="false">
								<view class="shi-scroll">
									<view v-for="(shi,indexShi) in bai.banknoteNumberTenGroupList" :key="indexShi">
										<view class="shi-box shi-box1" v-if="(selectIndex==2&&shi.banknoteQuantities>0)||selectIndex!=2">
											<view class="view-shi-group view-shi-group1" @click="jumpDetailPop('2',shi.firstNumber,shi.lastNumber,shi.ifGhpp,shi.ifHhpp,shi.ifBeizhu)">
												<text class="text-shi" :class="shi.textShi">{{shi.tenNumber}}</text>
											</view>
											<view class="ge-box" :class="shi.geBox">
												<view @click="jumpDetailPop('1',ge.number,'',ge.ifGhpp,ge.ifHhpp,ge.ifBeizhu)" v-for="(ge,indexGe) in shi.numberList" :key="indexGe">
													<view class="view-ge" v-if="(selectIndex==2&&ge.ifExist)||selectIndex!=2">
														<text class="text-ge" :class="ge.textGe">{{ge.twoLast}}</text>
														<text v-if="ge.ifGhpp" class="view-xhd" style="color: #FFC400;">•</text>
														<text v-if="ge.ifHhpp" class="view-xhd" style="color: #FF5500;">•</text>
														<text v-if="ge.ifSelfTail8" class="view-xhd" style="color: #9700FF;">•</text>
													</view>
												</view>
											</view>
										</view>
									</view>
								</view>
							</scroll-view>
						</view>

						<view class="bai-box bai-box2" v-if="!bai.ifDefault">
							<view class="view-bai-group view-bai-group-height-2" :class="bai.viewBaiGroup" @click="jumpDetailPop('3',bai.firstNumber,bai.lastNumber,bai.ifGhpp,bai.ifHhpp,bai.ifBeizhu)">
								<image v-if="selectIndex==1" class="image-ghpp" src="/static/images/warehouse/numberDetail/gh-to-pp.png" />
								<image v-if="selectIndex==2" class="image-ghpp" src="/static/images/warehouse/numberDetail/gh-to-hhpp.png" />
								<!-- <view class="text-bai-name" :class="bai.textBaiName">{{bai.firstNumber}}</view> -->
								<view class="text-bai-name" :class="bai.textBaiName">
									<text>{{tailNum&&selectIndex==2?bai.firstNumber.slice(0,-tailNum):bai.firstNumber}}</text>
									<text style="color: #FF5500;">{{tailNum&&selectIndex==2?bai.firstNumber.slice(-tailNum):''}}</text>
								</view>
								<text class="text-bai-num">{{bai.banknoteQuantities}}张</text>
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
											<text class="text-shi" :class="shi.textShi">{{shi.tenNumber}}</text>
										</view>
										<view class="ge-box" :class="shi.geBox">
											<view class="view-ge" @click="clickQuanxuan('ge',index,indexShi,indexGe)" v-for="(ge,indexGe) in shi.numberList" :key="indexGe">
												<text v-if="!ge.ifExist" class="text-ge" :class="ge.textGe">{{ge.twoLast}}</text>
												<text v-else class="text-ge" :class="ge.ifSelectGe?'text-user-ge1':'text-user-ge2'">{{ge.twoLast}}</text>
												<image v-if="ge.ifExist&&ge.ifOnsale" src="/static/images/warehouse/numberDetail/on-sale.png" class="image-onsale"></image>
												<text v-if="ge.ifSelfTail8" class="view-xhd-left" style="color: #9700FF;">•</text>
												<text v-if="ge.ifHhpp" class="view-xhd-left" style="color: #FF5500;">•</text>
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
			<label class="class-sc class-opacity" v-if="userSelectCount==0">删除</label>
			<label class="class-sc" v-else @click="clickOpenPoupSc">删除</label>
			<label class="class-fb class-opacity" v-if="userSelectSaleCount==0||ifEightEqual">出售</label>
			<label class="class-fb" v-else @click="clickOpenPoupSale">出售</label>

		</view>
		<view>
			<uni-popup ref="popupDelete" type="center">
				<view class="view-popup-sc">
					<view class="view-delete-title">确认删除</view>
					<view class="view-tishi-kuang">您已选中{{userSelectCount}}张号码，确定要删除这{{userSelectCount}}张号码吗？</view>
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
					<view v-if="userSelectCount==userSelectSaleCount" class="view-tishi-kuang">您已选中{{userSelectSaleCount}}张号码，确定要出售这{{userSelectSaleCount}}张号码吗？</view>
					<view v-else class="view-tishi-kuang">您已选中{{userSelectCount}}张号码，其中有{{userSelectCount-userSelectSaleCount}}张在售，确定要出售剩余的{{userSelectSaleCount}}张号码吗？</view>
					<view class="view-qx" @click="clickClosePoupSale">重新选择</view>
					<view class="view-qd" @click="clickJumpSale">确定</view>
				</view>
			</uni-popup>
		</view>
		<NumberDetailPop v-if="numberDetailPop" @close="closePopNumberDetail" :crownType="numberCrownType" :numberFirst="numberFirst" :numberLast="numberLast" :ifBeizhu="ifBeizhu" :productName="productName" :productCategoryId="productCategoryId" />
		<NumberMixedMatch v-if="numberMixedMatchPop" @close="closePopNumberMixedMatch" :crownType="numberCrownType" :numberFirst="numberFirst" :numberLast="numberLast" :ifBeizhu="ifBeizhu" :productName="productName" :productCategoryId="productCategoryId" />
		<NumberDiscussPrice v-if="numberDiscussDetailPop" :numberFirst="numberFirst" @close="closePopDiscussNumberDetail" :productName="productName" :productCategoryId="productCategoryId" />
		<!-- 实名认证pop -->
		<custom-confirm ref="authPopDom" title="实名认证" @sumitEvent="goToNameAuth" :maskClick="false" confirmText="去实名">
			您还未实名认证，请先去实名哦～
		</custom-confirm>
		<FilterTag v-if="ifFilterTag" :productCategoryId="productCategoryId" @close="clickCloseTag" @updateTag="clickUpdateTag" />
		<AddBaby v-if="showAddBabyPop" :productCategoryId="productCategoryId" :productName="productName" @close="clickCloseAddBabyPop" />
		<sliderQRcode />
	</view>
</template>

<script setup>
	import { ref, reactive, computed, onMounted } from 'vue';
	import customRefresher from '@/components/custom-refresher/custom-refresher.vue';
	import customNomore from '@/components/custom-nomore/custom-nomore.vue';
	import NumberDetailPop from '@/components/numberDetailPop/NumberDetailPop.vue';
	import NumberDiscussPrice from '@/components/numberDetailPop/NumberDiscussPrice.vue';
	import NumberMixedMatch from '@/components/numberDetailPop/NumberMixedMatch.vue';
	import AddBaby from '@/components/addBaby/AddBaby.vue';
	import FilterTag from '@/components/filterTag/FilterTag.vue';
	import { BanknoteCaregoryEnum } from '@/enum/BanknoteCaregoryEnum.js'
	import { findDefaultNumberList, deleteStock } from '@/api/product/productTemp.js';
	import { onLoad, onShow } from "@dcloudio/uni-app";
	import store from '@/store';
	import { goToNameAuth } from '@/utils/common.js'

	const isAuthenticationBank = computed(() => [2, 3].includes(store.state.user.finishLevel))
	const paging = ref(null);
	const popupDelete = ref(null);
	const popupSale = ref(null);
	const popupBottom = ref(null);
	const popupZhiyin = ref(null);
	const ifEdit = ref(false);
	const ifEightEqual = ref(false);
	const ifQUanxuan = ref(false);
	const showAddBabyPop = ref(false);

	const ifFirst = ref(false);
	const weiList = ref([
		{ name: '尾3至8同号', code: 3, ifSelect: false },
		{ name: '尾4至8同号', code: 4, ifSelect: false },
		{ name: '尾5至8同号', code: 5, ifSelect: false },
		{ name: '尾6至8同号', code: 6, ifSelect: false },
		{ name: '尾7至8同号', code: 7, ifSelect: false },
		{ name: '尾8位', code: 8, ifSelect: false }
	]);

	const productTempId = ref('');
	const match = ref(0);
	const tailNum = ref(null);
	const productCategoryId = ref('');
	const productName = ref('');
	const crownType = ref('1');
	const fuzzyStr = ref('');
	const tagIds = ref([]);
	const tagNames = ref([]);
	const more = ref('0');
	const guigeTagId = ref('');
	const touhaoTagId = ref('');
	const weihaoTagId = ref('');
	const matchSelectList = ref([]);
	const selectIndex = ref(0);

	const ifFilterTag = ref(false);

	const deleteNumberList = reactive(new Set());
	const saleNumberList = reactive(new Set());
	const selectTail8List = reactive(new Set());
	const banknoteNumberGroupVoList = ref([]);
	const userSelectCount = ref(0);
	const userSelectSaleCount = ref(0);
	const existAllNumCount = ref(0);

	const numberDetailPop = ref(false);
	const numberDiscussDetailPop = ref(false);
	const numberMixedMatchPop = ref(false);
	const numberCrownType = ref('');
	const numberFirst = ref('');
	const numberLast = ref('');
	const ifYijia = ref(false);
	const ifBeizhu = ref(false);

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
			userSelectCount.value = 0;
			userSelectSaleCount.value = 0;
			existAllNumCount.value = 0;
		} else {
			console.log('非编辑刷新进来了')
		}

	}

	const clickShaiXUan = () => {
		ifFilterTag.value = true;
		fuzzyStr.value = '';
	};
	const clickCloseTag = () => {
		ifFilterTag.value = false;
	};
	const clickUpdateTag = (objVo) => {
		tagIds.value = objVo.tagIds;
		tagNames.value = objVo.tagNames;
		crownType.value = objVo.crownType;
		more.value = objVo.more;
		cilckNumberDetail();
	};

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

	const jumpAdd2 = () => {
		showAddBabyPop.value = true;
	};
	const clickCloseAddBabyPop = () => {
		showAddBabyPop.value = false;
	};

	const clickXuanze = (index) => {
		if (tailNum.value) {
			tailNum.value = null;
			for (let i = 0; i < weiList.value.length; i++) {
				if (tailNum.value = weiList.value[i].code) {
					weiList.value[i].ifSelect = false;
				}
			}
		}
		if (index == 0) {
			match.value = 0;
		} else if (index == 1) {
			match.value = 1;
		} else if (index == 2) {
			match.value = 2;
			weiList.value[0].ifSelect = true;
			tailNum.value = weiList.value[0].code;
		} else {}
		selectIndex.value = index;
		paging.value.reload();
	}

	const clickWeiList = (index) => {
		for (let i = 0; i < weiList.value.length; i++) {
			if (index == i) {
				weiList.value[i].ifSelect = true;
				tailNum.value = weiList.value[i].code;
			} else {
				weiList.value[i].ifSelect = false;
			}
		}
		paging.value.reload();
	}


	const queryList = (pageNo, pageSize) => {
		findDefaultNumberList({
			productTempId: productTempId.value,
			match: match.value,
			tailNum: tailNum.value,
			pageNum: pageNo,
			pageSize: pageSize,
			sortType: 1,
			isAsc: "asc",
			orderByColumn: "eightTop"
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
					paging.value.completeByNoMore(dealObj(newItems), false);
				} else {
					paging.value.completeByNoMore(dealObj(newItems), true);
				}
			}
		}).catch(res => {
			paging.value.complete(false);
		})
	};


	const jumpDetailPop = (crownType, first, last, ghpp, hhpp, ifbz) => {
		numberCrownType.value = crownType;
		numberFirst.value = first;
		numberLast.value = last;
		ifBeizhu.value = ifbz;

		if (selectIndex.value == 0) {
			// numberDetailPop.value = true;
			if (ifbz) {
				numberMixedMatchPop.value = true;
			} else {
				numberDetailPop.value = true;
			}
		} else if (selectIndex.value == 1) {
			if (ghpp) {
				numberDiscussDetailPop.value = true;
			} else {
				numberDetailPop.value = true;
			}
		} else if (selectIndex.value == 2) {
			if (hhpp) {
				numberMixedMatchPop.value = true;
			} else {
				numberDetailPop.value = true;
			}
		} else {
			numberDetailPop.value = true;
		}
	};

	const closePopNumberDetail = () => {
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


	const clickQuanxuan = (opeType, baiIndex, shiIndex, geindex) => {
		let baiVo = banknoteNumberGroupVoList.value[baiIndex];
		let shiVo = baiVo.banknoteNumberTenGroupList[shiIndex];
		let geVo = shiVo.numberList[geindex];
		switch (opeType) {
			case 'quan':
				ifQUanxuan.value = !ifQUanxuan.value;
				// console.log('ifQUanxuan.value:' + ifQUanxuan.value)
				if (ifQUanxuan.value) {
					let userSelectSaleCountTemp = 0;
					banknoteNumberGroupVoList.value.forEach((groupBai) => {
						groupBai.ifSelectBai = true;
						groupBai.userSelectCount = groupBai.banknoteQuantities;
						groupBai.banknoteNumberTenGroupList.forEach((groupShi) => {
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
						})
					});
					userSelectCount.value = existAllNumCount.value;
					userSelectSaleCount.value = userSelectSaleCountTemp;
				} else {
					banknoteNumberGroupVoList.value.forEach((groupBai) => {
						groupBai.ifSelectBai = false;
						groupBai.userSelectCount = 0;
						groupBai.banknoteNumberTenGroupList.forEach((groupShi) => {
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
						})
					});
					userSelectCount.value = 0;
					userSelectSaleCount.value = 0;
				}

				break;
			case 'bai':
				if (baiVo.banknoteQuantities == 0) {
					break;
				}
				if (!baiVo.ifSelectBai) {
					baiVo.ifSelectBai = true;
					baiVo.userSelectCount = baiVo.banknoteQuantities;
					baiVo.banknoteNumberTenGroupList.forEach((groupShi) => {
						groupShi.ifSelectShi = true;
						groupShi.userSelectCount = groupShi.banknoteQuantities;
						groupShi.numberList.forEach((groupGe) => {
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
					})
				} else {
					baiVo.ifSelectBai = false;
					baiVo.userSelectCount = 0;
					baiVo.banknoteNumberTenGroupList.forEach((groupShi) => {
						groupShi.ifSelectShi = false;
						groupShi.userSelectCount = 0;
						groupShi.numberList.forEach((groupGe) => {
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
					})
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
							baiVo.userSelectCount++;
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
							baiVo.userSelectCount--;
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
					baiVo.userSelectCount++;
					shiVo.userSelectCount++;
					if (!geVo.ifOnsale) {
						saleNumberList.add(geVo.number);
						userSelectSaleCount.value++;
					}
				} else {
					geVo.ifSelectGe = false;
					deleteNumberList.delete(geVo.number);
					userSelectCount.value--;
					baiVo.userSelectCount--;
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
		if (baiVo.userSelectCount == baiVo.banknoteQuantities) {
			baiVo.ifSelectBai = true;
		} else {
			baiVo.ifSelectBai = false;
		}
		if (userSelectCount.value == existAllNumCount.value) {
			ifQUanxuan.value = true;
		} else {
			ifQUanxuan.value = false;
		}

		console.log('userSelectSaleCount: ', userSelectSaleCount.value);
		console.log('userSelectCount: ', userSelectCount.value);
	};


	const clickDelete = () => {
		deleteForm.value.productCategoryId = productCategoryId.value;
		deleteForm.value.productTempId = productTempId.value;
		deleteForm.value.numbers = [...deleteNumberList];
		deleteStock(deleteForm.value, productCategoryId.value).then(res => {
			// console.log('res: ' + JSON.stringify(res));
			if (res.code == 200) {
				uni.showToast({
					title: res.msg,
					icon: 'none'
				})
				existAllNumCount.value = 0;
				userSelectCount.value = 0;
				userSelectSaleCount.value = 0;
				popupDelete.value.close();
				paging.value.reload();
			}
		})
	};


	const clickEdit = () => {
		ifEdit.value = !ifEdit.value;
	};

	const clearNoNum = (e) => {
		// 获取输入的值
		let value = e.detail.value;
		// 使用正则表达式替换所有非数字字符为空
		value = value.replace(/[^\d]/g, '');
		// 更新输入框的值
		fuzzyStr.value = value;
	};

	const clickSearch = () => {
		tagIds.value = [];
		tagNames.value = [];
		crownType.value = '1';
		more.value = '0';
		if (fuzzyStr.value.length < 3) {
			uni.showToast({
				title: '号码位数至少3位',
				icon: 'none'
			})
			return;
		}
		cilckNumberDetail();
	};
	const clickClearNum = () => {
		fuzzyStr.value = '';
	};

	const switchState = (index, stateBool) => {
		banknoteNumberGroupVoList.value[index].ifDefault = stateBool;
	};

	// 格式化函数：固定位数，补0
	const formatNumber = (wei, num) => {
		return num.toString().padStart(wei, '0');
	};
	// 格式化数字，保留两位小数
	const formatLittleNumber = (num) => {
		return num.toFixed(0);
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

	const cilckNumberDetail = () => {
		let tagIdsStr = encodeURIComponent(JSON.stringify(tagIds.value))
		let headTagStr = '';
		if (tagNames.value.length > 0) {
			for (let i = 0; i < tagNames.value.length; i++) {
				headTagStr = headTagStr + tagNames.value[i] + '、';
			}
			headTagStr = headTagStr.slice(0, -1);
		}

		if (crownType.value == '1' && !fuzzyStr.value && more.value != '1') {
			uni.navigateTo({
				url: '/pages/warehouse/findLooseNumberDetail/index?productTempId=' + productTempId.value +
					'&crownType=' + crownType.value + '&fuzzyStr=' + fuzzyStr.value + '&tagIds=' + tagIdsStr +
					'&productCategoryId=' + productCategoryId.value + '&tagNames=' + headTagStr + '&productName=' + productName.value
			});
		} else {
			uni.navigateTo({
				url: '/pages/warehouse/findNumberDetail/index?productTempId=' + productTempId.value +
					'&crownType=' + crownType.value + '&fuzzyStr=' + fuzzyStr.value + '' + '&tagIds=' +
					tagIdsStr + '&productCategoryId=' + productCategoryId.value + '&tagNames=' + headTagStr +
					'&more=' + more.value + '&productName=' + productName.value
			});
		}

	};


	onLoad((options) => {
		if (options) {
			productTempId.value = options.productTempId || "";
			productCategoryId.value = options.productCategoryId || "";
			productName.value = options.productName || "";

			if (BanknoteCaregoryEnum.LOONG_2024_BANKNOTE.code == productCategoryId.value) {
				// console.log('龙年纪念钞进来了')
				matchSelectList.value = ['全部', '龙钞匹配', '龙钞蛇钞匹配']
			} else if (BanknoteCaregoryEnum.SNAKE_2025_BANKNOTE.code == productCategoryId.value) {
				// console.log('蛇年纪念钞进来了')
				matchSelectList.value = ['全部', '蛇钞匹配', '蛇钞龙钞匹配']
			} else {
				// console.log('其他钞进来了')
				ifEightEqual.value = true;
			}
		}


	});
	onShow(() => {
		if (ifFirst.value) {
			paging.value.reload();
		}
	});
	onMounted(() => {
		let tishiFlag = uni.getStorageSync('open_long_tishi');
		if (!tishiFlag && !ifEightEqual.value) {
			popupZhiyin.value.open();
		}

	});
	const clickCloseZhiyin = () => {
		popupZhiyin.value.close();
	}
	const changeZhiyinPop = (e) => {
		if (!e.show) {
			uni.setStorageSync('open_long_tishi', 1)
		}
	}


	const dealObj = (obj) => {
		let banknoteNumberGroupList = obj;
		let tempList = [];
		banknoteNumberGroupList.forEach((group) => {
			let firstNumber = group.firstNumber;
			let banknoteQuantities = group.numberList.length;
			let sliceNum1 = parseInt(firstNumber.slice(1, -1), 10);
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
			let baiGhppCount = 0;
			let baiHhppCount = 0;
			const banknoteNumberGroupVo = {
				"firstNumber": firstNumber,
				"lastNumber": group.lastNumber,
				"eightTop": group.eightTop,
				"banknoteQuantities": banknoteQuantities,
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
				"banknoteNumberTenGroupList": [],
				"banknoteTenBoxGroupList": [],
			};
			if (banknoteQuantities > 0 && ifEdit.value && ifQUanxuan.value) {
				banknoteNumberGroupVo.ifSelectBai = true;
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
					let ifGhpp = false;
					let ifHhpp = false;
					let ifOnsale = false;
					let ifSelfTail8 = false;
					let ifAllTail8 = false;
					if (ifExist) {
						banknoteNumberTen.banknoteQuantities++;
						existAllNumCount.value++;
						ifHhpp = hhppSet.has(number);
						ifSelfTail8 = selfTail8Set.has(number);
						ifAllTail8 = allTail8Set.has(number);
						ifOnsale = onSaleSet.has(number);
						if (ifAllTail8) {
							console.log(number);
						}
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
						"ifSelectGe": false,
						"ifGhpp": ifGhpp,
						"ifHhpp": ifHhpp,
						"ifSelfTail8": ifSelfTail8,
						"ifAllTail8": ifAllTail8,
						"ifBeizhu": ifExist,
						"ifOnsale": ifOnsale,
						"textGe": ''
					}
					if (ifExist && ifEdit.value && ifQUanxuan.value) {
						userSelectCount.value++;
						numberVo.ifSelectGe = true;
						deleteNumberList.add(number);
						if (!ifOnsale) {
							saleNumberList.add(number);
							userSelectSaleCount.value++;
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
				}
				banknoteNumberTen.textShi = textShi;
				banknoteNumberTen.geBox = geBox;

				banknoteNumberTen.numberList.forEach((numberVo) => {
					if (ifFull == 1) {
						numberVo.textGe = 'text-ge1';
					} else if (ifFull == 3) {
						numberVo.textGe = 'text-ge3';
					} else if (ifFull == 2) {
						if (numberVo.ifExist) {
							numberVo.textGe = 'text-ge2';
						} else if (!numberVo.ifExist) {
							numberVo.textGe = 'text-ge3';
						}
					} else {}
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
		// console.log(JSON.stringify(tempList, null, 2))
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

	.image-onsale {
		position: absolute;
		top: 0;
		right: 0;
		width: 30rpx;
		height: 32rpx;
	}

	.view-xhd {
		font-size: 40rpx;
		right: 10rpx;
		top: 0rpx;
		position: absolute;
	}

	.view-xhd-left {
		font-size: 40rpx;
		left: 10rpx;
		top: 0rpx;
		position: absolute;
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
			// height: 302rpx;
			background: #FFFFFF;
			padding-bottom: 10rpx;


			.header-little {
				width: 750rpx;
				height: 60rpx;
				margin-top: 118rpx;
				display: flex;
				align-items: center;
				position: relative;

				.back-button {
					width: 48rpx;
					height: 48rpx;
					margin-left: 16rpx;
				}

				.title-xq {
					width: 550rpx;
					height: 34rpx;
					font-family: PingFangSC, PingFang SC;
					font-weight: 500;
					font-size: 34rpx;
					color: #2C2E3A;
					line-height: 34rpx;
					// text-align: left;
					// margin-left: 60rpx;
					position: absolute;
					left: 60rpx;
					display: flex;
					align-items: center;
					justify-content: center;
					// border: 1rpx solid;
				}

				.image-wenhao {
					width: 40rpx;
					height: 40rpx;
					margin-left: 10rpx;
				}

				.image-shaixuan {
					width: 30rpx;
					height: 30rpx;
					margin-left: 550rpx;
				}

				.title-shaixuan {
					font-family: PingFangSC, PingFang SC;
					font-weight: 500;
					font-size: 30rpx;
					color: #2C2E3A;
					line-height: 30rpx;
					text-align: left;
					font-style: normal;
					margin-left: 10rpx;
				}
			}

			.view-search {
				width: 694rpx;
				height: 72rpx;
				margin-top: 35rpx;
				margin-left: 28rpx;
				display: flex;
				flex-direction: row;
				align-items: center;
				background: #F8F8F8;
				border-radius: 12rpx;
				position: relative;

				// border-style: dotted;
				.image-search {
					width: 28rpx;
					height: 28rpx;
					position: absolute;
					left: 20rpx;
				}

				.image-clear {
					width: 84rpx;
					height: 72rpx;
					padding: 22rpx 28rpx;
					// background: #F8F8F8;
				}

				.image-split-line {
					width: 2rpx;
					height: 68rpx;
					margin-top: 2rpx;
					margin-bottom: 2rpx;
				}

				.number-serach-input {
					// width: 500rpx;
					height: 72rpx;
					padding-left: 64rpx;
					// border: 1rpx solid;
					flex: 1;


					font-family: PingFangSC, PingFang SC;
					font-weight: 500;
					font-size: 26rpx;
					line-height: 26rpx;
					// text-align: left;
					// font-style: normal;
				}

				.text-search {
					font-family: PingFangSC, PingFang SC;
					font-weight: 500;
					font-size: 30rpx;
					color: #FFC400;
					line-height: 30rpx;
					width: 108rpx;
					height: 72rpx;
					display: flex;
					align-items: center;
					justify-content: center;
				}
			}

			.view-neck {
				width: 750rpx;
				height: 60rpx;
				margin-top: 32rpx;
				// border: 1rpx solid;
				display: flex;
				align-items: center;
				position: relative;

				.view-pp-hang {
					height: 52rpx;
					display: flex;
					flex-direction: row;
					flex-wrap: nowrap;

					.text-xuanze-zi {
						font-weight: 400;
						font-size: 28rpx;
						color: #656565;
						line-height: 28rpx;
						display: flex;
						flex-direction: column;
						justify-content: space-between;
						align-items: center;
						position: relative;
						margin: 0 15rpx;

						// border: 1rpx solid;
						.view-heng-bottom {
							width: 60rpx;
							height: 8rpx;
							margin-top: 8rpx;
							background: linear-gradient(270deg, #FFFFFF 0%, #FFC400 100%);
							border-radius: 4rpx;
						}

						// 右上角的点
						&::after {
							content: '';
							position: absolute;
							top: -5rpx;
							right: -5rpx;
							width: 8rpx;
							height: 8rpx;
							border-radius: 100%;
						}

						&:nth-child(1) {
							margin-left: 30rpx;
						}

						&:nth-child(2)::after {
							background: #FFC400; // 第二个点的颜色
						}

						// 如果需要不同颜色的点
						&:nth-child(3)::after {
							background: #FF5500; // 第三个点的颜色
						}
					}

					.text-xuanze-zi-select {
						font-weight: 600;
						font-size: 30rpx;
						color: #2C2E3A;
						line-height: 30rpx;
					}

				}

				.image-kpp {
					width: 20rpx;
					height: 24rpx;
					margin-left: 4rpx;
				}

				.text-kpp {
					margin-left: 2rpx;
					font-family: PingFangSC, PingFang SC;
					font-weight: 600;
					font-size: 30rpx;
					color: #1FADF3;
					line-height: 30rpx;
					display: flex;
					align-items: center;
					justify-content: center;
				}

				.label-glhm {
					display: flex;
					align-items: center;
					justify-content: center;
					width: 162rpx;
					height: 52rpx;
					background: #FFC400;
					border-radius: 26rpx;

					font-family: PingFangSC, PingFang SC;
					font-weight: 600;
					font-size: 26rpx;
					color: #FFFFFF;
					line-height: 26rpx;
					position: absolute;
					right: 28rpx;
				}
			}

			.view-wei-box {
				// border: 1rpx solid;
				width: 750rpx;
				height: 56rpx;
				margin-top: 20rpx;
				display: flex;
				flex-direction: row;
				overflow-x: scroll;
				// margin-bottom: 18rpx;

				.wei-tag {
					// flex: 0 0 108rpx;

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


		.view-page-class {
			flex: 1;
			display: flex;
			// border: 1rpx solid;
			width: 750rpx;
			overflow-y: hidden;
			margin-top: 20rpx;
			// background: #FFFFFF;


		}

		.foot1 {
			width: 750rpx;
			padding-bottom: 50rpx;
			// border-top: 1rpx solid #D8D8D8;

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
					border-right: 1rpx solid #D8D8D8;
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

						.view-select-quan {
							margin-left: 24rpx;
							width: 44rpx;
							height: 24rpx;
							border: 4rpx solid #FFC400;
							border-radius: 50%;
						}

						.text-select {
							display: block;
							margin-left: 12rpx;
							font-family: PingFangSC, PingFang SC;
							font-weight: 600;
							font-size: 24rpx;
							color: #ABABAB;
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
					overflow-x: scroll;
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
						border-right: 1rpx solid #D8D8D8;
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


							// border-right: 1rpx solid #D8D8D8;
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
							// border-left: 1rpx solid #D8D8D8;

							.view-ge {
								width: 90rpx;
								height: 65rpx;
								display: flex;
								align-items: center;
								justify-content: center;
								position: relative;
								// border: 1rpx solid #D8D8D8;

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
			height: 326rpx;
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
				height: 146rpx;
				padding-left: 20rpx;
				padding-right: 20rpx;
				border-bottom: 1rpx solid #EAEAEA;
				font-family: PingFangSC, PingFang SC;
				font-weight: 400;
				font-size: 30rpx;
				color: #2C2E3A;
				line-height: 46rpx;
				display: flex;
				align-items: center;
				justify-content: center;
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


		.view-ppts {
			width: 480rpx;
			height: 384rpx;
			margin-left: 48rpx;
			margin-top: 290rpx;
		}

	}
</style>