<template>
	<view class="container">
		<view class="view-header">
			<image @click="clickBack" class="back-button" src="/static/images/head/back_image.png"></image>
			<text class="title-text">收货地址</text>
			<image class="image-jia" src="/static/images/order/yellow_blod_jia.png"></image>
			<text class="text-xzdz" @click="openPopAddress">新增地址</text>
		</view>
		<view class="view-body">
			<view class="view-dizhi-box" :class="item.isDefault?'view-dizhi-box-yellow':'view-dizhi-box-white'"
				v-for="(item,index) in addresssList" :key="index">
				<view class="view-moren" v-if="item.isDefault">默认</view>
				<view class="view-zhanwei" v-if="item.isDefault"></view>
				<view class="view-dizhi">
					<image class="image-dizhi" src="/static/images/order/address.png"></image>
					{{item.address}}
				</view>
				<view class="view-ope">
					<text class="text-nicheng">用户昵称 {{item.nickname}}</text>
					<image class="image-edit" src="/static/images/head/brown_edit.png"></image>
					<text class="text-bianji">编辑</text>
					<image class="image-shanchu" src="/static/images/head/brown_delete.png"></image>
					<text class="text-shanchu">删除</text>
				</view>
			</view>
			
		</view>
		<view>
			<uni-popup ref="popAddDizhi" type="bottom">
				<view class="view-pop-address">
					<view class="view-pop-head">
						<text class="text-tjshdz">添加收货地址</text>
						<image class="image-close" src="/static/images/head/close_grey.png"></image>
					</view>
					
					<view class="view-input-box">
						<view class="view-little-input-box">
							<text class="text-xing">*</text>
							<text class="text-zdm">收货人姓名</text>
						</view>
						<view class="view-little-input-box">
							<input placeholder="请输入真实姓名" type="nickname" maxlength="8" placeholder-style="color: #ABABAB;"
								class="text-zhi" />
							<!-- <image class="image-shuru" src="/static/images/user/enter.png" /> -->
						</view>
					</view>
					
					<view class="view-input-box">
						<view class="view-little-input-box">
							<text class="text-xing">*</text>
							<text class="text-zdm">手机号</text>
						</view>
						<view class="view-little-input-box">
							<input placeholder="输入手机号" type="idcard" maxlength="18" placeholder-style="color: #ABABAB;"
								class="text-zhi" />
							<!-- <image class="image-shuru" src="/static/images/user/enter.png" /> -->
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
							<text class="text-zdm">注册地址</text>
						</view>
						<view class="view-little-input-box">
							<input placeholder="请输入详细地址" type="nickname" maxlength="8" placeholder-style="color: #ABABAB;"
								class="text-zhi" />
							<!-- <image class="image-shuru" src="/static/images/user/enter.png" /> -->
						</view>
					</view>
				</view>
			</uni-popup>
			<AreaSelect v-if="areaSelectPop" @close="closeAreaSelectPop" @optionSelected="handleOptionSelected"
				:sheng="shengIndex" :shi="shiIndex" :qu="quIndex">
			</AreaSelect>
		</view>
	</view>
</template>

<script setup>
	import {
		ref
	} from 'vue';
	import AreaSelect from '@/components/areaSelect/AreaSelect.vue';
	const addresssList = ref([{
			"address": "上海市黄浦区龙华东路818号海外滩金融A座1607室",
			"isDefault": true,
			"nickname": "张三sghrsgsnjgnj"
		},
		{
			"address": "北京市朝阳区望京街道",
			"isDefault": false,
			"nickname": "李四"
		},
		{
			"address": "广州市天河区天河北路",
			"isDefault": false,
			"nickname": "王五"
		}
	]);
	const areaAll = ref('');
	const areaSelectPop = ref(false);
	const shengIndex = ref(null);
	const shiIndex = ref(null);
	const quIndex = ref(null);
	const popAddDizhi = ref(null);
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
	const openPopAddress = () => {
		popAddDizhi.value.open();
	};
	// 处理选项选择
	const handleOptionSelected = (sheng, shi, qu, allName) => {
		areaAll.value = allName;
		shengIndex.value = sheng;
		shiIndex.value = shi;
		quIndex.value = qu;
	};
	
	const clickSelect = () => {

	};
	const clickJumpName = () => {

	};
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
			
			.view-pop-head{
				width: 750rpx;
				height: 82rpx;
				// border: 1rpx solid;
				display: flex;
				flex-direction: row;
				align-items: center;
				.text-tjshdz{
					font-weight: 600;
					font-size: 28rpx;
					color: #656565;
					line-height: 28rpx;
					margin-left: 292rpx;
				}
				.image-close{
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
			
			
				}
			}
		}
	}
</style>