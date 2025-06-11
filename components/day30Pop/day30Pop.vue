<template>
	<view>
		<uni-popup ref="day30Pop" type="bottom" @change="changePop" :safe-area="false">
			<view class="pop-day-class">
				<view class="view-header">
					<view class="view-yysj">预约提货时间</view>
					<image class="image-close" @click="day30Pop.close()" src="/static/images/head/close_grey.png"></image>
				</view>
				<view class="view-body">
					<view class="between-style">
						<view class="text-30day">近30天日期</view>
						<view class="text-jt" @click="clickTody">今天</view>
					</view>
					<scroll-view :scroll-x="true" style="white-space: nowrap; width: 100%;" :scrollLeft="scrollLeft" @scroll="scrollMethod">
						<view class="view-riqi-box">
							<view v-for="(item,index) in day30List" class="view-dan-riqi" @click="selectDay(index)">
								<view class="text-zhou">{{item.weekDay}}</view>
								<view class="text-ri" :class="getDatClass(item,index)">{{item.day}}</view>
							</view>
						</view>
					</scroll-view>
					<view class="view-line"></view>
					<view class="view-yysj-name between-style">
						<view class="text-kyysd">可预约时段</view>
						<view class="center-style">
							<image class="image-i-i" src="/static/images/consignmentWarehouse/image-i.png"></image>
							<view class="text-hsmk">灰色模块时间段已约满</view>
						</view>
					</view>
					<view class="view-sjd-box">
						<view class="view-sjd-ge" :class="getDatClassSjd(item)" v-for="(item,index) in timeList" @click="selectTime(index)">{{item.label}}</view>
					</view>
				</view>
				<view class="view-foot">
					<view>
						<view class="text-yythsj">预约提货时间:</view>
						<view class="text-thsjz">{{dateStr?dateStr:'--'}} {{timeStr?timeStr:'--'}}</view>
					</view>
					<button :disabled="false" @tap="tapConfirm">确定</button>
				</view>
			</view>
		</uni-popup>
	</view>

</template>

<script setup>
	import { ref, onMounted } from 'vue';
	import { onLoad, onShow } from "@dcloudio/uni-app";

	const day30Pop = ref(null);
	const day30List = ref([]);
	const timeList = ref([
		{ label: "9:30~10:00", enabled: false, selected: false },
		{ label: "10:00~10:30", enabled: true, selected: false },
		{ label: "10:30~11:00", enabled: true, selected: false },
		{ label: "11:00~11:30", enabled: true, selected: false },
		{ label: "11:30~12:00", enabled: true, selected: false },
		{ label: "12:00~12:30", enabled: true, selected: false },
		{ label: "12:30~13:00", enabled: false, selected: false },
		{ label: "13:00~13:30", enabled: true, selected: false },
		{ label: "13:30~14:00", enabled: false, selected: false },
		{ label: "14:00~14:30", enabled: false, selected: false },
		{ label: "14:30~15:00", enabled: false, selected: false },
		{ label: "15:00~15:30", enabled: true, selected: false },
		{ label: "15:30~16:00", enabled: true, selected: false },
		{ label: "16:30~17:00", enabled: false, selected: false },
		{ label: "17:00~17:30", enabled: true, selected: false },
		{ label: "17:30~18:00", enabled: true, selected: false },
		{ label: "18:00~18:30", enabled: true, selected: false }
	]);

	const emit = defineEmits(['close', 'updateDay']);

	const scrollLeft = ref(0);
	const dateStr = ref('');
	const timeStr = ref('');


	const scrollMethod = (e) => {
		scrollLeft.value = e.detail.scrollLeft;
	};
	const clickTody = () => {
		scrollLeft.value = 0;
		selectDay(0);
	};
	const selectDay = (index) => {
		let dayVo = day30List.value[index];
		if (!dayVo.enabled || dayVo.selected) return;

		for (let i = 0; i < day30List.value.length; i++) {
			day30List.value[i].selected = false;
		}
		day30List.value[index].selected = true;
		dateStr.value = dayVo.date;
	};

	const selectTime = (index) => {
		let timeVo = timeList.value[index];
		if (!timeVo.enabled || timeVo.selected) return;

		for (let i = 0; i < timeList.value.length; i++) {
			timeList.value[i].selected = false;
		}
		timeList.value[index].selected = true;
		timeStr.value = timeVo.label;
	};
	const tapConfirm = () => {
		if (!dateStr.value) {
			uni.showToast({ icon: 'none', title: '请选择日期' })
			return
		}
		if (!timeStr.value) {
			uni.showToast({ icon: 'none', title: '请选择时间' })
			return
		}
		emit('updateDay', dateStr.value + ' ' + timeStr.value);
		day30Pop.value.close();
	};


	const changePop = (e) => {
		if (!e.show) {
			emit('close');
		}
	}
	const getDatClass = (item, index) => {
		if (!item.enabled) {
			return 'text-sx'
		} else {
			if (item.selected) {
				return 'text-select'
			} else {
				if (index === 0) {
					return 'text-dt'
				} else {
					return 'text-unselect'
				}

			}
		}
	}
	const getDatClassSjd = (item) => {
		if (!item.enabled) {
			return 'text-sjd-sx'
		} else {
			if (item.selected) {
				return 'text-sjd-select'
			} else {
				return 'text-sjd-unselect'
			}
		}
	}

	const get30Days = () => {
		const result = [];
		const weekDays = ['日', '一', '二', '三', '四', '五', '六'];
		const today = new Date();

		for (let i = 0; i < 30; i++) {
			const date = new Date(today);
			date.setDate(today.getDate() + i);

			const year = date.getFullYear();
			const month = (date.getMonth() + 1).toString().padStart(2, '0');
			const day = date.getDate().toString().padStart(2, '0');

			// 判断是否可选（这里示例：周末不可选）
			const isWeekend = date.getDay() === 0 || date.getDay() === 6;

			result.push({
				date: `${year}-${month}-${day}`,
				// monthDay: `${month}-${day}`,
				day: day,
				weekDay: weekDays[date.getDay()],
				selected: false, // 默认未选中
				enabled: !isWeekend // 示例：周末不可选，其他日期可选
			});
		};

		day30List.value = result;

	};

	onShow(() => {
		get30Days();

		console.log("day30List: " + JSON.stringify(day30List.value));
		console.log("timeList: " + JSON.stringify(timeList.value));
	})

	onMounted(() => {
		day30Pop.value.open();
	})
</script>

<style scoped lang="scss">
	.center-style {
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.shu-center-style {
		display: flex;
		flex-direction: column;
		align-items: center;
		padding-top: 16rpx;
	}

	.between-style {
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	.pop-day-class {
		width: 100vw;
		height: 80vh;
		background: #FFFFFF;
		border-radius: 20rpx 20rpx 0rpx 0rpx;
		display: flex;
		flex-direction: column;
		font-family: PingFangSC, PingFang SC;

		.view-header {
			width: 100vw;
			height: 34rpx;
			display: flex;
			align-items: center;
			justify-content: center;
			margin-top: 36rpx;
			position: relative;

			.view-yysj {
				font-weight: 600;
				font-size: 32rpx;
				color: #656565;
				line-height: 32rpx;
			}

			.image-close {
				width: 34rpx;
				height: 34rpx;
				position: absolute;
				right: 26rpx;
			}
		}

		.view-body {
			flex: 1;
			padding: 50rpx 30rpx;
			overflow-y: auto;
			// border: 1rpx solid;

			.text-30day {
				font-weight: 400;
				font-size: 24rpx;
				color: #737C8C;
				line-height: 34rpx;
			}

			.text-jt {
				font-weight: 600;
				font-size: 28rpx;
				color: #212121;
				line-height: 34rpx;
			}

			.view-riqi-box {
				display: flex;
				flex-wrap: nowrap;
				// overflow-x: auto;
				// border: 1rpx solid;
				// height: 112rpx;
				column-gap: 36rpx;
				margin-top: 8rpx;

				.view-dan-riqi {
					flex-grow: 0;
					flex-shrink: 0;
					width: 68rpx;
					display: flex;
					flex-direction: column;
					align-items: center;
					// border: 1rpx solid red;

					.text-zhou {
						height: 44rpx;
						font-weight: 500;
						font-size: 24rpx;
						color: #737C8C;
						line-height: 44rpx;
					}

					.text-ri {
						width: 68rpx;
						height: 68rpx;
						// background: #FFC400;
						border-radius: 100%;
						display: flex;
						align-items: center;
						justify-content: center;
						flex-grow: 0;
						flex-shrink: 0;
					}

					.text-dt {
						color: #FFC400;
					}

					.text-select {
						background: #FFC400;
						color: #FFFFFF;
					}

					.text-unselect {
						color: #17171A;
					}

					.text-sx {
						color: #ABABAB;
					}
				}
			}

			.view-line {
				margin-top: 36rpx;
				border-bottom: 2rpx solid #D8D8D8;
			}

			.view-yysj-name {
				margin-top: 36rpx;

				.text-kyysd {
					font-weight: 600;
					font-size: 28rpx;
					color: #2C2E3A;
					line-height: 34rpx;
				}

				.image-i-i {
					width: 26rpx;
					height: 26rpx;
				}

				.text-hsmk {
					font-weight: 400;
					font-size: 24rpx;
					color: #ABABAB;
					line-height: 34rpx;
				}
			}

			.view-sjd-box {
				display: flex;
				flex-wrap: wrap;
				margin-top: 32rpx;
				row-gap: 44rpx;
				column-gap: 30rpx;

				.view-sjd-ge {
					width: 210rpx;
					height: 76rpx;
					border-radius: 6rpx;
					display: flex;
					align-items: center;
					justify-content: center;
					font-weight: 400;
					font-size: 28rpx;
					line-height: 40rpx;
				}

				.text-sjd-select {
					background: #FFC400;
					color: #FFFFFF;
				}

				.text-sjd-unselect {
					border: 2rpx solid #FFC400;
					color: #2C2E3A;
				}

				.text-sjd-sx {
					background: #EDEDED;
					color: #ABABAB;
				}
			}
		}

		.view-foot {
			width: 100vw;
			height: 172rpx;
			background: #FFFFFF;
			box-shadow: 0rpx -1rpx 0rpx 0rpx #EBEBEB;
			padding: 26rpx 28rpx 0;
			display: flex;
			justify-content: space-between;

			.text-yythsj {
				font-weight: 400;
				font-size: 28rpx;
				color: #ABABAB;
				line-height: 30rpx;
			}

			.text-thsjz {
				font-weight: 400;
				font-size: 32rpx;
				color: #2C2E3A;
				line-height: 30rpx;
				margin-top: 20rpx;
			}


			button {
				width: 200rpx;
				height: 80rpx;
				background: #FFC400;
				border-radius: 40rpx;
				margin: 0;

				font-weight: 600;
				font-size: 30rpx;
				color: #FFFFFF;
				line-height: 30rpx;
				display: flex;
				align-items: center;
				justify-content: center;

				&:after {
					display: none;
				}
			}

			::v-deep {
				uni-button[disabled] {
					opacity: 0.3;
				}
			}

		}
	}
</style>