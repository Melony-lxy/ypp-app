<template>
	<div class="product-box" v-if="isShow" :class="!productInfo.img && 'noImg'">
		<image v-if="productInfo.img" class="image-product" :src="productInfo.img"></image>
		<p class="text-black">{{ productInfo.productName }}</p>
		<p class="text-grey1" v-if="productInfo.descriptionDetails">{{ productInfo.descriptionDetails }}</p>
		<p v-if="productInfo.numStrs" class="text-grey1">{{ productInfo.numStrs }}</p>
		<p class="text-red">¥{{ productInfo.totalSellingPrice }}</p>
		<image class="image-close" src="/static/images/head/close_grey.png" @click="handleClose"></image>
		<div class="div-button" @click="sendProduct">发送商品</div>
	</div>
</template>

<script lang="ts" setup>
	import TUIChatEngine, {
		TUIStore,
		StoreName,
		IConversationModel,
		TUIChatService,
		SendMessageParams,
		SendMessageOptions,
	} from '@tencentcloud/chat-uikit-engine';
	import { ref } from '../../../adapter-vue';
	import { CHAT_MSG_CUSTOM_TYPE } from '../../../constant';
	import { isEnabledMessageReadReceiptGlobal } from '../utils/utils';
	import OfflinePushInfoManager, { IOfflinePushInfoCreateParams } from '../offlinePushInfoManager/index';

	const currentConversation = ref<IConversationModel>();
	const isShow = ref(true);
	const productInfo = ref(uni.getStorageSync('publish_pro_info'));

	TUIStore.watch(StoreName.CONV, {
		currentConversation: (conversation : IConversationModel) => {
			currentConversation.value = conversation;
		},
	});

	const handleClose = () => {
		isShow.value = false;
	};

	const sendProduct = () => {
		const payload = {
			data: JSON.stringify({
				businessID: CHAT_MSG_CUSTOM_TYPE.PRODUCT,
				version: 1,
				...productInfo.value
			}),
			description: '[商品信息]',
			extension: '[商品信息]',
		};

		const options = {
			to: currentConversation?.value?.groupProfile?.groupID
				|| currentConversation?.value?.userProfile?.userID,
			conversationType: currentConversation?.value?.type,
			payload,
			needReadReceipt: isEnabledMessageReadReceiptGlobal(),
		};

		const offlinePushInfoCreateParams : IOfflinePushInfoCreateParams = {
			conversation: currentConversation.value,
			payload: options.payload,
			messageType: TUIChatEngine.TYPES.MSG_CUSTOM,
		};

		const sendMessageOptions : SendMessageOptions = {
			offlinePushInfo: OfflinePushInfoManager.create(offlinePushInfoCreateParams),
		};

		TUIChatService.sendCustomMessage(options as SendMessageParams, sendMessageOptions);
		isShow.value = false;
	}
</script>

<style lang="scss" scoped>
	.product-box {
		height: 106px;
		background: #FFFFFF;
		// border: 1rpx solid;
		border-radius: 6px;
		margin: 0 16px 10px;
		padding: 14px 10px;
		display: flex;
		flex-direction: column;
		position: relative;
		font-family: PingFangSC, PingFang SC;
		overflow: hidden;
		padding-left: 80px;
		
		&.noImg { padding-left: 0;}
	}

	.image-product {
		width:61px;
		height: 78px;
		border-radius: 6px;
		position: absolute;
		top: 14px;
		left: 10px;
	}

	.div-button {
		background: #FFC400;
		border-radius: 14px;
		padding: 7px 14px;
		font-family: PingFangSC, PingFang SC;
		font-weight: 600;
		font-size: 13px;
		color: #FFFFFF;
		line-height: 13px;
		position: absolute;
		bottom: 13px;
		right: 10px;
	}

	.image-close {
		width: 12px;
		height: 12px;
		position: absolute;
		top: 14px;
		right: 10px;
	}

	.text-black {
		font-weight: 500;
		font-size: 14px;
		color: #2C2E3A;
		line-height: 14px;
	}

	.text-grey1 {
		// border: 1rpx solid;
		margin-top: 10px;
		font-weight: 400;
		font-size: 13px;
		color: #656565;
		line-height: 13px;
		overflow: hidden;
		text-overflow: ellipsis;
		display: -webkit-box;
		-webkit-line-clamp: 1;
		-webkit-box-orient: vertical;
	}

	.text-red {
		font-weight: 600;
		font-size: 17px;
		color: #FF5500;
		line-height: 16px;
		margin-top: 18px;
	}
</style>