<template>
	<view class="child-item" :class="{ isShow }" @click="goToDetail(item)">
		<view class="chao-mark" v-if="item.identifyType">{{ map_identifyType[item.identifyType] }}</view>
		<img class="pic" :src="item.firstItemImageUrl || (item.pictureDetails && item.pictureDetails.split(',')[0]) || '/static/images/common/logo-big.png'" mode="widthFix" @load="load" @error="load" />
		<view class="info-section">
			<view class="title">{{ item.productName }}</view>

			<view class="guarantee-row">
				<image v-if="item.needTradeMargin" class="icon" src="/static/images/information/bzj.png" mode="heightFix"></image>
				<image v-if="item.transactionMode" class="icon" src="/static/images/information/dbjy.png" mode="heightFix"></image>
				<view class="desc limit-one">{{ item.descriptionDetails }}</view>
			</view>
			<view class="desc detail-row">
				<text>单价:{{ (item.totalSellingPrice/item.souvenirCoinNumber).toFixed(2) || 0 }}</text>
				<text>{{ item.souvenirCoinNumber }}{{ item.unit ? item.unit : '张' }}</text>
			</view>

			<view class="price-row">
				<view>
					<text class="unit">¥</text>
					<text class="value">{{ item.totalSellingPrice }}</text>
				</view>
			</view>
			<view class="view-user-row">
				<image class="ima-avatar" :src="item.avatar||'/static/images/profile.png'"></image>
				<text class="text-nc">{{item.nickName||'暂无待定'}}</text>
			</view>
		</view>
	</view>
</template>
<script setup>
	import { ref } from 'vue'
	const map_priceMode = ref({
		0: '一口价',
		1: '议价'
	})
	//品相
	const map_productCondition = ref({
		0: '全品',
		1: '上品',
		2: '中品',
		3: '差品',
		4: '个别瑕疵',
		5: '部分瑕疵',
	})

	const map_identifyType = ref({
		1: '散钞',
		2: '标十',
		3: '标百',
		4: '多规格'
	})

	const props = defineProps({
		item: {
			type: Object,
			default: () => ({})
		},
		pageFrom: {
			type: String,
			default: ''
		}
	})

	const isShow = ref(false)

	const emit = defineEmits(['load', 'error'])

	function load(e) {
		isShow.value = true
		emit('load', e)
	}

	// var str = ` %257B%2522crownType%2522%253A%25223%2522%252C%2522joinNum%2522%253A10%252C%2522typeName%2522%253A%2522%25E6%25A0%2587%25E7%2599%25BE%2522%252C%2522numberList%2522%253A%255B%2522J000274650%2522%255D%252C%2522productName%2522%253A%25222025%25E8%259B%2587%25E5%25B9%25B4%25E8%25B4%25BA%25E5%25B2%2581%25E7%25BA%25AA%25E5%25BF%25B5%25E9%2592%259E%2522%257D`
	// console.log(decodeURIComponent(str))
	const goToDetail = (item) => {
		//从首页出售中点击如果不是 0 其他都是 “售完了”标
		const isFromIndex = (props.pageFrom === 'index') ? 1 : 0
		uni.navigateTo({
			url: `/pages/publish/goodsDetail/index?id=${item.id}&isFromIndex=${isFromIndex}`
		})
	}
</script>

<style lang="scss" scoped>
	.child-item {
		font-size: 0;
		border-radius: 10rpx;
		margin-bottom: 20rpx;
		// overflow: hidden;
		transition: all ease 0.35s;
		opacity: 0;
		position: relative;
		background: #fff;

		.chao-mark {
			padding: 0 12rpx;
			height: 34rpx;
			line-height: 34rpx;
			background: #5C97E0;
			border-radius: 0rpx 200rpx 200rpx 0rpx;
			position: absolute;
			top: 20rpx;
			left: -6rpx;
			text-align: center;
			font-weight: 600;
			font-size: 22rpx;
			color: #FFFFFF;
			z-index: 2;

			&:after {
				content: '';
				width: 0;
				height: 0;
				position: absolute;
				left: 0rpx;
				bottom: -7rpx;
				z-index: 1;
				border-top: 4rpx solid #3366A5;
				border-right: 4rpx solid transparent;
				border-bottom: 4rpx solid transparent;
				border-left: 4rpx solid #3366A5;
				transform: rotate(90deg);
			}
		}

		.pic {
			width: 100%;
			border-radius: 12rpx 12rpx 0rpx 0rpx;
		}

		&.isShow {
			opacity: 1;
		}

		.info-section {
			padding: 20rpx;
			background: #fff;
			border-radius: 0rpx 0rpx 12rpx 12rpx;

			.title {
				font-weight: 500;
				font-size: 30rpx;
				color: #2C2E3A;
				margin-bottom: 6rpx;
			}

			.desc {
				height: 40rpx;
				line-height: 40rpx;
				overflow: hidden;
				text-overflow: ellipsis;
				display: -webkit-box;
				-webkit-line-clamp: 1;
				font-size: 28rpx;
				color: #656565;
				-webkit-box-orient: vertical;

				&.detail-row {
					display: flex;
					font-size: 24rpx;
					margin-bottom: 0;
					justify-content: space-between;
					padding-top: 4rpx;
					color: #ABABAB;
				}

				&.limit-one {
					flex: 1;
					font-weight: 400;
					font-size: 28rpx;
					color: #656565;
				}
			}

			.mark {
				height: 32rpx;
				line-height: 32rpx;
				background: #FDF1DE;
				border-radius: 12rpx;
				padding: 0 14rpx;
				font-size: 24rpx;
				color: #BF7D2B;
				display: inline-block;
				margin-right: 8rpx;
				margin-bottom: 8rpx;
			}

			.price-row {
				color: #FF5500;
				font-weight: 600;
				padding: 4rpx 0 0;
				display: flex;
				justify-content: space-between;
				align-items: center;

				.spe-mark {
					font-size: 24rpx;
					color: #656565;
				}

				.unit {
					font-size: 24rpx;
				}

				.value {
					font-size: 34rpx;
				}
			}

			.view-user-row {
				display: flex;
				align-items: center;
				margin-top: 16rpx;

				.ima-avatar {
					width: 36rpx;
					height: 36rpx;
					border-radius: 100%;
					margin-right: 4rpx;
				}

				.text-nc {
					font-weight: 400;
					font-size: 24rpx;
					color: #ABABAB;
					line-height: 24rpx;
				}
			}
		}

		.guarantee-row {
			display: flex;
			align-items: center;

			.icon {
				width: 28rpx;
				height: 28rpx;
				display: inline-block;
				vertical-align: middle;
				margin: -2rpx 6rpx 0 0;
			}
		}
	}
</style>