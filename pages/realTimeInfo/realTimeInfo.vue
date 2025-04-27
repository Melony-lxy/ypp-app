<template>
	<view class="view-realTimeInfo">
		<image v-if="selectTab===1" class="image-snake" src="/static/images/realTimeInfo/snake-di.png"></image>
		<image v-if="selectTab===2" class="image-loong" src="/static/images/realTimeInfo/loong-di.png"></image>

		<view class="view-header-time">
			<view class="view-title">资讯</view>
			<view class="view-tab-box">
				<view class="view-little-box" @click="checkTab(1)">
					<image style="height: 48rpx;" v-if="selectTab===1" src="/static/images/realTimeInfo/snake-select.png" mode="heightFix"></image>
					<view class="view-text-op" :class="selectTab===1?'text-selected':'text-unselected'">2025蛇钞
						<view v-if="selectTab===1" class="view-select-yellow"></view>
					</view>
				</view>
				<view class="view-little-box" @click="checkTab(2)">
					<image style="height: 48rpx;" v-if="selectTab===2" src="/static/images/realTimeInfo/loong-select.png" mode="heightFix"></image>
					<view class="view-text-op" :class="selectTab===2?'text-selected':'text-unselected'">2024龙钞
						<view v-if="selectTab===2" class="view-select-yellow"></view>
					</view>
				</view>
				<view class="view-little-box" @click="checkTab(3)">
					<view class="view-text-op" :class="selectTab===3?'text-selected':'text-unselected'">贵金属纪念币
						<view v-if="selectTab===3" class="view-select-yellow"></view>
					</view>
				</view>
			</view>
		</view>
		<z-paging class="view-paging" ref="pagingTimeInfo" v-model="dataList" :default-page-no="0" :default-page-size="10" :fixed="false" @query="queryList">
			<template #refresher="{ refresherStatus }">
				<customRefresher :status="refresherStatus" />
			</template>
			<template #loadingMoreNoMore>
				<customNomore />
			</template>
			<view v-for="(item,index) in dataList">
				<view class="view-box" v-if="!item.imageLinks||item.imageLinks.length===0" @click="goToDetail(item)">
					<view class="text-black">{{item.title}}</view>
					<view class="text-grey">{{item.content}}</view>
					<view class="view-tag-box" v-if="item.brief&&item.brief.length>0">
						<view class="text-tag-zx">{{item.brief[0].tag}}</view>
						<view class="text-price-zx">¥{{item.brief[0].price}}</view>
						<view class="text-price-zx">数量{{item.brief[0].quantity}}</view>
					</view>
					<view class="text-little-trey">{{item.time}} 来源:网络</view>
				</view>
				<view class="view-box" style="padding-right: 260rpx; padding-bottom: 60rpx;" v-if="item.imageLinks&&item.imageLinks.length===1" @click="goToDetail(item)">
					<view class="text-black">{{item.title}}</view>
					<view class="text-grey">{{item.content}}</view>
					<view class="view-tag-box" v-if="item.brief&&item.brief.length>0">
						<view class="text-tag-zx">{{item.brief[0].tag}}</view>
						<view class="text-price-zx">¥{{item.brief[0].price}}</view>
						<view class="text-price-zx">数量{{item.brief[0].quantity}}</view>
					</view>
					<view class="text-little-trey">{{item.time}} 来源:网络</view>
					<image class="image-pic" style="position: absolute; right: 0;" :src="item.imageLinks[0]" mode="center"></image>
				</view>
				<view class="view-box" v-if="item.imageLinks&&item.imageLinks.length>1" @click="goToDetail(item)">
					<view class="text-black">{{item.title}}</view>
					<view class="text-grey">{{item.content}}</view>
					<view class="view-tag-box" v-if="item.brief&&item.brief.length>0">
						<view class="text-tag-zx">{{item.brief[0].tag}}</view>
						<view class="text-price-zx">¥{{item.brief[0].price}}</view>
						<view class="text-price-zx">数量{{item.brief[0].quantity}}</view>
					</view>
					<view class="view-image-list">
						<image class="image-pic" :src="ima" v-for="ima in item.imageLinks.slice(0, 3)"></image>
					</view>
					<view class="text-little-trey">{{item.time}} 来源:网络</view>
				</view>
			</view>
		</z-paging>
	</view>
</template>

<script setup>
	import { ref, computed } from 'vue';
	import { onLoad, onShow } from "@dcloudio/uni-app";
	import customRefresher from '@/components/custom-refresher/custom-refresher.vue';
	import customNomore from '@/components/custom-nomore/custom-nomore.vue';
	import { getRealTimeInfo } from '@/api/information/publish.js'
	const pagingTimeInfo = ref(null);
	const tabList = ref(['2025蛇钞', '2024龙钞', '贵金属纪念币']);
	const dataList = ref([]);
	const selectTab = ref(1);
	const checkTab = (tab) => {
		selectTab.value = tab;
	}

	const goToDetail = (item) => {
		let link = encodeURIComponent(JSON.stringify(item.sourceUrl))
		uni.navigateTo({
			// url: '/pages/common/noticeview/index?noticeLink=' + link
			url: '/pages/realTimeInfo/realTimeInfoDetail/realTimeInfoDetail'
		})
	}


	const queryList = (pageNo, pageSize) => {
		let list = [{
				"_id": "34143039",
				"author": "好歌",
				"content": "一 出八刀龙钞，见下图\nJ013263101,    爱藏67      满号                  48800元\nJ024648201， 爱藏67      全偶满号            28500元\nJ024115801,   爱藏67      满好801              33900元\nJ001899601,   爱藏67      圆圆满满号601    148500元\nJ013618701     裸币        满号                    26900元\n二出售龙钞散张：见图\n1\n无47    146张，单价158元，大部分尾3， 0168倒置及副品，含088头、0688头、068头、0199/0189\n2\n带4    115张    单价99元\n0168倒置朦胧副品，含088头、0688头、068头、0199/0189\n见下图\n3 无347尾8：兑换一手货，品相一流，单价685元,  78张。\n4  无2347金马号  25张   单价490元\n5  无34   43张，单价120元\n6  有4全偶16张，单价110元，\n7  无47尾8   50张，没有尾38 大部分满号  单价278元\n8  无47双尾 19张、单价186元；\n无4双尾 11张、单价115元\n有4双尾   10张   单价99元\n单项一起走，\n以实际数量为准，\n单选议价  散张第5到第8的图在最后\n三  龙钞朦胧尾95，\n倒置0168副品，品相好，朦胧尾95，15张，一起走，单价620元\n见图\n四\n出售滚刀：（裸币）见下图\nJ016883374--3373,\n一百张\n一路发发头\n（1688）单价1.93万，含16883388/16883444/16883398\n以上全部\n包品包顺丰包安全到手\n，转款平安银行\n电话确认有效，谢谢！\n部分刀货图片如下：\n龙钞带4散张部分图片如下：\n无47散张图片如下：\n朦胧尾95图片如下：\n图片如下：（部分卖出）\n一路发发图片如下\n：\n百张1688头滚刀百联图\n看下图：带4龙钞散张\n中许多\n088\n/0688/\n01666\n/0189/\n068\n/0\n18988\n/09188\n年份号\n双尾\n，\n大部分都是满号\n，全部都是标10倒置朦胧拆出，\n品相好\n",
				"imageLinks": [
					"http://pic.kc0011.net/uploadfile/2025-3-24/20253246293892946.jpg",
					"http://pic.kc0011.net/uploadfile/2025-3-18/202531816563928973.jpg",
					"http://pic.kc0011.net/uploadfile/2025-3-18/202531816574821182.jpg",
					"http://pic.kc0011.net/uploadfile/2025-3-20/20253201134537082.jpg",
					"http://pic.kc0011.net/uploadfile/2025-3-23/20253231933918648.jpg",
					"http://pic.kc0011.net/uploadfile/2025-3-25/2025325722237380.jpg",
					"http://pic1.kc0011.net/uploadfile/2025-3-19/202531913524236458.jpg"
				],
				"insertedAt": "2025-04-18T16:21:10.59Z",
				"source": "一尘网",
				"sourceUrl": "http://www.pm001.net/dispbbs.asp?boardID=151&ID=34143039&page=1",
				"status": "",
				"time": "2025/4/18 14:15:00",
				"title": "卖龙八刀：带4倒置无4尾8双尾各种散（飞剩一点筹码）",
				"brief": [{
						"price": "17.5万-22万",
						"quantity": "1捆",
						"tag": "建国钞捆"
					},
					{
						"price": "17000-20000元",
						"quantity": "1刀",
						"tag": "建国钞刀"
					},
					{
						"price": "165元",
						"quantity": "1张",
						"tag": "建国钞散张"
					}
				]
			},
			{
				"_id": "34142523",
				"author": "徐世隆",
				"content": "955要龙钞带四标十2000张 41十配一\n10组以内不要41组\n货到付款 今天确认有效",
				"imageLinks": [],
				"insertedAt": "2025-04-18T16:21:10.59Z",
				"source": "一尘网",
				"sourceUrl": "http://www.pm001.net/dispbbs.asp?boardID=151&ID=34142523&page=1",
				"status": "已成交",
				"time": "2025/4/18 13:04:00",
				"title": "955要龙钞带四标十2000张",
				"brief": [{
						"price": "17.5万-22万",
						"quantity": "1捆",
						"tag": "建国钞捆"
					},
					{
						"price": "17000-20000元",
						"quantity": "1刀",
						"tag": "建国钞刀"
					},
					{
						"price": "165元",
						"quantity": "1张",
						"tag": "建国钞散张"
					}
				]
			},
			{
				"_id": "34142575",
				"author": "xsy",
				"content": "🟥🟥🟥🟥🐲 收购：无47 生肖龙钞 一共需要20刀🟥🟥🟥🟥\n爱藏 67+  PCGS 69分 评级刀币\n价格如下：\n001-301=35700\n101-201-501=39700\n601-901=40700\n801=43700\nPC68分 无47 评级刀币\n价格如下：\n001-301=35700\n101-201-501=37700\n601-901=38700\n801-41700元\n备注：每人 每单 限制确认2刀内 ，含2刀！\n一共需要20刀   微信号\n13960907955\n!",
				"imageLinks": ["http://pic.kc0011.net/uploadfile/2025-3-24/20253246293892946.jpg",
					"http://pic.kc0011.net/uploadfile/2025-3-18/202531816563928973.jpg"
				],
				"insertedAt": "2025-04-18T16:21:10.59Z",
				"source": "一尘网",
				"sourceUrl": "http://www.pm001.net/dispbbs.asp?boardID=151&ID=34142575&page=1",
				"status": "",
				"time": "2025/4/18 13:11:00",
				"title": "&#128050; 收购：无47 生肖龙钞 一共需要20刀",
				"brief": [{
						"price": "17.5万-22万",
						"quantity": "1捆",
						"tag": "建国钞捆"
					},
					{
						"price": "17000-20000元",
						"quantity": "1刀",
						"tag": "建国钞刀"
					},
					{
						"price": "165元",
						"quantity": "1张",
						"tag": "建国钞散张"
					}
				]
			},
			{
				"_id": "34140136",
				"author": "广州鹏程万里",
				"content": "高价求购：小龙钞蛇钞88/95/985/211/086\n头/088\n/0086\n头\n求购：小龙钞带4尾985，211，520，计130元一张。各要20张\n求购：小龙钞带4尾95，105元，要20张\n求购：小龙钞带4尾88号，150元，要20张\n求购：小龙钞前面号码086头/088头的，带4的，散钞95元，无4的加5元。各要100张，尾4的十配二。\n求购：带4小龙钞标十/086头/088头，1000元，各要20组.\n求购：带4小龙钞0086头，散钞100元一张，无4的加5元，要200张，正常10配2。0086头标十1020元，要20组。\n以上小龙钞主要求购带4的。无47无347的用不上。\n------------\n求购：带4蛇钞0086头散钞，34.5元，正常配号10配2，要200张。\n求购：带4蛇钞0086头/\n标十365元，要20组.0086无4标十，410元。\n求购：标百连蛇钞086/0086头，带4或无4，按普通号价格加200-400元一刀。各要3刀\n求购：带4蛇钞086头散钞，33.5元，可以十配二，要200张\n求购：带4蛇钞086头标十355元，要20组\n涨价\n求购：蛇钞带4尾88号45元，要50张。尾95，35元一张，要50张\n求购：蛇钞后二位数，10.20.30.40.50.60.70.80.90.00，各要20张，31.5元一张。\n---------------------------------------------------\n-------------以上求购的龙钞蛇钞要求无折无指甲印，评级用不符到付退回。确认后加微信13903011893联系\n-------------2张起收，\n写好清单放在里面，微信名电话数量单价，一律货到付款，确认之后加微信，货到当天付款。不闲聊很忙。\n数量内直接跟贴确认有效，确认后必须成交。",
				"imageLinks": ["http://pic.kc0011.net/uploadfile/2025-3-24/20253246293892946.jpg"],
				"insertedAt": "2025-04-18T16:21:10.59Z",
				"source": "一尘网",
				"sourceUrl": "http://www.pm001.net/dispbbs.asp?boardID=151&ID=34140136&page=1",
				"status": "已成交",
				"time": "2025/4/18 9:21:00",
				"title": "高价求购：小龙钞蛇钞88/95/985/211/086头/008",
				"brief": [{
						"price": "17.5万-22万",
						"quantity": "1捆",
						"tag": "建国钞捆"
					},
					{
						"price": "17000-20000元",
						"quantity": "1刀",
						"tag": "建国钞刀"
					},
					{
						"price": "165元",
						"quantity": "1张",
						"tag": "建国钞散张"
					}
				]
			},
			{
				"_id": "34142581",
				"author": "AAAAA静",
				"content": "再次提价收 小龙钞 裸刀标百 好号加价\n行情变化快，现在评级速度较慢，，\n珍惜我的裸钞收购帖\n16300收带4：001.401，\n17300收带4：101.201.301.501.701\n19500收带4标百 601.901.\n20800收无4标百001. 301.701.\n22500收无4标百101.201.501\n23500收无4标百601.901.\n29500收无4标百801.\n38500元收无47标百 001-301，101.201.501\n42400元收无47标百601-901\n490\n00元收无47标百801\n59000收无347标百101.201.501\n62000收无347标百601.901\n以上裸刀要求原票20张指甲印软折内能接受，修复钞不要！\n（爱藏67/67+的--PC68分的--评级刀也收，看号码给价格）\n需要评级爱藏刀货，标十，单张的可免费绑定我的代理号或者拼单优惠价格评级！询价私聊！",
				"imageLinks": ["http://pic.kc0011.net/uploadfile/2025-3-24/20253246293892946.jpg",
					"http://pic.kc0011.net/uploadfile/2025-3-18/202531816563928973.jpg",
					"http://pic.kc0011.net/uploadfile/2025-3-18/202531816574821182.jpg"
				],
				"insertedAt": "2025-04-18T16:21:10.59Z",
				"source": "一尘网",
				"sourceUrl": "http://www.pm001.net/dispbbs.asp?boardID=151&ID=34142581&page=1",
				"status": "",
				"time": "2025/4/18 13:11:00",
				"title": "再次提价收 小龙钞 裸刀标百 好号加价"
			}

		];
		pagingTimeInfo.value.completeByNoMore(list, false);
	}
</script>

<style lang="scss" scoped>
	.view-realTimeInfo {
		width: 100vw;
		height: 100vh;
		display: flex;
		flex-direction: column;
		background: #FFFFFF;
		font-family: PingFangSC, PingFang SC;
		position: relative;

		.image-loong {
			width: 254rpx;
			height: 168rpx;
			position: absolute;
			left: 204rpx;
			top: 104rpx;
		}

		.image-snake {
			width: 254rpx;
			height: 168rpx;
			position: absolute;
			left: 14rpx;
			top: 104rpx;
		}

		.view-header-time {
			width: 100vw;
			height: 228rpx;
			border-bottom: 1rpx solid #F3F3F3;

			.view-title {
				font-weight: 600;
				font-size: 36rpx;
				color: #2C2E3A;
				line-height: 36rpx;
				margin: 108rpx 0 0 28rpx;
			}

			.view-tab-box {
				width: 100vw;
				height: 64rpx;
				margin-top: 20rpx;
				display: flex;
				align-items: flex-start;
				position: relative;
				padding-left: 28rpx;
				column-gap: 40rpx;

				.view-little-box {
					display: flex;
					position: relative;
					height: 54rpx;

					.text-selected {
						flex-grow: 0;
						flex-shrink: 0;
						font-weight: 600;
						font-size: 32rpx;
						color: #2C2E3A;
						line-height: 32rpx;
					}

					.view-text-op {
						height: 46rpx;
						margin-top: 8rpx;
						display: flex;
						flex-direction: column;
						justify-content: space-between;
						align-items: center;
					}

					.text-unselected {
						flex-grow: 0;
						flex-shrink: 0;
						font-weight: 400;
						font-size: 30rpx;
						color: #ABABAB;
						line-height: 30rpx;
					}

					.view-select-yellow {
						width: 68rpx;
						height: 8rpx;
						background: linear-gradient(270deg, rgba(255, 255, 255, 0) 0%, #FFC400 100%);
						border-radius: 4rpx;
					}
				}
			}
		}

		.view-paging {
			flex: 1;
			width: 100vw;

			.swiper-item {
				background: yellow;
			}

			.view-box {
				margin: 0 28rpx;
				padding: 30rpx 0;
				border-bottom: 1rpx solid #F3F3F3;
				// height: 248rpx;
				display: flex;
				flex-direction: column;
				position: relative;

				.view-tag-box {
					height: 46rpx;
					width: 100%;
					display: flex;
					align-items: center;

					.text-tag-zx {
						height: 46rpx;
						width: auto;
						padding: 12rpx 14rpx;
						background: #FFF7EF;
						border-radius: 8rpx;
						display: flex;
						align-items: center;
						justify-content: center;
						font-weight: 400;
						font-size: 22rpx;
						color: #D38400;
						line-height: 22rpx;
					}

					.text-price-zx {
						height: 46rpx;
						width: auto;
						padding: 12rpx 14rpx;
						background: #FFF5F6;
						border-radius: 8rpx;
						display: flex;
						align-items: center;
						justify-content: center;
						font-weight: 400;
						font-size: 22rpx;
						color: #FF5500;
						line-height: 22rpx;
						margin-left: 12rpx;
					}
				}

				.text-black {
					width: 375rpx;
					font-weight: 500;
					font-size: 30rpx;
					color: #2C2E3A;
					line-height: 30rpx;
					overflow: hidden;
					white-space: nowrap;
					text-overflow: ellipsis;
				}

				.text-grey {
					font-weight: 400;
					font-size: 28rpx;
					color: #656565;
					line-height: 40rpx;
					margin-top: 16rpx;
					overflow: hidden;
					white-space: nowrap;
					text-overflow: ellipsis;
				}

				.text-little-trey {
					font-weight: 400;
					font-size: 22rpx;
					color: #ABABAB;
					line-height: 22rpx;
					margin-top: 16rpx;
					overflow: hidden;
					white-space: nowrap;
					text-overflow: ellipsis;
				}

				.image-pic {
					width: 228rpx;
					height: 198rpx;
					border-radius: 8rpx;
					// border: 1rpx solid;
				}

				.view-image-list {
					display: flex;
					column-gap: 6rpx;
					margin-top: 16rpx;
				}
			}

			.view-box1 {}

			.view-box2 {}

			.view-box3 {}
		}
	}
</style>