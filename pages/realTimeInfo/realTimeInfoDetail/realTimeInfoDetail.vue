<template>
	<view class="view-page">
		<view class="view-header" :style="{ opacity: headerOpacity, pointerEvents: headerOpacity<0.2 ? 'none' : 'auto' }">
			<image v-if="headerOpacity>=0.2" @click="clickBack" class="back-button" src="/static/images/head/back_image.png"></image>
			<text class="title-text">咨讯详情</text>
		</view>
		<image v-if="headerOpacity<0.2" @click="clickBack" class="back-button" src="/static/images/head/product_back.png" />

		<scroll-view class="view-body" :enable-flex="true" :scroll-y="true" @scroll="scrollMethod">
			<view class="view-lunbo">
				<swiper style="height: 100%; width: 100%;" :indicator-dots="true" indicator-color="rgba(216, 216, 216)" indicator-active-color="rgba(255, 196, 0)">
					<swiper-item v-for="(item,index) in imageLinks">
						<image class="image-ge" :src="item" mode="aspectFit" @click="previewImageClick(index)"></image>
					</swiper-item>
				</swiper>
			</view>
			<view class="view-title">{{title}}</view>
			<view class="view-time">{{time}} 来源:网络</view>
			<view v-if="brief&&brief.length>0" class="view-nrgy-box">
				<view class="between-style" style="margin: 18rpx 16rpx 0;">
					<view class="text-nrgy">内容摘要</view>
					<view class="text-zxzb">*该标签由AI识别，内容仅供参考，请仔细甄别</view>
				</view>
				<view  v-for="(item,index) in brief">
					<view class="center-style" style="margin: 20rpx; 0 0 16rpx" v-if="(!ifExtend&&index<=2)||ifExtend">
						<view class="text-tag-zx">{{item.tag}}</view>
						<view class="text-price-zx">¥{{item.price}}</view>
						<view class="text-price-zx">数量{{item.quantity}}</view>
					</view>
				</view>
				<view class="view-zkgd" @click="clickExtend()">
					{{ifExtend?'收起':'展开更多'}}
					<image :class="['image-zkgd', ifExtend ? 'rotate-180' : '']" src="/static/images/hotTopic/extend_more.png"></image>
				</view>
			</view>
			<view class="view-look">
				<rich-text :nodes="contentWithStyle" class="rich-text"></rich-text>
			</view>
		</scroll-view>
	</view>
</template>

<script setup>
	import { onLoad, onShow } from "@dcloudio/uni-app";
	import { getCalculateRatio } from '@/utils/common';
	import { ref } from 'vue';
	const topVo = ref(0);
	const headerOpacity = ref(0);
	const ifExtend = ref(false);
	const brief = ref([]);
	const imageLinks = ref([]);
	const title = ref('');
	const time = ref('');
	const content = ref('');
	const contentWithStyle = ref('');

	const previewImageClick = (index) => {
		uni.previewImage({
			current: imageLinks.value[index],
			urls: imageLinks.value
		});
	};
	const clickBack = () => {
		uni.navigateBack({
			delta: 1
		});
	};
	const clickExtend = () => {
		ifExtend.value = !ifExtend.value;
	}

	const scrollMethod = (e) => {
		const scrollTop = e.detail.scrollTop;
		if (scrollTop < topVo.value) {
			headerOpacity.value = 1 - (topVo.value - scrollTop) / topVo.value;
		} else {
			if (headerOpacity.value < 1) {
				headerOpacity.value = 1;
			}
		}
	};


	onLoad((options) => {
		getCalculateRatio().then(res => {
			topVo.value = 206 * res;
		});
		let temp = {
			"_id": "34143039",
			"author": "好歌",
			"content": "一 出八刀龙钞，见下图\nJ013263101,    爱藏67      满号                  48800元\nJ024648201， 爱藏67      全偶满号            28500元\nJ024115801,   爱藏67      满好801              33900元\nJ001899601,   爱藏67      圆圆满满号601    148500元\nJ013618701     裸币        满号                    26900元\n二出售龙钞散张：见图\n1\n无47    146张，单价158元，大部分尾3， 0168倒置及副品，含088头、0688头、068头、0199/0189\n2\n带4    115张    单价99元\n0168倒置朦胧副品，含088头、0688头、068头、0199/0189\n见下图\n3 无347尾8：兑换一手货，品相一流，单价685元,  78张。\n4  无2347金马号  25张   单价490元\n5  无34   43张，单价120元\n6  有4全偶16张，单价110元，\n7  无47尾8   50张，没有尾38 大部分满号  单价278元\n8  无47双尾 19张、单价186元；\n无4双尾 11张、单价115元\n有4双尾   10张   单价99元\n单项一起走，\n以实际数量为准，\n单选议价  散张第5到第8的图在最后\n三  龙钞朦胧尾95，\n倒置0168副品，品相好，朦胧尾95，15张，一起走，单价620元\n见图\n四\n出售滚刀：（裸币）见下图\nJ016883374--3373,\n一百张\n一路发发头\n（1688）单价1.93万，含16883388/16883444/16883398\n以上全部\n包品包顺丰包安全到手\n，转款平安银行\n电话确认有效，谢谢！\n部分刀货图片如下：\n龙钞带4散张部分图片如下：\n无47散张图片如下：\n朦胧尾95图片如下：\n图片如下：（部分卖出）\n一路发发图片如下\n：\n百张1688头滚刀百联图\n看下图：带4龙钞散张\n中许多\n088\n/0688/\n01666\n/0189/\n068\n/0\n18988\n/09188\n年份号\n双尾\n，\n大部分都是满号\n，全部都是标10倒置朦胧拆出，\n品相好\n",
			"title": "卖龙八刀：带4倒置无4尾8双尾各种散（飞剩一点筹码）",
			"time": "2025/4/18 14:15:00",
			"imageLinks": [
				"http://pic.kc0011.net/uploadfile/2025-3-24/20253246293892946.jpg",
				"http://pic.kc0011.net/uploadfile/2025-3-18/202531816563928973.jpg",
				"http://pic.kc0011.net/uploadfile/2025-3-18/202531816574821182.jpg",
				"http://pic.kc0011.net/uploadfile/2025-3-20/20253201134537082.jpg",
				"http://pic.kc0011.net/uploadfile/2025-3-23/20253231933918648.jpg",
				"http://pic.kc0011.net/uploadfile/2025-3-25/2025325722237380.jpg",
				"http://pic1.kc0011.net/uploadfile/2025-3-19/202531913524236458.jpg"
			],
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
				},
				{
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
				},
				{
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
				}, {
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
			],
			"content_with_style": `<div style="min-height:200px;font-size:9pt;line-height:normal;text-indent:24px;margin-top:10px;word-wrap : break-word ;word-break : break-all ;"><div style="font-family:tahoma, 宋体, fantasy;font-size:12px;text-indent:24px;"><span style="color:rgb(255, 0, 0);">一 出八刀龙钞，见下图</span></div><div style="font-family:tahoma, 宋体, fantasy;font-size:12px;text-indent:24px;">J013263101,&nbsp; &nbsp; 爱藏67&nbsp; &nbsp; &nbsp; 满号&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; 48800元</div><div style="font-family:tahoma, 宋体, fantasy;font-size:12px;text-indent:24px;">J024648201， 爱藏67&nbsp; &nbsp; &nbsp; 全偶满号&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; 28500元</div><div style="font-family:tahoma, 宋体, fantasy;font-size:12px;text-indent:24px;">J024115801,&nbsp; &nbsp;爱藏67&nbsp; &nbsp; &nbsp; 满好801&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; 33900元</div><div style="font-family:tahoma, 宋体, fantasy;font-size:12px;text-indent:24px;">J001899601,&nbsp; &nbsp;爱藏67&nbsp; &nbsp; &nbsp; 圆圆满满号601&nbsp; &nbsp; 148500元</div><div style="font-family:tahoma, 宋体, fantasy;font-size:12px;text-indent:24px;">J013618701&nbsp; &nbsp; &nbsp;裸币&nbsp; &nbsp; &nbsp; &nbsp; 满号&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; 26900元</div><div style="font-family:tahoma, 宋体, fantasy;font-size:12px;text-indent:24px;"><font color="#ff0000"><br></font></div><div style="font-family:tahoma, 宋体, fantasy;font-size:12px;text-indent:24px;"><font color="#ff0000"><br></font></div><div style="font-family:tahoma, 宋体, fantasy;font-size:12px;text-indent:24px;"><font color="#ff0000">二出售龙钞散张：见图</font></div><div style="font-family:tahoma, 宋体, fantasy;font-size:12px;text-indent:24px;"><div><div><font color="#0000ff">1</font>&nbsp;无47&nbsp; &nbsp; 146张，单价158元，大部分尾3， 0168倒置及副品，含088头、0688头、068头、0199/0189</div><div><span style="font-size:10.5pt;"><font color="#0000ff">2</font>&nbsp;带4&nbsp; &nbsp; 115张&nbsp; &nbsp; 单价99元&nbsp; &nbsp;&nbsp;</span><span style="font-size:10.5pt;">0168倒置朦胧副品，含088头、0688头、068头、0199/0189&nbsp;<font color="#ff0000">见下图</font></span><span style="font-size:10.5pt;">&nbsp;&nbsp;</span></div><div><span style="font-size:14px;">3 无347尾8：兑换一手货，品相一流，单价685元,&nbsp; 78张。</span></div><div><span style="font-size:14px;"><font color="#333333">4&nbsp; 无2347金马号&nbsp; 25张&nbsp; &nbsp;单价490元</font></span></div><div><span style="font-size:14px;"><font color="#333333">5&nbsp; 无34&nbsp; &nbsp;43张，单价120元</font></span></div><div><span style="font-size:14px;"><font color="#333333">6&nbsp; 有4全偶16张，单价110元，</font></span></div><div><span style="font-size:14px;"><font color="#333333">7&nbsp; 无47尾8&nbsp; &nbsp;50张，没有尾38 大部分满号&nbsp; 单价278元</font></span></div><div><span style="font-size:14px;"><font color="#333333">8&nbsp; 无47双尾 19张、单价186元；</font></span><span style="color:rgb(51, 51, 51);font-size:14px;">无4双尾 11张、单价115元&nbsp; &nbsp;</span><span style="color:rgb(51, 51, 51);font-size:14px;">有4双尾&nbsp; &nbsp;10张&nbsp; &nbsp;单价99元</span></div><div><span style="font-size:10.5pt;"><font color="#ff0000">单项一起走，</font><font color="#0000ff">以实际数量为准，</font><font color="#ff0000">单选议价&nbsp; 散张第5到第8的图在最后</font></span></div></div><div><span style="font-size:10.5pt;"><font color="#ff0000">三&nbsp; 龙钞朦胧尾95，</font></span><span style="color:rgb(255, 0, 0);">倒置0168副品，品相好，朦胧尾95，15张，一起走，单价620元&nbsp;</span><font color="#0000ff">&nbsp;见图</font></div><div><span style="background-color:rgb(228, 232, 239);"><br></span></div><div><span style="background-color:rgb(228, 232, 239);">四</span>出售滚刀：（裸币）见下图</div><div>J016883374--3373,&nbsp;&nbsp;<font color="#0000ff">一百张</font><font color="#ff0000">一路发发头</font>（1688）单价1.93万，含16883388/16883444/16883398</div><div><font color="#0000ff">以上全部</font><font color="#ff0000">包品包顺丰包安全到手</font>，转款平安银行</div><div>电话确认有效，谢谢！</div><div><br></div><div><div><div><span style="background-color:rgb(228, 232, 239);"><font color="#ff0000">部分刀货图片如下：</font></span><br style="background-color:rgb(228, 232, 239);"><a href="http://pic.kc0011.net/uploadfile/2025-3-24/20253246293892946.jpg" style="text-decoration-line:none;color:rgb(68, 85, 170);background-color:rgb(228, 232, 239);" target="_blank"><img title="dvubb" src="http://pic.kc0011.net/uploadfile/2025-3-24/20253246293892946.jpg" border="0" style="width:600px;" alt="图片点击可在新窗口打开查看"></a></div><div><br></div><div><span style="color:rgb(255, 0, 0);">龙钞带4散张部分图片如下：</span></div></div><div><a href="http://pic.kc0011.net/uploadfile/2025-3-18/202531816563928973.jpg" style="text-decoration-line:none;color:rgb(68, 85, 170);" target="_blank"><img title="dvubb" src="http://pic.kc0011.net/uploadfile/2025-3-18/202531816563928973.jpg" border="0" style="width:600px;" alt="图片点击可在新窗口打开查看"></a></div><div><span style="background-color:rgb(228, 232, 239);"><font color="#ff0000">无47散张图片如下：</font></span><br style="background-color:rgb(228, 232, 239);"><a href="http://pic.kc0011.net/uploadfile/2025-3-18/202531816574821182.jpg" style="text-decoration-line:none;color:rgb(68, 85, 170);background-color:rgb(228, 232, 239);" target="_blank"><img title="dvubb" src="http://pic.kc0011.net/uploadfile/2025-3-18/202531816574821182.jpg" border="0" style="width:600px;" alt="图片点击可在新窗口打开查看"></a></div><div><br></div><div><br></div><div><div style="background-color:rgb(228, 232, 239);font-family:&quot;font-size:medium;"><span style="color:rgb(255, 0, 0);font-family:tahoma, 宋体, fantasy;">朦胧尾95图片如下：</span></div></div><div><a href="http://pic.kc0011.net/uploadfile/2025-3-20/20253201134537082.jpg" style="text-decoration-line:none;color:rgb(68, 85, 170);" target="_blank"><img title="dvubb" src="http://pic.kc0011.net/uploadfile/2025-3-20/20253201134537082.jpg" border="0" style="width:600px;" alt="图片点击可在新窗口打开查看"></a></div><div><span style="color:rgb(255, 0, 0);">&nbsp; &nbsp; &nbsp; &nbsp;</span></div><div><img title="dvubb" src="http://www.pm001.net/skins/default/filetype/jpg.gif" border="0" alt="图片点击可在新窗口打开查看">图片如下：（部分卖出）</div><a href="http://pic.kc0011.net/uploadfile/2025-3-23/20253231933918648.jpg" style="text-decoration-line:none;color:rgb(68, 85, 170);" target="_blank"><img title="dvubb" src="http://pic.kc0011.net/uploadfile/2025-3-23/20253231933918648.jpg" border="0" style="width:600px;" alt="图片点击可在新窗口打开查看"></a><br><img title="dvubb" src="http://www.pm001.net/skins/default/filetype/jpg.gif" border="0" alt="图片点击可在新窗口打开查看"><font color="#ff0000">一路发发图片如下</font>：</div><div><a href="http://pic.kc0011.net/uploadfile/2025-3-25/2025325722237380.jpg" style="text-decoration-line:none;color:rgb(68, 85, 170);" target="_blank"><img title="dvubb" src="http://pic.kc0011.net/uploadfile/2025-3-25/2025325722237380.jpg" border="0" style="width:600px;" alt="图片点击可在新窗口打开查看"></a><div><div style="font-size:9pt;background-color:rgb(228, 232, 239);min-height:200px;line-height:normal;margin-top:10px;overflow-wrap:break-word;word-break:break-all;"><div><font color="#ff0000">百张1688头滚刀百联图</font></div><br><div><br></div><div><font color="#ff0000">看下图：带4龙钞散张</font>中许多<font color="#ff0000">088</font>/0688/<font color="#ff0000">01666</font>/0189/<font color="#ff0000">068</font>/0<font color="#0000ff">18988</font>/09188<font color="#ff0000">年份号</font><font color="#0000ff">双尾</font>，<font color="#ff0000">大部分都是满号</font>，全部都是标10倒置朦胧拆出，<font color="#ff0000">品相好</font><div style="font-family:&quot;font-size:medium;"><img title="dvubb" src="http://www2.pm001.net/skins/default/filetype/jpg.gif" border="0" style="font-size:9pt;font-family:tahoma, 宋体, fantasy;" alt="图片点击可在新窗口打开查看"><span style="font-size:9pt;font-family:tahoma, 宋体, fantasy;">此主题相关图片如下：</span></div><a href="http://pic1.kc0011.net/uploadfile/2025-3-19/202531913524236458.jpg" style="color:rgb(68, 85, 170);" target="_blank"><img title="dvubb" src="http://pic1.kc0011.net/uploadfile/2025-3-19/202531913524236458.jpg" border="0" style="width:600px;" alt="图片点击可在新窗口打开查看"></a></div></div></div></div></div></div>`
		};

		content.value = temp.content;
		imageLinks.value = temp.imageLinks;
		brief.value = temp.brief;
		title.value = temp.title;
		time.value = temp.time;
		contentWithStyle.value = temp.content_with_style;
		// contentWithStyle.value = contentWithStyle.value
		// 	// 1. 去掉原有的 style 属性
		// 	.replace(/<img\b([^>]*)\sstyle="[^"]*"/g, '<img$1')
		// 	// 2. 给 img 标签加上新的样式和居中
		// 	.replace(/<img\b([^>]*)/g, '<img$1 style="display:block;margin:20rpx auto;max-width:670rpx;height:auto;"');
		contentWithStyle.value = contentWithStyle.value
		  // 1. 替换所有 font-family 为指定字体
		  .replace(/font-family\s*:[^;"]*;?/gi, 'font-family: PingFangSC, PingFang SC;')
		  // 2. 去掉原有的 img style
		  .replace(/<img\b([^>]*)\sstyle="[^"]*"/g, '<img$1')
		  // 3. 给 img 标签加上新的样式和居中
		  .replace(/<img\b([^>]*)/g, '<img$1 style="display:block;margin:20rpx auto;max-width:670rpx;height:auto;"');
	})
</script>

<style lang="scss" scoped>
	.center-style {
		display: flex;
		flex-direction: row;
		align-items: center;
	}

	.between-style {
		display: flex;
		flex-direction: row;
		align-items: center;
		justify-content: space-between;
	}

	.view-page {
		width: 100vw;
		height: 100vh;
		background: #FFFFFF;
		display: flex;
		flex-direction: column;
		overflow: hidden;
		position: relative;
		

		.back-button {
			width: 48rpx;
			height: 48rpx;
			position: absolute;
			left: 16rpx;
			top: 118rpx;
			z-index: 10;
		}

		.view-header {
			position: fixed;
			z-index: 10;
			width: 100vw;
			height: 206rpx;
			padding-top: 80rpx;
			background: #FFFFFF;
			display: flex;
			flex-direction: row;
			align-items: center;
			justify-content: center;
			border-bottom: 2rpx solid #F3F3F3;

			.title-text {
				font-weight: 500;
				font-size: 34rpx;
				color: #2C2E3B;
				line-height: 34rpx;
			}


		}


		.view-body {
			width: 100vw;
			height: 100vh;
			overflow-y: auto;
			display: flex;
			flex-direction: column;

			.view-lunbo {
				width: 100vw;
				height: 546rpx;

				.image-ge {
					width: 100%;
					height: 100%;
					background: rgba(255, 248, 222, 0.82);
				}
			}

			.view-title {
				font-weight: 600;
				font-size: 40rpx;
				color: #2C2E3A;
				line-height: 54rpx;
				margin: 16rpx 28rpx;
			}

			.view-time {
				font-weight: 400;
				font-size: 26rpx;
				color: #ABABAB;
				line-height: 26rpx;
				margin-left: 28rpx;
			}

			.view-nrgy-box {
				border-top: 4rpx solid #FCEAAF;
				width: 694rpx;
				// height: 294rpx;
				background: #FBFBFB;
				border-radius: 12rpx;
				margin: 20rpx 28rpx;
				padding-bottom: 12rpx;

				.text-nrgy {
					font-weight: 400;
					font-size: 26rpx;
					color: #2C2E3A;
					line-height: 26rpx;
				}

				.text-zxzb {
					font-weight: 400;
					font-size: 20rpx;
					color: #ABABAB;
					line-height: 20rpx;
				}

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

				.view-zkgd {
					font-weight: 400;
					font-size: 24rpx;
					color: #ABABAB;
					line-height: 34rpx;
					margin-top: 12rpx;
					display: flex;
					align-items: center;
					justify-content: center;

					.image-zkgd {
						width: 24rpx;
						height: 16rpx;
						transition: transform 0.3s ease;

						&.rotate-180 {
							transform: rotate(180deg);
						}
					}
				}
			}

			.view-look {
				display: flex;
				flex-direction: column;
				padding-left: 32rpx;
				padding-right: 32rpx;
				overflow-y: visible;
			}
		}

	}
</style>