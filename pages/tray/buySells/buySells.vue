<template>
	<view class="view-buy-sell">
		<view class="view-header">
			<view class="center-style view-title">
				<image src="/static/images/tray/back_image.png" @click="clickBack()"></image>
				带4标准/求购
			</view>
			<view class="center-style view-price-box">
				<text>单价</text>
				<text>¥68.8</text>
				<text>数量 1.5万张</text>
			</view>
		</view>

		<z-paging class="view-paging" ref="pagingBuySell" v-model="dataList" :default-page-no="0" :default-page-size="10" :fixed="false" @query="queryList">
			<template #refresher="{ refresherStatus }">
				<customRefresher :status="refresherStatus" />
			</template>
			<template #loadingMoreNoMore>
				<customNomore />
			</template>
			<view class="view-box" v-for="(item,index) in dataList">
				<view class="between-style">
					<view class="between-style">
						<text class="text-black">{{item.name}}</text>
						<image class="image-dun" src="/static/images/information/bzj.png" mode="heightFix"></image>
						<image class="image-dun" src="/static/images/information/dbjy.png" mode="heightFix"></image>
					</view>
					<image class="image-extend" src="/static/images/mine/extend-light-grey.png"></image>
				</view>
				<view class="view-spxq text-grey">{{item.desc}}</view>
				<view class="between-style">
					<text class="text-red">¥{{item.price}}</text>
					<text class="text-grey">{{item.count}}{{item.unit}}</text>
				</view>
			</view>
		</z-paging>
	</view>
</template>

<script setup>
	import { ref } from 'vue';
	import { onLoad } from "@dcloudio/uni-app";
	import customRefresher from '@/components/custom-refresher/custom-refresher.vue';
	import customNomore from '@/components/custom-nomore/custom-nomore.vue';

	const pagingBuySell = ref(null);
	const dataList = ref([]);

	const clickBack = () => {
		uni.navigateBack({
			delta: 1
		})
	}

	const queryList = (pageNo, pageSize) => {
		const res = {
			"code": 200,
			"msg": "success",
			"data": [{
					"publishId": 1001,
					"name": "优质棉花",
					"desc": "新疆长绒棉,品质保证",
					"price": 16800.00,
					"count": 5000,
					"unit": "吨"
				},
				{
					"publishId": 1002,
					"name": "有机大豆",
					"desc": "东北黑土地种植,无公害",
					"price": 4980.00,
					"count": 8000,
					"unit": "吨"
				},
				{
					"publishId": 1003,
					"name": "小麦",
					"desc": "优质硬质小麦,蛋白含量高",
					"price": 3200.00,
					"count": 12000,
					"unit": "吨"
				},
				{
					"publishId": 1004,
					"name": "玉米",
					"desc": "新鲜玉米,颗粒饱满",
					"price": 2800.00,
					"count": 15000,
					"unit": "吨"
				},
				{
					"publishId": 1005,
					"name": "稻谷",
					"desc": "优质水稻,一级品质",
					"price": 3600.00,
					"count": 9000,
					"unit": "吨"
				},
				{
					"publishId": 1006,
					"name": "花生",
					"desc": "山东花生,油分充足",
					"price": 8500.00,
					"count": 3000,
					"unit": "吨"
				},
				{
					"publishId": 1007,
					"name": "油菜籽",
					"desc": "长江流域优质油菜籽",
					"price": 6800.00,
					"count": 4500,
					"unit": "吨"
				},
				{
					"publishId": 1008,
					"name": "芝麻",
					"desc": "黑芝麻,颗粒饱满",
					"price": 15600.00,
					"count": 1800,
					"unit": "吨"
				},
				{
					"publishId": 1009,
					"name": "高粱",
					"desc": "酿酒专用高粱",
					"price": 3100.00,
					"count": 7000,
					"unit": "吨"
				},
				{
					"publishId": 1010,
					"name": "大米",
					"desc": "东北优质大米",
					"price": 4200.00,
					"count": 10000,
					"unit": "吨"
				},
				{
					"publishId": 1011,
					"name": "糯米",
					"desc": "江南糯米,粘性好",
					"price": 4800.00,
					"count": 6000,
					"unit": "吨"
				},
				{
					"publishId": 1012,
					"name": "红豆",
					"desc": "优质红豆,颗粒均匀",
					"price": 9200.00,
					"count": 2500,
					"unit": "吨"
				},
				{
					"publishId": 1013,
					"name": "绿豆",
					"desc": "农家绿豆,品质上乘",
					"price": 8800.00,
					"count": 3500,
					"unit": "吨"
				},
				{
					"publishId": 1014,
					"name": "黄豆",
					"desc": "非转基因黄豆",
					"price": 5200.00,
					"count": 7500,
					"unit": "吨"
				},
				{
					"publishId": 1015,
					"name": "葵花籽",
					"desc": "内蒙古葵花籽,含油量高",
					"price": 7600.00,
					"count": 4000,
					"unit": "吨"
				}
			]
		};
		pagingBuySell.value.completeByNoMore(res.data, false);
	}
</script>

<style scoped lang="scss">
	.center-style {
		display: flex;
		flex-direction: row;
		align-items: center;
	}

	.between-style {
		display: flex;
		flex-direction: row;
		align-items: center;
		justify-content: space-between;
	}

	.view-buy-sell {
		width: 100vw;
		height: 100vh;
		font-family: PingFangSC, PingFang SC;
		background: #F8F8F8;
		display: flex;
		flex-direction: column;

		.view-header {
			width: 100vw;
			height: 254rpx;
			background: #FFFFFF;

			.view-title {
				height: 50rpx;
				margin-top: 118rpx;
				// border: 1rpx solid;

				font-weight: 500;
				font-size: 34rpx;
				color: #2C2E3A;
				line-height: 34rpx;

				image {
					width: 48rpx;
					height: 48rpx;
					margin: 0 16rpx;
				}
			}

			.view-price-box {
				height: 30rpx;
				margin-top: 42rpx;
				padding-left: 28rpx;
				// border: 1rpx solid;
				font-weight: 400;
				font-size: 26rpx;
				color: #ABABAB;
				line-height: 26rpx;

				text:nth-child(2) {
					font-weight: 600;
					font-size: 28rpx;
					color: #2C2E3A;
					line-height: 28rpx;
					margin: 0 28rpx 0 2rpx;
				}
			}
		}

		.view-paging {
			flex: 1;
			width: 100vw;
			padding: 0 28rpx;

			.view-box {
				height: 198rpx;
				margin-top: 20rpx;
				background: #FFFFFF;
				box-shadow: 0rpx 0rpx 8rpx 0rpx rgba(44, 46, 59, 0.05);
				border-radius: 12rpx;
				padding: 30rpx 20rpx;

				.text-black {
					font-weight: 500;
					font-size: 30rpx;
					color: #2C2E3A;
					line-height: 30rpx;
				}

				.text-grey {
					font-weight: 400;
					font-size: 26rpx;
					color: #ABABAB;
					line-height: 26rpx;
				}

				.text-red {
					font-weight: 600;
					font-size: 34rpx;
					color: #FF5500;
					line-height: 34rpx;
				}

				.image-extend {
					width: 12rpx;
					height: 20rpx;
				}

				.image-dun {
					width: 30rpx;
					height: 30rpx;
					margin: 0 0 0 12rpx;
				}

				.view-spxq {
					margin: 24rpx 0;
					overflow: hidden;
					white-space: nowrap;
					text-overflow: ellipsis;
				}
			}
		}
	}
</style>