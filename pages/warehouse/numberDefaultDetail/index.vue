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
				<input v-model="fuzzyStr" type="text" maxlength="10" class="number-serach-input" placeholder="输入搜索号码" />
				<text class="text-search" @click="clickSearch">搜索</text>
			</view>
			<view class="view-neck" v-if="!ifFirst">
				<view class="view-pp" @click="clickPipei">
					<view class="text-kpp">{{matchSelectList[selectIndex]}}
						<image class="image-kpp" src="/static/images/warehouse/numberDetail/up_down_blue.png"></image>
					</view>
				</view>

				<label @click="clickEdit" class="label-glhm">{{ifEdit?'退出管理':'管理'}}</label>
			</view>
		</view>
		<view class="view-no-baby" v-if="ifFirst">
			<image class="image-placeholder" src="../../../static/images/warehouse/placeholder_image.png">
			</image>
			<text class="text-shp">仓库里还没宝贝呢，立马上新好品吧</text>
			<label @click="jumpAdd()" class="label-add-baby">添加宝贝</label>
		</view>
		<view class="view-page-class" v-show="!ifFirst">
			<z-paging ref="paging" v-model="banknoteNumberGroupVoList" @query="queryList" :fixed="false" :default-page-no="0" :default-page-size="10">
				<template #refresher="{refresherStatus}">
					<customRefresher :status="refresherStatus" />
				</template>
				<template #loadingMoreNoMore>
					<customNomore />
				</template>

				<view class="foot1" v-if="!ifEdit">
					<view v-for="(bai,index) in banknoteNumberGroupVoList" :key="index">
						<view class="bai-box bai-box1" v-if="bai.ifDefault">
							<view class="view-bai-group view-bai-group-height-1" :class="bai.viewBaiGroup" @click="jumpDetailPop('3',bai.firstNumber,bai.lastNumber,bai.ifYijia,true)">
								<image v-if="bai.ifContainGhpp&&selectIndex!=2" class="image-ghpp" src="/static/images/warehouse/numberDetail/gh-to-pp.png" />
								<text class="text-bai-name" :class="bai.textBaiName">{{bai.firstNumber}}</text>
								<text class="text-bai-num">共{{bai.banknoteQuantities}}张</text>
								<text class="text-bai-price">¥{{formatLittleNumber(bai.price)}}</text>
								<text class="text-bai-num">总计价格</text>
								<image @click.stop="switchState(index,false)" class="image-close" src="/static/images/warehouse/numberDetail/close.png"></image>
							</view>
							<scroll-view class="shi-scroll-view" scroll-x="true" scroll-y="false">
								<view class="shi-scroll">
									<view v-for="(shi,indexShi) in bai.banknoteNumberTenGroupList" :key="indexShi">
										<view class="shi-box shi-box1" v-if="(selectIndex==2&&shi.banknoteQuantities>0)||selectIndex!=2">
											<view class="view-shi-group view-shi-group1" @click="jumpDetailPop('2',shi.firstNumber,shi.lastNumber,shi.ifYijia,shi.banknoteQuantities>0)">
												<text class="text-shi" :class="shi.textShi">{{shi.tenNumber}}</text>
											</view>
											<view class="ge-box" :class="shi.geBox">
												<view @click="jumpDetailPop('1',ge.number,'',ge.ifYijia,ge.ifExist)" v-for="(ge,indexGe) in shi.numberList" :key="indexGe">
													<view class="view-ge" v-if="(selectIndex==2&&ge.ifExist)||selectIndex!=2">
														<text class="text-ge" :class="ge.textGe">{{ge.twoLast}}</text>
														<text v-if="ge.ifGhpp" class="view-xhd">•</text>
													</view>
												</view>
											</view>
										</view>
									</view>
								</view>
							</scroll-view>
						</view>

						<view class="bai-box bai-box2" v-if="!bai.ifDefault">
							<view class="view-bai-group view-bai-group-height-2" :class="bai.viewBaiGroup" @click="jumpDetailPop('3',bai.firstNumber,bai.lastNumber,bai.ifYijia,true)">
								<image v-if="bai.ifContainGhpp&&selectIndex!=2" class="image-ghpp" src="/static/images/warehouse/numberDetail/gh-to-pp.png" />
								<text class="text-bai-name" :class="bai.textBaiName">{{bai.firstNumber}}</text>
								<text class="text-bai-num">{{bai.banknoteQuantities}}张</text>
								<image @click.stop="switchState(index,true)" class="image-open" src="/static/images/warehouse/numberDetail/open.png"></image>
							</view>
							<scroll-view class="shi-scroll-view" scroll-x="true" scroll-y="false">
								<view class="shi-scroll">
									<view class="shi-box shi-box2" v-for="(shi,indexShi) in bai.banknoteTenBoxGroupList" :key="indexShi" @click="jumpDetailPop('2',shi.firstNumber,shi.lastNumber,shi.ifYijia,shi.banknoteQuantities>0)">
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

		<view>
			<uni-popup ref="popup" type="top" @change="listenerShaiPop">
				<view class="view-popup">
					<view class="pop-header">
						<image @click="closePopup" class="pop-back-image" src="/static/images/head/back_image.png" />
						<text class="pop-title-xq">全部筛选</text>
					</view>
					<view class="pop-view-body">
						<view class="pop-tab-view">
							<text @click="checkTab(1)" :class="tabLeft">号码</text>
							<text @click="checkTab(2)" :class="tabRight">更多</text>
						</view>
						<view v-if="selectTab==1" class="view-tag-1">
							<text class="text-title">类型</text>
							<view class="view-tag-box">
								<text @click="checkTag(1)" :class="selectCPTag ==1 ?'text-tag-select':'text-tag-unselect'">散钞</text>
								<text @click="checkTag(2)" :class="selectCPTag ==2 ?'text-tag-select':'text-tag-unselect'">标十</text>
								<text @click="checkTag(3)" :class="selectCPTag ==3 ?'text-tag-select':'text-tag-unselect'">标百</text>
							</view>
							<view v-for="(item,index) in hmTagList">
								<text class="text-title">{{item.name}}</text>
								<view class="view-tag-box">
									<text v-for="(tag,indexTag) in item.list" :class="tag.ifSelect?'text-tag-select':'text-tag-unselect'" @click="clickHMXZ(tag.id,index,indexTag,tag.name)">{{tag.name}}</text>
								</view>
							</view>
						</view>
						<view v-if="selectTab==1" class="view-tag-lab">
							<label class="label-cz" @click="clickCZ">重置</label>
							<label class="label-wc" @click="clickWC">完成</label>
						</view>
						<view v-if="selectTab==2" class="view-tag-2">
							<text @click="clickMoreQD(tag.id,tag.name)" v-for="(tag,index) in tagObj.more[0].list" class="text-tag-unselect">{{tag.name}}</text>
						</view>
					</view>
				</view>
			</uni-popup>
		</view>
		<view class="view-popup-bottom" v-if="ifEdit">
			<view class="view-box1" @click="clickQuanxuan('quan',0,0,0)">
				<image v-if="ifQUanxuan" class="image-xieyi" src="/static/images/login/xieyi_.png"></image>
				<view v-else class="view-quan"></view>
				<text class="text-quanxuan">全选</text>
			</view>
			<label class="class-sc class-opacity" v-if="userSelectCount==0">删除</label>
			<label class="class-sc" v-else @click="clickOpenPoupSc">删除</label>
			<label class="class-fb class-opacity" v-if="userSelectCount==0">出售</label>
			<label class="class-fb" v-else @click="clickJumpSc">出售</label>

		</view>
		<view>
			<uni-popup ref="popupDelete" type="center">
				<view class="view-popup-sc">
					<view class="view-tishi-kuang">确定要删除这{{userSelectCount}}张吗？</view>
					<view class="view-qx" @click="clickClosePoupSc">取消</view>
					<view class="view-qd" @click="clickDelete">确定</view>
				</view>
			</uni-popup>
		</view>
		<view>
			<uni-popup ref="popChaxun" type="left" mask-background-color="rgba(248, 248, 248, 0)">
				<view class="pop-chaxun">
					<image class="image-heijian" src="/static/images/warehouse/numberDetail/white_jian.png"></image>
					<view class="view-box">
						<text class="text-xuanze-zi" :class="selectIndex==index?'text-xuanze-zi-select':''" @click="clickXuanze(index)" v-for="(item,index) in matchSelectList" :key="index">{{item}}</text>
					</view>
				</view>
			</uni-popup>
		</view>
		<NumberDetailPop v-if="numberDetailPop" @close="closePopNumberDetail" :crownType="numberCrownType" :numberFirst="numberFirst" :numberLast="numberLast" :ifYijia="ifYijia" :ifBeizhu="ifBeizhu" :productName="productName" />
		<NumberMixedMatch v-if="numberMixedMatchPop" @close="closePopNumberMixedMatch" :crownType="numberCrownType" :numberFirst="numberFirst" :numberLast="numberLast" :ifYijia="ifYijia" :ifBeizhu="ifBeizhu" :productName="productName" />
		<NumberDiscussPrice v-if="numberDiscussDetailPop" :numberFirst="numberFirst" @close="closePopDiscussNumberDetail" :productName="productName" />
		<!-- 实名认证pop -->
		<custom-confirm ref="authPopDom" title="实名认证" @sumitEvent="goToNameAuth" :maskClick="false" confirmText="去实名">
			您还未实名认证，请先去实名哦～
		</custom-confirm>
	</view>
</template>

<script setup>
	import {
		ref,
		reactive,
		computed,
		onMounted
	} from 'vue';
	import customRefresher from '@/components/custom-refresher/custom-refresher.vue';
	import customNomore from '@/components/custom-nomore/custom-nomore.vue';
	import NumberDetailPop from '@/components/numberDetailPop/NumberDetailPop.vue';
	import NumberDiscussPrice from '@/components/numberDetailPop/NumberDiscussPrice.vue';
	import NumberMixedMatch from '@/components/numberDetailPop/NumberMixedMatch.vue';
	import { BanknoteCaregoryEnum } from '@/enum/BanknoteCaregoryEnum.js'
	import {
		findDefaultNumberList,
		deleteStock
	} from '@/api/product/productTemp.js';
	import {
		getLoongBanknoteTags
	} from '@/api/product/select.js';
	import {
		onLoad,
		onShow
	} from "@dcloudio/uni-app";
	import store from '@/store';
	import { goToNameAuth } from '@/utils/common.js'

	const isAuthenticationBank = computed(() => [2,3].includes(store.state.user.finishLevel))
	const paging = ref(null);
	const popup = ref(null);
	const popupDelete = ref(null);
	const popupBottom = ref(null);
	const popChaxun = ref(null);
	const ifEdit = ref(false);
	const ifQUanxuan = ref(false);

	const ifFirst = ref(false);

	const productTempId = ref('');
	const match = ref(0);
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


	const tagObj = ref([]);
	const hmTagList = ref([]);
	const deleteNumberList = reactive(new Set());
	const banknoteNumberGroupVoList = ref([]);
	const userSelectCount = ref(0);
	const existAllNumCount = ref(0);

	const tabLeft = ref(['text-tab-select', 'text-tab-select-left']);
	const tabRight = ref(['text-tab-unselect', 'text-tab-unselect-right']);
	const selectTab = ref(1);
	const selectCPTag = ref(1);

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
	const clickJumpSc = () => {
		//是否绑定银行卡判断
		console.log('实名认证判断==', isAuthenticationBank.value)
		if (!isAuthenticationBank.value) {
			authPopDom.value.open()
			return
		}

		deleteForm.value.productCategoryId = productCategoryId.value;
		deleteForm.value.productTempId = productTempId.value;
		deleteForm.value.productName = productName.value;
		deleteForm.value.numbers = [...deleteNumberList];
		console.log(JSON.stringify(deleteForm.value))
		uni.navigateTo({
			url: '/pages/information/MyPublish/detail?sellVo=' + encodeURIComponent(JSON.stringify(deleteForm.value))
		})
	}
	const clickOpenPoupSc = () => {
		popupDelete.value.open()
	}
	const clickClosePoupSc = () => {
		popupDelete.value.close()
	}

	const jumpAdd = () => {
		// matchSuccessList.value = [{type:'1',firstNumber:'J012345671',lastNumber:'J012345680'}];
		// tag100AddedList.value = [{firstNumber:'J012345671',lastNumber:'J012345680'}];
		// popupPeihao.value.open();
		// popupPeihao100.value.open();
		uni.navigateTo({
			url: '/pages/warehouse/addWarehouse/index'
		});
	};

	const clickPipei = () => {
		// if (match.value == 0) {
		// 	match.value = 1;
		// } else if (match.value == 1) {
		// 	match.value = 0;
		// } else {}
		// paging.value.reload();
		popChaxun.value.open();
	}
	const clickXuanze = (index) => {
		if (index == 0) {
			match.value = 0;
		} else if (index == 1) {
			match.value = 1;
		} else if (index == 2) {
			match.value = 1;
		} else {}
		selectIndex.value = index;
		paging.value.reload();
		popChaxun.value.close();
	}


	const queryList = (pageNo, pageSize) => {
		// console.log('pageNo:' + (pageNo));
		// console.log('pageSize:' + pageSize);
		// console.log('match.value:' + match.value);
		findDefaultNumberList({
			productTempId: productTempId.value,
			match: selectIndex.value,
			pageNum: pageNo,
			pageSize: pageSize,
			sortType: 1,
			isAsc: "asc",
			orderByColumn: "eightTop"
		}).then(res => {
			console.log('res: ' + JSON.stringify(res))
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

	const jumpDetailPop = (crownType, first, last, yj, ifbz) => {
		numberCrownType.value = crownType;
		numberFirst.value = first;
		numberLast.value = last;
		ifYijia.value = yj;
		ifBeizhu.value = ifbz;
		// console.log('进来了跳转:'+ifbz)
		if (yj) {
			numberDiscussDetailPop.value = true;
		} else if (ifbz) {
			numberMixedMatchPop.value = true;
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
					banknoteNumberGroupVoList.value.forEach((groupBai) => {
						groupBai.ifSelectBai = true;
						groupBai.userSelectCount = groupBai.banknoteQuantities;
						groupBai.banknoteNumberTenGroupList.forEach((groupShi) => {
							groupShi.ifSelectShi = true;
							groupShi.userSelectCount = groupShi.banknoteQuantities;
							groupShi.numberList.forEach((groupGe) => {
								groupGe.ifSelectGe = true;
								// console.log('groupGe.number:'+groupGe.number)
								deleteNumberList.add(groupGe.number);
							})
						})
					});
					userSelectCount.value = existAllNumCount.value;
				} else {
					banknoteNumberGroupVoList.value.forEach((groupBai) => {
						groupBai.ifSelectBai = false;
						groupBai.userSelectCount = 0;
						groupBai.banknoteNumberTenGroupList.forEach((groupShi) => {
							groupShi.ifSelectShi = false;
							groupShi.userSelectCount = 0;
							groupShi.numberList.forEach((groupGe) => {
								groupGe.ifSelectGe = false;
								// console.log('groupGe.number:'+groupGe.number)
								deleteNumberList.delete(groupGe.number);
							})
						})
					});
					userSelectCount.value = 0;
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
				} else {
					geVo.ifSelectGe = false;
					deleteNumberList.delete(geVo.number);
					userSelectCount.value--;
					baiVo.userSelectCount--;
					shiVo.userSelectCount--;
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
	};


	const clickDelete = () => {
		// console.log('删除deleteNumberList:')
		// console.log([...deleteNumberList]);
		deleteForm.value.productCategoryId = productCategoryId.value;
		deleteForm.value.productTempId = productTempId.value;
		deleteForm.value.numbers = [...deleteNumberList];
		deleteStock(deleteForm.value).then(res => {
			// console.log('res: ' + JSON.stringify(res));
			if (res.code == 200) {
				uni.showToast({
					title: res.msg,
					icon: 'none'
				})
				ifEdit.value = false;
				paging.value.reload();
				popupDelete.value.close();
			}
		})
	};
	const clickShaiXUan = (e) => {
		popup.value.open();
		fuzzyStr.value = '';
	};
	const closePopup = () => {
		popup.value.close()
	}

	const clickEdit = () => {
		ifEdit.value = !ifEdit.value;
	};
	const checkTag = (num) => {
		selectCPTag.value = num;
		if (num == 1) {
			hmTagList.value = tagObj.value.san;
			crownType.value = '1';
		} else if (num == 2) {
			hmTagList.value = tagObj.value.shi;
			crownType.value = '2';
		} else if (num == 3) {
			hmTagList.value = tagObj.value.bai;
			crownType.value = '3';
		} else {

		}

		tagObj.value.san.forEach(m => {
			m.list.forEach(n => {
				n.ifSelect = false;
			})
		});
		tagObj.value.shi.forEach(m => {
			m.list.forEach(n => {
				n.ifSelect = false;
			})
		});
		tagObj.value.bai.forEach(m => {
			m.list.forEach(n => {
				n.ifSelect = false;
			})
		});
		tagIds.value = [];
		tagNames.value = [];
	};
	const checkTab = (num) => {
		selectTab.value = num;
		if (num == 1) {
			tabLeft.value = ['text-tab-select', 'text-tab-select-left'];
			tabRight.value = ['text-tab-unselect', 'text-tab-unselect-right'];
			selectCPTag.value = 1;
			tagIds.value = [];
			tagNames.value = [];
			more.value = '0';
		} else {
			tabLeft.value = ['text-tab-unselect', 'text-tab-unselect-left'];
			tabRight.value = ['text-tab-select', 'text-tab-select-right'];
			selectCPTag.value = 1;
			tagIds.value = [];
			tagNames.value = [];
			more.value = '1';
			tagObj.value.san.forEach(m => {
				m.list.forEach(n => {
					n.ifSelect = false;
				})
			});
			tagObj.value.shi.forEach(m => {
				m.list.forEach(n => {
					n.ifSelect = false;
				})
			});
			tagObj.value.bai.forEach(m => {
				m.list.forEach(n => {
					n.ifSelect = false;
				})
			});
		}
	};

	const clickCZ = () => {
		selectCPTag.value = 1;
		crownType.value = '1';
		tagIds.value = [];
		tagNames.value = [];

		// console.log('tagObj.value:'+JSON.stringify(tagObj.value))

		tagObj.value.san.forEach(m => {
			m.list.forEach(n => {
				n.ifSelect = false;
			})
		});
		tagObj.value.shi.forEach(m => {
			m.list.forEach(n => {
				n.ifSelect = false;
			})
		});
		tagObj.value.bai.forEach(m => {
			m.list.forEach(n => {
				n.ifSelect = false;
			})
		});


		hmTagList.value = tagObj.value.san;

	};
	const clickWC = () => {
		cilckNumberDetail();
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
	const clickMoreQD = (tagId, tagName) => {
		// console.log('tagId gd:' + tagId)
		tagIds.value.push(tagId);
		tagNames.value.push(tagName);
		cilckNumberDetail();
	};
	const clickHMXZ = (tagId, index, indexTag, tagName) => {
		// console.log('tagId hm:' + tagId)
		let hmTag = hmTagList.value[index];
		let tagList = hmTag.list;
		tagList.forEach(p => {
			if (tagId != p.id && p.ifSelect) {
				tagIds.value = tagIds.value.filter(item => item != p.id);
				tagNames.value = tagNames.value.filter(item => item != p.name);
				p.ifSelect = false;
			}
			if (tagId == p.id && !p.ifSelect) {
				tagIds.value.push(tagId);
				tagNames.value.push(tagName);
				p.ifSelect = true;
			}
		})

		// console.log('tagIds.value:' + JSON.stringify(tagIds.value))
	};
	const switchState = (index, stateBool) => {
		banknoteNumberGroupVoList.value[index].ifDefault = stateBool;
	};
	const listenerShaiPop = (e) => {
		if (!e.show) {
			fuzzyStr.value = '';
		} else {
			tagIds.value = [];
			tagNames.value = [];
		}
	}
	// 格式化函数：固定位数，补0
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
				console.log('龙年纪念钞进来了')
				matchSelectList.value = ['全部', '龙钞匹配', '龙钞蛇钞匹配']
			} else if (BanknoteCaregoryEnum.SNAKE_2025_BANKNOTE.code == productCategoryId.value) {
				console.log('蛇年纪念钞进来了')
				matchSelectList.value = ['全部', '蛇钞匹配', '蛇钞龙钞匹配']
			} else {
				console.log('其他钞进来了')
			}
		}


		getLoongBanknoteTags().then(res => {
			// console.log('res: ' + JSON.stringify(res))
			tagObj.value = res.data;
			hmTagList.value = tagObj.value.san;
		})

	});
	onShow(() => {
		if (selectTab.value == 2) {
			tagIds.value = [];
			tagNames.value = [];
		}
		if (ifFirst.value) {
			paging.value.reload();
		}

	});


	const dealObj = (obj) => {
		let banknoteNumberGroupList = obj;
		let tempList = [];
		banknoteNumberGroupList.forEach((group) => {
			let firstNumber = group.firstNumber;
			let banknoteQuantities = group.numberList.length;
			let sliceNum1 = parseInt(firstNumber.slice(1, -1), 10);
			const ownerSet = new Set(group.numberList || []);
			const ghppSet = new Set(group.stockAllList || []);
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
				"ifYijia": false,
				"banknoteNumberTenGroupList": [],
				"banknoteTenBoxGroupList": [],
			};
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
					"ifYijia": false,
					"numberList": []
				};

				let tenPpCount = 0;
				for (let ge = 0; ge < 10; ge++) {
					let twoLast = formatNumber(2, ten * 10 + ge + 1);
					if (twoLast == '100') {
						twoLast = '00';
					}
					let number = 'J' + formatNumber(9, sliceNum2 * 10 + 1 + ge);
					const ifExist = ownerSet.has(number);
					let ifGhpp = false;
					if (ifExist) {
						banknoteNumberTen.banknoteQuantities++;
						existAllNumCount.value++;
					} else {
						ifGhpp = ghppSet.has(number);
						if (ifGhpp) {
							banknoteNumberGroupVo.ifContainGhpp = true;
							tenPpCount += 1;
						}
					}
					// }
					const numberVo = {
						"number": number,
						"oneLast": ge + 1,
						"twoLast": twoLast,
						"ifExist": ifExist,
						"ifSelectGe": false,
						"ifGhpp": ifGhpp,
						"ifYijia": ifGhpp,
						"textGe": ''
					}
					banknoteNumberTen.numberList.push(numberVo);
				}
				if (tenPpCount == 10) {
					banknoteNumberTen.ifYijia = true;
				}
				let textShi = '';
				let geBox = '';
				let ifFull = 0;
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
		font-size: 40rpx;
		color: #FFC400;
		// margin-top: -20rpx;
		// margin-left: -17rpx;
		right: 0rpx;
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
			padding-bottom: 28rpx;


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
				width: 750rpx;
				height: 75rpx;
				margin-top: 35rpx;
				display: flex;
				flex-direction: row;
				align-items: center;

				// border-style: dotted;
				.image-search {
					width: 26.42rpx;
					height: 26.42rpx;
					position: absolute;
					left: 50rpx;
				}

				.number-serach-input {
					width: 586rpx;
					height: 72rpx;
					margin-left: 28rpx;
					padding-left: 60rpx;
					// padding-top: 22rpx;
					// padding-bottom: 22rpx;
					background: #F8F8F8;
					// border-radius: 12rpx;
					border-top-left-radius: 12rpx;
					border-bottom-left-radius: 12rpx;

					font-family: PingFangSC, PingFang SC;
					font-weight: 500;
					font-size: 26rpx;
					// color: #C2C2C2;
					line-height: 26rpx;
					text-align: left;
					font-style: normal;
				}

				.text-search {
					// margin-left: 28rpx;
					font-family: PingFangSC, PingFang SC;
					font-weight: 500;
					font-size: 30rpx;
					color: #FFC400;
					line-height: 30rpx;
					background: #F8F8F8;
					border-top-right-radius: 12rpx;
					border-bottom-right-radius: 12rpx;
					// text-align: left;
					// font-style: normal;
					width: 108rpx;
					height: 72rpx;
					border-left: 2rpx dashed #D8D8D8;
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
				justify-content: space-between;
				padding-left: 28rpx;
				padding-right: 28rpx;

				.view-pp {
					display: flex;
					align-items: center;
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
					// text-align: left;
					font-style: normal;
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
				width: 448rpx;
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
				// left: 90rpx;
				// top: 93rpx;
				// position: relative;
				right: 0;
				bottom: 0;
				position: absolute;
				display: block;
				width: 16rpx;
				height: 18rpx;
			}

			.image-open {
				// left: 90rpx;
				// top: 30rpx;
				right: 0;
				bottom: 0;
				position: absolute;
				display: block;
				width: 16rpx;
				height: 18rpx;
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


		.view-popup {
			width: 750rpx;
			height: 1102rpx;
			background: #F8F8F8;
			border-radius: 0rpx 0rpx 20rpx 20rpx;
			display: flex;
			flex-direction: column;

			.pop-header {
				width: 750rpx;
				height: 50rpx;
				margin-top: 118rpx;
				// border-style: solid;
				display: flex;
				align-items: center;

				.pop-back-image {
					width: 48rpx;
					height: 48rpx;
					margin-left: 16rpx;
				}

				.pop-title-xq {
					margin-left: 244rpx;
					font-family: PingFangSC, PingFang SC;
					font-weight: 500;
					font-size: 34rpx;
					color: #2C2E3A;
					line-height: 34rpx;
				}
			}

			.pop-view-body {
				width: 694rpx;
				height: 864rpx;
				background: #FFFFFF;
				margin-left: 28rpx;
				margin-top: 46rpx;
				border-radius: 12rpx 12rpx 12rpx 12rpx;

				.pop-tab-view {
					width: 694rpx;
					height: 96rpx;
					background: #F8F8F8;
					display: flex;

					.text-tab-select {
						background-size: cover;
						background-position: center;
						display: flex;
						width: 368rpx;
						height: 94rpx;
						align-items: center;
						justify-content: center;
						font-family: PingFangSC, PingFang SC;
						font-weight: 600;
						font-size: 32rpx;
						color: #2C2E3A;
						line-height: 32rpx;
					}

					.text-tab-select-right {
						background-image: url('/static/images/warehouse/numberDetail/right-check.png');
						z-index: 1;
						margin-left: -18rpx;
					}

					.text-tab-select-left {
						background-image: url('/static/images/warehouse/numberDetail/left-check.png');
					}

					.text-tab-unselect {
						display: flex;
						margin-top: 14rpx;
						width: 344rpx;
						height: 80rpx;
						align-items: center;
						justify-content: center;
						background: linear-gradient(180deg, #E0E0E0 0%, #F3F3F3 100%);
						font-family: PingFangSC, PingFang SC;
						font-weight: 400;
						font-size: 28rpx;
						color: #2C2E3A;
						line-height: 28rpx;
					}

					.text-tab-unselect-left {
						z-index: 2;
						border-radius: 12rpx 0rpx 12rpx 0rpx;
					}

					.text-tab-unselect-right {
						margin-left: -18rpx;
						border-radius: 0rpx 12rpx 0rpx 12rpx;
					}
				}

				.view-tag-1 {
					width: 694rpx;
					height: 644rpx;
					// border: 1rpx solid red;
					overflow-y: scroll;
				}

				.view-tag-lab {
					margin-top: 20rpx;
					display: flex;
					justify-content: space-around;

					.label-cz {
						display: inline-flex;
						align-items: center;
						justify-content: center;
						width: 308rpx;
						height: 84rpx;
						border-radius: 42rpx;
						border: 2rpx solid #FFC400;

						font-family: PingFangSC, PingFang SC;
						font-weight: 600;
						font-size: 30rpx;
						color: #FFC400;
						line-height: 42rpx;
					}

					.label-wc {
						display: inline-flex;
						align-items: center;
						justify-content: center;
						width: 308rpx;
						height: 84rpx;
						border-radius: 42rpx;
						background: #FFC400;

						font-family: PingFangSC, PingFang SC;
						font-weight: 600;
						font-size: 30rpx;
						color: #FFFFFF;
						line-height: 42rpx;
					}
				}

				.view-tag-2 {
					// padding-top: 400rpx;
					width: 694rpx;
					height: 770rpx;
					// border: 1rpx solid red;
					display: flex;
					flex-wrap: wrap;
					// justify-content: space-between;
					align-content: flex-start;
					overflow-y: scroll;
				}

				.text-tag-unselect {
					padding: 12rpx 28rpx;
					margin: 10rpx 20rpx 10rpx 20rpx;
					background: #F8F8F8;
					border-radius: 12rpx;
					font-family: PingFangSC, PingFang SC;
					font-weight: 400;
					font-size: 26rpx;
					color: #2C2E3A;
					line-height: 26rpx;
				}

				.text-title {
					display: flex;
					align-items: center;
					font-family: PingFangSC, PingFang SC;
					font-weight: 600;
					font-size: 24rpx;
					color: #ABABAB;
					line-height: 24rpx;
					margin-left: 20rpx;
					margin-top: 18rpx;
				}

				.view-tag-box {
					display: flex;
					flex-wrap: wrap;
					// justify-content: space-between;
					align-content: space-around;

					.text-tag-select {
						padding: 12rpx 28rpx;
						margin: 10rpx 20rpx 10rpx 20rpx;
						background: #FDF1DE;
						border-radius: 12rpx;

						font-family: PingFangSC, PingFang SC;
						font-weight: 600;
						font-size: 26rpx;
						color: #B6802B;
						line-height: 26rpx;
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
			border: 1rpx solid #ABABAB;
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
				margin-left: 200rpx;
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
			height: 292rpx;
			background: #FFFFFF;
			border-radius: 12rpx;
			backdrop-filter: blur(10px);

			display: flex;
			flex-direction: row;
			flex-wrap: wrap;

			.view-tishi-kuang {
				flex: 0 0 654rpx;
				height: 182rpx;
				// border: 1rpx solid;
				border-bottom: 1rpx solid #EAEAEA;
				font-family: PingFangSC, PingFang SC;
				font-weight: 400;
				font-size: 34rpx;
				color: #2C2E3A;
				line-height: 34rpx;
				display: flex;
				align-items: center;
				justify-content: center;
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

		.pop-chaxun {
			width: 220rpx;
			display: flex;
			flex-direction: column;

			margin-left: 28rpx;
			margin-top: 380rpx;

			.view-box {
				background: #F8F8F8;
				box-shadow: 0rpx 10rpx 16rpx 0rpx rgba(44, 46, 59, 0.16);
				border-radius: 8rpx;
				display: flex;
				flex-direction: column;
				padding-top: 20rpx;
				padding-bottom: 30rpx;
				margin-top: -2rpx;

			}

			.image-heijian {
				width: 20rpx;
				height: 14rpx;
				margin-left: 50rpx;
				// margin-right: 28rpx;
				// margin-top: 176rpx;
			}

			.text-xuanze-zi-select {
				background: #EFEEEE;
			}

			.text-xuanze-zi {
				font-family: PingFangSC, PingFang SC;
				font-weight: 400;
				font-size: 28rpx;
				color: #2C2E3A;
				line-height: 28rpx;
				// width: 180rpx;
				height: 50rpx;
				padding-left: 20rpx;
				margin-top: 5rpx;
				display: flex;
				align-items: center;
			}
		}
	}
</style>