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
	import { onLoad } from "@dcloudio/uni-app";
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

		// downloadAndSaveFile(excelUrl, 'aaa.xlsx')
		// 下面使用这个下载方式， 亲测， 如果用uniapp自身的ios中文乱码， 下面可以重命名不会乱码， 分享就是FileShare调用
		var dtask = plus.downloader.createDownload(excelUrl, { filename: "_doc/excel/" + "yppImportTemplate.xlsx" }, function(d, status) {
			console.log("d: " + JSON.stringify(d));
			console.log("status: " + JSON.stringify(status));
			// 下载完成
			if (status == 200) {
				console.log('111');
				FileShare.render({
					type: "SYSTEM",
					filePath: plus.io.convertLocalFileSystemURL(d.filename),
				}, result => {
					console.log('222');
				});
			} else {
				console.log("Download failed: " + status);
			}
		});
		dtask.start();
	};












	const downloadAndSaveFile = (url, fileName) => {
		// #ifdef APP-PLUS
		console.log('开始下载，URL:', url);
		console.log('文件名:', fileName);

		// 打印下载目录的完整路径
		console.log('下载目录完整路径:', plus.io.convertLocalFileSystemURL('_downloads/'));

		uni.showLoading({ title: '下载中...' });

		// 直接使用plus.downloader
		var dtask = plus.downloader.createDownload(url, {
			filename: "_downloads/" + fileName // 这是永久存储路径
		}, function(d, status) {
			console.log('下载完成状态:', status);
			console.log('下载文件完整路径:', d.filename); // 这里会显示完整的永久存储路径

			uni.hideLoading();
			if (status == 200) {
				console.log('文件已保存到永久路径:', d.filename);
				uni.showToast({
					title: '保存成功',
					icon: 'success'
				});
				// 打开文件
				plus.runtime.openFile(d.filename);
			} else {
				console.error('下载失败，状态码:', status);
				uni.showToast({
					title: '保存失败',
					icon: 'none'
				});
			}
		});

		dtask.start();
		// #endif
	};










	const clickImport = () => {
		console.log('111');
		// chooseFile();

		if (uni.getSystemInfoSync().platform === 'android') {
			lemonjkFileSelect.showNativePicker({
				//各属性配置见下方【showPicker可配置参数说明】
				pathScope: "/Download",
				mimeType: "*/*",
				utisType: ["public.data"],
			}, result => {
				// 返回值说明见下方【showPicker返回值说明】
				console.log(result);
			})
		} else if (uni.getSystemInfoSync().platform === 'ios') {
			lemonjkFileSelect.showPicker({
				//各属性配置见下方【showPicker可配置参数说明】
				pathScope: "/Download",
				mimeType: "*/*",
				utisType: ["public.data"],
			}, result => {
				// 返回值说明见下方【showPicker返回值说明】
				console.log(result);
			})
		}


		//showPicker在苹果端唤起的是原生文件选择器
		//showPicker在安卓端唤起的是自定义文件选择器,如需唤起原生选择器请调用showNativePicker
	};

	// 判断平台并调用相应的文件选择器
	const chooseFile = () => {




		console.log('222');
		plus.io.requestFileSystem(plus.io.PUBLIC_DOWNLOADS, function(fs) {
			// fs.root是根目录操作对象DirectoryEntry
			// 创建读取目录信息对象 
			console.log('333');
			var directoryReader = fs.root.createReader();
			console.log('444');
			directoryReader.readEntries(function(entries) {
				console.log('555');
				console.log('aaa---' + JSON.stringify(entries));
				var i;
				for (i = 0; i < entries.length; i++) {

				}
			}, function(e) {
				console.log("Read entries failed: " + e.message);
			});
		});

		console.log('222----------');
		plus.io.resolveLocalFileSystemURL("file:///storage/emulated/0/DCIM", function(fs) {
			// fs.root是根目录操作对象DirectoryEntry
			// 创建读取目录信息对象 
			console.log('333--------');
			var directoryReader = fs.root.createReader();
			console.log('444-------');
			directoryReader.readEntries(function(entries) {
				console.log('555--------');
				console.log('bbb---' + JSON.stringify(entries));
			}, function(e) {
				console.log("Read entries failed: " + e.message);
			});

		}, function(e) {
			console.log("Resolve file URL failed: " + e.message);
		});





	}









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
				border-bottom: 2rpx solid #D8D8D8;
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
					border-right: 2rpx solid #D8D8D8;
				}

				&:nth-child(2) {
					width: 214rpx;
					border-right: 2rpx solid #D8D8D8;
				}

				&:nth-child(3) {
					width: 126rpx;
					border-right: 2rpx solid #D8D8D8;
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