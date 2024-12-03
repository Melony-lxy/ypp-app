<template>
	<view class="container">
		<view class="view-header">
			<image @click="clickBack" class="back-button" src="/static/images/head/back_image.png"></image>
			<text class="title-text">实名认证</text>
		</view>
		<view class="view-body">
			<view class="view-qxz">请先选择您的角色</view>
			<view class="view-rz-box" :class="selectType==1?'view-rz-box-selected':'view-rz-box-unselected'"
				@click="clickSelect(1)">
				<image class="image-gq"
					:src="selectType==1?'/static/images/information/personal_selected.png':'/static/images/information/personal_unselected.png'">
				</image>
				<text class="text-rz " :class="selectType==1?'text-rz-selected':'text-rz-unselected'">个人用户实名认证</text>
				<image v-if="selectType==1" class="image-dui" src="/static/images/information/name_select.png"></image>
			</view>
			<view class="view-rz-box" :class="selectType==2?'view-rz-box-selected':'view-rz-box-unselected'"
				@click="clickSelect(2)">
				<image class="image-gq"
					:src="selectType==2?'/static/images/information/enterprise_selected.png':'/static/images/information/enterprise_unselected.png'">
				</image>
				<text class="text-rz" :class="selectType==2?'text-rz-selected':'text-rz-unselected'">企业用户实名认证</text>
				<image v-if="selectType==2" class="image-dui" src="/static/images/information/name_select.png"></image>
			</view>
			<label class="label-qd" @click="clickJumpName">确定</label>
		</view>
	</view>
</template>

<script setup>
	import {
		ref
	} from 'vue';
	const selectType = ref(0)
	const clickBack = () => {
		uni.navigateBack({
			delta: 1
		});
	};
	const clickSelect = (typeVo) => {
		selectType.value = typeVo;
	};
	const clickJumpName = () => {
		if(selectType.value==1){
			uni.navigateTo({
				url: '/pages/information/personalNmaeAuth/index'
			});
		}else if(selectType.value==2){
			uni.navigateTo({
				url: '/pages/information/enterpriseNmaeAuth/index'
			});
		}else{
			uni.showToast({
				title: '请先选择实名认证的类型',
				icon: 'none'
			});
		}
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
			border-bottom: 4rpx solid #F3F3F3;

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
		}

		.view-body {
			flex: 1;
			display: flex;
			flex-direction: column;
			padding-left: 40rpx;


			.view-qxz {
				font-weight: 400;
				font-size: 30rpx;
				color: #2C2E3B;
				line-height: 30rpx;

				display: block;
				margin-top: 80rpx;
			}

			.view-rz-box-selected {
				background: rgba(255, 196, 0, 0.05);
				border: 2rpx solid #FFC400;
			}

			.view-rz-box-unselected {
				background: #FDFDFD;
				border: 2rpx solid #E8E8E9;
			}

			.view-rz-box {
				width: 670rpx;
				height: 240rpx;
				margin-top: 40rpx;
				border-radius: 12rpx;
				display: flex;
				flex-direction: row;
				align-items: center;
				position: relative;

				.image-gq {
					width: 216rpx;
					height: 216rpx;
					margin-left: 12rpx;
				}

				.view-dui {
					width: 34rpx;
					height: 30rpx;
					background: #FFC400;
					border-radius: 100%;

				}

				.image-dui {
					width: 34rpx;
					height: 30rpx;
					// background: #FFC400;
					position: absolute;
					top: 0;
					right: 0;

				}

				.text-rz {
					font-weight: 600;
					font-size: 32rpx;
					margin-left: 18rpx;
					line-height: 32rpx;
				}

				.text-rz-selected {
					color: #FFC400;
				}

				.text-rz-unselected {
					color: #2C2E3B;
				}
			}

			.label-qd {
				width: 670rpx;
				height: 104rpx;
				margin-top: 160rpx;
				background: #FFC400;
				border-radius: 52rpx;

				font-weight: 600;
				font-size: 34rpx;
				color: #FFFFFF;
				line-height: 34rpx;

				display: flex;
				justify-content: center;
				align-items: center;
			}

		}
	}
</style>