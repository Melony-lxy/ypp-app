<template>
	<view class="page-wym">
		<view class="view-first-header ">
			<view class="view-title">{{productName}}</view>
			<view class="text-ysp">{{tagName}}</view>
			<image src="/static/images/tray/back_image.png" @click="clickBack()"></image>
		</view>
		<view class="view-body">
			<view class="center-style">
				<image class="image-sp" :src="imageUrl" mode="widthFix"></image>
				<view>
					<view class="center-style">
						<view class="text-yg-name">预估总价:</view>
						<view class="text-yg-zhi"><text style="font-size: 32rpx;">¥</text>{{referenceTotalPrice?referenceTotalPrice:'--'}}</view>
					</view>
					<view class="text-jgbd">*所看信息会有波动，价格以最终价为准</view>
				</view>
			</view>
			<view class="tab-box">
				<view class="view-menu-little" v-for="(item, i) in subTabMenu" @click="tabChange(i)">
					<text :class="currentTabIndex === i?'menu-select':'menu-unselect'">{{ item }}</text>
					<view v-if="currentTabIndex === i" class="view-select-yellow"></view>
				</view>
				<view class="text-kskc">可售库存:{{inventoryCount}}{{unit}}</view>
			</view>
			<view class="center-style">
				<view class="view-shu-add">
					<image :src="`/static/images/consignmentWarehouse/subtract${quantity<=1?'-none':''}.png`" @click="clickSubtract()"></image>
					<view class="text-shu" @click="ifAddQuantityPop=true">{{quantity}}</view>
					<image :src="`/static/images/consignmentWarehouse/add${quantity>=inventoryCount?'-none':''}.png`" @click="clickAdd()"></image>
				</view>
				<input v-if="currentTabIndex==1" type="digit" placeholder="请输入价格" v-model="limitPrice" class="view-xj" @input="inputMethod" />
				<!-- <label class="label-qd-yellow" @click="dealShuju()">查询</label> -->
			</view>

			<template v-if="sellList&&sellList.length>0">
				<view class="text-csmx">出售明细</view>
				<view class="view-user-hz" v-for="(item,index) in sellList">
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
			<template v-else>
				<view class="between-column-style" style="margin-top: 60rpx;" v-if="!ifFirst">
					<image class="image-no-content" src="/static/images/consignmentWarehouse/no-content.png"></image>
					<view class="text-wpp">未匹配到藏品，试试直接发布吧～</view>
				</view>
			</template>
			<view class="view-ppbf" v-if="currentTabIndex==1&&Number(publishQuantity)>0&&Number(orderQuantity)>0">
				<view class="center-style">
					<image class="image-yh" src="/static/images/consignmentWarehouse/yihuo.png"></image>
					<view class="text-fbb">另外{{publishQuantity}}对试试直接发布藏品吧～</view>
				</view>
				<view class="text-gjptgz">
					根据平台规则，您的限价单({{limitPrice}}元)需优先与符合条件的现有发布完成交易后，方可发布藏品。
				</view>
			</view>
		</view>
		<view class="view-foot">
			<button v-if="ifQuery" @click="dealShuju" class="label-sell">查询</button>
			<button v-if="!ifQuery" :disabled="ifNotClick||Number(inventoryCount)===0" class="label-sell" @click="clickGoSell()">{{showText}}</button>
		</view>
		<addQuantityPop v-if="ifAddQuantityPop" @close="ifAddQuantityPop=false" @quantityCallback="dealQuantityCallback" :min="Number(1)" :max="Number(inventoryCount)" :identifyQuantity="Number(quantity)" />
		<publishAndSell v-if="ifPublishAndSell" :inventoryCount="inventoryCount" :consignmentCartId="consignmentCartId" :consignCategoryId="consignCategoryId" @close="ifPublishAndSell=false" />
		<publishSell v-if="ifSell" @close="ifSell=false" :inventoryCount="inventoryCount" :productName="productName" :productCategoryId="productCategoryId" :consignCategoryId="Number(consignCategoryId)" :tagName="tagName" :consecutiveType="Number(consecutiveType)" :unit="unit" :identifyQuantity="quantity" :transactionUnitPrice="limitPrice" />
	</view>
</template>

<script setup>
	import { ref, reactive, onMounted } from 'vue';
	import { onLoad, onUnload } from "@dcloudio/uni-app";
	import { createConsignSellCart, lockConsignSellCart } from '@/api/order/order.js';
	import { queryUserFloatStock } from '@/api/publish/publish.js';
	import addQuantityPop from '@/components/addQuantityPop/addQuantityPop.vue';
	import publishAndSell from '@/components/publish/publishAndSell.vue';
	import publishSell from '@/components/publish/publishSell.vue';
	import { sellBackCreateResponse, sellBackLockResponse } from '/enum/Test.js';

	const consignCategoryId = ref('');
	const productName = ref('');
	const tagName = ref('');
	const consecutiveType = ref(1);
	const productCategoryId = ref('');
	const unit = ref('');
	const closeDesc = ref('');
	const imageUrl = ref('');

	const consignmentCartId = ref('');
	const referenceTotalPrice = ref('');
	const quantity = ref(1);
	const limitPrice = ref('');
	const orderQuantity = ref(0);
	const publishQuantity = ref(0);

	const inventoryCount = ref(0);
	const sellList = ref([]);

	const ifQuery = ref(true);

	const subTabMenu = ref(['市价单', '限价单'])
	const currentTabIndex = ref(0)

	const ifFirst = ref(true);
	const ifNotClick = ref(true);
	const showText = ref('确认出售');
	const ifExtend = ref(false);

	const ifPublishAndSell = ref(false);
	const ifSell = ref(false);

	const tabChange = (i) => {
		if (currentTabIndex.value == i) return
		currentTabIndex.value = i
		if (currentTabIndex.value == 0) {
			limitPrice.value = '';
		}
		if (currentTabIndex.value == 1) {
			ifNotClick.value = true;
		}
		ifFirst.value = true;
		referenceTotalPrice.value = 0;
		orderQuantity.value = 0;
		publishQuantity.value = 0;
		sellList.value = [];
		ifQuery.value = true;
	}

	const clickBack = () => {
		uni.navigateBack({ delta: 1 })
	}

	const ifAddQuantityPop = ref(false)
	const dealQuantityCallback = (count) => {
		quantity.value = count
		ifQuery.value = true;
	}
	const clickAdd = () => {
		if (quantity.value >= inventoryCount.value) {
			return
		}
		quantity.value++;
		ifQuery.value = true;
	};
	const clickSubtract = () => {
		if (quantity.value <= 1) {
			return
		}
		quantity.value--;
		ifQuery.value = true;
	};
	const inputMethod = (e) => {
		ifQuery.value = true;
	}

	const clickGoSell = () => {
		if (!sellList.value || sellList.value.length === 0) {
			ifSell.value = true;
		} else {
			if (isTradingTime()) {
				ifPublishAndSell.value = true;
			} else {
				// 非交易时间提示
				uni.showToast({
					title: '非交易时间，请在工作日9:30-11:30、13:00-15:00操作',
					icon: 'none',
					duration: 3000
				});
			}
		}
	}
	// 判断是否为交易时间的函数
	const isTradingTime = () => {
		const now = new Date();
		const day = now.getDay(); // 0是周日，1-5是周一到周五
		const hour = now.getHours();
		const minute = now.getMinutes();
		const currentTime = hour * 100 + minute; // 转换为时间格式，如930表示9:30

		// 检查是否为工作日（周一到周五）
		if (day >= 1 && day <= 5) {
			// 检查是否在交易时间内
			// 上午：9:30-11:30
			const morningStart = 930;
			const morningEnd = 1130;

			// 下午：13:00-15:00
			const afternoonStart = 1300;
			const afternoonEnd = 1500;

			// 判断当前时间是否在交易时间内
			if ((currentTime >= morningStart && currentTime <= morningEnd) ||
				(currentTime >= afternoonStart && currentTime <= afternoonEnd)) {
				return true;
			}
		}

		return false;
	};
	const dealShuju = async () => {
		if (currentTabIndex.value == 1) {
			if (!limitPrice.value) {
				uni.showToast({ icon: 'none', title: '请输入价格' })
				return
			}
			if (Number(limitPrice.value) < closeDesc.value * 0.9) {
				limitPrice.value = (closeDesc.value * 0.9).toFixed(2)
			} else if (Number(limitPrice.value) > closeDesc.value * 1.1) {
				limitPrice.value = (closeDesc.value * 1.1).toFixed(2)
			}
		};
		try {
			uni.showLoading({ title: '加载中' });
			ifQuery.value = false;
			const params = {
				consignCategoryId: consignCategoryId.value,
				quantity: quantity.value,
				...(limitPrice.value && { limitPrice: limitPrice.value })
			};
			const res = await createConsignSellCart(params);
			const { data: obj } = res;
			if (obj) {
				if (currentTabIndex.value == 0) {
					if (!obj.items || obj.items.length === 0) {
						obj.publishQuantity = quantity.value;
					}
				}
				if (!obj.publishQuantity) {
					obj.publishQuantity = 0;
				}
				// console.log("obj: " + JSON.stringify(obj));
				productName.value = obj.productName;
				consignmentCartId.value = obj.consignmentCartId;
				tagName.value = obj.tagName;
				referenceTotalPrice.value = obj.referenceTotalPrice;
				orderQuantity.value = obj.orderQuantity || 0;
				sellList.value = obj.items || [];
				publishQuantity.value = obj.publishQuantity;
				if (currentTabIndex.value == 0) {
					if (Number(quantity.value) > Number(obj.orderQuantity) && Number(obj.orderQuantity) > 0) {
						quantity.value = obj.orderQuantity;
					}
				}
				console.log('obj.orderQuantity: ', obj.orderQuantity);
				console.log('obj.publishQuantity: ', obj.publishQuantity);
				if (Number(obj.orderQuantity) > 0 && Number(obj.publishQuantity) === 0) {
					showText.value = '立即出售';
				} else if (Number(obj.orderQuantity) > 0 && Number(obj.publishQuantity) > 0) {
					showText.value = '确认出售并发布';
				} else if (Number(obj.orderQuantity) === 0 && Number(obj.publishQuantity) > 0) {
					showText.value = '立即发布';
				}
				ifNotClick.value = false;
			}
			const resUserFloat = await queryUserFloatStock({
				consignCategoryId: consignCategoryId.value
			})
			if (resUserFloat.code == 200) {
				inventoryCount.value = resUserFloat.data.remainingStock || 0;
			}
		} catch (error) {
			console.error('dealShuju error:', error);
		} finally {
			ifFirst.value = false;
			uni.hideLoading();
		}
	};

	onLoad(async (options) => {
		consignCategoryId.value = options.consignCategoryId;
		productName.value = options.productName;
		tagName.value = options.tagNameVo;
		consecutiveType.value = options.consecutiveType;
		productCategoryId.value = options.productCategoryId;
		unit.value = options.unit;
		closeDesc.value = options.closeDesc;
		imageUrl.value = options.imageUrl;

		const resUserFloat = await queryUserFloatStock({
			consignCategoryId: consignCategoryId.value
		})
		if (resUserFloat.code == 200) {
			inventoryCount.value = resUserFloat.data.remainingStock || 0;
		}
		// dealShuju();
	})
</script>

<style scoped lang="scss">
	.center-style {
		display: flex;
		flex-direction: row;
		align-items: center;
	}

	.between-style {
		display: flex;
		flex-direction: row;
		align-items: center;
		justify-content: space-between;
	}

	.between-column-style {
		display: flex;
		flex-direction: column;
		align-items: center;
	}

	.page-wym {
		width: 100vw;
		height: 100vh;
		display: flex;
		flex-direction: column;
		font-family: PingFangSC, PingFang SC;
		background: #FFFFFF;
		overflow-y: hidden;

		.view-first-header {
			width: 100vw;
			display: flex;
			flex-direction: column;
			padding: 108rpx 28rpx 30rpx 76rpx;
			position: relative;

			image {
				width: 48rpx;
				height: 48rpx;
				position: absolute;
				left: 16rpx;
				top: 118rpx;
			}

			.view-title {
				font-weight: 500;
				font-size: 30rpx;
				color: #2C2E3A;
				line-height: 30rpx;
			}

			.text-ysp {
				font-weight: 400;
				font-size: 24rpx;
				color: #ABABAB;
				line-height: 24rpx;
				margin-top: 10rpx;
			}

		}


		.view-body {
			flex: 1;
			width: 100vw;
			padding: 0 28rpx;
			overflow-y: auto;

			.image-sp {
				width: 88rpx;
				height: 88rpx;
				border-radius: 12rpx;
				margin-right: 12rpx;
			}

			.text-yg-name {
				font-weight: 400;
				font-size: 26rpx;
				color: #656565;
				line-height: 26rpx;
			}

			.text-yg-zhi {
				font-weight: bold;
				font-size: 48rpx;
				color: #FF5500;
				line-height: 48rpx;
			}

			.text-jgbd {
				font-weight: 400;
				font-size: 24rpx;
				color: #ABABAB;
				line-height: 24rpx;
				margin-top: 5rpx;
			}

			.tab-box {
				display: flex;
				align-items: end;
				margin-top: 28rpx;
				margin-bottom: 20rpx;
				overflow-x: auto;
				position: relative;

				.view-menu-little {
					display: flex;
					height: 50rpx;
					min-width: 68rpx;
					margin-right: 68rpx;
					position: relative;

					.menu-select {
						font-weight: 600;
						font-size: 32rpx;
						color: #2C2E3A;
						line-height: 32rpx;
					}

					.menu-unselect {
						font-weight: 600;
						font-size: 30rpx;
						color: #ABABAB;
						line-height: 30rpx;
					}

					.view-select-yellow {
						width: 68rpx;
						height: 8rpx;
						background: linear-gradient(270deg, #FFFFFF 0%, #FFC400 100%);
						border-radius: 4rpx;
						position: absolute;
						bottom: 8rpx;
					}
				}

				.text-kskc {
					font-weight: 400;
					font-size: 26rpx;
					color: #BF7D2B;
					line-height: 26rpx;
					position: absolute;
					right: 0;
					top: 0;
				}
			}

			.view-shu-add {
				display: flex;
				align-items: center;
				justify-content: space-between;
				width: 280rpx;
				height: 68rpx;
				background: #F8F8F8;
				// border: 1rpx solid;
				border-radius: 12rpx;
				padding: 0 8rpx;
				font-weight: 600;
				font-size: 28rpx;
				color: #2C2E3A;
				line-height: 28rpx;

				.text-shu {
					flex: 1;
					display: flex;
					justify-content: center;
				}

				image {
					width: 40rpx;
					height: 40rpx;
				}
			}

			.label-qd-yellow {
				width: 90rpx;
				height: 68rpx;
				background: #FFF8E0;
				border-radius: 12rpx;
				font-weight: 600;
				font-size: 28rpx;
				color: #FFC400;
				line-height: 28rpx;
				display: flex;
				align-items: center;
				justify-content: center;
				margin-left: 20rpx;
			}


			.view-xj {
				width: 280rpx;
				height: 68rpx;
				background: #F8F8F8;
				border-radius: 12rpx;
				margin-left: 24rpx;

				::v-deep {
					.input-placeholder {
						font-family: PingFangSC, PingFang SC;
						font-weight: 400;
						font-size: 26rpx;
						color: #ABABAB;
						line-height: 26rpx;
						text-align: center;
					}

					.uni-input-input {
						font-family: PingFangSC, PingFang SC;
						font-weight: 600;
						font-size: 28rpx;
						color: #2C2E3A;
						line-height: 28rpx;
						text-align: center;
					}
				}
			}

			.text-csmx {
				font-weight: 400;
				font-size: 28rpx;
				color: #ABABAB;
				line-height: 28rpx;
				margin-top: 40rpx;
			}

			.view-user-hz {
				border-bottom: 1rpx solid #F3F3F3;
				padding-bottom: 26rpx;
				margin-top: 24rpx;
				font-weight: 400;
				font-size: 24rpx;
				color: #ABABAB;
				line-height: 24rpx;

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

			.image-no-content {
				width: 106rpx;
				height: 138rpx;
			}

			.text-wpp {
				font-weight: 400;
				font-size: 28rpx;
				color: #2C2E3A;
				line-height: 40rpx;
				margin-top: 20rpx;
			}

			.view-jinggao {
				background: #F8F8F8;
				border-radius: 12rpx;
				padding: 20rpx;
				margin-bottom: 20rpx;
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

		.view-foot {
			width: 100vw;
			height: 172rpx;
			background: #FFFFFF;
			box-shadow: 0rpx -1rpx 0rpx 0rpx #EBEBEB;

			.label-sell {
				display: flex;
				align-items: center;
				justify-content: center;
				width: 694rpx;
				height: 90rpx;
				background: #00B0F9;
				border-radius: 52rpx;
				font-weight: 600;
				font-size: 30rpx;
				color: #FFFFFF;
				line-height: 30rpx;
				margin: 24rpx auto 0;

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
</style>