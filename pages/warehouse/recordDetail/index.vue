<template>
	<view class="container">
		<image @click="clickBack" class="back-button" src="/static/images/head/product_back.png" />
		<view class="header">
			<image class="image-image" src="/static/images/warehouse/loonge_example.png" />
		</view>
		<view class="middle">
			<text class="middle-text-name">2024年贺岁纪念钞</text>
			<text class="middle-text-num">实际入库数量 38</text>
			<text class="middle-text-time">2024-12-12 20:30:58</text>
		</view>
		<view class="leg">
			<text class="leg-text-name">冠号详情</text>
			<text class="leg-text-num">重复号码：9张</text>
			<text class="leg-text-more">更多</text>
			<image class="image-fold" src="/static/images/warehouse/record/fold.png" />
			<view class="view-repeat">
				<text class="repeat-text-number" v-for="item in repeatNumberList">{{item}}</text>
			</view>
		</view>
		<view class="foot1">
			<view class="bai-box" v-for="(bai,index) in groupNumberList" :key="index">
				<view class="view-bai-group">
					<text class="text-bai-name">{{bai.group}}</text>
					<text class="text-bai-num">{{bai.num}}张</text>
				</view>
				<view class="shi-scroll">
					<view class="shi-box" v-for="(shi,indexShi) in bai.tenList" :key="indexShi">
						<view class="view-shi-group">
							<text class="text-shi">{{shi.tenNumber}}</text>
						</view>
						<view class="ge-box">
							<text class="text-ge" v-for="(ge,indexGe) in shi.geList" :key="indexGe">{{ge}}</text>
						</view>
					</view>
				</view>
			</view>
		</view>
	</view>

</template>

<script setup>
	import {
		ref
	} from 'vue';
	import Pagination from '@/components/page/Pagination.vue';
	const repeatNumberList = ref(['J012345671', 'J012345671', 'J012345671',
		'J012345671', 'J012345671', 'J012345671',
		'J012345671', 'J012345671', 'J012345671'
	]);
	const groupNumberList = ref([{
			"group": "J012345601",
			"num": 100,
			"tenList": []
		},
		{
			"group": "J012345701",
			"num": 100,
			"tenList": []
		},
		{
			"group": "J012345801",
			"num": 100,
			"tenList": []
		},
	]);
	// 格式化函数：固定位数，补0
	const formatNumber = (num) => {
		return num.toString().padStart(2, '0');
	};
	groupNumberList.value.forEach((group) => {
		for (let ten = 0; ten < 10; ten++) {
			let tenStr = (ten * 10 + 1) + '-' + ((ten + 1) * 10)
			const tenItem = {
				"tenNumber": tenStr,
				"geList": []
			};
			for (let ge = 0; ge < 10; ge++) {
				tenItem.geList.push(formatNumber(ge + 1));
			}
			group.tenList.push(tenItem);
		}
	});


	const clickBack = () => {
		uni.navigateBack({
			delta: 1
		});
	};

	const onLoad = () => {

		// console.log(JSON.stringify(groupNumberList.value));
	}
	onLoad();
</script>

<style lang="scss" scoped>
	.text-common {
		display: inline-block;
		margin-top: 20rpx;
		font-family: PingFangSC, PingFang SC;
		font-weight: 400;
		font-size: 28rpx;
		color: #ABABAB;
		line-height: 28rpx;
		text-align: left;
		font-style: normal;
	}

	.container {
		width: 750rpx;
		display: flex;
		flex-direction: column;
		overflow: hidden;
		background: #F8F8F8;

		.back-button {
			width: 56rpx;
			height: 56rpx;
			margin-left: 28rpx;
			margin-top: 108rpx;
			position: fixed;
			z-index: 9999;
		}

		.header {
			width: 750rpx;
			height: 762rpx;
			background: #FFFFFF;

			.image-image {
				width: 750rpx;
				height: 762rpx;
			}
		}

		.middle {
			width: 750rpx;
			height: 148rpx;
			background: #FFFFFF;

			.middle-text-name {
				display: block;
				width: 270rpx;
				height: 44rpx;
				margin-left: 28rpx;
				margin-top: 28rpx;
				font-family: PingFangSC, PingFang SC;
				font-weight: 600;
				font-size: 32rpx;
				color: #2C2E3A;
				line-height: 44rpx;
				text-align: left;
				font-style: normal;
			}

			.middle-text-num {
				@extend .text-common;
				margin-left: 28rpx;
				width: 400rpx;
			}

			.middle-text-time {
				@extend .text-common;
			}
		}

		.leg {
			width: 750rpx;
			padding-bottom: 20rpx;
			margin-top: 16rpx;
			// border-style: dotted;
			background: #FFFFFF;

			.leg-text-name {
				display: block;
				width: 112rpx;
				height: 28rpx;
				margin-left: 28rpx;
				margin-top: 24rpx;
				font-family: PingFangSC, PingFang SC;
				font-weight: 600;
				font-size: 28rpx;
				color: #ABABAB;
				line-height: 28rpx;
				text-align: left;
				font-style: normal;
			}

			.leg-text-num {
				width: 620rpx;
				height: 28rpx;
				margin-left: 24rpx;
				margin-top: 24rpx;
				display: inline-block;
				font-family: PingFangSC, PingFang SC;
				font-weight: 600;
				font-size: 28rpx;
				color: #2C2E3A;
				line-height: 28rpx;
				text-align: left;
				font-style: normal;
			}

			.leg-text-more {
				width: 48rpx;
				height: 24rpx;
				font-family: PingFangSC, PingFang SC;
				font-weight: 400;
				font-size: 24rpx;
				color: #2C2E3A;
				line-height: 24rpx;
				text-align: left;
				font-style: normal;
			}

			.image-fold {
				width: 24rpx;
				height: 16rpx;
			}

			.view-repeat {
				width: 694rpx;
				background: #F8F8F8;
				border-radius: 12rpx;
				margin-left: 28rpx;
				margin-top: 16rpx;
				// border-style: dotted;

				display: flex;
				flex-wrap: wrap;
				justify-content: space-between;
				align-content: flex-end;

				.repeat-text-number {
					display: inline-block;
					font-family: PingFangSC, PingFang SC;
					font-weight: 400;
					font-size: 28rpx;
					color: #2C2E3A;
					line-height: 28rpx;
					text-align: left;
					font-style: normal;
					margin: 15rpx 20rpx;
				}
			}
		}

		.foot1 {
			width: 750rpx;

			padding-bottom: 50rpx;

			.bai-box {
				width: 750rpx;
				height: 412rpx;
				margin-bottom: 22rpx;
				background: #FFFFFF;
				border: 1rpx solid #D8D8D8;
				// overflow-x: scroll;
				display: flex;
				flex-direction: row;

				.view-bai-group {
					flex: 0 0 202rpx;
					height: 410rpx;

					.text-bai-name {
						display: block;
						margin-top: 166rpx;
						margin-bottom: 20rpx;
						margin-left: 24rpx;
						width: 156rpx;
						height: 28rpx;
						font-family: PingFangSC, PingFang SC;
						font-weight: 600;
						font-size: 28rpx;
						color: #2C2E3A;
						line-height: 28rpx;
						text-align: center;
						font-style: normal;
					}

					.text-bai-num {
						display: block;
						width: 156rpx;
						height: 24rpx;
						margin-left: 24rpx;
						font-family: PingFangSC, PingFang SC;
						font-weight: 600;
						font-size: 24rpx;
						color: #ABABAB;
						line-height: 24rpx;
						text-align: center;
						font-style: normal;
					}
				}

				.shi-scroll {
					// width: 546rpx;
					height: 412rpx;
					overflow-x: scroll;
					flex: 0 0 546rpx;
					// border-style: dotted;
					display: flex;

					.shi-box {
						height: 410rpx;
						flex: 0 0 180rpx;

						.view-shi-group {
							width: 180rpx;
							height: 85rpx;
							border: 1rpx solid #D8D8D8;
							display: flex;
							align-items: center;
							justify-content: center;

							.text-shi {
								display: inline-flex;
								align-items: center;
								justify-content: center;
								width: 122rpx;
								height: 56rpx;
								background: #F8F8F8;
								border-radius: 8rpx;
							}
						}

						.ge-box {
							width: 180rpx;
							height: 325rpx;
							border: 1rpx solid #D8D8D8;
							display: flex;
							flex-wrap: wrap;
							justify-content: space-between;

							// align-content: flex-end;
							.text-ge {
								display: inline-flex;
								border: 4rpx solid #FFC400;
								border-radius: 50%;
								margin: 10rpx 7rpx;
								align-items: center;
								justify-content: center;
								width: 66rpx;
								height: 36rpx;
								font-family: PingFangSC, PingFang SC;
								font-weight: 600;
								font-size: 28rpx;
								color: #1FADF3;
								line-height: 28rpx;
								text-align: center;
								font-style: normal;
							}
						}
					}

				}



			}
		}
	}
</style>