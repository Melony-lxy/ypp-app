<template>
	<view>
		<z-paging :style="{height:props.heightShu+'px'}" :default-page-no="0" class="view-page" ref="pagingTimeInfo" :fixed="false" @query="queryList" v-model="virtualList" @scroll="scrollMethod">
			<template #refresher="{ refresherStatus }">
				<customRefresher :status="refresherStatus" />
			</template>
			<template #loadingMoreNoMore>
				<customNomore />
			</template>
			<view class="view-price-tou" v-if="[0,1].includes(props.selectTab)" id="touId">
				<image class="image-rmb-big" src="/static/images/realTimeInfo/rmb-big.png" />
				<view class="view-price">{{hotCurrency}}{{hotPrice}}</view>
				<view class="view-time">{{hotLabel}} {{hotDate}}</view>
				<label class="label-ckgd" @click="clickJumpPrice">价格表</label>
			</view>
			<view v-for="(item,index) in virtualList">
				<view class="view-box other-image-style" v-if="!item.imageLinks||item.imageLinks.length===0" @click="goToDetail(item)">
					<image class="image-teizi" v-if="item.status" :src="item.status==='已成交'?'/static/images/realTimeInfo/already-transacted.png':'/static/images/realTimeInfo/removed-post.png'"></image>
					<view class="text-black">{{item.title}}</view>
					<view class="text-grey">{{item.content}}</view>
					<view class="view-tag-box" v-if="item.brief&&item.brief.length>0">
						<view class="text-tag-zx">{{item.brief[0].tag}}</view>
						<view class="text-price-zx">¥{{item.brief[0].price}}</view>
						<view class="text-price-zx">数量{{item.brief[0].quantity}}</view>
					</view>
					<view class="text-little-trey">{{item.timeSpan}} 来源:网络</view>
				</view>
				<view class="view-box one-image-style" v-if="item.imageLinks&&item.imageLinks.length===1" @click="goToDetail(item)">
					<image class="image-teizi" v-if="item.status" :src="item.status==='已成交'?'/static/images/realTimeInfo/already-transacted.png':'/static/images/realTimeInfo/removed-post.png'"></image>
					<view class="column-little-style">
						<view class="text-black">{{item.title}}</view>
						<view class="text-grey">{{item.content}}</view>
						<view class="view-tag-box" v-if="item.brief&&item.brief.length>0">
							<view class="text-tag-zx">{{item.brief[0].tag}}</view>
							<view class="text-price-zx">¥{{item.brief[0].price}}</view>
							<view class="text-price-zx">数量{{item.brief[0].quantity}}</view>
						</view>
						<view class="text-little-trey">{{item.timeSpan}} 来源:网络</view>
					</view>
					<image class="image-pic-1" style="flex-grow: 0; flex-shrink: 0;" :src="item.imageLinks[0]" mode="aspectFill"></image>
				</view>
				<view class="view-box other-image-style" v-if="item.imageLinks&&item.imageLinks.length>1" @click="goToDetail(item)">
					<image class="image-teizi" v-if="item.status" :src="item.status==='已成交'?'/static/images/realTimeInfo/already-transacted.png':'/static/images/realTimeInfo/removed-post.png'"></image>
					<view class="text-black">{{item.title}}</view>
					<view class="text-grey">{{item.content}}</view>
					<view class="view-tag-box" v-if="item.brief&&item.brief.length>0">
						<view class="text-tag-zx">{{item.brief[0].tag}}</view>
						<view class="text-price-zx">¥{{item.brief[0].price}}</view>
						<view class="text-price-zx">数量{{item.brief[0].quantity}}</view>
					</view>
					<view class="view-image-list">
						<image class="image-pic-many" :src="ima" v-for="ima in item.imageLinks.slice(0, 3)" mode="aspectFill"></image>
					</view>
					<view class="text-little-trey">{{item.timeSpan}} 来源:网络</view>
				</view>
			</view>
		</z-paging>
	</view>
</template>


<script setup>
	import { ref, computed, watch, onMounted, getCurrentInstance } from 'vue';
	import { onLoad, onShow } from "@dcloudio/uni-app";
	import customRefresher from '@/components/custom-refresher/custom-refresher.vue';
	import customNomore from '@/components/custom-nomore/custom-nomore.vue';
	import { getRealTimeInfo, getHotPrice } from '@/api/publish/publish.js';
	import { BanknoteCaregoryEnum } from '@/enum/BanknoteCaregoryEnum.js';

	const instance = getCurrentInstance();

	const props = defineProps({
		selectTab: {
			type: Number,
			default: '0',
		},
		currentIndex: {
			type: Number,
			default: '0',
		},
		heightShu: {
			type: Number,
			default: '0',
		},
		bankType: {
			type: Number,
			default: '0',
		}
	});

	const virtualList = ref([]);
	const pagingTimeInfo = ref(null);

	const hotPrice = ref('');
	const hotLabel = ref('');
	const hotDate = ref('');
	const hotCurrency = ref('');

	const touHeight = ref(0);
	const ifTouShow = ref(false);

	// 监听选中状态变化
	watch(() => props.selectTab, (newVal) => {
		if (newVal === props.currentIndex) {
			uni.$emit('upateShowTouEmit', ifTouShow.value);
		}
	});

	const goToDetail = (item) => {
		let objVo = encodeURIComponent(JSON.stringify(item))
		uni.navigateTo({
			url: `/pages/realTimeInfo/realTimeInfoDetail/realTimeInfoDetail?objVo=${objVo}`
		})
	}

	const clickJumpPrice = () => {
		uni.navigateTo({
			url: '/pages/price/price/index'
		})
	};
	const scrollMethod = (e) => {
		// console.log(e);

		if (e.detail.scrollTop > touHeight.value) {
			ifTouShow.value = true;
			uni.$emit('upateShowTouEmit', ifTouShow.value);
		} else {
			ifTouShow.value = false;
			uni.$emit('upateShowTouEmit', ifTouShow.value);
		}
	};

	const queryList = (pageNo, pageSize) => {
		getRealTimeInfo({
			type: props.bankType,
			pageSize: pageSize,
			pageNo: pageNo
		}).then(res => {
			if (res.code == 200) {
				const newItems = res.data.rows;
				if (res.data.hasNext) {
					pagingTimeInfo.value.completeByNoMore(newItems, false);
				} else {
					pagingTimeInfo.value.completeByNoMore(newItems, true);
				}

			}
		}).catch(res => {
			pagingFirstTrend.value.complete(false);
		})
	};

	onLoad(() => {
		let productCategoryId = '';
		if (props.bankType == 1) {
			productCategoryId = BanknoteCaregoryEnum.LOONG_2024_BANKNOTE.code;
		} else if (props.bankType == 2) {
			productCategoryId = BanknoteCaregoryEnum.SNAKE_2025_BANKNOTE.code;
		} else {
			return;
		}
		getHotPrice({ productCategoryId: productCategoryId }).then(res => {
			hotPrice.value = res.data.price;
			hotLabel.value = res.data.label;
			hotDate.value = res.data.date;
			hotCurrency.value = res.data.currency;
		});
	});
	onMounted(() => {
		const query = uni.createSelectorQuery().in(instance);
		query
			.select("#touId")
			.boundingClientRect((data) => {
				touHeight.value = data.height;
			})
			.exec();
	});
</script>

<style lang="scss" scoped>
	.view-page {
		width: 100%;
		overflow-y: scroll;
	}

	.one-image-style {
		display: flex;
		flex-direction: row;
		justify-content: space-between;
	}

	.row-little-style {
		display: flex;
		flex-direction: row;
	}

	.other-image-style {
		display: flex;
		flex-direction: column;
	}

	.column-little-style {
		display: flex;
		width: calc(100% - 228rpx);
		margin-right: 24rpx;
		flex-direction: column;
		flex: 1;
	}

	.view-price-tou {
		margin: 12rpx 28rpx 0;
		padding: 0 0 0 92rpx;
		height: 98rpx;
		background: linear-gradient(to bottom, #FFF4E2 0%, #FFF5E8 20%, #FEE1AF 100%);
		border-radius: 12rpx;
		position: relative;
		font-family: PingFangSC, PingFang SC;
		display: flex;
		flex-direction: column;

		.image-rmb-big {
			height: 64rpx;
			width: 74rpx;
			position: absolute;
			left: 8rpx;
			top: 20rpx;
		}

		.view-price {
			font-weight: 600;
			font-size: 32rpx;
			color: #2C2E3A;
			line-height: 32rpx;
			margin-top: 16rpx;
		}

		.view-time {
			font-weight: 400;
			font-size: 24rpx;
			color: #B6802B;
			line-height: 24rpx;
			margin-top: 10rpx;
		}

		.label-ckgd {
			position: absolute;
			top: 28rpx;
			right: 20rpx;
			width: 144rpx;
			height: 44rpx;
			background: #FFC400;
			border-radius: 24rpx;
			font-weight: 600;
			font-size: 24rpx;
			color: #FF5500;
			line-height: 24rpx;
			display: flex;
			align-items: center;
			justify-content: center;
		}
	}

	.view-box {
		margin: 16rpx 28rpx 0;
		padding: 36rpx 16rpx;

		position: relative;
		background: #FFFFFF;
		border-radius: 12rpx;

		.image-teizi {
			width: 112rpx;
			height: 32rpx;
			position: absolute;
			left: 0;
			top: 0;
		}


		.view-tag-box {
			width: 100%;
			display: flex;
			align-items: center;
			flex-wrap: wrap;
			margin-top: 16rpx;
			gap: 10rpx;

			.text-tag-zx {
				height: 46rpx;
				width: auto;
				padding: 12rpx 14rpx;
				background: #FFF7EF;
				border-radius: 8rpx;
				display: flex;
				flex-direction: row;
				align-items: center;
				justify-content: center;
				flex-wrap: nowrap;
				font-weight: 400;
				font-size: 22rpx;
				color: #D38400;
				line-height: 22rpx;
			}

			.text-price-zx {
				height: 46rpx;
				width: auto;
				padding: 12rpx 14rpx;
				background: #FFF5F6;
				border-radius: 8rpx;
				display: flex;
				align-items: center;
				justify-content: center;
				flex-wrap: nowrap;
				font-weight: 400;
				font-size: 22rpx;
				color: #FF5500;
				line-height: 22rpx;
			}
		}

		.text-black {
			width: 375rpx;
			font-weight: 500;
			font-size: 30rpx;
			color: #2C2E3A;
			line-height: 30rpx;
			overflow: hidden;
			white-space: nowrap;
			text-overflow: ellipsis;
		}

		.text-grey {
			font-weight: 400;
			font-size: 28rpx;
			color: #656565;
			line-height: 40rpx;
			margin-top: 16rpx;
			overflow: hidden;
			white-space: nowrap;
			text-overflow: ellipsis;
		}

		.text-little-trey {
			font-weight: 400;
			font-size: 22rpx;
			color: #ABABAB;
			line-height: 22rpx;
			margin-top: 16rpx;
			overflow: hidden;
			white-space: nowrap;
			text-overflow: ellipsis;
		}

		.image-pic-1 {
			width: 204rpx;
			height: 194rpx;
			border-radius: 8rpx;
		}

		.image-pic-many {
			width: 216rpx;
			height: 188rpx;
			border-radius: 8rpx;
		}

		.view-image-list {
			display: flex;
			column-gap: 6rpx;
			margin-top: 12rpx;
		}
	}
</style>