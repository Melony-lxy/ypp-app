<template>
	<view class="container-excel">

		<view class="view-head">
			<image @click="clickBack" class="back-button" src="/static/images/head/back_white_image.png"></image>
			<view class="text-1">批量导入配号数据{{lineCount}}行</view>
		</view>

		<view class="view-lie-real">
			<view class="view-bg" style="background: #F8F8F8;position: sticky;top:0;font-weight: 400;font-size: 24rpx;color: #ABABAB;line-height: 24rpx;">
				<view class="view-flex">行号</view>
				<view class="view-flex">龙钞/蛇钞</view>
				<view class="view-flex">起始号</view>
				<view class="view-flex">数量</view>
				<view class="view-flex">购买价格(可不填)</view>
			</view>
			<view class="view-bg" :style="{ background: index % 2 === 0 ? '#FFFFFF' : '#FFFBE9' }" v-for="(item, index) in templateDataList" :key="index">
				<view class="view-flex">{{ index + 1 }}</view>
				<view class="view-flex">{{item.productName}}</view>
				<view class="view-flex">{{item.startNo}}</view>
				<view class="view-flex">{{item.count}}</view>
				<view class="view-flex"></view>
			</view>
		</view>
		<view class="view-bottom">
			<label class="button-white" @click="clickClear">清除内容</label>
			<label class="button-yellow" @click="clickUpload">上传</label>
		</view>


		<view>
			<uni-popup ref="popupImport" type="center">
				<view class="view-popup-sc">
					<view class="view-delete-title">提示</view>
					<view class="view-tishi-kuang">确定导入该数据吗</view>
					<view class="view-qx" @click="clickCancleImport">取消</view>
					<view class="view-qd" @click="clickQuedingImport">确定</view>
				</view>
			</uni-popup>
		</view>
		<view>
			<uni-popup ref="popupClear" type="center">
				<view class="view-popup-sc">
					<view class="view-delete-title">提示</view>
					<view class="view-tishi-kuang">清除数据后数据将不会保存，您确定要清除表格内容吗？</view>
					<view class="view-qx" @click="clickCancleClear">取消</view>
					<view class="view-qd" @click="clickQuedingClear">确定</view>
				</view>
			</uni-popup>
		</view>
	</view>
</template>
<script setup>
	import { ref } from 'vue';
	import { onLoad } from "@dcloudio/uni-app";
	import { uploadDraft } from '@/api/information/publish.js';

	const draftId = ref('');
	const lineCount = ref(0);
	const templateDataList = ref([]);

	const popupImport = ref(null);
	const popupClear = ref(null);

	const clickBack = () => {
		uni.navigateBack({
			delta: 1
		});
	};
	const clickClear = () => {
		popupClear.value.open();
	};
	const clickQuedingClear = () => {
		uni.navigateBack({
			delta: 1
		});
	};
	const clickCancleClear = () => {
		popupClear.value.close();
	};


	const clickUpload = () => {
		popupImport.value.open();
	};
	const clickCancleImport = () => {
		popupImport.value.close();
	};
	const clickQuedingImport = () => {
		popupImport.value.close();
		// 显示加载提示
		uni.showLoading({
			title: '正在导入...',
			mask: true // 显示透明蒙层，防止触摸穿透
		});

		uploadDraft({ draftId: draftId.value })
			.then(res => {
				// console.log("res: " + JSON.stringify(res));
				if (res.code == 200) {
					// uni.reLaunch({
					// 	url: '/pages/warehouse/myWarehouse/index?msg=' + res.data
					// });
					uni.navigateBack({
						delta: 2
					});
					const obj = {
						msg: res.data
					};
					uni.$emit('reloadMyWarehouse', obj);
				}
			})
			.catch(err => {
				// 发生错误时隐藏加载提示
				uni.hideLoading();

				uni.showToast({
					title: '导入失败，请重试',
					icon: 'none'
				});
			})
			.finally(() => {
				// 确保加载提示被关闭
				uni.hideLoading();
			});
	};


	onLoad((options) => {
		let obj = JSON.parse(decodeURIComponent(options.objStr));

		// let obj = {
		// 	"message": "上传成功",
		// 	"draftId": "02491310-1698-4d21-bfd8-c52eb56f5ddd",
		// 	"templateData": [
		// 		{ "productName": "龙钞", "startNo": "J000000001", "count": 50 },
		// 		{ "productName": "龙钞", "startNo": "J010000001", "count": 50 },
		// 		{ "productName": "龙钞", "startNo": "J020000001", "count": 50 },
		// 		{ "productName": "龙钞", "startNo": "J030000001", "count": 50 },
		// 		{ "productName": "龙钞", "startNo": "J040000001", "count": 50 },
		// 		{ "productName": "龙钞", "startNo": "J050000001", "count": 50 },
		// 		{ "productName": "龙钞", "startNo": "J060000001", "count": 50 },
		// 		{ "productName": "蛇钞", "startNo": "J000000001", "count": 50 },
		// 		{ "productName": "蛇钞", "startNo": "J010000001", "count": 50 },
		// 		{ "productName": "蛇钞", "startNo": "J020000001", "count": 50 },
		// 		{ "productName": "蛇钞", "startNo": "J030000001", "count": 50 },
		// 		{ "productName": "蛇钞", "startNo": "J040000001", "count": 50 },
		// 		{ "productName": "蛇钞", "startNo": "J050000001", "count": 50 },
		// 		{ "productName": "蛇钞", "startNo": "J060000001", "count": 50 }
		// 	]
		// }
		// console.log(JSON.stringify(obj))

		draftId.value = obj.draftId;
		templateDataList.value = obj.templateData || [];
		lineCount.value = templateDataList.value.length;
	})
</script>
<style lang="scss" scoped>
	.container-excel {
		width: 750rpx;
		height: 100vh;
		display: flex;
		flex-direction: column;
		align-items: center;
		overflow-y: hidden;
		position: relative;
		font-family: PingFangSC, PingFang SC;

		.view-head {
			width: 750rpx;
			height: 374rpx;
			background-image: url('/static/images/warehouse/addWarehouseExcel/wancheng_background.png');
			background-size: cover;
			background-position: center;
			flex-grow: 0;
			flex-shrink: 0;

			.back-button {
				width: 48rpx;
				height: 48rpx;
				position: absolute;
				left: 16rpx;
				top: 118rpx;
			}

			.text-1 {
				font-weight: 500;
				font-size: 34rpx;
				color: #FFFFFF;
				line-height: 34rpx;
				position: absolute;
				left: 92rpx;
				top: 126rpx;
			}

			.text-2 {
				font-family: AlibabaPuHuiTi_2_95_ExtraBold;
				font-size: 40rpx;
				color: #FFFFFF;
				line-height: 34rpx;
				position: absolute;
				left: 28rpx;
				top: 214rpx;
			}

			.text-3 {
				font-weight: 400;
				font-size: 24rpx;
				color: #FFFFFF;
				line-height: 34rpx;
				position: absolute;
				left: 28rpx;
				top: 268rpx;
			}
		}


		.view-lie-real {
			width: 750rpx;
			margin-top: -166rpx;
			flex: 1;
			display: flex;
			flex-direction: column;
			border-radius: 12rpx 12rpx 0 0;
			overflow-x: hidden;
			background: #FFFFFF;
			position: relative;

			.view-bg {
				width: 750rpx;
				height: 92rpx;
				border-bottom: 1rpx solid #D8D8D8;
				display: flex;
				flex-direction: row;
				font-weight: 400;
				font-size: 26rpx;
				color: #2C2E3A;
				line-height: 26rpx;
				flex-shrink: 0;
				flex-grow: 0;
			}

			.view-flex {
				display: flex;
				justify-content: center;
				align-items: center;

				&:nth-child(1) {
					width: 80rpx;
					border-right: 1rpx solid #D8D8D8;
				}

				&:nth-child(2) {
					width: 132rpx;
					border-right: 1rpx solid #D8D8D8;
				}

				&:nth-child(3) {
					width: 198rpx;
					border-right: 1rpx solid #D8D8D8;
				}

				&:nth-child(4) {
					width: 108rpx;
					border-right: 1rpx solid #D8D8D8;
				}

				&:nth-child(5) {
					width: 224rpx;
				}
			}
		}

		.view-bottom {
			width: 750rpx;
			height: 176rpx;
			background: #FFFFFF;
			box-shadow: 0rpx -1rpx 0rpx 0rpx #EBEBEB;
			padding: 36rpx 28rpx 0;

			.button-white {
				width: 316rpx;
				height: 90rpx;
				border-radius: 46rpx;
				border: 2rpx solid #D8D8D8;
				font-weight: 400;
				font-size: 30rpx;
				color: #2C2E3A;
				line-height: 30rpx;
				display: inline-flex;
				justify-content: center;
				align-items: center;
			}

			.button-yellow {
				width: 316rpx;
				height: 90rpx;
				background: #FFC400;
				border-radius: 46rpx;
				font-weight: 600;
				font-size: 30rpx;
				color: #FFFFFF;
				line-height: 30rpx;
				display: inline-flex;
				justify-content: center;
				align-items: center;
				margin-left: 62rpx;
			}
		}


		.view-popup-sc {
			width: 654rpx;
			height: 326rpx;
			background: #FFFFFF;
			border-radius: 12rpx;
			backdrop-filter: blur(10px);

			display: flex;
			flex-direction: row;
			flex-wrap: wrap;

			.view-delete-title {
				font-family: PingFangSC, PingFang SC;
				font-weight: 600;
				font-size: 34rpx;
				color: #2C2E3A;
				line-height: 34rpx;
				margin-left: 290rpx;
				margin-top: 36rpx;
			}

			.view-tishi-kuang {
				flex: 0 0 654rpx;
				height: 146rpx;
				padding-left: 20rpx;
				padding-right: 20rpx;
				border-bottom: 1rpx solid #EAEAEA;
				font-family: PingFangSC, PingFang SC;
				font-weight: 400;
				font-size: 30rpx;
				color: #2C2E3A;
				line-height: 46rpx;
				display: flex;
				align-items: center;
				justify-content: center;
				// border: 1rpx solid;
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