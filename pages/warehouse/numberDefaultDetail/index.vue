<template>
	<view class="container">
		<view class="header">
			<view class="header-little">
				<image @click="clickBack" class="back-button" src="/static/images/head/back_image.png"></image>
				<text class="title-xq">详情</text>
				<image @click="jumpJieshi" class="image-wenhao" src="/static/images/warehouse/numberDetail/direct.png"></image>
				<image class="image-shaixuan" src="/static/images/warehouse/numberDetail/shaixuan.png"></image>
				<text class="title-shaixuan">筛选</text>
			</view>
			<view class="view-search">
				<image class="image-search" src="/static/images/warehouse/numberDetail/search.png"></image>
				<input class="number-serach-input" placeholder="输入搜索号码" />
				<text class="text-search">搜索</text>
			</view>
		</view>
		<view class="view-neck">
			<text class="text-qnhm">全部号码</text>
			<label @click="clickEdit" class="label-glhm">管理号码</label>
		</view>

		<Pagination :height="pageHeight" :width="750" :noMoreData="noMoreData" @onRefresh="handleRefresh"
			@onLoadMore="handleLoadMore">
			<view class="foot1" v-if="ifEdit==false">
				<view v-for="(bai,index) in groupNumberList" :key="index">
					<view class="bai-box" v-if="bai.ifDefault==false">
						<view class="view-bai-group">
							<text class="text-bai-name">{{bai.group}}</text>
							<text class="text-bai-num">{{bai.num}}张</text>
							<text class="text-bai-price">¥{{bai.price}}</text>
							<text class="text-bai-price-tishi">总计价格</text>
							<image @click="switchState(index,true)" class="image-close" src="/static/images/warehouse/numberDetail/close.png"></image>
						</view>
						<view class="shi-scroll">
							<view class="shi-box" v-for="(shi,indexShi) in bai.tenList" :key="indexShi">
								<view class="view-shi-group">
									<text class="text-shi">{{shi.tenNumber}}</text>
								</view>
								<view class="ge-box">
									<text class="text-ge" v-for="(ge,indexGe) in shi.geList"
										:key="indexGe">{{ge}}</text>
								</view>
							</view>
						</view>
					</view>
					<view class="bai-box2" v-if="bai.ifDefault==true">
						<view class="view-bai-group2">
							<text class="text-bai-name2">{{bai.group}}</text>
							<text class="text-bai-num2">{{bai.num}}张</text>
							<image @click="switchState(index,false)" class="image-open" src="/static/images/warehouse/numberDetail/open.png"></image>
						</view>
						<view class="shi-scroll2">
							<view class="shi-box2" v-for="(shi,indexShi) in bai.tenList" :key="indexShi">
								<text class="text-shi2">{{shi.tenNumber}}</text>
							</view>
						</view>
					</view>
				</view>
			</view>
			
			<view class="foot1" v-if="ifEdit==true">
				<view v-for="(bai,index) in groupNumberList" :key="index">
					<view class="bai-box3">
						<view class="view-bai-group3">
							<text class="text-bai-name3">{{bai.group}}</text>
							<text class="text-bai-num3">{{bai.num}}张</text>
							<view class="view-bai-select3"></view>
						</view>
						<view class="shi-scroll3">
							<view class="shi-box3" v-for="(shi,indexShi) in bai.tenList" :key="indexShi">
								<view class="view-shi-group3">
									<view class="view-shi-select3"></view>
									<text class="text-shi3">{{shi.tenNumber}}</text>
								</view>
								<view class="ge-box3">
									<text class="text-ge3" v-for="(ge,indexGe) in shi.geList"
										:key="indexGe">{{ge}}</text>
								</view>
							</view>
						</view>
					</view>
				</view>
			</view>
		</Pagination>


	</view>

</template>

<script setup>
	import {
		ref
	} from 'vue';
	import Pagination from '@/components/page/Pagination.vue';
	//分页相关参数
	const items = ref([]);
	const pageSize = 15; // 每页数据条数
	const noMoreData = ref(false); // 无更多数据标志
	const pageHeight = ref(0);

	const ifEdit = ref(false);

	const groupNumberList = ref([{
			"group": "J012345601",
			"num": 100,
			"price": "19900.00",
			"tenList": []
		},
		{
			"group": "J012345701",
			"num": 100,
			"price": "19900.00",
			"tenList": []
		},
		{
			"group": "J012345801",
			"num": 100,
			"price": "19900.00",
			"tenList": []
		},
	]);
	const fetchItems = (pageNum) => {

	};
	const clickEdit = () => {
		ifEdit.value = !ifEdit.value;
	};
	const switchState = (index,stateBool) => {
		groupNumberList.value[index].ifDefault = stateBool;
	};
	// 格式化函数：固定位数，补0
	const formatNumber = (num) => {
		return num.toString().padStart(2, '0');
	};
	groupNumberList.value.forEach((group) => {
		group.ifDefault = true;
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
	const jumpJieshi = () => {
		uni.navigateTo({
			url: '/pages/warehouse/driect/index'
		});
	};

	// 下拉刷新操作
	const handleRefresh = async (pageNum) => {
		console.log('刷新页码:', pageNum);
		groupNumberList.value = groupNumberList.value.slice(0, 3);

		// const newItems = await fetchItems(pageNum);
		// items.value = newItems;
	};

	// 上拉加载更多操作
	const handleLoadMore = async (pageNum) => {
		console.log('加载页码:', pageNum);
		// const newItems = await fetchItems(pageNum);
		setTimeout(() => {
			groupNumberList.value = [...groupNumberList.value, ...groupNumberList.value];
		}, 2000);

	};

	const onLoad = () => {

		uni.getSystemInfo({
			success: (res) => {
				const windowHeight = res.windowHeight * (750 / res.windowWidth);
				pageHeight.value = windowHeight - 400;
				console.log('windowHeight: ' + windowHeight);
				console.log('pageHeight: ' + pageHeight.value);
			},
		});


	};


	onLoad();
</script>

<style scoped lang="scss">
	.container {
		width: 750rpx;
		// height: 100vh;
		display: flex;
		flex-direction: column;

		.header {
			width: 750rpx;
			height: 302rpx;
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

				.title-xq {
					// width: 136rpx;
					height: 34rpx;
					font-family: PingFangSC, PingFang SC;
					font-weight: 500;
					font-size: 34rpx;
					color: #2C2E3A;
					line-height: 34rpx;
					// text-align: left;
					margin-left: 278rpx;
				}

				.image-wenhao {
					width: 40rpx;
					height: 40rpx;
					margin-left: 10rpx;
				}

				.image-shaixuan {
					width: 30rpx;
					height: 30rpx;
					margin-left: 162rpx;
				}

				.title-shaixuan {
					font-family: PingFangSC, PingFang SC;
					font-weight: 500;
					font-size: 30rpx;
					color: #2C2E3A;
					line-height: 30rpx;
					text-align: left;
					font-style: normal;
					margin-left: 10rpx;
				}
			}

			.view-search {
				width: 750rpx;
				height: 75rpx;
				margin-top: 35rpx;
				display: flex;
				flex-direction: row;
				align-items: center;

				// border-style: dotted;
				.image-search {
					width: 26.42rpx;
					height: 26.42rpx;
					position: absolute;
					left: 50rpx;
				}

				.number-serach-input {
					width: 606rpx;
					height: 72rpx;
					margin-left: 28rpx;
					padding-left: 60rpx;
					// padding-top: 22rpx;
					// padding-bottom: 22rpx;
					background: #F8F8F8;
					border-radius: 12rpx;

					font-family: PingFangSC, PingFang SC;
					font-weight: 500;
					font-size: 26rpx;
					// color: #C2C2C2;
					line-height: 26rpx;
					text-align: left;
					font-style: normal;
				}

				.text-search {
					margin-left: 28rpx;
					font-family: PingFangSC, PingFang SC;
					font-weight: 500;
					font-size: 30rpx;
					color: #C2C2C2;
					line-height: 30rpx;
					text-align: left;
					font-style: normal;
				}
			}
		}

		.view-neck {
			width: 750rpx;
			height: 102rpx;
			// border-style: solid;
			display: flex;
			align-items: center;
			justify-content: space-between;
			padding-left: 28rpx;
			padding-right: 28rpx;

			.text-qnhm {
				width: 112rpx;
				height: 28rpx;
				font-family: PingFangSC, PingFang SC;
				font-weight: 600;
				font-size: 28rpx;
				color: #ABABAB;
				line-height: 28rpx;
				text-align: left;
				font-style: normal;
			}

			.label-glhm {
				display: flex;
				align-items: center;
				justify-content: center;
				width: 162rpx;
				height: 52rpx;
				background: #FFC400;
				border-radius: 26rpx;

				font-family: PingFangSC, PingFang SC;
				font-weight: 600;
				font-size: 26rpx;
				color: #FFFFFF;
				line-height: 26rpx;
				// text-align: left;
				font-style: normal;
			}
		}



		.foot1 {
			width: 750rpx;

			.bai-box {
				width: 750rpx;
				height: 412rpx;
				margin-bottom: 22rpx;
				background: #FFFFFF;
				border-right: 1rpx solid #D8D8D8;
				display: flex;
				flex-direction: row;

				.view-bai-group {
					flex: 0 0 202rpx;
					height: 410rpx;
					border-right: 1rpx solid #D8D8D8;
					

					.text-bai-name {
						display: block;
						margin-top: 166rpx;
						margin-left: 20rpx;
						margin-top: 128rpx;
						width: 156rpx;
						// height: 28rpx;
						font-family: PingFangSC, PingFang SC;
						font-weight: 600;
						font-size: 28rpx;
						color: #2C2E3A;
						line-height: 28rpx;
						text-align: left;
						font-style: normal;
					}

					.text-bai-num {
						display: block;
						width: 156rpx;
						// height: 24rpx;
						margin-left: 20rpx;
						margin-top: 12rpx;
						font-family: PingFangSC, PingFang SC;
						font-weight: 600;
						font-size: 24rpx;
						color: #ABABAB;
						line-height: 24rpx;
						text-align: left;
						font-style: normal;
					}

					.text-bai-price {
						display: block;
						margin-left: 20rpx;
						margin-top: 28rpx;
						font-family: PingFangSC, PingFang SC;
						font-weight: 600;
						font-size: 30rpx;
						color: #EA3752;
						line-height: 24rpx;
						text-align: left;
						font-style: normal;
					}

					.text-bai-price-tishi {
						margin-left: 20rpx;
						margin-top: 12rpx;
						display: block;
						font-family: PingFangSC, PingFang SC;
						font-weight: 400;
						font-size: 24rpx;
						color: #ABABAB;
						line-height: 24rpx;
						text-align: left;
						font-style: normal;
					}

					.image-close {
						margin-left: 182rpx;
						margin-top: 105rpx;
						display: block;
						width: 16rpx;
						height: 18rpx;
					}
				}

				.shi-scroll {
					height: 412rpx;
					overflow-x: scroll;
					flex: 0 0 546rpx;
					display: flex;
					
					.shi-box {
						height: 410rpx;
						flex: 0 0 180rpx;
						border-right: 1rpx solid #D8D8D8;
						

						.view-shi-group {
							width: 180rpx;
							height: 85rpx;
							border-bottom: 1rpx solid #D8D8D8;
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
							// border: 1rpx solid #D8D8D8;
							display: flex;
							flex-wrap: wrap;
							justify-content: space-between;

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


			.bai-box2 {
				width: 750rpx;
				height: 142rpx;
				margin-bottom: 22rpx;
				background: #FFFFFF;
				border: 1rpx solid #D8D8D8;
				display: flex;
				flex-direction: row;

				.view-bai-group2 {
					flex: 0 0 202rpx;
					height: 142rpx;
					border-right: 1rpx solid #D8D8D8;

					.text-bai-name2 {
						display: block;
						margin-left: 24rpx;
						margin-top: 56rpx;
						font-family: PingFangSC, PingFang SC;
						font-weight: 600;
						font-size: 28rpx;
						color: #2C2E3A;
						line-height: 28rpx;
						text-align: left;
						font-style: normal;
					}

					.text-bai-num2 {
						display: block;
						margin-left: 76rpx;
						margin-top: 8rpx;
						font-family: PingFangSC, PingFang SC;
						font-weight: 600;
						font-size: 24rpx;
						color: #ABABAB;
						line-height: 24rpx;
						text-align: left;
						font-style: normal;
					}

					.text-bai-price2 {
						display: block;
						margin-left: 20rpx;
						margin-top: 28rpx;
						font-family: PingFangSC, PingFang SC;
						font-weight: 600;
						font-size: 30rpx;
						color: #EA3752;
						line-height: 24rpx;
						text-align: left;
						font-style: normal;
					}

					.text-bai-price-tishi2 {
						margin-left: 20rpx;
						margin-top: 12rpx;
						display: block;
						font-family: PingFangSC, PingFang SC;
						font-weight: 400;
						font-size: 24rpx;
						color: #ABABAB;
						line-height: 24rpx;
						text-align: left;
						font-style: normal;
					}

					.image-open {
						margin-left: 182rpx;
						display: block;
						width: 16rpx;
						height: 18rpx;
					}
				}

				.shi-scroll2 {
					height: 142rpx;
					overflow-x: scroll;
					flex: 0 0 546rpx;
					display: flex;

					.shi-box2 {
						height: 142rpx;
						flex: 0 0 180rpx;
						border-right: 1rpx solid #D8D8D8;
						display: flex;
						align-items: center;
						justify-content: center;

						.text-shi2 {
							display: inline-flex;
							align-items: center;
							justify-content: center;
							width: 122rpx;
							height: 56rpx;
							background: #F8F8F8;
							border-radius: 8rpx;
						}
					}
				}
			}
		
		
		.bai-box3 {
			width: 750rpx;
			height: 412rpx;
			margin-bottom: 22rpx;
			background: #FFFFFF;
			border-right: 1rpx solid #D8D8D8;
			display: flex;
			flex-direction: row;
		
			.view-bai-group3 {
				flex: 0 0 202rpx;
				height: 410rpx;
				border-right: 1rpx solid #D8D8D8;
				
		
				.text-bai-name3 {
					display: block;
					margin-top: 190rpx;
					margin-left: 20rpx;
					margin-top: 128rpx;
					width: 156rpx;
					// height: 28rpx;
					font-family: PingFangSC, PingFang SC;
					font-weight: 600;
					font-size: 28rpx;
					color: #2C2E3A;
					line-height: 28rpx;
					text-align: center;
					font-style: normal;
				}
		
				.text-bai-num3 {
					display: block;
					width: 156rpx;
					// height: 24rpx;
					margin-left: 25rpx;
					margin-top: 12rpx;
					font-family: PingFangSC, PingFang SC;
					font-weight: 600;
					font-size: 24rpx;
					color: #ABABAB;
					line-height: 24rpx;
					text-align: center;
					font-style: normal;
				}
		
				.view-bai-select3{
					width:34rpx;
					height: 34rpx;
					margin-left: 86rpx;
					margin-top: 46rpx;
					border: 1rpx solid #ABABAB;
					border-radius: 100%;
				}
			}
		
			.shi-scroll3 {
				height: 412rpx;
				overflow-x: scroll;
				flex: 0 0 546rpx;
				display: flex;
				
				.shi-box3 {
					height: 410rpx;
					flex: 0 0 180rpx;
					border-right: 1rpx solid #D8D8D8;
					
		
					.view-shi-group3 {
						width: 180rpx;
						height: 85rpx;
						border-bottom: 1rpx solid #D8D8D8;
						display: flex;
						align-items: center;
						justify-content: center;
						.view-shi-select3{
							width:34rpx;
							height: 34rpx;
							margin-right: 10rpx;
							// margin-left: 86rpx;
							// margin-top: 46rpx;
							border: 1rpx solid #ABABAB;
							border-radius: 100%;
						}
						.text-shi3 {
							display: inline-flex;
							align-items: center;
							justify-content: center;
							width: 122rpx;
							height: 56rpx;
							background: #F8F8F8;
							border-radius: 8rpx;
						}
					}
		
					.ge-box3 {
						width: 180rpx;
						height: 325rpx;
						display: flex;
						flex-wrap: wrap;
						justify-content: space-between;
		
						.text-ge3 {
							display: inline-flex;
							border: 4rpx solid #FFC400;
							background: #FFC400;
							// border-radius: 50%;
							margin: 10rpx 7rpx;
							align-items: center;
							justify-content: center;
							width: 66rpx;
							height: 36rpx;
							font-family: PingFangSC, PingFang SC;
							font-weight: 600;
							font-size: 28rpx;
							color: #FFFFFF;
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