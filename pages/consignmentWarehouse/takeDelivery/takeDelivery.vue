<template>
	<view class="page-tihuo">
		<view class="view-head">
			<image @click="backClick" class="image-head" src="/static/images/head/back_image.png" />
			<view class="text-th">提货</view>
		</view>
		<view class="view-body">
			<view class="card-box">
				<view class="name-h1">添加提货商品</view>
				<!-- <view style="display: flex; margin-top: 28rpx; margin-bottom: 32rpx;">
					<image class="image-cp" :src="dataObj?.imageUrl" mode="aspectFit" />
					<view>
						<view class="text-8th">{{dataObj?.productName}}</view>
					</view>
				</view> -->
				<view class="view-rate">
					<view class="view-rate-big">
						<view class="label-common-big-box" @click="getElementAttributes(index)" v-for="(item, index) in bigCategoryList" :key="index">
							<label class="label-common-big" :class="oneIndex === index ? 'label-rate-selected' : 'label-rate'">{{ item.category }}</label>
							<image v-if="oneIndex === index" class="image-select" src="/static/images/warehouse/addWarehouse/select.png"></image>
						</view>
					</view>
					<view class="view-rate-little" v-if="littleCategoryList.length>0">
						<label class="label-common" :class="secondIndex === index ? 'label-rate-little-selected' : 'label-rate-little'" @click="clickRate2(index,item.productName)" v-for="(item, index) in littleCategoryList" :key="index">
							{{ item.productName }}
						</label>
					</view>
				</view>
			</view>
			<view class="card-box" style="padding-bottom: 38rpx;">
				<view class="name-h1">添加参数</view>
				<view class="between-style little-hang">
					<view class="between-style">
						<view class="text-black">单位</view>
					</view>
					<view class="text-grey">{{dataObj?.unit}}</view>
				</view>
				<view class="between-style" style="margin-top: 34rpx;">
					<view class="text-black">标签/数量</view>
				</view>
				<view class="big-hang" v-for="(item,index) in consignDTOList">
					<view class="between-style" style="margin-top: 22rpx;">
						<view class="center-style" :class="item.ifSelect?'view-bq':'view-bq-no'">{{item.tagName}}</view>
						<view class="view-shu-add">
							<image :src="`/static/images/consignmentWarehouse/subtract${item.quantity==0?'-none':''}.png`" @click="clickSubtract(item)"></image>
							<view>{{item.quantity}}</view>
							<image :src="`/static/images/consignmentWarehouse/add${item.quantity>=item.count?'-none':''}.png`" @click="clickAdd(item)"></image>
						</view>
					</view>
					<view class="text-sy">剩余:{{item.count}}</view>
				</view>
			</view>
			<view class="card-box" style="padding-bottom: 32rpx;">
				<view class="name-h1">选择提货方式</view>
				<view style="margin-top: 24rpx; display: flex; justify-content: space-between;">
					<view class=" shu-center-style" :class="tihuoType===1?'view-tihuo-select':'view-tihuo-unselect'" @click="checkFhType(1)">
						<view class="text-yyth">预约现场提货</view>
						<view class="text-yysj">预约时间</view>
					</view>
					<view class=" shu-center-style" :class="tihuoType===2?'view-tihuo-select':'view-tihuo-unselect'" @click="checkFhType(2)">
						<view class="text-yyth">邮寄提货</view>
						<view class="text-yysj">填写收货信息</view>
					</view>
				</view>
				<view v-if="tihuoType===1">
					<view class="between-style big-hang">
						<view class="text-black">提货时间</view>
						<view class="between-style" @click="isShowDay30Pop=true">
							<view class="text-black" v-if="deliveryTime">{{deliveryDate+' '+deliveryTime}}</view>
							<view class="text-grey" v-else>请选择提货时间</view>
							<image class="image-extend-grey" src="/static/images/mine/extend-light-grey.png" style="margin-left: 2rpx;"></image>
						</view>
					</view>
					<view class="between-style" style="margin-top: 36rpx;">
						<view class="text-black">提货地址</view>
						<view class="text-yellow" @click="copyAddress">复制</view>
					</view>
					<view class="text-black" style="margin-top: 20rpx;">上海&nbsp;上海市&nbsp;黄浦区&nbsp;龙华东路818号海外滩金融A座1607室易品品科技有限公司</view>
					<view class="text-mzsj">汪雨 15900988808</view>
				</view>
				<view v-if="tihuoType===2">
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
			<label class="label-tijiao center-style" @click="clickSubmit">提交</label>
		</view>
		<AddressPop v-if="isShowAddressPop" @close="isShowAddressPop=false" @updateAddress="updateAddress" />
		<day30Pop v-if="isShowDay30Pop" @close="isShowDay30Pop=false" :pickupSpanList="pickupSpanList" @updateDay="updateDay" />
	</view>
</template>

<script setup>
	import { ref } from "vue";
	import { onLoad } from "@dcloudio/uni-app";
	import AddressPop from '@/components/addressPop/AddressPop.vue';
	import day30Pop from '@/components/day30Pop/day30Pop.vue';
	import { addressList } from '/api/trade/trade.js';
	import { toPickup, pickup, pickupComplete, getConsignCategory } from '@/api/publish/publish.js';

	const tihuoType = ref(1);
	const quantity = ref(0);
	const isShowAddressPop = ref(false);
	const isShowDay30Pop = ref(false);
	const address = ref(null);
	const deliveryDate = ref(null);
	const deliveryTime = ref(null);

	const productName = ref('');
	const dataObj = ref({});
	const pickupSpanList = ref([]);
	const consignDTOList = ref([]);

	const ifDou = ref(false);

	const copyAddress = () => {
		uni.setClipboardData({
			data: '汪雨 15900988808 上海 黄浦区 龙华东路818号海外滩金融A座1607室易品品信息科技有限公司',
			success: function() {
				console.log('success');
			}
		});
	};
	const backClick = () => {
		uni.navigateBack({ delta: 1 })
	};

	const bigCategoryList = ref([]);
	const littleCategoryList = ref([]);
	const oneIndex = ref(null);
	const secondIndex = ref(null);
	const getElementAttributes = (index) => {
		if (oneIndex.value == index) return
		oneIndex.value = index;
		secondIndex.value = null;
		littleCategoryList.value = bigCategoryList.value[index].consignContentDTOList || [];
	};

	const clickRate2 = async (index, name) => {
		if (secondIndex.value == index) return
		secondIndex.value = index;
		productName.value = name;

		try {
			uni.showLoading({ title: '加载中...' });
			const pickupRes = await toPickup({ productName: productName.value });
			if (pickupRes.data && pickupRes.data.consignDTOList) {
				pickupRes.data.consignDTOList.forEach(p => {
					p.quantity = 0;
				})
			}
			dataObj.value = pickupRes.data;
			pickupSpanList.value = dataObj.value.pickupSpanList;
			consignDTOList.value = dataObj.value.consignDTOList;

		} catch (error) {
			console.error("加载分类数据失败:", error);
		} finally {
			uni.hideLoading();
		}
	};
	const dealCsh = async () => {
		try {
			uni.showLoading({ title: '加载中...' });
			const categoryRes = await getConsignCategory();
			bigCategoryList.value = categoryRes.data;

			for (let i = 0; i < bigCategoryList.value.length; i++) {
				let element = bigCategoryList.value[i];
				let consignContentDTOList = element.consignContentDTOList;
				for (let j = 0; j < consignContentDTOList.length; j++) {
					let element2 = consignContentDTOList[j];
					if (element2.selectTag) {
						oneIndex.value = i;
						secondIndex.value = j;
						littleCategoryList.value = consignContentDTOList || [];
						productName.value = element2.productName;
					}
				}
			}

			const pickupRes = await toPickup({ productName: productName.value });
			if (pickupRes.data && pickupRes.data.consignDTOList) {
				pickupRes.data.consignDTOList.forEach(p => {
					p.quantity = 0;
				})
			}
			dataObj.value = pickupRes.data;
			pickupSpanList.value = dataObj.value.pickupSpanList;
			consignDTOList.value = dataObj.value.consignDTOList;

		} catch (error) {
			console.error("加载分类数据失败:", error);
		} finally {
			uni.hideLoading();
		}
	};


	const clickAdd = (item) => {
		if (item.quantity >= item.count) {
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
		deliveryDate.value = datetimeVo.dateStr;
		deliveryTime.value = datetimeVo.timeStr;
	};

	const clickSubmit = async () => {
		try {
			if (ifDou.value) return
			ifDou.value = true;
			uni.showLoading({});

			const hasSelectedItem = consignDTOList.value && consignDTOList.value.some(item => item.ifSelect);
			if (!hasSelectedItem) {
				uni.showToast({ icon: 'none', title: '请至少选择一个商品标签' });
				return;
			}

			if (tihuoType.value == 1 && !deliveryTime.value) {
				uni.showToast({ icon: 'none', title: '请选择日期时间' })
				return
			}
			if (tihuoType.value == 2 && !address.value) {
				uni.showToast({ icon: 'none', title: '请选择收货地址' })
				return
			}

			const bodyData = {
				productCategoryId: dataObj.value.productCategoryId,
				productName: dataObj.value.productName,
				unit: dataObj.value.unit,
				pickupMethod: tihuoType.value,
				consignDTOList: []
			}

			consignDTOList.value.forEach(p => {
				if (p.ifSelect) {
					bodyData.consignDTOList.push({ consignCategoryId: p.consignCategoryId, count: p.quantity });
				}
			})

			if (tihuoType.value == 1) {
				bodyData.pickupDate = deliveryDate.value;
				bodyData.pickupSpanName = deliveryTime.value;
			}
			if (tihuoType.value == 2) {
				bodyData.userAddressId = address.value.id;
			}

			const resBack = await pickup(bodyData);
			if (resBack.code == 200) {
				uni.redirectTo({
					url: '/pages/consignmentWarehouse/successPage/successPage?jumpType=7'
				})
			}
		} catch (error) {
			console.log("error: " + JSON.stringify(error));
		} finally {
			ifDou.value = false;
			uni.hideLoading();
		}
	}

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

	onLoad((options) => {
		queryCacheCityAndProvinceHandle();
		dealCsh();

	});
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
					margin-top: 8rpx;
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

				.view-rate {
					width: 100%;
					font-family: PingFangSC, PingFang SC;
					font-weight: 400;
					font-size: 26rpx;
					line-height: 26rpx;
					margin-top: 22rpx;
					margin-bottom: 32rpx;

					.view-rate-big {
						width: 100%;
						display: flex;
						flex-direction: row;
						overflow-x: scroll;

						.label-common-big-box {
							display: flex;
							flex-direction: column;
							align-items: center;
							margin-right: 20rpx;
							flex-grow: 0;
							flex-shrink: 0;

							.label-common-big {
								padding: 12rpx 28rpx;
								height: 50rpx;
								border-radius: 12rpx;
								display: flex;
								align-items: center;
								justify-content: center;
								flex-wrap: nowrap;
								flex-shrink: 0
							}

							.label-rate {
								background: #F8F8F8;
								color: #2C2E3A;
							}


							.label-rate-selected {
								background: #FDF1DE;
								color: #B6802B;
							}

							.image-select {
								display: block;
								width: 38rpx;
								height: 16rpx;
								margin-top: 10rpx;
							}
						}
					}

					.view-rate-little {
						height: 110rpx;
						width: 100%;
						background: #F8F8F8;
						display: flex;
						flex-direction: row;
						align-items: center;
						overflow-x: scroll;
						border-radius: 12rpx;

						.label-common {
							height: 50rpx;
							padding: 12rpx 28rpx;
							margin-left: 10rpx;
							margin-right: 10rpx;
							border-radius: 12rpx;
							display: flex;
							align-items: center;
							justify-content: center;
							flex-wrap: nowrap;
							white-space: nowrap;
						}

						.label-rate-little {
							background: #FFFFFF;
							color: #2C2E3A;
						}

						.label-rate-little-selected {
							background: #FDF1DE;
							color: #B6802B;
						}
					}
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