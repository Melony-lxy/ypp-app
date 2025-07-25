<template>
	<view class="page-slider">
		<uni-popup ref="sliderPop" type="center" @change="changePop">
			<view class="view-slider">
				<image class="back-image" :src="puzzleBackground"></image>
				<image v-if="!ifSuccess" class="back-re" src="/static/images/verificationCode/refresh.png" @click="dealPuzzleParams"></image>
				<image id="lightId" class="puzzle-image-light" :style="{left:puzzleLeft+'rpx',top:puzzleTop+'rpx'}" src="/static/images/verificationCode/lightPuzzle.png"></image>
				<view class="view-box-slider" v-if="!ifSuccess">
					向右拖动滑块填充拼图
				</view>
				<view class="view-box-slider-success" v-if="ifSuccess">
					已完成
				</view>
				<movable-area class="area-box" :style="{height:puzzleLong+'rpx'}">
					<movable-view direction="horizontal" class="area-view-box" @touchend="touchendMethod">
						<image id="darkId" class="puzzle-image" src="/static/images/verificationCode/darkPuzzle.png"></image>
						<image class="slider-image" :src="`/static/images/verificationCode/${ifSuccess?'slidingCompleted':'notSliding'}.png`"></image>
					</movable-view>
				</movable-area>
			</view>
		</uni-popup>
	</view>
</template>

<script setup>
	import { ref, computed, onMounted, getCurrentInstance } from "vue";
	import { onLoad, onUnload } from "@dcloudio/uni-app";
	const instance = getCurrentInstance();

	//滑动验证参数
	const sliderPop = ref(null);
	const puzzleLeft = ref(0);
	const puzzleTop = ref(0);
	const puzzleLong = ref(0);
	const puzzleBackground = ref('/static/images/verificationCode/back_1.jpg');
	const verificationAttempts = ref(0);
	const timer = ref(null);
	const ifSuccess = ref(false);

	const emit = defineEmits(['close', 'dealCode']);

	const changePop = (e) => {
		if (!e.show) {
			emit('close');
		}
	}


	const touchendMethod = (e) => {
		if (ifSuccess.value) return
		// console.log("e: " + JSON.stringify(e));
		const query = uni.createSelectorQuery().in(instance);
		uni.createSelectorQuery()
			.selectAll("#lightId, #darkId")
			.boundingClientRect((data) => {
				// console.log("------------------------------data: " + JSON.stringify(data));
				if (data && data.length >= 2) {
					const lightElement = data[0];
					const darkElement = data[1];
					const positionDiff = Math.abs(lightElement.left - darkElement.left);
					if (positionDiff <= 5) {
						ifSuccess.value = true;
						emit('dealCode');
						uni.showToast({ title: '验证成功' })
						timer.value = setTimeout(() => {
							sliderPop.value.close();
						}, 1500);
					} else {
						console.log('验证失败:');
						verificationAttempts.value++;
						if (verificationAttempts.value >= 5) {
							verificationAttempts.value = 0;
							dealPuzzleParams();
							uni.showToast({
								title: '验证失败次数过多，已重新生成',
								icon: 'none',
								duration: 2000
							});
						}
					}
				}
			})
			.exec();
	};

	const dealPuzzleParams = () => {
		try {
			puzzleTop.value = Math.floor(Math.random() * (200 - 150 + 1)) + 150;
			puzzleLeft.value = Math.floor(Math.random() * (430 - 310 + 1)) + 310;
			puzzleLong.value = 498 - puzzleTop.value;
			const randomNum = Math.floor(Math.random() * 6) + 1;
			puzzleBackground.value = `/static/images/verificationCode/back_${randomNum}.jpg`;
			// console.log('拼图参数设置完成:', {
			// 	left: puzzleLeft.value,
			// 	top: puzzleTop.value,
			// 	long: puzzleLong.value,
			// 	background: puzzleBackground.value
			// });
		} catch (error) {
			console.error('设置拼图参数失败:', error);
			puzzleLeft.value = 175;
			puzzleTop.value = 370;
			puzzleLong.value = 128;
			puzzleBackground.value = '/static/images/verificationCode/back_1.jpg';
		}
	};

	onMounted(() => {
		sliderPop.value.open();
	});
	onLoad(() => {
		dealPuzzleParams();
	});
	onUnload(() => {
		if (timer.value) {
			clearTimeout(timer.value);
			timer.value = null;
		}
	});
</script>

<style scoped lang="scss">
	.page-slider {
		font-family: PingFangSC, PingFang SC;

		.view-slider {
			background: #FFFFFF;
			border-radius: 12rpx;
			backdrop-filter: blur(10px);
			padding: 16rpx 16rpx 36rpx;
			position: relative;
			display: flex;
			flex-direction: column;


			.back-image {
				width: 620rpx;
				height: 350rpx;
				border-radius: 12rpx;
			}

			.back-re {
				width: 68rpx;
				height: 68rpx;
				position: absolute;
				right: 30rpx;
				top: 32rpx;
				z-index: 20;
			}



			.puzzle-image-light {
				width: 112rpx;
				height: 112rpx;
				position: absolute;
				// top: 200rpx;
				// left: 310rpx;
				z-index: 20;
			}

			.slider-image {
				width: 116rpx;
				height: 104rpx;
			}

			.puzzle-image {
				width: 112rpx;
				height: 112rpx;
			}

			.view-box-slider {
				width: 620rpx;
				height: 96rpx;
				background: #F8F8F8;
				border-radius: 12rpx;
				border: 2rpx solid #D8D8D8;
				margin-top: 30rpx;
				font-weight: 400;
				font-size: 28rpx;
				color: #2C2E3A;
				line-height: 40rpx;
				display: flex;
				align-items: center;
				justify-content: center;
			}

			.view-box-slider-success {
				width: 620rpx;
				height: 96rpx;
				background: rgba(255, 196, 0, 0.08);
				box-shadow: 2rpx -2rpx 8rpx 0rpx #D2D2D2;
				border-radius: 12rpx;
				border: 1rpx solid #FFC400;
				margin-top: 30rpx;
				font-weight: 400;
				font-size: 28rpx;
				color: #FFC400;
				line-height: 40rpx;
				display: flex;
				align-items: center;
				justify-content: center;
			}

			.area-box {
				width: 530rpx;
				// height: 298rpx;
				position: absolute;
				bottom: 30rpx;
				display: flex;
				// outline: 1rpx solid red;

				.area-view-box {
					height: 100%;
					width: 116rpx;
					display: flex;
					flex-direction: column;
					align-items: center;
					justify-content: space-between;
				}
			}
		}
	}
</style>