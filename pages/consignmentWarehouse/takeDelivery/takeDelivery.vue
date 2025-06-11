<template>
	<view class="page-tihuo">
		<view class="view-head">
			<image @click="backClick" class="image-head" src="/static/images/head/back_image.png"></image>
			<view class="text-th">提货</view>
			<!-- <view class="text-jl" @click="jumpDetail">记录</view> -->
		</view>
		<view class="view-body">
			<view class="card-box">
				<view class="name-h1">商品信息</view>
				<view style="display: flex; margin-top: 28rpx; margin-bottom: 32rpx;">
					<image class="image-cp" src="https://ypp-china-1325306284.cos.ap-shanghai.myqcloud.com/yph/common/loongSnake.jpg"></image>
					<view>
						<view class="text-8th">龙/蛇贺岁纪念钞(8同号)</view>
					</view>
				</view>
			</view>
			<view class="card-box" style="padding-bottom: 38rpx;">
				<view class="name-h1">添加参数</view>
				<view class="between-style little-hang">
					<view class="between-style">
						<view class="text-black">单位</view>
						<view class="text-little-grey" style="margin-left: 8rpx;">1对=龙蛇各一张</view>
					</view>
					<view class="text-grey">对</view>
				</view>
				<view class="between-style" style="margin-top: 34rpx;">
					<view class="text-black">标签/数量</view>
					<view class="text-little-grey" style="margin-left: 8rpx;">例:散钞一对请填1，标十一组请填10</view>
				</view>
				<view class="between-style big-hang" v-for="(item,index) in tagList">
					<view class="between-style">
						<view class="center-style" :class="item.ifSelect?'view-bq':'view-bq-no'">{{item.tagName}}</view>
						<view class="text-sy">剩余:{{item.remaining}}</view>
					</view>
					<view class="view-shu-add" v-if="item.enabled">
						<image :src="`/static/images/consignmentWarehouse/subtract${item.quantity==0?'-none':''}.png`" @click="clickSubtract(item)"></image>
						<view>{{item.quantity}}{{item.consecutiveType==2&&item.quantity>0?'0':''}}</view>
						<image :src="`/static/images/consignmentWarehouse/add${item.quantity>=item.remaining?'-none':''}.png`" @click="clickAdd(item)"></image>
					</view>
				</view>
			</view>
			<view class="card-box" style="padding-bottom: 32rpx;">
				<view class="name-h1">选择提货方式</view>
				<view style="margin-top: 24rpx; display: flex; justify-content: space-between;">
					<view class=" shu-center-style" :class="tihuoType===0?'view-tihuo-select':'view-tihuo-unselect'" @click="checkFhType(0)">
						<view class="text-yyth">预约现场提货</view>
						<view class="text-yysj">预约时间</view>
					</view>
					<view class=" shu-center-style" :class="tihuoType===1?'view-tihuo-select':'view-tihuo-unselect'" @click="checkFhType(1)">
						<view class="text-yyth">邮寄提货</view>
						<view class="text-yysj">填写收货信息</view>
					</view>
				</view>
				<view v-if="tihuoType===0">
					<view class="between-style big-hang">
						<view class="text-black">提货时间</view>
						<view class="between-style" @click="isShowDay30Pop=true">
							<view class="text-black" v-if="deliveryTime">{{deliveryTime}}</view>
							<view class="text-grey" v-else>请选择提货时间</view>
							<image class="image-extend-grey" src="/static/images/mine/extend-light-grey.png" style="margin-left: 2rpx;"></image>
						</view>
					</view>
					<view class="between-style" style="margin-top: 36rpx;">
						<view class="text-black">提货地址</view>
						<view class="text-yellow" @click="copyAddress">复制</view>
					</view>
					<view class="text-black" style="margin-top: 20rpx;">上海&nbsp;上海市&nbsp;黄浦区&nbsp;龙华东路818号海外滩金融A座1607室易品品科技有限公司</view>
					<view class="text-mzsj">汪航 15900988808</view>
				</view>
				<view v-if="tihuoType===1">
					<view class="view-yfzf">邮寄5个工作日内发货，邮费需到付自理哦～</view>
					<view class="between-style big-hang">
						<view class="text-black">收货地址</view>
						<view class="between-style" @click="isShowAddressPop=true">
							<view class="text-grey">{{address?'更改收货地址':'请选择收货地址'}}</view>
							<image class="image-extend-grey" src="/static/images/mine/extend-light-grey.png" style="margin-left: 2rpx;"></image>
						</view>
					</view>
					<view class="text-black" style="margin-top: 20rpx;">{{address?.province}}&nbsp;{{address?.city}}&nbsp;{{address?.district}}&nbsp;{{address?.detailAddress}}</view>
					<view class="text-mzsj">{{address?.receiverName}} {{address?.receiverPhone}}</view>
				</view>
			</view>
			<label class="label-tijiao center-style">提交</label>
		</view>
		<AddressPop v-if="isShowAddressPop" @close="isShowAddressPop=false" @updateAddress="updateAddress" />
		<day30Pop v-if="isShowDay30Pop" @close="isShowDay30Pop=false" @updateDay="updateDay" />
	</view>
</template>

<script setup>
	import { ref } from "vue";
	import { onLoad } from "@dcloudio/uni-app";
	import AddressPop from '@/components/addressPop/AddressPop.vue';
	import day30Pop from '@/components/day30Pop/day30Pop.vue';
	import { addressList } from '/api/trade/trade.js';
	const tihuoType = ref(0);
	const quantity = ref(0);
	const isShowAddressPop = ref(false);
	const isShowDay30Pop = ref(false);
	const address = ref(null);
	const deliveryTime = ref(null);

	const tagList = ref([{
			"id": 1,
			"productCategoryId": "dc2456b4c0c246eeadfa8161e394f95a",
			"productName": "龙/蛇贺岁纪念钞(八同号)",
			"consecutiveType": 1,
			"tagName": "通货散对",
			"sort": 1,
			"price": 2.0,
			"unit": "对",
			"deleted": 0,
			"quantity": 0,
			"remaining": 5,
			"imageUrl": "https://ypp-china-1325306284.cos.ap-shanghai.myqcloud.com/yph/common/loongSnake.jpg",
			"enabled": true
		},
		{
			"id": 2,
			"productCategoryId": "dc2456b4c0c246eeadfa8161e394f95a",
			"productName": "龙/蛇贺岁纪念钞(八同号)",
			"consecutiveType": 2,
			"tagName": "通货标十对",
			"sort": 1,
			"price": 2.0,
			"unit": "对",
			"deleted": 0,
			"quantity": 0,
			"remaining": 50,
			"imageUrl": "https://ypp-china-1325306284.cos.ap-shanghai.myqcloud.com/yph/common/loongSnake.jpg",
			"enabled": true
		}
	]);

	const copyAddress = () => {
		uni.setClipboardData({
			data: '汪航 15900988808 上海 黄浦区 龙华东路818号海外滩金融A座1607室易品品信息科技有限公司',
			success: function() {
				console.log('success');
			}
		});
	};
	const backClick = () => {
		uni.navigateBack({
			delta: 1
		})
	};
	const jumpDetail = () => {
		uni.navigateTo({
			url: '/pages/consignmentWarehouse/record/record'
		})
	};
	const clickAdd = (item) => {
		if (item.quantity >= item.remaining) {
			return
		}
		item.quantity++;
		item.ifSelect = true;
	};
	const clickSubtract = (item) => {
		if (item.quantity <= 0) {
			return
		} else {
			item.quantity--;
			if (item.quantity === 0) {
				item.ifSelect = false;
			}
		}
	};
	const checkFhType = (type) => {
		tihuoType.value = type;
	};
	const updateAddress = (item) => {
		address.value = item;
	};
	const updateDay = (datetimeVo) => {
		console.log("datetimeVo: " + JSON.stringify(datetimeVo));
		deliveryTime.value = datetimeVo;
	};

	const queryCacheCityAndProvinceHandle = async () => {
		const res = await addressList();
		if (res.data && res.data.length > 0) {
			res.data.forEach(p => {
				if (p.isDefault) {
					address.value = p;
				}
			})
		}
	};

	onLoad(() => {
		// queryCacheCityAndProvinceHandle();

	})
</script>

<style scoped lang="scss">
	.center-style {
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.shu-center-style {
		display: flex;
		flex-direction: column;
		align-items: center;
		padding-top: 16rpx;
	}

	.between-style {
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	.page-tihuo {
		width: 100vw;
		height: 100vh;
		display: flex;
		flex-direction: column;
		font-family: PingFangSC, PingFang SC;
		background: #F8F8F8;

		.view-head {
			width: 100vw;
			height: 206rpx;
			background: #FFFFFF;
			display: flex;
			justify-content: center;
			position: relative;

			.image-head {
				width: 48rpx;
				height: 48rpx;
				position: absolute;
				top: 118rpx;
				left: 16rpx;
			}

			.text-th {
				font-weight: 500;
				font-size: 34rpx;
				color: #2C2E3A;
				line-height: 34rpx;
				margin-top: 126rpx;
			}

			.text-jl {
				font-weight: 500;
				font-size: 30rpx;
				color: #2C2E3A;
				line-height: 30rpx;
				position: absolute;
				top: 130rpx;
				right: 28rpx;
			}
		}

		.view-body {
			width: 100vw;
			display: flex;
			flex-direction: column;
			flex: 1;
			overflow-y: auto;

			.card-box {
				background: #FFFFFF;
				border-radius: 12rpx;
				padding: 32rpx 20rpx 0;
				margin: 20rpx 28rpx 0;
				flex-grow: 0;
				flex-shrink: 0;

				::v-deep {
					.uni-input-placeholder {
						font-family: PingFangSC, PingFang SC;
						font-weight: 400;
						font-size: 28rpx;
						color: #ABABAB;
						line-height: 28rpx;
						text-align: right;
					}

					.uni-input-input {
						font-family: PingFangSC, PingFang SC;
						font-weight: 400;
						font-size: 28rpx;
						color: #2C2E3A;
						line-height: 28rpx;
						text-align: right;
					}
				}

				.name-h1 {
					font-weight: 600;
					font-size: 28rpx;
					color: #2C2E3A;
					line-height: 28rpx;
				}

				.image-cp {
					width: 114rpx;
					height: 114rpx;
					margin-right: 16rpx;
					border-radius: 12rpx;
					// border: 1rpx solid;
				}

				.text-8th {
					font-weight: 600;
					font-size: 30rpx;
					color: #2C2E3A;
					line-height: 30rpx;
				}

				.text-zsl {
					font-weight: 400;
					font-size: 26rpx;
					color: #656565;
					line-height: 26rpx;
					margin-top: 24rpx;
				}

				.little-hang {
					height: 100rpx;
					border-bottom: 1rpx solid #F3F3F3;
				}

				.big-hang {
					height: 110rpx;
					border-bottom: 1rpx solid #F3F3F3;
				}

				.text-black {
					font-weight: 400;
					font-size: 28rpx;
					color: #2C2E3A;
					line-height: 28rpx;
				}

				.text-mzsj {
					font-weight: 400;
					font-size: 28rpx;
					color: #656565;
					line-height: 28rpx;
					margin-top: 20rpx;
				}

				.text-yellow {
					font-weight: 400;
					font-size: 28rpx;
					color: #BF7D2B;
					line-height: 28rpx;
				}

				.text-grey {
					font-weight: 400;
					font-size: 28rpx;
					color: #ABABAB;
					line-height: 28rpx;
				}

				.text-little-grey {
					font-weight: 400;
					font-size: 22rpx;
					color: #ABABAB;
					line-height: 22rpx;
				}

				.image-extend-grey {
					width: 16rpx;
					height: 24rpx;
				}

				.view-tihuo-select {
					width: 316rpx;
					height: 100rpx;
					background: url('/static/images/consignmentWarehouse/tihuo-select.png');
					background-size: contain;
					background-repeat: no-repeat;
				}

				.view-tihuo-unselect {
					width: 316rpx;
					height: 86rpx;
					background: linear-gradient(180deg, #FBF2E7 0%, #FEF2E9 100%);
					border-radius: 12rpx;
					padding-bottom: 14rpx;
				}

				.view-bq {
					padding: 16rpx 20rpx;
					background: #FFF0DC;
					border-radius: 12rpx;
					font-weight: 400;
					font-size: 26rpx;
					color: #BF7D2B;
					line-height: 26rpx;
				}

				.view-bq-no {
					padding: 16rpx 20rpx;
					background: #F8F8F8;
					border-radius: 12rpx;
					font-weight: 400;
					font-size: 26rpx;
					color: #2C2E3A;
					line-height: 26rpx;
				}

				.text-sy {
					font-weight: 400;
					font-size: 24rpx;
					color: #BF7D2B;
					line-height: 24rpx;
					margin-left: 8rpx;
				}

				.view-shu-add {
					display: flex;
					align-items: center;
					justify-content: space-between;
					width: 214rpx;
					height: 60rpx;
					background: #F8F8F8;
					border-radius: 12rpx;
					padding: 0 8rpx;
					font-weight: 600;
					font-size: 28rpx;
					color: #2C2E3A;
					line-height: 28rpx;

					image {
						width: 40rpx;
						height: 40rpx;
					}
				}

				.text-yyth {
					font-weight: 600;
					font-size: 26rpx;
					color: #5A321C;
					line-height: 26rpx;
				}

				.text-yysj {
					font-weight: 400;
					font-size: 22rpx;
					color: #B6802B;
					line-height: 22rpx;
					margin-top: 8rpx;
				}

				.view-yfzf {
					background: #FFF0DC;
					border-radius: 8rpx;
					padding: 20rpx;
					font-weight: 400;
					font-size: 26rpx;
					color: #BF7D2B;
					line-height: 26rpx;
					margin-top: 16rpx;
				}
			}



			.label-tijiao {
				width: 694rpx;
				height: 104rpx;
				background: #FFC400;
				border-radius: 52rpx;
				font-weight: 600;
				font-size: 34rpx;
				color: #FFFFFF;
				line-height: 34rpx;
				margin: 60rpx auto 38rpx;
				flex-grow: 0;
				flex-shrink: 0;
			}

		}

	}
</style>