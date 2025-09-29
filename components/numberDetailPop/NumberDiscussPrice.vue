<template>
	<view>
		<uni-popup ref="popNumberDetail" type="bottom" @change="changePop" :safeArea="false">
			<view class="pop-number-detail">
				<view class="view-pop-head">
					<text class="text-title">{{props.productName}}/散钞</text>
					<image class="image-cha" @click="closePopNumberDetail" src="/static/images/head/close_grey.png" />
				</view>
				<view class="view-second-box">
					<text class="text-gh">冠号:{{crownNumberInfo.crownNumber}}</text>
					<image class="image-money" src="/static/components/numberDiscuss/green_money.png"></image>
					<view class="view-second-little-wai">
						<view class="view-second-little">
							<text class="text-ckjg-zhi">¥{{crownNumberInfo.referencePrice}}</text>
							<text class="text-ckjg">参考价格</text>
							<text class="text-ghbq">冠号标签</text>
							<view class="view-tag-box">
								<text class="text-tag" @click="clickTag(item.name,item.introduction)" v-for="item in crownNumberInfo.tagVOList">{{item.name}}</text>
							</view>
						</view>
					</view>
				</view>
				<view class="view-zhuangshi" v-if="ifDan" style="width: 694rpx;">
					<image class="image-qian" src="/static/components/numberDiscuss/left_join.png"></image>
					<image class="image-line" src="/static/components/numberDiscuss/left_right_line.png"></image>
					<image class="image-hou" src="/static/components/numberDiscuss/right_join.png"></image>
				</view>
				<view class="view-tishi" v-if="!ifDan">
					<image class="image-jian" src="../../static/components/numberDiscuss/jian_ba.png"></image>
					检测到该号码同时存在于多个用户且匹配到标十数组内的所有散钞
				</view>

				<view v-if="ifDan" class="view-list-dan">
					<view class="tou-hezi" style="position: sticky; top: 0rpx; width: 654rpx;">
						<view class="view-tishi">
							<image class="image-jian" src="../../static/components/numberDiscuss/jian_ba.png"></image>
							匹配到该用户标百数组内的所有标十
						</view>
						<view class="view-dan-avatar">
							<image class="image-dan-touxiang" :src="userCrownNumberVoList[0].avatar||'/static/images/profile.png'"></image>
							<text class="text-dan-nc">{{userCrownNumberVoList[0].userName}}</text>
						</view>
					</view>

					<view class="view-hezi-dan" v-for="(item,index) in userCrownNumberVoList[0].userCrownNumberDetailList" :key="index">
						<view class="view-dan-box-box">
							<view v-if="!item.ifSelect" @click="clickSelect(0,index,true)" class="view-unselect" style="margin-left: 0rpx;"></view>
							<image v-if="item.ifSelect" @click="clickSelect(0,index,false)" src="/static/images/first/selected.png" class="image-dui-select" />
							<view class="view-dan-box">
								<view class="view-hm view-hm-black">
									{{item.firstNumber}}
								</view>
								<view class="view-hm view-hm-black" v-if="item.lastNumber">...</view>
								<view class="view-hm view-hm-black" v-if="item.lastNumber">{{item.lastNumber}}
								</view>
								<view>
									<text class="text-tag-cai" v-for="tag in [item.appearance,item.evaluate]">{{tag}}</text>
								</view>
								<view class="view-ckjg view-ckjg-red">
									¥{{item.referencePrice}}
								</view>
								<view class="view-ckjg-zi">参考价格</view>
								<view class="view-expand" v-if="item.locationTag10List&&item.locationTag10List.length>1&&!item.ifExpand" @click="item.ifExpand=true">标十匹配
									<image class="image-expand" src="/static/images/warehouse/numberDetail/yellow_expand.png"></image>
								</view>
								<view class="view-expand" v-if="item.locationTag10List&&item.locationTag10List.length>1&&item.ifExpand" @click="item.ifExpand=false">收起匹配
									<image class="image-expand" src="/static/images/warehouse/numberDetail/yellow_collapse.png"></image>
								</view>
							</view>
							<view class="view-line"></view>
							<view class="view-tag-box-content">
								<text class="text-tag-bq text-tag-bq-black" v-for="tag in item.tagNames">{{tag}}</text>
							</view>
						</view>
						<view class="view-location-box" v-if="item.locationTag10List&&item.locationTag10List.length>1&&item.ifExpand">
							<view class="view-ten-box">
								<view class="view-hm view-hm-black">
									{{item.locationTag10FirstNumber}}
								</view>
								<view style="display: flex; flex-direction: row; margin-top: 12rpx;">
									<view v-if="!item.ifLocationSelect" @click="clickLocationSelect(0,index,-1,true)" class="view-unselect" style="margin-left: 0rpx;"></view>
									<image v-if="item.ifLocationSelect" @click="clickLocationSelect(0,index,-1,false)" src="/static/images/first/selected.png" class="image-dui-select" />
									<view class="view-ckjg-zi">共{{item.locationTag10List.length}}张</view>
								</view>
							</view>
							<view class="view-ge-box">
								<view class="view-ge-little-box" v-for="(locationVo,locationIndex) in item.locationTag10List" :key="locationIndex">
									<view class="view-ge" @click="openDetailHead(locationVo,0,index,locationIndex)">{{locationVo.twoLast}}</view>
									<view v-if="!locationVo.ifSelect" @click="clickLocationSelect(0,index,locationIndex,true)" class="view-unselect" style="margin-left: 0rpx;"></view>
									<image v-if="locationVo.ifSelect" @click="clickLocationSelect(0,index,locationIndex,false)" src="/static/images/first/selected.png" class="image-dui-select" />
								</view>
							</view>
						</view>
					</view>
				</view>
				<view v-if="!ifDan" class="view-list">
					<view class="view-first-column">
						<view class="view-first-column-head">用户</view>
						<view class="view-first-column-contentd">冠号详情</view>
					</view>

					<view class="view-content-column">
						<view class="view-first-row">
							<view class="view-row-content" v-for="column in userCrownNumberVoList">
								<image class="image-touxiang" :src="column.avatar||'/static/images/profile.png'"></image>
								<text class="text--nc">{{column.userName}}</text>
							</view>
						</view>
						<view class="view-content-row-box" :style="{width: boxWidth+'rpx'}">
							<view class="view-content-row" v-for="(row,rowIndex) in userCrownNumberVoList">
								<view class="view-content-content" :class="rowIndex%2==0?'view-content-content-yellow':''" v-for="(column,columnIndex) in row.userCrownNumberDetailList">
									<view v-if="!column.ifSelect" @click="clickSelect(rowIndex,columnIndex,true)" class="view-unselect" style="margin-left: 0rpx;"></view>
									<image v-if="column.ifSelect" @click="clickSelect(rowIndex,columnIndex,false)" src="/static/images/first/selected.png" class="image-dui-select" />
									<view class="view-hm view-hm-black" style="margin-top: 10rpx;">
										{{column.firstNumber}}
									</view>
									<view class="view-hm view-hm-black" v-if="column.lastNumber">...
									</view>
									<view class="view-hm view-hm-black" style="margin-bottom: 10rpx;" v-if="column.lastNumber">
										{{column.lastNumber}}
									</view>
									<view style="margin-top: 10rpx;">
										<text class="text-tag-cai" v-for="tag in [column.appearance,column.evaluate]">{{tag}}</text>
									</view>
									<view class="view-ckjg view-ckjg-red" style="margin-top: 10rpx;">
										¥{{column.referencePrice}}
									</view>
									<view class="view-ckjg-zi" style="margin-top: 10rpx;">参考价格</view>
									<view class="view-tag-box-content" style="margin-top: 16rpx;">
										<text class="text-tag-bq text-tag-bq-black" v-for="tag in column.tagNames">{{tag}}</text>
									</view>
									<view class="view-expand" v-if="column.locationTag10List&&column.locationTag10List.length>1&&!column.ifExpand" @click="column.ifExpand=true">标十匹配
										<image class="image-expand" src="/static/images/warehouse/numberDetail/yellow_expand.png"></image>
									</view>
									<view class="view-expand" v-if="column.locationTag10List&&column.locationTag10List.length>1&&column.ifExpand" @click="column.ifExpand=false">收起匹配
										<image class="image-expand" src="/static/images/warehouse/numberDetail/yellow_collapse.png"></image>
									</view>
									<view class="view-location-box" v-if="column.locationTag10List&&column.locationTag10List.length>1&&column.ifExpand">
										<view class="view-ten-box">
											<view class="view-hm view-hm-black">
												{{column.locationTag10FirstNumber}}
											</view>
											<view style="display: flex; flex-direction: row; margin-top: 12rpx;">
												<view v-if="!column.ifLocationSelect" @click="clickLocationSelect(rowIndex,columnIndex,-1,true)" class="view-unselect" style="margin-left: 0rpx;"></view>
												<image v-if="column.ifLocationSelect" @click="clickLocationSelect(rowIndex,columnIndex,-1,false)" src="/static/images/first/selected.png" class="image-dui-select" />
												<view class="view-ckjg-zi">共{{column.locationTag10List.length}}张</view>
											</view>
										</view>
										<view class="view-ge-box">
											<view class="view-ge-little-box" style="margin-bottom: 50rpx;" v-for="(locationVo,locationIndex) in column.locationTag10List" :key="locationIndex">
												<view class="view-ge" @click="openDetailHead(locationVo,rowIndex,columnIndex,locationIndex)">{{locationVo.twoLast}}</view>
												<view v-if="!locationVo.ifSelect" @click="clickLocationSelect(rowIndex,columnIndex,locationIndex,true)" class="view-unselect" style="margin-left: 0rpx;"></view>
												<image v-if="locationVo.ifSelect" @click="clickLocationSelect(rowIndex,columnIndex,locationIndex,false)" src="/static/images/first/selected.png" class="image-dui-select" />
											</view>
										</view>
									</view>
								</view>
							</view>
						</view>
					</view>
					<view class="view-yh-line"></view>
				</view>
				<view class="view-button">
					<view v-if="!ifAllSelect" @click="clickAllSelect(true)" class="view-unselect"></view>
					<image v-if="ifAllSelect" @click="clickAllSelect(false)" src="/static/images/first/selected.png" class="image-dui-select" style="margin-left: 48rpx;" />
					<text class="text-quanxuan">全选用户</text>
					<label class="label-qqrspxx" @click="clickOpenPopupConfirm">去确认商品信息</label>
				</view>
			</view>
		</uni-popup>
		<uni-popup ref="popupTag" type="center">
			<view class="view-popup-tag">
				<text class="text-tag-name">
					{{tagName}}
				</text>
				<text class="text-hanyi">号码含义</text>
				<view class="view-tag-js">{{tagIntroduction}}</view>
				<label class="label-hd" @click="closePopupTag">好的</label>
			</view>
			<image @click="closePopupTag" class="image-guanbi-white" src="/static/images/first/guanbi_white.png">
			</image>
		</uni-popup>
		<uni-popup ref="popupConfirm" type="center">
			<view class="view-popup-confirm">
				<view class="view-title">议价信息确认</view>
				<view class="view-middle">
					<view v-for="(item,index) in yijiaBodyList">
						<view class="view-middle-first">
							<text class="text-sell">卖家:</text>
							<image :src="item.avatar" class="image-avatar"></image>
							<text class="text-nickname">{{item.userName}}</text>
						</view>
						<view class="view-middle-last">
							<view class="text-gh">冠号:</view>
							<view class="text-number">
								<view class="text-content" v-for="numStr in item.confirmProductDetailDTOList">{{numStr.firstNumber}}{{numStr.lastNumber?'...'+numStr.lastNumber:''}}</view>
							</view>
						</view>
					</view>
				</view>
				<view class="view-button">
					<view class="view-button-text" @click="clickClosePopupConfirm">取消</view>
					<view class="view-button-text" @click="goYJList">确定发送</view>
				</view>
			</view>
		</uni-popup>
	</view>
</template>

<script setup>
	import { ref, computed, onMounted } from 'vue';
	import { onLoad } from "@dcloudio/uni-app";
	import { toNegotiate } from '@/api/product/productTemp.js';
	import { confirmProduct } from '/api/trade/trade.js';

	const popNumberDetail = ref(null);
	const popupConfirm = ref(null);
	const ifDan = ref(false);
	const ifAllSelect = ref(false);
	const yijiaDetail = ref(null);
	const crownNumberInfo = ref({
		crownNumber: '',
		referencePrice: '',
		tagNames: [],
	});
	const productType = ref(null);
	const userCrownNumberVoList = ref([]);
	// const userCrownNumberVo = ref(null);
	const boxWidth = ref(280);

	const yijiaBodyList = ref([]);

	const popupTag = ref(null);
	const tagName = ref('');
	const tagIntroduction = ref('');


	const props = defineProps({
		numberFirst: {
			type: String,
			default: 'J84728768',
		},
		productName: {
			type: String,
			default: '',
		},
		productCategoryId: {
			type: String,
			default: '',
		},
	});
	const emit = defineEmits(['close']);


	// 格式化数字，保留两位小数
	const formatLittleNumber = (num) => {
		return num.toFixed(2);
	};

	const clickTag = (name, introduction) => {
		popupTag.value.open();
		tagName.value = name;
		tagIntroduction.value = introduction;
	};
	const closePopupTag = () => {
		popupTag.value.close()
	}

	const openPopNumberDetail = () => {
		popNumberDetail.value.open();
	};
	const closePopNumberDetail = () => {
		popNumberDetail.value.close()
	}
	// const clickOpenPopupConfirm = () => {
	// 	yijiaBodyList.value = [];
	// 	for (let rowIndex = 0; rowIndex < userCrownNumberVoList.value.length; rowIndex++) {
	// 		let userCrownNumberVo = userCrownNumberVoList.value[rowIndex];
	// 		let userVo = {};
	// 		userVo.sellUserId = userCrownNumberVo.userId;
	// 		userVo.avatar = userCrownNumberVo.avatar ? userCrownNumberVo.avatar : '/static/images/profile.png';
	// 		userVo.userName = userCrownNumberVo.userName;
	// 		userVo.productType = productType.value;
	// 		userVo.productTempId = crownNumberInfo.value.productTempId;
	// 		userVo.crownNumber = crownNumberInfo.value.crownNumber;
	// 		userVo.confirmProductDetailDTOList = [];
	// 		let ifPush = false;
	// 		for (let columnIndex = 0; columnIndex < userCrownNumberVo.userCrownNumberDetailList.length; columnIndex++) {
	// 			let confirmProductDetailDTO = {};
	// 			let userCrownNumberDetail = userCrownNumberVo.userCrownNumberDetailList[columnIndex];
	// 			if (!userCrownNumberDetail.ifSelect) {
	// 				continue;
	// 			}
	// 			confirmProductDetailDTO.crownType = userCrownNumberDetail.crownType;
	// 			confirmProductDetailDTO.firstNumber = userCrownNumberDetail.firstNumber;
	// 			confirmProductDetailDTO.lastNumber = userCrownNumberDetail.lastNumber;
	// 			confirmProductDetailDTO.referencePrice = userCrownNumberDetail.referencePrice;
	// 			confirmProductDetailDTO.appearance = userCrownNumberDetail.appearance;
	// 			confirmProductDetailDTO.evaluate = userCrownNumberDetail.evaluate;
	// 			confirmProductDetailDTO.appearanceCode = userCrownNumberDetail.appearanceCode;
	// 			confirmProductDetailDTO.evaluateCode = userCrownNumberDetail.evaluateCode
	// 			userVo.confirmProductDetailDTOList.push(confirmProductDetailDTO);
	// 			ifPush = true;
	// 		}
	// 		if (ifPush) {
	// 			yijiaBodyList.value.push(userVo);
	// 		}
	// 	}
	// 	if (yijiaBodyList.value.length == 0) {
	// 		uni.showToast({
	// 			icon: 'none',
	// 			title: '请至少选择一个号码'
	// 		})
	// 	} else {
	// 		popupConfirm.value.open();
	// 	}

	// };
	const clickOpenPopupConfirm = () => {
		yijiaBodyList.value = [];
		for (let rowIndex = 0; rowIndex < userCrownNumberVoList.value.length; rowIndex++) {
			let userCrownNumberVo = userCrownNumberVoList.value[rowIndex];
			let userVo = {};
			userVo.sellUserId = userCrownNumberVo.userId;
			userVo.productType = productType.value;
			userVo.avatar = userCrownNumberVo.avatar ? userCrownNumberVo.avatar : '/static/images/profile.png';
			userVo.userName = userCrownNumberVo.userName;
			userVo.crownNumber = props.numberFirst;
			userVo.confirmProductDetailDTOList = [];
			let ifPush = false;
			for (let columnIndex = 0; columnIndex < userCrownNumberVo.userCrownNumberDetailList.length; columnIndex++) {
				let confirmProductDetailDTO = {};
				let userCrownNumberDetail = userCrownNumberVo.userCrownNumberDetailList[columnIndex];
				if (userCrownNumberDetail.ifSelect) {
					confirmProductDetailDTO.crownType = userCrownNumberDetail.crownType;
					confirmProductDetailDTO.firstNumber = userCrownNumberDetail.firstNumber;
					confirmProductDetailDTO.lastNumber = userCrownNumberDetail.lastNumber;
					confirmProductDetailDTO.referencePrice = userCrownNumberDetail.referencePrice;
					confirmProductDetailDTO.appearance = userCrownNumberDetail.appearance;
					confirmProductDetailDTO.evaluate = userCrownNumberDetail.evaluate;
					confirmProductDetailDTO.appearanceCode = userCrownNumberDetail.appearanceCode;
					confirmProductDetailDTO.evaluateCode = userCrownNumberDetail.evaluateCode
					userVo.confirmProductDetailDTOList.push(confirmProductDetailDTO);
					ifPush = true;
				}

				if (userCrownNumberDetail.locationTag10List && userCrownNumberDetail.locationTag10List.length > 1) {
					for (let locationIndex = 0; locationIndex < userCrownNumberDetail.locationTag10List.length; locationIndex++) {
						let locationTagNum = userCrownNumberDetail.locationTag10List[locationIndex];
						if (locationTagNum.ifSelect && !(userCrownNumberDetail.ifSelect && locationTagNum.firstNumber == userCrownNumberDetail.firstNumber)) {
							confirmProductDetailDTO = {};
							confirmProductDetailDTO.crownType = locationTagNum.crownType;
							confirmProductDetailDTO.firstNumber = locationTagNum.firstNumber;
							confirmProductDetailDTO.lastNumber = locationTagNum.lastNumber;
							confirmProductDetailDTO.referencePrice = locationTagNum.referencePrice;
							confirmProductDetailDTO.appearance = locationTagNum.appearance;
							confirmProductDetailDTO.evaluate = locationTagNum.evaluate;
							confirmProductDetailDTO.appearanceCode = locationTagNum.appearanceCode;
							confirmProductDetailDTO.evaluateCode = locationTagNum.evaluateCode
							userVo.confirmProductDetailDTOList.push(confirmProductDetailDTO);
							ifPush = true;
						}
					}
				}
			}
			if (ifPush) {
				yijiaBodyList.value.push(userVo);
			}
		}
		if (yijiaBodyList.value.length == 0) {
			uni.showToast({ icon: 'none', title: '请至少选择一个号码' })
		} else {
			console.log("yijiaBodyList.value: " + JSON.stringify(yijiaBodyList.value));
			popupConfirm.value.open();
		}

	};
	const clickClosePopupConfirm = () => {
		popupConfirm.value.close()
	}
	const changePop = (e) => {
		if (!e.show) {
			emit('close');
		}
	}
	const goYJList = () => {
		confirmProduct({
			confirmProductDTOList: yijiaBodyList.value
		}).then(res => {
			uni.redirectTo({
				url: '/pages/discussPrice/discussPriceSuccess/index'
			});
		})
	}

	// const clickSelect = (rowIndex, columnIndex, select) => {
	// 	userCrownNumberVoList.value[rowIndex].userCrownNumberDetailList[columnIndex].ifSelect = select;

	// 	for (let rowIndex = 0; rowIndex < userCrownNumberVoList.value.length; rowIndex++) {
	// 		let userCrownNumberDetailList = userCrownNumberVoList.value[rowIndex].userCrownNumberDetailList;
	// 		for (let columnIndex = 0; columnIndex < userCrownNumberDetailList.length; columnIndex++) {
	// 			if (!userCrownNumberDetailList[columnIndex].ifSelect) {
	// 				ifAllSelect.value = false;
	// 				return;
	// 			}
	// 		}
	// 	}
	// 	ifAllSelect.value = true;
	// }

	// const clickAllSelect = (select) => {
	// 	ifAllSelect.value = select;

	// 	for (let rowIndex = 0; rowIndex < userCrownNumberVoList.value.length; rowIndex++) {
	// 		let userCrownNumberDetailList = userCrownNumberVoList.value[rowIndex].userCrownNumberDetailList;
	// 		for (let columnIndex = 0; columnIndex < userCrownNumberDetailList.length; columnIndex++) {
	// 			userCrownNumberDetailList[columnIndex].ifSelect = select;
	// 		}
	// 	}
	// }

	const clickSelect = (rowIndex, columnIndex, select) => {
		userCrownNumberVoList.value[rowIndex].userCrownNumberDetailList[columnIndex].ifSelect = select;

		for (let rowIndex = 0; rowIndex < userCrownNumberVoList.value.length; rowIndex++) {
			let userCrownNumberDetailList = userCrownNumberVoList.value[rowIndex].userCrownNumberDetailList;
			for (let columnIndex = 0; columnIndex < userCrownNumberDetailList.length; columnIndex++) {
				if (!userCrownNumberDetailList[columnIndex].ifSelect) {
					ifAllSelect.value = false;
					return;
				}
				let userCrownNumberDetail = userCrownNumberDetailList[columnIndex];
				if (userCrownNumberDetail.locationTag10List && userCrownNumberDetail.locationTag10List.length > 1) {
					for (let locationIndex = 0; locationIndex < userCrownNumberDetail.locationTag10List.length; locationIndex++) {
						let locationTagNum = userCrownNumberDetail.locationTag10List[locationIndex];
						if (!locationTagNum.ifSelect) {
							ifAllSelect.value = false;
							return;
						}
					}

				}

			}
		}
		ifAllSelect.value = true;
	}

	const clickLocationSelect = (rowIndex, columnIndex, locationTagIndex, select) => {
		let locationTag10List = userCrownNumberVoList.value[rowIndex].userCrownNumberDetailList[columnIndex].locationTag10List;
		if (locationTagIndex == -1) {
			userCrownNumberVoList.value[rowIndex].userCrownNumberDetailList[columnIndex].ifLocationSelect = select
			for (let locationIndex = 0; locationIndex < locationTag10List.length; locationIndex++) {
				locationTag10List[locationIndex].ifSelect = select;
			}
		} else {
			locationTag10List[locationTagIndex].ifSelect = select;
			for (let locationIndex = 0; locationIndex < locationTag10List.length; locationIndex++) {
				if (locationTag10List[locationIndex].ifSelect != select) {
					userCrownNumberVoList.value[rowIndex].userCrownNumberDetailList[columnIndex].ifLocationSelect = false
					break;
				}
				if (locationIndex == locationTag10List.length - 1) {
					userCrownNumberVoList.value[rowIndex].userCrownNumberDetailList[columnIndex].ifLocationSelect = true
				}
			}
		}


		for (let rowIndex = 0; rowIndex < userCrownNumberVoList.value.length; rowIndex++) {
			let userCrownNumberDetailList = userCrownNumberVoList.value[rowIndex].userCrownNumberDetailList;
			for (let columnIndex = 0; columnIndex < userCrownNumberDetailList.length; columnIndex++) {
				if (!userCrownNumberDetailList[columnIndex].ifSelect) {
					ifAllSelect.value = false;
					return;
				}
				let userCrownNumberDetail = userCrownNumberDetailList[columnIndex];
				if (userCrownNumberDetail.locationTag10List && userCrownNumberDetail.locationTag10List.length > 1) {
					for (let locationIndex = 0; locationIndex < userCrownNumberDetail.locationTag10List.length; locationIndex++) {
						let locationTagNum = userCrownNumberDetail.locationTag10List[locationIndex];
						if (!locationTagNum.ifSelect) {
							ifAllSelect.value = false;
							return;
						}
					}
				}

			}
		}
		ifAllSelect.value = true;
	}

	const clickAllSelect = (select) => {
		ifAllSelect.value = select;

		for (let rowIndex = 0; rowIndex < userCrownNumberVoList.value.length; rowIndex++) {
			let userCrownNumberDetailList = userCrownNumberVoList.value[rowIndex].userCrownNumberDetailList;
			for (let columnIndex = 0; columnIndex < userCrownNumberDetailList.length; columnIndex++) {
				userCrownNumberDetailList[columnIndex].ifSelect = select;
				userCrownNumberDetailList[columnIndex].ifLocationSelect = select;
				let userCrownNumberDetail = userCrownNumberDetailList[columnIndex];
				if (userCrownNumberDetail.locationTag10List && userCrownNumberDetail.locationTag10List.length > 1) {
					for (let locationIndex = 0; locationIndex < userCrownNumberDetail.locationTag10List.length; locationIndex++) {
						let locationTagNum = userCrownNumberDetail.locationTag10List[locationIndex];
						locationTagNum.ifSelect = select;
					}
				}
			}
		}
	}


	onLoad(() => {
		toNegotiate({
			crownNumber: props.numberFirst
		}, props.productCategoryId).then(res => {
			yijiaDetail.value = res.data;
			crownNumberInfo.value = yijiaDetail.value.crownNumberInfo;
			productType.value = yijiaDetail.value.productType;
			if (!yijiaDetail.value.userCrownNumberList || yijiaDetail.value.userCrownNumberList.length <= 1) {
				ifDan.value = true;
				userCrownNumberVoList.value = yijiaDetail.value.userCrownNumberList;
			} else {
				boxWidth.value = yijiaDetail.value.userCrownNumberList.length * 280;
				ifDan.value = false;
				userCrownNumberVoList.value = yijiaDetail.value.userCrownNumberList;
			}
		})

	});
	onMounted(() => {
		openPopNumberDetail();
	});
</script>

<style scoped lang="scss">
	.view-ge-little-box {
		width: 78rpx;
		height: 104rpx;
		margin-left: 20rpx;
		margin-right: 20rpx;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;

		.view-ge {
			width: 74rpx;
			height: 55rpx;
			margin-bottom: 16rpx;
			background: #FFFCF0;
			border-radius: 8rpx;
			font-family: PingFangSC, PingFang SC;
			font-weight: 600;
			font-size: 28rpx;
			color: #2C2E3A;
			line-height: 28rpx;
			display: flex;
			justify-content: center;
			align-items: center;
		}
	}

	.view-expand {
		height: 26rpx;
		font-family: PingFangSC, PingFang SC;
		font-weight: 600;
		font-size: 26rpx;
		color: #FFC400;
		line-height: 26rpx;
		display: flex;
		align-items: center;
		margin-top: 16rpx;
		margin-bottom: 10rpx;
	}

	.image-expand {
		width: 24rpx;
		height: 16rpx;
		margin-left: 6rpx;
	}

	.view-unselect {
		width: 32rpx;
		height: 32rpx;
		border: 2rpx solid #C2C2C2;
		border-radius: 100%;
		margin-left: 48rpx;
	}

	.image-dui-select {
		width: 32rpx;
		height: 32rpx;
		display: block;
	}

	.view-hm {
		font-weight: 600;
		font-size: 28rpx;
		line-height: 28rpx;
	}

	.view-hm-grey {
		color: #ABABAB;
	}

	.view-hm-black {
		color: #2C2E3A;
	}

	.text-tag-cai {
		font-weight: 400;
		font-size: 22rpx;
		color: #BF7D2B;
		line-height: 22rpx;
		background: #FDF1DE;
		border-radius: 16rpx;
		padding: 4rpx 14rpx;
		display: inline-block;
		margin-left: 3rpx;
	}

	.view-ckjg-black {
		color: #2C2E3A;
	}

	.view-ckjg {
		font-weight: 600;
		font-size: 28rpx;
		line-height: 28rpx;
	}

	.view-ckjg-red {
		color: #FF5500;
	}

	.view-ckjg-zi {
		font-weight: 400;
		font-size: 24rpx;
		color: #ABABAB;
		line-height: 24rpx;
	}

	.pop-number-detail {
		width: 750rpx;
		height: 90vh;
		background: #FFFFFF;
		border-radius: 20rpx 20rpx 0rpx 0rpx;
		display: flex;
		flex-direction: column;
		font-family: PingFangSC, PingFang SC;

		.view-pop-head {
			width: 750rpx;
			flex: 0 0 96rpx;
			display: flex;
			align-items: center;
			position: relative;

			.text-title {
				font-family: PingFangSC, PingFang SC;
				font-weight: 600;
				font-size: 32rpx;
				color: #656565;
				line-height: 32rpx;
				width: 690rpx;
				display: flex;
				justify-content: center;
				position: absolute;
			}

			.image-cha {
				width: 30rpx;
				height: 30rpx;
				position: absolute;
				right: 26rpx;
			}
		}

		.view-second-box {
			position: relative;
			width: 694rpx;
			margin-left: 28rpx;
			background-image: url('/static/components/numberDiscuss/yellow_head.png');
			background-size: 100% 100%;
			background-repeat: no-repeat;
			/* 不平铺背景 */
			background-position: top center;
			border-radius: 12rpx;

			.text-gh {
				display: block;
				font-weight: 600;
				font-size: 32rpx;
				color: #FFFFFF;
				line-height: 32rpx;
				margin-left: 20rpx;
				margin-top: 20rpx;
			}

			.image-money {
				width: 85rpx;
				height: 76rpx;
				position: absolute;
				right: 40rpx;
				top: 8rpx;
			}

			.view-second-little-wai {
				width: 686rpx;
				background: rgba(255, 255, 255, 1);
				border-radius: 12rpx;
				margin-left: 4rpx;
				margin-top: 20rpx;
				margin-bottom: 4rpx;

				.view-second-little {
					width: 686rpx;
					background: linear-gradient(180deg, rgba(249, 225, 136, 0.3) 0%, #FFFFFF 100%);
					padding-top: 32rpx;
					padding-bottom: 32rpx;

					.text-ckjg-zhi {
						font-weight: 600;
						font-size: 34rpx;
						color: #FF5500;
						line-height: 24rpx;
						margin-left: 20rpx;
					}

					.text-ckjg {
						font-weight: 400;
						font-size: 24rpx;
						color: #ABABAB;
						line-height: 24rpx;
						margin-left: 10rpx;
					}

					.text-ghbq {
						font-weight: 400;
						font-size: 24rpx;
						color: #ABABAB;
						line-height: 24rpx;
						display: block;
						margin-left: 20rpx;
						margin-top: 32rpx;
					}

					.view-tag-box {
						width: 646rpx;
						display: flex;
						flex-wrap: wrap;
						flex-direction: row;

						.text-tag {
							font-weight: 400;
							font-size: 26rpx;
							color: #2C2E3A;
							line-height: 26rpx;
							margin-left: 20rpx;
							margin-top: 20rpx;

							background: #F8F8F8;
							border-radius: 12rpx;
							padding: 12rpx 14rpx;
						}
					}
				}
			}

		}

		.view-zhuangshi {
			width: 686rpx;
			height: 60rpx;
			margin-left: 28rpx;
			margin-top: -20rpx;
			display: flex;
			flex-direction: row;
			align-items: flex-end;
			position: relative;

			.image-qian {
				display: block;
				width: 14rpx;
				height: 56rpx;
				position: absolute;
				left: 20rpx;
			}

			.image-line {
				display: block;
				width: 686rpx;
				height: 6rpx;
				position: absolute;
				bottom: 20rpx;
			}

			.image-hou {
				display: block;
				width: 14rpx;
				height: 56rpx;
				position: absolute;
				right: 20rpx;
			}
		}

		.tou-hezi {

			.view-dan-avatar {
				margin-left: 28rpx;
				height: 60rpx;
				flex-grow: 0;
				flex-shrink: 0;
				background: linear-gradient(180deg, #FFFDF5 0%, #FFFFFF 100%);
				display: flex;
				align-items: center;

				.image-dan-touxiang {
					width: 56rpx;
					height: 56rpx;
					border-radius: 56rpx;
				}

				.text-dan-nc {
					font-weight: 400;
					font-size: 28rpx;
					color: #2C2E3A;
					line-height: 28rpx;
					margin-left: 10rpx;
				}
			}
		}

		.view-tishi {
			font-weight: 600;
			font-size: 28rpx;
			color: #804E29;
			line-height: 40rpx;
			margin-left: 28rpx;
			margin-top: 16rpx;

			.image-jian {
				width: 27rpx;
				height: 27rpx;
			}
		}

		.view-list-dan {
			flex: 1;
			margin-top: -25rpx;
			padding-top: 10rpx;
			width: 694rpx;
			background: linear-gradient(180deg, #FFFDF5 0%, #FFFFFF 100%);
			border-radius: 12rpx 12rpx 12rpx 0rpx;
			border: 2rpx solid #F8F8F8;
			margin-left: 28rpx;

			display: flex;
			flex-direction: column;
			overflow-y: auto;


			.view-hezi-dan {
				width: 654rpx;
				flex: 0 0 242rpx;
				margin-left: 20rpx;
				border-bottom: 2rpx dashed #D8D8D8;

				.view-dan-box-box {
					min-height: 242rpx;
					width: 654rpx;
					display: flex;
					flex-direction: row;
					align-items: center;
				}

				.view-dan-box {
					width: 188rpx;
					height: 186rpx;
					margin-left: 14rpx;
				}

				.view-line {
					width: 2rpx;
					height: 188rpx;
					border: 1rpx solid;
					border-image: linear-gradient(270deg, rgba(218, 218, 218, 0), rgba(216, 216, 216, 1), rgba(216, 216, 216, 0)) 1 1;
					margin-left: 18rpx;
					margin-right: 18rpx;
				}

				.view-tag-box-content {
					width: 380rpx;
					height: 186rpx;


					display: flex;
					flex-direction: row;
					flex-wrap: wrap;
					align-content: center;

					.text-tag-bq {
						margin-left: 10rpx;
						margin-top: 10rpx;
						display: flex;
						align-items: center;
						justify-content: center;
						height: 26rpx;
						white-space: nowrap;

						font-weight: 400;
						font-size: 26rpx;
						line-height: 26rpx;
					}

					.text-tag-bq-gery {
						color: #ABABAB;
					}

					.text-tag-bq-black {
						color: #2C2E3A;
					}
				}

				.view-location-box {
					width: 614rpx;
					height: 152rpx;
					margin-bottom: 26rpx;
					margin-left: 40rpx;
					background: #F8F8F8;
					border-radius: 12rpx;
					display: flex;
					flex-direction: row;

					.view-ten-box {
						width: 186rpx;
						height: 152rpx;
						border-right: 2rpx solid #D8D8D8;
						padding-top: 40rpx;
						display: flex;
						flex-direction: column;
						align-items: center;
					}

					.view-ge-box {
						width: 426rpx;
						height: 152rpx;
						display: flex;
						flex-direction: row;
						align-items: center;
						overflow-x: scroll;

					}
				}
			}
		}

		.view-list {
			flex: 1;
			display: flex;
			flex-direction: row;
			overflow: auto;
			position: relative;

			.view-first-column {
				width: 100rpx;
				height: 100%;
				border-right: 2rpx solid #D8D8D8;
				display: flex;
				flex-direction: column;

				font-weight: 400;
				font-size: 26rpx;
				color: #ABABAB;
				line-height: 26rpx;

				.view-first-column-head {
					height: 104rpx;
					background: linear-gradient(180deg, #FFFDF5 0%, #FFFFFF 100%);
					display: flex;
					align-items: center;
					justify-content: center;
				}

				.view-first-column-contentd {
					width: 100rpx;
					flex: 1;
					padding-left: 20rpx;
					padding-right: 20rpx;
					padding-top: 32rpx;
					display: flex;
				}
			}

			.view-yh-line {
				width: 750rpx;
				height: 4rpx;
				background: linear-gradient(301deg, #C2E9B7 0%, #FFC400 100%);
				position: absolute;
				left: 0rpx;
				top: 102rpx;
			}

			.view-content-column {
				width: 648rpx;
				height: 100%;
				overflow-y: hidden;
				overflow-x: visible;
				display: flex;
				flex-direction: column;

				.view-first-row {
					width: 648rpx;
					flex: 0 0 104rpx;

					border-radius: 12rpx 12rpx 0rpx 0rpx;
					display: flex;
					flex-direction: row;

					position: sticky;
					top: 0rpx;

					.view-row-content {
						flex: 0 0 280rpx;
						height: 100%;
						border-right: 1rpx solid #D8D8D8;
						border-left: 1rpx solid #D8D8D8;
						background: linear-gradient(180deg, #FFFDF5 0%, #FFFFFF 100%);
						display: flex;
						align-items: center;

						.image-touxiang {
							width: 56rpx;
							height: 56rpx;
							border-radius: 56rpx;
							flex-grow: 0;
							flex-shrink: 0;
						}

						.text--nc {
							font-weight: 400;
							font-size: 28rpx;
							color: #2C2E3A;
							line-height: 28rpx;
						}

					}
				}

				.view-content-row-box {
					flex: 1;
					display: flex;
					flex-direction: row;
					overflow-y: scroll;
					overflow-x: visible;

					.view-content-row {
						flex: 0 0 280rpx;
						flex: 1;

						display: flex;
						flex-direction: column;


						.view-content-content {
							width: 280rpx;
							flex: 0 0 auto;
							min-height: 392rpx;
							padding-left: 16rpx;
							padding-top: 16rpx;
							border-bottom: 2rpx solid #D8D8D8;
							border-right: 1rpx solid #D8D8D8;
							border-left: 1rpx solid #D8D8D8;

							.view-location-box {
								width: 248rpx;
								margin-bottom: 26rpx;
								background: #F8F8F8;
								border-radius: 12rpx;
								display: flex;
								flex-direction: column;

								.view-ten-box {
									width: 248rpx;
									height: 152rpx;
									padding-top: 40rpx;
									display: flex;
									flex-direction: column;
									align-items: center;
								}

								.view-ge-box {
									width: 248rpx;
									display: flex;
									flex-direction: row;
									flex-wrap: wrap;
								}
							}
						}

						.view-content-content-yellow {
							background: #FFFDF7;
						}
					}
				}



			}
		}

		.view-button {
			width: 750rpx;
			height: 176rpx;
			background: #FFFFFF;
			box-shadow: 0rpx -1rpx 0rpx 0rpx #EBEBEB;
			display: flex;
			align-items: center;


			.text-quanxuan {
				font-weight: 500;
				font-size: 28rpx;
				color: #161C1F;
				line-height: 28rpx;
				margin-left: 10rpx;
			}

			.label-qqrspxx {
				font-weight: 600;
				font-size: 30rpx;
				color: #FFFFFF;
				line-height: 30rpx;
				width: 370rpx;
				height: 90rpx;
				background: #FFC400;
				border-radius: 52rpx;
				display: flex;
				align-items: center;
				justify-content: center;
				margin-left: 8rpx;
			}
		}

	}

	.image-guanbi-white {
		height: 56rpx;
		width: 56rpx;
		margin-left: 300rpx;
		margin-top: 56rpx;
	}

	.view-popup-tag {
		width: 674rpx;
		height: 848rpx;
		background-image: url('/static/images/first/bottom_iamge.png');
		background-size: cover;
		background-position: center;
		display: flex;
		flex-direction: column;
		align-items: center;


		.text-tag-name {
			height: 40rpx;
			width: auto;
			margin-top: 56rpx;
			padding-left: 66rpx;
			padding-right: 66rpx;
			background-image: url('/static/images/first/zhuangshi.png');
			background-size: 100% 18rpx;
			background-position: center;
			background-repeat: no-repeat;
			font-family: PingFangSC, PingFang SC;
			font-weight: 600;
			font-size: 40rpx;
			color: #B6802B;
			line-height: 40rpx;

			display: flex;
		}

		.text-hanyi {
			font-family: PingFangSC, PingFang SC;
			font-weight: 600;
			font-size: 24rpx;
			color: #B6802B;
			line-height: 24rpx;
			margin-top: 36rpx;
			margin-bottom: 10rpx;
			margin-left: -440rpx;
		}

		.view-tag-js {
			width: 538rpx;
			height: 352rpx;
			font-family: PingFangSC, PingFang SC;
			font-weight: 400;
			font-size: 28rpx;
			color: #2C2E3A;
			line-height: 44rpx;
			text-align: justify;
			font-style: normal;
		}

		.label-hd {
			display: flex;
			align-items: center;
			justify-content: center;
			margin-top: 112rpx;
			padding-bottom: 10rpx;
			background-image: url('/static/images/first/good_image.png');
			background-size: cover;
			background-position: center;
			width: 446rpx;
			height: 208rpx;
			font-family: PingFangSC, PingFang SC;
			font-weight: 600;
			font-size: 34rpx;
			color: #B6802B;
			line-height: 34rpx;
		}

	}

	.view-popup-confirm {
		width: 654rpx;
		min-height: 366rpx;
		max-height: 938rpx;
		background: #FFFFFF;
		border-radius: 12rpx;
		font-family: PingFangSC, PingFang SC;
		overflow: hidden;
		display: flex;
		flex-direction: column;

		.view-title {
			flex-grow: 0;
			flex-shrink: 0;
			width: 654rpx;
			height: 92rpx;
			display: flex;
			align-items: center;
			justify-content: center;
			font-weight: 600;
			font-size: 32rpx;
			color: #2C2E3A;
			line-height: 32rpx;
		}

		.view-middle {
			flex: 1;
			display: flex;
			flex-direction: column;
			padding-left: 16rpx;
			overflow-y: auto;

			.view-middle-first {
				height: 45rpx;
				display: flex;
				flex-direction: row;
				align-items: center;
				margin-bottom: 12rpx;

				.text-sell {
					font-weight: 400;
					font-size: 26rpx;
					color: #ABABAB;
					line-height: 26rpx;
				}

				.image-avatar {
					width: 44rpx;
					height: 44rpx;
					border-radius: 100%;
					margin-left: 8rpx;
				}

				.text-nickname {
					font-weight: 400;
					font-size: 26rpx;
					color: #2C2E3A;
					line-height: 26rpx;
					margin-left: 10rpx;
				}
			}

			.view-middle-last {
				display: flex;
				flex-direction: row;
				margin-bottom: 12rpx;
				align-items: flex-start;

				.text-gh {
					font-weight: 400;
					font-size: 26rpx;
					color: #ABABAB;
					line-height: 40rpx;
					flex-grow: 0;
					flex-shrink: 0;
				}

				.text-number {
					margin-left: 8rpx;
					font-weight: 600;
					font-size: 26rpx;
					color: #2C2E3A;
					line-height: 40rpx;
					display: flex;
					flex-direction: row;
					flex-wrap: wrap;

					.text-content:not(:last-child):after {
						content: '、';
					}

				}
			}
		}

		.view-button {
			flex-grow: 0;
			flex-shrink: 0;
			width: 654rpx;
			height: 106rpx;
			border-top: 1rpx solid #EAEAEA;
			font-weight: 600;
			font-size: 34rpx;
			line-height: 48rpx;
			display: flex;
			flex-direction: row;

			.view-button-text {
				display: flex;
				align-items: center;
				justify-content: center;
				width: 326rpx;

				&:nth-child(1) {
					color: #2C2E3A;
					border-right: 1rpx solid #EAEAEA;
				}

				&:nth-child(2) {
					color: #FFC400;
				}
			}
		}
	}
</style>