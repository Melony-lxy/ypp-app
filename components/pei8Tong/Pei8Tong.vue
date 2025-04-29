<template>
	<view>
		<uni-popup ref="popupPeihao8t" type="center" @change="changePop">
			<view class="view-popup-peihao_8t">
				<image class="image-head" src="/static/images/warehouse/addWarehouse/peihao_pop_mixed_head.png" />
				<view class="view-middle-box">
					<view v-for="(item, index) in tail8SameList" :key="index">
						<!-- 仓库内匹配 -->
						<view v-if="item.matchType === 'internal'">
							<view class="view-title-name">{{ item.title }}</view>
							<view class="view-num-box-internal">
								<!-- 显示仓库内用户的号码 -->
								<text v-for="(segment, index) in formatNumbers(item.users[0].numbers)" :key="'internal-' + index" :class="segment.color === 'red' ? 'text-red1' : 'text-black1'">
									{{ segment.text }}
								</text>
							</view>
						</view>

						<!-- 仓库外匹配 -->
						<view v-else>
							<view class="view-title-name">{{ item.title }}</view>
							<view class="view-num-box" v-for="(user, userIndex) in item.users" :key="'user-' + userIndex">
								<!-- 遍历外部用户列表 -->
								<view class="image-nick">
									<image class="image-avatar" :src="user.avatar"></image>
									{{ user.nickname }}
								</view>
								<!-- 遍历用户的号码列表 -->
								<view v-for="(number, numIndex) in user.numbers" :key="'number-' + numIndex" class="view-num-little-box">
									<view class="view-num">
										<text class="text-black1">{{ number.firstNumber.slice(0, 2) }}</text>
										<text class="text-red1">{{ number.firstNumber.slice(2) }}</text>
										<text v-if="number.lastNumber" class="text-black1">...</text>
										<text v-if="number.lastNumber" class="text-black1">{{ number.lastNumber.slice(0, 2) }}</text>
										<text v-if="number.lastNumber" class="text-red1">{{ number.lastNumber.slice(2) }}</text>
									</view>
									<view class="view-find-box" @click="jumpMixedNum(number)">
										<view class="image-find">查看</view>
										<image class="image-enter" src="/static/images/discussPrice/yellow_kuozhan.png"></image>
									</view>
								</view>
							</view>
						</view>
					</view>
				</view>
				<view class="view-button">
					<label class="label-button" @click="clickClose">好的</label>
				</view>
				<image class="image-guanbi" @click="clickClose" src="/static/images/first/guanbi_white.png" />
			</view>
		</uni-popup>
		<NumberMixedMatch @close="closePopNumberMixedMatch" v-if="numberMixedMatchPop" :crownType="numberCrownType" :numberFirst="numberFirst" :numberLast="numberLast" :ifBeizhu="true" :if8Tong="true" :productName="props.productName" :productCategoryId="props.productCategoryId" />
	</view>
</template>

<script setup>
	import { onLoad, onShow } from "@dcloudio/uni-app";
	import NumberMixedMatch from '@/components/numberDetailPop/NumberMixedMatch.vue';
	import { ref, computed, onMounted } from "vue";

	const popupPeihao8t = ref(null);
	const numberMixedMatchPop = ref(false);
	const tail8SameList = ref([]);

	const numberCrownType = ref('');
	const numberFirst = ref('');
	const numberLast = ref('');
	// const productName = ref('');
	// const productCategoryId = ref('');

	// 定义 props
	const props = defineProps({
		tail8SameList: {
			type: Array,
			default: () => [], // 对于数组/对象类型，default 必须是一个函数
			required: true
		},
		productName: {
			type: String,
			default: '',
		},
		productCategoryId: {
			type: String,
			default: '',
		},
	});

	const emit = defineEmits(['close']);

	const formatNumbers = (numbers) => {
		let formattedList = [];

		numbers.forEach((number, index) => {
			// 不是第一个号码时，添加顿号
			if (index > 0) {
				formattedList.push({
					text: '、',
					color: 'black'
				});
			}

			// 添加第一个号码
			formattedList.push({
				text: number.firstNumber.slice(0, 2),
				color: 'black'
			});
			formattedList.push({
				text: number.firstNumber.slice(2),
				color: 'red'
			});

			// 如果有 lastNumber，添加省略号和第二个号码
			if (number.lastNumber) {
				formattedList.push({
					text: '...',
					color: 'black'
				});
				formattedList.push({
					text: number.lastNumber.slice(0, 2),
					color: 'black'
				});
				formattedList.push({
					text: number.lastNumber.slice(2),
					color: 'red'
				});
			}
		});

		return formattedList;
	};
	const jumpMixedNum = (numberVo) => {
		numberCrownType.value = numberVo.crownType + '';
		numberFirst.value = numberVo.firstNumber;
		numberLast.value = numberVo.lastNumber;
		// productName.value = numberVo.productName;
		// productCategoryId.value = numberVo.productCategoryId;
		numberMixedMatchPop.value = true;
	}
	const clickClose = () => {
		popupPeihao8t.value.close();
	}
	const closePopNumberMixedMatch = () => {
		console.log('进来了跳转222')
		numberMixedMatchPop.value = false;
	};
	const changePop = (e) => {
		if (!e.show) {
			emit('close');
		}
	}

	onMounted(() => {
		popupPeihao8t.value.open();
	})
	onLoad(() => {
		tail8SameList.value = props.tail8SameList;
	})
</script>

<style lang="scss" scoped>
	.view-popup-peihao_8t {
		// border: 1rpx solid;

		display: flex;
		flex-direction: column;
		align-items: center;

		.image-head {
			width: 640rpx;
			height: 440rpx;
		}

		.view-middle-box {
			max-height: 654rpx;
			min-height: 310rpx;
			width: 516rpx;
			// border: 1rpx solid;
			background: #FFFFFF;
			overflow-y: auto;

			.view-title-name {
				font-weight: 600;
				font-size: 26rpx;
				color: #2C2E3A;
				line-height: 26rpx;
				margin-left: 45rpx;
			}

			.view-num-box-internal {
				width: 476rpx;
				margin: 15rpx 20rpx;
				min-height: 120rpx;
				background: #FFF6EF;
				border-radius: 12rpx;
				padding: 20rpx 20rpx;

				font-weight: 600;
				font-size: 28rpx;
				line-height: 42rpx;

				.text-black1 {
					color: #2C2E3A
				}

				.text-red1 {
					color: #FF5500
				}
			}


			.view-num-box {
				width: 476rpx;
				margin: 15rpx 20rpx;
				// min-height: 120rpx;
				background: #FFF6EF;
				border-radius: 12rpx;
				padding: 20rpx 15rpx;



				.image-nick {
					font-weight: 400;
					font-size: 24rpx;
					color: #656565;
					line-height: 24rpx;
					// border: 1rpx solid;
					display: flex;
					align-items: center;

					.image-avatar {
						width: 40rpx;
						height: 40rpx;
						margin-right: 5rpx;
					}
				}

				.view-num-little-box {
					display: flex;
					align-items: center;
					// border: 1rpx solid;
					justify-content: space-between;
					margin: 10rpx 0;

					.view-num {
						font-weight: 600;
						font-size: 28rpx;
						line-height: 42rpx;

						.text-black1 {
							color: #2C2E3A
						}

						.text-red1 {
							color: #FF5500
						}
					}

					.view-find-box {
						display: flex;
						flex-direction: row;

						.image-find {
							font-weight: 600;
							font-size: 24rpx;
							color: #FFC400;
							line-height: 24rpx;
						}

						.image-enter {
							width: 16rpx;
							height: 24rpx;
							margin-left: 5rpx;
						}
					}
				}


			}
		}

		.view-button {
			width: 516rpx;
			height: 118rpx;
			background: #FFFDFA;
			box-shadow: 0rpx -2rpx 0rpx 0rpx rgba(44, 46, 59, 0.03);
			border-radius: 0rpx 0rpx 36rpx 36rpx;
			display: flex;
			justify-content: center;
			align-items: center;

			.label-button {
				display: flex;
				justify-content: center;
				align-items: center;
				width: 440rpx;
				height: 78rpx;
				background: #FFC400;
				border-radius: 40rpx;
				font-weight: 600;
				font-size: 30rpx;
				color: #FFFFFF;
				line-height: 30rpx;
			}
		}

		.image-guanbi {
			width: 56rpx;
			height: 56rpx;
			margin-top: 38rpx;
		}
	}
</style>