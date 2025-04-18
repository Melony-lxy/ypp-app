<template>
	<view class="container">
		<image @click="clickBack" class="back-button" src="/static/images/head/back_image.png"></image>
		<view class="view-head">
			<image class="image-line" src="/static/images/first/line.png"></image>
			<text class="text-intro1">一键识别</text>
			<text class="text-intro2">靓号名称/价格轻松掌握</text>
		</view>
		<view class="view-input">
			<label class="label-aaa">
				<text class="text-jinian">纪念钞</text>
				<image class="image-select-list" src="/static/images/first/select_list.png"></image>
			</label>
			<label class="label-aaa" @click="clickShowCalss">
				<text class="text-jinian">{{productName}}</text>
				<image class="image-select-list" src="/static/images/first/select_list.png"></image>
			</label>
			<label class="label-aaa">
				<text class="text-j">J0</text>
			</label>
			<input class="input-aaa" type="number" maxlength="8" v-model="number" placeholder="请输入8位数字"></input>
		</view>
		<view class="view-tag">
			<view class="view-select-box" @click="clickSelect(index,item)" v-for="(item,index) in banknoteTypeList">
				<view class="view-select" v-if="index != selectIndex"></view>
				<image class="image-selected" v-if="index == selectIndex" src="/static/images/first/selected.png">
				</image>
				<text class="text-type">{{item}}</text>
			</view>
			<view class="view-select-box" @click="clickSelect(6,'连号')" style="width: 340rpx;">
				<view class="view-select" v-if="6 != selectIndex"></view>
				<image class="image-selected" v-if="6 == selectIndex" src="/static/images/first/selected.png"></image>
				<text class="text-type">连号</text>
				<text class="text-type2">*最多输入100张连号</text>
			</view>
			<input v-if="6 == selectIndex" class="input-linahao" type="number" maxlength="3" v-model="imageForm.joinNum" placeholder="请输入连号数量"></input>
		</view>
		<view class="view-button">
			<label class="label-shibie" @click="jumpMatchNumber">识别</label>
		</view>
		<view class="view-history">
			<view v-for="item in historyPPList">
				<view class="view-hao-box" @click="clickBd(item.haoma)">
					<text :class="wenben.isMatch?'text-haoma-yellow':'text-haoma-black'" v-for="wenben in item.wenbList">{{wenben.haomapd}}</text>
				</view>
				<view class="view-fgx"></view>
			</view>
		</view>
		<view class="view-show-class3" v-if="ifShowClass3">
			<view v-for="item in classfication3List" @click="clickSelctClass(item.id,item.name)">
				<view class="view-hao-box">
					{{item.name}}
				</view>
				<view class="view-fgx"></view>
			</view>
		</view>
	</view>
</template>
<script setup>
	import { onMounted, ref, watch } from 'vue';
	import { onLoad } from "@dcloudio/uni-app";
	import { ConsecutiveNumTypeEnum } from "../../../enum/ConsecutiveNumTypeEnum";
	import { getMoneyItemList } from '@/api/product/select.js';
	const banknoteTypeList = ref(['散钞', '标十', '标百', '十连', '二十连', '百连']);
	const selectIndex = ref(0);
	const imageForm = ref({
		crownType: '1',
		joinNum: null,
		typeName: '散钞',
		numberList: [],
		productName: ''
	});
	const number = ref('');
	const productName = ref('');
	const productCategoryId = ref('');
	const ifShowClass3 = ref(false);
	const historyList = ref([])
	const historyPPList = ref([])
	const classfication3List = ref([])
	watch(number, (newValue, oldValue) => {
		// console.log(`Name changed from ${oldValue} to ${newValue}`);
		imageForm.value.numberList = ['J0' + newValue];
		// 在这里执行副作用操作，比如发请求或更新其他数据

		historyPPList.value = [];
		if (!newValue || historyList.value.length == 0 || newValue.length == 8) {
			return;
		}

		historyList.value.forEach(p => {
			if (p.includes(newValue)) {
				const regex = new RegExp(`(${newValue})`, "g");
				let wenbenList = [];
				let match;
				let lastIndex = 0;
				while ((match = regex.exec(p)) !== null) {
					if (lastIndex < match.index) {
						wenbenList.push({
							haomapd: p.slice(lastIndex, match.index),
							isMatch: false
						});
					}
					wenbenList.push({
						haomapd: match[1],
						isMatch: true
					});

					lastIndex = regex.lastIndex;
				}
				if (lastIndex < p.length) {
					wenbenList.push({
						haomapd: p.slice(lastIndex),
						isMatch: false
					});
				}
				let bigObj = {
					haoma: p,
					wenbList: wenbenList
				}
				historyPPList.value.push(bigObj);
			}
		})
	});
	const clickBack = () => {
		uni.navigateBack({
			delta: 1
		});
	};
	const clickBd = (haoma) => {
		number.value = haoma;
	};
	const clickShowCalss = () => {
		ifShowClass3.value = true;
	};
	const clickSelctClass = (id, name) => {
		ifShowClass3.value = false;
		productName.value = name;
		productCategoryId.value = id;
		// uni.setStorageSync('productType', productCategoryId.value);
	};
	const jumpMatchNumber = () => {
		if (number.value.length != 8) {
			uni.showToast({
				title: '请输入8位数字',
				icon: 'none'
			})
			return;
		}
		// console.log('imageForm.value:' + JSON.stringify(imageForm.value))
		// debugger; 
		if (selectIndex.value == 6) {
			if (!imageForm.value.joinNum || imageForm.value.joinNum > 100 || imageForm.value.joinNum == 0) {
				uni.showToast({
					title: '连号长度需要在1到100',
					icon: 'none'
				})
				return;
			}
		}

		if (!historyList.value.includes(number.value)) {
			historyList.value.push(number.value);
			if (historyList.value.length > 100) {
				historyList.value.shift();
			}
			uni.setStorageSync('history_list_key', historyList.value);
		}

		imageForm.value.productName = productName.value;
		// console.log('objStr:' + JSON.stringify(imageForm.value));
		let objStr = encodeURIComponent(JSON.stringify(imageForm.value))
		// console.log('objStr:' + objStr);
		uni.navigateTo({
			url: '/pages/first/matchNumber/index?objStr=' + objStr + '&productCategoryId=' + productCategoryId.value + '&fromType=' + 1
		});

	};

	const clickSelect = (index, typeName) => {
		selectIndex.value = index;
		imageForm.value.typeName = typeName;
		switch (index) {
			case 0:
				imageForm.value.crownType = ConsecutiveNumTypeEnum.LOOSE.code;
				break;
			case 1:
				imageForm.value.crownType = ConsecutiveNumTypeEnum.SHI_LIAN.code;
				break;
			case 2:
				imageForm.value.crownType = ConsecutiveNumTypeEnum.BAI_LIAN.code;
				break;
			case 3:
				imageForm.value.crownType = ConsecutiveNumTypeEnum.CUSTOM.code;
				imageForm.value.joinNum = 10;
				break;
			case 4:
				imageForm.value.crownType = ConsecutiveNumTypeEnum.CUSTOM.code;
				imageForm.value.joinNum = 20;
				break;
			case 5:
				imageForm.value.crownType = ConsecutiveNumTypeEnum.CUSTOM.code;
				imageForm.value.joinNum = 100;
				break;
			case 6:
				imageForm.value.crownType = ConsecutiveNumTypeEnum.CUSTOM.code;
			default:
				break;
		}
	};

	onLoad(() => {
		historyList.value = uni.getStorageSync('history_list_key') || [];

		getMoneyItemList().then(res => {
			classfication3List.value = res.data[0].childList[0].childList;
			productName.value = classfication3List.value[0].name;
			productCategoryId.value = classfication3List.value[0].id;
			// console.log(JSON.stringify(classfication3List.value))
			// uni.setStorageSync('productType', productCategoryId.value);
		})
	})
</script>
<style lang="scss" scoped>
	.page {
		background: #F8F8F8;
	}

	.container {
		width: 750rpx;
		position: relative;
		height: 100vh;
		// border: 1rpx solid;


		.back-button {
			width: 48rpx;
			height: 48rpx;
			margin-left: 16rpx;
			margin-top: 118rpx;
		}

		.view-head {
			width: 694rpx;
			height: 182rpx;
			margin-left: 28rpx;
			background-image: url('/static/images/first/search_head.png');
			background-size: cover;
			background-position: center;
			overflow: hidden;


			.text-intro1 {
				// width: 136rpx;
				height: 48rpx;
				font-family: PingFangSC, PingFang SC;
				font-weight: 600;
				font-size: 34rpx;
				color: #2C2E3A;
				line-height: 48rpx;
				text-align: left;
				font-style: normal;
				margin-top: -40rpx;
				display: block;
				margin-left: 24rpx;
			}

			.image-line {
				width: 140rpx;
				height: 12rpx;
				margin-left: 20rpx;
				margin-top: 90rpx;
				display: block;
			}

			.text-intro2 {
				// width: 294rpx;
				height: 40rpx;
				font-family: PingFangSC, PingFang SC;
				font-weight: 400;
				font-size: 28rpx;
				color: #656565;
				line-height: 40rpx;
				text-align: left;
				font-style: normal;
				display: block;
				margin-left: 24rpx;
				margin-top: 8rpx;
			}
		}

		.view-input {
			width: 694rpx;
			background: #FFFFFF;
			// border:1rpx dotted;
			margin-left: 28rpx;
			display: flex;
			flex-wrap: wrap;
			align-content: space-around;

			.label-aaa {
				width: 308rpx;
				height: 82rpx;
				margin: 20rpx 15rpx;
				background-image: url('/static/images/first/input_border_308_82.png');
				background-size: cover;
				background-position: center;
				display: flex;
				align-items: center;
				padding-left: 20rpx;
				padding-right: 20rpx;
				justify-content: space-between;

				.text-jinian {
					font-family: PingFangSC, PingFang SC;
					font-weight: 400;
					font-size: 26rpx;
					color: #2C2E3A;
					line-height: 26rpx;
					text-align: center;
					font-style: normal;
				}

				.text-j {
					font-family: PingFangSC, PingFang SC;
					font-weight: 400;
					font-size: 26rpx;
					color: #2C2E3A;
					line-height: 26rpx;
					text-align: center;
					font-style: normal;
				}

				.image-select-list {
					width: 20rpx;
					height: 24rpx;
				}
			}

			.input-aaa {
				width: 308rpx;
				height: 82rpx;
				margin: 20rpx 15rpx;
				background-image: url('/static/images/first/input_border_308_82.png');
				background-size: cover;
				background-position: center;

				padding-left: 18rpx;
				font-family: PingFangSC, PingFang SC;
				font-weight: 400;
				font-size: 26rpx;
				color: #2C2E3A;
				line-height: 26rpx;
				text-align: left;
				font-style: normal;
			}
		}

		.view-tag {
			width: 694rpx;
			background: #FFFFFF;
			// border-style: dotted;
			margin-left: 28rpx;
			display: flex;
			flex-wrap: wrap;
			align-content: space-around;

			.view-select-box {
				display: inline-flex;
				// border-style: dotted;
				margin: 25rpx 25rpx;
				width: 120rpx;

				.view-select {
					width: 28rpx;
					height: 28rpx;
					border: 2rpx solid #ABABAB;
					border-radius: 100%;

				}

				.text-type {
					font-family: PingFangSC, PingFang SC;
					font-weight: 600;
					font-size: 28rpx;
					color: #2C2E3A;
					line-height: 28rpx;
					text-align: left;
					font-style: normal;
					margin-left: 8rpx;
				}

				.text-type2 {
					font-family: PingFangSC, PingFang SC;
					font-weight: 400;
					font-size: 24rpx;
					color: #ABABAB;
					line-height: 24rpx;
					text-align: left;
					font-style: normal;
					margin-left: 8rpx;
				}

				.image-selected {
					width: 28rpx;
					height: 28rpx;
				}
			}

			.input-linahao {
				width: 308rpx;
				height: 82rpx;
				margin-left: 25rpx;
				// margin: 20rpx 15rpx;
				background-image: url('/static/images/first/input_border_308_82.png');
				background-size: cover;
				background-position: center;

				padding-left: 18rpx;
				font-family: PingFangSC, PingFang SC;
				font-weight: 400;
				font-size: 26rpx;
				color: #2C2E3A;
				line-height: 26rpx;
				// text-align: left;
				// font-style: normal;
				// border: 1rpx solid;
			}

		}

		.view-button {
			width: 694rpx;
			background: #FFFFFF;
			// border-style: dotted;
			margin-left: 28rpx;
			background: #FFFFFF;
			border-radius: 0rpx 0rpx 12rpx 12rpx;

			.label-shibie {
				display: inline-flex;
				align-items: center;
				justify-content: center;
				width: 646rpx;
				height: 84rpx;
				background: #FFC400;
				border-radius: 42rpx;
				margin-left: 24rpx;
				margin-top: 88rpx;
				margin-bottom: 100rpx;

				font-family: PingFangSC, PingFang SC;
				font-weight: 600;
				font-size: 32rpx;
				color: #FFFFFF;
				line-height: 32rpx;
				text-align: center;
				font-style: normal;
			}
		}


		.view-history {
			position: absolute;
			width: 308rpx;
			// height: auto;
			max-height: 600rpx;
			top: 604rpx;
			right: 60rpx;
			overflow-y: scroll;

			background: #F8F8F8;
			box-shadow: inset 2rpx 2rpx 2rpx 0rpx rgba(0, 0, 0, 0.06), inset -2rpx -2rpx 2rpx 0rpx rgba(0, 0, 0, 0.02);
			border-radius: 12rpx;

			.text-haoma-yellow {
				color: #FFC400;
			}

			.text-haoma-black {
				color: #2C2E3A;
			}

			.view-hao-box {
				font-family: PingFangSC, PingFang SC;
				font-weight: 400;
				font-size: 28rpx;

				line-height: 28rpx;

				width: 305rpx;
				height: 65rpx;
				display: flex;
				align-items: center;
				padding-left: 18rpx;
			}

			.view-fgx {
				width: 270rpx;
				height: 2rpx;
				border: 2rpx solid #F3F3F3;
				margin-left: 18rpx;
			}
		}

		.view-show-class3 {
			position: absolute;
			width: 308rpx;
			// height: auto;
			max-height: 600rpx;
			top: 460rpx;
			right: 60rpx;
			overflow-y: scroll;
			background: #F8F8F8;
			box-shadow: inset 2rpx 2rpx 2rpx 0rpx rgba(0, 0, 0, 0.06), inset -2rpx -2rpx 2rpx 0rpx rgba(0, 0, 0, 0.02);
			border-radius: 12rpx;

			.view-hao-box {
				font-family: PingFangSC, PingFang SC;
				font-weight: 400;
				font-size: 28rpx;

				line-height: 28rpx;

				width: 305rpx;
				height: 80rpx;
				display: flex;
				align-items: center;
				padding-left: 18rpx;
			}

			.view-fgx {
				width: 270rpx;
				height: 2rpx;
				border: 2rpx solid #F3F3F3;
				margin-left: 18rpx;
				color: #2C2E3A;
			}
		}

	}
</style>