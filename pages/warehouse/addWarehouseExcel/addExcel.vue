<template>
	<view class="container-excel">

		<view class="view-head">
			<image @click="clickBack" class="back-button" src="/static/images/head/back_white_image.png"></image>
			<view class="text-1">批量导入配号数据</view>
			<view class="text-2">一键导入，轻松入库存</view>
			<view class="text-3">Excel表格｜即时编辑｜即时录入</view>
		</view>
		<view class="view-title">
			<image class="image-left-right" style="margin-left: 102rpx;" src="/static/images/warehouse/addWarehouseExcel/left_jian.png"></image>
			<text class="text-bgtx" style="margin-left: 20rpx;">表格填写参考</text>
			<image class="image-left-right" style="margin-left: 14rpx;" src="/static/images/warehouse/addWarehouseExcel/right_jian.png"></image>
		</view>
		<view class="view-lie">
			<view class="view-bg" style="background: #F8F8F8;font-weight: 400;font-size: 24rpx;color: #ABABAB;line-height: 24rpx;">
				<view class="view-flex">龙钞/蛇钞</view>
				<view class="view-flex">起始号</view>
				<view class="view-flex">数量</view>
				<view class="view-flex">购买价格(可不填)</view>
			</view>
			<view class="view-bg" style="background: #FFFFFF;">
				<view class="view-flex">龙钞</view>
				<view class="view-flex">J000000001</view>
				<view class="view-flex">1</view>
				<view class="view-flex">130</view>
			</view>
			<view class="view-bg" style="background: #FFFBE9;">
				<view class="view-flex">龙钞</view>
				<view class="view-flex">J000000001</view>
				<view class="view-flex">5</view>
				<view class="view-flex">650</view>
			</view>
			<view class="view-bg" style="background: #FFFFFF;">
				<view class="view-flex">龙钞</view>
				<view class="view-flex">J000000001</view>
				<view class="view-flex">10</view>
				<view class="view-flex">1300</view>
			</view>
			<view class="view-bg" style="background: #FFFBE9;">
				<view class="view-flex">蛇钞</view>
				<view class="view-flex">J000000001</view>
				<view class="view-flex">20</view>
				<view class="view-flex">2600</view>
			</view>
			<view class="view-bg" style="background: #FFFFFF;">
				<view class="view-flex">蛇钞</view>
				<view class="view-flex">J000000001</view>
				<view class="view-flex">100</view>
				<view class="view-flex">13000</view>
			</view>
			<view class="view-bg" style="background: #FFFBE9;">
				<view class="view-flex">蛇钞</view>
				<view class="view-flex">J000000001</view>
				<view class="view-flex">1000</view>
				<view class="view-flex"></view>
			</view>
		</view>
		<view class="view-bottom">
			<view class="view-tishi">*数据录入规则：1000张以内自动导入成功，超量需审核通过后方可录入。</view>
			<label class="button-white" @click="clickDownload">点击下载表格</label>
			<label class="button-yellow" @click="clickImport">点击导入表格</label>
		</view>
	</view>
</template>
<script setup>
	import { ref } from 'vue';
	import { onLoad, onBackPress } from "@dcloudio/uni-app";
	import { uploadToCloud } from '@/utils/uploadHelper';
	import { batchImport } from '@/api/publish/publish.js';
	const lemonjkFileSelect = uni.requireNativePlugin('lemonjk-FileSelect');
	const FileShare = uni.requireNativePlugin('life-FileShare');

	const clickBack = () => {
		uni.navigateBack({
			delta: 1
		});
	};
	const clickDownload = () => {
		// Excel模板文件的URL
		const excelUrl = 'https://ypp-china-1325306284.cos.ap-shanghai.myqcloud.com/yph/common/yppImportTemplate.xlsx';

		// 下面使用这个下载方式， 亲测， 如果用uniapp自身的ios中文乱码， 下面可以重命名不会乱码， 分享就是FileShare调用
		var dtask = plus.downloader.createDownload(excelUrl, { filename: "_doc/excel/" + "yppImportTemplate.xlsx" }, function(d, status) {
			// console.log("d: " + JSON.stringify(d));
			// console.log("status: " + JSON.stringify(status));
			// 下载完成
			if (status == 200) {
				FileShare.render({
					type: "SYSTEM",
					filePath: plus.io.convertLocalFileSystemURL(d.filename),
				}, result => {});
			} else {
				console.log("Download failed: " + status);
			}
		});
		dtask.start();
	};

	const clickImport = async () => {
		try {
			const result = await new Promise((resolve, reject) => {
				lemonjkFileSelect.showNativePicker({
					pathScope: "/Download",
					mimeType: "*/*",
					utisType: ["public.data"],
				}, res => {
					console.log(JSON.stringify(res));
					// 状态码:
					// 0 成功
					// 1 未知错误
					// 1001 未授权文件读取权限(没有权限或权限被拒绝)
					// 1004 用户取消了选择
					// 206 当前加载的文件百分比进度值
					
					// 进度更新
					if (res && res.code === 206) {
						console.log(`文件加载进度: ${res.data}%`);
						return;
					}
					// 成功结果
					if (res && res.code === 0) {
						resolve(res);
					} else if (res && res.code !== 206) {
						reject(new Error(res?.msg || `文件选择失败，错误码: ${res.code}`));
					}
				})
			});
			uni.showLoading({ title: '导入中...' });
			// console.log(JSON.stringify(result));
			const url = await uploadToCloud(result.files[0].filePath);
			// console.log('url: ', url);
			const res = await batchImport({ url });
			// console.log("res: " + JSON.stringify(res));
			uni.showToast({ title: res.data.message, icon: 'none' });
			if (res.data.templateData && res.data.templateData.length > 0) {
				let objStr = encodeURIComponent(JSON.stringify(res.data));
				uni.navigateTo({
					url: `/pages/warehouse/addWarehouseExcel/addExcelList?objStr=${objStr}`
				});
			}
		} catch (error) {
			console.log(error);
		} finally {
			uni.hideLoading();
		}
	};


	onLoad(() => {

	})
</script>
<style lang="scss" scoped>
	.container-excel {
		width: 750rpx;
		height: 100vh;
		display: flex;
		flex-direction: column;
		align-items: center;
		overflow-y: auto;
		position: relative;
		font-family: PingFangSC, PingFang SC;

		.view-head {
			width: 750rpx;
			height: 374rpx;
			background-image: url('/static/images/warehouse/addWarehouseExcel/ben_background.png');
			background-size: cover;
			background-position: center;
			position: relative;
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
				font-weight: 600;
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

		.view-title {
			width: 694rpx;
			height: 108rpx;
			background-image: url('/static/images/warehouse/addWarehouseExcel/hua_background.png');
			background-size: cover;
			background-position: center;
			// position: absolute;
			// top: 344rpx;
			margin-top: -30rpx;
			z-index: 999;
			display: flex;
			flex-direction: row;
			align-items: center;

			.image-left-right {
				width: 124rpx;
				height: 22rpx;
			}

			.text-bgtx {
				font-weight: 600;
				font-size: 34rpx;
				color: #2C2E3A;
				line-height: 30rpx;
			}
		}

		.view-lie {
			width: 694rpx;
			height: 645rpx;
			display: flex;
			flex-direction: column;

			.view-bg {
				width: 694rpx;
				height: 92rpx;
				border-bottom: 1rpx solid #D8D8D8;
				display: flex;
				flex-direction: row;
				font-weight: 400;
				font-size: 26rpx;
				color: #2C2E3A;
				line-height: 26rpx;
			}

			.view-flex {
				display: flex;
				justify-content: center;
				align-items: center;

				&:nth-child(1) {
					width: 130rpx;
					border-right: 1rpx solid #D8D8D8;
				}

				&:nth-child(2) {
					width: 214rpx;
					border-right: 1rpx solid #D8D8D8;
				}

				&:nth-child(3) {
					width: 126rpx;
					border-right: 1rpx solid #D8D8D8;
				}

				&:nth-child(4) {
					width: 218rpx;
				}
			}
		}

		.view-bottom {
			flex: 1;
			background: #FFFFFF;
			width: 694rpx;
			padding: 16rpx;

			.view-tishi {
				font-weight: 400;
				font-size: 24rpx;
				color: #FF5500;
				line-height: 36rpx;
			}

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
				margin-top: 40rpx;
				margin-right: 30rpx;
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
			}
		}

	}
</style>