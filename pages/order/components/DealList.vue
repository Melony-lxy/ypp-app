<!-- 成交列表 -->
<template>
	<view class="deal-list">
		<view class="item-row" v-for="item in props.dataList" @tap="goToDetail(item)">
			<view class="top-info">
				<view class="center-style" style="margin-right: 40rpx;">
					<view class="title">{{ item.productName }}</view>
					<text v-if="['004'].includes(item.orderSource)" class="purchase-icon">求</text>
					<text v-if="['001','002','003'].includes(item.orderSource)" class="sales-icon">售</text>
				</view>
				<view class="count">{{ item.totalCount }}{{ item.orderUnit || '张'}}</view>
				<view class="price">¥{{ (item.totalPrice/item.totalCount).toFixed(2) || 0 }}</view>
			</view>
			<view class="view-tag-box" v-if="getNumbersInfo(item).hasTagNameList">
				<view class="text-tag-zx" v-for="(tag,tagIndex) in getNumbersInfo(item).tagNameList">{{tag}}</view>
			</view>
			<template v-if="getNumbersInfo(item).hasNumbers">
				<view class="view-hang">
					<view class="view-hang-little">
						<text class="crownNumbers" v-if="getNumbersInfo(item).numbers">{{ getNumbersInfo(item).numbers }}</text>
					</view>
				</view>
			</template>
			<template v-else>
				<view class="view-hang" v-if="item.descDetails">
					<view class="view-hang-little">
						<text class="descDetails">{{ item.descDetails }}</text>
					</view>
				</view>
			</template>
			<view class="view-time">{{item.timeSpan}}</view>
		</view>
	</view>
</template>

<script setup>
	import { ref, reactive } from "vue"
	import { getPublishPackageItemDTOList } from '@/utils/common.js'
	const props = defineProps({
		tabValue: {
			type: Number,
			default: 0 //0:发布 1；议价
		},
		dataList: {
			type: Array,
			default: function() {
				return []
			}
		}
	})

	const getNumbersInfo = (item) => {
		const { crownNumbers = [], labelInfos = '' } = item
		let numbers = ''
		const tagNameList = crownNumbers.map(item => item.tagName).filter(tagName => tagName);
		const labelInfosList = labelInfos ? JSON.parse(labelInfos).map(item => item.name) : []
		for (let i = 0; i < crownNumbers.length; i++) {
			const row = crownNumbers[i]
			const dot = (i !== crownNumbers.length - 1) ? '、' : ''
			numbers += getPublishPackageItemDTOList(row.crownType, row.numDetails) + dot
		}

		numbers = numbers.replace(/\n/g, '');
		// console.log("numbers: " + JSON.stringify(numbers));

		// console.log("tagNameList: " + JSON.stringify(tagNameList));
		// console.log("labelInfosList: " + JSON.stringify(labelInfosList));
		return {
			tagNameList: tagNameList.length ? tagNameList : labelInfosList,
			numbers,
			// hasValue: tagNameList.length || labelInfosList.length || numbers,
			hasNumbers: numbers.length,
			hasTagNameList: tagNameList.length || labelInfosList.length
		}
	}

	const goToDetail = (item) => {
		const { publishId, buyerUserId, sellerUserId, orderCode, orderStatus, orderSource } = item
		// let url = props.tabValue == 0 ? `/pages/publish/goodsDetail/index?id=${publishId}&orderCode=${orderCode}` :
		// 	`/pages/discussPrice/discussPriceRecord/detail?orderCode=${orderCode}`
		let url = '';
		if (props.tabValue == 0) {
			if (orderSource === '002' || orderSource === '003') {
				url = `/pages/publish/goodsDetail/index?id=${publishId}&orderCode=${orderCode}`
			} else if (orderSource === '004') {
				url = `/pages/publish/goodsDetail/purchaseIndex?id=${publishId}&orderCode=${orderCode}`
			}
		} else {
			url = `/pages/discussPrice/discussPriceRecord/detail?orderCode=${orderCode}`
		}
		uni.navigateTo({ url })
	}
</script>

<style scoped lang="scss">
	.noData {
		text-align: center;
		padding: 50rpx 0;
		color: #ccc;
	}

	.center-style {
		display: flex;
		align-items: center;
	}

	.shu-center-style {
		display: flex;
		flex-direction: column;
		align-items: center;
	}

	.between-style {
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	.deal-list {
		// border: 1rpx solid;

		.item-row {
			padding: 24rpx 0;
			border-bottom: 1px solid #F3F3F3;
			// border: 1rpx solid;

			&:last-child {
				border-bottom: none;
			}

			.view-hang {
				width: 100%;
				height: 66rpx;
				background: #F8F8F8;
				border-radius: 8rpx;
				padding: 0 8rpx;
				margin-top: 16rpx;

				display: flex;
				align-items: center;
				overflow: hidden;
			}

			.view-tag-box {
				display: flex;
				flex-wrap: wrap;
				gap: 10rpx;
				margin-top: 16rpx;
			}

			.text-tag-zx {
				// height: 46rpx;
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

			.descDetails {
				font-weight: 400;
				font-size: 26rpx;
				color: #ABABAB;
				line-height: 26rpx;

				white-space: nowrap;
				overflow: hidden;
				text-overflow: ellipsis;
				word-break: break-all;
				max-width: 100%;

			}

			.view-hang-little {
				height: 40rpx;
				display: block;

				white-space: nowrap;
				overflow: hidden;
				text-overflow: ellipsis;
				min-width: 0;
				max-width: 100%;
			}

			.tags-row {
				font-weight: 400;
				font-size: 26rpx;
				color: #BF7D2B;
				line-height: 26rpx;
				// min-width: 0;
			}

			.crownNumbers {
				font-weight: 400;
				font-size: 26rpx;
				color: #ABABAB;
				line-height: 26rpx;
				// min-width: 0;
			}

			.view-time {
				font-weight: 400;
				font-size: 24rpx;
				color: #ABABAB;
				line-height: 24rpx;
				margin-top: 16rpx;
			}

			.top-info {
				display: flex;
				justify-content: space-between;
				align-items: center;


				.title {
					width: 35vw;
					margin-right: 10rpx;
					font-weight: 400;
					font-size: 28rpx;
					color: #2C2E3A;
					overflow: hidden;
					-webkit-box-orient: vertical;
					overflow: hidden;
					text-overflow: ellipsis;
					display: -webkit-box;
					-webkit-line-clamp: 1;
				}

				.count {
					font-weight: 400;
					font-size: 28rpx;
					color: #2C2E3A;
					flex: 1;
				}

				.price {
					font-weight: 400;
					font-size: 30rpx;
					color: #FF5500;
				}
			}

			.purchase-icon,
			.sales-icon {
				background: #43a3f3;
				color: #fff;
				font-size: 20rpx;
				display: inline-block;
				width: 42rpx;
				height: 30rpx;
				line-height: 30rpx;
				border-radius: 6rpx;
				text-align: center;
				vertical-align: middle;
				// margin: -4rpx 0 0 6rpx;
			}

			.sales-icon {
				background: #FF5500;
			}
		}
	}
</style>