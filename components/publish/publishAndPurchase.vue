<template>
	<view class="view-purchase">
		<uni-popup ref="purchaseRef" type="bottom" @change="changePop" :safe-area="false" :is-mask-click="false">
			<view class="view-purchase-pop">
				<view class="view-head">
					<view class="center-style" style="height: 40rpx; margin: 18rpx 0 0 28rpx;">
						<image class="image-logo" src="/static/logo/mipmap-hdpi/1024-1024.png"></image>
						<text class="text-js">寄售/</text>
						<text class="text-slg">&nbsp;省时.省力.安心购</text>
					</view>
					<image class="image-close" @click="clickClosePop" src="/static/images/head/close_grey.png"></image>
					<image class="image-jianbian" src="/static/images/consignmentWarehouse/jianbian_tou.png"></image>
				</view>
				<view class="view-body">
					<view class="view-order" v-if="Number(orderQuantity)>0">
						<view class="text-productName">{{productName}}<text class="text-tag">({{tagName}})</text></view>
						<view class="center-style">
							<image class="image-sp" :src="productImageUrl"></image>
							<view>
								<view class="center-style">
									<view class="text-ss-name">实收总价:</view>
									<view class="text-ss-zhi"><text style="font-size: 32rpx;">¥</text>{{actualTotalPrice?actualTotalPrice:'--'}}</view>
									<view class="text-yg">&nbsp;&nbsp;预估总价:¥{{referenceTotalPrice}}</view>
								</view>
								<view class="text-cs-dui">购买：{{orderQuantity}}{{unit}}</view>
							</view>
						</view>
						<template v-if="effectiveList&&effectiveList.length>0">
							<view class="center-style" style="margin-top: 40rpx;" v-if="orderQuantity>0">
								<view class="text-csmx">购买明细</view>
								<view class="text-djkc">&nbsp;&nbsp;已冻结您的{{orderQuantity}}{{unit}}库存，请在2分钟内生成订单</view>
							</view>
							<view class="view-user-hz" v-for="(item,index) in effectiveList">
								<view class="between-style">
									<view class="center-style">
										<image class="image-avatar" :src="item.userAvatar"></image>
										<view class="text-nc">{{item.nickName}}</view>
									</view>
									<view class="center-style">
										<text>{{item.quantity}}{{item.unit}}&nbsp;&nbsp;求购价</text>
										<text style="color: #2C2E3A;">&nbsp;{{item.transactionUnitPrice}}/{{item.unit}}</text>
									</view>
								</view>
								<view class="between-style" style="margin-top: 18rpx;">
									<view></view>
									<view class="center-style">
										<text>如违约需赔付保证金:&nbsp;</text>
										<text style="color: #FF5500">¥{{item.marginAmount}}</text>
									</view>
								</view>
							</view>
							<view class="view-jinggao">
								<view class="text-jinggao">
									*为保障交易双方的合法权益，平台对订单取消及保证金的使用作如下规定：
								</view>
								<view class="text-jinggao" v-if="ifExtend">
									1. 买家取消订单：若订单因买方原因被取消，平台将依据规则将买家所缴纳的保证金作为补偿支付给您。
								</view>
								<view class="text-jinggao" v-if="ifExtend">
									2. 卖家取消订单：如您在订单提交后因个人原因需取消订单，可支付相应违约金进行取消。
								</view>
								<view class="center-style view-zk" v-if="!ifExtend" @click="ifExtend=true">
									<text>展开</text>
									<image class="image-zk" src="/static/images/first/zhankai_brown.png"></image>
								</view>
							</view>
						</template>
					</view>
					<view v-if="ineffectiveList&&ineffectiveList.length>0&&Number(orderQuantity)===0" class="shu-center-style" style="background: #FFFFFF;">
						<image class="image-weiqu" src="/static/images/consignmentWarehouse/weiqu.png"></image>
						<view class="text-bqzcs">藏品已被别人抢先购买了</view>
					</view>
					<view class="view-order" v-if="ineffectiveList&&ineffectiveList.length>0">
						<view class="text-ysx">已失效(以下藏品已被别人抢先购买了)</view>
						<view class="view-user-hz" v-for="(item,index) in ineffectiveList">
							<view class="between-style through-style" style="position: relative;">
								<view class="center-style">
									<image class="image-avatar" :src="item.userAvatar"></image>
									<view class="text-nc" style="color: #ABABAB;">{{item.nickName}}</view>
								</view>
								<view class="center-style">
									<text>{{item.quantity}}{{item.unit}}&nbsp;&nbsp;求购价</text>
									<text>&nbsp;{{item.transactionUnitPrice}}/{{item.unit}}</text>
								</view>
							</view>
						</view>
					</view>
					<view class="view-order" v-if="Number(publishQuantity)>0&&Number(orderQuantity)>0">
						<view class="view-ppbf">
							<view class="center-style">
								<image class="image-yh" src="/static/images/consignmentWarehouse/yihuo.png"></image>
								<view class="text-fbb">另外{{publishQuantity}}对试试直接发布藏品吧～</view>
							</view>
							<view class="text-gjptgz">
								根据平台规则，您的限价单({{limitPrice}}元)需优先与符合条件的现有发布完成交易后，方可发布藏品。
							</view>
						</view>
					</view>
					<view v-if="Number(publishQuantity)>0&&Number(orderQuantity)===0" class="text-zjfb">直接发布藏品</view>
					<template v-if="Number(publishQuantity)>0">
						<view class="view-sp-box">
							<view class="view-tou-name">发布购买详情</view>
							<view class="between-style style-line" style="margin-top: 28rpx;">
								<view>商品名称</view>
								<view class="text-grey">{{productName}}</view>
							</view>
							<view class="between-style style-line">
								<view>标签</view>
								<view class="text-grey">{{tagName}}</view>
							</view>
							<view class="between-style style-line">
								<view>单位</view>
								<view class="text-grey">{{unit}}</view>
							</view>
							<view class="between-style style-line">
								<view class="center-style">
									<view>购买数量</view>
								</view>
								<view class="text-little-black">{{publishQuantity}}{{unit}}</view>
							</view>
							<view class="between-style style-line">
								<view>最小购买数量</view>
								<view class="text-little-black">1{{unit}}</view>
							</view>
							<view class="between-style style-line">
								<view>单价</view>
								<view class="center-style">
									<view class="text-red">¥{{publishUnitPrice}}</view>
									<view class="text-grey">/{{unit}}</view>
								</view>
							</view>
							<view class="between-style" style="margin-top: 34rpx; margin-bottom: 40rpx;">
								<view>总价值</view>
								<view class="text-red">¥{{totalSellingPrice}}</view>
							</view>

							<view class="center-style" style="margin-top: 36rpx;" @click="handlePrivacy(5, '保证金说明')">
								<view>交易保证金</view>
								<image style="width: 28rpx; height: 28rpx; margin:0 4rpx;" src="/static/images/consignmentWarehouse/wen-hao.png"></image>
								<view class="text-blue">保证金说明</view>
							</view>
							<view class="center-style" style=" margin-top: 24rpx;">
								<view class="text-xybzj">需要保证金</view>
								<view class="text-jsbzjsm">寄售模式保证金固定10%</view>
							</view>
							<view style="margin-top: 12rpx;">
								<view class="text-jindu">
									<view v-for="item in progressList">{{item}}%</view>
								</view>
								<slider :disabled="true" :step="10" min="0" value="10" max="10" />
							</view>

							<view class="center-style" style="margin-top: 32rpx;">
								<view>保证金总金额<text style="color: #FF5500;">{{marginAmount}}</text>元</view>
								<view class="text-grey">(总价金额*保证金档数)</view>
							</view>
							<view class="center-style" style=" margin-top: 32rpx;">
								<image class="image-duihao" @click="agreeMarginRules=!agreeMarginRules" :src="agreeMarginRules?'/static/images/login/xieyi_.png' : '/static/images/login/xieyi_unselect.png'" mode="widthFix"></image>
								<view class="text-tybzj">同意保证金规则</view>
							</view>
						</view>
						<view class="view-sp-box">
							<view class="view-tou-name">其他</view>
							<view class="center-style" style="margin-top: 24rpx;">
								<view style="margin-right: 28rpx;">有效期</view>
								<view :class="validityType==0?'validity-select':'validity-no-select'" style="margin-right: 40rpx;" @click="checkValidityType(0)">当天有效</view>
								<view :class="validityType==1?'validity-select':'validity-no-select'" @click="checkValidityType(1)">指定时间前有效</view>
							</view>
							<view class="between-style" style="margin-top: 46rpx;" v-if="validityType==1">
								<view class="center-style">
									<view>时间</view>
									<view class="text-grey">(最长5天)</view>
								</view>
								<view class="center-style">
									<input style="#2C2E3A" v-model.number="objBody.validityPeriod" type="digit" placeholder="请输入天数" />
									<image src="/static/images/mine/extend-light-grey.png" style="width: 12rpx; height: 20rpx; margin-left: 8rpx;"></image>
								</view>
							</view>
						</view>
						<view class="center-style" style="margin: 32rpx 28rpx 32rpx;">
							<image class="image-duihao" @click="agreeDeal=!agreeDeal" :src="agreeDeal?'/static/images/login/xieyi_.png' : '/static/images/login/xieyi_unselect.png'" mode="widthFix"></image>
							<view class="gou-grey">同意</view>
							<view class="gou-yellow" @click="handlePrivacy(4, '艺品品双方买卖协议')">《艺品品双方买卖协议》</view>
						</view>
					</template>
				</view>
				<view class="view-foot">
					<view class="center-style" style="justify-content: center; margin-bottom: 16rpx;" v-if="Number(orderQuantity) > 0">
						<image class="image-clock" src="/static/images/order/clock.png"></image>
						<text class="text-sysj">生成订单剩余时间:</text>
						<uni-countdown :show-day="false" :hour="djsVo?.h" :minute="djsVo?.m" :second="djsVo?.s" @timeup="timeBack" />
					</view>
					<button class="label-sell" @click="clickCheckLogin">{{showText}}</button>
				</view>
			</view>
		</uni-popup>
		<uni-popup ref="waitRef" type="center" :is-mask-click="false">
			<view class="view-wait">
				<view class="text-ddfbz">订单发布生成中</view>
				<view class="text-nxdd">请您耐心等待</view>
				<view class="center-style" style="margin-top: 50rpx;" v-if="needCreateOrder">
					<image v-if="ifAntiShakeOrder" class="image-wait" src="/static/images/consignWait/wait_quan.png" />
					<image v-else style="height: 32rpx;" mode="heightFix" :src="`/static/images/consignWait/${orderSuccess?'dui_hao':'cuo_hao'}.png`" />
					<view v-if="ifAntiShakeOrder" class="text-dd-name">订单状态生成中</view>
					<view v-else class="text-dd-name">{{orderSuccess?'订单已创建':'订单创建失败'}}</view>
					<view class="text-gmzj" v-if="orderPrice>0">购买总价:¥{{orderPrice}}</view>
				</view>
				<view class="center-style" style="margin-top: 30rpx;" v-if="needCreatePublish">
					<image v-if="ifAntiShakePublish" class="image-wait" src="/static/images/consignWait/wait_quan.png" />
					<image v-if="!ifAntiShakePublish&&!orderSuccess&&needCreateOrder" style="height: 32rpx;" mode="heightFix" src="/static/images/consignWait/gantan_hao.png" />
					<image v-if="!ifAntiShakePublish&&((orderSuccess&&needCreateOrder)||!needCreateOrder)" style="height: 32rpx;" mode="heightFix" :src="`/static/images/consignWait/${publishOrderSuccess?'dui_hao':'cuo_hao'}.png`" />
					<view v-if="ifAntiShakePublish" class="text-dd-name">发布求购生成中</view>
					<view v-if="!ifAntiShakePublish&&!orderSuccess&&needCreateOrder" class="text-dd-name">发布求购已暂停</view>
					<view v-if="!ifAntiShakePublish&&((orderSuccess&&needCreateOrder)||!needCreateOrder)" class="text-dd-name">{{publishOrderSuccess?'发布求购成功':'发布求购失败'}}</view>
					<view class="text-gmzj" v-if="publishPrice>0">保证金:¥{{publishPrice}}</view>
				</view>
				<view v-if="!ifAntiShakePublish&&!orderSuccess&&needCreateOrder&&needCreatePublish" class="view-yy">*订单创建失败，关联发布已暂停</view>
				<view class="between-style btn-box">
					<button class="btn-all button-white" @click="customConfirmOrderCancle.open()">取消</button>
					<button v-if="!ifAntiShakeOrder&&!ifAntiShakePublish&&!orderSuccess&&needCreateOrder" class="btn-all button-yellow" @click="timeBack">重新购买</button>
					<button v-if="(orderSuccess&&publishOrderSuccess)||(!needCreatePublish&&orderSuccess)||(!needCreateOrder&&publishOrderSuccess)" class="btn-all button-yellow" @click="payHave = true">立即支付</button>
					<button v-if="!ifAntiShakeOrder&&!ifAntiShakePublish&&orderSuccess&&!publishOrderSuccess&&needCreateOrder&&needCreatePublish" class="btn-all button-yellow" @click="payHave = true">仅支付订单</button>
				</view>
			</view>
		</uni-popup>
		<self-confirm ref="customConfirmCancle" title="确认取消" @sumitEvent="confirmCancle">
			<view class="text-sfqd">是否确定取消锁定,并返回上一页？</view>
		</self-confirm>
		<self-confirm ref="customConfirmOrderCancle" title="确认取消" @sumitEvent="confirmCancleOrder">
			<view class="text-sfqd">是否确定取消订单发布,并返回上一页？</view>
		</self-confirm>
		<confirmPassword v-if="ifPassword" @close="ifPassword=false" @callSuccess="clickPublish" />
		<PayPop v-if="payHave" type="4" @close="payHave = false" :orderCodeAndAmountVOList="orderCodeAndAmountVOList" :publishOrderVO="publishOrderVO" :price="(orderPrice+publishPrice)" :orderPageStatus="11" />
	</view>
</template>

<script setup>
	import { ref, computed, onMounted } from 'vue';
	import { onLoad, onUnload } from "@dcloudio/uni-app";
	import { consignSalePublish } from '@/api/publish/publish.js';
	import { lockConsignBuyCart, saveOrderByBuyCart, savePublishByBuyCart, thawingConsignBuyCart, cancelSavingBuyerOrderCart } from '@/api/order/order.js';
	import { queryUserFloatStock } from '@/api/publish/publish.js';
	import { diffTime } from '@/utils/common.js';
	import PayPop from '@/components/payPop/PayPop.vue';
	import { buyBackCreateResponse, buyBackLockResponse } from '/enum/Test.js';
	import config from '@/config.js';
	const globalConfig = ref(config);
	const purchaseRef = ref(null);
	const validityType = ref(0);

	const ifPassword = ref(false);

	const waitRef = ref(null);
	const needCreatePublish = ref(false);
	const needCreateOrder = ref(false);
	const ifAntiShakeLogin = ref(false);
	const ifAntiShakeOrder = ref(false);
	const ifAntiShakePublish = ref(false);
	const orderSuccess = ref(false);
	const publishOrderSuccess = ref(false);
	const orderCodeAndAmountVOList = ref([]);
	const publishOrderVO = ref(null);
	const orderPrice = ref(0);
	const publishPrice = ref(0);
	const payHave = ref(false);

	const progressList = ref([10])

	const showText = ref('');
	const objBody = ref({
		consignBuyCartId: '',
		validityPeriodUnit: 1, //代表天
		validityPeriod: '0', //代表多少天
	});
	const agreeDeal = ref(false); //同意买卖协议
	const agreeMarginRules = ref(false); //同意保证金规则
	const ifExtend = ref(false);

	const productName = ref('');
	const productImageUrl = ref('');
	const referenceTotalPrice = ref('');
	const actualTotalPrice = ref('');
	const tagName = ref('');
	const unit = ref('');
	const publishUnitPrice = ref('');
	const totalSellingPrice = ref('');
	const marginAmount = ref('');
	const publishQuantity = ref('');
	const orderQuantity = ref('');
	const inventoryCount = ref('');
	const limitPrice = ref('');
	const effectiveList = ref([]);
	const ineffectiveList = ref([]);

	const djsVo = ref(null);


	const props = defineProps({
		consignCategoryId: {
			type: String,
			default: 0
		},
		consignmentCartId: {
			type: String,
			default: 0
		}
	});
	const emit = defineEmits(['close']);

	const changePop = (e) => {
		if (!e.show) {
			emit('close');
		}
	}

	const checkValidityType = (type) => {
		if (validityType.value == type) return
		validityType.value = type
		if (type == 0) {
			objBody.value.validityPeriod = '0'
		} else if (type == 1) {
			objBody.value.validityPeriod = ''
		}
	}

	const customConfirmCancle = ref(null);
	const confirmCancle = async () => {
		try {
			uni.showLoading({ title: '发布中...' });
			customConfirmCancle.value.close();
			const res = await thawingConsignBuyCart({ consignmentCartId: props.consignmentCartId });
			if (res.code == 200) {
				uni.navigateBack({ delta: 1 })
			}
		} catch (error) {
			// 隐藏加载状态
			uni.hideLoading();
			console.error('发布失败:', error);
		} finally {
			// 隐藏加载状态
			uni.hideLoading();
		}
	}

	const customConfirmOrderCancle = ref(null);
	const confirmCancleOrder = async () => {
		try {
			uni.showLoading({ title: '发布中...' });
			customConfirmOrderCancle.value.close();
			const res = await cancelSavingBuyerOrderCart({ consignmentCartId: props.consignmentCartId });
			if (res.code == 200) {
				uni.showToast({
					icon: 'none',
					title: res.data || ''
				})
				uni.navigateBack({ delta: 1 })
			}
		} catch (error) {
			// 隐藏加载状态
			uni.hideLoading();
			console.error('发布失败:', error);
		} finally {
			// 隐藏加载状态
			uni.hideLoading();
		}
	}

	const clickClosePop = () => {
		customConfirmCancle.value.open();
	}
	const timeBack = () => {
		uni.navigateBack({ delta: 1 })
	}


	const clickCheckLogin = () => {
		try {
			if (ifAntiShakeLogin.value) {
				return;
			}
			ifAntiShakeLogin.value = true;
			if ((needCreateOrder.value && ifAntiShakeOrder.value) || (needCreatePublish.value && ifAntiShakePublish.value)) {
				return;
			}
			if (needCreatePublish.value) {
				// 验证保证金规则
				if (!agreeMarginRules.value) {
					uni.showToast({ title: '请同意保证金规则', icon: 'none' });
					return;
				}
				// 验证协议同意
				if (!agreeDeal.value) {
					uni.showToast({ title: '请同意买卖协议', icon: 'none' });
					return;
				}
				// 验证有效期
				if (validityType.value == 1) {
					const validityPeriod = Number(objBody.value.validityPeriod);
					if (!objBody.value.validityPeriod || validityPeriod < 0 || validityPeriod > 5) {
						uni.showToast({ title: '有效期天数必须在0-5天之间', icon: 'none' });
						return;
					}
				}
			}
			ifPassword.value = true;
		} catch (error) {
			console.error('发布失败:', error);
		} finally {
			ifAntiShakeLogin.value = false;
		}
	}
	
	const clickPublish = async () => {
		try {
			ifAntiShakeOrder.value = true;
			ifAntiShakePublish.value = true;
			waitRef.value.open();
			if (needCreateOrder.value) {
				objBody.value.consignBuyCartId = props.consignmentCartId;
				const res = await saveOrderByBuyCart(objBody.value);
				if (res.code == 200) {
					orderSuccess.value = res.data.orderSuccess;
					if (!orderSuccess.value) return;
					orderCodeAndAmountVOList.value = res.data.orderCodeAndAmountVOList || [];
					if (orderCodeAndAmountVOList.value && orderCodeAndAmountVOList.value.length > 0 && orderSuccess.value) {
						orderPrice.value = orderCodeAndAmountVOList.value.reduce((sum, item) => sum + item.amount, 0);
					}
					ifAntiShakeOrder.value = false;
				}
			}
			if (needCreatePublish.value) {
				objBody.value.consignBuyCartId = props.consignmentCartId;
				const res = await savePublishByBuyCart(objBody.value);
				if (res.code == 200) {
					publishOrderSuccess.value = res.data.publishOrderSuccess;
					publishOrderVO.value = res.data.publishOrderVO || null;
					if (publishOrderVO.value && publishOrderSuccess.value) {
						publishPrice.value = publishOrderVO.value.marginAmount;
					}
					ifAntiShakePublish.value = false;
				}
			}
		} catch (error) {
			console.error('发布失败:', error);
		} finally {
			ifAntiShakeOrder.value = false;
			ifAntiShakePublish.value = false;
		}
	}

	const handlePrivacy = (index, title) => {
		let site = globalConfig.value.appInfo.agreements[index]
		uni.navigateTo({
			url: `/pages/common/webview/index?title=${title}&url=${site.url}`
		})
	}

	onMounted(() => {
		purchaseRef.value.open();
	})


	const dealCsh = async () => {
		try {
			// 查询用户浮动库存
			queryUserFloatStock({
				consignCategoryId: props.consignCategoryId
			}).then(res => {
				inventoryCount.value = res.data.remainingStock;
			})

			// 锁定寄售购物车
			const resLock = await lockConsignBuyCart({ consignmentCartId: props.consignmentCartId });
			if (resLock.code == 200) {
				const dataObj = resLock.data;
				if (!dataObj.publishQuantity) {
					dataObj.publishQuantity = 0;
				}
				needCreatePublish.value = dataObj.needCreatePublish;
				needCreateOrder.value = dataObj.needCreateOrder;
				productName.value = dataObj.productName;
				referenceTotalPrice.value = dataObj.referenceTotalPrice;
				actualTotalPrice.value = dataObj.actualTotalPrice;
				marginAmount.value = dataObj.marginAmount;
				productImageUrl.value = dataObj.imageUrl;
				tagName.value = dataObj.tagName;
				unit.value = dataObj.unit;
				publishUnitPrice.value = dataObj.publishUnitPrice;
				totalSellingPrice.value = dataObj.totalSellingPrice;
				publishQuantity.value = dataObj.publishQuantity;
				orderQuantity.value = dataObj.orderQuantity;
				limitPrice.value = dataObj.limitPrice;

				if (dataObj.items && dataObj.items.length > 0) {
					dataObj.items.forEach(p => {
						if (p.itemStatus === 'lock') {
							effectiveList.value.push(p);
						} else if (p.itemStatus === 'hasSelled') {
							ineffectiveList.value.push(p);
						}
					})
				}

				if (Number(dataObj.orderQuantity) > 0 && Number(dataObj.publishQuantity) === 0) {
					showText.value = '生成订单';
				} else if (Number(dataObj.orderQuantity) > 0 && Number(dataObj.publishQuantity) > 0) {
					showText.value = '确认购买并发布';
				} else if (Number(dataObj.orderQuantity) === 0 && Number(dataObj.publishQuantity) > 0) {
					showText.value = '确认发布';
				}

				djsVo.value = diffTime(dataObj.nowTimeStamp, dataObj.lockTimeStamp)
			}
		} catch (error) {
			console.error('dealCsh执行异常：', error);
			purchaseRef.value.close();
		}
	}

	onLoad(() => {
		dealCsh();
	})
</script>

<style scoped lang="scss">
	.center-style {
		display: flex;
		flex-direction: row;
		align-items: center;
	}

	.shu-center-style {
		display: flex;
		flex-direction: column;
		align-items: center;
	}

	.between-style {
		display: flex;
		flex-direction: row;
		align-items: center;
		justify-content: space-between;
	}

	.view-purchase {
		font-family: PingFangSC, PingFang SC;

		.view-purchase-pop {
			height: 90vh;
			width: 100vw;
			background: #F8F8F8;
			border-radius: 20rpx 20rpx 0rpx 0rpx;
			overflow-x: hidden;
			overflow-y: hidden;
			display: flex;
			flex-direction: column;

			.view-head {
				position: relative;
				width: 100vw;
				height: 110rpx;
				display: flex;
				border-radius: 20rpx 20rpx 0rpx 0rpx;
				background: linear-gradient(90deg, rgba(87, 91, 110, 0.8) 0%, rgba(44, 46, 58, 1) 100%);

				.image-logo {
					width: 40rpx;
					height: 40rpx;
					border-radius: 10rpx;
					margin-right: 10rpx;
				}

				.text-js {
					font-weight: 300;
					font-size: 26rpx;
					color: #FFC400;
					line-height: 26rpx;
				}

				.text-slg {
					font-weight: 300;
					font-size: 26rpx;
					color: #FFFFFF;
					line-height: 26rpx;
				}

				.image-close {
					width: 30rpx;
					height: 30rpx;
					position: absolute;
					right: 30rpx;
					top: 24rpx;
				}

				.image-jianbian {
					width: 352rpx;
					height: 110rpx;
					position: absolute;
					left: 0;
					top: 0;
				}
			}

			.view-body {
				flex: 1;
				width: 100vw;
				overflow-y: auto;
				margin-top: -24rpx;
				border-radius: 12rpx 12rpx 0rpx 0rpx;
				overflow-x: hidden;
				position: relative;
				background: #F8F8F8;

				.view-sp-box {
					background: #FFFFFF;
					border-radius: 12rpx;
					padding: 30rpx 20rpx;
					margin: 20rpx 28rpx 0;

					font-weight: 400;
					font-size: 28rpx;
					color: #2C2E3A;
					line-height: 28rpx;

					.style-line {
						margin-top: 34rpx;
						padding-bottom: 36rpx;
						border-bottom: 2rpx solid #F3F3F3;
					}

					.view-tou-name {
						font-weight: 600;
						font-size: 28rpx;
						color: #2C2E3A;
						line-height: 28rpx;
					}

					.text-grey {
						font-weight: 400;
						font-size: 28rpx;
						color: #ABABAB;
						line-height: 28rpx;
					}

					.text-little-black {
						font-weight: 400;
						font-size: 28rpx;
						color: #2C2E3A;
						line-height: 28rpx;
					}

					.text-red {
						font-weight: 600;
						font-size: 28rpx;
						color: #FF5500;
						line-height: 28rpx;
					}

					.text-blue {
						font-weight: 400;
						font-size: 24rpx;
						color: #5C97E0;
						line-height: 24rpx;
					}

					.text-xybzj {
						width: 158rpx;
						height: 50rpx;
						// margin-top: 24rpx;
						background: #FFF0DC;
						border-radius: 12rpx;
						font-weight: 400;
						font-size: 26rpx;
						color: #BF7D2B;
						line-height: 26rpx;
						display: flex;
						align-items: center;
						justify-content: center;
					}

					.text-jsbzjsm {
						font-weight: 400;
						font-size: 24rpx;
						color: #ABABAB;
						line-height: 24rpx;
						margin-left: 10rpx;
					}

					.view-bu0 {
						font-weight: 600;
						font-size: 28rpx;
						color: #2C2E3A;
						line-height: 28rpx;
					}

					::v-deep {
						.input-placeholder {
							font-family: PingFangSC, PingFang SC;
							font-weight: 400;
							font-size: 28rpx;
							color: #ABABAB;
							line-height: 28rpx;
							text-align: right;
						}

						.uni-input-input {
							font-family: PingFangSC, PingFang SC;
							font-weight: 600;
							font-size: 28rpx;
							// color: #2C2E3A;
							line-height: 28rpx;
							text-align: right;
						}
					}

					uni-slider {
						margin: 0 !important;

						::v-deep {
							.uni-slider-handle-wrapper {
								height: 16rpx;
							}

							.uni-slider-track {
								background: #FFC400 !important;
							}

							.uni-slider-handle {
								display: none;
							}

							.uni-slider-handle,
							.uni-slider-thumb {
								width: 24rpx !important;
								height: 24rpx !important;
								background: #FFFFFF;
								box-shadow: 2rpx 4rpx 8rpx 0rpx rgba(255, 193, 0, 0.53);
								border: 6rpx solid #FFC400;
								display: inline-block;
								border-radius: 50%;
								box-sizing: border-box;
							}

							.uni-slider-handle,
							.uni-slider-thumb {
								margin-top: -12rpx !important;
								margin-left: -10rpx !important;
							}
						}
					}

					.validity-no-select {
						padding: 12rpx 14rpx;
						background: #F8F8F8;
						border-radius: 12rpx;
						font-weight: 400;
						font-size: 26rpx;
						color: #2C2E3A;
						line-height: 26rpx;
						display: flex;
						align-items: center;
						justify-content: center;
						flex-grow: 0;
						flex-shrink: 0;
					}

					.validity-select {
						padding: 12rpx 14rpx;
						background: #FFF0DC;
						border-radius: 12rpx;
						font-weight: 600;
						font-size: 26rpx;
						color: #BF7D2B;
						line-height: 26rpx;
						display: flex;
						align-items: center;
						justify-content: center;
						flex-grow: 0;
						flex-shrink: 0;
					}
				}

				.image-duihao {
					width: 28rpx;
					height: 28rpx;
					margin-right: 10rpx;
				}


				.gou-yellow {
					font-weight: 400;
					font-size: 26rpx;
					color: #FFC400;
					line-height: 36rpx;
				}

				.gou-grey {
					font-weight: 400;
					font-size: 26rpx;
					color: #C2C2C2;
					line-height: 36rpx;
				}



				.view-order {
					background: #FFFFFF;
					display: flex;
					flex-direction: column;
					padding: 0 28rpx;
					// border: 1rpx solid;

					.text-productName {
						font-weight: 600;
						font-size: 32rpx;
						color: #2C2E3A;
						line-height: 32rpx;
						margin: 24rpx 0;

						.text-tag {
							font-size: 24rpx;
							color: #ABABAB;
						}
					}

					.image-sp {
						width: 88rpx;
						height: 88rpx;
						border-radius: 12rpx;
						margin-right: 12rpx;
					}

					.text-ss-name {
						font-weight: 400;
						font-size: 26rpx;
						color: #656565;
						line-height: 26rpx;
					}

					.text-ss-zhi {
						font-weight: bold;
						font-size: 48rpx;
						color: #FF5500;
						line-height: 48rpx;
					}

					.text-yg {
						font-weight: 400;
						font-size: 26rpx;
						color: #ABABAB;
						line-height: 26rpx;
						text-decoration-line: line-through;
					}

					.text-cs-dui {
						font-weight: 400;
						font-size: 24rpx;
						color: #ABABAB;
						line-height: 24rpx;
					}

					.text-csmx {
						font-weight: 400;
						font-size: 28rpx;
						color: #ABABAB;
						line-height: 28rpx;
						// margin: 40rpx 0 0;
					}

					.text-djkc {
						font-weight: 400;
						font-size: 26rpx;
						color: #BF7D2B;
						line-height: 26rpx;
					}


					.view-jinggao {
						background: #F8F8F8;
						border-radius: 12rpx;
						padding: 20rpx;
						margin: 0 0 20rpx;
						position: relative;

						.text-jinggao {
							font-weight: 400;
							font-size: 24rpx;
							color: #ABABAB;
							line-height: 36rpx;
						}

						.view-zk {
							position: absolute;
							right: 20rpx;
							top: 62rpx;
							font-weight: 400;
							font-size: 24rpx;
							color: #BF7D2B;
							line-height: 24rpx;

							.image-zk {
								width: 24rpx;
								height: 16rpx;
								margin-left: 6rpx;
							}
						}
					}

					.text-ysx {
						font-weight: 400;
						font-size: 28rpx;
						color: #ABABAB;
						line-height: 28rpx;
						margin-top: 28rpx;
					}

					.view-user-hz {
						border-bottom: 1rpx solid #F3F3F3;
						padding-bottom: 26rpx;
						margin: 24rpx 0 0;
						font-weight: 400;
						font-size: 24rpx;
						color: #ABABAB;
						line-height: 24rpx;
						position: relative;

						.through-style {
							&::after {
								content: '';
								position: absolute;
								left: 0;
								top: 50%;
								width: 100%;
								height: 1px;
								background-color: #CBCBCB;
								transform: translateY(-50%);
							}
						}

						.image-avatar {
							width: 36rpx;
							height: 36rpx;
							border-radius: 100%;
							margin-right: 10rpx;
						}

						.text-nc {
							font-size: 26rpx;
							color: #2C2E3A;
							line-height: 26rpx;
						}
					}

					.view-ppbf {
						margin: 0 0 20rpx;
						padding: 20rpx;
						background: #FFF8E0;
						border-radius: 12rpx;

						.image-yh {
							width: 52rpx;
							height: 56rpx;
							margin-right: 8rpx;
						}

						.text-fbb {
							font-weight: 600;
							font-size: 28rpx;
							color: #2C2E3A;
							line-height: 40rpx;
						}

						.text-gjptgz {
							font-weight: 400;
							font-size: 26rpx;
							color: #BF7D2B;
							line-height: 36rpx;
							margin-top: 10rpx;
						}
					}

				}

				.image-weiqu {
					width: 50rpx;
					height: 50rpx;
					margin-top: 40rpx;
				}

				.text-bqzcs {
					font-weight: 600;
					font-size: 28rpx;
					color: #2C2E3A;
					line-height: 28rpx;
					margin-top: 8rpx;
					margin-bottom: 12rpx;
				}

				.text-zjfb {
					font-weight: 600;
					font-size: 28rpx;
					color: #2C2E3A;
					line-height: 40rpx;
					margin-left: 28rpx;
					margin-top: 28rpx;
				}

			}

			.view-foot {
				width: 100vw;
				background: #FFFFFF;
				box-shadow: 0rpx -1rpx 0rpx 0rpx #EBEBEB;
				padding: 24rpx 0 58rpx;
				border-top: 2rpx solid rgba(171, 171, 171, 0.5);

				.image-clock {
					width: 26rpx;
					height: 26rpx;
				}

				.text-sysj {
					font-weight: 400;
					font-size: 28rpx;
					color: #BF7D2B;
					line-height: 28rpx;
				}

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

				.label-sell {
					display: flex;
					align-items: center;
					justify-content: center;
					width: 694rpx;
					height: 90rpx;
					background: #FF5500;
					border-radius: 52rpx;
					font-weight: 600;
					font-size: 30rpx;
					color: #FFFFFF;
					line-height: 30rpx;
					margin: 0 auto 0;

					&:after {
						display: none;
					}
				}

				::v-deep {
					uni-button[disabled] {
						opacity: 0.3;
					}
				}
			}

		}

		.view-wait {
			width: 654rpx;
			height: 574rpx;
			padding: 50rpx 34rpx;
			border-radius: 16rpx;
			background: url('/static/images/consignWait/wait_background.png');
			background-repeat: no-repeat;
			background-size: contain;
			position: relative;

			.text-ddfbz {
				font-weight: 600;
				font-size: 40rpx;
				color: #2C2E3A;
				line-height: 62rpx;
			}

			.text-nxdd {
				font-weight: 600;
				font-size: 30rpx;
				color: #ABABAB;
				line-height: 30rpx;
				margin-top: 8rpx;
			}

			.image-wait {
				width: 32rpx;
				height: 32rpx;
				animation: rotate 2s linear infinite;

				@keyframes rotate {
					from {
						transform: rotate(0deg);
					}

					to {
						transform: rotate(360deg);
					}
				}
			}

			.text-dd-name {
				font-weight: 600;
				font-size: 32rpx;
				color: #2C2E3A;
				line-height: 32rpx;
				margin-left: 20rpx;
				margin-right: 12rpx;
			}

			.view-yy {
				height: 30rpx;
				font-weight: 400;
				font-size: 28rpx;
				color: #FF5500;
				line-height: 28rpx;
				margin-top: 16rpx;
				margin-left: 56rpx;
			}

			.text-gmzj {
				font-weight: 400;
				font-size: 28rpx;
				color: #ABABAB;
				line-height: 28rpx;
			}

			.btn-all {
				width: 284rpx;
				height: 84rpx;
				border-radius: 50rpx;
				font-weight: 600;
				font-size: 30rpx;
				line-height: 30rpx;
				display: flex;
				align-items: center;
				justify-content: center;

				&:after {
					display: none;
				}
			}

			.btn-box {
				position: absolute;
				left: 0;
				bottom: 0;
				width: 654rpx;
				height: 168rpx;
			}

			.button-white {
				background: #FFFFFF;
				border: 2rpx solid #D8D8D8;
				color: #2C2E3A;
			}

			.button-yellow {
				background: #FFC400;
				color: #FFFFFF;
			}

			::v-deep {
				uni-button[disabled] {
					opacity: 0.3;
				}
			}
		}
	}
</style>