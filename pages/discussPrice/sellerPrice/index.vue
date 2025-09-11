<template>
	<view class="container">
		<view class="view-header">
			<image @click="clickBack" class="back-button" src="/static/images/head/back_image.png"></image>
			<view class="title-text" :class="ifmyYijia?'title-text-black':'title-text-grey'" @click="clickSelectBigTab(true)">
				我发起的议价
				<view v-if="initiateBargainingCount>0" class="view-jiaobiao">{{initiateBargainingCount}}</view>
				<view :class="ifmyYijia?'yellow-select':'white-unselect'"></view>
			</view>
			<view class="title-text" :class="!ifmyYijia?'title-text-black':'title-text-grey'" @click="clickSelectBigTab(false)">
				我收到的议价
				<view v-if="receivedBargainingCount>0" class="view-jiaobiao">{{receivedBargainingCount}}</view>
				<view :class="!ifmyYijia?'yellow-select':'white-unselect'"></view>
			</view>
		</view>
		<view class="view-tab">
			<view class="view-tab-little" v-for="(item,index) in tabList" @click="clickSelectTab(index)" :key="index">
				<view :class="item.ifSelected?'text-tab-title-selected':'text-tab-title-unselected'">
					{{item.label}}
				</view>
				<image class="image-xuanze" v-if="item.ifSelected" src="/static/images/discussPrice/xuanzhong_yellow.png" />
				<view v-if="item.count>0&&index===2" class="view-jiaobiao">{{item.count}}</view>
			</view>
		</view>
		<view class="view-body">
			<z-paging ref="paging" v-model="yiJiaList" @query="queryList" :fixed="false" :default-page-no="0" :default-page-size="15">
				<template #refresher="{refresherStatus}">
					<customRefresher :status="refresherStatus" />
				</template>
				<template #loadingMoreNoMore>
					<customNomore />
				</template>
				<view class="view-yijia-box" v-for="(item,index) in yiJiaList" :key="index">
					<view v-if="item.replyState==4||item.replyState==8" class="view-color-head view-grey-head">
						<text class="text-ybzj">{{item.replyStateDesc}}</text>
						<text class="text-shijian">{{item.replyStateTime}}</text>
						<text v-if="ifmyYijia&&item.status==-1" class="text-qxyj">卖家取消了议价</text>
					</view>
					<view v-if="item.replyState==2" class="view-color-head view-yellow-head">
						<text class="text-whf">{{item.replyStateDesc}}</text>
						<text class="text-shijian">{{item.replyStateTime}}</text>
					</view>
					<view v-if="item.replyState==1" class="view-color-head view-blue-head">
						<image class="image-dui" src="/static/images/discussPrice/yihuifu.png"></image>
						<text class="text-yhf">{{item.replyStateDesc}}</text>
						<text class="text-shijian">{{item.replyStateTime}}</text>
					</view>
					<view class="view-touxiang">
						<view class="center-style">
							<image class="image-avatar" :src="(ifmyYijia?item.sellUserAvatar:item.buyUserAvatar)||'/static/images/profile.png'"></image>
							<text class="text-nc">{{ifmyYijia?item.sellUserName:item.buyUserName}}</text>
						</view>
						<view class="center-style" @click="clickLxmj(item)">
							<text class="text-lxmj">{{ifmyYijia?'联系卖家':'联系买家'}}</text>
							<image class="image-kuozhan" src="/static/images/discussPrice/yellow_kuozhan.png"></image>
						</view>
					</view>
					<text class="text-spmc">商品名称：{{item.productName}}</text>
					<view class="view-number-title">
						<view>已选冠号({{item.quantity}}张)</view>
						<view>参考价格</view>
					</view>
					<view v-if="item.replyState==4||item.replyState==8" class="view-num-box view-num-box-grey">
						<view v-for="(numVo,indexNumVo) in item.bargainDetailVOList" :key="indexNumVo">
							<view class="view-num-little-box" v-if="(indexNumVo<1)||(item.ifShowTradeMore&&indexNumVo>=1)">
								<view class="view-num-little-first">
									<view class="view-num-num-gery">{{numVo.firstNumber}}{{numVo.lastNumber?'...':''}}{{numVo.lastNumber}}</view>
									<view class="view-num-price-gery">¥{{numVo.referencePrice}}</view>
								</view>
								<view class="view-num-little-second">
									<view class="tag-putong tag-wuxiao">{{numVo.appearance2}}
									</view>
									<view class="tag-putong tag-wuxiao">{{numVo.evaluate2}}
									</view>
								</view>
							</view>
						</view>
						<image v-if="ifmyYijia&&item.status==-1" class="image-zz" src="/static/images/discussPrice/zhongzhi.png"></image>
						<view class="view-zk" @click="item.ifShowTradeMore=!item.ifShowTradeMore" v-if="item.bargainDetailVOList&&item.bargainDetailVOList.length>1">
							<text>{{item.ifShowTradeMore?'收起':'展开'}}</text>
							<image class="image-extend" :style="item.ifShowTradeMore?'transform: rotate(180deg)':''" src="/static/images/head/extend_down_grey.png"></image>
						</view>
					</view>
					<view v-if="item.replyState==1||item.replyState==2" class="view-num-box view-num-box-yellow">
						<view v-for="(numVo,indexNumVo) in item.bargainDetailVOList" :key="indexNumVo">
							<view class="view-num-little-box" v-if="(indexNumVo<1)||(item.ifShowTradeMore&&indexNumVo>=1)">
								<view class="view-num-little-first">
									<view class="view-num-num-black">{{numVo.firstNumber}}{{numVo.lastNumber?'...':''}}{{numVo.lastNumber}}</view>
									<view class="view-num-price-black">¥{{numVo.referencePrice}}</view>
								</view>
								<view class="view-num-little-second">
									<view class="tag-putong" :class="numVo.appearance1==numVo.appearance2?'tag-no-update':'tag-update'">
										{{numVo.appearance2}}
									</view>
									<view class="tag-putong" :class="numVo.evaluate1==numVo.evaluate2?'tag-no-update':'tag-update'">
										{{numVo.evaluate2}}
									</view>
								</view>
								<view class="view-xiugai" v-if="!ifmyYijia">
									<text class="text-xiugai" @click="clickUpdateOpen(numVo.id,numVo.appearance2,numVo.evaluateCode2)">修改</text>
									<image class="image-brown-pen" @click="clickUpdateOpen" src="/static/images/first/little_brown_pen.png"></image>
									<text class="text-ckck" @click="openPopNumberDetail(numVo.crownType,numVo.firstNumber, item)">查看仓库</text>
									<image class="image-brown-eye" @click="openPopNumberDetail(numVo.crownType,numVo.firstNumber, item)" src="/static/images/first/little_brown_eye.png"></image>
								</view>
							</view>
						</view>
						<view class="view-zk" @click="item.ifShowTradeMore=!item.ifShowTradeMore" v-if="item.bargainDetailVOList&&item.bargainDetailVOList.length>1">
							<text>{{item.ifShowTradeMore?'收起':'展开'}}</text>
							<image class="image-extend" :style="item.ifShowTradeMore?'transform: rotate(180deg)':''" src="/static/images/head/extend_down_grey.png"></image>
						</view>
					</view>

					<view v-if="item.status==-1||item.status==-11" class="view-jiage-box view-jiage-box-grey">
						<text class="text-ckzj-gery">¥{{item.sumReferencePrice}}</text>
						<text class="text-ckzj-name-gery">参考总价:</text>
					</view>
					<view v-if="item.replyState==4" class="view-jiage-box view-jiage-box-grey">
						<text class="text-ckzj-black">¥{{item.acceptQuotedPrice}}</text>
						<text class="text-ckzj-name-gery">成交价:</text>
					</view>
					<view v-if="item.status!=-1&&item.status!=-11&&item.replyState!=4" class="view-jiage-box view-jiage-box-yellow">
						<text class="text-ckzj-red" v-if="[0, 10].includes(item.status)||(ifmyYijia&&!item.sellQuotedPrice)||(!ifmyYijia&&!item.buyQuotedPrice)">¥{{item.sumReferencePrice}}</text>
						<text class="text-ckzj-name-yellow" v-if="[0, 10].includes(item.status)||(ifmyYijia&&!item.sellQuotedPrice)||(!ifmyYijia&&!item.buyQuotedPrice)">参考总价:</text>
						<text class="text-ckzj-red" v-if="ifmyYijia&&item.sellQuotedPrice&&[11,12,13,14,15,31,32,33,34,35,-11].includes(item.status)">¥{{item.sellQuotedPrice}}</text>
						<text class="text-ckzj-black" v-if="ifmyYijia&&item.sellQuotedPrice&&[51, 71].includes(item.status)">¥{{item.sellQuotedPrice}}</text>
						<text class="text-ckzj-name-yellow" v-if="ifmyYijia&&item.sellQuotedPrice&&[11,12,13,14,15,31,32,33,34,35,51,71,-11].includes(item.status)">卖家报价:</text>
						<text class="text-ckzj-red" v-if="!ifmyYijia&&item.buyQuotedPrice&&[11,12,13,14,15,31,32,33,34,35,-11].includes(item.status)">¥{{item.buyQuotedPrice}}</text>
						<text class="text-ckzj-black" v-if="!ifmyYijia&&item.buyQuotedPrice&&[51, 71].includes(item.status)">¥{{item.buyQuotedPrice}}</text>
						<text class="text-ckzj-name-yellow" v-if="!ifmyYijia&&item.buyQuotedPrice&&[11,12,13,14,15,31,32,33,34,35,51,71,-11].includes(item.status)">报价:</text>
						<text class="text-scx" v-if="[11,12,13,14,15,31,32,33,34,35,51,71,-11].includes(item.status)&&((ifmyYijia&&item.sellQuotedPrice)||(!ifmyYijia&&item.buyQuotedPrice))">参考总价:¥{{item.sumReferencePrice}}</text>
					</view>
					<view class="view-mjjj" v-if="ifmyYijia&&item.sellQuotedType==2">
						<image class="image-hong-cha" src="/static/images/head/red_cha.png"></image>
						<text class="text-mjyjjyjg">卖家已拒绝该议价</text>
					</view>
					<view v-if="[10,11,12,13,14,15,31,32,33,34,35,51,71,-11].includes(item.status)" class="view-clock">
						<image class="image-clock" src="/static/images/discussPrice/clock.png"></image>
						<view class="text-clock" v-if="item.status==-11">议价时间已失效</view>
						<view class="text-clock" v-else>
							议价剩余时间：
							<uni-countdown :show-day="false" :hour="diffTime(item.currentServerTimestamp,item.quotedEndTimestamp).h" :minute="diffTime(item.currentServerTimestamp,item.quotedEndTimestamp).m" :second="diffTime(item.currentServerTimestamp,item.quotedEndTimestamp).s" />
						</view>
					</view>
					<view v-if="[51, 71].includes(item.status)" class="view-que-xian">
						<view class="view-qian-banyuan"></view>
						<view class="view-yuan-xian"></view>
						<view class="view-hou-banyuan"></view>
					</view>
					<view class="view-mjty" v-if="ifmyYijia&&[51, 71].includes(item.status)">
						<text class="text-mjtyjg">¥{{item.acceptQuotedPrice}}</text>
						<text class="text-mjtyyj" v-if="item.status==51">卖家已同意议价:</text>
						<text class="text-mjtyyj" v-if="item.status==71">您已同意议价:</text>
					</view>
					<view class="view-mjty" v-if="!ifmyYijia&&[51, 71].includes(item.status)">
						<text class="text-mjtyjg">¥{{item.acceptQuotedPrice}}</text>
						<text class="text-mjtyyj" v-if="item.status==51">您已同意议价:</text>
						<text class="text-mjtyyj" v-if="item.status==71">买家已同意议价:</text>
					</view>
					<view class="view-mjty" v-if="!ifmyYijia&&item.buyQuotedType==2">
						<text class="text-mjyjjyjg">买家已拒绝该议价</text>
						<image class="image-hong-cha" src="/static/images/head/red_cha.png"></image>
					</view>
					<view class="view-button">
						<view class="view-phone" @click="makePhoneCall(ifmyYijia ? item.sellUserPhone : item.buyUserPhone)">
							<image class="image-phone" src="/static/images/order/phone-gray.png" />
							<text class="text-phone">电话</text>
						</view>
						<label v-if="!ifmyYijia&&item.status==0" class="label-yellow" @click="clickBeginYJ(item.bargainId,item.sumReferencePrice)">开始议价</label>
						<label v-if="ifmyYijia&&item.status==0" class="label-yellow" @click="clickRemindNegotiate(item.bargainId)">提醒对方议价</label>
						<label v-if="item.lastQuotingParty&&((ifmyYijia&&item.lastQuotingParty==1&&item.sellQuotedType!=2)||(!ifmyYijia&&item.lastQuotingParty==2&&item.buyQuotedType!=2))&&[11,12,13,14,15,31,32,33,34,35].includes(item.status)" class="label-yellow" @click="clickReceiveOpen(item.bargainId,ifmyYijia?item.sellMostRecentQuotedPrice:item.buyMostRecentQuotedPrice)">接受议价</label>
						<label v-if="item.lastQuotingParty&&((ifmyYijia&&item.lastQuotingParty==1&&(!item.buyQuotedCount||item.buyQuotedCount<5))||(!ifmyYijia&&item.lastQuotingParty==2&&(!item.sellQuotedCount||item.sellQuotedCount<5)))&&[10,11,12,13,14,15,31,32,33,34,35].includes(item.status)" class="label-yellow" @click="clickTellYJ(item)">提出议价</label>
						<label v-if="ifmyYijia&&[51, 71].includes(item.status)" class="label-yellow" @click="clickGoPay(item.bargainId)">去支付</label>
						<label v-if="!ifmyYijia&&[51, 71].includes(item.status)" class="label-yellow" @click="clickRemindPay(item.bargainId)">提醒对方支付</label>
						<label v-if="ifmyYijia&&!item.reConfirm&&item.status==-11" class="label-white" @click="clickAgainConfirm(item.bargainId)">重新确认商品</label>
						<label v-if="[11,12,13,14,15,31,32,33,34,35,51,71,100].includes(item.status)" class="label-white" @click="clickRecordYJ(item.bargainId,item.createTime)">查看记录</label>
						<label v-if="!ifmyYijia&&item.status==0" class="label-white" @click="clickCancleYJ(item.bargainId)">取消议价</label>
					</view>
				</view>
			</z-paging>
		</view>
		<view>
			<uni-popup ref="popUpdate" type="bottom" :safeArea="false">
				<view class="view-popup-update">
					<view class="view-popup-area-head">
						<text class="text-xz-diqu">修改冠号详情</text>
						<image class="image-cha" src="/static/images/head/close_grey.png" @click="clickUpdateClose">
						</image>
					</view>
					<view class="view-xzpx">冠号</view>
					<view class="view-haoma">J012345608</view>
					<view class="view-px">
						<text class="text-xzpx">选择品相</text>
						<AppearanceSelect :appearanceName="apearanceName" @updateAppearance="updateAppearanceId" />
					</view>
					<view class="view-pj">
						<text class="text-xzpj">选择评级</text>
						<RateSelect @updateRate="updateRateId" :rateId="rateId" />
					</view>
					<label class="label-xgqd" @click="clickUpdateQd">确定</label>
				</view>
			</uni-popup>
		</view>
		<view>
			<uni-popup ref="popbeginYijia" type="center">
				<view class="view-popup-begin-yijia">
					<text class="text-ksyj">开始议价</text>
					<text class="text-ksyj-duan">您可以选择先出报价发给买方，也可以不出价,直接发送确认信息，等待买方先议价</text>
					<input class="input-shu-yijia" placeholder="请输入您的报价" placeholder-style="color: #ABABAB;" type="digit" v-model="priceBJ" />
					<text class="text-xuantian">选填</text>
					<view class="view-ckzj">
						<text class="text-ckzj-tishi">参考总价:</text>
						<text class="text-ckzj">¥{{sumReferencePrice}}</text>
					</view>
					<view class="view-operation">
						<text class="text-qx" @click="clickBeginYJClose">取消</text>
						<text class="text-qd" @click="clickSendYj">确定发送</text>
					</view>
				</view>
			</uni-popup>
		</view>
		<view>
			<uni-popup ref="popConfirmYijia" type="center">
				<view class="view-popup-confirm-yijia">
					<text class="text-qrjsyj">确认接受议价</text>
					<view class="view-yijia-chang">将确认对方的议价<text class="text-qian-hong">{{baojia}}元</text>，操作成功后无法取消，请您仔细核对后再点击确定按钮。</view>
					<view class="view-operation">
						<text class="text-qx" @click="clickReceiveClose">取消</text>
						<text class="text-qd" @click="clickReceiveYJ">确定</text>
					</view>
				</view>
			</uni-popup>
		</view>
	</view>
	<NumberViewWarehouse v-if="numberDetailPop" @close="closePopNumberDetail" :productName="currentProductName" :crownType="crownType" :numberFirst="firstNumber" :if-beizhu="true" :productCategoryId="currentProductCategoryId" />

	<!-- 实名认证pop -->
	<custom-confirm ref="authPopDom" title="实名认证" @sumitEvent="goToNameAuth" :maskClick="false" confirmText="去实名">
		您还未实名认证，请先去实名哦～
	</custom-confirm>

	<!-- 实名认证pop -->
	<custom-confirm ref="confirmCancle" title="实名认证" @sumitEvent="confirmCancleYJ" :title="取消议价">
		确认取消议价吗？
	</custom-confirm>
</template>

<script setup>
	import { ref, computed, onMounted } from 'vue';
	import { onLoad, onShow, onUnload, onBackPress } from "@dcloudio/uni-app";
	import { myBargaining, myReceivedBargaining, startBargaining, alterCrownNumber, acceptBargaining, confirmProduct1, cancelBargaining, remindNegotiate, remindPay } from '/api/trade/trade.js';
	import { createChatChannel } from '/api/chat/chat.js';
	import customRefresher from '@/components/custom-refresher/custom-refresher.vue';
	import customNomore from '@/components/custom-nomore/custom-nomore.vue';
	import RateSelect from '@/components/rateSelect/RateSelect.vue';
	import AppearanceSelect from '@/components/appearanceSelect/AppearanceSelect.vue';
	import NumberViewWarehouse from '@/components/numberDetailPop/NumberViewWarehouse.vue';
	import { bargainingCount, bargainingCount2 } from '@/api/trade/trade.js';
	import { diffTime, goToNameAuth } from '@/utils/common.js'
	import store from '@/store'

	const authPopDom = ref(null)
	const confirmCancle = ref(null)

	const isAuthenticationBank = computed(() => [2, 3].includes(store.state.user.finishLevel))

	const paging = ref(null);
	const selectTabIndex = ref(6);
	const initiateBargainingCount = ref(0);
	const receivedBargainingCount = ref(0);
	const bargainId = ref('');
	const baojia = ref('');
	const bargainDetailId = ref('');
	const sumReferencePrice = ref('');
	const priceBJ = ref('');
	const numberDetailPop = ref(false);
	const crownType = ref('');
	const firstNumber = ref('');
	const currentProductName = ref('');
	const currentProductCategoryId = ref('');
	const discussCountList = ref([]);

	// 入参数：status：0（不传）=全部；1=已回复；2=未回复；4已失效；8=已完成
	// 入参数：replyState：1=已处理；2=待处理；4=已完成；8=已失效

	/**
	 * 议价状态：
	 * 0=init;
	 * 10=bargainNoQuoted;
	 * 11=sellQuoted；11-15为卖家第1-5次出价
	 * 31-35为买家第1-5次出价
	 * -1=取消议价
	 * 51=卖方接收报价
	 * 71=买方接收报价（去付款）
	 * 100=订单已创建；
	 * -11=议价失效
	 */

	const tabList = ref([{
			label: '全部',
			value: 0,
			ifSelected: true,
			count: 0
		},
		{
			label: '已处理',
			value: 1,
			ifSelected: false,
			count: 0
		},
		{
			label: '待处理',
			value: 2,
			ifSelected: false,
			count: 0
		},
		{
			label: '已失效',
			value: 4,
			ifSelected: false,
			count: 0
		},
		{
			label: '已完成',
			value: 8,
			ifSelected: false,
			count: 0
		}
	]);
	const ifmyYijia = ref(true);
	const styleType = ref(null);
	const yiJiaList = ref([]);
	const popUpdate = ref(null);
	const popbeginYijia = ref(null);
	const popConfirmYijia = ref(null);
	const status = ref(0);

	const apearanceName = ref('');
	const rateName = ref('');
	const rateId = ref('');

	const clickLxmj = (item) => {
		let oppositeUserId = ifmyYijia.value ? item.sellUserId : item.buyUserId
		let publishProInfo = {
			"productName": item.productName,
			"totalSellingPrice": item.sumReferencePrice,
			"numStrs": item.bargainDetailVOList?.map(detail => detail.firstNumber).join('、') || '',
			"type": "discuss",
			"bargainId": item.bargainId,
			"payUrl": `/pages/order/confirmOrder/index?bargainId=${item.bargainId}`
		};
		uni.setStorageSync('publish_pro_info', publishProInfo)
		createChatChannel({ oppositeUserId: oppositeUserId }).then(res => {
			// console.log(JSON.stringify(res))
			const conversationID = 'C2C' + res.data.oppositeChatId;
			// const conversationID = 'C2C' + '463680222';
			uni.navigateTo({
				url: `/TUIKit/components/TUIChat/index?conversationID=${conversationID}`
			});
		})

	};
	const closePopNumberDetail = () => {
		numberDetailPop.value = false;
	};

	const makePhoneCall = (phoneNumber) => {
		// console.log(phoneNumber)
		uni.makePhoneCall({ phoneNumber })
	}

	const openPopNumberDetail = (crownTypeParam, firstNumberParam, item) => {
		crownType.value = crownTypeParam + '';
		firstNumber.value = firstNumberParam;
		numberDetailPop.value = true;

		// const { productName, productCategoryId } = item
		// uni.setStorageSync('productType', productCategoryId)

		currentProductName.value = item.productName
		currentProductCategoryId.value = item.productCategoryId
	};


	const clickBack = () => {
		uni.navigateBack({
			delta: 1
		});
	};

	const authCancelEvent = () => {
		uni.reLaunch({
			url: '/pages/index'
		})
	}

	const clickBeginYJ = (bargainIdParam, sumReferencePriceParam) => {
		//是否绑定银行卡判断
		if (!isAuthenticationBank.value) {
			authPopDom.value.open()
			return
		}
		bargainId.value = bargainIdParam;
		sumReferencePrice.value = sumReferencePriceParam
		priceBJ.value = '';
		popbeginYijia.value.open();
	};
	const clickRemindNegotiate = (bargainIdParam) => {
		bargainId.value = bargainIdParam;
		remindNegotiate(bargainId.value).then(res => {
			// console.log(JSON.stringify(res))
			uni.showToast({
				icon: 'none',
				title: res.data
			})
		})
	};
	const clickRemindPay = (bargainIdParam) => {
		bargainId.value = bargainIdParam;
		remindPay(bargainId.value).then(res => {
			// console.log(JSON.stringify(res))
			uni.showToast({
				icon: 'none',
				title: res.data
			})
		})
	};
	const clickSendYj = async () => {
		uni.showLoading({
			title: '发送中'
		});
		try {
			popbeginYijia.value.close();
			const objBeginYjData = {
				"bargainId": bargainId.value,
				"quotedType": priceBJ.value ? 1 : 0,
				"quotedPrice": priceBJ.value
			};
			await startBargaining(objBeginYjData);
			paging.value.reload();
		} catch (error) {} finally {
			uni.hideLoading();
		}
	};
	const clickBeginYJClose = () => {
		popbeginYijia.value.close();
	};
	const clickUpdateOpen = (bargainDetailIdParam, apearanceNameParam, rateIdParam) => {
		bargainDetailId.value = bargainDetailIdParam;
		apearanceName.value = apearanceNameParam;
		rateName.value = '';
		rateId.value = rateIdParam;

		popUpdate.value.open();
	};
	const clickUpdateClose = () => {
		// console.log('进来修改了')
		popUpdate.value.close();
	};
	const clickUpdateQd = () => {
		popUpdate.value.close();
		const objUpdateData = {
			"bargainDetailId": bargainDetailId.value,
			"appearance2": apearanceName.value,
			"evaluateCode2": rateId.value,
			"evaluate2": rateName.value
		}
		// console.log(JSON.stringify(objUpdateData))
		alterCrownNumber(objUpdateData).then(res => {
			// console.log(JSON.stringify(res))
			paging.value.reload();
		})
	};
	const updateRateId = (objVo) => {
		rateId.value = objVo.rateId;
		rateName.value = objVo.rateName;
	};
	const updateAppearanceId = (name) => {
		// console.log(name)
		apearanceName.value = name;
	};

	const clickTellYJ = (item) => {
		let numberList = ([]);
		let remainingTimes = 5 - (ifmyYijia ? item.buyQuotedCount : item.sellQuotedCount);
		item.bargainDetailVOList.forEach(p => {
			numberList.push(p.firstNumber)
		})

		let objYjVo = {
			numberList: numberList,
			bargainId: item.bargainId,
			newestPrice: ifmyYijia.value ? item.sellMostRecentQuotedPrice : item.buyMostRecentQuotedPrice,
			remainingTimes: remainingTimes,
			ifmyYijia: ifmyYijia.value,
			ifHaveReject: ifmyYijia.value ? (item.sellQuotedType != 2) : (item.buyQuotedType != 2)
		}
		uni.navigateTo({
			url: '/pages/discussPrice/discussPriceOperate/index?bargainVo=' + encodeURIComponent(JSON.stringify(objYjVo))
		})
	};
	const clickReceiveYJ = async () => {
		uni.showLoading({
			title: '加载中'
		});
		try {
			popConfirmYijia.value.close();
			const objReceiveData = {
				"bargainId": bargainId.value,
				"acceptQuotingParty": ifmyYijia.value ? 2 : 1,
				"acceptQuotedPrice": baojia.value
			};
			await acceptBargaining(objReceiveData);
			paging.value.reload();
		} catch (error) {} finally {
			uni.hideLoading();
		}
	};
	const clickReceiveOpen = (bargainIdParam, baojiaParam) => {
		bargainId.value = bargainIdParam;
		baojia.value = baojiaParam;
		popConfirmYijia.value.open();
	};
	const clickReceiveClose = () => {
		popConfirmYijia.value.close();
	};


	const clickGoPay = (bargainIdParam) => {
		if (!isAuthenticationBank.value) {
			authPopDom.value.open()
			return
		}
		bargainId.value = bargainIdParam;
		uni.navigateTo({
			url: '/pages/order/confirmOrder/index?bargainId=' + bargainId.value
		})
	};
	const clickAgainConfirm = (bargainIdParam) => {
		bargainId.value = bargainIdParam;
		confirmProduct1(bargainId.value).then(res => {
			// console.log(JSON.stringify(res))
			paging.value.reload();
		})
	};
	const clickRecordYJ = (bargainIdParam, createTimeParam) => {
		bargainId.value = bargainIdParam;
		uni.navigateTo({
			url: '/pages/discussPrice/discussPriceRecord/index?bargainId=' + bargainId.value + '&createTime=' + createTimeParam + '&userType=' + (ifmyYijia.value ? 'buyer' : 'seller')
		})
	};
	const clickCancleYJ = (bargainIdParam) => {
		bargainId.value = bargainIdParam;
		confirmCancle.value.open();
	};
	const confirmCancleYJ = (bargainIdParam) => {
		cancelBargaining(bargainId.value).then(res => {
			// console.log(JSON.stringify(res))
			paging.value.reload();
		})
	};
	const queryList = (pageNo, pageSize) => {
		let newItems = [];
		if (ifmyYijia.value) {
			// console.log('进入我发起的议价')
			myBargaining({ status: status.value }).then(res => {
				newItems.push(...res.data)
				newItems.forEach(p => {
					p.quantity = p.bargainDetailVOList.reduce((total, detail) => {
						let count = 1; // 默认值
						if (Number(detail.crownType) === 1) {
							count = 1;
						} else if (Number(detail.crownType) === 2) {
							count = 10;
						} else if (Number(detail.crownType) === 3) {
							count = 100;
						}
						return total + count;
					}, 0);
				});
				paging.value.completeByNoMore(newItems, true);
			})
		} else {
			// console.log('进入我收到的议价')
			myReceivedBargaining({ status: status.value }).then(res => {
				newItems.push(...res.data)
				newItems.forEach(p => {
					p.quantity = p.bargainDetailVOList.reduce((total, detail) => {
						let count = 1; // 默认值
						if (Number(detail.crownType) === 1) {
							count = 1;
						} else if (Number(detail.crownType) === 2) {
							count = 10;
						} else if (Number(detail.crownType) === 3) {
							count = 100;
						}
						return total + count;
					}, 0);
				});
				paging.value.completeByNoMore(newItems, true);
			})
		}

		bargainingCount2().then(res => {
			discussCountList.value = res.data;
			initiateBargainingCount.value = discussCountList.value[2];
			receivedBargainingCount.value = discussCountList.value[5];
			if (ifmyYijia.value) {
				// console.log('进入我发起的议价')
				tabList.value[0].count = discussCountList.value[1];
				tabList.value[1].count = discussCountList.value[3];
				tabList.value[2].count = discussCountList.value[2];
			} else {
				// console.log('进入我收到的议价')
				tabList.value[0].count = discussCountList.value[4];
				tabList.value[1].count = discussCountList.value[6];
				tabList.value[2].count = discussCountList.value[5];
			}
		});
	};
	const clickSelectTab = (index) => {
		for (let i = 0; i < tabList.value.length; i++) {
			const item = tabList.value[i];
			if (i == index) {
				item.ifSelected = true;
				status.value = item.value;
			} else {
				item.ifSelected = false;
			}
		}
		paging.value.reload();
	};
	const clickSelectBigTab = (bool) => {
		// console.log(ifmyYijia.value)
		if (ifmyYijia.value == bool) return;
		status.value = 0;
		ifmyYijia.value = bool;
		for (let i = 0; i < tabList.value.length; i++) {
			const item = tabList.value[i];
			if (i == 0) {
				item.ifSelected = true;
			} else {
				item.ifSelected = false;
			}
		}
		paging.value.reload();
	};
	const reloadPageDiscuss = () => {
		// console.log('页面刷新000')
		paging.value.reload();
	}

	onMounted(() => {});
	onBackPress(() => {
		const pages = getCurrentPages()
		if (pages.length === 1) {
			uni.switchTab({
				url: '/pages/mine/mine'
			})
			return true // 返回 true 阻止默认返回行为
		}
		return false // 返回 false 使用默认返回行为
	});
	onLoad(() => {
		// console.log('调用onLoad方法')
		uni.$on('reloadDiscussList', reloadPageDiscuss)
	});
	onUnload(() => {
		// console.log('调用onUnload方法')
		uni.$off('reloadDiscussList', reloadPageDiscuss)
	});
</script>

<style scoped lang="scss">
	.uni-countdown {
		display: inline-block;

		::v-deep {

			.uni-countdown__number,
			.uni-countdown__splitor {
				color: #bf7d2b !important;
				font-size: 28rpx !important;
			}
		}
	}

	.between-style {
		display: flex;
		justify-content: space-between;
	}

	.center-style {
		display: flex;
		align-items: center;
	}

	.container {
		width: 100vw;
		height: 100vh;
		background: #F8F8F8;
		display: flex;
		flex-direction: column;
		font-family: PingFangSC, PingFang SC;

		.view-header {
			width: 100vw;
			flex: 0 0 206rpx;
			padding-top: 80rpx;
			background: #FFFFFF;
			display: flex;
			flex-direction: row;
			align-items: center;
			justify-content: space-around;
			border-bottom: 2rpx solid #F3F3F3;
			position: relative;

			.back-button {
				width: 48rpx;
				height: 48rpx;
				// margin-left: 16rpx;
				position: absolute;
				left: 16rpx;
			}

			.title-text-black {
				color: #2C2E3B;
			}

			.title-text-grey {
				color: #ABABAB;
			}

			.title-text {
				font-weight: 500;
				font-size: 34rpx;

				line-height: 34rpx;
				display: flex;
				flex-direction: column;
				align-items: center;
				position: relative;

				.yellow-select {
					width: 88rpx;
					height: 8rpx;
					margin-top: 10rpx;
					background: linear-gradient(270deg, #FFF8DF 0%, #FFC400 100%);
					border-radius: 6rpx;
				}

				.white-unselect {
					width: 88rpx;
					height: 8rpx;
					margin-top: 10rpx;
					border-radius: 6rpx;
				}

				.view-jiaobiao {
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
					right: -14rpx;
					top: -10rpx;
				}
			}
		}

		.view-tab {
			width: 100vw;
			flex: 0 0 80rpx;
			background: #FFFFFF;
			display: flex;
			flex-direction: row;
			padding-left: 28rpx;

			.view-tab-little {
				display: flex;
				flex-direction: column;
				align-items: center;
				justify-content: center;
				margin-right: 44rpx;
				position: relative;

				.view-jiaobiao {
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
					right: -14rpx;
					top: 8rpx;
				}

				.text-tab-title-selected {
					font-weight: 600;
					font-size: 32rpx;
					color: #2C2E3A;
					line-height: 32rpx;
				}

				.text-tab-title-unselected {

					font-weight: 400;
					font-size: 28rpx;
					color: #ABABAB;
					line-height: 28rpx;
				}

				.image-xuanze {
					width: 52rpx;
					height: 8rpx;
					margin-top: 4rpx;
				}
			}

		}

		.view-body {
			flex: 1;
			display: flex;
			background: #F8F8F8;
			overflow-y: auto;

			.view-yijia-box {
				padding-bottom: 32rpx;
				margin: 18rpx 28rpx 0;
				background: #FFFFFF;
				box-shadow: 2rpx 4rpx 8rpx 0rpx rgba(44, 46, 58, 0.04);
				border-radius: 12rpx;
				position: relative;

				.image-zz {
					width: 136rpx;
					height: 118rpx;
					position: absolute;
					left: 280rpx;
					top: 376rpx;
				}

				.view-grey-head {
					background-image: url('/static/images/discussPrice/grey_head.png');
				}

				.view-yellow-head {
					background-image: url('/static/images/discussPrice/yellow_head.png');
				}

				.view-blue-head {
					background-image: url('/static/images/discussPrice/blue_head.png');
				}

				.view-color-head {
					height: 60rpx;
					background-size: 100% 60rpx;
					background-position: center;
					display: flex;
					flex-direction: row;
					align-items: center;

					.text-ybzj {
						font-weight: 600;
						font-size: 28rpx;
						color: #2C2E3A;
						line-height: 28rpx;
						margin-left: 20rpx;
					}

					.text-shijian {
						font-weight: 400;
						font-size: 26rpx;
						color: #ABABAB;
						line-height: 26rpx;
						margin-left: 12rpx;
					}

					.text-qxyj {
						font-weight: 400;
						font-size: 28rpx;
						color: #BF7D2B;
						line-height: 28rpx;
						margin-left: 80rpx;
					}

					.text-whf {
						font-weight: 600;
						font-size: 28rpx;
						color: #FFC400;
						line-height: 28rpx;
						margin-left: 20rpx;
					}

					.image-dui {
						width: 28rpx;
						height: 28rpx;
						margin-left: 20rpx;
					}

					.text-yhf {
						font-weight: 600;
						font-size: 28rpx;
						color: #2C2E3A;
						line-height: 28rpx;
						margin-left: 8rpx;
					}
				}

				.view-touxiang {
					height: 56rpx;
					margin: 18rpx 20rpx 0;
					display: flex;
					align-items: center;
					justify-content: space-between;

					.image-avatar {
						width: 56rpx;
						height: 56rpx;
						border-radius: 100%;
					}

					.text-nc {
						font-weight: 400;
						font-size: 28rpx;
						color: #656565;
						line-height: 28rpx;
						margin-left: 8rpx;
					}

					.text-lxmj {
						font-weight: 600;
						font-size: 26rpx;
						color: #FFC400;
						line-height: 26rpx;
					}

					.image-kuozhan {
						width: 16rpx;
						height: 24rpx;
						margin-left: 8rpx;
					}
				}

				.view-number-title {
					height: 30rpx;
					margin: 20rpx 20rpx 0;
					display: flex;
					flex-direction: row;
					align-items: center;
					justify-content: space-between;
					font-weight: 400;
					font-size: 26rpx;
					color: #ABABAB;
					line-height: 26rpx;
				}

				.text-spmc {
					display: block;
					font-weight: 400;
					font-size: 28rpx;
					color: #2C2E3A;
					line-height: 28rpx;
					margin: 20rpx 20rpx 0;
				}

				.view-num-box-grey {
					background: #F8F8F8;
				}

				.view-num-box-yellow {
					background: #FFFDF7;
				}

				.view-num-box {
					margin: 12rpx 20rpx 0;
					border-radius: 12rpx 12rpx 0rpx 0rpx;

					.view-num-little-box {
						border-bottom: 1rpx solid #D8D8D8;
						margin: 10rpx 20rpx 0;
						padding-bottom: 10rpx;
						display: flex;
						flex-direction: column;


						// &:last-child {
						// 	border-bottom: none;
						// }

						.view-num-little-first {
							height: 30rpx;
							display: flex;
							flex-direction: row;
							align-items: center;
							justify-content: space-between;
							margin-top: 24rpx;

							.view-num-num-gery {
								font-weight: 600;
								font-size: 28rpx;
								color: #ABABAB;
								line-height: 28rpx;
							}

							.view-num-price-gery {
								font-weight: 400;
								font-size: 28rpx;
								color: #ABABAB;
								line-height: 28rpx;
							}

							.view-num-num-yellow {
								font-weight: 600;
								font-size: 28rpx;
								color: #2C2E3A;
								line-height: 28rpx;
							}

							.view-num-price-yellow {
								font-weight: 400;
								font-size: 28rpx;
								color: #2C2E3A;
								line-height: 28rpx;
							}
						}

						.view-num-little-second {
							height: 40rpx;
							margin-top: 12rpx;
							display: flex;
							flex-direction: row;
							align-items: center;
							overflow-x: scroll;

							.tag-putong {
								border-radius: 16rpx;
								padding: 4rpx 14rpx;
								font-weight: 400;
								font-size: 22rpx;
								line-height: 22rpx;
								margin-right: 10rpx;
								white-space: nowrap;
								display: block;
							}

							.tag-wuxiao {
								background: #EEEEEE;
								color: #ABABAB;
							}

							.tag-update {
								background: #BF7D2B;
								color: #FDF1DE;
							}

							.tag-no-update {
								background: #FDF1DE;
								color: #BF7D2B;
							}
						}

						.view-xiugai {
							height: 30rpx;
							display: flex;
							flex-direction: row-reverse;
							align-items: center;

							.image-brown-eye {
								width: 34rpx;
								height: 20rpx;
							}

							.text-ckck {
								font-weight: 400;
								font-size: 26rpx;
								color: #BF7D2B;
								line-height: 26rpx;
								margin-right: 24rpx;
							}

							.image-brown-pen {
								width: 22rpx;
								height: 24rpx;
							}

							.text-xiugai {
								font-weight: 400;
								font-size: 26rpx;
								color: #BF7D2B;
								line-height: 26rpx;
								margin-right: 24rpx;
							}
						}
					}

					.view-zk {
						margin: 0 28rpx;
						display: flex;
						align-items: center;
						justify-content: center;
						font-weight: 400;
						font-size: 26rpx;
						color: #ABABAB;
						line-height: 26rpx;

						.image-extend {
							width: 24rpx;
							height: 16rpx;
						}
					}
				}



				.view-jiage-box-grey {
					background: #EEEEEE;
				}

				.view-jiage-box-yellow {
					background: #FFF8E3;
				}

				.view-jiage-box {
					height: 84rpx;
					margin: 0 20rpx;
					border-radius: 0rpx 0rpx 12rpx 12rpx;
					display: flex;
					flex-direction: row-reverse;
					align-items: center;

					.text-ckzj-gery {
						font-weight: 600;
						font-size: 34rpx;
						color: #ABABAB;
						line-height: 28rpx;
					}

					.text-ckzj-name-gery {
						font-weight: 400;
						font-size: 26rpx;
						color: #ABABAB;
						line-height: 26rpx;
					}

					.text-scx {
						font-weight: 400;
						font-size: 24rpx;
						color: #ABABAB;
						line-height: 24rpx;
						text-decoration-line: line-through;
						margin-right: 8rpx;
					}

					.text-ckzj-red {
						font-weight: 600;
						font-size: 34rpx;
						color: #FF5500;
						line-height: 28rpx;
						margin-right: 20rpx;
					}

					.text-ckzj-black {
						font-weight: 600;
						font-size: 34rpx;
						color: #2C2E3A;
						line-height: 28rpx;
						margin-right: 20rpx;
					}

					.text-ckzj-name-yellow {
						font-weight: 400;
						font-size: 26rpx;
						color: #BF7D2B;
						line-height: 26rpx;
					}


				}

				.view-clock {
					height: 30rpx;
					margin: 20rpx 20rpx 0;
					display: flex;
					align-items: center;

					.image-clock {
						width: 26rpx;
						height: 26rpx;
						margin-right: 5rpx;
					}

					.text-clock {
						font-weight: 400;
						font-size: 28rpx;
						color: #BF7D2B;
						line-height: 28rpx;
						display: flex;
						align-items: center;
					}

				}

				.view-que-xian {
					height: 46rpx;
					margin-top: 20rpx;
					display: flex;
					flex-direction: row;
					align-items: center;
					overflow: hidden;

					.view-qian-banyuan {
						width: 44rpx;
						height: 44rpx;
						border-radius: 100%;
						flex-grow: 0;
						flex-shrink: 0;
						background: #F8F8F8;
						margin-left: -22rpx;
					}

					.view-yuan-xian {
						flex: 1;
						height: 2rpx;
						border: 2rpx dashed #F3F3F3;
					}

					.view-hou-banyuan {
						width: 44rpx;
						height: 44rpx;
						border-radius: 100%;
						flex-grow: 0;
						flex-shrink: 0;
						background: #F8F8F8;
						margin-right: -22rpx;
					}
				}

				.view-mjty {
					height: 30rpx;
					margin: 20rpx 20rpx 0;
					display: flex;
					flex-direction: row-reverse;
					align-items: center;

					.text-mjtyyj {
						font-weight: 400;
						font-size: 28rpx;
						color: #BF7D2B;
						line-height: 28rpx;
					}

					.text-mjtyjg {
						font-weight: 600;
						font-size: 34rpx;
						color: #FF5500;
						line-height: 28rpx;
					}

					.text-mjyjjyjg {
						font-weight: 400;
						font-size: 28rpx;
						color: #FF5500;
						line-height: 28rpx;
					}

					.image-hong-cha {
						width: 26rpx;
						height: 26rpx;
					}
				}

				.view-mjjj {
					height: 30rpx;
					margin: 20rpx 20rpx 0;
					display: flex;
					flex-direction: row;
					align-items: center;

					.text-mjyjjyjg {
						font-weight: 400;
						font-size: 28rpx;
						color: #FF5500;
						line-height: 28rpx;
					}

					.image-hong-cha {
						width: 26rpx;
						height: 26rpx;
					}
				}

				.view-button {
					height: 70rpx;
					margin: 20rpx 20rpx 0;
					display: flex;
					flex-direction: row-reverse;
					align-items: center;
					position: relative;

					.view-phone {
						display: flex;
						flex-direction: column;
						position: absolute;
						left: 0;

						.image-phone {
							width: 44rpx;
							height: 44rpx;
							margin-bottom: 2rpx;
						}

						.text-phone {
							font-weight: 400;
							font-size: 22rpx;
							color: #656565;
							line-height: 22rpx;
						}
					}

					.label-white {
						min-width: 168rpx;
						height: 56rpx;
						padding: 14rpx 20rpx;
						border-radius: 28rpx;
						border: 2rpx solid #D8D8D8;
						font-weight: 400;
						font-size: 28rpx;
						color: #2C2E39;
						line-height: 28rpx;
						display: flex;
						align-items: center;
						justify-content: center;
						margin-left: 24rpx;
					}

					.label-yellow {
						min-width: 168rpx;
						height: 56rpx;
						padding: 14rpx 20rpx;
						border-radius: 28rpx;
						background: #FFC400;
						font-weight: 400;
						font-size: 28rpx;
						color: #FFFFFF;
						line-height: 28rpx;
						display: flex;
						align-items: center;
						justify-content: center;
						margin-left: 24rpx;
					}
				}


			}

		}

		.view-popup-update {
			width: 750rpx;
			height: 1142rpx;
			background: #F8F8F8;
			border-radius: 20rpx 20rpx 0rpx 0rpx;
			display: flex;
			flex-direction: column;


			.view-popup-area-head {
				width: 750rpx;
				height: 106rpx;
				position: relative;

				display: flex;
				align-items: center;
				justify-content: center;

				.text-xz-diqu {
					font-weight: 600;
					font-size: 30rpx;
					color: #656565;
					line-height: 30rpx;

				}

				.image-cha {
					width: 34rpx;
					height: 34rpx;
					position: absolute;
					right: 24rpx;
				}
			}

			.view-xzpx {
				font-family: PingFangSC, PingFang SC;
				font-weight: 400;
				font-size: 28rpx;
				color: #656565;
				line-height: 28rpx;
				margin-left: 28rpx;
				margin-top: 4rpx;
			}

			.view-haoma {
				font-family: PingFangSC, PingFang SC;
				font-weight: 600;
				font-size: 30rpx;
				color: #2C2E3A;
				line-height: 30rpx;
				margin-left: 28rpx;
				margin-top: 14rpx;
			}

			.view-px {
				width: 694rpx;
				height: 342rpx;
				background: #FFFFFF;
				border-radius: 12rpx;
				margin-left: 28rpx;
				margin-top: 24rpx;
				padding: 24rpx;
			}

			.text-xzpj {
				font-family: PingFangSC, PingFang SC;
				font-weight: 400;
				font-size: 28rpx;
				color: #656565;
				line-height: 28rpx;
				margin-bottom: 30rpx;
				display: block;
			}

			.view-pj {
				width: 694rpx;
				height: 368rpx;
				background: #FFFFFF;
				border-radius: 12rpx;
				margin-left: 28rpx;
				margin-top: 20rpx;
				padding: 24rpx;
			}

			.text-xzpx {
				font-family: PingFangSC, PingFang SC;
				font-weight: 400;
				font-size: 28rpx;
				color: #656565;
				line-height: 28rpx;
				margin-bottom: 30rpx;
				display: block;
			}

			.label-xgqd {
				width: 694rpx;
				height: 90rpx;
				background: #FFC400;
				border-radius: 42rpx;
				font-family: PingFangSC, PingFang SC;
				font-weight: 600;
				font-size: 32rpx;
				color: #FFFFFF;
				line-height: 32rpx;
				display: flex;
				align-items: center;
				justify-content: center;
				margin-left: 28rpx;
				margin-top: 52rpx;

			}


		}


		.view-popup-begin-yijia {
			width: 812rpx;
			height: 922rpx;
			background-image: url('/static/images/discussPrice/yijia_bottom2.png');
			background-size: cover;
			position: relative;
			display: flex;
			flex-direction: column;
			margin-left: 150rpx;
			margin-bottom: 300rpx;
			padding-top: 362rpx;
			// border: 1rpx solid;

			.text-ksyj {
				display: block;
				font-weight: 600;
				font-size: 34rpx;
				color: #2C2E3A;
				line-height: 34rpx;
				margin-left: 28rpx;
				margin-top: 54rpx;
			}

			.text-ksyj-duan {
				width: 600rpx;
				font-weight: 400;
				font-size: 30rpx;
				color: #2C2E3A;
				line-height: 48rpx;
				display: block;
				padding: 32rpx 26rpx 0rpx;
			}

			.input-shu-yijia {
				margin-left: 28rpx;
				margin-top: 24rpx;
				padding-left: 40rpx;
				width: 600rpx;
				height: 92rpx;
				background: #F8F8F8;
				box-shadow: inset 2rpx 2rpx 2rpx 0rpx rgba(0, 0, 0, 0.06), inset -2rpx -2rpx 2rpx 0rpx rgba(0, 0, 0, 0.02);
				border-radius: 12rpx;

				font-weight: 400;
				font-size: 28rpx;
				line-height: 28rpx;
			}

			.text-xuantian {
				font-weight: 400;
				font-size: 28rpx;
				color: #ABABAB;
				line-height: 28rpx;
				position: absolute;
				right: 46rpx;
				bottom: 260rpx;
			}

			.view-ckzj {
				height: 30rpx;
				display: flex;
				align-items: center;
				margin-left: 28rpx;
				margin-top: 20rpx;

				.text-ckzj-tishi {
					font-weight: 400;
					font-size: 26rpx;
					color: #BF7D2B;
					line-height: 26rpx;
				}

				.text-ckzj {
					font-weight: 600;
					font-size: 28rpx;
					color: #FF5500;
					line-height: 28rpx;
				}
			}

			.view-operation {
				width: 654rpx;
				height: 106rpx;
				font-weight: 600;
				font-size: 34rpx;
				line-height: 48rpx;
				display: flex;
				flex-direction: row;
				// border: 1rpx solid;
				margin-top: 70rpx;
				border-top: 2rpx solid #EAEAEA;

				.text-qd {
					color: #FFC400;
					width: 326rpx;
					display: flex;
					justify-content: center;
					align-items: center;
				}

				.text-qx {
					color: #2C2E3A;
					width: 326rpx;
					border-right: 2rpx solid #EAEAEA;
					display: flex;
					justify-content: center;
					align-items: center;
				}
			}

		}

		.view-popup-confirm-yijia {
			width: 654rpx;
			height: 378rpx;
			background: #FFFFFF;
			border-radius: 12rpx;
			backdrop-filter: blur(10px);
			display: flex;
			flex-direction: column;

			.text-qrjsyj {
				font-weight: 600;
				font-size: 34rpx;
				color: #2C2E3A;
				line-height: 34rpx;
				margin-left: 226rpx;
				margin-top: 48rpx;
			}

			.view-yijia-chang {
				font-weight: 400;
				font-size: 30rpx;
				color: #2C2E3A;
				line-height: 46rpx;
				padding: 36rpx 28rpx 0rpx 28rpx;

				.text-qian-hong {
					color: #FF5500;
				}
			}

			.view-operation {
				width: 654rpx;
				height: 106rpx;
				font-weight: 600;
				font-size: 34rpx;
				line-height: 48rpx;
				display: flex;
				flex-direction: row;
				// border: 1rpx solid;
				margin-top: 60rpx;
				border-top: 2rpx solid #EAEAEA;

				.text-qd {
					color: #FFC400;
					width: 326rpx;
					display: flex;
					justify-content: center;
					align-items: center;
				}

				.text-qx {
					color: #2C2E3A;
					width: 326rpx;
					border-right: 2rpx solid #EAEAEA;
					display: flex;
					justify-content: center;
					align-items: center;
				}
			}

		}

	}
</style>