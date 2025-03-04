<template>
	<view class="page-out">
		<view class="normal-login-container">
			<view class="view-my">
				<image v-if="ifSpecial==1" class="image-pei-8t" @click="clickGoPei8t" src="../../../static/images/warehouse/pei_8t.png"></image>
				<text class="text-my-title">我的仓库</text>
				<label v-if="isRuku==2" class="label-my" @click="jumpAdd()">
					<image class="image-my" src="../../../static/images/warehouse/baoxiang.png"></image>
					<text class="text-my-add">添加宝贝</text>
				</label>
			</view>
			<view class="view-member">
				<view class="view-member-head">
					<text class="text-gchy">共创会员</text>
					<text class="text-gchy-why">什么是共创会员</text>
					<image @click="clickMember" class="image-wenhao" src="../../../static/images/warehouse/question_mark.png"></image>
				</view>
				<view v-if="ifMember==0" class="view-white">
					<view class="view-white-line">
						<image class="image-avatar" :src="avatar"></image>
						<text class="text-nickname-pt">{{nickName}}</text>
						<label @click="toMember" class="label-to-member">
							<text class="text-to-member">成为共创会员</text>
						</label>
					</view>
					<view class="view-invite-intro-div">
						<text class="text-invite-intro">成为共创会员，邀请他人注册，分享发展红利</text>
					</view>
				</view>
				<view v-if="ifMember==1" class="view-white">
					<view class="view-white-line">
						<image class="image-avatar" :src="avatar"></image>
						<image class="image-v" src="../../../static/images/warehouse/member.png"></image>
						<view class="view-member-div">
							<text class="text-nickname-member">{{nickName}}</text>
							<text class="text-member-code">会员码: {{memberNumber}}</text>
						</view>
						<label @click="clickInvite" class="label-invite"><text class="text-invite">立即邀请</text></label>
					</view>
					<view class="view-invite-count-div" @click="clickInviteList">
						<text class="text-invite-count">已邀请人数：{{inviterCount}}</text>
						<image class="image-shuru" src="/static/images/user/enter.png" />
					</view>
				</view>
			</view>
			<!-- <view class="view-weiyue">
			<image class="image-hong-tan" src="/static/images/warehouse/hong_tanhao.png" />
			<text class="text-b-wyts">您有一次违约记录</text>
			<image class="image-ckxq" src="/static/images/warehouse/ckxq.png" />
		</view> -->
			<view class="view-wdjy">
				<view class="view-wdjy-first">
					<text class="text-wdjy">我的交易</text>
					<view class="text-tixian" @tap="withdrawalHandle">提现
						<image class="image-kuozhan-yellow" src="/static/images/discussPrice/yellow_kuozhan.png" />
					</view>
				</view>
				<view class="view-wdjy-second">
					<navigator url="/pages/order/myBought/index">
						<view class="view-wdjy-little-box">
							<image class="image-cdtb" src="/static/images/warehouse/maidao.png" />
							<text class="text-tishi-weben">我买到的</text>
							<text class="text-hong-shu" v-if="buyCount&&buyCount>0">{{buyCount}}</text>
						</view>
					</navigator>
					<navigator url="/pages/order/mySold/index">
						<view class="view-wdjy-little-box">
							<image class="image-cdtb" src="/static/images/warehouse/maichu.png" />
							<text class="text-tishi-weben">我卖出的</text>
							<text class="text-hong-shu" v-if="sellCount&&sellCount>0">{{sellCount}}</text>
						</view>
					</navigator>
					<navigator url="/pages/discussPrice/sellerPrice/index">
						<view class="view-wdjy-little-box">
							<image class="image-cdtb" src="/static/images/warehouse/yijia.png" />
							<text class="text-tishi-weben">我的议价</text>
							<text class="text-hong-shu" v-if="discussCount&&discussCount>0">{{discussCount}}</text>
						</view>
					</navigator>
					<navigator url="/pages/information/MyPublish/index">
						<view class="view-wdjy-little-box">
							<image class="image-cdtb" src="/static/images/warehouse/fabu.png" />
							<text class="text-tishi-weben">我的发布</text>
							<!-- <text class="text-hong-shu">1</text> -->
						</view>
					</navigator>
				</view>
			</view>
			<!-- <view class="view-dfk">
			<text class="text-dfk">待付款</text>
			<text class="text-hml">J012345678 J01234567 J01234567</text>
			<text class="text-syzf">剩余支付时间：23:34:08</text>
			<label class="label-ljzf">立即支付</label>
		</view> -->
			<image v-if="isRuku==1" class="image-placeholder" src="../../../static/images/warehouse/placeholder_image.png">
			</image>
			<text v-if="isRuku==1" class="text-shp">仓库里还没宝贝呢，立马上新好品吧</text>
			<label @click="jumpAdd()" v-if="isRuku==1" class="label-add-baby">添加宝贝</label>
			<view class="view-page-warehouse" v-show="isRuku==0||isRuku==2">
				<z-paging ref="pagingWarehouse" v-model="items" @query="queryList" :fixed="false" :default-page-no="0" :default-page-size="10" :auto-clean-list-when-reload="false" :auto-scroll-to-top-when-reload="false">
					<template #refresher="{refresherStatus}">
						<customRefresher :status="refresherStatus" />
					</template>
					<template #loadingMoreNoMore>
						<customNomore />
					</template>
					<view v-for="item in items" :key="item.id">
						<view v-if="item.productCategoryId == BanknoteCaregoryEnum.LOONG_2024_BANKNOTE.code||item.productCategoryId == BanknoteCaregoryEnum.SNAKE_2025_BANKNOTE.code" class="loong-view">
							<view class="loong-big">
								<image class="image-loong" :src="item.imageUrls[0]"></image>
								<view class="loong-right">
									<view class="view-right-first">
										<text class="loong-taxt-category">{{item.productName}}</text>
										<text class="loong-taxt-stock">总库存：{{item.stock}}</text>
									</view>
									<view class="view-right-second">
										<text class="loong-taxt-stock">总计价格：</text>
										<text class="loong-taxt-asset">¥{{item.asset}}</text>
									</view>
									<label class="loong-label" @click="clickDelete(item.id,item.productCategoryId)">删除</label>
									<label class="loong-label" @click="cilckRecord(item.productCategoryId)">记录</label>
									<label class="loong-label" @click="cilckDetail(item.id,item.productCategoryId,item.productName)">详情</label>
								</view>
							</view>
							<view class="loong-little">
								<text class="loong-type-num">类型/数量</text>
								<view class="loong-bank-big">
									<view class="view-san">
										<label class="label-san-name" @click="cilckNumberDetail('1',item.id,'',item.productCategoryId,'',item.productName)">{{item.jsonObject.san.name}}</label>
										<view class="view-little-num-image" @click="check(1,item)">
											<text class="text-san-num" :style="{ color: item.san }">x{{item.jsonObject.san.allCount}}</text>
											<image class="image-san-driect" :src="item.pic1"></image>
										</view>
									</view>
									<view class="view-san">
										<label class="label-san-name" @click="cilckNumberDetail('2',item.id,'',item.productCategoryId,'',item.productName)">{{item.jsonObject.shi.name}}</label>
										<view class="view-little-num-image" @click="check(2,item)">
											<text class="text-san-num" :style="{ color: item.shi }">x{{item.jsonObject.shi.allCount}}</text>
											<image class="image-san-driect" :src="item.pic2">
											</image>
										</view>
									</view>
									<view class="view-san">
										<label class="label-san-name" @click="cilckNumberDetail('3',item.id,'',item.productCategoryId,'',item.productName)">{{item.jsonObject.bai.name}}</label>
										<view class="view-little-num-image" @click="check(3,item)">
											<text class="text-san-num" :style="{ color: item.bai }">x{{item.jsonObject.bai.allCount}}</text>
											<image class="image-san-driect" :src="item.pic3">
											</image>
										</view>
									</view>
								</view>
								<image class="image-driect" :style="{marginLeft:item.driectMarginLeft}" src="../../../static/images/warehouse/direct.png"></image>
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
				<uni-popup ref="popupMember" type="center">
					<view class="view-popup-member">
						<image class="image-laba" src="/static/images/head/laba.png"></image>
						<text class="text-article-title">成为共创会员</text>
						<text class="text-article-content">
							注册成为会员后，用户将获得一个唯一的邀请码，分享给他人并成功邀请注册后，邀请人将获得积分奖励。 </text>
						<text class="text-article-content">
							积分可以用于兑换增值服务或参加活动，随着邀请的增加，会员将解锁更多特权。当被邀请者完成特定任务时，邀请人还可以获得额外的奖励。
						</text>

						<label @click="closePopupMember" class="lable-member-queding">确定</label>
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
				<uni-popup ref="popupPeihao8t" type="center">
					<view class="view-popup-peihao view-popup-peihao_8t">
						<view class="view-ph-list-box" style="margin-left: 68rpx; margin-top: 430rpx;">
							<view class="view-ph-list" v-for="item in tail8SameList">
								<text class="text-aa">{{item.type=='1'?'散钞':''}}{{item.type=='2'?'标十':''}}{{item.type=='3'?'标百':''}}</text>
								<text class="text-bb">{{item.firstNumber}}{{item.lastNumber?'…':''}}{{item.lastNumber}}</text>
							</view>
						</view>
						<view class="view-button" style="margin-left: 68rpx;" @click="jumpRecordetail"></view>
					</view>
					<image class="image-guanbi" style="margin-left: 280rpx;" @click="clickClosePeihao8t" src="/static/images/first/guanbi_white.png">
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

			<!-- 实名认证pop -->
			<custom-confirm ref="authenticationPopDom" title="" confirmText="立即认证" cancelText="稍后认证" @sumitEvent="goToAuth">
				<view style="text-align: center;">您还未实名认证，请先去实名哦～</view>
			</custom-confirm>
		</view>
	</view>
</template>

<script setup>
	import storage from '@/utils/storage';
	import store from '@/store';
	import customRefresher from '@/components/custom-refresher/custom-refresher.vue';
	import customNomore from '@/components/custom-nomore/custom-nomore.vue';
	import { getWarehouseProductList, warehouseStatistic } from '@/api/product/productTemp.js';
	import { bargainingCount, bargainingCount2 } from '@/api/trade/trade.js';
	import { queryOrderCount } from '@/api/order/order.js';
	import { ref, computed, onMounted, nextTick } from "vue";
	import { onLoad, onShow } from "@dcloudio/uni-app";
	import { BanknoteCaregoryEnum } from '@/enum/BanknoteCaregoryEnum.js';
	//提现前实名认证
	const authenticationPopDom = ref(null)
	const withdrawalHandle = () => {
		const isAuthentication = store.state.user.finishLevel >= 2
		if (!isAuthentication) {
			authenticationPopDom.value.open()
			return
		}
		uni.navigateTo({
			url: '/pages/withdrawal/account'
		})
	}

	const goToAuth = () => {
		uni.navigateTo({
			url: '/pages/information/personalNmaeAuth/index'
		})
	}

	//常规参数
	const nickName = computed(() => store.state.user.nickName);
	const avatar = computed(() => store.state.user.avatar);
	const ifLogin = computed(() => store.state.user.ifLogin);
	const ifSpecial = computed(() => store.state.user.ifSpecial);
	const ifMember = computed(() => store.state.user.ifMember);
	const inviterCode = computed(() => store.state.user.inviterCode);
	const memberNumber = computed(() => store.state.user.memberNumber);
	const inviterCount = computed(() => store.state.user.inviterCount);

	const isRuku = ref(0);
	const popupMember = ref(null);
	const popup = ref(null);
	const popupPeihao = ref(null);
	const popupPeihao100 = ref(null);
	const popupPeihao8t = ref(null);
	const popupPeihaoSelf8t = ref(null);

	const matchSuccessList = ref([]);
	const tag100AddedList = ref([]);
	const tail8SameList = ref([]);
	const tail8SameSelfList = ref([]);
	const recordDetailId = ref('');
	const productName = ref('');

	const buyCount = ref(0);
	const sellCount = ref(0);
	const discussCount = ref(0);

	//分页相关参数
	const items = ref([]);
	const pagingWarehouse = ref(null); // 无更多数据标志


	const productCategoryId = ref('');
	const productTempId = ref('');

	const queryList = (pageNo, pageSize) => {

		warehouseStatistic().then(res => {
			// console.log('res: ' + JSON.stringify(res))
			if (res.code == 200) {
				if (!res.data.every(item => item === null)) {
					isRuku.value = 2;
					const newItems = res.data.filter(item => item !== null);
					newItems.forEach(item => {
						item.crownType = '1';
						item.driectMarginLeft = '70rpx';
						item.san = '#B6802B'
						item.shi = '#ABABAB'
						item.bai = '#ABABAB'
						item.pic1 = '../../../static/images/warehouse/type_number_open.png';
						item.pic2 = '../../../static/images/warehouse/type_number_close.png';
						item.pic3 = '../../../static/images/warehouse/type_number_close.png';
						item.tagLittleList = item.jsonObject.san.countList;
					})
					pagingWarehouse.value.completeByNoMore(newItems, true);
				} else {
					isRuku.value = 1;
				}
			}
		}).catch(res => {
			pagingWarehouse.value.complete(false);
		})

	};


	const check = (type, item) => {
		// console.log(type)
		// console.log('tagList:'+JSON.stringify(tagList))
		// tagLittleList.value = tagList;

		if (type == 1) {
			item.crownType = '1';
			item.driectMarginLeft = '70rpx';
			item.san = '#B6802B'
			item.shi = '#ABABAB'
			item.bai = '#ABABAB'
			item.pic1 = '../../../static/images/warehouse/type_number_open.png';
			item.pic2 = '../../../static/images/warehouse/type_number_close.png';
			item.pic3 = '../../../static/images/warehouse/type_number_close.png';
			item.tagLittleList = item.jsonObject.san.countList;
		} else if (type == 2) {
			item.crownType = '2';
			item.driectMarginLeft = '290rpx';
			item.san = '#ABABAB'
			item.shi = '#B6802B'
			item.bai = '#ABABAB'
			item.pic1 = '../../../static/images/warehouse/type_number_close.png';
			item.pic2 = '../../../static/images/warehouse/type_number_open.png';
			item.pic3 = '../../../static/images/warehouse/type_number_close.png';
			item.tagLittleList = item.jsonObject.shi.countList;
		} else if (type == 3) {
			item.crownType = '3';
			item.driectMarginLeft = '510rpx';
			item.san = '#ABABAB'
			item.shi = '#ABABAB'
			item.bai = '#B6802B'
			item.pic1 = '../../../static/images/warehouse/type_number_close.png';
			item.pic2 = '../../../static/images/warehouse/type_number_close.png';
			item.pic3 = '../../../static/images/warehouse/type_number_open.png';
			item.tagLittleList = item.jsonObject.bai.countList;
		} else {

		}
	};

	const jumpDriect = () => {
		uni.navigateTo({
			url: '/pages/warehouse/driect/index'
		});
	};
	const clickInviteList = () => {
		uni.navigateTo({
			url: '/pages/warehouse/inviteList/index'
		});
	};
	const jumpAdd = () => {
		uni.navigateTo({
			url: '/pages/warehouse/addWarehouse/index'
		});
	};
	const clickGoPei8t = () => {
		uni.navigateTo({
			url: '/pages/warehouse/addWarehouse/queryNumber'
		});
	};
	const clickText = () => {
		uni.navigateTo({
			url: '/pages/warehouse/deleteText/index?productCategoryId=' + productCategoryId.value +
				'&productTempId=' + productTempId.value
		});
	};
	const clickPhoto = () => {
		uni.navigateTo({
			url: '/pages/warehouse/deletePhoto/index?productCategoryId=' + productCategoryId.value +
				'&productTempId=' + productTempId.value
		});
	};
	const cilckRecord = (productCategoryIdCan) => {
		// console.log('Navigating with productCategoryId:', productCategoryId);
		productCategoryId.value = productCategoryIdCan;
		uni.setStorageSync('productType', productCategoryId.value);
		uni.navigateTo({
			url: '/pages/warehouse/record/index?productCategoryId=' + productCategoryId
		});
	};
	const cilckDetail = (id, productCategoryIdCan, productName) => {
		productCategoryId.value = productCategoryIdCan;
		uni.setStorageSync('productType', productCategoryId.value);
		uni.navigateTo({
			url: '/pages/warehouse/numberDefaultDetail/index?productTempId=' + id +
				'&productCategoryId=' + productCategoryId.value + '&productName=' + productName
		});
	};
	const cilckNumberDetail = (crownType, id, tagId, productCategoryIdCan, tagNames, productName) => {
		productCategoryId.value = productCategoryIdCan;
		uni.setStorageSync('productType', productCategoryId.value);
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
	const toMember = () => {
		uni.navigateTo({
			url: '/pages/member/member/index'
		});
	};
	const clickInvite = () => {
		uni.navigateTo({
			url: '/pages/member/invite/index'
		});
	};

	const jumpRecordetail = () => {
		uni.navigateTo({
			url: '/pages/warehouse/recordDetail/index?id=' + recordDetailId.value
		});
	};



	const clickDelete = (productTempIdCan, productCategoryIdCan) => {
		productCategoryId.value = productCategoryIdCan;
		productTempId.value = productTempIdCan;
		uni.setStorageSync('productType', productCategoryId.value);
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
		popupPeihao8t.value.close()
	}
	const clickClosePeihaoSelf8t = () => {
		popupPeihaoSelf8t.value.close()
	}
	const clickMember = (e) => {
		popupMember.value.open()
	};
	const closePopupMember = () => {
		popupMember.value.close()
	}

	const loginSuccess = () => {
		// 设置用户信息
		store.dispatch('GetIOSInfo').then(res => {
			// console.log('获取用户res1:' + JSON.stringify(res))
			// console.log('avatar:' + avatar.value)
		}).finally(() => {
				// uni.hideLoading();
			}

		);

	}

	onMounted(() => {
		// popupPeihao.value.open();

		// popupPeihao8t.value.open();
	})

	onShow(() => {
		authenticationPopDom.value && authenticationPopDom.value.close()
		// console.log('ifLogin.value:' + ifLogin.value)
		loginSuccess();

		bargainingCount2().then(res => {
			// console.log(JSON.stringify(res))
			discussCount.value = res.data[0];
		});
		queryOrderCount().then(res => {
			// console.log(JSON.stringify(res))
			buyCount.value = res.data.buyerTotalCount;
			sellCount.value = res.data.sellerTotalCount;
		})
	});
	const reloadMyWarehouse = () => {
		// console.log('页面刷新000')
		pagingWarehouse.value.reload();
	}
	onLoad((options) => {
		uni.$on('reloadMyWarehouse', reloadMyWarehouse)
		// console.log('options:' + JSON.stringify(options))
		if (options) {
			recordDetailId.value = options.recordDetailId || '';
			matchSuccessList.value = options.matchSuccessList ? JSON.parse(decodeURIComponent(options.matchSuccessList)) : [];
			tag100AddedList.value = options.tag100AddedList ? JSON.parse(decodeURIComponent(options.tag100AddedList)) : [];
			tail8SameList.value = options.tail8SameList ? JSON.parse(decodeURIComponent(options.tail8SameList)) : [];
			tail8SameSelfList.value = options.tail8SameSelfList ? JSON.parse(decodeURIComponent(options.tail8SameSelfList)) : [];
			let msg = options.msg || '';
			if (tail8SameList.value.length > 0) {
				setTimeout(() => {
					popupPeihao8t.value.open();
				}, 500);

			} else if (tag100AddedList.value.length > 0) {
				setTimeout(() => {
					popupPeihao100.value.open();
				}, 500);

			} else if (matchSuccessList.value.length > 0) {
				setTimeout(() => {
					popupPeihao.value.open();
				}, 500);

			} else if (tail8SameSelfList.value.length > 0) {
				setTimeout(() => {
					popupPeihaoSelf8t.value.open();
				}, 500);

			} else if (msg) {
				uni.showToast({
					title: msg,
					icon: 'none'
				})
			} else {}
		}
	});
</script>

<style lang="scss" scoped>
	.page-out {
		width: 100vw;
		height: 100vh;
		position: relative;
		background: #FFFFFF;
		display: flex;
		justify-content: center;
	}

	.normal-login-container {
		width: 750rpx;
		height: 100vh;
		display: flex;
		flex-direction: column;
		align-items: center;

		.view-my {
			width: 750rpx;
			height: 204rpx;
			background: linear-gradient(217deg, #F1FCFF 0%, #FCEFD3 100%);
			background-image: url('../../../static/images/warehouse/head_image.png');
			background-size: cover;
			position: relative;

			.image-pei-8t {
				width: 84rpx;
				height: 58rpx;
				position: absolute;
				left: 28rpx;
				top: 112rpx;
			}

			.text-my-title {
				display: inline-block;
				padding: 0;
				height: 34rpx;
				font-family: PingFangSC, PingFang SC;
				font-weight: 500;
				font-size: 34rpx;
				color: #2C2E3A;
				line-height: 34rpx;
				position: absolute;
				top: 126rpx;
				left: 300rpx;
			}

			.label-my {
				width: 100rpx;
				height: 104rpx;
				display: flex;
				flex-direction: column;
				align-items: center;
				position: absolute;
				top: 84rpx;
				right: 28rpx;

				.image-my {
					width: 84rpx;
					height: 70rpx;
				}

				.text-my-add {
					font-family: PingFangSC, PingFang SC;
					font-weight: 600;
					font-size: 24rpx;
					color: #BF7D2B;
					line-height: 24rpx;
					margin-top: 6rpx;
				}
			}
		}

		.view-member {
			margin-top: 14rpx;
			width: 714rpx;
			height: 280rpx;
			background-image: url('../../../static/images/warehouse/background_big.png');
			background-size: cover;
			background-position: center;
			background-repeat: no-repeat;
			z-index: 40;

			.view-member-head {
				margin-top: 30rpx;

				.text-gchy {
					margin-left: 46rpx;
					width: 112rpx;
					height: 28rpx;
					font-family: PingFangSC, PingFang SC;
					font-weight: 500;
					font-size: 28rpx;
					color: #B76725;
					line-height: 28rpx;
					text-align: left;
					font-style: normal;
				}

				.text-gchy-why {
					width: 168rpx;
					height: 24rpx;
					font-family: PingFangSC, PingFang SC;
					font-weight: 400;
					font-size: 24rpx;
					color: #B76725;
					line-height: 24rpx;
					text-align: left;
					font-style: normal;
					margin-left: 10rpx;
					margin-right: 6rpx;
				}

				.image-wenhao {
					width: 24rpx;
					height: 24rpx;
				}
			}

			.view-white {
				background-image: url('../../../static/images/warehouse/background_white.png');
				background-size: cover;
				background-position: center;
				background-repeat: no-repeat;
				width: 662rpx;
				height: 176rpx;
				margin-top: 15rpx;
				margin-left: 25rpx;

				.view-white-line {
					display: flex;
					flex-wrap: nowrap;

					.image-avatar {
						width: 72rpx;
						height: 72rpx;
						margin-left: 20rpx;
						margin-top: 20rpx;
						border-radius: 100%;
					}

					.image-v {
						width: 32rpx;
						height: 32rpx;
						margin-left: -30rpx;
						margin-top: 60rpx;
					}

					.text-nickname-pt {
						width: 282rpx;
						height: 30rpx;
						font-family: PingFangSC, PingFang SC;
						font-weight: 500;
						font-size: 29rpx;
						color: #2C2E3A;
						line-height: 30rpx;
						text-align: left;
						font-style: normal;
						margin-left: 10rpx;
						margin-top: 42rpx;
					}

					.label-to-member {
						width: 216rpx;
						height: 56rpx;
						background: #FFC400;
						border-radius: 28rpx;
						display: flex;
						justify-content: center;
						align-items: center;
						margin-left: 42rpx;
						margin-top: 28rpx;

						.text-to-member {
							width: 168rpx;
							height: 28rpx;
							font-family: PingFangSC, PingFang SC;
							font-weight: 600;
							font-size: 25rpx;
							color: #FFFFFF;
							line-height: 28rpx;
							text-align: center;
							font-style: normal;
						}
					}

					.view-member-div {
						margin-left: 10rpx;
						margin-top: 20rpx;
						display: flex;
						flex-direction: column;
						width: 370rpx;
						// border-style: solid;

						.text-nickname-member {
							display: block;
							// width: 282rpx;
							// height: 30rpx;
							font-family: PingFangSC, PingFang SC;
							font-weight: 500;
							font-size: 29rpx;
							color: #2C2E3A;
							line-height: 30rpx;
							text-align: left;
							font-style: normal;
						}

						.text-member-code {
							display: block;
							// width: 230rpx;
							// height: 26rpx;s
							font-family: PingFangSC, PingFang SC;
							font-weight: 400;
							font-size: 25rpx;
							color: #B76725;
							line-height: 26rpx;
							text-align: left;
							font-style: normal;
							margin-top: 10rpx;
						}
					}

					.label-invite {
						width: 160rpx;
						height: 56rpx;
						background: #FFC400;
						border-radius: 28rpx;
						display: flex;
						justify-content: center;
						align-items: center;
						// margin-left: 20rpx;
						margin-top: 28rpx;

						.text-invite {
							width: 112rpx;
							height: 28rpx;
							font-family: PingFangSC, PingFang SC;
							font-weight: 600;
							font-size: 20rpx;
							color: #FFFFFF;
							line-height: 28rpx;
							text-align: center;
							font-style: normal;
						}
					}
				}

				.view-invite-count-div {
					margin-left: 20rpx;
					margin-top: 24rpx;
					display: flex;
					flex-direction: row;
					align-items: center;

					.text-invite-count {
						// width: 172rpx;
						height: 26rpx;
						font-family: PingFangSC, PingFang SC;
						font-weight: 400;
						font-size: 26rpx;
						color: #ABABAB;
						line-height: 26rpx;
						text-align: left;
						font-style: normal;
					}

					.image-shuru {
						width: 16rpx;
						height: 24rpx;
						margin-left: 6rpx;
					}
				}

				.view-invite-intro-div {
					width: 618rpx;
					height: 52rpx;
					background: rgb(230, 204, 175, 0.3);
					border-radius: 8rpx;
					margin-top: 16rpx;
					margin-left: 8rpx;
					display: flex;
					align-items: center;

					.text-invite-intro {
						// width: 560rpx;
						height: 28rpx;
						font-family: PingFangSC, PingFang SC;
						font-weight: 400;
						font-size: 28rpx;
						color: #B76725;
						line-height: 28rpx;
						text-align: left;
						font-style: normal;
						margin-left: 12rpx;
					}
				}
			}
		}

		.view-weiyue {
			width: 670rpx;
			height: 100rpx;
			background-image: url('../../../static/images/warehouse/wyd.png');
			background-size: cover;
			margin-top: -28rpx;
			z-index: 20;
			display: flex;
			align-items: center;
			padding-top: 10rpx;

			.image-hong-tan {
				width: 28rpx;
				height: 28rpx;
				margin-left: 24rpx;
			}

			.text-b-wyts {
				font-family: PingFangSC, PingFang SC;
				font-weight: 600;
				font-size: 28rpx;
				color: #FF5500;
				line-height: 28rpx;
				margin-left: 8rpx;
			}

			.image-ckxq {
				width: 152rpx;
				height: 50rpx;
				margin-left: 200rpx;
			}
		}


		.view-wdjy {
			width: 694rpx;
			height: 188rpx;
			background: #FFFFFF;
			border-radius: 12rpx;
			margin-top: 20rpx;

			.view-wdjy-first {
				display: flex;
				flex-direction: row;
				justify-content: space-between;
				padding: 24rpx 20rpx;

				.text-wdjy {
					font-family: PingFangSC, PingFang SC;
					font-weight: 600;
					font-size: 28rpx;
					color: #2C2E3A;
					line-height: 28rpx;
				}

				.text-tixian {
					font-family: PingFangSC, PingFang SC;
					font-weight: 600;
					font-size: 28rpx;
					color: #FFC400;
					line-height: 28rpx;
				}

				.image-kuozhan-yellow {
					width: 16rpx;
					height: 24rpx;
				}
			}

			.view-wdjy-second {
				display: flex;
				flex-direction: row;

				.view-wdjy-little-box {
					width: 100rpx;
					height: 78rpx;
					margin: 10rpx 36rpx;
					display: flex;
					flex-direction: column;
					align-items: center;
					position: relative;

					.image-cdtb {
						width: 44rpx;
						height: 44rpx;
					}

					.text-tishi-weben {
						font-family: PingFangSC, PingFang SC;
						font-weight: 400;
						font-size: 22rpx;
						color: #656565;
						line-height: 22rpx;
						margin-top: 12rpx;
					}

					.text-hong-shu {
						top: -10rpx;
						right: 10rpx;
						position: absolute;
						background: #FF5500;
						color: #fff;
						height: 28rpx;
						min-width: 28rpx;
						line-height: 28rpx;
						border-radius: 28rpx;
						font-size: 22rpx;
						display: inline-block;
						text-align: center;
						padding: 0 2rpx;
						box-sizing: border-box;
						// right: -14rpx;
						// top: 8rpx;
					}
				}
			}
		}

		.view-dfk {
			width: 690rpx;
			height: 114rpx;
			background: #FFFFFF;
			border-radius: 12rpx;
			margin-top: 10rpx;
			position: relative;

			.text-dfk {
				font-family: PingFangSC, PingFang SC;
				font-weight: 600;
				font-size: 28rpx;
				color: #2C2E3A;
				line-height: 28rpx;
				position: absolute;
				left: 20rpx;
				top: 16rpx;
			}

			.text-hml {
				width: 306rpx;
				height: 24rpx;
				font-family: PingFangSC, PingFang SC;
				font-weight: 600;
				font-size: 24rpx;
				color: #ABABAB;
				line-height: 24rpx;
				position: absolute;
				left: 114rpx;
				top: 20rpx;
				white-space: nowrap;
				/* 防止换行 */
				overflow: hidden;
				/* 隐藏超出部分 */
				text-overflow: ellipsis;
				/* 超出部分显示省略号 */
				// border: 1rpx solid;
			}

			.text-syzf {
				font-family: PingFangSC, PingFang SC;
				font-weight: 400;
				font-size: 24rpx;
				color: #BF7D2B;
				line-height: 24rpx;
				position: absolute;
				left: 20rpx;
				bottom: 28rpx;
			}

			.label-ljzf {
				width: 160rpx;
				height: 56rpx;
				background: #FFC400;
				border-radius: 28rpx;

				font-family: PingFangSC, PingFang SC;
				font-weight: 600;
				font-size: 28rpx;
				color: #FFFFFF;
				line-height: 28rpx;
				padding: 14rpx 24rpx;
				position: absolute;
				right: 20rpx;
				bottom: 26rpx;
			}
		}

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

			// .text-add-baby {
			// 	font-family: PingFangSC, PingFang SC;
			// 	font-weight: 600;
			// 	font-size: 30rpx;
			// 	color: #FFFFFF;
			// 	line-height: 30rpx;
			// 	text-align: center;
			// 	font-style: normal;
			// }
		}

		.view-page-warehouse {
			flex: 1;
			display: flex;
			width: 750rpx;
			overflow-y: hidden;
			margin-top: 20rpx;
			// border: 1rpx solid;
		}

		.loong-view {
			width: 694rpx;
			margin-left: 28rpx;
			margin-bottom: 30rpx;
			// border: 1rpx solid;
			// height: 594rpx;

			.loong-big {
				width: 694rpx;
				height: 224rpx;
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
					width: 474rpx;
					height: 160rpx;

					.view-right-first {
						width: 474rpx;
						// border-style: solid;
						display: flex;
						flex-direction: row;

						// justify-content: space-between;
						.loong-taxt-category {
							width: 474rpx;
							height: 30rpx;
							font-family: PingFangSC, PingFang SC;
							font-weight: 600;
							font-size: 30rpx;
							color: #2C2E3A;
							line-height: 30rpx;
							text-align: left;
							font-style: normal;
							display: block;
						}

						.loong-taxt-stock {
							// margin-top: 24rpx;
							margin-bottom: 26rpx;
							width: 250rpx;
							height: 24rpx;
							font-family: PingFangSC, PingFang SC;
							font-weight: 400;
							font-size: 24rpx;
							color: #C46200;
							line-height: 24rpx;
							text-align: right;
							font-style: normal;
							display: block;
							// border-style: solid;
						}

					}

					.view-right-second {
						display: flex;

						.loong-taxt-stock {
							// margin-top: 24rpx;
							margin-bottom: 26rpx;
							// width: 200rpx;
							height: 24rpx;
							font-family: PingFangSC, PingFang SC;
							font-weight: 400;
							font-size: 24rpx;
							color: #ABABAB;
							line-height: 24rpx;
							text-align: left;
							font-style: normal;
							// display: block;
							// border-style: solid;
						}

						.loong-taxt-asset {
							// margin-top: 24rpx;
							margin-bottom: 26rpx;
							width: 200rpx;
							height: 24rpx;
							font-family: PingFangSC, PingFang SC;
							font-weight: 400;
							font-size: 24rpx;
							color: #EA3342;
							line-height: 24rpx;
							text-align: left;
							font-style: normal;
							display: block;
						}
					}



					.loong-label {
						width: 108rpx;
						height: 56rpx;
						border-radius: 12rpx;
						border: 2rpx solid #D8D8D8;
						display: inline-flex;
						margin-left: 45rpx;
						font-family: PingFangSC, PingFang SC;
						font-weight: 400;
						font-size: 28rpx;
						color: #2C2E3A;
						line-height: 28rpx;
						justify-content: center;
						align-items: center;
						font-style: normal;
					}
				}
			}

			.loong-little {
				width: 662rpx;
				margin-left: 16rpx;
				background: #FFFFFF;
				box-shadow: 0rpx 0rpx 8rpx 0rpx rgba(44, 46, 58, 0.05);
				border-radius: 0rpx 0rpx 12rpx 12rpx;
				padding-bottom: 30rpx;
				padding-left: 24rpx;

				.loong-type-num {
					display: inline-block;
					margin-top: 24rpx;
					margin-bottom: 16rpx;
					// width: 108rpx;
					height: 24rpx;
					font-family: PingFangSC, PingFang SC;
					font-weight: 400;
					font-size: 24rpx;
					color: #ABABAB;
					line-height: 24rpx;
					text-align: left;
					font-style: normal;
				}

				.loong-bank-big {
					width: 614rpx;
					height: 90rpx;
					display: flex;
					flex-direction: row;
					justify-content: space-between;
					// border-style: dashed;

					.view-san {
						width: 188rpx;
						height: 90rpx;

						.label-san-name {
							width: 188rpx;
							height: 50rpx;
							background: #F8F8F8;
							border-radius: 12rpx;
							display: inline-flex;
							justify-content: center;
							align-items: center;
							font-family: PingFangSC, PingFang SC;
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
							// border-style: dashed;

							.text-san-num {
								height: 24rpx;
								font-family: PingFangSC, PingFang SC;
								font-weight: 500;
								font-size: 24rpx;
								// color: #B6802B;
								// color: #ABABAB;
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
					}
				}

				.image-driect {
					width: 38rpx;
					height: 16rpx;
					display: block;
					// margin-left: 70rpx;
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
						text-align: center;

						.text-tag-name {
							font-family: PingFangSC, PingFang SC;
							font-weight: 400;
							font-size: 26rpx;
							color: #C8882F;
							line-height: 26rpx;
							text-align: left;
							font-style: normal;
						}

						.text-tag-num {
							font-family: PingFangSC, PingFang SC;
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
				// flex-direction: row;
				align-items: center;
				margin-top: 34rpx;
				margin-left: 348rpx;

				.text-title {
					font-family: PingFangSC, PingFang SC;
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
				font-family: PingFangSC, PingFang SC;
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

		.view-popup-member {
			width: 620rpx;
			height: 794rpx;
			background: #FFFFFF;
			border-radius: 24rpx;
			display: flex;
			flex-direction: column;

			.image-laba {
				width: 234rpx;
				height: 188rpx;
				margin-top: 8rpx;
				margin-left: 196rpx;
			}

			.text-article-title {
				margin-bottom: 12rpx;
				font-family: PingFangSC, PingFang SC;
				font-weight: 600;
				font-size: 36rpx;
				color: #3E3A3A;
				line-height: 36rpx;
				text-align: center;
				font-style: normal;
			}

			.text-article-content {
				text-indent: 2em;
				/* 设置首行缩进，调整值以满足需求 */
				white-space: pre-wrap;
				/* 允许换行 */

				width: 544rpx;
				// height: 350rpx;
				margin-left: 38rpx;
				display: block;
				// margin-top: 12rpx;
				font-family: PingFangSC, PingFang SC;
				font-weight: 400;
				font-size: 30rpx;
				color: #2C2E3B;
				line-height: 50rpx;
				text-align: left;
				font-style: normal;
			}

			.lable-member-queding {
				margin-top: 60rpx;
				margin-left: 28rpx;
				width: 564rpx;
				height: 104rpx;
				display: flex;
				align-items: center;
				justify-content: center;
				background: #FFC400;
				border-radius: 20rpx;

				font-family: PingFangSC, PingFang SC;
				font-weight: 600;
				font-size: 36rpx;
				color: #FFFFFF;
				line-height: 36rpx;
				text-align: left;
				font-style: normal;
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

		.view-popup-peihao_8t {
			background: url('/static/images/warehouse/addWarehouse/peihao_pop_mixed.png');
			width: 640rpx;
			height: 832rpx;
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

						font-family: PingFangSC, PingFang SC;
						font-weight: 600;
						font-size: 24rpx;
						color: #C46200;
						line-height: 24rpx;
					}

					.text-bb {
						font-family: PingFangSC, PingFang SC;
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


	}
</style>