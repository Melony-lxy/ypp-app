<template>
	<view>
		<uni-popup ref="addPopRef" type="bottom" :safe-area="false" :mask-click="false">
			<view class="view-add-pop">
				<view class="view-head">
					<image @click="clickCloseAdd()" src="/static/images/head/back_image.png" class="back-image"></image>
					<view class="view-name">{{titleName}}</view>
				</view>
				<view class="view-body">
					<view class="view-border-border" v-if="props.recognitionType == '1'">
						<image class="image-shibie-iamge" :src="shibie_image"></image>
						<image class="image-scan" :class="{ 'paused': isPaused }" src="/static/images/warehouse/addWarehouse/scan.png"></image>
					</view>
					<view class="classification-view-name">{{props.productName}}</view>
					<view class="view-biaoti" v-if="props.recognitionType == '2'">输入号码识别</view>
					<view class="view-jieshi" v-if="props.recognitionType == '2'">*冠号之间支持空格、逗号、顿号区分号码</view>
					<textarea v-if="props.recognitionType == '2'" v-model="textNt" @input="onInputChange" class="textarea-shuru" maxlength="-1" placeholder="请输入要识别的冠号" placeholder-style="font-weight: 400;font-size: 28rpx;color: #ABABAB;line-height: 28rpx;margin-left:10rpx;"></textarea>
					<view class="view-biaoti">选择号码规格</view>
					<view class="view-banknote-type">
						<view class="view-tag">
							<view class="view-select-box" @click="clickSelect(index)" v-for="(item,index) in banknoteTypeList">
								<view v-if="index != selectIndex" class="view-select-quan">
								</view>
								<image v-if="index == selectIndex" class="image-selected" src="/static/images/first/selected.png"></image>
								<text class="text-type">{{item}}</text>
							</view>
						</view>
						<view class="view-tag2">
							<view class="view-select-box" @click="clickSelect(8)">
								<view v-if="8 != selectIndex" class="view-select-quan"></view>
								<image v-if="8 == selectIndex" class="image-selected" src="/static/images/first/selected.png"></image>
								<text class="text-type">连号</text>
							</view>
							<input v-model="joinNum" placeholder="输入数量" type="number" class="input-text" placeholder-style="font-weight: 400;font-size: 28rpx;color: #ABABAB;line-height: 28rpx;margin-left:10rpx;" />
						</view>
					</view>
				</view>
				<view class="view-foot">
					<label class="label-button" @click="clickResetNum()">{{buttonName}}</label>
					<label class="label-button" @click="clickRecognition()">识别号码</label>
				</view>
			</view>
		</uni-popup>
		<uni-popup ref="listPopRef" type="bottom" :safe-area="false" :mask-click="false">
			<view class="view-add-pop">
				<view class="view-head">
					<image @click="clickCloseList()" src="/static/images/head/close.png" class="image-cha"></image>
					<view class="view-name">{{titleName}}</view>
				</view>
				<view class="view-body">
					<view class="view-biaoti">已识别冠号</view>
					<view class="view-list-box" v-for="item in 20">
						<image v-if="props.recognitionType == '1'" class="image-haoma" :src="shibie_image"></image>
						<view class="view-zhang">共识别到25张</view>
						<view class="view-delete">
							<image class="image-delete" src="/static/images/head/yellow_delete.png"></image>
							<text class="text-delete">删除</text>
						</view>
						<view class="view-num-box">
							<text v-for="num in 100">J088888888</text>
						</view>
					</view>
				</view>
				<view class="view-foot">
					<label class="label-button" @click="clickGoonAdd()">继续添加</label>
					<label class="label-button" @click="clickMergeNum()">合并号码</label>
				</view>
			</view>
		</uni-popup>
	</view>

</template>

<script setup>
	import { ref, onMounted } from 'vue';
	import { onLoad, onShow } from "@dcloudio/uni-app";

	const addPopRef = ref(null);
	const listPopRef = ref(null);
	const stageNum = ref(1);
	const titleName = ref('');
	const buttonName = ref('');
	const shibie_image = ref('/static/images/warehouse/loonge_example.png');
	const isPaused = ref(false);

	const banknoteTypeList = ref(['散钞', '标十', '标二十', '标百', '十连', '二十连', '百连', '捆货']);
	const selectIndex = ref(0);
	const joinNum = ref('');

	const textNt = ref('');

	const props = defineProps({
		classificationId: {
			type: String,
			default: '',
		},
		productName: {
			type: String,
			default: '',
		},
		//识别类型  1图片识别  2文本识别
		recognitionType: {
			type: String,
			default: '',
		},
	});
	const emit = defineEmits(['updateNumbers', 'close']);

	// 输入框内容变化时的处理函数
	const onInputChange = (event) => {
		let input = event.detail.value;
		// 移除已有的顿号（如果存在）
		input = input.replace(/、/g, '');
		// inputValue.value = input; // 更新原始输入值
		textNt.value = addComma(input); // 更新格式化后的值
	};

	// 添加顿号的函数，每10个字符插入一个顿号
	const addComma = (input) => {
		let result = '';
		for (let i = 0; i < input.length; i += 10) {
			result += input.slice(i, i + 10) + '、';
		}
		return result.slice(0, -1); // 去掉最后一个多余的顿号
	};

	const clickSelect = (index) => {
		selectIndex.value = index;
	};
	const clickRecognition = () => {
		stageNum.value = 2;
		addPopRef.value.close();
		listPopRef.value.open();
	};
	const clickResetNum = () => {
		if (props.recognitionType == '1') {

		} else if (props.recognitionType == '2') {

		} else {

		}
	};

	const clickCloseAdd = () => {
		addPopRef.value.close();
		if (stageNum.value == 1) {
			emit('close');
		} else {
			listPopRef.value.open();
		}
	};
	const clickCloseList = () => {
		listPopRef.value.close();
		emit('close');
	};
	const clickGoonAdd = () => {
		addPopRef.value.open();
		listPopRef.value.close();
	};
	const clickMergeNum = () => {
		emit('close');
		let objVo = {};
		emit('updateNumbers', objVo);
	};

	onLoad(() => {
		uni.setStorageSync('productType', props.classificationId);
		if (props.recognitionType == '1') {
			titleName.value = '添加图片识别号码';
			buttonName.value = '重新上传';
		} else if (props.recognitionType == '2') {
			titleName.value = '号码输入识别';
			buttonName.value = '重置号码';
		} else {
			titleName.value = '未知';
			buttonName.value = '未知';
		}
	});

	onMounted(() => {
		addPopRef.value.open();
		// listPopRef.value.open();
	});
</script>

<style scoped lang="scss">
	@keyframes scan-animation {
		0% {
			top: 0%;
		}

		100% {
			top: 85%;
		}
	}

	.view-add-pop {
		width: 750rpx;
		height: 80vh;
		background: #F8F8F8;
		font-family: PingFangSC, PingFang SC;
		border-radius: 20rpx 20rpx 0rpx 0rpx;
		display: flex;
		flex-direction: column;

		.view-head {
			width: 750rpx;
			height: 48rpx;
			margin-top: 28rpx;
			display: flex;
			flex-direction: row;
			align-items: center;

			.back-image {
				width: 48rpx;
				height: 48rpx;
				margin-left: 16rpx;
			}

			.image-cha {
				width: 30rpx;
				height: 30rpx;
				margin-left: 26rpx;
			}

			.view-name {
				font-weight: 600;
				font-size: 32rpx;
				color: #656565;
				line-height: 32rpx;
				margin-left: 16rpx;
			}
		}

		.view-body {
			flex: 1;
			overflow-y: auto;
			padding: 24rpx 28rpx 0;

			.view-biaoti {
				font-weight: 600;
				font-size: 28rpx;
				color: #2C2E3A;
				line-height: 28rpx;
				margin-top: 28rpx;
			}

			.view-border-border {
				width: 138rpx;
				height: 138rpx;
				background: #F8F8F8;
				border-radius: 12rpx;
				background-image: url('../../../static/images/warehouse/addWarehouse/border_image.png');
				background-size: cover;
				background-position: center;
				background-repeat: no-repeat;
				position: relative;
				overflow: hidden;
				display: flex;
				align-items: center;
				justify-content: center;
				margin-bottom: 20rpx;

				.image-shibie-iamge {
					width: 114rpx;
					height: 114rpx;
				}

				.image-scan {
					width: 188rpx;
					height: 70rpx;
					position: absolute;
					animation: scan-animation 1s infinite alternate;
					left: 0;

					&.paused {
						animation-play-state: paused;
					}
				}
			}

			.view-jieshi {
				font-weight: 400;
				font-size: 24rpx;
				color: #ABABAB;
				line-height: 28rpx;
				margin-top: 16rpx;
			}

			.textarea-shuru {
				width: 694rpx;
				height: 226rpx;
				background: #FFFFFF;
				border-radius: 10rpx;
				border: 1rpx solid #DFE0E3;
				margin-top: 20rpx;
				padding: 28rpx 20rpx;
				font-weight: 400;
				font-size: 28rpx;
				color: #2C2E3A;
				line-height: 28rpx;
				text-justify: center;
			}

			.classification-view-name {
				width: 694rpx;
				height: 100rpx;
				padding-left: 20rpx;
				background: #FFFFFF;
				border-radius: 12rpx;
				font-weight: 400;
				font-size: 28rpx;
				color: #ABABAB;
				line-height: 28rpx;
				display: flex;
				align-items: center;
			}

			.view-banknote-type {
				width: 694rpx;
				// border: 1rpx solid;
				margin-top: 20rpx;
				background: #F8F8F8;
				display: flex;
				flex-direction: column;


				.view-tag {
					width: 694rpx;
					height: 188rpx;
					background: #FFFFFF;
					border-radius: 12rpx;
					display: flex;
					flex-wrap: wrap;
					align-content: space-around;

					.view-select-box {
						display: inline-flex;
						margin: 25rpx 25rpx;
						width: 120rpx;

						.view-select-quan {
							width: 28rpx;
							height: 28rpx;
							border: 2rpx solid #ABABAB;
							border-radius: 100%;

						}

						.text-type {
							font-weight: 600;
							font-size: 28rpx;
							color: #2C2E3A;
							line-height: 28rpx;
							text-align: left;
							font-style: normal;
							margin-left: 8rpx;
						}

						.image-selected {
							width: 28rpx;
							height: 28rpx;
						}
					}
				}

				.view-tag2 {
					width: 694rpx;
					height: 208rpx;
					background: #FFFFFF;
					border-radius: 12rpx;
					margin-top: 20rpx;
					display: flex;
					flex-wrap: wrap;
					flex-direction: column;

					.view-select-box {
						display: inline-flex;
						margin-left: 25rpx;
						margin-top: 36rpx;
						margin-bottom: 28rpx;
						width: 120rpx;

						.view-select-quan {
							width: 28rpx;
							height: 28rpx;
							border: 2rpx solid #ABABAB;
							border-radius: 100%;

						}

						.text-type {
							font-weight: 600;
							font-size: 28rpx;
							color: #2C2E3A;
							line-height: 28rpx;
							text-align: left;
							font-style: normal;
							margin-left: 8rpx;
						}

						.image-selected {
							width: 28rpx;
							height: 28rpx;
						}
					}

					.input-text {
						width: 654rpx;
						height: 80rpx;
						background: #F8F8F8;
						border-radius: 12rpx;
						margin-left: 20rpx;
						padding: 26rpx 20rpx;
						font-weight: 400;
						font-size: 28rpx;
						line-height: 28rpx;
					}
				}
			}

			.view-list-box {
				width: 694rpx;
				background: #FFFFFF;
				border-radius: 12rpx;
				padding: 24rpx 20rpx;
				margin-top: 20rpx;
				display: flex;
				flex-direction: column;
				position: relative;

				.image-haoma {
					width: 114rpx;
					height: 114rpx;
					border-radius: 12rpx;
					margin-bottom: 20rpx;
				}

				.view-zhang {
					font-weight: 600;
					font-size: 26rpx;
					color: #BF7D00;
					line-height: 26rpx;
				}

				.view-delete {
					display: flex;
					align-items: center;
					position: absolute;
					right: 20rpx;
					top: 24rpx;

					.image-delete {
						width: 24rpx;
						height: 32rpx;
					}

					.text-delete {
						font-weight: 600;
						font-size: 28rpx;
						color: #FFC400;
						line-height: 28rpx;
						margin-left: 4rpx;
					}
				}


				.view-num-box {
					font-weight: 400;
					font-size: 28rpx;
					color: #2C2E3A;
					line-height: 40rpx;
					margin-top: 20rpx;
					display: flex;
					flex-direction: row;
					flex-wrap: wrap;
					max-height: 240rpx;
					overflow-y: auto;

					text:not(:last-child)::after {
						content: '、';
					}
				}
			}

		}

		.view-foot {
			width: 750rpx;
			height: 160rpx;
			background: #FFFFFF;
			box-shadow: 0rpx -2rpx 0rpx 0rpx #F8F8F8;
			display: flex;
			flex-direction: row;
			align-items: center;
			justify-content: space-around;
			font-weight: 400;
			font-size: 30rpx;
			line-height: 30rpx;

			.label-button {
				width: 320rpx;
				height: 84rpx;
				display: flex;
				flex-direction: row;
				align-items: center;
				justify-content: center;


				&:first-child {
					border-radius: 42rpx;
					border: 2rpx solid #D8D8D8;
					color: #2C2E3A;
				}

				&:last-child {
					background: #FFC400;
					border-radius: 42rpx;
					color: #FFFFFF;
				}
			}
		}
	}
</style>