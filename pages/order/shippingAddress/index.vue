<template>
	<view class="container">
		<view class="view-header">
			<image @click="clickBack" class="back-button" src="/static/images/head/back_image.png"></image>
			<text class="title-text">收货地址</text>
			<image class="image-jia" src="/static/images/order/yellow_blod_jia.png"></image>
			<text class="text-xzdz" @click="openPopAddress">新增地址</text>
		</view>
		<view class="view-body">
			<view class="view-dizhi-box" :class="item.isDefault?'view-dizhi-box-yellow':'view-dizhi-box-white'" v-for="(item,index) in addresssList" :key="index">
				<view class="view-moren" v-if="item.isDefault">默认</view>
				<view class="view-zhanwei" v-if="item.isDefault"></view>
				<view class="view-dizhi">
					<image class="image-dizhi" src="/static/images/order/address.png"></image>
					{{item.province}}{{item.city}}{{item.district}}{{item.detailAddress}}
				</view>
				<view class="view-ope">
					<text class="text-nicheng">{{item.receiverName}} {{item.receiverPhone}}</text>
					<image class="image-edit" @click="openUpdatePopAddress(item)" src="/static/images/head/brown_edit.png"></image>
					<text class="text-bianji" @click="openUpdatePopAddress(item)">编辑</text>
					<image class="image-shanchu" @click="clickOpenSc(item.id)" src="/static/images/head/brown_delete.png"></image>
					<text class="text-shanchu" @click="clickOpenSc(item.id)">删除</text>
				</view>
			</view>

		</view>
		<view>
			<uni-popup ref="popAddDizhi" type="bottom" :safeArea="false">
				<view class="view-pop-address" :style="{ marginBottom: marginBottomChange + 'px' }">
					<view class="view-pop-head">
						<text class="text-tjshdz">添加收货地址</text>
						<image class="image-close" src="/static/images/head/close_grey.png" @click="clickCloseUpdate"></image>
					</view>

					<view class="view-input-box">
						<view class="view-little-input-box">
							<text class="text-xing">*</text>
							<text class="text-zdm">收货人姓名</text>
						</view>
						<view class="view-little-input-box">
							<input placeholder="请输入姓名" :adjust-position="false" type="nickname" maxlength="8" placeholder-style="color: #ABABAB;" class="text-zhi" v-model="addressVo.receiverName" />
						</view>
					</view>

					<view class="view-input-box">
						<view class="view-little-input-box">
							<text class="text-xing">*</text>
							<text class="text-zdm">手机号</text>
						</view>
						<view class="view-little-input-box">
							<input placeholder="输入手机号" :adjust-position="false" type="number" maxlength="11" placeholder-style="color: #ABABAB;" class="text-zhi" v-model="addressVo.receiverPhone" />
						</view>
					</view>

					<view class="view-input-box" @click="clickAreaOpen">
						<view class="view-little-input-box">
							<text class="text-xing">*</text>
							<text class="text-zdm">所在地区</text>
						</view>
						<view class="view-little-input-box">
							<text v-if="areaAll" class="text-zdy">{{areaAll}}</text>
							<text v-else class="text-zhi" style="color: #ABABAB;">选择地区</text>
							<image class="image-shuru" src="/static/images/user/enter.png" />
						</view>
					</view>

					<view class="view-input-box">
						<view class="view-little-input-box">
							<text class="text-xing">*</text>
							<text class="text-zdm">详细地址</text>
						</view>
						<view class="view-little-input-box">
							<input placeholder="请输入详细地址" :adjust-position="false" type="nickname" placeholder-style="color: #ABABAB;" class="text-zhi" v-model="addressVo.detailAddress" />
						</view>
					</view>
					<view class="view-input-box">
						<view class="view-little-input-box" @click="clickSelect" style="padding-left: 10rpx;">
							<text class="text-zdm">设为默认地址</text>
							<image class="image-select" v-if="addressVo.isDefault" src="/static/components/numberDiscuss/selected.png"></image>
							<image class="image-select" v-else src="/static/components/numberDiscuss/unselected.png"></image>
						</view>
					</view>
					<label class="lable-bc" @click="clickBc">保存</label>
				</view>
			</uni-popup>
			<AreaSelect v-if="areaSelectPop" @close="closeAreaSelectPop" @optionSelected="handleOptionSelected" :shengCode="shengCode" :shiCode="shiCode" :quCode="quCode">
			</AreaSelect>
		</view>

		<view>
			<uni-popup ref="popupDelete" type="center">
				<view class="view-popup-sc">
					<view class="view-tishi-kuang">确定要删除这个地址吗？</view>
					<view class="view-qx" @click="clickCloseSc">取消</view>
					<view class="view-qd" @click="clickDelete">确定</view>
				</view>
			</uni-popup>
		</view>
	</view>
</template>

<script setup>
	import { ref } from 'vue';
	import AreaSelect from '@/components/areaSelect/AreaSelect.vue';
	import { saveAddress, addressList, deleteAddress } from '/api/trade/trade.js';
	import { onLoad, onUnload } from "@dcloudio/uni-app";
	const addressVo = ref({
		"id": null,
		"receiverName": '',
		"receiverPhone": '',
		"province": '',
		"city": '',
		"district": '',
		"provinceCode": '',
		"cityCode": '',
		"districtCode": '',
		"detailAddress": '',
		"zipCode": '',
		"isDefault": false
	})
	const addresssList = ref([]);
	const areaAll = ref('');
	const areaSelectPop = ref(false);
	const shengCode = ref(null);
	const shiCode = ref(null);
	const quCode = ref(null);
	const shengName = ref(null);
	const shiName = ref(null);
	const quName = ref(null);
	const popAddDizhi = ref(null);
	const popupDelete = ref(null);

	const deleteId = ref('');

	const marginBottomChange = ref(0);
	const keyboardListener = ref((res) => {
		console.log(JSON.stringify(res));
	});

	const closeAreaSelectPop = () => {
		areaSelectPop.value = false;
	};
	const clickAreaOpen = () => {
		areaSelectPop.value = true;
	};
	const clickBack = () => {
		uni.navigateBack({
			delta: 1
		});
	};
	const clickMoren = () => {

	};
	const openPopAddress = () => {
		addressVo.value.id = null;
		addressVo.value.receiverName = '';
		addressVo.value.receiverPhone = '';
		addressVo.value.province = '';
		addressVo.value.city = '';
		addressVo.value.district = '';
		addressVo.value.provinceCode = '';
		addressVo.value.cityCode = '';
		addressVo.value.districtCode = '';
		addressVo.value.detailAddress = '';
		addressVo.value.zipCode = '';
		addressVo.value.isDefault = false;

		areaAll.value = null;
		shengCode.value = null;
		shiCode.value = null;
		quCode.value = null;
		shengName.value = null;
		shiName.value = null;
		quName.value = null;
		popAddDizhi.value.open();
	};
	const openUpdatePopAddress = (newAddress) => {
		addressVo.value.id = newAddress.id;
		addressVo.value.receiverName = newAddress.receiverName || '';
		addressVo.value.receiverPhone = newAddress.receiverPhone || '';
		addressVo.value.province = newAddress.province || '';
		addressVo.value.city = newAddress.city || '';
		addressVo.value.district = newAddress.district || '';
		addressVo.value.provinceCode = newAddress.provinceCode || '';
		addressVo.value.cityCode = newAddress.cityCode || '';
		addressVo.value.districtCode = newAddress.districtCode || '';
		addressVo.value.detailAddress = newAddress.detailAddress || '';
		addressVo.value.zipCode = newAddress.zipCode || '';
		addressVo.value.isDefault = newAddress.isDefault !== undefined ? newAddress.isDefault : false;

		areaAll.value = addressVo.value.province + ',' + addressVo.value.city + ',' + addressVo.value.district;
		shengCode.value = addressVo.value.provinceCode;
		shiCode.value = addressVo.value.cityCode;
		quCode.value = addressVo.value.districtCode;
		shengName.value = addressVo.value.province;
		shiName.value = addressVo.value.city;
		quName.value = addressVo.value.district;
		popAddDizhi.value.open();
	};
	// 处理选项选择
	const handleOptionSelected = (obj) => {
		areaAll.value = obj.areaAll;
		shengCode.value = obj.shengCode;
		shiCode.value = obj.shiCode;
		quCode.value = obj.quCode;
		shengName.value = obj.shengName;
		shiName.value = obj.shiName;
		quName.value = obj.quName;
		// console.log(obj.provinceCode)

		addressVo.value.provinceCode = shengCode.value;
		addressVo.value.cityCode = shiCode.value;
		addressVo.value.districtCode = quCode.value;
		addressVo.value.province = shengName.value;
		addressVo.value.city = shiName.value;
		addressVo.value.district = quName.value;


		// console.log('obj:' + JSON.stringify(obj))
		// console.log('赋值后:' + JSON.stringify(addressVo.value))
	};

	const clickSelect = () => {
		addressVo.value.isDefault = !addressVo.value.isDefault;
	};
	const clickBc = () => {
		// console.log('addressVo.value:' + JSON.stringify(addressVo.value))
		saveAddress(addressVo.value).then(res => {
			// console.log('res:' + JSON.stringify(res))
			addressList().then(res => {
				// console.log(JSON.stringify(res))
				addresssList.value = res.data;
			})
			popAddDizhi.value.close();
		})
	};
	const clickDelete = () => {
		deleteAddress(deleteId.value).then(res => {
			// console.log(JSON.stringify(res))
			addressList().then(res => {
				// console.log(JSON.stringify(res))
				addresssList.value = res.data;
			})
			popAddDizhi.value.close();
		})
	};
	const clickOpenSc = (id) => {
		deleteId.value = id;
		popupDelete.value.open();
	};
	const clickCloseSc = (id) => {
		popupDelete.value.close();
	};
	const clickCloseUpdate = () => {
		popAddDizhi.value.close();
	};
	const clickJumpName = () => {

	};
	onLoad(() => {
		addressList().then(res => {
			addresssList.value = res.data;
		});
		uni.onKeyboardHeightChange((res) => {
			console.log(JSON.stringify(res));
			let height = res.height;
			if (height > 0) {
				marginBottomChange.value = height - 30;
			} else {
				marginBottomChange.value = height;
			}
		});
	})
	onUnload(() => {
		uni.offKeyboardHeightChange((res) => {
			console.log(JSON.stringify(res));
			marginBottomChange.value = res.height;
		});
	})
</script>

<style scoped lang="scss">
	.container {
		width: 750rpx;
		height: 100vh;
		background: #FFFFFF;
		display: flex;
		flex-direction: column;
		font-family: PingFangSC, PingFang SC;

		.view-header {
			width: 750rpx;
			height: 206rpx;
			padding-top: 80rpx;
			background: #FFFFFF;
			display: flex;
			flex-direction: row;
			align-items: center;
			border-bottom: 2rpx solid #F3F3F3;

			.back-button {
				width: 48rpx;
				height: 48rpx;
				margin-left: 16rpx;
			}

			.title-text {
				font-weight: 500;
				font-size: 34rpx;
				color: #2C2E3B;
				line-height: 34rpx;
				margin-left: 244rpx;
			}

			.image-jia {
				width: 24rpx;
				height: 24rpx;
				margin-left: 100rpx;
			}

			.text-xzdz {
				font-weight: 500;
				font-size: 34rpx;
				color: #FFC400;
				line-height: 34rpx;
				margin-left: 8rpx;
			}

		}

		.view-body {
			flex: 1;
			display: flex;
			flex-direction: column;
			align-items: center;
			overflow-y: scroll;
			background: #F8F8F8;

			.view-dizhi-box-yellow {
				background: #FFFDF7;
				// flex: 0 0 224rpx;
			}

			.view-dizhi-box-white {
				background: #FFFFFF;
				// flex: 0 0 196rpx;
			}

			.view-dizhi-box {
				width: 694rpx;
				// height: 196rpx;
				margin-top: 32rpx;
				padding: 20rpx;
				// border: 1rpx solid;
				border-radius: 12rpx;
				position: relative;

				.view-moren {
					width: 96rpx;
					height: 48rpx;
					background: #FFC400;
					border-radius: 12rpx 0rpx 12rpx 0rpx;
					display: flex;
					align-items: center;
					justify-content: center;
					font-weight: 600;
					font-size: 28rpx;
					color: #FFFFFF;
					line-height: 28rpx;
					// margin-bottom: 10rpx;
					position: absolute;
					left: 0rpx;
					top: 0rpx;
				}

				.view-zhanwei {
					height: 40rpx;
				}

				.view-dizhi {
					font-weight: 600;
					font-size: 32rpx;
					color: #2C2E3A;
					line-height: 32rpx;
					display: flex;
					align-items: flex-start;
					flex-direction: row;

					.image-dizhi {
						flex: 0 0 30rpx;
						height: 32rpx;
						padding-right: 6rpx;
						vertical-align: top;
					}
				}

				.view-ope {
					display: flex;
					align-items: center;
					margin-top: 22rpx;
					// padding-left: 20rpx;
					// padding-right: 20rpx;
					position: relative;

					.text-nicheng {
						font-weight: 400;
						font-size: 28rpx;
						color: #ABABAB;
						line-height: 28rpx;
					}

					.image-edit {
						width: 28rpx;
						height: 28rpx;
						position: absolute;
						right: 180rpx;
					}

					.text-bianji {
						font-weight: 400;
						font-size: 26rpx;
						color: #BF7D2B;
						line-height: 26rpx;
						position: absolute;
						right: 120rpx;
					}

					.image-shanchu {
						width: 22rpx;
						height: 30rpx;
						position: absolute;
						right: 60rpx;
					}

					.text-shanchu {
						font-weight: 400;
						font-size: 26rpx;
						color: #BF7D2B;
						line-height: 26rpx;
						position: absolute;
						right: 0rpx;
					}
				}

			}

		}

		.view-pop-address {
			width: 750rpx;
			height: 850rpx;
			background: #FFFFFF;
			border-radius: 20rpx 20rpx 0rpx 0rpx;
			display: flex;
			flex-direction: column;

			.view-pop-head {
				width: 750rpx;
				height: 82rpx;
				// border: 1rpx solid;
				display: flex;
				flex-direction: row;
				align-items: center;

				.text-tjshdz {
					font-weight: 600;
					font-size: 28rpx;
					color: #656565;
					line-height: 28rpx;
					margin-left: 292rpx;
				}

				.image-close {
					width: 34rpx;
					height: 34rpx;
					margin-left: 230rpx;
				}
			}

			.view-input-box {
				width: 694rpx;
				height: 112rpx;
				margin-left: 28rpx;
				border-bottom: 2rpx solid #F3F3F3;
				display: flex;
				justify-content: space-between;

				.view-little-input-box {
					display: flex;
					flex-direction: row;
					align-items: center;
					height: 112rpx;
					// border: 1rpx solid;

					.text-xing {
						font-weight: 400;
						font-size: 30rpx;
						color: #FF0039;
						line-height: 30rpx;
					}

					.text-zdm {
						font-weight: 400;
						font-size: 30rpx;
						color: #2C2E3B;
						line-height: 30rpx;
						margin-left: 2rpx;
					}

					.text-zhi {
						font-weight: 400;
						font-size: 28rpx;
						line-height: 28rpx;
						text-align: right;
						color: #2C2E3A;
						// border: 1rpx solid;
					}



					.text-zdy {
						font-weight: 400;
						font-size: 28rpx;
						line-height: 28rpx;
						text-align: right;
						max-width: 300rpx;
					}

					.image-shuru {
						width: 16rpx;
						height: 24rpx;
						margin-left: 6rpx;
					}

					.text-xuanze {
						border-radius: 12rpx;
						font-weight: 400;
						font-size: 26rpx;
						line-height: 26rpx;
						display: flex;
						justify-content: center;
						align-items: center;
						padding: 12rpx 14rpx;
						margin-left: 24rpx;
					}

					.text-xuanze-selected {
						background: #FFF0DC;
						color: #B6802B;
					}

					.text-xuanze-unselected {
						background: #F8F8F8;
						color: #2C2E3B;
					}

					.image-select {
						width: 35rpx;
						height: 35rpx;
						margin-left: 10rpx;
						display: block;
					}


				}
			}

			.lable-bc {
				display: flex;
				align-items: center;
				justify-content: center;
				width: 694rpx;
				height: 90rpx;
				background: #FFC400;
				border-radius: 42rpx;
				font-family: PingFangSC, PingFang SC;
				font-weight: 600;
				font-size: 32rpx;
				color: #FFFFFF;
				line-height: 32rpx;
				margin-left: 28rpx;
				margin-top: 50rpx;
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
	}
</style>