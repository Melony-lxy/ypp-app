<template>
	<view class="container">
		<view class="view-header">
			<image @click="clickBack" class="back-button" src="/static/images/head/back_image.png"></image>
			<text class="title-text">我的议价</text>
		</view>
		<view class="view-tab">
			<view class="view-tab-little" v-for="(item,index) in tabList" @click="clickSelectTab(index)">
				<view :class="index==selectTabIndex?'text-tab-title-selected':'text-tab-title-unselected'">{{item}}
				</view>
				<image class="image-xuanze" v-if="index==selectTabIndex"
					src="/static/images/discussPrice/xuanzhong_yellow.png" />
			</view>
		</view>
		<view class="view-body">

			<z-paging ref="paging" v-model="yiJiaList" @query="queryList" :fixed="false" :default-page-no="0"
				:default-page-size="15">
				<template #refresher="{refresherStatus}">
					<customRefresher :status="refresherStatus" />
				</template>
				<template #loadingMoreNoMore>
					<customNomore />
				</template>

				<view class="view-yijia-box" v-for="(item,index) in yiJiaList" :key="index">
					<view v-if="selectTabIndex==1||selectTabIndex==0" class="view-color-head view-grey-head">
						<text class="text-ybzj">已被终止</text>
						<text class="text-shijian">{{item.opeTime}}</text>
						<text class="text-qxyj">卖家取消了议价</text>
					</view>
					<view v-if="selectTabIndex==2||selectTabIndex==0" class="view-color-head view-yellow-head">
						<text class="text-whf">未回复</text>
						<text class="text-shijian">{{item.opeTime}}</text>
					</view>
					<view v-if="[3, 4, 5, 6,0].includes(selectTabIndex)" class="view-color-head view-blue-head">
						<image class="image-dui" src="/static/images/discussPrice/yihuifu.png"></image>
						<text class="text-yhf">已回复</text>
						<text class="text-shijian">{{item.opeTime}}</text>
					</view>
					<view class="view-touxiang">
						<image class="image-avatar" :src="item.avatar"></image>
						<text class="text-nc">{{item.nickname}}</text>
						<text class="text-lxmj">联系卖家</text>
						<image class="image-kuozhan" src="/static/images/discussPrice/yellow_kuozhan.png"></image>
					</view>
					<text class="text-spmc">商品名称：{{item.productName}}</text>
					<view class="view-number-title">
						<view>已选冠号</view>
						<view>参考价格</view>
					</view>
					<view v-if="selectTabIndex==1||selectTabIndex==0" class="view-num-box view-num-box-grey">
						<view class="view-num-little-box" v-for="(numVo,indexNumVo) in item.items" :key="indexNumVo">
							<view class="view-num-little-first">
								<view class="view-num-num-gery">{{numVo.number}}</view>
								<view class="view-num-price-gery">¥{{numVo.price}}</view>
							</view>
							<view class="view-num-little-second">
								<view class="tag-putong tag-wuxiao" v-for="(labelVo,indexLabelVo) in numVo.labelList"
									:key="indexLabelVo">{{labelVo.label}}
								</view>
							</view>
						</view>
						<image class="image-zz" src="/static/images/discussPrice/zhongzhi.png"></image>
					</view>
					<view v-if="[2, 3, 4, 5, 6, 0].includes(selectTabIndex)" class="view-num-box view-num-box-yellow">
						<view class="view-num-little-box" v-for="(numVo,indexNumVo) in item.items" :key="indexNumVo">
							<view class="view-num-little-first">
								<view class="view-num-num-black">{{numVo.number}}</view>
								<view class="view-num-price-black">¥{{numVo.price}}</view>
							</view>
							<view class="view-num-little-second">
								<view class="tag-putong" :class="labelVo.isModified?'tag-update':'tag-no-update'"
									v-for="(labelVo,indexLabelVo) in numVo.labelList" :key="indexLabelVo">
									{{labelVo.label}}
								</view>
							</view>
						</view>
					</view>

					<view v-if="selectTabIndex==1||selectTabIndex==0" class="view-jiage-box view-jiage-box-grey">
						<text class="text-ckzj-gery">¥{{item.totalPrice}}</text>
						<text class="text-ckzj-name-gery">参考总价:</text>
					</view>
					<view v-if="[2, 3, 4, 5, 6, 0].includes(selectTabIndex)"
						class="view-jiage-box view-jiage-box-yellow">
						<text class="text-ckzj-red"
							v-if="[2, 3,4,5].includes(selectTabIndex)">¥{{item.totalPrice}}</text>
						<text class="text-ckzj-black" v-if="[6].includes(selectTabIndex)">¥{{item.totalPrice}}</text>
						<text class="text-ckzj-name-yellow" v-if="[2, 3].includes(selectTabIndex)">参考总价:</text>
						<text class="text-ckzj-name-yellow" v-if="[4,5,6].includes(selectTabIndex)">卖家报价:</text>
						<text class="text-scx" v-if="[4,5,6].includes(selectTabIndex)">参考总价:¥{{item.totalPrice}}</text>
					</view>
					<view v-if="[4, 5, 6].includes(selectTabIndex)" class="view-clock">
						<image class="image-clock" src="/static/images/discussPrice/clock.png"></image>
						<text v-if="selectTabIndex==4" class="text-clock">议价剩余时间：23小时23分</text>
						<text v-if="selectTabIndex==5" class="text-clock">议价时间已失效</text>
						<text v-if="selectTabIndex==6" class="text-clock">支付剩余时间：1小时23分</text>
					</view>
					<view v-if="selectTabIndex==6" class="view-que-xian">
						<view class="view-qian-banyuan"></view>
						<view class="view-yuan-xian"></view>
						<view class="view-hou-banyuan"></view>
					</view>
					<view v-if="selectTabIndex==6" class="view-mjty">
						<text class="text-mjtyjg">¥290000.00</text>
						<text class="text-mjtyyj">卖家已同意议价:</text>
					</view>
					<view v-if="[3,4, 5, 6].includes(selectTabIndex)" class="view-button">
						<label v-if="selectTabIndex==3" class="label-yellow">提出议价</label>
						<label v-if="selectTabIndex==4" class="label-yellow">接受议价</label>
						<label v-if="selectTabIndex==5" class="label-yellow">继续议价</label>
						<label v-if="selectTabIndex==6" class="label-yellow">去支付</label>
						<label v-if="selectTabIndex==4" class="label-white">提出议价</label>
						<label v-if="[4,5,6].includes(selectTabIndex)" class="label-white">查看记录</label>
					</view>
				</view>

			</z-paging>
		</view>
	</view>
</template>

<script setup>
	import {
		ref,
		computed
	} from 'vue';
	import {
		onLoad
	} from "@dcloudio/uni-app";
	import {
		negotiationList0
	} from '/enum/Test.js'
	import customRefresher from '@/components/custom-refresher/custom-refresher.vue';
	import customNomore from '@/components/custom-nomore/custom-nomore.vue';
	const paging = ref(null);
	const selectTabIndex = ref(6)
	const tabList = ref(['全部', '已被终止', '未回复', '1', '2', '3', '4']);
	const styleType = ref(null);
	const yiJiaList = ref([]);
	const clickBack = () => {
		uni.navigateBack({
			delta: 1
		});
	};
	const queryList = (pageNo, pageSize) => {
		let newItems = negotiationList0;
		paging.value.completeByNoMore(newItems, true);

	};
	const clickSelectTab = (index) => {
		selectTabIndex.value = index;
		paging.value.reload();
	};
	// onLoad(() => {
	// 	yiJiaList.value = negotiationList;
	// });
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
			flex: 0 0 206rpx;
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

		.view-tab {
			width: 750rpx;
			flex: 0 0 80rpx;
			background: #FFFFFF;
			display: flex;
			flex-direction: row;
			padding-left: 28rpx;
			// margin-bottom: 18rpx;

			.view-tab-little {
				display: flex;
				flex-direction: column;
				// border: 1rpx solid;
				align-items: center;
				justify-content: center;
				margin-right: 44rpx;

				.text-tab-title-selected {
					font-weight: 600;
					font-size: 32rpx;
					color: #2C2E3A;
					line-height: 32rpx;
				}

				.text-tab-title-unselected {

					font-weight: 400;
					font-size: 28rpx;
					color: #ABABAB;
					line-height: 28rpx;
				}

				.image-xuanze {
					width: 52rpx;
					height: 8rpx;
					margin-top: 4rpx;
				}
			}


		}

		.view-body {
			flex: 1;
			display: flex;
			// flex-direction: column;
			// align-items: center;
			background: #F8F8F8;
			overflow-y: auto;
			border: 1rpx solid;

			.view-yijia-box {
				width: 694rpx;
				padding-bottom: 32rpx;
				margin-top: 18rpx;
				margin-left: 28rpx;
				background: #FFFFFF;
				box-shadow: 2rpx 4rpx 8rpx 0rpx rgba(44, 46, 58, 0.04);
				border-radius: 12rpx;
				position: relative;

				.image-zz {
					width: 136rpx;
					height: 118rpx;
					position: absolute;
					left: 280rpx;
					top: 376rpx;
				}


				.view-grey-head {
					background-image: url('/static/images/discussPrice/grey_head.png');
				}

				.view-yellow-head {
					background-image: url('/static/images/discussPrice/yellow_head.png');
				}

				.view-blue-head {
					background-image: url('/static/images/discussPrice/blue_head.png');
				}

				.view-color-head {
					width: 694rpx;
					height: 60rpx;
					background-size: cover;
					background-position: center;
					display: flex;
					flex-direction: row;
					align-items: center;

					.text-ybzj {
						font-weight: 600;
						font-size: 28rpx;
						color: #2C2E3A;
						line-height: 28rpx;
						margin-left: 20rpx;
					}

					.text-shijian {
						font-weight: 400;
						font-size: 26rpx;
						color: #ABABAB;
						line-height: 26rpx;
						margin-left: 12rpx;
					}

					.text-qxyj {
						font-weight: 400;
						font-size: 28rpx;
						color: #BF7D2B;
						line-height: 28rpx;
						margin-left: 80rpx;
					}

					.text-whf {
						font-weight: 600;
						font-size: 28rpx;
						color: #FFC400;
						line-height: 28rpx;
						margin-left: 20rpx;
					}

					.image-dui {
						width: 28rpx;
						height: 28rpx;
						margin-left: 20rpx;
					}

					.text-yhf {
						font-weight: 600;
						font-size: 28rpx;
						color: #2C2E3A;
						line-height: 28rpx;
						margin-left: 8rpx;
					}
				}

				.view-touxiang {
					width: 656rpx;
					height: 56rpx;
					// border: 1rpx solid;
					margin-left: 20rpx;
					margin-top: 18rpx;
					display: flex;
					flex-direction: row;
					align-items: center;
					position: relative;

					.image-avatar {
						width: 56rpx;
						height: 56rpx;
					}

					.text-nc {
						font-weight: 400;
						font-size: 28rpx;
						color: #656565;
						line-height: 28rpx;
						position: absolute;
						left: 64rpx;
					}

					.text-lxmj {
						font-weight: 600;
						font-size: 26rpx;
						color: #FFC400;
						line-height: 26rpx;
						position: absolute;
						right: 22rpx;
					}

					.image-kuozhan {
						width: 16rpx;
						height: 24rpx;
						position: absolute;
						right: 0;
					}
				}

				.view-number-title {
					width: 656rpx;
					height: 30rpx;
					margin-left: 20rpx;
					margin-top: 20rpx;
					display: flex;
					flex-direction: row;
					align-items: center;
					justify-content: space-between;
					// border: 1rpx solid;
					font-weight: 400;
					font-size: 26rpx;
					color: #ABABAB;
					line-height: 26rpx;
				}

				.text-spmc {
					display: block;
					font-weight: 400;
					font-size: 28rpx;
					color: #2C2E3A;
					line-height: 28rpx;
					margin-left: 20rpx;
					margin-top: 20rpx;
				}

				.view-num-box-grey {
					background: #F8F8F8;
				}

				.view-num-box-yellow {
					background: #FFFDF7;
				}

				.view-num-box {
					width: 654rpx;
					height: 396rpx;
					margin-left: 20rpx;
					margin-top: 12rpx;
					overflow-y: scroll;
					padding-left: 20rpx;
					border-radius: 12rpx 12rpx 0rpx 0rpx;

					.view-num-little-box {
						width: 614rpx;
						height: 118rpx;
						border-bottom: 2rpx solid #D8D8D8;

						.view-num-little-first {
							width: 614rpx;
							height: 30rpx;
							display: flex;
							flex-direction: row;
							align-items: center;
							justify-content: space-between;
							margin-top: 24rpx;

							.view-num-num-gery {
								font-weight: 600;
								font-size: 28rpx;
								color: #ABABAB;
								line-height: 28rpx;
							}

							.view-num-price-gery {
								font-weight: 400;
								font-size: 28rpx;
								color: #ABABAB;
								line-height: 28rpx;
							}

							.view-num-num-yellow {
								font-weight: 600;
								font-size: 28rpx;
								color: #2C2E3A;
								line-height: 28rpx;
							}

							.view-num-price-yellow {
								font-weight: 400;
								font-size: 28rpx;
								color: #2C2E3A;
								line-height: 28rpx;
							}
						}

						.view-num-little-second {
							width: 614rpx;
							height: 40rpx;
							margin-top: 12rpx;
							display: flex;
							flex-direction: row;
							align-items: center;
							overflow-x: scroll;
							// border: 1rpx solid;

							.tag-putong {
								border-radius: 16rpx;
								padding: 4rpx 14rpx;
								font-weight: 400;
								font-size: 22rpx;
								line-height: 22rpx;
								margin-right: 10rpx;
								white-space: nowrap;
								display: block;
							}

							.tag-wuxiao {
								background: #EEEEEE;
								color: #ABABAB;
							}

							.tag-update {
								background: #BF7D2B;
								color: #FDF1DE;
							}

							.tag-no-update {
								background: #FDF1DE;
								color: #BF7D2B;
							}
						}
					}
				}

				.view-jiage-box-grey {
					background: #EEEEEE;
				}

				.view-jiage-box-yellow {
					background: #FFF8E3;
				}

				.view-jiage-box {
					width: 654rpx;
					height: 84rpx;
					margin-left: 20rpx;
					border-radius: 0rpx 0rpx 12rpx 12rpx;
					display: flex;
					flex-direction: row-reverse;
					align-items: center;

					.text-ckzj-gery {
						font-weight: 600;
						font-size: 34rpx;
						color: #ABABAB;
						line-height: 28rpx;
					}

					.text-ckzj-name-gery {
						font-weight: 400;
						font-size: 26rpx;
						color: #ABABAB;
						line-height: 26rpx;
					}

					.text-scx {
						font-weight: 400;
						font-size: 24rpx;
						color: #ABABAB;
						line-height: 24rpx;
						text-decoration-line: line-through;
						margin-right: 8rpx;
					}

					.text-ckzj-red {
						font-weight: 600;
						font-size: 34rpx;
						color: #FF5500;
						line-height: 28rpx;
						margin-right: 20rpx;
					}

					.text-ckzj-black {
						font-weight: 600;
						font-size: 34rpx;
						color: #2C2E3A;
						line-height: 28rpx;
						margin-right: 20rpx;
					}

					.text-ckzj-name-yellow {
						font-weight: 400;
						font-size: 26rpx;
						color: #BF7D2B;
						line-height: 26rpx;
					}


				}

				.view-clock {
					width: 654rpx;
					height: 30rpx;
					// border: 1rpx solid;
					margin-left: 20rpx;
					margin-top: 20rpx;
					display: flex;
					align-items: center;

					.image-clock {
						width: 26rpx;
						height: 26rpx;
						margin-right: 5rpx;
					}

					.text-clock {
						font-weight: 400;
						font-size: 28rpx;
						color: #BF7D2B;
						line-height: 28rpx;
					}

				}

				.view-que-xian {
					width: 654rpx;
					height: 46rpx;
					// border: 1rpx solid;
					margin-left: 20rpx;
					margin-top: 20rpx;
					display: flex;
					flex-direction: row;
					align-items: center;
					position: relative;

					.view-qian-banyuan {
						width: 44rpx;
						height: 44rpx;
						border-radius: 100%;
						background: #F8F8F8;
						position: absolute;
						right: 650rpx;
					}

					.view-yuan-xian {
						width: 650rpx;
						height: 2rpx;
						border: 2rpx dashed #F3F3F3;
					}

					.view-hou-banyuan {
						width: 44rpx;
						height: 44rpx;
						border-radius: 100%;
						background: #F8F8F8;
						position: absolute;
						left: 650rpx;
					}
				}

				.view-mjty {
					width: 654rpx;
					height: 30rpx;
					// border: 1rpx solid;
					margin-left: 20rpx;
					margin-top: 20rpx;
					display: flex;
					flex-direction: row-reverse;
					align-items: center;

					.text-mjtyyj {
						font-weight: 400;
						font-size: 28rpx;
						color: #BF7D2B;
						line-height: 28rpx;
					}

					.text-mjtyjg {
						font-weight: 600;
						font-size: 34rpx;
						color: #FF5500;
						line-height: 28rpx;
					}
				}

				.view-button {
					width: 654rpx;
					height: 60rpx;
					// border: 1rpx solid;
					margin-left: 20rpx;
					margin-top: 20rpx;
					display: flex;
					flex-direction: row-reverse;
					align-items: center;

					.label-white {
						width: 168rpx;
						height: 56rpx;
						border-radius: 28rpx;
						border: 2rpx solid #D8D8D8;
						font-weight: 400;
						font-size: 28rpx;
						color: #2C2E39;
						line-height: 28rpx;
						display: flex;
						align-items: center;
						justify-content: center;
						margin-left: 24rpx;
					}

					.label-yellow {
						width: 168rpx;
						height: 56rpx;
						border-radius: 28rpx;
						background: #FFC400;
						font-weight: 400;
						font-size: 28rpx;
						color: #FFFFFF;
						line-height: 28rpx;
						display: flex;
						align-items: center;
						justify-content: center;
						margin-left: 24rpx;
					}
				}


			}

		}
	}
</style>