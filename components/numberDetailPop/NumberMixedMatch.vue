<template>
	<view>
		<uni-popup ref="popNumberDetail" type="bottom" @change="changePop" :safeArea="false">
			<view class="pop-number-detail">
				<view class="view-pop-head">
					<text class="text-title">{{props.productName}}/{{title}}</text>
					<image class="image-cha" @click="closePopNumberDetail" src="/static/images/head/close_grey.png" />
				</view>
				<view class="view-yellow">
					<view class="view-yellow1">
						<text class="text-guanhao">{{guanhao}}</text>
						<text :class="userRate.id=='6999f6792e3143af938010bf7c8fb159'?'text-rate2':'text-rate1'">{{userRate.name}}</text>
						<image @click="clickRateEdit" class="image-pen" src="/static/images/first/brown_pen.png" />
					</view>
					<view class="view-white">
						<view class="view-yellow-a">
							<view class="view-yellow-a1">
								<text class="text-yelow-jg">¥{{userPrice}}</text>
								<text class="text-yelow-cktm">参考价格</text>
							</view>
							<view class="view-yellow-a2" v-if="!rateEdit">
								<text class="text-ghbq">冠号标签</text>
								<view class="view-tag-zs">
									<text class="text-tag-zs" @click="clickTag(tag.name,tag.introduction)" v-for="(tag,index) in userTagList">{{tag.name}}</text>
								</view>
							</view>
							<view class="view-kuozhan" v-if="!rateEdit&&(props.crownType=='2'||props.crownType=='3')" @click="openPopNumberDetailList">
								查看该{{title}}更多冠号信息
								<image class="image-kuozhan" src="/static/images/user/enter.png"></image>
							</view>
							<view class="view-yellow-a2" v-if="rateEdit">
								<text class="text-xgpj">修改评级</text>
								<RateSelect style="width: 646rpx; margin-left: 24rpx; margin-top: 24rpx;" @updateRate="updateRateId" :rateId="userRate.id||''" />
								<label class="label-rate-qd" @click="clickRateQD">确定</label>
							</view>
						</view>
					</view>
				</view>
				<view class="view-8t-purple" v-if="props.ifSelfTail8">
					• 此号码与本人{{yearType}}钞为同号(尾8同)
				</view>
				<view class="view-8t-red" v-if="props.ifOtherTail8">
					• 此号码与他人{{yearType}}钞为同号(尾8同)
				</view>
				<view class="view-remark" v-if="props.ifBeizhu">
					<image class="image-edit" src="/static/images/first/edit.png" />
					<text class="text-beizhu">备注</text>
					<image @click="openRemark" class="image-pen" src="/static/images/first/brown_pen.png" />
					<text class="text-bianji">编辑</text>
					<text class="text-neirong">{{userRemark?userRemark:'暂无备注'}}</text>
				</view>
				<view class="view-tishi">
					<image class="image-jian" src="../../static/components/numberDiscuss/jian_ba.png"></image>
					选择匹配同号{{yearType}}钞
				</view>
				<view class="view-wei-box">
					<view class="wei-tag" :class="item.ifSelect?'wei-tag-select':'wei-tag-unselect'" v-for="(item,index) in weiList" :key="index" @click="clickWeiList(index)">
						{{item.name}}
					</view>
				</view>
				<view class="view-wupipei" v-if="weiNum>0&&!hasPeiBool">
					<image class="image-wupp" src="/static/images/warehouse/numberDetail/wu_pipei.png"></image>
					<view class="text-zwpp">暂无匹配号码</view>
				</view>
				<view v-if="ifDan&&weiNum>0&&hasPeiBool" class="view-dan-avatar">
					<image class="image-dan-touxiang" :src="userCrownNumberVoList[0].avatar||'/static/images/profile.png'"></image>
					<text class="text-dan-nc">{{userCrownNumberVoList[0].userName}}</text>
				</view>
				<image v-if="ifDan&&weiNum>0&&hasPeiBool" class="image-line" src="/static/components/numberDiscuss/left_right_line.png"></image>
				<view v-if="ifDan&&weiNum>0&&hasPeiBool" class="view-list-dan">
					<view class="view-hezi-dan" v-for="(item,index) in userCrownNumberVoList[0].userCrownNumberDetailList" :key="index">
						<view class="view-dan-box-box">
							<view v-if="!item.ifSelect" @click="clickSelect(0,index,true)" class="view-unselect" style="margin-left: 0rpx;"></view>
							<image v-if="item.ifSelect" @click="clickSelect(0,index,false)" src="/static/images/first/selected.png" class="image-dui-select" />
							<view class="view-dan-box">
								<view class="view-hm">
									<text class="view-hm-black">{{weiNum==0?item.firstNumber:item.firstNumber.slice(0,-weiNum)}}</text>
									<text class="view-ckjg-red">{{weiNum==0?'':item.firstNumber.slice(-weiNum)}}</text>
								</view>
								<view class="view-hm view-hm-black" v-if="item.lastNumber">...</view>
								<view class="view-hm" v-if="item.lastNumber">
									<text class="view-hm-black">{{weiNum==0?item.lastNumber:item.lastNumber.slice(0,-weiNum)}}</text>
									<text class="view-ckjg-red">{{weiNum==0?'':item.lastNumber.slice(-weiNum)}}</text>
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
									<!-- <view class="view-unselect" style="margin-left: 0rpx;"></view> -->
									<view class="view-ckjg-zi">共{{item.locationTag10List.length}}张</view>
								</view>
							</view>
							<view class="view-ge-box">
								<view class="view-ge-little-box" v-for="(locationVo,locationIndex) in item.locationTag10List" :key="locationIndex">
									<view class="view-ge" @click="openDetailHead(locationVo,0,index,locationIndex)">{{locationVo.twoLast}}</view>
									<!-- <view class="view-unselect" style="margin-left: 0rpx;"></view> -->
									<view v-if="!locationVo.ifSelect" @click="clickLocationSelect(0,index,locationIndex,true)" class="view-unselect" style="margin-left: 0rpx;"></view>
									<image v-if="locationVo.ifSelect" @click="clickLocationSelect(0,index,locationIndex,false)" src="/static/images/first/selected.png" class="image-dui-select" />
								</view>
							</view>
						</view>
					</view>
				</view>
				<view v-if="!ifDan&&weiNum>0&&hasPeiBool" class="view-list">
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
									<view class="view-hm" style="margin-top: 10rpx;">
										<text class="view-hm-black">{{weiNum==0?column.firstNumber:column.firstNumber.slice(0,-weiNum)}}</text>
										<text class="view-ckjg-red">{{weiNum==0?'':column.firstNumber.slice(-weiNum)}}</text>
									</view>
									<view class="view-hm view-hm-black" v-if="column.lastNumber">...
									</view>
									<view class="view-hm" style="margin-bottom: 10rpx;" v-if="column.lastNumber">
										<text class="view-hm-black">{{weiNum==0?column.lastNumber:column.lastNumber.slice(0,-weiNum)}}</text>
										<text class="view-ckjg-red">{{weiNum==0?'':column.lastNumber.slice(-weiNum)}}</text>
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
												<!-- <view class="view-unselect" style="margin-left: 0rpx;"></view> -->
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
												<!-- <view class="view-unselect" style="margin-left: 0rpx;"></view> -->
											</view>
										</view>
									</view>
								</view>
							</view>
						</view>
					</view>
					<view class="view-yh-line"></view>
				</view>
				<view class="view-button" v-if="hasPeiBool">
					<view v-if="!ifAllSelect" @click="clickAllSelect(true)" class="view-unselect"></view>
					<image v-if="ifAllSelect" @click="clickAllSelect(false)" src="/static/images/first/selected.png" class="image-dui-select" style="margin-left: 48rpx;" />
					<text class="text-quanxuan">全选用户</text>
					<label class="label-qqrspxx" @click="clickOpenPopupConfirm">去确认商品信息</label>
				</view>

			</view>
		</uni-popup>

		<uni-popup ref="popNumberDetailList" type="bottom" :safeArea="false">
			<view class="pop-number-detail-list">
				<view class="view-pop-head">
					<image @click="closePopNumberDetailList" class="back-button" src="/static/images/head/back_image.png"></image>
					<text class="text-title">{{props.productName}}/{{title}}</text>
				</view>
				<view class="view-number-title" v-if="numberDetailList.length>1">
					<text class="text-title-base text-title1">序号</text>
					<text class="text-title-base text-title2">冠号</text>
					<text class="text-title-base text-title3">标签</text>
					<text class="text-title-base  text-title4">参考价格(元)</text>
				</view>
				<view class="view-number-list" v-if="numberDetailList.length>1">
					<view v-for="(item,index) in numberDetailList">
						<view class="view-number-list-ds" :class="index%2==0?'view-number-list-shuang':'view-number-list-dan'">
							<text class="text-list-base text-title1">{{index+1}}</text>
							<text class="text-list-base text-title2">{{item.number}}</text>
							<view class="view-text-list-base">
								<text class="tag-text-style" v-for="tagVo in item.loongBanknoteTagList">{{tagVo.name}}
								</text>
							</view>
							<text class="text-list-base text-title4">{{formatLittleNumber(item.price)}}</text>
						</view>
					</view>
				</view>
			</view>
		</uni-popup>

		<uni-popup ref="popNumberDetailHead" type="bottom" :safeArea="false">
			<view class="pop-number-detail" style="height: 60vh;">
				<view class="view-pop-head">
					<text class="text-title">{{productName2}}/散钞</text>
					<image class="image-cha" @click="closeDetailHead" src="/static/images/head/close_grey.png" />
				</view>
				<view class="view-second-box">
					<text class="text-gh">冠号:{{crownNumberLcation}}</text>
					<image class="image-money" src="/static/components/numberDiscuss/green_money.png"></image>
					<view class="view-second-little-wai">
						<view class="view-second-little">
							<text class="text-ckjg-zhi">¥{{referencePriceLcation}}</text>
							<text class="text-ckjg">参考价格</text>
							<text class="text-ghbq">冠号标签</text>
							<view class="view-tag-box">
								<text class="text-tag" @click="clickTag(item.name,item.introduction)" v-for="item in locationTags">{{item.name}}</text>
							</view>
						</view>
					</view>
				</view>
				<view style="display: flex; flex-direction: row; margin-top: 32rpx;">
					<label @click="closeDetailHead" class="label-qx">取消</label>
					<label class="label-xz" @click="clickLocationXuan()">选中</label>
				</view>
			</view>
		</uni-popup>

		<uni-popup ref="popRemark" type="bottom" :safeArea="false">
			<view class="pop-remark">
				<view class="view-pop-remark-head">
					<text class="text-title">编辑备注</text>
					<image class="image-cha" @click="closeRemark" src="/static/images/head/close_grey.png" />
				</view>
				<view class="view-cfwz">
					<text class="text-cfwz">存放位置</text>
					<scroll-view class="view-guzi" scroll-x="true" :scroll-left="scrollLeft">
						<view class="view-guzi-little" v-for="(gz,index) in guiziList">
							<label class="label-guizi" :class="guiziIndex==index?'label-guizi-select':'label-guizi-no-select'" @click="guiziIndex=index">{{gz}}</label>
						</view>
					</scroll-view>
					<image class="image-shu" src="/static/images/first/shu_yinying.png"></image>
					<image class="image-jia" @click="opeGuiziList('add')" src="/static/images/first/jia.png"></image>
					<image class="image-jian" @click="opeGuiziList('subtract')" src="/static/images/first/jian.png">
					</image>
				</view>
				<view class="view-gmjg">
					<text class="text-gmjg">购买价格</text>
					<input v-model="bzPrice" placeholder="请输入价格" class="input-gmjg" type="digit"></input>
				</view>
				<textarea v-model="bzOther" placeholder="请输入其他备注内容" class="textarea-qt"></textarea>
				<label class="label-remark-qd" @click="clickRemarkQD">确定</label>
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
	import { ref, computed, onMounted, onBeforeMount, nextTick, watch } from 'vue';
	import { onLoad, } from "@dcloudio/uni-app";
	import { getNumDetail, updateRate, addRemark, mixLoongSnake, mixLoongSnake10, mixLoongSnake100 } from '@/api/product/productTemp.js';
	import { getBanknoteRateList } from '@/api/product/select.js';
	import RateSelect from '@/components/rateSelect/RateSelect.vue';
	import { confirmProduct } from '/api/trade/trade.js';
	import { negotiationList } from '/enum/NegotiateVO.js';
	import store from '@/store';
	const ifLogin = computed(() => store.state.user.ifLogin);
	const title = ref('');
	const guanhao = ref('');
	const rateEdit = ref(false);
	const hasPeiBool = ref(false);
	const yearType = ref('');

	const popupTag = ref(null);
	const tagName = ref('');
	const tagIntroduction = ref('');
	const rateId = ref('');

	const popupConfirm = ref(null);
	const popNumberDetail = ref(null);
	const popNumberDetailList = ref(null);
	const popRemark = ref(null);
	const userPrice = ref(null);
	const userRemark = ref('');
	const userRate = ref({
		id: ''
	});
	const numberDetailList = ref([]);
	const userTagList = ref([]);
	const guiziList = ref([1, 2, 3, 4, 5]);
	const guiziIndex = ref(null);
	const scrollLeft = ref(0);
	const bzPrice = ref('');
	const bzOther = ref('');
	const weiList = ref([
		{ name: '尾3同', code: 3, ifSelect: false },
		{ name: '尾4同', code: 4, ifSelect: false },
		{ name: '尾5同', code: 5, ifSelect: false },
		{ name: '尾6同', code: 6, ifSelect: false },
		{ name: '尾7同', code: 7, ifSelect: false },
		{ name: '尾8同', code: 8, ifSelect: false }
	]);

	const ifDan = ref(false);
	const userCrownNumberVoList = ref([]);
	const boxWidth = ref(280);
	const yijiaBodyList = ref([]);
	const ifAllSelect = ref(false);
	const productType = ref(null);
	const productName2 = ref('');
	const crownNumberInfo = ref({
		crownNumber: '',
		referencePrice: '',
		tagNames: [],
	});


	const crownNumberLcation = ref('');
	const popNumberDetailHead = ref(null);
	const referencePriceLcation = ref('');
	const locationTags = ref([]);
	const rowIndex = ref(null);
	const columnIndex = ref(null);
	const locationIndex = ref(null);
	const weiNum = ref(0);


	const updateRemarkForm = ref({
		crownType: '',
		firstNumber: '',
		remark: '',
	})
	const updateRateForm = ref({
		crownType: '',
		number: '',
		rateId: '',
	})


	const props = defineProps({
		crownType: {
			type: String,
			default: '1',
		},
		productName: {
			type: String,
			default: '',
		},
		productCategoryId: {
			type: String,
			default: '',
		},
		numberFirst: {
			type: String,
			default: '',
		},
		numberLast: {
			type: String,
			default: '',
		},
		ifBeizhu: {
			type: Boolean,
			default: false,
		},
		if8Tong: {
			type: Boolean,
			default: false,
		},
		ifSelfTail8: {
			type: Boolean,
			default: false,
		},
		ifOtherTail8: {
			type: Boolean,
			default: false,
		}
	});
	const emit = defineEmits(['close']);

	watch([guiziIndex, bzPrice, bzOther], ([newGuiziIndex, newBzPrice, newBzOther]) => {
		// 拼接 remark
		let str = '';
		if (newGuiziIndex || newGuiziIndex == 0) {
			//存放在1号柜采购价格288元
			str = '存放在' + guiziList.value[newGuiziIndex] + '号柜';
		}
		if (newBzPrice) {
			str = '采购价格' + newBzPrice + '元';
		}
		if (newBzOther) {
			str += newBzOther;
		}
		updateRemarkForm.value.remark = str;
		// console.log('updateRemarkForm.value.remark:' + updateRemarkForm.value.remark)
	});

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
	const openPopNumberDetailList = () => {
		popNumberDetailList.value.open();
	};
	const closePopNumberDetailList = () => {
		popNumberDetailList.value.close()
	}
	const clickOpenPopupConfirm = () => {
		yijiaBodyList.value = [];
		for (let rowIndex = 0; rowIndex < userCrownNumberVoList.value.length; rowIndex++) {
			let userCrownNumberVo = userCrownNumberVoList.value[rowIndex];
			let userVo = {};
			userVo.sellUserId = userCrownNumberVo.userId;
			userVo.productType = productType.value;
			userVo.avatar = userCrownNumberVo.avatar ? userCrownNumberVo.avatar : '/static/images/profile.png';
			userVo.userName = userCrownNumberVo.userName;
			// userVo.productTempId = crownNumberInfo.value.productTempId;
			// userVo.productName = crownNumberInfo.value.productName;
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
			uni.showToast({
				icon: 'none',
				title: '请至少选择一个号码'
			})
		} else {
			popupConfirm.value.open();
		}

	};
	const clickClosePopupConfirm = () => {
		popupConfirm.value.close()
	}
	const clickWeiList = (index) => {
		uni.showLoading({
			title: '加载中...' // 这里的文本可以根据需要自行调整
		});
		if (weiList.value[index].ifSelect == true) {
			uni.hideLoading();
			return;
		}
		for (let i = 0; i < weiList.value.length; i++) {
			if (index == i) {
				weiList.value[i].ifSelect = true;
				weiNum.value = weiList.value[i].code;
			} else {
				weiList.value[i].ifSelect = false;
			}
		}
		let obj = { crownNumber: props.numberFirst, firstNumber: props.numberFirst, lastNumber: props.numberLast, tailN: weiNum.value }
		if (props.crownType == '1') {
			mixLoongSnake(obj, props.productCategoryId).then(res => {
				// console.log(JSON.stringify(res))
				dealResult(res.data);
			}).finally(() => {
				uni.hideLoading();
			});
		} else if (props.crownType == '2') {
			mixLoongSnake10(obj, props.productCategoryId).then(res => {
				// console.log(JSON.stringify(res))
				dealResult(res.data);
			}).finally(() => {
				uni.hideLoading();
			});
		} else if (props.crownType == '3') {
			mixLoongSnake100(obj, props.productCategoryId).then(res => {
				// console.log(JSON.stringify(res))
				dealResult(res.data);
			}).finally(() => {
				uni.hideLoading();
			});
		} else {
			uni.hideLoading();
		}
	}
	const dealResult = (negotiationListData) => {
		if (!negotiationListData.userCrownNumberList || negotiationListData.userCrownNumberList.length == 0) {
			hasPeiBool.value = false;
			return;
		}
		productType.value = negotiationListData.productType;
		productName2.value = negotiationListData.productName;
		if (negotiationListData.userCrownNumberList.length == 1) {
			ifDan.value = true;
			userCrownNumberVoList.value = negotiationListData.userCrownNumberList;
		} else {
			boxWidth.value = negotiationListData.userCrownNumberList.length * 280;
			ifDan.value = false;
			userCrownNumberVoList.value = negotiationListData.userCrownNumberList;
		}
		hasPeiBool.value = true;
	}
	const changePop = (e) => {
		if (!e.show) {
			emit('close');
		}
	}

	const openRemark = () => {
		popRemark.value.open();
	};
	const closeRemark = () => {
		popRemark.value.close()
	}
	const clickRateEdit = () => {
		rateEdit.value = !rateEdit.value;
	}
	const openDetailHead = (locationVo, rowIndexParam, columnIndexParam, locationIndexParam) => {
		// console.log(JSON.stringify(locationVo))
		crownNumberLcation.value = locationVo.firstNumber;
		referencePriceLcation.value = locationVo.referencePrice;
		locationTags.value = locationVo.tagVOList;
		rowIndex.value = rowIndexParam;
		columnIndex.value = columnIndexParam;
		locationIndex.value = locationIndexParam;
		popNumberDetailHead.value.open();
	}

	const closeDetailHead = () => {
		popNumberDetailHead.value.close();
	}
	const clickLocationXuan = () => {
		clickLocationSelect(rowIndex.value, columnIndex.value, locationIndex.value, true)
		popNumberDetailHead.value.close();
	}
	const opeGuiziList = (ope) => {
		let length = guiziList.value.length;
		if (ope == 'add') {
			if (length == 0) {
				guiziList.value.push(1);
				scrollLeft.value = 414;
			} else {
				guiziList.value.push(guiziList.value[length - 1] + 1);
				scrollLeft.value += 72;
			}
		} else if (ope == 'subtract') {
			if (length > 0) {
				guiziList.value.pop();
				scrollLeft.value -= 72;
			}
		} else {

		}

	}


	const clickRateQD = () => {
		updateRateForm.value.crownType = props.crownType;
		updateRateForm.value.number = props.numberFirst;
		// console.log('updateRateForm.value:' + JSON.stringify(updateRateForm.value))
		updateRate(updateRateForm.value, props.productCategoryId).then(res => {

		}).finally(() => {
			rateEdit.value = false;
			getNumDetailMethod();
		})
	}
	const clickRemarkQD = () => {
		updateRemarkForm.value.crownType = props.crownType;
		updateRemarkForm.value.firstNumber = props.numberFirst;
		// console.log('updateRateForm.value:' + JSON.stringify(updateRateForm.value))
		addRemark(updateRemarkForm.value, props.productCategoryId).then(res => {

		}).finally(() => {
			popRemark.value.close()
			getNumDetailMethod();
		})
	}

	const getNumDetailMethod = () => {
		getNumDetail({
			crownType: props.crownType,
			number: props.numberFirst,
			rateId: rateId.value
		}, ifLogin.value, props.productCategoryId).then(res => {
			let objData = res.data;
			// console.log('objData:' + JSON.stringify(objData))
			userPrice.value = objData.price;
			userRate.value = objData.rate;
			userTagList.value = objData.tagList;
			userRemark.value = objData.remark;
			numberDetailList.value = objData.numberDetailVoList;
		})
	}

	const updateRateId = (objVo) => {
		updateRateForm.value.rateId = objVo.rateId;
		rateId.value = objVo.rateId;
	};

	const goYJList = () => {
		confirmProduct({
			confirmProductDTOList: yijiaBodyList.value
		}).then(res => {
			// console.log(JSON.stringify(res))
			uni.redirectTo({
				url: '/pages/discussPrice/discussPriceSuccess/index'
			});
		})


	}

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
		// console.log('props:' + JSON.stringify(props));
		if (props.crownType == '1') {
			title.value = '散钞';
			guanhao.value = '冠号:' + props.numberFirst;
		} else if (props.crownType == '2') {
			title.value = '标十';
			guanhao.value = '冠号:' + props.numberFirst + '...' + props.numberLast;
		} else if (props.crownType == '3') {
			title.value = '标百';
			guanhao.value = '冠号:' + props.numberFirst + '...' + props.numberLast;
		} else {
			// console.log('类型不存在！！！')
		}
		if (props.productName) {
			let tempYear = props.productName.slice(0, 4)
			if (props.productName.includes('2024') || props.productName.includes('龙')) {
				yearType.value = '蛇'
			} else if (props.productName.includes('2025') || props.productName.includes('蛇')) {
				yearType.value = '龙'
			} else {

			}
		}
		if (props.if8Tong) {
			clickWeiList(5);
		}
		getNumDetailMethod();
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
		// justify-content: center;
		align-items: center;
		// border: 1rpx solid;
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

	.label-common {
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
	}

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
	}

	.pop-number-detail {
		width: 750rpx;
		// height: 1246rpx;
		height: 90vh;
		background: #FFFFFF;
		border-radius: 20rpx 20rpx 0rpx 0rpx;
		display: flex;
		flex-direction: column;
		position: relative;

		.view-pop-head {
			width: 750rpx;
			height: 96rpx;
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
			// background: rgba(255, 255, 255, 0);
			background-image: url('/static/components/numberDiscuss/yellow_head.png');
			background-size: 100% 100%;
			background-repeat: no-repeat;
			/* 不平铺背景 */
			background-position: top center;
			border-radius: 12rpx;

			// border: 1rpx solid;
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


		.view-yellow {
			background-image: url('/static/images/first/yellow_background.png');
			background-repeat: no-repeat;
			background-position: center;
			background-size: 694rpx 100%;
			width: 694rpx;
			margin-left: 28rpx;
			display: flex;
			// align-items: center;
			flex-direction: column;

			.view-yellow1 {
				display: flex;
				align-items: center;
				// border-style: solid;
				width: 694rpx;
				height: 72rpx;

				.text-guanhao {
					font-family: PingFangSC, PingFang SC;
					font-weight: 600;
					font-size: 32rpx;
					color: #FFFFFF;
					line-height: 32rpx;
					margin-left: 20rpx;
				}

				.image-pen {
					width: 24rpx;
					height: 28rpx;
					margin-left: 16rpx;
				}

				.text-rate1 {
					background: linear-gradient(143deg, #5A361C 0%, #AB6B39 100%);
					border-radius: 12rpx;
					padding: 8rpx 12rpx;
					font-family: PingFangSC, PingFang SC;
					font-weight: 600;
					font-size: 24rpx;
					color: #FFC400;
					line-height: 24rpx;
					margin-left: 24rpx;
				}

				.text-rate2 {
					background: linear-gradient(90deg, #FEF9E6 0%, #F8D3B4 100%);
					border-radius: 12rpx;
					padding: 8rpx 12rpx;
					font-family: PingFangSC, PingFang SC;
					font-weight: 600;
					font-size: 24rpx;
					color: #804E29;
					line-height: 24rpx;
					margin-left: 24rpx;
				}
			}


			.view-white {
				background: rgba(255, 255, 255, 1);
				border-radius: 12rpx;
				width: 686rpx;
				margin-left: 4rpx;
				margin-bottom: 4rpx;

				.view-yellow-a {
					width: 686rpx;
					background: linear-gradient(180deg, rgba(249, 225, 136, 0.3) 0%, #FFFFFF 100%);
					// border: 1rpx dotted black;
					display: flex;
					flex-direction: column;

					.view-yellow-a1 {
						height: 84rpx;
						display: flex;
						align-items: center;

						.text-yelow-jg {
							font-family: PingFangSC, PingFang SC;
							font-weight: 600;
							font-size: 34rpx;
							color: #EA3752;
							line-height: 24rpx;
							margin-left: 20rpx;
						}

						.text-yelow-cktm {
							font-family: PingFangSC, PingFang SC;
							font-weight: 400;
							font-size: 24rpx;
							color: #ABABAB;
							line-height: 24rpx;
							margin-left: 10rpx;
						}
					}

					.view-yellow-a2 {
						// border: 1rpx dotted red;
						display: flex;
						flex-direction: column;

						.text-ghbq {
							font-family: PingFangSC, PingFang SC;
							font-weight: 400;
							font-size: 24rpx;
							color: #ABABAB;
							line-height: 24rpx;
							margin-left: 20rpx;
						}

						.view-tag-zs {
							// border: 1rpx dotted green;
							display: flex;
							flex-direction: row;
							flex-wrap: wrap;
							padding-bottom: 20rpx;
							background: rgba(255, 255, 255, 0.5);

							.text-tag-zs {
								background: rgba(248, 248, 248, 1);
								border-radius: 12rpx;
								padding: 12rpx 14rpx;
								font-family: PingFangSC, PingFang SC;
								font-weight: 400;
								font-size: 26rpx;
								color: #2C2E3A;
								line-height: 26rpx;
								margin-left: 20rpx;
								margin-top: 20rpx;
							}
						}


						.text-xgpj {
							font-family: PingFangSC, PingFang SC;
							font-weight: 600;
							font-size: 24rpx;
							color: #656565;
							line-height: 24rpx;
							margin-left: 20rpx;
						}

						.label-rate-qd {
							width: 156rpx;
							height: 62rpx;
							background: #FFC400;
							border-radius: 32rpx;
							display: flex;
							align-items: center;
							justify-content: center;
							font-family: PingFangSC, PingFang SC;
							font-weight: 600;
							font-size: 30rpx;
							color: #FFFFFF;
							line-height: 30rpx;
							margin: 28rpx 265rpx;
						}
					}

					.view-kuozhan {
						font-family: PingFangSC, PingFang SC;
						font-weight: 400;
						font-size: 24rpx;
						color: #ABABAB;
						line-height: 24rpx;
						display: flex;
						align-items: center;
						justify-content: center;
						margin-bottom: 24rpx;
						margin-top: 24rpx;
					}

					.image-kuozhan {
						width: 12rpx;
						height: 20rpx;
						margin-left: 10rpx;
					}
				}
			}
		}

		.view-8t-purple {
			width: 694rpx;
			height: 60rpx;
			margin-left: 28rpx;
			margin-top: 20rpx;
			background: rgba(151, 0, 255, 0.06);
			border-radius: 12rpx;
			padding-left: 40rpx;

			font-weight: 400;
			font-size: 28rpx;
			color: #9700FF;
			line-height: 28rpx;
			display: flex;
			align-items: center;
		}

		.view-8t-red {
			width: 694rpx;
			height: 60rpx;
			margin-left: 28rpx;
			margin-top: 20rpx;
			background: rgba(255, 85, 0, 0.06);
			border-radius: 12rpx;
			padding-left: 40rpx;

			font-weight: 400;
			font-size: 28rpx;
			color: #FF5500;
			line-height: 28rpx;
			display: flex;
			align-items: center;
		}

		.view-remark {
			width: 694rpx;
			height: 120rpx;
			background: #F8F8F8;
			border-radius: 12rpx;
			margin-left: 28rpx;
			margin-top: 20rpx;
			padding: 20rpx 24rpx;
			display: flex;
			flex-direction: row;
			flex-wrap: wrap;

			.image-edit {
				width: 28rpx;
				height: 28rpx;
			}

			.text-beizhu {
				font-family: PingFangSC, PingFang SC;
				font-weight: 600;
				font-size: 28rpx;
				color: #656565;
				line-height: 28rpx;
				margin-left: 2rpx;
			}

			.image-pen {
				width: 24rpx;
				height: 28rpx;
				margin-left: 470rpx;
			}

			.text-bianji {
				font-family: PingFangSC, PingFang SC;
				font-weight: 600;
				font-size: 28rpx;
				color: #804E29;
				line-height: 28rpx;
				margin-left: 8rpx;
			}

			.text-neirong {
				display: block;
				font-family: PingFangSC, PingFang SC;
				font-weight: 400;
				font-size: 28rpx;
				color: #2C2E3A;
				line-height: 28rpx;
				margin-top: 16rpx;
			}

		}

		.view-tishi {
			// width: 694rpx;
			// height: 80rpx;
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

		.view-wei-box {
			width: 750rpx;
			height: 56rpx;
			margin-top: 18rpx;
			display: flex;
			flex-direction: row;
			overflow-x: scroll;
			margin-bottom: 18rpx;

			.wei-tag {
				flex: 0 0 108rpx;
				height: 54rpx;
				margin-left: 28rpx;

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

		.view-wupipei {
			width: 190rpx;
			height: 190rpx;
			margin-left: 280rpx;
			margin-top: 112rpx;

			// border: 1rpx solid;
			.image-wupp {
				width: 190rpx;
				height: 144rpx;
			}

			.text-zwpp {
				font-family: PingFangSC, PingFang SC;
				font-weight: 400;
				font-size: 28rpx;
				color: #C2C2C2;
				line-height: 28rpx;
				margin-left: 12rpx;
				margin-top: 12rpx;
			}
		}

		.image-line {
			display: block;
			width: 686rpx;
			height: 6rpx;
			margin-left: 28rpx;
		}

		.view-dan-avatar {
			width: 694rpx;
			margin-left: 28rpx;
			height: 60rpx;
			flex-grow: 0;
			flex-shrink: 0;
			// border: 1rpx solid;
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


		.view-list-dan {
			flex: 1;
			// margin-top: -25rpx;
			padding-top: 10rpx;
			width: 694rpx;
			background: linear-gradient(180deg, #FFFDF5 0%, #FFFFFF 100%);
			border-radius: 12rpx 12rpx 12rpx 0rpx;
			border: 2rpx solid #F8F8F8;
			margin-left: 28rpx;
			// padding-left: 28rpx;

			display: flex;
			flex-direction: column;
			overflow-y: auto;
			// position: relative;



			.view-hezi-dan {
				width: 654rpx;
				// flex: 0 0 242rpx;
				flex: 0 0 auto;
				min-height: 242rpx;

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
					min-height: 186rpx;
					// border: 1rpx solid;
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
					// border: 1rpx solid;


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
				// z-index: 1;

				.view-first-row {
					width: 648rpx;
					// height: 104rpx;
					flex: 0 0 104rpx;

					border-radius: 12rpx 12rpx 0rpx 0rpx;
					// border-right: 2rpx solid #F8F8F8;
					display: flex;
					flex-direction: row;

					position: sticky;
					top: 0rpx;

					.view-row-content {
						flex: 0 0 280rpx;
						height: 100%;
						// background: #FFFDF7;
						border-right: 1rpx solid #D8D8D8;
						border-left: 1rpx solid #D8D8D8;
						background: linear-gradient(180deg, #FFFDF5 0%, #FFFFFF 100%);
						display: flex;
						align-items: center;

						.image-touxiang {
							width: 56rpx;
							height: 56rpx;
							border-radius: 56rpx;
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
					// width: 280*7rpx;
					// min-height: 392rpx;
					flex: 1;
					display: flex;
					flex-direction: row;
					overflow-y: scroll;
					overflow-x: visible;

					.view-content-row {
						flex: 0 0 280rpx;
						// min-height: 392rpx;
						flex: 1;
						// border-bottom: 2rpx solid #D8D8D8;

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
							// border: 1rpx solid;

							.view-location-box {
								width: 248rpx;
								// height: 152rpx;
								margin-bottom: 26rpx;
								// margin-left: 40rpx;
								background: #F8F8F8;
								border-radius: 12rpx;
								display: flex;
								flex-direction: column;

								.view-ten-box {
									width: 248rpx;
									height: 152rpx;
									// border-right: 2rpx solid #D8D8D8;
									padding-top: 40rpx;
									display: flex;
									flex-direction: column;
									align-items: center;
								}

								.view-ge-box {
									width: 248rpx;
									// height: 152rpx;
									display: flex;
									flex-direction: row;
									flex-wrap: wrap;

									// align-items: center;
									// overflow-x: scroll;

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
			// border: 1rpx solid;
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


		.label-qx {
			width: 324rpx;
			height: 90rpx;
			border-radius: 46rpx;
			border: 2rpx solid #D8D8D8;
			font-family: PingFangSC, PingFang SC;
			font-weight: 400;
			font-size: 30rpx;
			color: #2C2E3A;
			line-height: 30rpx;
			display: flex;
			justify-content: center;
			align-items: center;
			margin-left: 28rpx;
		}

		.label-xz {
			width: 324rpx;
			height: 90rpx;
			background: #FFC400;
			border-radius: 52rpx;
			font-family: PingFangSC, PingFang SC;
			font-weight: 600;
			font-size: 30rpx;
			color: #FFFFFF;
			line-height: 30rpx;
			display: flex;
			justify-content: center;
			align-items: center;
			margin-left: 46rpx;
		}


	}




	.pop-number-detail-list {
		width: 750rpx;
		height: 1246rpx;
		background: #FFFFFF;
		border-radius: 20rpx 20rpx 0rpx 0rpx;
		display: flex;
		flex-direction: column;
		position: relative;

		.view-pop-head {
			width: 750rpx;
			height: 96rpx;
			display: flex;
			align-items: center;
			position: relative;

			.back-button {
				width: 48rpx;
				height: 48rpx;
				margin-left: 16rpx;
			}

			.text-title {
				font-family: PingFangSC, PingFang SC;
				font-weight: 600;
				font-size: 32rpx;
				color: #656565;
				line-height: 32rpx;
				width: 680rpx;
				display: flex;
				justify-content: center;
				// position: absolute;
			}


		}

		.view-number-title {
			width: 750rpx;
			height: 72rpx;
			background: #F8F8F8;
			margin-top: 20rpx;
			display: flex;
			flex-direction: row;

			.text-title-base {
				font-family: PingFangSC, PingFang SC;
				font-weight: 400;
				font-size: 26rpx;
				color: #ABABAB;
				line-height: 26rpx;
				display: flex;
				align-items: center;
				justify-content: center;
			}

		}

		.view-number-list {
			flex: 1;
			overflow-y: scroll;

			// background: #EA3752;
			.view-number-list-dan {
				background: #FEFBEB;
			}

			.view-number-list-shuang {}

			.view-number-list-ds {
				width: 750rpx;
				display: flex;
				flex-direction: row;

				.tag-text-style {
					display: inline-flex;
					flex-wrap: wrap;
					padding: 5rpx 9rpx;
				}
			}


		}

		.text-list-base {
			font-family: PingFangSC, PingFang SC;
			font-weight: 400;
			font-size: 26rpx;
			color: #2C2E3A;
			line-height: 28rpx;
			display: flex;
			align-items: center;
			justify-content: center;
		}

		.view-text-list-base {
			// padding: 28rpx 9rpx;
			padding-top: 14rpx;
			padding-bottom: 14rpx;
			font-family: PingFangSC, PingFang SC;
			font-weight: 400;
			font-size: 26rpx;
			color: #2C2E3A;
			line-height: 28rpx;
			display: flex;
			flex-direction: row;
			flex-wrap: wrap;
			justify-content: flex-start;
			border-right: 2rpx solid #D8D8D8;
			width: 331rpx;
		}

		.text-title1 {
			border-right: 2rpx solid #D8D8D8;
			width: 78rpx;
		}

		.text-title2 {
			border-right: 2rpx solid #D8D8D8;
			width: 168rpx;
		}

		.text-title3 {
			border-right: 2rpx solid #D8D8D8;
			width: 330rpx;
		}

		.text-title4 {
			width: 168rpx;
		}
	}

	.pop-remark {
		width: 750rpx;
		height: 680rpx;
		background: #FFFFFF;
		border-radius: 20rpx 20rpx 0rpx 0rpx;

		.view-pop-remark-head {
			width: 750rpx;
			height: 96rpx;
			display: flex;
			align-items: center;
			// border: 1rpx solid;

			.text-title {
				font-family: PingFangSC, PingFang SC;
				font-weight: 600;
				font-size: 32rpx;
				color: #656565;
				line-height: 32rpx;
				margin-left: 312rpx;
			}

			.image-cha {
				width: 30rpx;
				height: 30rpx;
				margin-left: 250rpx;
			}
		}

		.view-cfwz {
			width: 750rpx;
			height: 60rpx;
			margin-top: 32rpx;
			// border: 1rpx solid;
			display: flex;
			flex-direction: row;
			align-items: center;

			.text-cfwz {
				font-family: PingFangSC, PingFang SC;
				font-weight: 400;
				font-size: 28rpx;
				color: #2C2E3A;
				line-height: 28rpx;
				margin-left: 28rpx;
			}

			.view-guzi {
				width: 414rpx;
				height: 50rpx;
				margin-left: 12rpx;
				// border: 1rpx solid;
				white-space: nowrap;
				overflow-x: scroll;

				.view-guzi-little {
					margin-left: 16rpx;
					margin-right: 16rpx;
					display: inline-block;

					.label-guizi {
						width: 60rpx;
						height: 50rpx;
						border-radius: 12rpx;
						font-family: PingFangSC, PingFang SC;
						font-weight: 600;
						font-size: 26rpx;
						line-height: 26rpx;
						display: flex;
						align-items: center;
						justify-content: center;

					}
				}


				.label-guizi-select {
					background: #FDF1DE;
					color: #AE823C;
				}

				.label-guizi-no-select {
					background: #F8F8F8;
					color: #2C2E39;
				}
			}

			.image-shu {
				width: 12rpx;
				height: 56rpx;
			}

			.image-jia {
				width: 28rpx;
				height: 28rpx;
				margin-left: 24rpx;
				margin-right: 40rpx;
			}

			.image-jian {
				width: 28rpx;
				height: 4rpx;
			}
		}

		.view-gmjg {
			width: 750rpx;
			// height: 70rpx;
			margin-top: 32rpx;
			// border: 1rpx solid;
			display: flex;
			flex-direction: row;
			align-items: center;

			.text-gmjg {
				font-family: PingFangSC, PingFang SC;
				font-weight: 400;
				font-size: 28rpx;
				color: #2C2E3A;
				line-height: 28rpx;
				margin-left: 28rpx;
			}

			.input-gmjg {
				margin-left: 12rpx;
				padding-left: 20rpx;
				// padding-top: 10rpx;
				font-family: PingFangSC, PingFang SC;
				font-weight: 400;
				font-size: 26rpx;
				line-height: 26rpx;
				width: 328rpx;
				height: 66rpx;
				background: url('/static/images/first/input_border_328_66.png');
				background-size: cover;
			}
		}

		.textarea-qt {
			width: 694rpx;
			height: 132rpx;
			background: url('/static/images/first/input_border_694_132.png');
			background-size: cover;
			margin-left: 28rpx;
			margin-top: 30rpx;

			font-family: PingFangSC, PingFang SC;
			font-weight: 400;
			font-size: 26rpx;
			line-height: 42rpx;
			padding-left: 16rpx;
			padding-top: 16rpx;
		}

		.label-remark-qd {
			display: flex;
			align-items: center;
			justify-content: center;
			width: 694rpx;
			height: 84rpx;
			background: #FFC400;
			border-radius: 42rpx;

			font-family: PingFangSC, PingFang SC;
			font-weight: 600;
			font-size: 32rpx;
			color: #FFFFFF;
			line-height: 44rpx;
			margin-left: 28rpx;
			margin-top: 60rpx;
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
		// border-style: solid;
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
			// border: 1rpx solid red;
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
			// align-items: center;
			// justify-content: center;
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
			// border: 1rpx solid red;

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
			// border: 1rpx solid;
			flex-direction: column;
			padding-left: 16rpx;
			// row-gap: 12rpx;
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
					// border: 1rpx solid;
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
					// border: 1rpx solid red;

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