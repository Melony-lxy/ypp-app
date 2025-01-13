<template>
	<view class="container">
		<view v-if="ifLogin==null||ifLogin==0" class="header">
			<text class="title">智能生肖钞号码管理</text>
			<label @click="jmupToLogin" class="login-btn">登录</label>
		</view>
		<view v-if="ifLogin==1" class="header2">
			<view class="view-avator" @click="jumpUpdateUser">
				<image class="image-avatar" :src="avatar"></image>
				<text class="title-name">{{nickName}}</text>
			</view>
			<image @click="clickSetting" class="image-setting" src="/static/images/home/setting.png"></image>
		</view>
		<view class="view-body">
			<view class="view-zixun" @click="jumpRedian">
				<image class="image-redian" src="/static/images/home/redian_zixun.png"></image>

				<swiper class="swiper-class" vertical :autoplay="true" :interval="3000" :duration="1000" circular>
					<swiper-item class="swiper-item-class" v-for="item in newsList">
						<text class="text-redian-ming">{{item.noticeTitle}}</text>
						<text class="text-redian-shijian">{{item.createTime}}</text>
					</swiper-item>
				</swiper>


				<image class="image-enter" src="/static/images/user/enter.png"></image>
			</view>
			<view class="button-area">
				<view class="btn-item1" @click="handleInput">
					<view class="view-shengyu1">
						<view class="text-shengyu1">今日剩余{{searchTimes}}次</view>
					</view>
					<image class="image-input" src="/static/images/home/input.png"></image>
					<label class="label-input">一键输入</label>
				</view>
				<view class="btn-item2" @click="handlePhoto">
					<view class="view-shengyu2">
						<view class="text-shengyu2">今日剩余{{searchTimes}}次</view>
					</view>
					<image class="image-photo" src="/static/images/home/photograph.png"></image>
					<label class="label-photo">一键拍照</label>
				</view>
			</view>
			<view class="warehouse-title"><image src="/static/images/home/warehouse-title.png"></image></view>
			<view class="section-box">
				<view class="warehouse" @click="clickManage">
					<image class="image-ai" src="/static/images/first/AISmart.png"></image>
				</view>
				<view @click="clickManage" class="warehouse-info">
					<view>一键管理号码，大数据配号，助力价值飞跃提升！</view>
					<uni-icons custom-prefix="custom-icon" color="#ABABAB" type="right" size="14"></uni-icons>
				</view>
			</view>
			
			<view class="sticky-box">
				<view class="menu-panel">
					<view class="sub-tab-menu">
						<view class="menu" v-for="(item, i) in subTabMenu" style="width: 50%;" @click="currentTabIndex=i" :class="{ active: (currentTabIndex === i) }">
						  {{ item }}
						</view>
					  </view>
					  <view class="sub-tab-menu small" v-if="currentTabIndex === 1">
						 <view class="menu" v-for="(item, i) in SECOND_MENU" @click="currentSecondTab = i" :class="{ active: (currentSecondTab === i) }">{{ item }}</view>
					  </view>
				  </view>
				  <view class="deal-info-header" v-if="currentTabIndex === 1">
				    <view class="name-col">名称</view>
				    <view class="count-col">数量</view>
				    <view class="price-col">价格</view>
				  </view>
			</view>
			<!-- 出售 -->
	        <imageList ref="imageListDom" @getData="getMyPublishList"  v-if="currentTabIndex === 0"></imageList>
			<!-- 成交 -->
			 <view v-show="currentTabIndex === 1">
			    <view class="section-box" style="padding-top: 6rpx;padding-bottom: 6rpx;">
			      <view class="deal-list">
			        <!-- <view class="item-row">
			        <view class="top-info">
			          <view class="title">2024年贺岁龙纪念钞</view>
			          <view class="count">1200张</view>
			          <view class="price">¥9800</view>
			        </view>
			        <view class="role-panel">
			          <view class="role-cell">
			            <view class="avatar">
			              <text class="mark">卖</text>
			              <image class="img" src="/static/images/profile.png"></image>
			            </view>
			            <view class="nick-name">用户昵称巴拉巴拉吧用户昵用户昵称巴拉巴拉吧称巴拉巴拉吧</view>
			          </view>
			            <image class="handshakeIcon" src="/static/images/home/handshake.png"></image>
			          <view class="role-cell">
			            <view class="avatar">
			              <text class="mark buyer">买</text>
			              <image class="img" src="/static/images/profile.png"></image>
			            </view>
			            <view class="nick-name">用户昵称巴拉巴拉吧用户昵称巴拉巴拉吧</view>
			          </view>
			        </view>
			      </view> -->
			        <view class="item-row" v-for="item in finishedOrderList">
			          <view class="top-info">
			            <view class="title">{{ item.productName }}</view>
			            <view class="count">{{ item.totalCount }}张</view>
			            <view class="price">¥{{ item.totalPrice }}</view>
			          </view>
			          <view class="role-panel">
			            <view class="role-cell">
			              <view class="avatar">
			                <text class="mark">卖</text>
			                <image class="img" :src="item.sellerAvatar"></image>
			              </view>
			              <view class="nick-name">{{ item.sellerNickName }}</view>
			            </view>
			            <image class="handshakeIcon" src="/static/images/home/handshake.png"></image>
			            <view class="role-cell">
			              <view class="avatar">
			                <text class="mark buyer">买</text>
			                <image class="img" :src="item.buyerAvatar"></image>
			              </view>
			              <view class="nick-name">{{ item.buyerNickName }}</view>
			            </view>
			          </view>
			        </view>
			        <view v-if="!finishedOrderList.length" class="noData">暂无数据</view>
			      </view>
			    </view>
			  </view>
			
			<view class="view-beian">沪ICP备2024081529号-3A</view>
		</view>
	</view>
</template>

<script setup>
	import {
		ref,
		reactive,
		onMounted,
		computed,
		nextTick,
		watch,
		watchEffect
	} from "vue";
	import {
		onLoad,
		onShow
	} from "@dcloudio/uni-app";
	import {
		getSearchTimes
	} from '@/api/product/productTemp.js';
	import {
		getNoticeTop,
		getQiangGeng
	} from '@/api/system/user.js';
	import store from '@/store';
  import imageList from '@/pages/information/store/components/imageList.vue'
  import { data } from '@/pages/information/store/components/data.js'
  import { myPublishList } from '@/api/information/publish.js'
  import { finishedOrderDetail } from '@/api/order/order.js'
  const imageListDom = ref()
  const finishedOrderList = ref([])
  
  //获取出售列表
  const getMyPublishList = () => {
	  nextTick(() => {
		const _IMAGE_DOM = imageListDom.value
		const params = {
		  orderStatus: 0,
		  pageNum: _IMAGE_DOM.state.pages.page -1,
		  pageSize: 15
		}
		myPublishList(params).then((res) => {
			const data = res.data
			const { rows, totalPages } = data
			const list = rows || []	
			_IMAGE_DOM.state.totalList.push(...list)
			_IMAGE_DOM.loadNextItem()
			if(params.pageNum + 2 > totalPages) _IMAGE_DOM.noMoreData = true
		})
	  })
  }
  
  //配号成交
  const finishedOrderDetailHandle = async () => {
	  const params = {
	    pageNum: 0,
	    pageSize: 30
	  }
	const res = await finishedOrderDetail(params)  
	finishedOrderList.value = res.data.row || []
  }
	 
	const nickName = computed(() => store.state.user.nickName);
	const avatar = computed(() => store.state.user.avatar);
	const ifLogin = computed(() => store.state.user.ifLogin);
	const searchTimes = ref(0);
	const subTabMenu = ref(['出售', '成交'])
	const SECOND_MENU = ref(['发布成交', '配号成交'])
	const currentTabIndex = ref(0)
	const currentSecondTab = ref(0)
	// const openinstall = uni.requireNativePlugin('openinstall-plugin');
	
	// watch(currentSecondTab, (newValue, oldValue) => {
	//   console.log('sum变化了', newValue, oldValue)
	// })
 //成交
  watchEffect(() => {
	if(currentTabIndex.value !== 1) return
	//发布成交
	if(currentSecondTab.value === 0) {}
	//配号成交
	if(currentSecondTab.value === 1) finishedOrderDetailHandle()
  })
	
  const state = reactive({
    columnNum: 2,
    minHeightColNum: 1,
    columnData: {},
    totalList: data,
    pages: {
      page: 1,
      pageSize: 10
    }
  })
	// 资讯数据
	const newsList = ref([]);

	const clickSetting = () => {
		uni.navigateTo({
			url: '/pages/user/accountSet/index'
		});
	}
	const handleInput = () => {
		uni.navigateTo({
			url: '/pages/first/input/index'
		});
	}

	const handlePhoto = () => {
		uni.chooseImage({
			count: 1, //默认9
			sizeType: ['original'], //可以指定是原图还是压缩图，默认二者都有
			sourceType: ['album', 'camera'], //从相册选择
			success: function(res) {

				// console.log(JSON.stringify(res));
				// shibie_image.value = res.tempFilePaths[0];
				let objStr = encodeURIComponent(JSON.stringify(res))
				uni.navigateTo({
					url: '/pages/first/photo/index?objStr=' + objStr
				});
			}
		});


	}
	const clickManage = () => {
		uni.switchTab({
			url: '/pages/warehouse/myWarehouse/index'
		});

	}
	const jumpUpdateUser = () => {
		uni.navigateTo({
			url: '/pages/user/updateUser/index'
		});

	}
	const jumpRedian = () => {
		uni.navigateTo({
			url: '/pages/first/noticeList/index'
		});

	}

	const jmupToLogin = () => {
		uni.navigateTo({
			url: '/pages/login?tabNum=0'
		});
	};
	const loginSuccess = () => {
		// 设置用户信息
		store.dispatch('GetIOSInfo').then(res => {
			console.log('获取用户res1:' + JSON.stringify(res))
			// 登录成功或失败后的操作
			// isClick.value = false; // 重置状态，允许再次点击
			// uni.switchTab({
			// 	url: '/pages/warehouse/myWarehouse/index'
			// });
			// uni.navigateBack({
			// 	delta: 1
			// });
		}).finally(() => {
				// uni.hideLoading();
			}

		);

	}
	onLoad(() => {
		
		uni.getSystemInfo({
			success: (res) => {
				let keyStr = res.deviceId;
				// console.log('res:' + JSON.stringify(res))
				getSearchTimes({
					keyStr: keyStr
				}, ifLogin.value).then(res => {
					if (!ifLogin.value) {
						searchTimes.value = res.data.times;
					} else {
						searchTimes.value = res.data.loginTimes;
					}
				})
			},
		});
		if (ifLogin.value) {
			loginSuccess();
		}
		getNoticeTop().then(res => {
			// console.log(JSON.stringify(res))
			newsList.value = res.data;
		});
	});

	onShow(() => {

		getNoticeTop().then(res => {
			// console.log(JSON.stringify(res))
			newsList.value = res.data;
		});
		

		uni.getSystemInfo({
			success: (res) => {
				let keyStr = res.deviceId;
				// console.log('res:' + JSON.stringify(res))
				getSearchTimes({
					keyStr: keyStr
				}, ifLogin.value).then(res => {
					if (!ifLogin.value) {
						searchTimes.value = res.data.times;
					} else {
						searchTimes.value = res.data.loginTimes;
					}
				})
			},
		});


	});
</script>

<style scoped lang="scss">
	.label-temp {
		width: 224rpx;
		height: 60rpx;
		background: #FFC400;
		border-radius: 30rpx;
		display: block;
		margin-left: 56rpx;
		margin-top: 28rpx;

		display: inline-flex;
		align-items: center;
		justify-content: center;

		font-family: PingFangSC, PingFang SC;
		font-weight: 600;
		font-size: 28rpx;
		color: #FFFFFF;
		line-height: 28rpx;
		text-align: center;
	}
	.noData {
		text-align: center;
		padding: 50rpx 0;
		color: #ccc;
	}
	.deal-info-header {
		display: flex;
		font-weight: 400;
		font-size: 26rpx;
		color: #ABABAB;
		padding: 20rpx 66rpx 20rpx 48rpx;
		background: #F8F8F8;
		
		.name-col { width: calc(50% + 40rpx); }
		.count-col {  flex: 1; }
		.price-col { }
	}
	.sticky-box {
		position: -webkit-sticky; 
	    position: sticky;
	    top: 0; 
	    z-index: 10; 
	}
	.menu-panel {
		background: linear-gradient(180deg, #fff 0%, #F9F8F7 100%);
		border-radius: 24rpx 24rpx 0rpx 0rpx;	
	}
	.sub-tab-menu{
		.menu {
			font-weight: 600;
			font-size: 30rpx;
			line-height: 76rpx;
			height: 100%;
			display: inline-block;
			color: #ABABAB;
			padding: 0 40rpx;
			position: relative;
			text-align: center;
			
			&.active {
				font-weight: 600;
				font-size: 32rpx;
				color: #2C2E3A;
				
				&:after {
					content: '';
					width: 68rpx;
					height: 8rpx;
					background: linear-gradient( 270deg, #FFFFFF 0%, #FFC400 100%);
					border-radius: 4rpx;
					position: absolute;
					bottom: 0;
					left: 50%;
					margin-left: -34rpx;
				}
			}
		}
		&.small {
			.menu {
				font-weight: 400;
				font-size: 28rpx;
			}
		}
	}
	.container {
		display: flex;
		flex-direction: column;
		width: 750rpx;
		height: 100vh;
		background:#F8F8F8 url('/static/images/home/home-bg.png') no-repeat left top;
		background-size: 100% auto;



		.header {
			display: flex;
			justify-content: space-between;
			align-items: center;
			padding: 40rpx;
			margin-top: 126rpx;
			height: 80rpx;
			// border-style: dotted;

			.title {
				font-family: PingFangSC, PingFang SC;
				font-weight: 500;
				font-size: 34rpx;
				color: #2C2E3A;
				line-height: 34rpx;
			}
		}

		.header2 {
			height: 100rpx;
			display: flex;
			justify-content: space-between;
			align-items: center;
			padding: 40rpx;
			margin-top: 106rpx;
			// border-style: dotted;

			.view-avator {
				display: flex;
				align-items: center;
				// border-style: dotted;

				.image-avatar {
					width: 72rpx;
					height: 72rpx;
					border-radius: 100%;
				}

				.title-name {
					// border-style: solid;
					width: 300rpx;
					height: 30rpx;
					margin-left: 12rpx;
					font-family: PingFangSC, PingFang SC;
					font-weight: 500;
					font-size: 30rpx;
					color: #2C2E3A;
					line-height: 30rpx;
					text-align: left;
					font-style: normal;
				}
			}

			.image-setting {
				width: 44rpx;
				height: 44rpx;
			}
		}

		.view-body {
			flex: 1;
			display: flex;
			flex-direction: column;
			overflow-y: scroll;
		}

		.view-zixun {
			width: 694rpx;
			flex: 0 0 124rpx;
			background: linear-gradient(180deg, #FFFDF4 0%, #FFFFFF 100%);
			border-radius: 12rpx;
			margin-left: 28rpx;
			position: relative;

			.image-redian {
				width: 68rpx;
				height: 68rpx;
				position: absolute;
				left: 18rpx;
				top: 28rpx;
			}

			.swiper-class {
				width: 540rpx;
				height: 68rpx;
				position: absolute;
				left: 98rpx;
				top: 28rpx;
				// border: 1rpx solid red;

				.swiper-item-class {
					width: 540rpx;
					height: 68rpx;
					display: flex;
					flex-direction: column;

					.text-redian-ming {
						font-family: PingFangSC, PingFang SC;
						font-weight: 400;
						font-size: 28rpx;
						color: #2C2E3A;
						line-height: 28rpx;
						overflow-x: hidden;
						text-overflow: ellipsis; // 超出显示省略号
						white-space: nowrap; // 不换行
					}

					.text-redian-shijian {
						font-family: PingFangSC, PingFang SC;
						font-weight: 400;
						font-size: 24rpx;
						color: #ABABAB;
						line-height: 24rpx;
						margin-top: 16rpx;
					}
				}

			}


			.image-enter {
				width: 16rpx;
				height: 24rpx;
				position: absolute;
				top: 30rpx;
				right: 18rpx;
			}
		}

		.button-area {
			display: flex;
			margin-top: 20rpx;
			width: 694rpx;
			flex: 0 0 384rpx;
			margin-left: 28rpx;
			// border: 1rpx dotted;


			.btn-item1 {
				width: 336rpx;
				height: 384rpx;
				background-image: url('/static/images/home/input_recognition.png');
				background-size: cover;
				background-position: center;

				.view-shengyu1 {
					width: 336rpx;
					display: flex;
					justify-content: flex-end;
				}

				.text-shengyu1 {
					width: auto;
					height: 40rpx;
					padding-left: 32rpx;
					padding-right: 8rpx;
					background-image: url('/static/images/home/input_recognition_remaining.png');
					background-size: cover;
					background-position: center;
					display: inline-flex;
					align-items: center;
					justify-content: flex-end;

					font-family: PingFangSC, PingFang SC;
					font-weight: 400;
					font-size: 20rpx;
					color: #FE4B02;
					line-height: 20rpx;
					text-align: left;
				}

				.image-input {
					width: 298rpx;
					height: 236rpx;
					margin-left: 18rpx;
					margin-top: -10rpx;
				}

				.label-input {
					@extend .label-temp;
				}
			}

			.btn-item2 {
				width: 336rpx;
				height: 384rpx;
				margin-left: 22rpx;
				background-image: url('/static/images/home/photo_recognition.png');
				background-size: cover;
				background-position: center;

				.view-shengyu2 {
					width: 336rpx;
					display: flex;
					justify-content: flex-end;
				}

				.text-shengyu2 {
					width: auto;
					height: 40rpx;
					padding-left: 32rpx;
					padding-right: 8rpx;
					background-image: url('/static/images/home/photo_recognition_remaining.png');
					background-size: cover;
					background-position: center;

					display: flex;
					align-items: center;
					justify-content: center;

					font-family: PingFangSC, PingFang SC;
					font-weight: 400;
					font-size: 20rpx;
					color: #018FFF;
					line-height: 20rpx;
					text-align: left;
				}

				.image-photo {
					width: 298rpx;
					height: 236rpx;
					margin-left: 18rpx;
					margin-top: -10rpx;
				}

				.label-photo {
					@extend .label-temp;
				}
			}
		}
		.warehouse-title {
			margin: 20rpx 0 18rpx 22rpx;
			uni-image {
				width: 176rpx;
				height: 56rpx;
			}
		}
		.section-box {
			background: #fff;
			border-radius: 12rpx;
			margin: 0 28rpx 20rpx;
			padding: 20rpx;
		}
		.warehouse {
			background: url('/static/images/home/warehouse_manage01.png') no-repeat;
			background-size: 100% auto;
			position: relative;
			height: 230rpx;

			.image-ai {
				position: absolute;
				top: 24rpx;
				left: 12rpx;
				width: 151rpx;
				height: 48rpx;
			}

		}
		
		.warehouse-info {
			font-weight: 400;
			font-size: 26rpx;
			color: #2C2E3A;
			display: flex;
			align-items: center;
			justify-content: space-between;
			padding: 24rpx 0 6rpx;
		}

		.view-beian {
			flex: 0 0 60rpx;
			font-family: PingFangSC, PingFang SC;
			font-weight: 500;
			font-size: 24rpx;
			color: #ABABAB;
			line-height: 40rpx;
			display: flex;
			align-items: center;
			justify-content: center;
		}
	}

	.deal-list {
		.item-row {
			padding: 28rpx 0;
			border-bottom: 1px solid #F3F3F3;
			
			&:last-child {
				border-bottom: none;
			}
			.top-info {
				display: flex;
				justify-content: space-between;
				align-items: center;
				margin-bottom: 18rpx;
				.title {
					width: calc(50% + 25rpx);
					font-weight: 400;
					font-size: 28rpx;
					color: #2C2E3A;
				}
				.count {
					font-weight: 400;
					font-size: 28rpx;
					color: #2C2E3A;
					flex: 1;
				}
				.price {
					font-weight: 400;
					font-size: 30rpx;
					color: #FF5500;
				}
			}
			.role-panel {
				display: flex;
				align-items: center;
				.handshakeIcon {
					width: 36rpx;
					height: 26rpx;
					margin: 0 20rpx;
				}
				.role-cell {
					flex: 1;
					display: flex;
					justify-content: space-between;
					align-items: center;
					max-width: 50%;
					.avatar {
						position: relative;
						width: 36rpx;
						height: 36rpx;
						margin-right: 10rpx;
						
						.img {
							width: 36rpx;
							height: 36rpx;
							border-radius: 50%;
						}
						.mark {
							width: 28rpx;
							height: 28rpx;
							background: #FF5500;
							border-radius: 16rpx;
							text-align: center;
							border-radius: 50%;
							color: #fff;
							font-size: 18rpx;
							line-height: 28rpx;
							position: absolute;
							z-index: 1;
							right: -14rpx;
							top: -14rpx;
							&.buyer {
								background: #00B0F9;
							}
						}
					}
					.nick-name {
						height: 30rpx;
						line-height: 30rpx;
						overflow: hidden;
						text-overflow: ellipsis;
						display: -webkit-box;
						-webkit-line-clamp: 1;
						font-weight: 400;
						font-size: 24rpx;
						color: #ABABAB;
						-webkit-box-orient: vertical;
						flex: 1;
					}
					
				}
			}
		}
	}
	
	.notes-wrap {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		gap: 18rpx;
		padding: 26rpx 28rpx;
		margin-bottom: 20rpx;
	}
	.image-container {
	  display: flex;
	  padding: 20rpx;
	  .columnItem {
	    width: calc(100% / v-bind('state.columnNum'));
	    height: fit-content;
	    & + .columnItem {
	      margin-left: 20rpx;
	    }
	  }
	}
	.bank-notes {
	  font-size: 0;
	  border-radius: 10rpx;
	  margin-bottom: 20rpx;
	  // overflow: hidden;
	  transition: all ease 0.35s;
		position: relative;
		
		.chao-mark {
			width: 72rpx;
			height: 34rpx;
			line-height: 34rpx;
			background: #5C97E0;
			border-radius: 0rpx 200rpx 200rpx 0rpx;
			position: absolute;
			top: 20rpx;
			left: -4rpx;
			text-align: center;
			font-weight: 600;
			font-size: 22rpx;
			color: #FFFFFF;
			z-index: 10;
			
			&:after {
				content: '';
				width: 0;
				height: 0;
				position: absolute;
				left: 0;
				bottom: -5rpx;
				z-index: 1;
			    border-top: 4rpx solid #3366A5;
				border-right: 4rpx solid transparent;
				border-bottom: 4rpx solid transparent;
				border-left:4rpx solid #3366A5;
				transform: rotate(90deg);
			}
		}
		
	  .pic {
	    width: 100%;
	  }
	  
	  &.isShow {
	    opacity: 1;
	  }
		
		.info-section {
		  padding: 20rpx;
		  background: #fff;
			
			.title {
			  font-weight: 500;
			  font-size: 30rpx;
			  color: #2C2E3A;
			  margin-bottom: 5rpx;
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
			  margin-right: 12rpx;
			}
			
			.price-row {
			  color: #FF5500;
			  font-weight: 600;
			  padding: 8rpx 0 0;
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
		}
		
		.guarantee-row {
		  margin-bottom: 8rpx;
		
		  .cell {
		    display: inline-block;
		    margin-right: 24rpx;
		    font-size: 24rpx;
		    color: #ABABAB;
		
		    .icon {
		      width: 32rpx;
		      height: 32rpx;
		      display: inline-block;
		      vertical-align: middle;
		      margin: -4rpx 6rpx 0 0;
		    }
		  }
		}
	}
</style>