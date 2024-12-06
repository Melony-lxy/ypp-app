<template>
	<view class="container">
		<view class="view-header">
			<image @click="clickBack" class="back-button" src="/static/images/head/back_image.png"></image>
			<text class="title-text">热点咨讯</text>
		</view>
		<view class="view-body">
			<z-paging ref="paging" v-model="newsList" @query="queryList" :fixed="false" :default-page-no="0"
				:default-page-size="15">
				<template #refresher="{refresherStatus}">
					<customRefresher :status="refresherStatus" />
				</template>
				<template #loadingMoreNoMore>
					<customNomore />
				</template>

				<view class="view-little-box" v-for="item in newsList" @click="goToDetail(item)">
					<view class="content">
						<view class="main-title">{{ item.noticeTitle }}</view>
						<view class="sub-title">{{ item.noticeSubHead }}</view>
						<view class="time">{{ item.createTime }}</view>
					</view>
					<image v-if="item.noticeImageUrl" class="news-image" :src="item.noticeImageUrl"></image>
				</view>

			</z-paging>

		</view>
	</view>
</template>

<script setup>
	import {
		ref
	} from 'vue';
	import {
		onLoad
	} from "@dcloudio/uni-app";
	import customRefresher from '@/components/custom-refresher/custom-refresher.vue';
	import customNomore from '@/components/custom-nomore/custom-nomore.vue';
	import {
		getNoticeList
	} from '@/api/system/user.js';
	const newsList = ref([]);
	const paging = ref(null);
	const clickBack = () => {
		uni.navigateBack({
			delta: 1
		});
	};
	// 跳转详情页
	const goToDetail = (item) => {
		// console.log(JSON.stringify(item))
		if (item.jump == '0') {
			// console.log(item.noticeLink)
			let link = encodeURIComponent(JSON.stringify(item.noticeLink))
			// console.log(link)
			uni.navigateTo({
				url: '/pages/common/noticeview/index?noticeLink=' + link
			})
		} else if (item.jump == '1') {
			let content = encodeURIComponent(JSON.stringify(item.noticeContent))
			uni.navigateTo({
				url: '/pages/first/noticeDeatil/index?content=' + content + '&time=' + item.createTime +
					'&title=' + item.noticeTitle
			})
		}

	}

	const queryList = (pageNo, pageSize) => {
		getNoticeList({
			pageNum: pageNo,
			pageSize: pageSize
		}).then(res => {
			// console.log('res: ' + JSON.stringify(res))
			if (res.code == 200) {
				const newItems = res.data.rows;
				// newItems[1].noticeImageUrl ='';
					
				if (res.data.hasNext) {
					paging.value.completeByNoMore(newItems, false);
				} else {
					paging.value.completeByNoMore(newItems, true);
				}
			}

		}).catch(res => {
			// console.log('newsList: ' + JSON.stringify(newsList.value))
			paging.value.complete(false);
		})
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
			border-bottom: 2rpx solid #F3F3F3;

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
			// align-items: center;
			overflow: hidden;
			padding-left: 28rpx;

			.view-little-box {
				width: 694rpx;
				// flex: 0 0 210rpx;
				padding-top: 10rpx;
				padding-bottom: 10rpx;
				border-bottom: 2rpx solid #F3F3F3;
				display: flex;
				flex-direction: row;
				align-items: center;
				overflow: hidden;


				.content {
					flex: 1;
					display: flex;
					flex-direction: column;
					height: 182rpx;
					// align-items: center;
					justify-content: center;
					// border: 1rpx solid red;\
					margin-right: 26rpx;
					overflow: hidden;

					.main-title {
						width: 100%;
						font-family: PingFangSC, PingFang SC;
						font-weight: 500;
						font-size: 30rpx;
						color: #2C2E3A;
						line-height: 44rpx;

						overflow-x: hidden;
						text-overflow: ellipsis; // 超出显示省略号
						white-space: nowrap; // 不换行
					}

					.sub-title {
						width: 100%;
						font-family: PingFangSC, PingFang SC;
						font-weight: 400;
						font-size: 28rpx;
						color: #656565;
						line-height: 28rpx;
						margin-top: 12rpx;

						overflow-x: hidden;
						text-overflow: ellipsis; // 超出显示省略号
						white-space: nowrap; // 不换行
					}

					.time {
						font-family: PingFangSC, PingFang SC;
						font-weight: 400;
						font-size: 24rpx;
						color: #ABABAB;
						line-height: 24rpx;
						margin-top: 20rpx;
					}
				}

				.news-image {
					flex: 0 0 180rpx;
					height: 170rpx;
					border-radius: 12rpx;
					flex-shrink: 0;
					// border: 1rpx solid greenyellow;
				}
			}

		}
	}
</style>