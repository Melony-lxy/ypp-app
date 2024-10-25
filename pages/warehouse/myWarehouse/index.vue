<template>
	<view class="normal-login-container">
		<view class="view-my">
			<text class="text-my-title">我的仓库</text>
			<label v-if="isRuku==true" class="label-my">
				<image class="image-my" src="../../../static/images/warehouse/add.png"></image>
				<text class="text-my-add" @click="jumpAdd()">添加宝贝</text>
			</label>
		</view>
		<view class="view-member">
			<view class="view-member-head">
				<text class="text-gchy">共创会员</text>
				<text class="text-gchy-why">什么是共创会员</text>
				<image @click="jumpDriect" class="image-wenhao" src="../../../static/images/warehouse/question_mark.png"></image>
			</view>
			<view v-if="isMember==false" class="view-white">
				<view class="view-white-line">
					<image class="image-avatar" :src="avatar"></image>
					<text class="text-nickname-pt">{{name}}</text>
					<label class="label-to-member"><text class="text-to-member">成为共创会员</text></label>
				</view>
				<view class="view-invite-intro-div">
					<text class="text-invite-intro">成为共创会员，邀请他人注册，分享发展红利</text>
				</view>
			</view>
			<view v-if="isMember==true" class="view-white">
				<view class="view-white-line">
					<image class="image-avatar" src="../../../static/images/warehouse/deafult_avatar.png"></image>
					<image class="image-v" src="../../../static/images/warehouse/member.png"></image>
					<view class="view-member-div">
						<text class="text-nickname-member">{{name}}</text>
						<text class="text-member-code">会员码: 088880001</text>
					</view>
					<label class="label-invite"><text class="text-invite">立即邀请</text></label>
				</view>
				<view class="view-invite-count-div">
					<text class="text-invite-count">已邀请人数：0</text>
				</view>
			</view>
		</view>
		<image v-if="isRuku==false" class="image-placeholder"
			src="../../../static/images/warehouse/placeholder_image.png"></image>
		<text v-if="isRuku==false" class="text-shp">仓库里还没宝贝呢，立马上新好品吧</text>
		<label @click="jumpAdd()" v-if="isRuku==false" class="label-add-baby"><text
				class="text-add-baby">添加宝贝</text></label>
		<Pagination v-if="isRuku==true" :height="1000" :width="694" :noMoreData="noMoreData" @onRefresh="handleRefresh"
			@onLoadMore="handleLoadMore">
			<!-- 父组件通过插槽传入的内容 -->
			<view v-for="item in items" :key="item.id" class="view-table">
				<view v-if="item.productCategoryId === BanknoteCaregoryEnum.LOONG_2024_BANKNOTE.code"
					class="loong-view">
					<view class="loong-big">
						<image class="image-loong" :src="item.imageUrls[0]"></image>
						<view class="loong-right">
							<text class="loong-taxt-category">{{item.productName}}</text>
							<text class="loong-taxt-stock">库存{{item.stock}}</text>
							<label class="loong-label" @click="clickDelete">删除</label>
							<label class="loong-label" @click="cilckRecord">记录</label>
							<label class="loong-label">详情</label>
						</view>
					</view>
					<view class="loong-little">
						<text class="loong-type-num">类型/数量</text>
						<view class="loong-bank-big">
							<view class="view-san">
								<label class="label-san-name">{{item.jsonObject.san.name}}</label>
								<view class="view-little-num-image" @click="check(1,item.jsonObject.san.countList)">
									<text class="text-san-num"
										:style="{ color: san }">x{{item.jsonObject.san.allCount}}</text>
									<image class="image-san-driect" :src="pic1"></image>
								</view>
							</view>
							<view class="view-san">
								<label class="label-san-name">{{item.jsonObject.shi.name}}</label>
								<view class="view-little-num-image" @click="check(2,item.jsonObject.shi.countList)">
									<text class="text-san-num"
										:style="{ color: shi }">x{{item.jsonObject.shi.allCount}}</text>
									<image class="image-san-driect" :src="pic2">
									</image>
								</view>
							</view>
							<view class="view-san">
								<label class="label-san-name">{{item.jsonObject.bai.name}}</label>
								<view class="view-little-num-image" @click="check(3,item.jsonObject.bai.countList)">
									<text class="text-san-num"
										:style="{ color: bai }">x{{item.jsonObject.bai.allCount}}</text>
									<image class="image-san-driect" :src="pic3">
									</image>
								</view>
							</view>
						</view>
						<image class="image-driect" src="../../../static/images/warehouse/direct.png"></image>
						<view class="loong-bank-little">
							<label
								v-for="litleItem in (tagLittleList.length==0?item.jsonObject.san.countList:tagLittleList)"
								:key="litleItem.id" class="label-tag">
								<text class="text-tag-name">{{litleItem.name}}</text><text
									class="text-tag-num">x{{litleItem.count}}</text>
							</label>
						</view>
					</view>
				</view>
			</view>
		</Pagination>
		<view>
			<uni-popup ref="popup" type="bottom">
				<view class="view-popup">
					<view class="popup-header">
						<text class="text-title">删除</text>
						<image @click="closePopup" class="image-cha" src="/static/images/head/close_grey.png"></image>
					</view>
					<text class="text-tishi">选择删除模式</text>
					<view class="popup-content">
						<image class="image-cha" @click="clickText" src="/static/images/warehouse/text_delete.png">
						</image>
						<image class="image-cha" @click="clickPhoto" src="/static/images/warehouse/photo_delete.png">
						</image>
					</view>
				</view>
			</uni-popup>
		</view>
	</view>
</template>

<script setup>
	import storage from '@/utils/storage'
	import store from '@/store'
	import Pagination from '@/components/page/Pagination.vue';
	import {
		getWarehouseProductList
	} from '@/api/product/productTemp.js'
	import {
		ref,
		onMounted
	} from "vue";
	import {
		BanknoteCaregoryEnum
	} from '@/enum/BanknoteCaregory.js';

	//常规参数
	const name = ref(store.state.user.name);
	const avatar = ref(store.state.user.avatar);
	const ifLogin = ref(store.state.user.ifLogin);
	const isRuku = ref(true);
	const isMember = ref(true);
	const popupShow = ref(true);
	const popup = ref(null)

	const san = ref('#B6802B');
	const shi = ref('#ABABAB');
	const bai = ref('#ABABAB');
	const pic1 = ref('../../../static/images/warehouse/type_number_open.png');
	const pic2 = ref('../../../static/images/warehouse/type_number_close.png');
	const pic3 = ref('../../../static/images/warehouse/type_number_close.png');
	const tagLittleList = ref([]);

	//分页相关参数
	const items = ref([]);
	const pageSize = 15; // 每页数据条数
	const noMoreData = ref(false); // 无更多数据标志

	const fetchItems = (pageNum) => {
		return new Promise((resolve) => {
			getWarehouseProductList(pageNum, pageSize).then(res => {
				if (res.code == 200) {
					const newItems = res.data.rows;
					noMoreData.value = !res.data.hasNext;
					resolve(newItems);
				}
			})
		});
	};


	const check = (type, tagList) => {
		console.log(type)
		tagLittleList.value = tagList;
		if (type == 1) {
			san.value = '#B6802B'
			shi.value = '#ABABAB'
			bai.value = '#ABABAB'
			pic1.value = '../../../static/images/warehouse/type_number_open.png';
			pic2.value = '../../../static/images/warehouse/type_number_close.png';
			pic3.value = '../../../static/images/warehouse/type_number_close.png';

		} else if (type == 2) {
			san.value = '#ABABAB'
			shi.value = '#B6802B'
			bai.value = '#ABABAB'
			pic1.value = '../../../static/images/warehouse/type_number_close.png';
			pic2.value = '../../../static/images/warehouse/type_number_open.png';
			pic3.value = '../../../static/images/warehouse/type_number_close.png';
		} else if (type == 3) {
			san.value = '#ABABAB'
			shi.value = '#ABABAB'
			bai.value = '#B6802B'
			pic1.value = '../../../static/images/warehouse/type_number_close.png';
			pic2.value = '../../../static/images/warehouse/type_number_close.png';
			pic3.value = '../../../static/images/warehouse/type_number_open.png';
		} else {

		}
	};

	const jumpDriect = () => {
		uni.navigateTo({
			url: '/pages/warehouse/driect/index'
		});
	};
	const jumpAdd = () => {
		uni.navigateTo({
			url: '/pages/warehouse/addWarehouse/index'
		});
	};
	const clickText = () => {
		uni.navigateTo({
			url: '/pages/warehouse/deleteText/index'
		});
	};
	const clickPhoto = () => {
		uni.navigateTo({
			url: '/pages/warehouse/deletePhoto/index'
		});
	};
	const cilckRecord = () => {
		uni.navigateTo({
			url: '/pages/warehouse/record/index'
		});
	};




	const clickDelete = (e) => {
		popup.value.open()
	};
	const closePopup = () => {
		// TODO 做一些其他的事情，before-close 为 true 的情况下，手动执行 close 才会关闭对话框
		popup.value.close()
	}
	const confirm = (value) => {
		// 输入框的值
		console.log(value)
		// TODO 做一些其他的事情，手动执行 close 才会关闭对话框
		popup.value.close()
	}





	// 下拉刷新操作
	const handleRefresh = async (pageNum) => {
		console.log('刷新页码:', pageNum);
		const newItems = await fetchItems(pageNum);
		items.value = newItems;
	};

	// 上拉加载更多操作
	const handleLoadMore = async (pageNum) => {
		console.log('加载页码:', pageNum);
		const newItems = await fetchItems(pageNum);
		items.value = [...items.value, ...newItems]; // 追加新数据
	};

	const onLoad = () => {
		if (ifLogin.value == undefined ||
			ifLogin.value == null ||
			ifLogin.value == '' ||
			ifLogin.value == 0) {
			uni.reLaunch({
				url: '/pages/login'
			});
		} else {
			handleRefresh();
		}

	};


	onLoad();
</script>

<style lang="scss" scoped>
	page {
		background: #F8F8F8;
	}

	.normal-login-container {
		width: 100%;
		display: flex;
		flex-direction: column;
		align-items: center;

		.view-my {
			width: 750rpx;
			height: 204rpx;
			background: linear-gradient(217deg, #F1FCFF 0%, #FCEFD3 100%);
			background-image: url('../../../static/images/warehouse/head_image.png');
			display: flex;
			flex-direction: row;

			.text-my-title {
				display: inline-block;
				padding: 0;
				margin-top: 128rpx;
				width: 136rpx;
				height: 34rpx;
				font-family: PingFangSC, PingFang SC;
				font-weight: 500;
				font-size: 34rpx;
				color: #2C2E3A;
				line-height: 34rpx;
				text-align: center;
				font-style: normal;
				margin-left: 308rpx;
			}

			.label-my {
				margin-top: 120rpx;
				width: 162rpx;
				height: 52rpx;
				background: #FFC400;
				border-radius: 26rpx;
				display: flex;
				justify-content: center;
				align-items: center;
				margin-left: 116rpx;
				border-width: 0;

				.image-my {
					width: 18rpx;
					height: 18rpx;
				}

				.text-my-add {
					width: 104rpx;
					height: 26rpx;
					font-family: PingFangSC, PingFang SC;
					font-weight: 600;
					font-size: 22rpx;
					color: #FFFFFF;
					line-height: 26rpx;
					text-align: center;
					font-style: normal;
				}
			}
		}

		.view-member {
			margin-top: 14rpx;
			width: 714rpx;
			height: 280rpx;
			background-image: url('../../../static/images/warehouse/background_big.png');
			background-size: cover;
			background-position: center;
			background-repeat: no-repeat;

			.view-member-head {
				margin-top: 30rpx;

				.text-gchy {
					margin-left: 46rpx;
					width: 112rpx;
					height: 28rpx;
					font-family: PingFangSC, PingFang SC;
					font-weight: 500;
					font-size: 28rpx;
					color: #B76725;
					line-height: 28rpx;
					text-align: left;
					font-style: normal;
				}

				.text-gchy-why {
					width: 168rpx;
					height: 24rpx;
					font-family: PingFangSC, PingFang SC;
					font-weight: 400;
					font-size: 24rpx;
					color: #B76725;
					line-height: 24rpx;
					text-align: left;
					font-style: normal;
					margin-left: 10rpx;
					margin-right: 6rpx;
				}

				.image-wenhao {
					width: 24rpx;
					height: 24rpx;
				}
			}

			.view-white {
				background-image: url('../../../static/images/warehouse/background_white.png');
				background-size: cover;
				background-position: center;
				background-repeat: no-repeat;
				width: 662rpx;
				height: 176rpx;
				margin-top: 24rpx;
				margin-left: 25rpx;

				.view-white-line {
					display: flex;
					flex-wrap: nowrap;

					.image-avatar {
						width: 72rpx;
						height: 72rpx;
						margin-left: 20rpx;
						margin-top: 20rpx;
					}

					.image-v {
						width: 32rpx;
						height: 32rpx;
						margin-left: -30rpx;
						margin-top: 60rpx;
					}

					.text-nickname-pt {
						width: 282rpx;
						height: 30rpx;
						font-family: PingFangSC, PingFang SC;
						font-weight: 500;
						font-size: 29rpx;
						color: #2C2E3A;
						line-height: 30rpx;
						text-align: left;
						font-style: normal;
						margin-left: 10rpx;
						margin-top: 42rpx;
					}

					.label-to-member {
						width: 216rpx;
						height: 56rpx;
						background: #FFC400;
						border-radius: 28rpx;
						display: flex;
						justify-content: center;
						align-items: center;
						margin-left: 42rpx;
						margin-top: 28rpx;

						.text-to-member {
							width: 168rpx;
							height: 28rpx;
							font-family: PingFangSC, PingFang SC;
							font-weight: 600;
							font-size: 25rpx;
							color: #FFFFFF;
							line-height: 28rpx;
							text-align: center;
							font-style: normal;
						}
					}

					.view-member-div {
						margin-left: 20rpx;
						margin-top: 20rpx;
						display: flex;
						flex-wrap: wrap;
						width: 350rpx;

						.text-nickname-member {
							width: 282rpx;
							height: 30rpx;
							font-family: PingFangSC, PingFang SC;
							font-weight: 500;
							font-size: 29rpx;
							color: #2C2E3A;
							line-height: 30rpx;
							text-align: left;
							font-style: normal;
						}

						.text-member-code {
							width: 230rpx;
							height: 26rpx;
							font-family: PingFangSC, PingFang SC;
							font-weight: 400;
							font-size: 25rpx;
							color: #B76725;
							line-height: 26rpx;
							text-align: left;
							font-style: normal;
							margin-top: 10rpx;
						}
					}

					.label-invite {
						width: 160rpx;
						height: 56rpx;
						background: #FFC400;
						border-radius: 28rpx;
						display: flex;
						justify-content: center;
						align-items: center;
						margin-left: 20rpx;
						margin-top: 28rpx;

						.text-invite {
							width: 112rpx;
							height: 28rpx;
							font-family: PingFangSC, PingFang SC;
							font-weight: 600;
							font-size: 20rpx;
							color: #FFFFFF;
							line-height: 28rpx;
							text-align: center;
							font-style: normal;
						}
					}
				}

				.view-invite-count-div {
					margin-left: 20rpx;
					margin-top: 24rpx;

					.text-invite-count {
						width: 172rpx;
						height: 26rpx;
						font-family: PingFangSC, PingFang SC;
						font-weight: 400;
						font-size: 26rpx;
						color: #ABABAB;
						line-height: 26rpx;
						text-align: left;
						font-style: normal;
					}
				}

				.view-invite-intro-div {
					width: 618rpx;
					height: 52rpx;
					background: rgb(230, 204, 175, 0.3);
					border-radius: 8rpx;
					margin-top: 16rpx;
					margin-left: 8rpx;
					display: flex;
					align-items: center;

					.text-invite-intro {
						width: 560rpx;
						height: 28rpx;
						font-family: PingFangSC, PingFang SC;
						font-weight: 400;
						font-size: 28rpx;
						color: #B76725;
						line-height: 28rpx;
						text-align: left;
						font-style: normal;
						margin-left: 12rpx;
					}
				}
			}
		}

		.image-placeholder {
			width: 268rpx;
			height: 218rpx;
			margin-top: 54rpx;
		}

		.text-shp {
			width: 448rpx;
			height: 28rpx;
			font-family: PingFangSC, PingFang SC;
			font-weight: 400;
			font-size: 28rpx;
			color: #2C2E3A;
			line-height: 28rpx;
			text-align: center;
			font-style: normal;
			margin-top: 6rpx;
		}

		.label-add-baby {
			width: 296rpx;
			height: 76rpx;
			background: #FFC400;
			border-radius: 40rpx;
			margin-top: 80rpx;
			display: flex;
			justify-content: center;
			align-items: center;

			.text-add-baby {
				width: 120rpx;
				height: 30rpx;
				font-family: PingFangSC, PingFang SC;
				font-weight: 600;
				font-size: 30rpx;
				color: #FFFFFF;
				line-height: 30rpx;
				text-align: center;
				font-style: normal;
			}
		}

		.view-table {
			.loong-view {
				width: 694rpx;
				// height: 594rpx;

				.loong-big {
					width: 694rpx;
					height: 224rpx;
					background: #FFFFFF;
					box-shadow: 0rpx 6rpx 8rpx 0rpx rgba(44, 46, 58, 0.05);
					border-radius: 12rpx;
					display: flex;
					flex-direction: row;

					.image-loong {
						width: 160rpx;
						height: 160rpx;
						border-radius: 12rpx;
						margin-left: 20rpx;
						margin-top: 32rpx;
					}

					.loong-right {
						margin-left: 16rpx;
						margin-top: 32rpx;
						width: 474rpx;
						height: 160rpx;

						.loong-taxt-category {
							width: 474rpx;
							height: 30rpx;
							font-family: PingFangSC, PingFang SC;
							font-weight: 600;
							font-size: 30rpx;
							color: #2C2E3A;
							line-height: 30rpx;
							text-align: left;
							font-style: normal;
							display: block;
						}

						.loong-taxt-stock {
							margin-top: 24rpx;
							margin-bottom: 26rpx;
							width: 200rpx;
							height: 24rpx;
							font-family: PingFangSC, PingFang SC;
							font-weight: 400;
							font-size: 24rpx;
							color: #ABABAB;
							line-height: 24rpx;
							text-align: left;
							font-style: normal;
							display: block;
						}

						.loong-label {
							width: 108rpx;
							height: 56rpx;
							border-radius: 12rpx;
							border: 2rpx solid #D8D8D8;
							display: inline-flex;
							margin-left: 45rpx;
							font-family: PingFangSC, PingFang SC;
							font-weight: 400;
							font-size: 28rpx;
							color: #2C2E3A;
							line-height: 28rpx;
							justify-content: center;
							align-items: center;
							font-style: normal;
						}
					}
				}

				.loong-little {
					width: 662rpx;
					margin-left: 16rpx;
					background: #FFFFFF;
					box-shadow: 0rpx 0rpx 8rpx 0rpx rgba(44, 46, 58, 0.05);
					border-radius: 0rpx 0rpx 12rpx 12rpx;
					padding-bottom: 30rpx;
					padding-left: 24rpx;

					.loong-type-num {
						display: inline-block;
						margin-top: 24rpx;
						margin-bottom: 16rpx;
						width: 108rpx;
						height: 24rpx;
						font-family: PingFangSC, PingFang SC;
						font-weight: 400;
						font-size: 24rpx;
						color: #ABABAB;
						line-height: 24rpx;
						text-align: left;
						font-style: normal;
					}

					.loong-bank-big {
						width: 614rpx;
						height: 90rpx;
						display: flex;
						flex-direction: row;
						justify-content: space-between;
						// border-style: dashed;

						.view-san {
							width: 188rpx;
							height: 90rpx;

							.label-san-name {
								width: 188rpx;
								height: 50rpx;
								background: #F8F8F8;
								border-radius: 12rpx;
								display: inline-flex;
								justify-content: center;
								align-items: center;
								font-family: PingFangSC, PingFang SC;
								font-weight: 400;
								font-size: 26rpx;
								color: #2C2E3A;
								line-height: 26rpx;
								font-style: normal;
							}

							.view-little-num-image {
								margin-top: 10rpx;
								display: flex;
								justify-content: center;
								align-items: center;
								width: 188rpx;
								// border-style: dashed;

								.text-san-num {
									height: 24rpx;
									font-family: PingFangSC, PingFang SC;
									font-weight: 500;
									font-size: 24rpx;
									// color: #B6802B;
									// color: #ABABAB;
									line-height: 24rpx;
									text-align: left;
									font-style: normal;
								}

								.image-san-driect {
									width: 14rpx;
									height: 10rpx;
									margin-left: 8rpx;
								}
							}
						}
					}

					.image-driect {
						width: 38rpx;
						height: 16rpx;
						display: block;
						margin-left: 510rpx;
					}

					.loong-bank-little {
						width: 614rpx;
						background-color: rgba(200, 136, 46, 0.1);

						display: flex;
						flex-wrap: wrap;
						/* 如果 label 太多，自动换行 */
						justify-content: space-between;
						/* 让 label 之间均匀分布 */
						padding: 10rpx;

						.label-tag {
							// width: 172rpx;
							height: 50rpx;
							background: #FFFFFF;
							border-radius: 12rpx;
							margin: 10rpx;
							display: inline-block;
							/* 保证 label 是内联块级元素 */
							margin-bottom: 10rpx;
							/* 控制上下间距 */
							padding: 12rpx 28rpx;
							text-align: center;

							.text-tag-name {
								font-family: PingFangSC, PingFang SC;
								font-weight: 400;
								font-size: 26rpx;
								color: #C8882F;
								line-height: 26rpx;
								text-align: left;
								font-style: normal;
							}

							.text-tag-num {
								font-family: PingFangSC, PingFang SC;
								font-weight: 400;
								font-size: 26rpx;
								color: #ABABAB;
								line-height: 26rpx;
								text-align: left;
								font-style: normal;
							}
						}

					}
				}
			}
		}

		.view-popup {
			width: 750rpx;
			height: 574rpx;
			background: #F8F8F8;
			border-radius: 20rpx 20rpx 0rpx 0rpx;
			display: flex;
			flex-direction: column;

			.popup-header {
				display: flex;
				// flex-direction: row;
				align-items: center;
				margin-top: 34rpx;
				margin-left: 348rpx;

				.text-title {
					font-family: PingFangSC, PingFang SC;
					font-weight: 600;
					font-size: 28rpx;
					color: #656565;
					line-height: 28rpx;
					text-align: left;
					font-style: normal;
				}

				.image-cha {
					width: 34rpx;
					height: 34rpx;
					margin-left: 270rpx;
				}
			}

			.text-tishi {
				display: block;
				margin-top: 34rpx;
				margin-left: 28rpx;
				font-family: PingFangSC, PingFang SC;
				font-weight: 600;
				font-size: 28rpx;
				color: #ABABAB;
				line-height: 28rpx;
				text-align: left;
				font-style: normal;
			}

			.popup-content {
				display: flex;
				flex-direction: row;
				margin-top: 30rpx;

				.image-cha {
					display: block;
					width: 336rpx;
					height: 276rpx;
					margin-left: 25rpx;
				}
			}


		}
	}
</style>