<template>
	<view class="container">
		<view class="view-header">
			<image @click="clickBack" class="back-button" src="/static/images/head/back_image.png"></image>
			<text class="title-text">提出议价</text>
		</view>
		<view class="view-body">
			<view class="view-guanhao-box">
				<text class="text-bhgh">包含冠号：</text>
				<view class="view-numberList">
					<text class="text-num" v-for="item in numberList">{{item}}</text>
				</view>
			</view>
			<view class="view-yijia-box">
				<view class="view-mjjj" v-if="!ifHaveReject">
					<image class="image-hong-cha" src="/static/images/head/red_cha.png"></image>
					<text class="text-mjyjjyjg">{{ifmyYijia?'卖家已拒绝该议价':'买家已拒绝该议价'}}</text>
				</view>
				<text v-if="!newestPrice" class="text-zxmj-wenben">卖家暂未报价</text>
				<text v-if="newestPrice&&ifHaveReject" class="text-zxmj-wenben">最新卖价</text>
				<text v-if="newestPrice&&ifHaveReject" class="text-zxmj">¥{{newestPrice}}</text>
				<image class="image-jiantou" src="/static/images/discussPrice/yijia_xia_jiantou.png"></image>
				<text class="text-yj-wenben">请输入您的议价</text>
				<input placeholder="¥0" placeholder-style="color: #FF5500; font-size: 34rpx;" class="text-yj" type="digit" v-model="fcYijia"></input>
				<view class="view-line"></view>
				<text class="text-yj-tishi">*还可提出{{remainingTimes}}次议价</text>
				<label class="label-fs" @click="clickFsyj(1)">发送议价</label>
				<label v-if="ifHaveReject" class="label-jj" @click="clickFsyj(2)">拒绝议价</label>
			</view>
		</view>
	</view>
</template>

<script setup>
	import {
		ref
	} from 'vue';
	import {
		onLoad
	} from "@dcloudio/uni-app";
	import {
		sellerProposedBargaining,
		buyerProposedBargaining
	} from '/api/trade/trade.js';


	const fcYijia = ref('');
	const numberList = ref([]);
	const bargainId = ref('');
	const newestPrice = ref('');
	const remainingTimes = ref('');
	const ifmyYijia = ref(true);
	const ifHaveReject = ref(true);

	const clickBack = () => {
		uni.navigateBack({
			delta: 1
		});
	};

	const clickFsyj = (quotedType) => {
		const objYj = {
			"bargainId": bargainId.value,
			"quotedType": quotedType,
			"quotedPrice": fcYijia.value
		}
		console.log(JSON.stringify(objYj))
		callPrevPageMethod();
		// if (ifmyYijia.value) {
		// 	console.log('买方开始议价')

		// 	buyerProposedBargaining(objYj).then(res => {
		// 		console.log(JSON.stringify(res))
		// 		uni.reLaunch({
		// 			url: '/pages/discussPrice/sellerPrice/index'
		// 		})
		// 	})

		// } else {
		// 	console.log('卖方开始议价')


		// 	sellerProposedBargaining(objYj).then(res => {
		// 		console.log(JSON.stringify(res))
		// 		uni.reLaunch({
		// 			url: '/pages/discussPrice/sellerPrice/index'
		// 		})
		// 	})

		// }
	};

	const callPrevPageMethod = () => {
		// 获取页面栈
		const pages = getCurrentPages();
		console.log(pages)
		// 获取上一页面实例
		const prevPage = pages[pages.length - 2]; // 页面栈倒数第二个是上一页面
		// console.log(prevPage.$vm)
		// console.log(prevPage.$vm.$scope)
		prevPage.$vm.$.reloadPageDiscuss();
		prevPage.onLoad();
		// prevPage.reloadPageDiscuss();
		// console.log(prevPage.reloadPageDiscuss())
		// if (prevPage && prevPage.reloadPageDiscuss()) {
		// 	// 调用上一页面的方法，并传递参数
		// 	prevPage.reloadPageDiscuss();
		// } else {
		// 	console.error('上一页面不存在或未定义方法');
		// }
	}


	onLoad((options) => {
		console.log(JSON.parse(decodeURIComponent(options.bargainVo)))
		// console.log()

		let obj = JSON.parse(decodeURIComponent(options.bargainVo));
		newestPrice.value = obj.newestPrice;
		bargainId.value = obj.bargainId;
		remainingTimes.value = obj.remainingTimes;
		ifmyYijia.value = obj.ifmyYijia;
		ifHaveReject.value = obj.ifHaveReject;
		numberList.value = [...obj.numberList];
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
		}

		.view-body {
			flex: 1;
			display: flex;
			flex-direction: column;
			align-items: center;
			background: #F9F9F9;
			padding: 18rpx 28rpx;
			overflow-y: auto;

			.view-guanhao-box {
				width: 694rpx;
				background: linear-gradient(180deg, #FFFDF5 0%, #FFFFFF 100%);
				border-radius: 12rpx 12rpx 0rpx 0rpx;
				padding: 24rpx 0rpx 34rpx;

				.text-bhgh {
					font-family: PingFangSC, PingFang SC;
					font-weight: 400;
					font-size: 28rpx;
					color: #ABABAB;
					line-height: 28rpx;
					padding-left: 20rpx;
				}

				.view-numberList {
					display: flex;
					flex-direction: row;
					flex-wrap: wrap;
					font-family: PingFangSC, PingFang SC;
					font-weight: 400;
					font-size: 26rpx;
					color: #2C2E3A;
					line-height: 26rpx;
					// padding-top: 16rpx;

					.text-num {
						margin-left: 18rpx;
						margin-top: 16rpx;
					}
				}
			}

			.view-yijia-box {
				width: 694rpx;
				height: 986rpx;
				background: #FFFFFF;
				border-radius: 0rpx 0rpx 12rpx 12rpx;
				display: flex;
				flex-direction: column;
				align-items: center;
				position: relative;

				.view-mjjj {
					// width: 654rpx;
					// height: 30rpx;
					// border: 1rpx solid;
					margin-left: 20rpx;
					margin-top: 20rpx;
					display: flex;
					flex-direction: row;
					align-items: center;

					.text-mjyjjyjg {
						font-weight: 400;
						font-size: 28rpx;
						color: #FF5500;
						line-height: 28rpx;
					}

					.image-hong-cha {
						width: 26rpx;
						height: 26rpx;
					}
				}

				.text-zxmj-wenben {
					font-family: PingFangSC, PingFang SC;
					font-weight: 400;
					font-size: 28rpx;
					color: #ABABAB;
					line-height: 28rpx;
					margin-top: 20rpx;
				}

				.text-zxmj {
					font-family: PingFangSC, PingFang SC;
					font-weight: 600;
					font-size: 34rpx;
					color: #2C2E3A;
					line-height: 34rpx;
					margin-top: 16rpx;
				}

				.image-jiantou {
					width: 32rpx;
					height: 32rpx;
					margin-top: 28rpx;
				}

				.text-yj-wenben {
					font-family: PingFangSC, PingFang SC;
					font-weight: 400;
					font-size: 28rpx;
					color: #ABABAB;
					line-height: 28rpx;
					margin-top: 26rpx;
				}

				.text-yj {
					font-family: PingFangSC, PingFang SC;
					font-weight: 600;
					font-size: 34rpx;
					color: #FF5500;
					line-height: 34rpx;
					margin-top: 36rpx;
					text-align: center;
				}

				.view-line {
					width: 638rpx;
					height: 2rpx;
					border: 1rpx solid #D8D8D8;
					margin-top: 12rpx;
				}

				.text-yj-tishi {
					font-family: PingFangSC, PingFang SC;
					font-weight: 400;
					font-size: 26rpx;
					color: #804E29;
					line-height: 26rpx;
					margin-top: 18rpx;
					margin-left: -420rpx;
				}

				.label-fs {
					width: 618rpx;
					height: 104rpx;
					background: #FFC400;
					border-radius: 52rpx;
					margin-top: 132rpx;

					font-family: PingFangSC, PingFang SC;
					font-weight: 600;
					font-size: 34rpx;
					color: #FFFFFF;
					line-height: 34rpx;
					display: flex;
					align-items: center;
					justify-content: center;
				}

				.label-jj {
					width: 618rpx;
					height: 104rpx;
					// background: #FFC400;
					border-radius: 52rpx;
					margin-top: 60rpx;
					border: 2rpx solid #FFC400;

					font-family: PingFangSC, PingFang SC;
					font-weight: 600;
					font-size: 34rpx;
					color: #FFC400;
					line-height: 34rpx;
					display: flex;
					align-items: center;
					justify-content: center;
				}
			}
		}
	}
</style>