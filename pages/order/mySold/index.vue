<!-- 我卖出的 -->
<template>
	<view class="container">
		<custom-nav-bar>我卖出的</custom-nav-bar>
		<view class="view-hsy" @click="goIndexPage">
			<image class="image-sy" src="/static/images/tabbar/home.png"></image>
			<view class="text-hsy">去首页</view>
		</view>
		<view class="scroll-tab-menu">
			<view class="menu-item" v-for="(item, i) in tabMenuList" :class="currentTabStatus === item.code && 'active'" @click="tabClick(i, item)" :key='`menu-${i}`'>
				<text class="name">{{ item.name }}</text>
				<text v-if="item.count" class="count">{{ item.count }}</text>
			</view>
		</view>

		<view class="view-body">
			<z-paging ref="paging" v-model="dataList" :fixed="false" @query="queryList">
				<template #refresher="{ refresherStatus }">
					<customRefresher :status="refresherStatus" />
				</template>
				<template #loadingMoreNoMore>
					<customNomore />
				</template>
				<view class="card-section" v-for="(item, i) in dataList" :key="`s{i}`" :class="`orderBox-${item[idefOrderInfoVO(item.orderSource)].orderStatus}`">
					<view class="order-status">
						<view class="order-mark" :class="`status-${isAfterSale(item[idefOrderInfoVO(item.orderSource)].orderStatus) ? 99 : item[idefOrderInfoVO(item.orderSource)].orderStatus}`">
							<text class="icon"></text>
							{{ item[idefOrderInfoVO(item.orderSource)].transactionMode === 0 ? '非担保交易' : item[idefOrderInfoVO(item.orderSource)].orderStatusDesc }}
							{{ item[idefOrderInfoVO(item.orderSource)].violationType?item[idefOrderInfoVO(item.orderSource)].violationType:'' }}
						</view>
						<!-- 只售后有 -->
						<text v-if="isAfterSale(item[idefOrderInfoVO(item.orderSource)].orderStatus)" class="after-sales-info">
							{{ item[idefOrderInfoVO(item.orderSource)].afterSaleInfoVO && item[idefOrderInfoVO(item.orderSource)].afterSaleInfoVO.afterSaleStatusDesc }}

							<!-- 只有介入中-->
							<block v-if="isShowNewEvidenceTip(item[idefOrderInfoVO(item.orderSource)])">
								<view style="display: inline-block; font-size: 26rpx;" @click="goAdduceEvidence(item[idefOrderInfoVO(item.orderSource)].afterSaleInfoVO, true)">买家传了新的举证信息 <text class="link-btn">去查看</text></view>
							</block>
						</text>
					</view>
					<view class="avatar-info">
						<image class="avatar" :src="item[idefOrderInfoVO(item.orderSource)].buyerAvatar || '/static/images/profile.png'" mode="aspectFit"></image>
						<view class="user-name">{{ item[idefOrderInfoVO(item.orderSource)].buyerNickName }}</view>
						<view class="contact-seller" @click="contactFn(item)">联系买家</view>
					</view>
					<view @click="goDetailPage(item.orderSource, item[idefOrderInfoVO(item.orderSource)])">

						<view v-if="item.orderSource === '001'">
							<view class="pro-info">商品名称：{{ item[idefOrderInfoVO(item.orderSource)].productName }}</view>
							<view class="selected-info">
								<view class="selected-title">成交冠号(共{{ item[idefOrderInfoVO(item.orderSource)].totalCount }}张)</view>
								<view class="selected-main" style="white-space: pre-line;">
									{{ getCrownNumbers(item[idefOrderInfoVO(item.orderSource)].crownNumbers) }}
								</view>

								<view class="total-price">
									<text class="t0">参考总价:¥{{ item[idefOrderInfoVO(item.orderSource)].referencePrice }}</text>
									<text class="t1">成交总价:</text>
									<text class="t2">¥{{ item[idefOrderInfoVO(item.orderSource)].totalPrice }}</text>
								</view>
							</view>
						</view>
						<!-- 发布订单 -->
						<view class="publish-pro-info" v-if="['002', '003'].includes(item.orderSource)">
							<view class="img-box">
								<image class="img" :src="item[idefOrderInfoVO(item.orderSource)].itemImageUrl || item[idefOrderInfoVO(item.orderSource)].pictureDetails.split(',')[0]" mode="aspectFit"></image>
							</view>
							<view class="right-info">
								<view class="title">{{ item[idefOrderInfoVO(item.orderSource)].productName }}</view>
								<view class="desc" v-if="item[idefOrderInfoVO(item.orderSource)].descriptionDetails">{{ item[idefOrderInfoVO(item.orderSource)].descriptionDetails }}</view>
								<view class="price"><text class="unit">¥</text><text class="value">{{ item[idefOrderInfoVO(item.orderSource)].totalPrice}}</text>
								</view>
							</view>
						</view>
						<!-- 求购 -->
						<view class="publish-pro-info" v-if="item.orderSource === '004'">
							<view class="img-box">
								<image class="img" :src="getMoneyImgUrl(item.purchaseOrderInfoVO.productCategoryId, item.purchaseOrderInfoVO.goldCoinSpecList)" mode="aspectFit"></image>
							</view>
							<view class="right-info">
								<view class="title">{{ item.purchaseOrderInfoVO.productName }}</view>
								<view class="desc" style="margin: 0rpx auto;" v-if="item[idefOrderInfoVO(item.orderSource)].labelInfos">{{ dealLabelInfos(item[idefOrderInfoVO(item.orderSource)].labelInfos) }}</view>
								<view class="desc" v-if="item.purchaseOrderInfoVO.descriptionDetails">{{ item.purchaseOrderInfoVO.descriptionDetails }}</view>
								<view class="price"><text class="unit">¥</text><text class="value">{{ item.purchaseOrderInfoVO.totalPrice}}</text>
								</view>
							</view>
						</view>
						<!-- 大盘求购或出售 -->
						<view class="publish-pro-info" v-if="item.orderSource === '005' || item.orderSource === '006'">
							<view class="img-box">
								<image class="img" :src="item[idefOrderInfoVO(item.orderSource)].itemImageUrl || item[idefOrderInfoVO(item.orderSource)].pictureDetails.split(',')[0]" mode="aspectFit"></image>
							</view>
							<view class="right-info">
								<view class="title">{{ item[idefOrderInfoVO(item.orderSource)].productName }}</view>
								<view class="desc" style="margin: 0rpx auto;">{{ dealLabelInfos(item[idefOrderInfoVO(item.orderSource)].labelInfos) }}</view>
								<view class="desc" style="margin: 0rpx auto;" v-if="item[idefOrderInfoVO(item.orderSource)].descriptionDetails">{{ item[idefOrderInfoVO(item.orderSource)].descriptionDetails }}</view>
								<view class="price"><text class="unit">¥</text><text class="value">{{ item[idefOrderInfoVO(item.orderSource)].totalPrice}}</text>
								</view>
							</view>
						</view>
					</view>

					<block v-if="item[idefOrderInfoVO(item.orderSource)].orderStatus === 2&&item.orderSource==='006'">
						<view class="time-row" style="padding-top: 0;">
							<view class="time">
								取消订单将扣除该保证金
							</view>
						</view>
					</block>
					<block v-if="[5,6,7,9].includes(item[idefOrderInfoVO(item.orderSource)].orderStatus)&&['005', '006'].includes(item.orderSource)">
						<view class="time-row" style="padding-top: 0;">
							<view class="time" v-if="item[idefOrderInfoVO(item.orderSource)].isCreateHuiFuOrder==3">因对方取消订单，¥{{item[idefOrderInfoVO(item.orderSource)].marginAmount}}保证金已赔付到您的账户</view>
							<view class="time" v-if="item[idefOrderInfoVO(item.orderSource)].isCreateHuiFuOrder==2">因您取消订单，¥{{item[idefOrderInfoVO(item.orderSource)].marginAmount}}保证金已赔给对方</view>
							<view class="time" v-if="item[idefOrderInfoVO(item.orderSource)].isCreateHuiFuOrder==4">对方超时未支付，¥{{item[idefOrderInfoVO(item.orderSource)].marginAmount}}保证金已赔付到您的账户</view>
							<view class="time" v-if="item[idefOrderInfoVO(item.orderSource)].isCreateHuiFuOrder==-3">因对方取消订单，¥{{item[idefOrderInfoVO(item.orderSource)].marginAmount}}保证金将赔付到您的账户</view>
							<view class="time" v-if="item[idefOrderInfoVO(item.orderSource)].isCreateHuiFuOrder==-2">因您取消订单，¥{{item[idefOrderInfoVO(item.orderSource)].marginAmount}}保证金将赔给对方</view>
							<view class="time" v-if="item[idefOrderInfoVO(item.orderSource)].isCreateHuiFuOrder==-4">对方超时未支付，¥{{item[idefOrderInfoVO(item.orderSource)].marginAmount}}保证金将赔付到您的账户</view>
							<view class="time" v-if="item[idefOrderInfoVO(item.orderSource)].isCreateHuiFuOrder==5">双方无责违约</view>
						</view>
					</block>
					<!-- 待支付 -->
					<block v-if="item[idefOrderInfoVO(item.orderSource)].orderStatus === 1">
						<view class="time-row" style="padding-top: 0;">
							<view class="time">
								买家支付剩余时间:
								<uni-countdown style="display: inline-block;" v-if="diffTime(item[idefOrderInfoVO(item.orderSource)].nowTimeStamp, item[idefOrderInfoVO(item.orderSource)].payExpireTimeStamp)" :show-day="false" :hour="diffTime(item[idefOrderInfoVO(item.orderSource)].nowTimeStamp, item[idefOrderInfoVO(item.orderSource)].payExpireTimeStamp).h" :minute="diffTime(item[idefOrderInfoVO(item.orderSource)].nowTimeStamp, item[idefOrderInfoVO(item.orderSource)].payExpireTimeStamp).m" :second="diffTime(item[idefOrderInfoVO(item.orderSource)].nowTimeStamp, item[idefOrderInfoVO(item.orderSource)].payExpireTimeStamp).s" />
								<text v-else>已超时</text>
							</view>
						</view>
						<view class="action-row">
							<button v-if="['002','003'].includes(item.orderSource)" class="btn btn-confirm" @click="editPriceEvent(item[idefOrderInfoVO(item.orderSource)])">修改价格</button>
							<button v-if="['002','003','004'].includes(item.orderSource)" @click="openCancleOrder(item[idefOrderInfoVO(item.orderSource)].orderCode,item.orderSource)" class="btn">取消</button>
						</view>
					</block>
					<!-- 待发货 -->
					<block v-if="item[idefOrderInfoVO(item.orderSource)].orderStatus === 2">
						<view class="time-row">
							<view v-if="(item[idefOrderInfoVO(item.orderSource)].transactionMode === 0)">&nbsp;</view>
							<view class="time" v-else>
								<block v-if="diffTime(item[idefOrderInfoVO(item.orderSource)].nowTimeStamp, item[idefOrderInfoVO(item.orderSource)].sentExpireTimeStamp)">
									发货剩余时间:
									<template v-if="item[idefOrderInfoVO(item.orderSource)].currentCargoStatus && diffTime(item[idefOrderInfoVO(item.orderSource)].nowTimeStamp, item[idefOrderInfoVO(item.orderSource)].sentExpireTimeStamp).d > 2">
										{{ diffTime(item[idefOrderInfoVO(item.orderSource)].nowTimeStamp, item[idefOrderInfoVO(item.orderSource)].sentExpireTimeStamp).d }}天
									</template>
									<template v-else>
										<uni-countdown style="display: inline-block;" :show-day="!!diffTime(item[idefOrderInfoVO(item.orderSource)].nowTimeStamp, item[idefOrderInfoVO(item.orderSource)].sentExpireTimeStamp).d" :day="diffTime(item[idefOrderInfoVO(item.orderSource)].nowTimeStamp, item[idefOrderInfoVO(item.orderSource)].sentExpireTimeStamp).d" :hour="diffTime(item[idefOrderInfoVO(item.orderSource)].nowTimeStamp, item[idefOrderInfoVO(item.orderSource)].sentExpireTimeStamp).h" :minute="diffTime(item[idefOrderInfoVO(item.orderSource)].nowTimeStamp, item[idefOrderInfoVO(item.orderSource)].sentExpireTimeStamp).m" :second="diffTime(item[idefOrderInfoVO(item.orderSource)].nowTimeStamp, item[idefOrderInfoVO(item.orderSource)].sentExpireTimeStamp).s" />
									</template>
								</block>
								<text v-else>该订单已超时请您尽快发货</text>
							</view>
						</view>
						<view v-if="(item[idefOrderInfoVO(item.orderSource)].transactionMode === 0) && !item[idefOrderInfoVO(item.orderSource)].needMargin" class="action-row">
							<button class="btn" @click="closeOrderHandle(item[idefOrderInfoVO(item.orderSource)].orderCode)">关闭订单</button>
							<button class="btn btn-confirm" @click="confirmOrder(item[idefOrderInfoVO(item.orderSource)].orderCode)">确认订单</button>
						</view>
						<view v-else class="action-row">
							<button class="btn" @click="clickQxfh(item[idefOrderInfoVO(item.orderSource)].marginAmount,item.orderCode)">取消发货</button>
							<navigator style="display: inline;" :url="`/pages/order/deliverGoods/index?orderCode=${item[idefOrderInfoVO(item.orderSource)].orderCode}`">
								<button class="btn btn-confirm">去发货</button>
							</navigator>
						</view>
						<view class="remind-wrap" v-if="item[idefOrderInfoVO(item.orderSource)].urgSentItem">
							<view class="receipt-tip">
								买家提醒您尽快发货哦～
								<image class="monster-icon" src="/static/images/order/monster-icon.png"></image>
							</view>
						</view>
					</block>
					<block v-if="item.orderSource === '005'&&item[idefOrderInfoVO(item.orderSource)].orderStatus === 9&&item[idefOrderInfoVO(item.orderSource)].isCreateHuiFuOrder === -1">
						<view class="time-row" style="padding-top: 0; margin-bottom: 10rpx;">
							<view class="time">
								支付保证金剩余时间:
								<uni-countdown style="display: inline-block;" v-if="diffTime(item[idefOrderInfoVO(item.orderSource)].nowTimeStamp, item[idefOrderInfoVO(item.orderSource)].marginPayExpireTimeStamp)" :show-day="false" :hour="diffTime(item[idefOrderInfoVO(item.orderSource)].nowTimeStamp, item[idefOrderInfoVO(item.orderSource)].marginPayExpireTimeStamp).h" :minute="diffTime(item[idefOrderInfoVO(item.orderSource)].nowTimeStamp, item[idefOrderInfoVO(item.orderSource)].marginPayExpireTimeStamp).m" :second="diffTime(item[idefOrderInfoVO(item.orderSource)].nowTimeStamp, item[idefOrderInfoVO(item.orderSource)].marginPayExpireTimeStamp).s" />
								<text v-else>已超时</text>
							</view>
						</view>
						<view class="action-row" v-if="diffTime(item[idefOrderInfoVO(item.orderSource)].nowTimeStamp, item[idefOrderInfoVO(item.orderSource)].marginPayExpireTimeStamp)">
							<button class="btn" @click="openCancleOrder(item[idefOrderInfoVO(item.orderSource)].orderCode,item.orderSource)">取消订单</button>
							<button class="btn btn-confirm" @click="payMarginHandle(item[idefOrderInfoVO(item.orderSource)])">支付保证金</button>
						</view>
					</block>
					<block v-if="item[idefOrderInfoVO(item.orderSource)].orderStatus === 3">
						<view class="action-row">
							<button class="btn" v-if="item[idefOrderInfoVO(item.orderSource)].trackingCompany" @click="viewLogisticsTrail(item[idefOrderInfoVO(item.orderSource)], 'tracking', 1)">查看物流</button>
							<button class="btn btn-confirm" @click="remindHandle(item[idefOrderInfoVO(item.orderSource)].orderCode)">提醒收货</button>
						</view>
					</block>
					<!-- 支付保证金11， 订单冷静期15分钟，15分钟后才可以支付保证金(120分钟)  -->
					<block v-if="item[idefOrderInfoVO(item.orderSource)].orderStatus === 11">
						<view class="tradingMargin-info">卖家支付保证金后订单生效</view>
						<view class="tradingMargin-amount">保证金金额：<text style="color:#FF5500; font-weight: bold;">¥{{ item[idefOrderInfoVO(item.orderSource)].marginAmount }}</text></view>
						<template v-if="['002', '003', '004'].includes(item.orderSource)">
							<view class="time-row" style="padding-top: 0;">
								<view class="time">
									保证金支付剩余时间:
									<uni-countdown style="display: inline-block;" v-if="diffTime(item[idefOrderInfoVO(item.orderSource)].nowTimeStamp, item[idefOrderInfoVO(item.orderSource)].payExpireTimeStamp)" :show-day="false" :hour="diffTime(item[idefOrderInfoVO(item.orderSource)].nowTimeStamp, item[idefOrderInfoVO(item.orderSource)].payExpireTimeStamp).h" :minute="diffTime(item[idefOrderInfoVO(item.orderSource)].nowTimeStamp, item[idefOrderInfoVO(item.orderSource)].payExpireTimeStamp).m" :second="diffTime(item[idefOrderInfoVO(item.orderSource)].nowTimeStamp, item[idefOrderInfoVO(item.orderSource)].payExpireTimeStamp).s" />
									<text v-else>已超时</text>
								</view>
							</view>
							<view class="action-row">
								<button class="btn btn-confirm" @click="payMarginHandle(item[idefOrderInfoVO(item.orderSource)])">支付保证金</button>
								<button @click="openCancleOrder(item[idefOrderInfoVO(item.orderSource)].orderCode,item.orderSource)" class="btn">取消</button>
							</view>
						</template>
						<template v-else>
							<!-- 冷静期 15min -->
							<view class="time-row" v-if="item[idefOrderInfoVO(item.orderSource)].marginCoolingOffTimeStamp > item[idefOrderInfoVO(item.orderSource)].nowTimeStamp" style="padding-top: 0;">
								<view class="time spe">
									待支付保证金开始时间:
									<uni-countdown style="display: inline-block;" :show-day="false" :hour="diffTime(item[idefOrderInfoVO(item.orderSource)].nowTimeStamp, item[idefOrderInfoVO(item.orderSource)].marginCoolingOffTimeStamp).h" :minute="diffTime(item[idefOrderInfoVO(item.orderSource)].nowTimeStamp, item[idefOrderInfoVO(item.orderSource)].marginCoolingOffTimeStamp).m" :second="diffTime(item[idefOrderInfoVO(item.orderSource)].nowTimeStamp, item[idefOrderInfoVO(item.orderSource)].marginCoolingOffTimeStamp).s" @timeup="timeup" />
								</view>
								<view>
									<button class="btn disabled" @click="invalidMarginPay">支付保证金</button>
								</view>
							</view>
							<view class="time-row" style="padding-top: 0;" v-else>
								<view class="time">
									保证金支付剩余时间:
									<uni-countdown style="display: inline-block;" v-if="diffTime(item[idefOrderInfoVO(item.orderSource)].nowTimeStamp, item[idefOrderInfoVO(item.orderSource)].marginPayExpireTimeStamp)" :show-day="false" :hour="diffTime(item[idefOrderInfoVO(item.orderSource)].nowTimeStamp, item[idefOrderInfoVO(item.orderSource)].marginPayExpireTimeStamp).h" :minute="diffTime(item[idefOrderInfoVO(item.orderSource)].nowTimeStamp, item[idefOrderInfoVO(item.orderSource)].marginPayExpireTimeStamp).m" :second="diffTime(item[idefOrderInfoVO(item.orderSource)].nowTimeStamp, item[idefOrderInfoVO(item.orderSource)].marginPayExpireTimeStamp).s" />
									<text v-else>已超时</text>
								</view>
								<view>
									<button class="btn btn-confirm" @click="payMarginHandle(item[idefOrderInfoVO(item.orderSource)])">支付保证金</button>
								</view>
							</view>
						</template>
						<view class="remind-wrap" v-if="item[idefOrderInfoVO(item.orderSource)].urgMarginPay">
							<view class="receipt-tip">
								买家提醒您尽快支付保证金哦～
								<image class="monster-icon" src="/static/images/order/monster-icon.png"></image>
							</view>
						</view>

					</block>
					<!-- 售后中-->
					<block v-if="isAfterSale(item[idefOrderInfoVO(item.orderSource)].orderStatus)">
						<view class="action-row">
							<!-- 待处理 -->
							<block v-if="(item[idefOrderInfoVO(item.orderSource)].orderStatus === 99001)">
								<button class="btn" @click="openRefusePop(item[idefOrderInfoVO(item.orderSource)].afterSaleInfoVO, 1)">拒绝</button>
								<button class="btn btn-confirm" @click="afterSalesSecond(item[idefOrderInfoVO(item.orderSource)])">同意</button>
							</block>
							<!-- 已拒绝 -->
							<template v-if="(item[idefOrderInfoVO(item.orderSource)].orderStatus === 99002)">
								<button v-if="item[idefOrderInfoVO(item.orderSource)].afterSaleInfoVO.rejectTrackingCompany" @click="viewLogisticsTrail(item[idefOrderInfoVO(item.orderSource)], 'rejectTracking', 2)" class="btn btn-confirm">查看物流</button>
							</template>
							<!-- 拦截中（仅退款） -->
							<block v-if="(item[idefOrderInfoVO(item.orderSource)].orderStatus === 99003)">
								<button class="btn btn-confirm" @click="interceptionShipmentConfirm(item[idefOrderInfoVO(item.orderSource)].afterSaleInfoVO)">确认收货同意退款</button>
							</block>
							<!-- 等待买家退货-->
							<block v-if="(item[idefOrderInfoVO(item.orderSource)].orderStatus === 99004)">
								<button class="btn btn-confirm" @click="urgAfterSaleSentItemHandle(item[idefOrderInfoVO(item.orderSource)].afterSaleInfoVO)">提醒退货</button>
							</block>
							<!-- 待收货(退货退款) -->
							<block v-if="(item[idefOrderInfoVO(item.orderSource)].orderStatus === 99005)">
								<button v-if="item[idefOrderInfoVO(item.orderSource)].afterSaleInfoVO.refundTrackingCompany" @click="viewLogisticsTrail(item[idefOrderInfoVO(item.orderSource)], 'refundTracking', 3)" class="btn">查看物流</button>
								<button class="btn" @click="openRefusePop(item[idefOrderInfoVO(item.orderSource)].afterSaleInfoVO, 2)">拒收</button>
								<button class="btn btn-confirm" @click="confirmReturnItemHandle(item[idefOrderInfoVO(item.orderSource)].afterSaleInfoVO)">确认收货同意退款</button>
							</block>
							<!-- 退货已拒绝 -->
							<block v-if="(item[idefOrderInfoVO(item.orderSource)].orderStatus === 99006)">
								<button class="btn btn-confirm" @click="confirmReturnItemHandle(item[idefOrderInfoVO(item.orderSource)].afterSaleInfoVO)">确认收货同意退款</button>
							</block>
							<!-- 平台介入 -->
							<block v-if="item[idefOrderInfoVO(item.orderSource)].orderStatus === 99008">
								<block v-if="item[idefOrderInfoVO(item.orderSource)].afterSaleInfoVO">
									<!-- 平台介入结束 -->
									<button v-if="item[idefOrderInfoVO(item.orderSource)].orderStatusDesc === '平台介入中'" class="btn" @click="goAdduceEvidence(item[idefOrderInfoVO(item.orderSource)].afterSaleInfoVO)">去举证</button>
									<!-- platformScenario  002 同意售后  006确认收货同意退款 -->
									<button v-if="['001', '002'].includes(item[idefOrderInfoVO(item.orderSource)].afterSaleInfoVO.platformScenario)" class="btn btn-confirm" @click="afterSalesSecond(item[idefOrderInfoVO(item.orderSource)])">同意售后</button>
									<button v-if="item[idefOrderInfoVO(item.orderSource)].afterSaleInfoVO.platformScenario === '006'" class="btn btn-confirm" @click="confirmReturnItemHandle(item[idefOrderInfoVO(item.orderSource)].afterSaleInfoVO)">确认收货同意退款</button>
								</block>
							</block>
						</view>
					</block>

					<!-- <view class="ver-mid courier-number" v-if="item[idefOrderInfoVO(item.orderSource)].orderStatus === 3"> -->
					<view class="ver-mid courier-number" v-if="isShowTracking(item[idefOrderInfoVO(item.orderSource)])">
						<view class="label">快递单号: </view>
						<view class="number-info">
							<text class="number">{{ isShowTracking(item[idefOrderInfoVO(item.orderSource)]) }}</text>
							<text class="line">|</text>
							<text class="copy" @click="copyClipboar(isShowTracking(item[idefOrderInfoVO(item.orderSource)]))">复制</text>
							<text @click="editLogisticsNumber(item[idefOrderInfoVO(item.orderSource)])" v-if="item[idefOrderInfoVO(item.orderSource)].orderStatus === 3">
								<image class="editNumber" src="/static/images/order/editNumber.png"></image>
							</text>
						</view>
					</view>
					<template v-if="item[idefOrderInfoVO(item.orderSource)].afterSaleInfoVO">
						<view class="receipt-tip" style="margin: 20rpx 0 -24rpx;" v-if="item[idefOrderInfoVO(item.orderSource)].orderStatus === 99005 && item[idefOrderInfoVO(item.orderSource)].afterSaleInfoVO.urgShipItems">
							卖家催收了该订单，记得去收货哦～
							<image class="monster-icon" src="/static/images/order/monster-icon.png"></image>
						</view>
					</template>
				</view>
			</z-paging>
		</view>

		<!-- toast提示 -->
		<custom-toast ref="toast" />
		<!-- 售后确认pop -->
		<custom-confirm ref="afterSalesConfirmPop" title="售后确认" @sumitEvent="submitReturnItem">
			请确保您的货品已收到或与对方协商一致，您确定要同意本次售后操作吗？
		</custom-confirm>
		<!-- 取消订单pop -->
		<custom-confirm ref="cancelOrderPopDom" title="取消订单" @sumitEvent="canclOrderCallBack">
			{{currentOrderSource==='005'?'没支付保证金之前都可以取消订单，':''}}是否确定取消该订单？
		</custom-confirm>
		<!-- 支付保证金 -->
		<PayPop v-if="payInfo.payHave" @close="payInfo.payHave = false" :type="1" :orderCode="payInfo.orderCode" :orderPageStatus="2" :price="payInfo.price" />
		<!-- 修改价格 -->
		<EditPrice ref="editPriceDom" @callBack="paging.reload()" />
		<!-- 拒绝 -->
		<Refuse ref="refuseDom" @callBack="afterSalesCallBack()" />
		<!-- 同意退货退款 -->
		<AgreeRefundPop v-if="showAgreePop" @closePop="showAgreePop=false" ref="agreeRefundDom" @callBack="afterSalesCallBack()" />
		<!-- 请选择当前物品状态 -->
		<SelectGoodsStatus ref="selectGoodsStatusDom" @callBack="afterSalesCallBack()" />

		<custom-confirm ref="interceptionShipmentPop" title="售后确认" @sumitEvent="interceptionShipmentHanle">
			请确保您的货品已收到或与对方协商一致，您确定要同意本次售后操作吗？
		</custom-confirm>
		<custom-confirm ref="cancleFahuoPop" title="取消发货" @sumitEvent="cancleFahuoHanle">
			买家已付款，由于您未正常发货，将<text>扣除您支付该商品的保证金¥{{panMarginAmount}}</text>，您确定要取消发货吗？
		</custom-confirm>
		<!-- 同意pop -->
		<custom-confirm ref="agreeConfirmPop" title="同意售后" @sumitEvent="agreeSetting">
			<view class="reason-box">
				<view class="cell-row">
					<view class="label-left">售后原因</view>
					<view class="value-right">{{ _afterSaleInfoVO.afterSaleReasonDesc }}</view>
				</view>
				<view class="cell-row" v-if="reBackMapMReason">
					<view class="label-left">{{ reBackMapMReason.marginTitle }}</view>
					<view class="value-right">{{ reBackMapMReason.marginAmount }}</view>
				</view>
				<view class="cell-row">
					<view class="label-left">退款金额:</view>
					<view class="value-right"><text class="org-color">¥{{ clickItemObj.totalPrice }}</text></view>
				</view>
				<view class="margin-tip" v-if="reBackMapMReason">{{ reBackMapMReason.msg1 }}</view>
			</view>
			<view class="second-confirm">是否确定同意该订单售后？</view>
			<!-- 请确保您的货品已收到或与对方协商一致，您确定要同意本次售后操作吗？ -->
		</custom-confirm>

		<uni-popup ref="inputDialog" type="dialog">
			<uni-popup-dialog ref="inputClose" mode="input" title="修改物流单号" value="" placeholder="请输入物流单号" @confirm="dialogInputConfirm" />
		</uni-popup>

	</view>
</template>
<script setup>
	import { ref, nextTick, computed } from "vue";
	import { onLoad, onUnload } from "@dcloudio/uni-app"
	import { getOrderSellerList, getOrderBuyerList, urgReceiptOrderItems, confirmAfterSales, confirmReturnItem, shipOrderItems, cancelShipOrderItems, closeOrder, urgAfterSaleSentItem, interceptionShipment, cancelSellerOrder, updateTrackingNumber } from '@/api/order/order.js'
	import EditPrice from '../components/EditPrice.vue'
	import Refuse from '../components/Refuse.vue'
	import SelectGoodsStatus from '../components/SelectGoodsStatus.vue'
	import AgreeRefundPop from '../components/AgreeRefundPop.vue'
	import customRefresher from '@/components/custom-refresher/custom-refresher.vue'
	import customNomore from '@/components/custom-nomore/custom-nomore.vue'
	import PayPop from '@/components/payPop/PayPop.vue'
	import { diffTime, createChatEvent, getPublishPackageItemDTOList, getMoneyImgUrl, dealLabelInfos } from '@/utils/common.js'
	import { getReasonMapSeller } from '@/utils/reason.js'
	import store from '@/store';
	const userId = computed(() => store.state.user.userId);
	const inputDialog = ref(null)
	const isShowLoaing = ref(true)
	const tabMenuList = ref([])
	const paging = ref(null)
	const current = ref(0)
	const afterSalesConfirmPop = ref(null)
	const cancelApplyPop = ref(null)
	const interceptionShipmentPop = ref(null)
	const toast = ref(null)
	const isShowPop = ref(false)
	const agreeConfirmPop = ref(null)
	const editPriceDom = ref(null)
	const currentTabStatus = ref('')
	const dataList = ref([])
	const payInfo = ref({
		payHave: false,
		orderCode: '',
		price: ''
	})
	const _afterSaleInfoVO = ref({})
	const currentOrderSource = ref('');

	// BARGAIN("001", "议价订单"),
	// PACKAGE("002", "打包发布订单"),
	// COMMON("003", "普通发布订单"),
	// PURCHASE("004", "求购订单"),
	// GRAIL_PURCHASE("005", "大盘求购"),
	// GRAIL_PUBLISH("006", "大盘出售"),
	// STORAGE_PURCHASE("007", "寄存仓库求购"),
	// STORAGE_PUBLISH("008", "寄存仓库出售"),

	/**
	 * 卖家 订单状态
	 * 【1-已提交】、【2-待发货】 、【3-已发货】、【4-交易成功】、【9-异常】、【11-待卖家支付保证金】
	 **/

	//跳转到订单详情
	const goDetailPage = (orderSource, infoVO) => {
		console.log("infoVO: " + JSON.stringify(infoVO));
		const { orderStatus, afterSalesStatus = '', orderCode, isCreateHuiFuOrder } = infoVO
		if (orderStatus == 9 && isCreateHuiFuOrder == -1) return
		const paramsUrl = `orderStatus=${orderStatus}&orderSource=${orderSource}&orderCode=${orderCode}&pageType=2`
		let url = `/pages/order/orderDetail/index?${paramsUrl}`
		//售后中
		if (orderStatus.toString().includes('990') || [8, 10].includes(orderStatus)) {
			// pageType: 1 我买到的  2:我卖出的
			url = `/pages/order/orderDetail/afterSalesDetail?${paramsUrl}`
		}
		//异常订单
		// [5,6,7,9]
		if ([5, 6, 7, 9].includes(orderStatus)) url = `/pages/order/abnormalOrder/index?${paramsUrl}`
		uni.navigateTo({ url })
	}

	const idefOrderInfoVO = (orderSource) => {
		const map = {
			'001': 'bargainOrderInfoVO',
			'002': 'packageOrderInfoVO',
			'003': 'commonOrderInfoVO',
			'004': 'purchaseOrderInfoVO',
			'006': 'grailPublishOrderInfoVO', //大盘出售
			'005': 'grailPurchaseOrderInfoVO' //大盘求购
		}
		return map[orderSource]
	}
	const goIndexPage = () => {
		uni.switchTab({
			url: '/pages/index'
		})
	}
	const invalidMarginPay = () => {
		uni.showToast({
			title: '还未到支付时间',
			duration: 2000,
			icon: "none"
		})
	}
	const timeup = () => {
		let time = setTimeout(() => {
			paging.value.reload()
			clearTimeout(time)
		}, 1500)
	}

	const currentClickOrderCode = ref('')
	const editLogisticsNumber = (obj) => {
		const { orderCode } = obj
		currentClickOrderCode.value = orderCode
		inputDialog.value.open()
	}

	const isEnglishOrLetterOrNumber = (str) => {
		return /^[A-Za-z0-9]+$/.test(str)
	}

	const dialogInputConfirm = async (v) => {
		if (!isEnglishOrLetterOrNumber(v)) {
			uni.showToast({
				title: '请输入正确的物流单号',
				duration: 2000,
				icon: "none"
			})
			return
		}

		const res = await updateTrackingNumber({ orderCode: currentClickOrderCode.value, trackingNumber: v, type: 1 })

		if (res.code === 200) {
			uni.showToast({
				title: '修改成功',
				duration: 2000
			})
			isShowLoaing.value = false
			paging.value.reload()
		}
	}

	const afterSalesCallBack = (title = '操作成功', tabValue = 99) => {
		uni.showToast({
			title,
			duration: 2000
		})
		isShowLoaing.value = false
		showAgreePop.value = false
		currentTabStatus.value = tabValue
		paging.value.reload()
	}

	const confirmOrder = async (orderCode) => {
		const params = {
			sentPictUrls: [],
			trackingNumber: '',
			orderCode,
		}
		const res = await shipOrderItems(params)
		if (res.code !== 200) return
		uni.showToast({
			title: '确认成功',
			duration: 2000
		})
		isShowLoaing.value = false
		currentTabStatus.value = ''
		paging.value.reload()
	}

	//取消订单
	const cancelOrderPopDom = ref(null)
	const currentOrderCode = ref('')
	const openCancleOrder = (orderCode, orderSource) => {
		currentOrderCode.value = orderCode;
		currentOrderSource.value = orderSource;
		cancelOrderPopDom.value.open();
	}
	const canclOrderCallBack = async () => {
		uni.showLoading({ title: '', mask: true })
		const res = await cancelSellerOrder({ orderCode: currentOrderCode.value })
		cancelOrderPopDom.value.close()
		uni.hideLoading()
		uni.showToast({
			title: '订单已取消',
			duration: 2000
		})
		isShowLoaing.value = false
		// reLoadPage()	
		paging.value.reload()
	}
	const queryList = (pageNo, pageSize) => {
		const params = {
			pageNum: pageNo - 1,
			pageSize: pageSize,
			orderStatus: currentTabStatus.value,
			// beginTime: "",
			// endTime: ""
		}
		if (isShowLoaing.value) uni.showLoading({ title: '', mask: true })
		getOrderSellerList(params).then(res => {
			const { rows, otherData } = res.data
			paging.value.complete(rows)
			tabMenuList.value = [{ name: '全部订单', count: '', code: '' }, ...otherData.jsonArray]
			if (isShowLoaing.value) uni.hideLoading()
			// paging.value.complete(mockData)
		}).catch(res => {
			paging.value.complete([])
			if (isShowLoaing.value) uni.hideLoading()
		})
	}
	const tabClick = (i, item) => {
		if (current.value != i) {
			current.value = i
		}
		isShowLoaing.value = true
		currentTabStatus.value = item.code
		paging.value.reload()
	}
	//非担保交易关闭订单
	const closeOrderHandle = async (orderCode) => {
		const res = await closeOrder({ orderCode })
		uni.showToast({
			title: '关闭成功',
			duration: 2000
		})
		isShowLoaing.value = false
		currentTabStatus.value = ''
		paging.value.reload()
	}

	//支付保证金
	const payMarginHandle = async (item) => {
		const { marginAmount, orderCode } = item
		payInfo.value.orderCode = orderCode
		payInfo.value.price = marginAmount
		payInfo.value.payHave = true
	}
	//售后提醒退货
	const urgAfterSaleSentItemHandle = async (_VO) => {
		const res = await urgAfterSaleSentItem({ afterSaleCode: _VO.afterSaleCode })
		if (res.code !== 200) return
		uni.showToast({
			title: '提醒成功',
			duration: 2000
		})
	}
	// 仅退款中->未发货->已发货 ->确认收货同意退款
	const interceptionShipmentConfirm = (_VO) => {
		_afterSaleInfoVO.value = _VO
		interceptionShipmentPop.value.open()
	}
	const interceptionShipmentHanle = async () => {
		uni.showLoading({ title: '', mask: true })
		const res = await interceptionShipment({ afterSaleCode: _afterSaleInfoVO.value.afterSaleCode })
		if (res.code !== 200) return
		uni.hideLoading();
		afterSalesCallBack('操作成功', 4)
	}

	const isShowTracking = (item) => {
		const _orderStatus = item.orderStatus
		const _map = {
			3: item.trackingNumber,
			99005: item.afterSaleInfoVO.refundTrackingNumbers,
			99002: item.afterSaleInfoVO.rejectTrackingNumbers
		}
		return _map[_orderStatus]
	}
	/**
	 * 查看无物流
	 * trackingType: 1- 订单快递查询 2-审批拒绝快递查询 3-退货快递查询
	 * trackingNumbers: 1-trackingNumber 2-rejectTrackingNumbers 3- refundTrackingNumbers
	 * trackingCompany: 1-trackingCompany 2-rejectTrackingCompany 3- refundTrackingCompany
	 */
	const viewLogisticsTrail = (item, keyName, trackingType) => {
		const trackingNumbers = (trackingType === 1) ? item[`${keyName}Number`] : (item.afterSaleInfoVO[`${keyName}Number`] || item.afterSaleInfoVO[`${keyName}Numbers`])
		const trackingCompany = (trackingType === 1) ? item[`${keyName}Company`] : item.afterSaleInfoVO[`${keyName}Company`]
		const { orderCode } = item
		uni.navigateTo({
			url: `/pages/order/orderDetail/logisticsTrail?orderCode=${orderCode}&trackingNumbers=${trackingNumbers}&trackingCompany=${trackingCompany}&trackingType=${trackingType}`
		})
	}
	//编辑价格
	const editPriceEvent = (row) => {
		const { totalPrice, orderCode } = row
		editPriceDom.value.openPop({ totalPrice, orderCode })
	}
	//判断是否为售后
	const isAfterSale = (orderStatus) => orderStatus.toString().includes(99)
	const getCrownNumbers = (arr = []) => {
		let str = ''
		arr.forEach(item => {
			const { crownType, numDetails } = item
			str += `、${getPublishPackageItemDTOList(item.crownType, item.numDetails)}`
		})
		return str.substr(1)
	}

	// 复制
	const copyClipboar = async (value) => {
		uni.setClipboardData({
			data: value,
			success: function() {}
		})
	}

	//售后拒绝
	const refuseDom = ref(null)
	// refuseType 1: 拒绝  2: 拒收
	const openRefusePop = (afterSaleInfoVO, refuseType = 1) => {
		refuseDom.value.openPop(afterSaleInfoVO, refuseType)
	}

	const isShowNewEvidenceTip = (dataItem) => {
		const { orderStatus, afterSaleInfoVO } = dataItem
		return (orderStatus === 99008) && (afterSaleInfoVO && afterSaleInfoVO.isNewBuyerEvidence)
	}
	//售后同意二次确认pop 
	const afterSalesSecond = (itemRow) => {
		agreeConfirmPop.value.open()
		clickItemObj.value = itemRow
		const _afterSaleVO = itemRow.afterSaleInfoVO
		_afterSaleInfoVO.value = _afterSaleVO
		if (itemRow.needMargin) {
			const reBackReasonMapSeller = getReasonMapSeller(itemRow.marginAmount, itemRow.violationRecord)
			reBackMapMReason.value = reBackReasonMapSeller[_afterSaleVO.afterSaleReasonId]
		}
	}

	//取消发货
	const cancleFahuoPop = ref(null);
	const panMarginAmount = ref('');
	const panOrderCode = ref('');
	const clickQxfh = (marginAmountVo, orderCodeVo) => {
		panMarginAmount.value = marginAmountVo;
		panOrderCode.value = orderCodeVo;
		cancleFahuoPop.value.open();
	}
	const cancleFahuoHanle = async () => {
		const res = await cancelShipOrderItems({ orderCode: panOrderCode.value })

		if (res.code === 200) {
			uni.showToast({
				title: '取消发货成功',
				duration: 2000
			})
			cancleFahuoPop.value.close();
			paging.value.reload()
		}
	}

	//售后同意
	const clickItemObj = ref(null)
	const agreeRefundDom = ref(null)
	const showAgreePop = ref(false)
	const reBackMapMReason = ref(null)
	const selectGoodsStatusDom = ref(false)
	const agreeSetting = async () => {
		const { afterSaleCode, afterSaleTypeId, afterSaleReasonId } = _afterSaleInfoVO.value
		// 退货退款
		if (afterSaleTypeId === 1) {
			showAgreePop.value = true
			nextTick(() => {
				agreeRefundDom.value.openPop(afterSaleCode)
			})
			return
		}
		//仅退款
		if (afterSaleReasonId === 21) { //未收到货
			selectGoodsStatusDom.value.openPop(afterSaleCode)
		} else { // 直接同意[仅退款和商家协商一致]
			//agreeConfirmPop.value.open()
			confirmAfterSalesHandle()
		}
	}
	// 直接同意[仅退款和商家协商一致]
	const confirmAfterSalesHandle = async () => {
		const { afterSaleCode } = _afterSaleInfoVO.value
		const params = {
			isAgree: 1, //0表示拒绝 1表示同意
			afterSaleCode
		}
		uni.showLoading({ title: '', mask: true })
		const res = await confirmAfterSales(params)
		if (res.code !== 200) return
		uni.hideLoading();
		uni.showToast({
			title: '操作成功',
			duration: 2000
		})
		isShowLoaing.value = false
		paging.value.reload()
	}
	//确认收货同意退款
	const confirmReturnItemHandle = async (_item) => {
		_afterSaleInfoVO.value = _item
		afterSalesConfirmPop.value.open()
	}
	//确认收货同意退款 提交
	const submitReturnItem = async () => {
		const { afterSaleCode } = _afterSaleInfoVO.value
		const params = {
			afterSaleCode,
			isAccept: 1,
		}
		uni.showLoading({ title: '', mask: true })
		const res = await confirmReturnItem(params)
		uni.hideLoading()
		if (res.code !== 200) return
		uni.showToast({
			title: '操作成功',
			duration: 2000
		})
		isShowLoaing.value = false
		paging.value.reload()
	}

	//提醒收货
	const remindHandle = async (orderCode) => {
		const res = await urgReceiptOrderItems({ orderCode })
		if (res.code === 200) {
			uni.showToast({
				title: '操作成功',
				duration: 2000
			})
		}
	}
	const contactFn = (row) => {
		const { orderSource } = row
		const item = row[idefOrderInfoVO(orderSource)]
		const { orderCode, orderStatus, buyerUserId, productName, totalPrice, itemImageUrl = '', pictureDetails = '', productCategoryId = '', goldCoinSpecList = [] } = item
		let _img = ''
		let jumpDetailUrl = ''
		let crownNumbers = ''
		if (orderSource === '001') {
			crownNumbers = getCrownNumbers(item.crownNumbers)
		}
		if (['002', '003', '005', '006'].includes(orderSource)) {
			_img = itemImageUrl || pictureDetails.split(',')[0]
		}
		if (orderSource === '004') {
			_img = getMoneyImgUrl(productCategoryId, goldCoinSpecList)
		}

		if (orderStatus.toString().includes('990') || [8, 10].includes(orderStatus)) {
			jumpDetailUrl = `/pages/order/orderDetail/afterSalesDetail?orderCode=${orderCode}&sellerUserId=${userId.value}`
		} else {
			jumpDetailUrl = `/pages/order/orderDetail/index?orderCode=${orderCode}&sellerUserId=${userId.value}`
		}


		const _obj = {
			productName,
			totalSellingPrice: totalPrice,
			img: _img,
			descriptionDetails: item.descriptionDetails,
			type: "product",
			pageType: 3, //2: 求购 3:订单
			numStrs: crownNumbers,
			id: orderCode,
			jumpDetailUrl
		}

		createChatEvent(buyerUserId, _obj)
	}

	//举证
	const goAdduceEvidence = (_o, isHistory = false) => {
		const url = isHistory ? `/pages/order/adduceEvidence/history?platformAfterSalesCode=${_o.platformAfterSalesCode}` :
			`/pages/order/adduceEvidence/index?platformAfterSalesCode=${_o.platformAfterSalesCode}`
		uni.navigateTo({ url })
	}

	const setIsShowPop = (v) => {
		isShowPop.value = v
	}

	onLoad((e) => {
		const _currentTabStatus = e.currentTabStatus * 1 || ''
		currentTabStatus.value = _currentTabStatus
	})

	defineExpose({ isShowPop })
	/** 保证金加入后，有5个超时  
		1.支付超时时间   30分钟
		2.订单冷静期   15分钟
		3.保证金支付时间 120分钟 
		4.发货超时时间   2天
		5.收货超时时间 7天
	**/
</script>

<style scoped lang="scss">
	@import "@/static/scss/orderCommon.scss";

	.view-hsy {
		display: flex;
		flex-direction: column;
		align-items: center;
		position: fixed;
		right: 28rpx;
		top: 108rpx;
		z-index: 999;

		.image-sy {
			width: 40rpx;
			height: 40rpx;
		}

		.text-hsy {
			font-family: PingFangSC, PingFang SC;
			font-weight: 400;
			font-size: 22rpx;
			color: #ABABAB;
			line-height: 22rpx;
		}
	}

	.container {
		width: 750rpx;
		height: 100vh;
		display: flex;
		flex-direction: column;
		font-family: PingFangSC, PingFang SC;
		overflow: hidden;
		background: #f8f8f8;
	}

	.second-confirm {
		font-weight: 600;
		font-size: 30rpx;
		color: #2C2E3A;
	}

	.reason-box {
		background: #F8F8F8;
		border-radius: 12rpx;
		padding: 24rpx 16rpx;
		margin-bottom: 20rpx;

		.margin-tip {
			font-weight: 400;
			font-size: 26rpx;
			color: #BF7D2B;
			text-align: right;
			margin-top: -12rpx;
		}

		.cell-row {
			display: flex;
			justify-content: space-between;
			margin-bottom: 12rpx;

			.label-left {
				font-size: 28rpx;
				color: #2C2E3A;
			}

			.value-right {
				font-weight: 600;
				font-size: 28rpx;
				color: #2C2E3A;

				.org-color {
					color: #FF5500;
				}
			}
		}
	}

	::v-deep {

		.uni-countdown__splitor,
		.uni-countdown__number {
			color: #bf7d2b !important;
		}
	}

	.view-body {
		flex: 1;
		padding: 20rpx 28rpx;
		overflow-y: scroll;
		-webkit-overflow-scrolling: touch;
		background: #f8f8f8;

	}

	.tradingMargin-info,
	.tradingMargin-amount {
		font-size: 24rpx;
		margin-bottom: 10rpx;
	}

	.tradingMargin-info {
		color: #BF7D2B;
	}

	.tradingMargin-amount {
		color: #656565;
	}

	.courier-number {
		font-size: 28rpx;
		margin-top: 16rpx;
		border-top: 2rpx dashed #F3F3F3;
		border-top: 2rpx dashed #f8f8f8;
		padding: 25rpx 0 5rpx;
		position: relative;

		.editNumber {
			width: 24rpx;
			height: 26rpx;
			padding: 4rpx;
			box-sizing: content-box;
			vertical-align: middle;
			margin: -4rpx 0 0 26rpx;
		}

		&:before {
			content: '';
			width: 15rpx;
			height: 30rpx;
			background-color: #F8F8F8;
			border-top-right-radius: 50px;
			border-bottom-right-radius: 50px;
			position: absolute;
			left: -20rpx;
			top: -16rpx;
			box-shadow: inset -4rpx 1rpx 4rpx #rgba(44, 46, 58, 0.04);
		}

		&:after {
			content: '';
			width: 15rpx;
			height: 30rpx;
			background-color: #F8F8F8;
			border-top-left-radius: 50px;
			border-bottom-left-radius: 50px;
			position: absolute;
			right: -20rpx;
			top: -16rpx;
			box-shadow: inset 4rpx 1rpx 4rpx rgba(44, 46, 58, 0.04);
		}

		.label {
			color: #2C2E3A;
		}

		.number {
			color: #BF7D2B;
		}

		.line {
			color: #ABABAB;
			margin: 0 10rpx
		}

	}

	.link-btn {
		font-weight: 600;
		font-size: 26rpx;
		color: #FFC400;
		padding-right: 24rpx;
		background: url('/static/images/order/arr-right.png') no-repeat right center;
		background-size: 16rpx auto;
		display: inline-block;
		margin-left: 10rpx;
	}

	.remind-wrap {
		height: 110rpx;
		position: relative;
		margin-bottom: -24rpx;

		.receipt-tip {
			position: absolute;
			bottom: 0;
		}
	}

	.receipt-tip {
		height: 54rpx;
		background: linear-gradient(270deg, #77C16C 0%, #429234 100%);
		border-radius: 0rpx 40rpx 0rpx 0rpx;
		padding: 0 32rpx 0 70rpx;
		display: inline-block;
		color: #fff;
		line-height: 54rpx;
		position: relative;
		font-size: 24rpx;

		.monster-icon {
			width: 108rpx;
			height: 120rpx;
			position: absolute;
			left: -35rpx;
			top: -56rpx;
		}

		.uni-icons {
			position: absolute;
			right: -20rpx;
			top: -35rpx;
			cursor: pointer;
		}
	}

	.total-price {
		position: relative;
	}

	.card-section {
		background: #fff;
		box-shadow: 2rpx 4rpx 8rpx 0rpx rgba(44, 46, 58, 0.04);
		border-radius: 12rpx;
		padding: 0 20rpx 20rpx;
		position: relative;
		margin-bottom: 20rpx;

		.pro-info {
			font-size: 28rpx;
			margin-bottom: 20rpx;
		}

		.spe-info {
			margin-top: 20rpx;

			.refund-txt {
				color: #bf7d2b;
				font-size: 30rpx;
				font-weight: 600;

				&.fail {
					color: #ff5500;
				}
			}
		}

		.order-status {
			margin-bottom: 20rpx;

			.after-sales-info {
				font-weight: 400;
				font-size: 28rpx;
				color: #BF7D2B;
				margin-left: 12rpx;
				display: inline-block;
				margin-top: 10rpx;
			}

			.order-mark {
				height: 48rpx;
				background: #ffc400;
				padding: 0 26rpx 0 16rpx;
				border-radius: 12rpx 0rpx 12rpx 0rpx;
				font-size: 28rpx;
				color: #fff;
				line-height: 48rpx;
				text-align: center;
				margin: 0 0 0 -20rpx;
				display: inline-block;

				.icon {
					height: 30rpx;
					width: 34rpx;
					display: inline-block;
					vertical-align: middle;
					margin-top: -3rpx;
					margin-right: 4rpx;
				}

				// 0: "待支付",
				// 1: "售后中",
				// 2: "退款",
				// 3: "交易成功",
				// 4: "交易关闭",
				// 5: "异常",
				// 6: "待收货" ,
				// 7: "待签收", 
				// 8: "平台介入中", 
				//待支付
				&.status-0 .icon,
				&.status-11 .icon {
					background: url('/static/images/order/waitPaying.png') no-repeat center center;
					background-size: 32rpx 32rpx;
				}

				//售后中
				&.status-1 .icon {
					background: url('/static/images/order/afterSale.png') no-repeat center center;
					background-size: 32rpx 32rpx;
				}

				//退款
				&.status-2 .icon,
				&.status-8 .icon,
				&.status-10 .icon {
					background: url('/static/images/order/refund.png') no-repeat center center;
					background-size: 32rpx 32rpx;
				}

				//异常
				&.status-6 .icon,
				&.status-5 .icon {
					background: url('/static/images/order/abnormal.png') no-repeat center -4rpx;
					background-size: 32rpx 30rpx;
				}

				// 交易成功、交易关闭
				&.status-4 .icon {
					display: none;
				}

				&.status-4 {
					background: none;
					color: #ffc400;
					padding: 20rpx 0 40rpx 20rpx;
				}

				//异常
				&.status-9 .icon {
					background: url('/static/images/order/abnormal.png') no-repeat center center;
					background-size: 32rpx 32rpx;
				}

				//已提交
				&.status-1 .icon {
					background: url('/static/images/order/list-icon.png') no-repeat center center;
					background-size: 30rpx 32rpx;
				}

				&.status-99 .icon {
					background: url('/static/images/order/afterSale.png') no-repeat center center;
					background-size: 32rpx 32rpx;
				}

				//待收货、待签收、已发货、待发货
				&.status-2 .icon,
				&.status-3 .icon {
					background: url('/static/images/order/car.png') no-repeat center center;
					background-size: 32rpx 32rpx;
				}

			}
		}

		.action-row {
			text-align: right;
		}

		.btn {
			height: 56rpx;
			line-height: 56rpx;
		}

		.time-row {
			display: flex;
			justify-content: space-between;
			align-items: center;

			.time {
				color: #bf7d2b;
				font-size: 28rpx;
				padding-left: 30rpx;
				background: url('/static/images/order/clock.png') no-repeat left center;
				background-size: 26rpx 26rpx;

				&.spe {
					padding-left: 0;
					font-size: 26rpx;
					background: none;
				}
			}
		}
	}

	.orderBox-5 {
		.selected-info {
			background: #f8f8f8;

			.selected-title {
				filter: grayscale(100%);
			}

			.total-price {
				background: #eee;

				.t0 {
					color: #ababab;
					font-size: 24rpx;
				}

				.t1 {
					color: #ababab;
				}

				.t2,
				.t3 {
					color: #2c2e3a;
				}
			}

			// filter: grayscale(100%);
		}
	}

	.orderBox-2 .selected-info {

		.t2,
		.t3 {
			color: #ababab !important;
		}
	}
</style>