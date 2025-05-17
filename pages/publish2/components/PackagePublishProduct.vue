<template>
	<view class="collection-name">
		藏品名称 {{props.productName}}
	</view>
	<view class="section-card" style="margin-top: 20rpx;">
		<view class="title-h1">打包出售包含冠号</view>
		<view class="pack-cell" v-for="(item, i) in publishPackageItemDTOList" :key="`p-${i}`">
			<view class="pro-info">
				<view class="img-box">
					<image class="img" :src="item.imageUrls" mode="aspectFit" :data-src="item.imageUrls"></image>
				</view>
				<view class="right-info">
					<view class="title ver-mid">{{ item.bankNoteNumberTags }}<text class="total-num">数量:{{ item.productQuantity }}{{ getUnitByNumType(item.consecutiveNumType) }}</text></view>
					<view class="desc" style="white-space: pre-line;">{{ getPublishPackageItemDTOList(item.consecutiveNumType, item.headTailBookNoteNumDetailsList) }}</view>
					<view class="reference-price">参考价:¥{{ item.referencePrice }}</view>
					<view class="action-row">
						<view class="price">¥{{ item.transactionUnitPrice }}</view>
						<view class="btn-group">
							<label class="btn btn-delete" @click="deletePublishPackage(i)">删除</label>
							<label class="btn btn-confirm" @click="openEditPop(item, i)">编辑</label>
						</view>
					</view>
				</view>
			</view>
		</view>
		<view class="bottom-summary">
			<view class="summary-title ver-mid">
				<view>识别数量:{{summary.identifyQuantity}}张</view>
				<view>出售总价</view>
			</view>
			<view class="summary-value ver-mid">
				<view class="label">参考总价:¥{{ summary.referenceTotalPrice }}</view>
				<view class="value">¥{{ summary.totalSellingPrice }}</view>
			</view>
		</view>
	</view>
	<Edit v-if="isShowEdit" ref="editDom" @callBack="updatePublishPackageItem"></Edit>
</template>

<script setup>
	import { ref, nextTick, computed } from 'vue';
	import { onLoad, onUnload } from "@dcloudio/uni-app";
	// import { getPublishPackageDetails } from '@/api/publish/publish.js';
	import Edit from './Edit.vue';
	import { getUnitByNumType, getPublishPackageItemDTOList } from '@/utils/common.js'


	const props = defineProps({
		productName: {
			type: String,
			default: '',
		}
	});
	const emit = defineEmits(['updatePackageList']);
	const publishPackageItemDTOList = ref([]);

	const summary = computed(() => {
		let o = {
			identifyQuantity: 0,
			referenceTotalPrice: 0,
			totalSellingPrice: 0
		}
		publishPackageItemDTOList.value && publishPackageItemDTOList.value.forEach(item => {
			const { productQuantity, referencePrice, transactionUnitPrice, souvenirCoinNumber } = item
			// const _productQuantity = souvenirCoinNumber*1
			const _referencePrice = referencePrice * 1
			const _transactionUnitPrice = transactionUnitPrice * 1
			const _totalSellingPrice = _transactionUnitPrice * (productQuantity * 1)
			const _totalReferenceTotalPrice = _referencePrice * (productQuantity * 1)
			o.identifyQuantity += souvenirCoinNumber * 1
			o.referenceTotalPrice += _totalReferenceTotalPrice
			o.totalSellingPrice += _totalSellingPrice
		})
		o.referenceTotalPrice=o.referenceTotalPrice.toFixed(1)
		o.totalSellingPrice=o.totalSellingPrice.toFixed(1)
		return o
	})

	//编辑
	const editDom = ref(null);
	const isShowEdit = ref(false);
	const editItemIndex = ref(0);
	const openEditPop = (data, i) => {
		isShowEdit.value = true
		editItemIndex.value = i
		nextTick(() => {
			const _v = JSON.parse(JSON.stringify(data))
			editDom.value.openPop(_v)
		})
	}
	const deletePublishPackage = (i) => {
		publishPackageItemDTOList.value.splice(i, 1)
		emit('updatePackageList', publishPackageItemDTOList.value);
	}
	const updatePublishPackageItem = (item) => {
		const currentItem = publishPackageItemDTOList.value[editItemIndex.value]
		publishPackageItemDTOList.value[editItemIndex.value] = Object.assign(currentItem, item)
		emit('updatePackageList', publishPackageItemDTOList.value);
		isShowEdit.value = false
	}

	onLoad(() => {
		// publishPackageItemDTOList.value = props.publishPackageItemDTOList;
	})

	const setPackageList = (list) => {
		publishPackageItemDTOList.value = [...list];
	}

	defineExpose({ setPackageList })
</script>

<style scoped lang="scss">
	.ver-mid {
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	.collection-name {
		background: #FFFFFF;
		border-radius: 12rpx;
		padding-left: 20rpx;
		display: flex;
		align-items: center;
		margin-top: 20rpx;

		font-family: PingFangSC, PingFang SC;
		font-weight: 400;
		font-size: 28rpx;
		color: #2C2E3A;
		line-height: 28rpx;
		height: 100rpx;
		flex-grow: 0;
		flex-shrink: 0;
	}

	.action-row {
		display: flex;
		flex-direction: row;
		align-items: center;
		justify-content: space-between;

		.price {
			font-weight: 600;
			font-size: 28rpx;
			color: #FF5500;
		}

		.btn-group {
			display: flex;
			column-gap: 30rpx;

			.btn {
				width: 112rpx;
				height: 56rpx;
				border-radius: 28rpx;
				font-weight: 400;
				font-size: 28rpx;
				line-height: 28rpx;
				display: flex;
				align-items: center;
				justify-content: center;
			}

			.btn-delete {
				border-radius: 28rpx;
				border: 2rpx solid #D8D8D8;
				color: #2C2E39;
			}

			.btn-confirm {
				background: #FFC400;
				color: #FFFFFF;
			}
		}

	}

	.section-card {
		background: #FFFFFF;
		border-radius: 12rpx;
		padding: 32rpx 20rpx 0;
		display: flex;
		flex-direction: column;
		font-family: PingFangSC, PingFang SC;

		.title-h1 {
			font-weight: 600;
			font-size: 28rpx;
			color: #2C2E3A;
			line-height: 28rpx;
		}

		.pack-cell {
			margin-bottom: 44rpx;

			&:nth-child(2) {
				margin-top: 30rpx;
			}

			&:last-child {
				margin-bottom: 14rpx;
			}

			.pro-info {
				display: flex;
				justify-content: space-between;

				.img-box {
					width: 156rpx;
					height: 156rpx;
					background: #FFF7DE;
					border-radius: 12rpx;
					margin-right: 16rpx;
					display: flex;
					justify-content: center;
					margin-top: 8rpx;

					image {
						margin: 0 auto;
						max-height: 100%;
						max-width: 100%;
					}
				}

				.right-info {
					flex: 1;

					.title {
						font-weight: 500;
						font-size: 30rpx;
						color: #2C2E3A;
						margin-bottom: 12rpx;

						&.line1 {
							overflow: hidden;
							text-overflow: ellipsis;
							display: -webkit-box;
							-webkit-line-clamp: 1;
							-webkit-box-orient: vertical;
							margin-bottom: 8rpx;
						}

						.total-num {
							font-weight: 400;
							font-size: 28rpx;
							color: #ABABAB;
						}
					}

					.reference-price {
						font-weight: 400;
						font-size: 24rpx;
						color: #ABABBA;
					}

					.desc {
						height: 28rpx;
						line-height: 28rpx;
						margin-bottom: 10rpx;
						color: #656565;
						overflow: hidden;
						text-overflow: ellipsis;
						display: -webkit-box;
						-webkit-line-clamp: 1;
						-webkit-box-orient: vertical;
					}

					.price-row {
						.price {
							color: #FF5500;
							display: inline-block;
							font-size: 24rpx;
							font-weight: 600;
							margin-right: 24rpx;
						}

						.unit {
							font-size: 24rpx;
							color: #ABABAB;
						}

						.big-font {
							font-size: 34rpx !important;
						}

						.edit {
							font-size: 26rpx;
							color: #935223;

							image {
								width: 24rpx;
								height: 28rpx;
								vertical-align: middle;
								margin: -4rpx 6rpx 0 0;
							}
						}
					}
				}
			}
		}

		.bottom-summary {
			background: #FFFBF5;
			border-radius: 0rpx 0rpx 12rpx 12rpx;
			padding: 24rpx;
			// margin: 0 -28rpx -28rpx;
			border-top: 2rpx solid #ffe5cd;
			position: relative;
			margin-left: -33rpx;
			margin-right: -33rpx;
			margin-bottom: -26rpx;

			&:before {
				content: '';
				position: absolute;
				left: 0;
				top: -8rpx;
				width: 0;
				height: 0;
				border-color: transparent #ffbb67 transparent transparent;
				border-style: solid;
				border-width: 10rpx 8rpx 0 0;
			}

			&:after {
				content: '';
				position: absolute;
				right: 0;
				top: -8rpx;
				width: 0;
				height: 0;
				border-color: #ffbb67 transparent transparent transparent;
				border-style: solid;
				border-width: 10rpx 0 0 8rpx;
				transform: rotate(180deg);

			}


			.summary-title {
				margin-bottom: 8rpx;
			}

			.summary-value {
				.label {
					font-size: 24rpx;
					color: #ABABAB;
					text-decoration: line-through;
				}

				.value {
					font-weight: 600;
					font-size: 34rpx;
					color: #FF5500;
				}
			}
		}


	}
</style>