<!-- 我买到的 -->
<template>
	<view class="container">
		<custom-nav-bar>我买到的</custom-nav-bar>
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
				<view class="card-section" v-for="(item, i) in dataList" :key="`c{i}`" :class="`orderBox-${item[idefOrderInfoVO(item.orderSource)].orderStatus}`">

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
								<view style="display: inline-block;" @click="goAdduceEvidence(item[idefOrderInfoVO(item.orderSource)].afterSaleInfoVO, true)">卖家传了新的举证信息 <text class="link-btn">去查看</text></view>
							</block>
						</text>
					</view>
					<view class="avatar-info">
						<image class="avatar" :src="item[idefOrderInfoVO(item.orderSource)].sellerAvatar || '/static/images/profile.png'" mode="aspectFill"></image>
						<view class="user-name">{{ item[idefOrderInfoVO(item.orderSource)].sellerNickName }}</view>
						<view class="contact-seller" @click="contactFn(item)">联系卖家</view>
					</view>

					<!-- 议价订单 -->
					<view v-if="item.orderSource === '001'" @click="goDetailPage(item.orderSource, item[idefOrderInfoVO(item.orderSource)])">
						<view class="pro-info">商品名称：{{ item[idefOrderInfoVO(item.orderSource)].productName }}</view>
						<view class="selected-info">
							<view class="selected-title">成交冠号(共{{ item[idefOrderInfoVO(item.orderSource)].totalCount }} {{ getUnitByNumType(1) }})</view>
							<view class="selected-main">
								{{ getCrownNumbers(item[idefOrderInfoVO(item.orderSource)].crownNumbers) }}
							</view>
							<!-- 待支付 -->
							<block v-if="item[idefOrderInfoVO(item.orderSource)].orderStatus === 1">
								<view class="total-price">
									<text class="t0">参考总价:¥{{ item[idefOrderInfoVO(item.orderSource)].referencePrice }}</text><text class="t1">需付款:</text>
									<text class="t2">¥{{ item[idefOrderInfoVO(item.orderSource)].totalPrice }}</text>
								</view>
							</block>
							<block v-else>
								<view class="total-price">
									<text class="t0">参考总价:¥{{ item[idefOrderInfoVO(item.orderSource)].referencePrice }}</text><text class="t1">成交总价:</text>
									<text class="t2">¥{{ item[idefOrderInfoVO(item.orderSource)].totalPrice }}</text>
									<!-- 待收货 -->
									<view class="receipt-tip" v-if="item[idefOrderInfoVO(item.orderSource)].orderStatus === 2 && item[idefOrderInfoVO(item.orderSource)].urgReceiptOrderItems">
										卖家催收了该订单，记得确认收货哦～
										<image class="monster-icon" src="/static/images/order/monster-icon.png"></image>
									</view>
								</view>
							</block>
						</view>
					</view>
					<!-- 发布订单 -->
					<view class="publish-pro-info" v-if="['002', '003'].includes(item.orderSource)" @click="goDetailPage(item.orderSource, item[idefOrderInfoVO(item.orderSource)])">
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
					<view class="publish-pro-info" v-if="item.orderSource === '004'" @click="goDetailPage(item.orderSource, item[idefOrderInfoVO(item.orderSource)])">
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
					<view class="publish-pro-info" v-if="item.orderSource === '005' || item.orderSource === '006'" @click="goDetailPage(item.orderSource, item[idefOrderInfoVO(item.orderSource)])">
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
					<block v-if="item[idefOrderInfoVO(item.orderSource)].orderStatus === 1&&item.orderSource==='005'">
						<view class="time-row" style="padding-top: 0;">
							<view class="time">
								取消订单将扣除该保证金
							</view>
						</view>
					</block>
					<block v-if="[5,6,7,9].includes(item[idefOrderInfoVO(item.orderSource)].orderStatus)&&['005', '006'].includes(item.orderSource)">
						<view class="time-row" style="padding-top: 0;">
							<view class="time" v-if="item[idefOrderInfoVO(item.orderSource)].isCreateHuiFuOrder==2">因对方取消订单，¥{{item[idefOrderInfoVO(item.orderSource)].marginAmount}}保证金已赔付到您的账户</view>
							<view class="time" v-if="item[idefOrderInfoVO(item.orderSource)].isCreateHuiFuOrder==3">因您取消订单，¥{{item[idefOrderInfoVO(item.orderSource)].marginAmount}}保证金已赔给对方</view>
							<view class="time" v-if="item[idefOrderInfoVO(item.orderSource)].isCreateHuiFuOrder==4">因您超时未支付，¥{{item[idefOrderInfoVO(item.orderSource)].marginAmount}}保证金已赔付到您的账户</view>
							<view class="time" v-if="item[idefOrderInfoVO(item.orderSource)].isCreateHuiFuOrder==-2">因对方取消订单，¥{{item[idefOrderInfoVO(item.orderSource)].marginAmount}}保证金将赔付到您的账户</view>
							<view class="time" v-if="item[idefOrderInfoVO(item.orderSource)].isCreateHuiFuOrder==-3">因您取消订单，¥{{item[idefOrderInfoVO(item.orderSource)].marginAmount}}保证金将赔给对方</view>
							<view class="time" v-if="item[idefOrderInfoVO(item.orderSource)].isCreateHuiFuOrder==-4">因您超时未支付，¥{{item[idefOrderInfoVO(item.orderSource)].marginAmount}}保证金将赔付到您的账户</view>
							<view class="time" v-if="item[idefOrderInfoVO(item.orderSource)].isCreateHuiFuOrder==5">双方无责违约</view>
						</view>
					</block>
					<!-- 待支付 -->
					<block v-if="item[idefOrderInfoVO(item.orderSource)].orderStatus === 1">
						<view class="time-row">
							<view>
								<view class="time" v-if="dateFun(item)">
									支付剩余时间:
									<uni-countdown :show-day="false" :hour="dateFun(item).h" :minute="dateFun(item).m" :second="dateFun(item).s" />
								</view>
								<text v-else class="time">支付已超时</text>
							</view>
						</view>
						<view class="action-row">
							<button v-if="item.orderSource==='004'" class="btn" style="margin-left: 0;" @click="editPriceEvent(item[idefOrderInfoVO(item.orderSource)])">修改价格</button>
							<button class="btn" style="margin-left: 0;" @tap="openPop(cancelOrderPopDom), currentOrderCode=item[idefOrderInfoVO(item.orderSource)].orderCode,clickOrderSource=item.orderSource">取消订单</button>
							<button v-if="currentTabStatus!=11" @click="toPay(item)" style="margin-left: 10rpx;" class="btn btn-confirm">{{item.orderSource==='005'?'支付货款':'继续支付'}}</button>
						</view>
					</block>
					<!-- 售后中 -->
					<block v-if="isAfterSale(item[idefOrderInfoVO(item.orderSource)].orderStatus)">
						<view class="action-row">
							<!-- 等待卖家处理 -->
							<block v-if="(item[idefOrderInfoVO(item.orderSource)].orderStatus === 99001)">
								<button class="btn" @click="platformInterventionHandle(item[idefOrderInfoVO(item.orderSource)].afterSaleInfoVO)">平台介入</button>
								<button class="btn btn-confirm" @click="openCancelAfterPop(item[idefOrderInfoVO(item.orderSource)].afterSaleInfoVO)">撤销申请</button>
							</block>
							<!-- 卖家已拒绝您的申请 -->
							<block v-if="(item[idefOrderInfoVO(item.orderSource)].orderStatus === 99002)">
								<button style="margin-left: 0; padding: 0 16rpx;" v-if="item[idefOrderInfoVO(item.orderSource)].afterSaleInfoVO.rejectTrackingCompany" @click="viewLogisticsTrail(item[idefOrderInfoVO(item.orderSource)], 'rejectTracking', 2)" class="btn">查看物流</button>
								<button class="btn" @click="platformInterventionHandle(item[idefOrderInfoVO(item.orderSource)].afterSaleInfoVO)">平台介入</button>
								<button v-if="item[idefOrderInfoVO(item.orderSource)].afterSaleInfoVO.afterSaleReasonId === 23" class="btn" @tap="applyAfterSales(item.orderSource, item[idefOrderInfoVO(item.orderSource)], true)">更新售后</button>
								<button class="btn btn-confirm" @click="openCancelAfterPop(item[idefOrderInfoVO(item.orderSource)].afterSaleInfoVO)">撤销申请</button>
							</block>
							<!-- 拦截中 -->
							<block v-if="(item[idefOrderInfoVO(item.orderSource)].orderStatus === 99003)">
								<button class="btn btn-confirm" @click="platformInterventionHandle(item[idefOrderInfoVO(item.orderSource)].afterSaleInfoVO)">平台介入</button>
							</block>
							<!-- 待退货 -->
							<block v-if="(item[idefOrderInfoVO(item.orderSource)].orderStatus === 99004)">
								<button class="btn" @click="platformInterventionHandle(item[idefOrderInfoVO(item.orderSource)].afterSaleInfoVO)">平台介入</button>
								<navigator style="display: inline-block;" :url="`/pages/order/deliverGoods/index?orderCode=${item[idefOrderInfoVO(item.orderSource)].orderCode}&pageType=1`">
									<button class="btn btn-confirm">去退货</button>
								</navigator>
							</block>
							<!-- 退货待处理  -->
							<block v-if="(item[idefOrderInfoVO(item.orderSource)].orderStatus === 99005)">
								<button class="btn" @click="platformInterventionHandle(item[idefOrderInfoVO(item.orderSource)].afterSaleInfoVO)">平台介入</button>
								<button v-if="item[idefOrderInfoVO(item.orderSource)].afterSaleInfoVO.refundTrackingCompany" @click="viewLogisticsTrail(item[idefOrderInfoVO(item.orderSource)], 'refundTracking', 3)" class="btn">查看物流</button>
								<button class="btn btn-confirm" @click="urgShipAfterSaleItemsHandle(item[idefOrderInfoVO(item.orderSource)].afterSaleInfoVO)">提醒收货</button>
							</block>
							<!-- 卖家已拒收了您发的商品  -->
							<block v-if="(item[idefOrderInfoVO(item.orderSource)].orderStatus === 99006)">
								<button class="btn btn-confirm" @click="platformInterventionHandle(item[idefOrderInfoVO(item.orderSource)].afterSaleInfoVO)">平台介入</button>
							</block>
							<!-- 平台介入中 -->
							<block v-if="(item[idefOrderInfoVO(item.orderSource)].orderStatus === 99008)">
								<template v-if="item[idefOrderInfoVO(item.orderSource)].orderStatusDesc === '平台介入中'">
									<button class="btn" @click="goAdduceEvidence(item[idefOrderInfoVO(item.orderSource)].afterSaleInfoVO)">去举证</button>
									<button class="btn btn-confirm" @click="openCancelAfterPop(item[idefOrderInfoVO(item.orderSource)].afterSaleInfoVO)">撤销申请</button>
								</template>
								<button v-else class="btn btn-confirm" @click="openCancelAfterPop(item[idefOrderInfoVO(item.orderSource)].afterSaleInfoVO)">关闭申请</button>
							</block>
						</view>
					</block>
					<!-- 待卖家支付保证金 11-->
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
						</template>

						<template v-else>
							<!-- 冷静期 15min -->
							<view class="time-row" v-if="item[idefOrderInfoVO(item.orderSource)].marginCoolingOffTimeStamp > item[idefOrderInfoVO(item.orderSource)].nowTimeStamp" style="padding-top: 0;">
								<view class="time spe">
									待支付保证金开始时间:
									<uni-countdown style="display: inline-block;" :show-day="false" :hour="diffTime(item[idefOrderInfoVO(item.orderSource)].nowTimeStamp, item[idefOrderInfoVO(item.orderSource)].marginCoolingOffTimeStamp).h" :minute="diffTime(item[idefOrderInfoVO(item.orderSource)].nowTimeStamp, item[idefOrderInfoVO(item.orderSource)].marginCoolingOffTimeStamp).m" :second="diffTime(item[idefOrderInfoVO(item.orderSource)].nowTimeStamp, item[idefOrderInfoVO(item.orderSource)].marginCoolingOffTimeStamp).s" @timeup="timeup" />
								</view>
								<view>
								</view>
							</view>
							<view class="time-row" style="padding-top: 0;" v-else>
								<view class="time">
									保证金支付剩余时间:
									<uni-countdown style="display: inline-block;" v-if="diffTime(item[idefOrderInfoVO(item.orderSource)].nowTimeStamp, item[idefOrderInfoVO(item.orderSource)].marginPayExpireTimeStamp)" :show-day="false" :hour="diffTime(item[idefOrderInfoVO(item.orderSource)].nowTimeStamp, item[idefOrderInfoVO(item.orderSource)].marginPayExpireTimeStamp).h" :minute="diffTime(item[idefOrderInfoVO(item.orderSource)].nowTimeStamp, item[idefOrderInfoVO(item.orderSource)].marginPayExpireTimeStamp).m" :second="diffTime(item[idefOrderInfoVO(item.orderSource)].nowTimeStamp, item[idefOrderInfoVO(item.orderSource)].marginPayExpireTimeStamp).s" />

									<text v-else>已超时</text>
								</view>
								<view>
								</view>
							</view>
						</template>
						<view class="action-row">
							<button class="btn" @tap="openPop(cancelOrderPopDom), currentOrderCode=item[idefOrderInfoVO(item.orderSource)].orderCode">取消订单</button>
							<button class="btn btn-confirm" @tap="remidMarginPay(item[idefOrderInfoVO(item.orderSource)].orderCode)">提醒付款</button>
						</view>
					</block>
					<!-- 待收货 2-->
					<block v-if="item[idefOrderInfoVO(item.orderSource)].orderStatus === 2">
						<view class="time-row" style="margin-bottom: 10rpx;">
							<view v-if="(item[idefOrderInfoVO(item.orderSource)].transactionMode === 0)">&nbsp;</view>
							<block v-else>
								<view class="time" v-if="diffTime(item[idefOrderInfoVO(item.orderSource)].nowTimeStamp, item[idefOrderInfoVO(item.orderSource)].sentExpireTimeStamp)">
									卖家发货剩余时间:
									<template v-if="item[idefOrderInfoVO(item.orderSource)].currentCargoStatus && diffTime(item[idefOrderInfoVO(item.orderSource)].nowTimeStamp, item[idefOrderInfoVO(item.orderSource)].sentExpireTimeStamp).d > 2">
										{{ diffTime(item[idefOrderInfoVO(item.orderSource)].nowTimeStamp, item[idefOrderInfoVO(item.orderSource)].sentExpireTimeStamp).d }}天
									</template>
									<template v-else>
										<uni-countdown style="display: inline-block;" :show-day="!!diffTime(item[idefOrderInfoVO(item.orderSource)].nowTimeStamp, item[idefOrderInfoVO(item.orderSource)].sentExpireTimeStamp).d" :day="diffTime(item[idefOrderInfoVO(item.orderSource)].nowTimeStamp, item[idefOrderInfoVO(item.orderSource)].sentExpireTimeStamp).d" :hour="diffTime(item[idefOrderInfoVO(item.orderSource)].nowTimeStamp, item[idefOrderInfoVO(item.orderSource)].sentExpireTimeStamp).h" :minute="diffTime(item[idefOrderInfoVO(item.orderSource)].nowTimeStamp, item[idefOrderInfoVO(item.orderSource)].sentExpireTimeStamp).m" :second="diffTime(item[idefOrderInfoVO(item.orderSource)].nowTimeStamp, item[idefOrderInfoVO(item.orderSource)].sentExpireTimeStamp).s" />
									</template>
								</view>
								<template v-else>
									<view class="wy-tip" v-if="item[idefOrderInfoVO(item.orderSource)].needMargin">
										<uni-icons type="info" color="#ABABAB" size="16" />
										<view style="flex: 1;">卖家可能因“发货超时”违约，平台将在24小时内进行核实，并赔付违约金至您的账户。</view>
									</view>
								</template>
							</block>
						</view>
						<view class="action-row">
							<!-- 非担保交易 -->
							<block v-if="item[idefOrderInfoVO(item.orderSource)].transactionMode === 0 && !item[idefOrderInfoVO(item.orderSource)].needMargin">
								<button class="btn btn-confirm" @click="closeOrderHandle(item[idefOrderInfoVO(item.orderSource)].orderCode)">关闭订单</button>
							</block>
							<block v-else>
								<button class="btn" @click="applyAfterSales(item.orderSource, item[idefOrderInfoVO(item.orderSource)])">申请售后</button>
								<button class="btn btn-confirm" @click="remindDeliverGoods(item[idefOrderInfoVO(item.orderSource)])">提醒发货</button>
							</block>
						</view>
					</block>
					<!-- 待签收 -->
					<block v-if="item[idefOrderInfoVO(item.orderSource)].orderStatus === 3">
						<view class="action-row">
							<template v-if="item[idefOrderInfoVO(item.orderSource)].transactionMode === 0 && !item[idefOrderInfoVO(item.orderSource)].needMargin">
								<button class="btn btn-confirm" @click="confirmReceiver(item[idefOrderInfoVO(item.orderSource)], item.orderSource)">确认收货</button>
							</template>
							<template v-else>
								<button class="btn" v-if="item[idefOrderInfoVO(item.orderSource)].trackingCompany" @click="viewLogisticsTrail(item[idefOrderInfoVO(item.orderSource)], 'tracking', 1)">查看物流</button>
								<button class="btn" @click="applyAfterSales(item.orderSource, item[idefOrderInfoVO(item.orderSource)])">申请售后</button>
								<button class="btn btn-confirm" @click="confirmReceiver(item[idefOrderInfoVO(item.orderSource)], item.orderSource)">确认收货</button>
							</template>
						</view>
					</block>
					<!-- 待签收 -->
					<!-- 待收货 -->
					<view class="ver-mid courier-number" v-if="isShowTracking(item[idefOrderInfoVO(item.orderSource)])">
						<view class="label">快递单号: </view>
						<view class="number-info">
							<text class="number">{{ isShowTracking(item[idefOrderInfoVO(item.orderSource)]) }}</text>
							<text class="line">|</text>
							<text class="copy" @click="copyClipboar(isShowTracking(item[idefOrderInfoVO(item.orderSource)]))">复制</text>
							<text @click="editLogisticsNumber(item[idefOrderInfoVO(item.orderSource)])" v-if="item[idefOrderInfoVO(item.orderSource)].orderStatus === 99005">
								<image class="editNumber" src="/static/images/order/editNumber.png"></image>
							</text>
						</view>
					</view>
					<view class="receipt-tip" style="margin-top: 40rpx;" v-if="item[idefOrderInfoVO(item.orderSource)].orderStatus === 3 && item[idefOrderInfoVO(item.orderSource)].urgReceiptOrderItems">
						卖家催收了该订单，记得确认收货哦～
						<image class="monster-icon" src="/static/images/order/monster-icon.png"></image>
					</view>
					<template v-if="item[idefOrderInfoVO(item.orderSource)].afterSaleInfoVO">
						<view class="receipt-tip" v-if="item[idefOrderInfoVO(item.orderSource)].orderStatus === 99004 && item[idefOrderInfoVO(item.orderSource)].afterSaleInfoVO.urgSentItem">
							卖家催收了该订单，记得去退货哦～
							<image class="monster-icon" src="/static/images/order/monster-icon.png"></image>
						</view>
					</template>
				</view>
			</z-paging>
		</view>

		<!-- toast提示 -->
		<custom-toast ref="toast" />
		<!-- 撤销申请pop -->
		<custom-confirm ref="cancelApplyPopDom" title="撤销申请" @sumitEvent="confirmCallBackHandle">
			请确保您的货品已收到或与对方协商一致，您确定要撤销本次操作吗？
		</custom-confirm>
		<!-- 取消订单pop -->
		<custom-confirm ref="cancelOrderPopDom" title="取消订单" @sumitEvent="canclOrderCallBack">
			{{clickOrderSource==='005'?'该订单双方已支付保证金，取消订单将赔付给对方保证金，请确认是否取消？':'卖家没支付保证金之前都可以取消订单，是否确定取消该订单？'}}
		</custom-confirm>
		<custom-confirm ref="receiveOrderConfirm" title="确认收到货了吗" @sumitEvent="receiveOrderItemsHandle">
			<view>
				<view class="avatar-info">
					<image class="avatar" :src="clickItemRow.sellerAvatar || '/static/images/profile.png'" mode="aspectFill"></image>
					<view class="user-name">{{ clickItemRow.sellerNickName }}</view>
				</view>
				<!-- 议价订单 -->
				<view v-if="clickOrderSource === '001'">
					<view class="pro-info">商品名称：{{ clickItemRow.productName }}</view>
					<view class="selected-info" style="margin: 10rpx 0 -25rpx;">
						<view class="selected-title">成交冠号(共{{ clickItemRow.totalCount }} {{ getUnitByNumType(1) }})</view>
						<view class="selected-main">
							{{ getCrownNumbers(clickItemRow.crownNumbers) }}
						</view>
						<view class="total-price">
							<text class="t1">成交总价:</text>
							<text class="t2">¥{{ clickItemRow.totalPrice }}</text>
						</view>
					</view>
				</view>
				<!-- 发布订单 -->
				<view class="publish-pro-info" v-if="['002', '003'].includes(clickOrderSource)" style="margin-bottom: -35rpx;">
					<view class="img-box">
						<image class="img" :src="clickItemRow.itemImageUrl || clickItemRow.pictureDetails.split(',')[0]" mode="aspectFit"></image>
					</view>
					<view class="right-info">
						<view class="title">{{ clickItemRow.productName }}</view>
						<view class="desc" v-if="clickItemRow.descriptionDetails">{{ clickItemRow.descriptionDetails }}</view>
						<view class="price"><text class="unit">¥</text><text class="value">{{ clickItemRow.totalPrice}}</text>
						</view>
					</view>
				</view>
			</view>
		</custom-confirm>
		<!-- 修改价格 -->
		<EditPrice ref="editPriceDom" :ifGreater="true" @callBack="paging.reload()" />
		<!-- 支付 -->
		<PayPop v-if="payInfo.payHave" @close="payInfo.payHave = false" :orderCode="payInfo.orderCode" :price="payInfo.price" />
		<!-- 选择售后类型pop -->
		<SelectAfterSalesTypePop v-if="isShowAfterSales" ref="selectAfterSalesDom" @callBack="afterSalesCallBack" @closePop="isShowAfterSales=false" />

		<!-- 预售提示pop -->
		<custom-confirm ref="currentCargoDom" title="提醒发货" confirmText="好的" :showCancelBtn="false" @sumitEvent="currentCargoDom.close()">
			当前商品为预售，商家最晚与{{ _sentExpireTime }}发货，请您耐心等待。
		</custom-confirm>

		<!-- 实名认证pop -->
		<custom-confirm ref="authPopDom" title="实名认证" @sumitEvent="goToNameAuth" :maskClick="false" confirmText="去实名">
			<view style="text-align: center;">为确保您的退款顺利进行并保障合法权益，请先完成实名认证。</view>
		</custom-confirm>

		<uni-popup ref="inputDialog" type="dialog">
			<uni-popup-dialog ref="inputClose" mode="input" title="修改物流单号" value="" placeholder="请输入物流单号" @confirm="dialogInputConfirm" />
		</uni-popup>
	</view>
</template>
<script setup>
	import { ref, nextTick, computed } from "vue";
	import { getOrderBuyerList, receiveOrderItems, urgMarginPay, cancelOrder, cancelAfterSales, closeOrder, updateTrackingNumber } from '@/api/order/order.js'
	import { platformIntervention, urgShipAfterSaleItems } from '@/api/order/order.js'
	import moment from 'moment'
	import { onLoad, onUnload } from "@dcloudio/uni-app"
	import SelectAfterSalesTypePop from '../components/SelectAfterSalesTypePop/Index.vue'
	import customRefresher from '@/components/custom-refresher/custom-refresher.vue'
	import customNomore from '@/components/custom-nomore/custom-nomore.vue'
	import EditPrice from '../components/EditPrice.vue'
	import { saveBargainOrder, urgSentItem } from '/api/order/order.js'
	import PayPop from '@/components/payPop/PayPop.vue'
	import { diffTime, createChatEvent, getPublishPackageItemDTOList, getUnitByNumType, getMoneyImgUrl, dealLabelInfos, goToNameAuth } from '@/utils/common.js'
	import { getCurrentInstance } from 'vue'
	const { proxy } = getCurrentInstance()
	const isShowLoaing = ref(true)
	const dataList = ref([])
	const paging = ref(null)
	const inputDialog = ref(null)

	import store from '@/store'
	const isAuthenticationBank = computed(() => [2, 3].includes(store.state.user.finishLevel))

	// BARGAIN("001", "议价订单"),
	// PACKAGE("002", "打包发布订单"),
	// COMMON("003", "普通发布订单"),
	// PURCHASE("004", "求购订单"),
	// GRAIL_PURCHASE("005", "大盘求购"),
	// GRAIL_PUBLISH("006", "大盘出售"),
	// STORAGE_PURCHASE("007", "寄存仓库求购"),
	// STORAGE_PUBLISH("008", "寄存仓库出售"),

	/**
	 * 买家 订单状态
	 * 【1-待支付】、【2-待收货】 、【3-待签收】、【4-交易成功】、【9-异常】、【99-售后】、【11-待卖家支付保证金】
	 **/

	/** 保证金加入后，有5个超时  
		1.支付超时时间   30分钟
		2.订单冷静期   15分钟
		3.保证金支付时间 120分钟 
		4.发货超时时间   2天
		5.收货超时时间 7天
	**/
	const tabMenuList = ref([
		{ name: '全部订单', count: '', code: 0 },
		{ name: '待支付', count: '', code: 1 },
		{ name: '待卖家支付保证金', count: '', code: 11 },
		{ name: '待收货', count: '', code: 2 },
		{ name: '待签收', count: '', code: 3 },
		{ name: '交易成功', count: '', code: 4 },
		{ name: '异常', count: '', code: 9 }
		// { name: '售后', count: '', code: 99 }
	])
	const current = ref(0)
	const toast = ref(null)
	const isShowPop = ref(false)
	const currentTabStatus = ref('')
	const payInfo = ref({
		payHave: false,
		orderCode: '',
		price: ''
	})
	const MAP_STATUS = ref({
		1: "待支付",
		4: "交易成功",
		9: "交易关闭",
		5: "异常",
		6: "异常",
		7: "异常",
		2: "待收货",
		3: "待签收",
		11: "待卖家支付保证金",
		99: "售后"
	})

	/**
	售后记录(新建) 001
	买家：【等待卖家处理】 卖家：【待处理】
	售后记录(卖家拒绝售后)002
	买家：〔卖家已拒绝你的申请】 卖家：(己拒绝】
	售后记录(拦截返货） 003 买家：【拦截中，卖家：〔拦截中】
	售后记录(待买方退货)004 买家：【去退货】卖家：【待验收】
	售后记录(买方己退货）005
	买家：【待买家退货确认】卖家：【确认收货同意退款】
	006（卖家拒绝收货） 买家【卖家拒绝收货】 卖家【拒绝收货】
	售后记录(平台介入）008 买家：【平台介入】卖家：【平台介入】
	售后记录（完成）010 买家：【完成】 卖家：【完成】
	*/
	//刷新
	const reLoadPage = () => {
		current.value = 0
		currentTabStatus.value = ''
		paging.value.reload()
	}

	const orderInfo_map = {
		'001': 'bargainOrderInfoVO',
		'002': 'packageOrderInfoVO',
		'003': 'commonOrderInfoVO',
		'004': 'purchaseOrderInfoVO',
		'006': 'grailPublishOrderInfoVO', //大盘出售
		'005': 'grailPurchaseOrderInfoVO' //大盘求购
	}

	const goIndexPage = () => {
		uni.switchTab({
			url: '/pages/index'
		})
	}

	const timeup = () => {
		let time = setTimeout(() => {
			paging.value.reload()
			clearTimeout(time)
		}, 1500)
	}

	const idefOrderInfoVO = (orderSource) => orderInfo_map[orderSource]

	const editPriceDom = ref(null)
	//编辑价格
	const editPriceEvent = (row) => {
		const { totalPrice, orderCode } = row
		editPriceDom.value.openPop({ totalPrice, orderCode })
	}

	const getCrownNumbers = (arr = []) => {
		let str = ''
		arr.forEach(item => {
			const { crownType, numDetails } = item
			str += `、${getPublishPackageItemDTOList(item.crownType, item.numDetails)}`
		})
		return str.substr(1)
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
		const trackingNumbers = (trackingType == 1) ? item[`${keyName}Number`] : (item.afterSaleInfoVO[`${keyName}Number`] || item.afterSaleInfoVO[`${keyName}Numbers`])
		const trackingCompany = (trackingType == 1) ? item[`${keyName}Company`] : item.afterSaleInfoVO[`${keyName}Company`]
		const { orderCode } = item
		uni.navigateTo({
			url: `/pages/order/orderDetail/logisticsTrail?orderCode=${orderCode}&trackingNumbers=${trackingNumbers}&trackingCompany=${trackingCompany}&trackingType=${trackingType}`
		})
	}

	const contactFn = (row) => {
		const { orderSource } = row
		const item = row[idefOrderInfoVO(orderSource)]
		const { orderCode, orderStatus, sellerUserId, productName, totalPrice, itemImageUrl = '', pictureDetails = '', productCategoryId = '', goldCoinSpecList = [] } = item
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
			jumpDetailUrl = `/pages/order/orderDetail/afterSalesDetail?orderCode=${orderCode}&sellerUserId=${sellerUserId}`
		} else {
			jumpDetailUrl = `/pages/order/orderDetail/index?orderCode=${orderCode}&sellerUserId=${sellerUserId}`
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

		createChatEvent(sellerUserId, _obj)
	}

	//跳转到订单详情
	const goDetailPage = (orderSource, infoVO) => {
		const { orderStatus, afterSalesStatus = '', orderCode } = infoVO
		const paramsUrl = `orderStatus=${orderStatus}&orderSource=${orderSource}&orderCode=${orderCode}&pageType=1`
		let url = `/pages/order/orderDetail/index?${paramsUrl}`
		//售后中
		if (orderStatus.toString().includes('990') || [8, 10].includes(orderStatus)) {
			// pageType: 1 我买到的  2:我卖出的
			url = `/pages/order/orderDetail/afterSalesDetail?${paramsUrl}`
		}
		//异常订单
		if ([5, 6, 7, 9].includes(orderStatus)) url = `/pages/order/abnormalOrder/index?${paramsUrl}`
		uni.navigateTo({ url })
	}

	/** 支付 */
	const toPay = (item) => {
		const { orderSource, bargainOrderInfoVO, publishOrderInfoVO } = item
		const { totalPrice, orderCode, marginAmount, transactionMode } = item[idefOrderInfoVO(item.orderSource)]
		payInfo.value.orderCode = orderCode
		payInfo.value.price = (transactionMode == 0) ? marginAmount : totalPrice
		payInfo.value.payHave = true
	}

	//判断是否为售后
	const isAfterSale = (orderStatus) => orderStatus.toString().includes(99)

	const urgShipAfterSaleItemsHandle = async (_VO) => {
		const res = await urgShipAfterSaleItems({ afterSaleCode: _VO.afterSaleCode })
		uni.showToast({
			title: '提醒成功',
			duration: 2000
		})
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

		const res = await updateTrackingNumber({ orderCode: currentClickOrderCode.value, trackingNumber: v, type: 2 })

		if (res.code === 200) {
			uni.showToast({
				title: '修改成功',
				duration: 2000
			})
			isShowLoaing.value = false
			paging.value.reload()
		}
	}

	// 复制
	const copyClipboar = async (value) => {
		uni.setClipboardData({
			data: value,
			success: function() {}
		})
	}

	const queryList = (pageNo, pageSize) => {
		const params = {
			pageNum: pageNo - 1,
			pageSize: pageSize,
			orderStatus: currentTabStatus.value || ''
		}

		if (isShowLoaing.value) { uni.showLoading({ title: '', mask: true }) }
		getOrderBuyerList(params).then(res => {
			const { rows = [], otherData } = res.data
			paging.value.complete(rows)
			tabMenuList.value = [{ name: '全部订单', count: '', code: '' }, ...otherData.jsonArray]

			if (isShowLoaing.value) uni.hideLoading()
			// paging.value.complete(mockData)
		}).catch(res => {
			// paging.value.complete(false)
			paging.value.complete([])
			if (isShowLoaing.value) uni.hideLoading()
		})
	}
	const tabClick = (i, item) => {
		if (current.value != i) {
			current.value = i
		}
		currentTabStatus.value = item.code
		isShowLoaing.value = true
		paging.value.reload()
	}
	//打开延长收货pop
	const openPop = (v) => {
		v.open()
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

	//售后撤销申请
	const cancelApplyPopDom = ref(null)
	const currentAfterSaleCode = ref('')
	const confirmCallBackHandle = async () => {
		const res = await cancelAfterSales({ afterSaleCode: currentAfterSaleCode.value })
		if (res.code !== 200) return
		cancelApplyPopDom.value.close()
		uni.showToast({
			title: '已撤销申请',
			duration: 2000
		})
		isShowLoaing.value = false
		paging.value.reload()
	}

	const openCancelAfterPop = (item) => {
		currentAfterSaleCode.value = item.afterSaleCode
		cancelApplyPopDom.value.open()
	}

	//申请售后
	const isShowAfterSales = ref(false)
	const selectAfterSalesDom = ref(null)
	//isUpdate是否更新售后，只显示仅退款，仅退款中与商家协商一致有更新售后
	const applyAfterSales = (orderSource, item, isUpdate = false) => {
		if (!isAuthenticationBank.value) {
			authPopDom.value.open()
			return
		}
		isShowAfterSales.value = true
		nextTick(() => {
			selectAfterSalesDom.value.openPop({ ...item, orderSource }, isUpdate)
		})
	}

	const afterSalesCallBack = (title = '操作成功', tabValue = 99) => {
		uni.showToast({
			title,
			duration: 2000
		})
		isShowLoaing.value = false
		currentTabStatus.value = tabValue
		isShowAfterSales.value = false
		paging.value.reload()
	}

	const authPopDom = ref(null)

	//平台介入
	const platformInterventionHandle = async (_o) => {
		const afterSaleCode = _o.afterSaleCode
		const res = await platformIntervention({ afterSaleCode })
		if (res.code !== 200) return
		afterSalesCallBack('平台介入成功')
	}

	//举证
	const goAdduceEvidence = (_o, isHistory = false) => {
		const url = isHistory ? `/pages/order/adduceEvidence/history?platformAfterSalesCode=${_o.platformAfterSalesCode}` :
			`/pages/order/adduceEvidence/index?platformAfterSalesCode=${_o.platformAfterSalesCode}`
		uni.navigateTo({ url })
	}

	const isShowNewEvidenceTip = (dataItem) => {
		const { orderStatus, afterSaleInfoVO } = dataItem
		return (orderStatus === 99008) && (afterSaleInfoVO && afterSaleInfoVO.isNewSellerEvidence)
	}

	const setIsShowPop = (v) => {
		isShowPop.value = v
	}

	const clickItemRow = ref(null)
	const clickOrderSource = ref('')
	const confirmReceiver = (itemRow, _orderSource) => {
		currentOrderCode.value = itemRow.orderCode
		clickItemRow.value = itemRow
		clickOrderSource.value = _orderSource
		receiveOrderConfirm.value.open()
	}
	//确认收货
	const receiveOrderConfirm = ref(null)
	const receiveOrderItemsHandle = async () => {
		uni.showLoading({ title: '', mask: true })
		const res = await receiveOrderItems({ orderCode: currentOrderCode.value })
		if (res.code !== 200) return
		cancelOrderPopDom.value.close()
		uni.hideLoading();
		uni.showToast({
			title: '操作成功',
			duration: 2000,
		})
		isShowLoaing.value = false
		// reLoadPage()
		paging.value.reload()
	}
	//倒计时
	const dateFun = (item) => {
		const { bargainOrderInfoVO, packageOrderInfoVO, commonOrderInfoVO, purchaseOrderInfoVO, grailPublishOrderInfoVO, grailPurchaseOrderInfoVO } = item
		const map = {
			'001': bargainOrderInfoVO,
			'002': packageOrderInfoVO,
			'003': commonOrderInfoVO,
			'004': purchaseOrderInfoVO,
			'006': grailPublishOrderInfoVO, //大盘出售
			'005': grailPurchaseOrderInfoVO //大盘求购
		}
		const InfoVO = map[item.orderSource]
		const { nowTimeStamp = 0, payExpireTimeStamp = 0 } = InfoVO
		const diffStamp = payExpireTimeStamp - nowTimeStamp
		return diffTime(nowTimeStamp, payExpireTimeStamp)
	}
	//取消订单
	const cancelOrderPopDom = ref(null)
	const currentOrderCode = ref('')
	const canclOrderCallBack = async () => {
		uni.showLoading({ title: '', mask: true })
		const res = await cancelOrder({ orderCode: currentOrderCode.value })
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

	//提醒卖家付款
	const remidMarginPay = async (orderCode) => {
		const res = await urgMarginPay({ orderCode })
		if (res.code !== 200) return
		uni.showToast({
			title: '提醒成功',
			duration: 2000,
		})
	}
	//提醒发货
	const currentCargoDom = ref(null)
	const _sentExpireTime = ref('')
	const remindDeliverGoods = async (item) => {
		const { orderCode, nowTimeStamp, sentExpireTimeStamp, currentCargoStatus, sentExpireTime } = item
		if (currentCargoStatus) { //预售
			const days = diffTime(nowTimeStamp, sentExpireTimeStamp).d
			if (days >= 2) {
				_sentExpireTime.value = moment(sentExpireTime).format('YYYY年MM月DD日')
				currentCargoDom.value.open()
				return
			}
		}

		const res = await urgSentItem({ orderCode })
		if (res.code !== 200) return
		uni.showToast({
			title: '提醒成功',
			duration: 2000
		})
	}

	onLoad((e) => {
		const _currentTabStatus = e.currentTabStatus * 1 || ''
		currentTabStatus.value = _currentTabStatus

	})
	defineExpose({ isShowPop })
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

	.view-body {
		flex: 1;
		padding: 20rpx 28rpx;
		overflow-y: scroll;
		-webkit-overflow-scrolling: touch;
		background: #f8f8f8;
	}

	.wy-tip {
		color: #ABABAB;
		font-size: 24rpx;
		margin-bottom: 10rpx;
		display: flex;

		.uni-icons {
			margin: 1rpx 4rpx 0 0;
		}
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
		background: url(/static/images/order/arr-right.png) no-repeat right center;
		background-size: 16rpx auto;
		display: inline-block;
		margin-left: 10rpx;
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

				//待支付、待支付保证金
				&.status-1 .icon,
				&.status-11 .icon {
					background: url('/static/images/order/waitPaying.png') no-repeat center center;
					background-size: 32rpx 32rpx;
				}

				//异常
				&.status-6 .icon {
					background: url('/static/images/order/abnormal.png') no-repeat center -4rpx;
					background-size: 32rpx 30rpx;
				}

				&.status-8 .icon {
					background: url('/static/images/order/refund.png') no-repeat center center;
					background-size: 32rpx 30rpx;
				}

				//平台介入中、售后中
				// &.status-1 .icon,
				&.status-99 .icon {
					background: url('/static/images/order/afterSale.png') no-repeat center center;
					background-size: 32rpx 32rpx;
				}

				//退款
				// &.status-2 .icon {
				//   background: url(/static/images/order/refund.png) no-repeat center center;
				//   background-size: 32rpx 32rpx;
				// }

				// 交易成功、交易关闭
				&.status-4 .icon,
				&.status-9 .icon {
					display: none;
				}

				&.status-4,
				&.status-9 {
					background: none;
					color: #ffc400;
					padding: 20rpx 0 40rpx 20rpx;
				}

				//异常
				&.status-5 .icon {
					background: url('/static/images/order/abnormal.png') no-repeat center center;
					background-size: 32rpx 32rpx;
				}

				//待收货 待签收
				&.status-2 .icon,
				&.status-3 .icon {
					background: url('/static/images/order/car.png') no-repeat center center;
					background-size: 32rpx 32rpx;
				}

			}
		}

		.action-row {
			text-align: right;
			margin-bottom: 6rpx;
		}

		.btn {
			height: 56rpx;
			line-height: 56rpx;
			background: #fff;

			&.disabled {
				background: #C2C2C2;
				color: #fff;
				border: none;
			}
		}

		.time-row {
			display: flex;
			justify-content: space-between;
			align-items: center;

			.uni-countdown {
				display: inline-block;

				::v-deep {

					.uni-countdown__number,
					.uni-countdown__splitor {
						color: #bf7d2b !important;
						font-size: 26rpx !important;
					}
				}
			}

			.time {
				color: #bf7d2b;
				font-size: 28rpx;
				padding-left: 26rpx;
				background: url('/static/images/order/clock.png') no-repeat left center;
				background-size: 24rpx 24rpx;
			}
		}
	}

	.selected-info {
		margin-bottom: 20rpx;
	}

	.orderBox-9,
	.orderBox-5,
	.orderBox-6 .orderBox-7 {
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
		}
	}

	//退款
	// .orderBox-2 .selected-info {

	//   .t2,
	//   .t3 {
	//     color: #ababab !important;
	//   }
	// }
</style>