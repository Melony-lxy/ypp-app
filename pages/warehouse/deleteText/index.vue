<template>
	<view class="container">
		<view class="header">
			<view class="header-little">
				<image @click="clickBack" class="back-button" src="/static/images/head/back_image.png"></image>
				<text class="title-text">文本删除</text>
			</view>
		</view>
		<view class="view-line" />
		<view class="view-neck">
			<text class="text-shuru">输入或粘贴要删除的冠号</text>
			<label class="label-niantie" @click="clickNt">粘贴</label>
		</view>
		<textarea v-model="textNt" @input="onInputChange" class="textarea-input" placeholder="请输入要删除的冠号" />
		<text class="text-tishi">*冠号之间支持空格、逗号、顿号区分号码</text>
		<label class="label-button" @click="clickDelete">确定删除</label>
	</view>
	<view class="container-huabu">
		<canvas canvas-id="myCanvas" style="width: 750rpx; height: 750rpx;"
			@touchstart="handleCanvasTouchStart"></canvas>
		<image v-if="imagePath" :src="imagePath"
			style="width: 200rpx; height: 200rpx; border: 1rpx solid red; background: red;" />
	</view>
</template>

<script setup>
	import {
		ref
	} from 'vue';
	import {
		onLoad,
	} from "@dcloudio/uni-app";
	import {
		uploadPost,deleteStock
	} from '@/api/product/productTemp.js';
	import Pagination from '@/components/page/Pagination.vue';
	const addForm = ref({
		productCategoryId: "",
		productTempId: "",
		imageUrls: [],
		numbers: []
	});
	const productCategoryId = ref('');
	const productTempId = ref('');
	const textNt = ref('');
	const imagePath = ref('');
	const numTemList = ref([
		"J002746501", "J002746502", "J002746503", "J002746504", "J002746505", "J002746506", "J002746507",
		"J002746508", "J002746509", "J002746510", "J002746511", "J002746512", "J002746513", "J002746514",
		"J002746515", "J002746516", "J002746517", "J002746518", "J002746519", "J002746520", "J002746521",
		"J002746522", "J002746523", "J002746524", "J002746525", "J002746526", "J002746527", "J002746528",
		"J002746529", "J002746530", "J002746531", "J002746532", "J002746533", "J002746534", "J002746535",
		"J002746536", "J002746537", "J002746538", "J002746539", "J002746540", "J002746541", "J002746542",
		"J002746543", "J002746544", "J002746545", "J002746546", "J002746547", "J002746548", "J002746549",
		"J002746550", "J002746551", "J002746552", "J002746553", "J002746554", "J002746555", "J002746556",
		"J002746557", "J002746558", "J002746559", "J002746560", "J002746561", "J002746562", "J002746563",
		"J002746564", "J002746565", "J002746566", "J002746567", "J002746568", "J002746569", "J002746570",
		"J002746571", "J002746572", "J002746573", "J002746574", "J002746575", "J002746576", "J002746577",
		"J002746578", "J002746579", "J002746580", "J002746581", "J002746582", "J002746583", "J002746584",
		"J002746585", "J002746586", "J002746587", "J002746588", "J002746589", "J002746590", "J002746591",
		"J002746592", "J002746593", "J002746594", "J002746595", "J002746596", "J002746597", "J002746598",
		"J002746599", "J002746600"
	]);
	const clickBack = () => {
		uni.navigateBack({
			delta: 1
		});
	};
	const cilckRecordDetail = () => {
		uni.navigateTo({
			url: '/pages/warehouse/recordDetail/index'
		});
	};
	const clickDelete = () => {
		if (!textNt.value) {
			uni.showToast({
				title: '号码不能为空',
				icon: 'none'
			})
			return;
		}
		let strList = textNt.value.split("、");
		strList.forEach(item => {
			if (!/^J0\d{8}$/.test(item)) {
				uni.showToast({
					title: item + '是不合法的',
					icon: 'none'
				})
				return;
			}
		});
		addForm.value.numbers = strList;

		 generateImage();
		
	};
	const clickNt = () => {
		uni.getClipboardData({
			success: function(res) {
				textNt.value = res.data;
			}
		});

	};
	// 输入框内容变化时的处理函数
	const onInputChange = (event) => {
		let input = event.detail.value;
		// 移除已有的顿号（如果存在）
		input = input.replace(/、/g, '');
		// inputValue.value = input; // 更新原始输入值
		textNt.value = addComma(input); // 更新格式化后的值
	};

	// 添加顿号的函数，每10个字符插入一个顿号
	const addComma = (input) => {
		let result = '';
		for (let i = 0; i < input.length; i += 10) {
			result += input.slice(i, i + 10) + '、';
		}
		return result.slice(0, -1); // 去掉最后一个多余的顿号
	};


	// 生成图片
	const generateImage = () => {
		const ctx = uni.createCanvasContext('myCanvas');
		// 设置背景颜色为白色
		ctx.setFillStyle('#F8F8F8');
		ctx.fillRect(0, 0, 750, 750);
		// 绘制文字
		ctx.setFillStyle('#2C2E3A'); // 文字颜色
		ctx.setFontSize(14); // 字体大小

		const maxNumbersPerRow = 4; // 每行绘制 10 个号码
		const margin = 1; // 每个号码之间的间距
		const numberWidth = 90; // 假设每个号码的宽度为 50rpx
		const numberHeight = 14; // 假设每个号码的高度为 30rpx

		let x = 10; // 文字的起始 x 坐标
		let y = numberHeight; // 文字的起始 y 坐标

		for (let i = 0; i < numTemList.value.length; i++) {
			let str = numTemList.value[i];
			if (i < (numTemList.value.length - 1)) {
				str += '、'
			} else {
				str += '...'
			}
			ctx.fillText(str, x, y); // 绘制每个号码

			x += numberWidth; // 计算下一个号码的 x 坐标

			// 如果当前行已满，换行
			if ((i + 1) % maxNumbersPerRow === 0) {
				x = 10; // 重置 x 坐标
				y += numberHeight + margin; // 增加 y 坐标，换到下一行
			}
		}


		// 完成绘制后，导出图片
		ctx.draw(false, () => {
			uni.canvasToTempFilePath({
				canvasId: 'myCanvas',
				success: (res) => {
					imagePath.value = res.tempFilePath;
					// console.log(JSON.stringify(res.tempFilePath))
					uploadPost({
						name: 'file',
						filePath: imagePath.value
					}).then(res => {
						// console.log(JSON.stringify(res));
						addForm.value.imageUrls[0] = res.data.url;
						
						// console.log('addForm:' + JSON.stringify(addForm.value));
						clickWarehousing();
					})
				},
				fail: (err) => {
					// console.log('生成图片失败', err);
				}
			});
		});


	};
	
	
	const clickWarehousing = () => {
		// console.log('addForm.value: '+JSON.stringify(addForm.value))
	
		deleteStock(addForm.value).then(res => {
			// console.log('res: ' + JSON.stringify(res));
			if (res.code == 200) {
				uni.switchTab({
					url: '/pages/warehouse/myWarehouse/index'
				});
	
			}
		})
	};

	const handleCanvasTouchStart = () => {

	};






	onLoad((options) => {
		if (options) {
			addForm.value.productCategoryId = options.productCategoryId;
			addForm.value.productTempId = options.productTempId;
		}


	});
</script>

<style scoped lang="scss">
	.container {
		width: 750rpx;
		height: 100vh;
		display: flex;
		flex-direction: column;
		// overflow: hidden;
		background: #FFFFFF;

		.header {
			width: 750rpx;
			height: 206rpx;
			background: #FFFFFF;


			.header-little {
				width: 750rpx;
				height: 60rpx;
				margin-top: 118rpx;
				display: flex;
				align-items: center;

				.back-button {
					width: 48rpx;
					height: 48rpx;
					margin-left: 16rpx;
				}

				.title-text {
					width: 136rpx;
					height: 34rpx;
					font-family: PingFangSC, PingFang SC;
					font-weight: 500;
					font-size: 34rpx;
					color: #2C2E3A;
					line-height: 34rpx;
					text-align: left;
					margin-left: 244rpx;
				}
			}
		}

		.view-line {
			width: 750rpx;
			height: 2rpx;
			border: 1rpx solid #D8D8D8;

		}

		.view-neck {
			width: 690rpx;
			height: 56rpx;
			display: flex;
			align-items: center;
			margin-top: 20rpx;

			.text-shuru {
				font-family: PingFangSC, PingFang SC;
				font-weight: 600;
				font-size: 28rpx;
				color: #2C2E3A;
				line-height: 28rpx;
				text-align: left;
				font-style: normal;
				margin-left: 30rpx;
			}

			.label-niantie {
				width: 108rpx;
				height: 56rpx;
				margin-left: 240rpx;
				background: #FFC400;
				border-radius: 28rpx;
				display: flex;
				align-items: center;
				justify-content: center;

				font-family: PingFangSC, PingFang SC;
				font-weight: 400;
				font-size: 28rpx;
				color: #FFFFFF;
				line-height: 28rpx;
				text-align: left;
				font-style: normal;
			}
		}

		.textarea-input {
			width: 690rpx;
			height: 848rpx;
			margin-top: 18rpx;
			margin-left: 30rpx;
			padding: 24rpx;
			background: #F8F8F8;
			border-radius: 10rpx;
			border: 1rpx solid #DFE0E3;
		}

		.text-tishi {
			display: block;
			margin-top: 10rpx;
			margin-left: 30rpx;
			font-family: PingFangSC, PingFang SC;
			font-weight: 400;
			font-size: 24rpx;
			color: #ABABAB;
			line-height: 28rpx;
			text-align: left;
			font-style: normal;
		}

		.label-button {
			width: 670rpx;
			height: 104rpx;
			background: #FFC400;
			border-radius: 52rpx;
			margin-left: 40rpx;
			margin-top: 54rpx;
			display: flex;
			align-items: center;
			justify-content: center;

			font-family: PingFangSC, PingFang SC;
			font-weight: 600;
			font-size: 34rpx;
			color: #FFFFFF;
			line-height: 34rpx;
			text-align: left;
			font-style: normal;
		}





	}

	.container-huabu {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		// padding: 20rpx;

		position: fixed;
		z-index: 999;
	}
</style>