<template>
	<view class="container">
		<block v-if="isAuthenticationBank">
			<!-- custom-nav-bar -->
			<custom-nav-bar> {{ (orderType == 16 ) ? '发布求购' : '发布出售' }}</custom-nav-bar>
			<view class="view-body">
				<view class="section-card" v-if="orderType == 0">
					<view class="collection-name"><text>藏品名称</text> <text>{{ formData.productName || (initParams && initParams.productName )}}</text></view>
				</view>
				<view class="section-card" v-if="orderType == 0">
					<view class="title-h1">打包出售包含冠号</view>
					<view class="pack-cell" v-for="(item, i) in publishPackageItemDTOList" :key="`p-${i}`">
						<view class="pro-info">
							<view class="img-box">
								<image class="img" :src="item.imageUrls" mode="aspectFit" @tap="previewImage" :data-src="item.imageUrls"></image>
							</view>
							<view class="right-info">
								<view class="title ver-mid">{{ item.bankNoteNumberTags }}<text class="total-num">数量:{{ item.productQuantity }}{{ getUnitByNumType(item.consecutiveNumType) }}</text></view>
								<view class="desc" style="white-space: pre-line;">{{ getPublishPackageItemDTOList(item.consecutiveNumType, item.headTailBookNoteNumDetailsList) }}</view>
								<view class="reference-price">参考价:¥{{ item.referencePrice }}</view>
								<view class="action-row">
									<view class="price">¥{{ item.transactionUnitPrice }}</view>
									<view class="btn-group">
										<button class="btn" @click="deletePublishPackage(i)" v-if="(publishPackageItemDTOList.length > 1)">删除</button>
										<button class="btn btn-confirm" @click="openEditPop(item, i)">编辑</button>
									</view>
								</view>
							</view>
						</view>
					</view>
					<view class="bottom-summary">
						<view class="summary-title ver-mid">
							<view>识别数量:{{ summary.identifyQuantity }}张</view>
							<view>出售总价</view>
						</view>
						<view class="summary-value ver-mid">
							<view class="label">参考总价:¥{{ summary.referenceTotalPrice }}</view>
							<view class="value">¥{{ summary.totalSellingPrice }}</view>
						</view>
					</view>
				</view>

				<template v-if="[1,4, 8, 16].includes(orderType)">
					<view class="section-card">
						<view class="title-h1">分类/鉴定机构</view>
						<view class="title-h2">分类</view>
						<BanknotesCategory :otherArg="{ isEdit: !!id || isHotGoldCoin, productCategoryId: formData.productCategoryId, orderType}" @paperCallBack="paperCallBack" @tabChange="categoryChange">
						</BanknotesCategory>

						<view v-show="formData.productCategoryId === 'dc2456b4c0c246eeadfa8161e394f96a' || orderType == 4">
							<CoinList :isCanChangePro="!isHotGoldCoin" ref="coinListDom" @updateParentCoinList="updateCoinArgList"></CoinList>
						</view>
					</view>
					<view class="section-card">
						<input class="input" type="text" v-model="formData.productName" placeholder="请输入商品名称">
					</view>
					<!-- {{ recognitionNumbersList }} -->
					<view class="section-card" v-if="[1,4].includes(orderType) && tabCategoryType === 'paper_money' && formData.productCategoryId">
						<view class="title-h1 flex-row">
							<view>
								添加纪念钞属性
								<block v-if="!recognitionNumbersList.length && !selectTagsList.length">
									<text class="tip">详细的属性更容易被搜索到哟～</text>
									<image class="icon" src="/static/images/information/kt.png"></image>
								</block>
							</view>
							<view class="editArg" @click="changePaperArg" v-if="recognitionNumbersList.length || selectTagsList.length">更改属性<image class="changeIcon" src="/static/images/information/changeArg.png"></image>
							</view>
						</view>
						<view class="idefy-panel" v-if="!(recognitionNumbersList.length + selectTagsList.length)">
							<view class="left-add-numbers">
								<view class="title-row">添加号码</view>
								<view class="idefy-row">
									<view class="idefy-cell" @click="openRecognition('1')">图片识别<uni-icons type="right" color="#fff" size="14"></uni-icons></view>
									<view class="idefy-cell" @click="openRecognition('2')">输入识别<uni-icons type="right" color="#fff" size="14"></uni-icons></view>
								</view>
							</view>
							<view class="middle-or">
								<image class="or-icon" mode="aspectFit" src="/static/images/information/or-icon.png"></image>
							</view>
							<view class="add-label-panel" @click="filterMark">
								<view class="title-row">添加标签<uni-icons type="right" color="#fff" size="14"></uni-icons>
								</view>
							</view>
						</view>

						<view v-if="markInfo" class="mark-panel">
							<view class="mark-header">
								<view>标签</view>
								<view @click="filterMark">
									<image class="filter-icon" src="/static/images/information/filter-icon.png" />筛选标签
								</view>
							</view>
							<view class="no-data" v-if="!markInfo">
								<image src="/static/images/information/noData.png" />
								<view>暂无信息</view>
							</view>
							<view v-else class="mark-desc">{{ markInfo }}</view>
						</view>
						<template v-if="bookNoteNumberInfoDetailList.length">
							<view class="pack-title">打包出售包含冠号</view>
							<view class="numbers-box">
								<uni-collapse>
									<uni-collapse-item title-border="none" :border="false" :open="true" v-for="(item, i) in bookNoteNumberInfoDetailList" :key="`note-${i}`">
										<template v-slot:title>
											<view class="merge-title">{{ item.horizontalTagName}}</view>
										</template>
										<view class="numbers-info">
											<text class="cell-numbers" v-for="(cell, _i) in getPublishPackageItemDTOList(item.consecutiveNumType, item.headTailBookNoteNumDetailsList, true)" :key="`cee-${_i}`">
												{{ cell }}<template v-if="_i !== getPublishPackageItemDTOList(item.consecutiveNumType, item.headTailBookNoteNumDetailsList, true).length - 1">、</template>
											</text>
										</view>
										<view class="sub-detail">
											<view>数量:{{ item.productQuantity }}{{ getUnitByNumType(item.consecutiveNumType) }}</view>
										</view>
									</uni-collapse-item>
								</uni-collapse>
							</view>
						</template>
					</view>

					<template v-if="[1,4, 8, 16].includes(orderType) && (tabCategoryType === 'paper_money')">
						<view class="section-card" v-if="_markInfo || markInfo">
							<view class="title-h1">{{ orderType == 16 ? '发布求购冠号详情' : '发布出售冠号详情' }}</view>
							<view class="pack-cell">
								<view class="pro-info">
									<view class="img-box">
										<image class="img" :src="`/static/images/information/${moneyImgType[formData.productCategoryId]}.png`" mode="aspectFit"></image>
									</view>
									<view class="right-info">
										<view class="title ver-mid line1">{{ _markInfo || markInfo }}</view>
										<view style="margin-bottom: 20rpx; color: #ABABAB; font-size: 24rpx;">
											<text style="margin-right: 10rpx;">数量:{{ normalOtherData.identifyQuantity }}{{ normalOtherData.unit}}</text>
											<!-- <text>最小确认数量:{{ normalOtherData.minimumConfirmationQuantity }}{{ normalOtherData.unit }}</text> -->
										</view>
										<view class="action-row">

											<view class="price" style="line-height: 1;">
												<view style="font-size:22rpx; color: #ABABBB; font-weight: normal;">交易单价</view>
												<view>¥{{ normalOtherData.transactionUnitPrice }}</view>
											</view>
											<view class="btn-group" style="margin: 0; line-height: 1;">
												<button class="btn" v-if="![8, 16].includes(orderType)" @click="selectTagsList = []">删除</button>
												<button class="btn btn-confirm" @click="openPurchaseEdit()">编辑</button>
											</view>
										</view>
									</view>
								</view>
							</view>
							<view class="bottom-summary">
								<view class="summary-title ver-mid" style="justify-content: right;">
									<view v-if="orderType===1||orderType===8">出售总价</view>
									<view v-if="orderType===16">求购总价</view>
								</view>
								<view class="summary-value ver-mid" style="justify-content: right;">
									<view class="value">¥{{ summary.totalSellingPrice }}</view>
								</view>
							</view>
						</view>
					</template>

					<view class="section-card" v-if="tabCategoryType === 'paper_money' && [1,2,4,8,16].includes(orderType)">
						<view class="title-h2" style="margin-top: 26rpx;">鉴定机构</view>
						<BanknoteEvaluate ref="banknoteEvaluateDom" :id="formData.appraisalInstitutionId" @callBack="upateAppraisalIn" />
					</view>

					<view class="section-card" style="padding-bottom: 4rpx;" v-if="orderType !== 8 && orderType !== 16">
						<view class="title-h1">添加图片详情</view>
						<custom-upload-image ref="uploadImg" style="margin-bottom: 12rpx;" :uploadUrl="formData.pictureDetails" @callBack="getUploadImg" :MAX_COUNT="5" />
						<uni-easyinput class="spe-textare" type="textarea" v-model="formData.descriptionDetails" placeholder="填写详细信息，更利于后期成交哦(100字以内)" />
					</view>
				</template>

				<view class="section-card">
					<view class="title-h1">{{ [1, 4].includes(orderType) ? '价格/库存/等' : '交易机制'}}</view>
					<block v-if="[1, 4].includes(orderType) && !selectTagsList.length">
						<view class="cell-row">
							<view class="label">单位</view>
							<view class="value ver-mid">
								<view class="choose-unit" @tap="selectUnitDom.openPop({ tabCategoryType, unit: normalOtherData.unit })">
									<text v-if="normalOtherData.unit" style="color:#2C2E3A">{{ normalOtherData.unit }}</text>
									<text v-else>请选择</text>
									<uni-icons type="right" size="14" color="#C2C2C2"></uni-icons>
								</view>
							</view>
						</view>
						<view class="cell-row">
							<view class="label">单价</view>
							<view class="value ver-mid">
								<input style="flex: 1; text-align: right; color: #FF5500; font-size: 28rpx; font-weight: 600; margin-right: 6rpx;" class="input" v-model.number="normalOtherData.transactionUnitPrice" placeholder="请输入">
								<text style="color: #ABABAB;" v-if="normalOtherData.unit">¥/{{ normalOtherData.unit }}</text>
							</view>
						</view>
						<view class="cell-row">
							<view class="label">数量</view>
							<view class="value ver-mid">
								<input style="flex: 1; text-align: right; font-size: 28rpx; font-weight: 600; margin-right: 6rpx;" class="input" type="number" v-model="normalOtherData.identifyQuantity" placeholder="请输入大于0的整数">
								<text> {{ normalOtherData.unit }}</text>
							</view>
						</view>
						<block v-if="normalOtherData.identifyQuantity &&  normalOtherData.transactionUnitPrice">
							<view class="cell-row">
								<view class="label">总价值</view>
								<view class="value" style="text-align: right;">
									<text style="font-size: 34rpx; color: #FF5500; font-weight: 600;">¥{{ (normalOtherData.transactionUnitPrice*normalOtherData.identifyQuantity).toFixed(2) }}</text>
								</view>
							</view>
							<view class="total-summary">
								¥{{ normalOtherData.transactionUnitPrice }}/{{ normalOtherData.unit }} x{{ normalOtherData.identifyQuantity }}{{ normalOtherData.unit }}
							</view>
						</block>
					</block>
					<view class="cell-row">
						<view class="label">价格模式</view>
						<view class="value">
							<view class="radio-box">
								<view class="radio-cell" v-for="item in priceModelList" :class="(item.value === formData.priceModel) && 'active'" @click="checkChange('priceModel', item.value)">{{ item.name }}</view>
							</view>
						</view>
					</view>

					<view class="cell-row">
						<view class="label">交易方式</view>
						<view class="value">
							<view class="radio-box">
								<view class="radio-cell" style="margin-bottom: 0;" :class="formData.transactionMode === 1 && 'active'" @click="formData.transactionMode=1">担保交易</view>
								<template v-if="![8,16].includes(orderType)">
									<view class="radio-cell" style="margin-bottom: 0;" :class="formData.transactionMode === 0 && 'active'" @click="formData.transactionMode=0, unTransactionTip()">非担保交易 <text class="tip">!慎选</text></view>
									<text class="help-info" @click="isShowRemind=false,unTransactionPop.open()"><uni-icons custom-prefix="custom-icon" color="#5C97E0" type="help" size="22"></uni-icons></text>
								</template>
							</view>
						</view>
					</view>

					<view class="cell-row-spe">
						<view class="label">
							交易保证金
							<view @click="handlePrivacy(5, '保证金说明')" style="display: inline-block;">
								<text class="help-info"><uni-icons custom-prefix="custom-icon" color="#5C97E0" type="help" size="22"></uni-icons>保证金说明</text>
							</view>

						</view>
						<view class="value">
							<view class="radio-box">
								<view class="radio-cell" v-for="item in dealBondList" :class="(item.value === formData.needTradeMargin) && 'active'" @click="checkChange('needTradeMargin', item.value)">{{ item.name }}</view>
							</view>
						</view>
					</view>
					<block v-if="formData.needTradeMargin == 1">
						<view class="progress-box">
							<view class="progress-value">
								<view v-for="item in progressList" class="cell"><text class="txt">{{ item }}%</text></view>
								<view class="last-value">20%</view>
							</view>
							<slider @change="intervalChange" :disabled="orderType == 8 || orderType == 16" :step="5" :value="_tradingMarginRatio" min="5" max="20" />
						</view>
						<view class="total-row">保证金总金额<text class="orange">{{ marginTotal }}</text>元<text class="tip">(总价金额*保证金档数)</text></view>
					</block>
					<view><label class="check-box" :class="formData.agreeMarginRules && 'active'" @click="formData.agreeMarginRules = !formData.agreeMarginRules"><text class="check-icon"></text>同意保证金规则</label></view>
				</view>

				<view class="section-card" style="padding-bottom: 4rpx;">
					<view class="title-h1" style="margin-bottom: 0;">{{ orderType == 2 ? '求购详情' : '发货详情'}}</view>

					<view class="fh-item">
						<view class="left">
							当前货物状态
							<view class="radio-box" style="display: inline-block; margin-left: 12rpx;">
								<view class="radio-cell" v-for="item in cargoStatusList" :class="(item.value === formData.currentCargoStatus) && 'active'" @click="cargoStatusChange(item.value)">{{ item.name }}</view>
							</view>
						</view>
						<view class="right">
							<view @click="handlePrivacy(6, '发货说明')">
								<text class="help-info"><uni-icons custom-prefix="custom-icon" color="#5C97E0" type="help" size="22"></uni-icons>发货说明</text>
							</view>
						</view>
					</view>
					<template v-if="formData.currentCargoStatus == 1">
						<view class="scroll-tab-menu" style="margin-bottom: 30rpx; display: inline-block;">
							<view class="menu-item" v-for="(item, i) in cargoTabMenuList" :class="currentCargoIndex === i && 'active'" @click="cargoTabChange(i)" :key='`menu-${i}`'>
								<text class="name">{{ item }}</text>
							</view>
						</view>
						<view v-if="currentCargoIndex == 0" class="fh-item" style="margin-top: -12rpx; padding-top: 0; background: #fff;">
							<view class="left">最晚发货时间<view style="color: #ABABAB;font-size: 24rpx;">(最长90天)</view>
							</view>
							<view class="right" style="flex: 1;">
								<input style="flex: 1; text-align: right; font-size: 28rpx; font-weight: 600; margin-right: 6rpx;" class="input" type="number" v-model="formData.lastSentDays" placeholder="输入订单交易后最晚发货天数">
							</view>
						</view>
						<view v-if="currentCargoIndex == 1" class="fh-item" style="margin-top: -12rpx; padding-top: 0; background: #fff;">
							<view class="left">最晚发货日期<view style="color: #ABABAB;font-size: 24rpx;">(最长90天)</view>
							</view>
							<view class="right" style="flex: 1;" @click="">
								<picker mode="date" :value="formData.lastSentDate" :start="startDate" :end="endDate" @change="bindDateChange">
									<view v-if="formData.lastSentDate" style="color:#333;">{{ moment(formData.lastSentDate).format('YYYY-MM-DD') }}</view>
									<view v-else>请选择最晚发货发货日期</view>
								</picker>
							</view>
						</view>
					</template>


					<view class="fh-item" v-if="orderType==16">
						<view class="left">收货地址</view>
						<view class="right">
							<view class="select-btn" @click="selectAddress">
								<text v-if="formData.shippingProvince" style="color: #333;">{{ formData.shippingProvince }} {{formData.shippingCity }}</text>
								<text v-else>选择收货地址</text>
								<uni-icons color="#C2C2C2" custom-prefix="custom-icon" type="right" size="18"></uni-icons>
							</view>
						</view>
					</view>
					<view class="fh-item" v-else>
						<view class="left">{{ orderType == 2 ? '收货地址' : '发货地区' }}</view>
						<view class="right">
							<view class="select-btn" @click="clickAreaOpen">
								<text v-if="formData.shippingProvince" style="color: #333;">{{ formData.shippingProvince }} {{ formData.shippingCity }}</text>
								<text v-else>选择{{ orderType == 2 ? '收货地址' : '发货地区' }}</text>
								<uni-icons color="#C2C2C2" custom-prefix="custom-icon" type="right" size="18"></uni-icons>
							</view>
						</view>
					</view>
					<view class="fh-item">
						<view class="left">发货方式</view>
						<view class="right">包邮</view>
					</view>
				</view>
				<view class="section-card" style="padding-bottom: 4rpx;" v-if="orderType == 0">
					<view class="title-h1" style="margin-bottom: 0;">添加描述详情 <text class="no-need">(选填)</text></view>
					<uni-easyinput class="spe-textare" type="textarea" v-model="formData.descriptionDetails" placeholder="填写纪念钞的详细信息，更利于后期成交(100字以内)" />
					<view style="color: #C2C2C2; margin-bottom: 10rpx;">图片(3/10)</view>
					<custom-upload-image ref="uploadImg" :uploadUrl="formData.pictureDetails" @callBack="getUploadImg" :MAX_COUNT="4" />
				</view>

				<view class="section-card" style="padding-bottom: 4rpx;" v-if="orderType == 8 || orderType == 16">
					<view class="title-h1">添加图片详情</view>
					<custom-upload-image ref="uploadImg" style="margin-bottom: 12rpx;" :uploadUrl="formData.pictureDetails" @callBack="getUploadImg" :MAX_COUNT="5" />
					<uni-easyinput class="spe-textare" type="textarea" v-model="formData.descriptionDetails" placeholder="填写详细信息，更利于后期成交哦(100字以内)" />
				</view>

				<view class="section-card" style="padding-bottom: 4rpx;">
					<view class="title-h1">其他</view>
					<view class="date-info">有效期
						<view class="radio-box" style="display: inline-block;">
							<view class="radio-cell" v-for="item in validityPeriodList" :class="(item.value === formData.validityPeriodUnit) && 'active'" @click="checkChange('validityPeriodUnit', item.value)">{{ item.name }}</view>
						</view>
					</view>
					<view class="time-row">
						<view class="label">时间<text class="tip">(最长3个月)</text></view>
						<view class="value">
							<uni-easyinput type="number" class="input-field" :clearable="false" :trim="false" :inputBorder="false" v-model="formData.validityPeriod" placeholder="请输入" @input="validityPeriodInput"></uni-easyinput>
							{{ formData.validityPeriodUnit === 0 ? '小时' : '天' }}
							<uni-icons color="#C2C2C2" custom-prefix="custom-icon" type="right" size="18"></uni-icons>
						</view>
					</view>
					<view class="errValid">最长{{(formData.validityPeriodUnit == 1) ? '90天' : '72小时' }}</view>
				</view>

				<view class="agreement-row"><label class="check-box" :class="formData.agreeDeal && 'active'" @click="formData.agreeDeal = !formData.agreeDeal "><text class="check-icon"></text>同意<text @click="handlePrivacy(4, '艺品品双方买卖协议')">《艺品品双方买卖协议》</text></label></view>

				<button class="subimt-btn" :loading="isLoading" :disabled="isLoading" @click="submitHandle()">发布</button>
				<!-- (orderType == 6 ) -->
			</view>
		</block>
		<Edit v-if="isShowEdit" ref="editDom" @callBack="updatePublishPackageItem"></Edit>
		<!-- 标签参数修改 -->
		<PurchaseArgEdit v-if="isShowPurchaseEdit" :showMinimum="false" ref="purchaseEditDom" @callBack="updatePurchaseArg"></PurchaseArgEdit>
		<AreaSelect2 v-if="areaSelectPop" @close="closeAreaSelectPop" @optionSelected="handleOptionSelected" :shengCode="formData.shippingProvince" :shiCode="formData.shippingCity" />
		<!-- 实名认证pop -->
		<custom-confirm ref="authPopDom" title="实名认证" @sumitEvent="goToNameAuth" @cancelEvent="authCancelEvent" :maskClick="false" confirmText="去实名">
			您还未实名认证，请先去实名哦～
		</custom-confirm>
		<!-- 选择单位 -->
		<SelectUnit ref="selectUnitDom" @callBack="getUnit" />
		<!-- 选择标签 -->
		<SelectMark ref="markDom" @callBack="getMark" />

		<Recognition v-if="ifRecognition" :classificationId="formData.productCategoryId" :productName="formData.productName" :recognitionType="recognitionType" @updateNumbers="updateNumbersMethod" @close="closeRecognition()" />

		<!-- 更改属性 -->
		<ChangePaperArg ref="changePaperArgDom" @openRecognition="(v) => openRecognition(v)" @filterMark="filterMark"></ChangePaperArg>

		<uni-popup ref="unTransactionPop" type="center">
			<view class="tip-body">
				<view class="tip-h1">非担保交易</view>
				<view class="tip-title">
					<image class="icon" src="/static/images/information/bell.png"></image>非担保交易温馨提示
				</view>
				<view class="tip-list">
					<view class="tip-row">
						<view class="title-h4">资金无保障</view>
						<view class="sub-info">买卖双方直接沟通付款，平台不托管资金</view>
					</view>
					<view class="tip-row">
						<view class="title-h4">纠纷需自理</view>
						<view class="sub-info">如遇欺诈/违约需自行协商或司法解决</view>
					</view>
					<view class="tip-row">
						<view class="title-h4">信息防泄漏</view>
						<view class="sub-info">切勿通过平台外发送身份证/银行卡等敏感信</view>
					</view>
					<view class="tip-row">
						<view class="title-h4">风险自承担</view>
						<view class="sub-info">平台不介入交易过程且不承担任何责任</view>
					</view>
				</view>
				<view class="btn-tip" @click="knownOk">好的</view>
				<view v-if="isShowRemind" class="remind-row" @click="isRemind = !isRemind"><text class="radio-icon" :class="isRemind && 'active'"></text>下次打开不再提醒</view>
			</view>
		</uni-popup>
		<AddressPop v-if="isShowAddressPop" @close="isShowAddressPop=false" @updateAddress="updateAddress" />
	</view>
</template>

<script setup>
	import { ref, reactive, computed, nextTick } from 'vue'
	import { onLoad, onUnload, onBackPress } from "@dcloudio/uni-app"
	import emitter from '@/utils/emitter'
	import Edit from './components/Edit.vue'
	import AddressPop from '@/components/addressPop/AddressPop.vue'
	import PurchaseArgEdit from './components/PurchaseArgEdit.vue'
	import SelectMark from './components/SelectMark.vue'
	import CoinList from './components/CoinList.vue'
	import SelectUnit from './components/SelectUnit.vue'
	import { getPublishPackageDetails, getPurchaseDetail, savePublishPackage, gePublishDetail, updatePublishPackage, saveNormalPublishPackage, updateNormalPublishPackage, savePurchaseOrder, getPublishSouvenirCoinOrderDetails, queryCacheCityAndProvince } from '@/api/information/publish.js'
	import AreaSelect2 from '@/components/areaSelect2/AreaSelect2.vue'
	import ClassificationSelect2 from '@/components/classificationSelect2/ClassificationSelect2.vue'
	import ChangePaperArg from './components/ChangePaperArg.vue'
	import config from '@/config.js'
	import moment from 'moment'
	import { format } from 'echarts'
	import Recognition from '@/components/recognition/Recognition.vue'
	import { getPublishPackageItemDTOList, goToNameAuth, getUnitByNumType, deepCopy } from '@/utils/common.js'
	import store from '@/store'
	const isAuthenticationBank = computed(() => [2, 3].includes(store.state.user.finishLevel))
	const isLoading = ref(false)
	const isRemind = ref(false)
	const isShowRemind = ref(true)
	const globalConfig = ref(config)
	const areaSelectPop = ref(false)
	const quIndex = ref(null)
	const isShowEdit = ref(false)
	const id = ref('')
	const orderType = ref(0) //0:打包发布订单（默认） 1:纸币普通发布  2:求购  4:金币的普通发布  8：大盘出售 16大盘求购
	const _tradingMarginRatio = ref(5)
	const initParams = ref(null)
	const authPopDom = ref(null)
	const selectAreaDom = ref(null)
	const coinListDom = ref()
	const markDom = ref(null)
	const purchaseEditDom = ref(null)
	const isShowPurchaseEdit = ref(null)
	const referenceTotalPrice = ref('')
	const selectTagsList = ref([])
	let editItemIndex = ''
	const scrollBody = ref(null)
	const selectUnitDom = ref(null)
	const publishPackageItemDTOList = ref([]) // 打包出售包含冠号
	const priceModelList = ref([
		{ name: '一口价', value: 0 },
		// {name: '议价 ', value: 1 },
	])
	const publishGoldCoinObj = ref(null) //纪念币
	const moneyImgType = ref({
		'dc2456b4c0c246eeadfa8161e394f93a': 'long-s',
		'dc2456b4c0c246eeadfa8161e394f94a': 'she-s'
	})
	const isHotGoldCoin = ref(false)
	const tabCategoryType = ref('')
	const dealBondList = ref([{ name: '需要保证金', value: true }, { name: '不需要保证金 ', value: false }])
	const productConditionList = ref([
		{ name: '全品', value: 0 },
		{ name: '上品 ', value: 1 },
		{ name: '中品 ', value: 2 },
		{ name: '差品 ', value: 3 },
		{ name: '个别瑕疵 ', value: 4 },
		{ name: '部分瑕疵 ', value: 5 },
	])
	const validityPeriodList = ref([{ name: '天 ', value: 1 }, { name: '小时', value: 0 }])
	const cargoTabMenuList = ref(['最晚发货时间', '最晚发货日期'])
	const cargoStatusList = ref([
		{ name: '现货', value: 0 },
		// {name: '期货 ', value: 1 },
	])
	// const agreeDeal = ref(true)
	const progressList = ref([5, 10, 15]) //5, 10, 15, 20
	const uploadImg = ref(null)
	const formData = ref({
		lastSentDays: '',
		lastSentDate: '',
		productCategoryId: '',
		productCategoryType: '',
		productName: '',
		consecutiveNumType: '',
		productCondition: '',
		priceModel: 0, //价格模式 0一口价 1:议git价
		transactionMode: 1, //交易方式 0:不担保 1 担保
		needTradeMargin: true, //交易保证金
		descriptionDetails: '', //描述
		agreeMarginRules: true, //同意保证金
		agreeDeal: true, //同意买卖协议
		currentCargoStatus: 0, //当前货物状态 0 现货
		shippingProvince: null, //发货省份
		shippingCity: null, //发货城市
		delivery: 0, //发货方式 0: 包邮  1预售
		tradingMarginRatio: 0, //保证金比例
		pictureDetails: '',
		validityPeriodUnit: 1, //有效期单位
		validityPeriod: '', //有效期
		appraisalInstitutionId: '', //鉴定机构id
		appraisalInstitutionName: '', //鉴定机构名称
		userAddressId: ''
	})
	//普通订单额外数据
	const normalOtherData = ref({
		transactionUnitPrice: '',
		identifyQuantity: '',
		unit: ''
	})
	//大盘出售、求购
	const grailCategoryDTO = ref(null)

	const bookNoteNumberInfoDetailList = ref([])
	// //求购额外数据
	// const normalOtherData = ref({
	// 	transactionUnitPrice: 0,
	// 	identifyQuantity: 0,
	// 	unit: '',
	// 	minimumConfirmationQuantity: 0
	// })
	/****** 图片识别 start 识别类型 1图片识别  2号码识别 ******/
	const recognitionType = ref('')
	const recognitionTotalNums = ref(0)
	const recognitionNumbersList = ref([])
	const recognitionNumbers = ref('')
	const ifRecognition = ref(false)
	const openRecognition = (type) => {
		recognitionType.value = type
		ifRecognition.value = true
	}
	const closeRecognition = () => {
		ifRecognition.value = false
	}

	const getUploadImg = (imgList) => {
		formData.value.pictureDetails = imgList.join(',')
	}
	/****** 选择收货地址 Start ******/
	const isShowAddressPop = ref(false)
	const updateAddress = (v) => {
		const { id, province, city, district, detailAddress } = v
		formData.value.shippingProvince = province
		formData.value.shippingCity = city
		formData.value.userAddressId = id
	}
	const selectAddress = () => {
		isShowAddressPop.value = true
	}
	/****** 选择收货地址 END ******/
	const updateNumbersMethod = (mergedNumList) => {
		recognitionNumbers.value = mergedNumList.join('、')
		recognitionNumbersList.value = mergedNumList
		selectTagsList.value = []
		getPublishSouvenirCoinOrderDetailsHandle(recognitionNumbers.value)
	}

	const getPublishSouvenirCoinOrderDetailsHandle = async (bankNoteNumbers) => {
		//const test = "J002746501、J002746502、J002746503、J002746504、J002746505、J002746506、J002746507、J002746508、J002746509、J002746510"
		// const test = "J002908401、J002908402、J002908403、J002908404、J002908405、J002908406、J002908407、J002908408、J002908409、J002908410、J002908433"
		// const test = "J002908401、J002908402、J002908403、J002908404、J002908405、J002908406、J002908407、J002908408"
		const res = await getPublishSouvenirCoinOrderDetails({ bankNoteNumbers, productCategoryId: formData.value.productCategoryId })
		bookNoteNumberInfoDetailList.value = res.data || []
	}
	/****** END ******/
	/****** 更改纪念钞属性 Start ******/
	const changePaperArgDom = ref(null)
	const changePaperArg = () => {
		changePaperArgDom.value.openPop()
	}
	/****** 更改纪念钞属性 END ******/
	//保证金总金额 总价金额*保证金档数
	const marginTotal = computed(() => {
		return Math.ceil((summary.value.totalSellingPrice * _tradingMarginRatio.value / 100) || 0)
	})

	const authCancelEvent = () => {
		uni.reLaunch({
			url: '/pages/index'
		})
	}
	//说明
	const handlePrivacy = (index, title) => {
		let site = globalConfig.value.appInfo.agreements[index]
		uni.navigateTo({
			url: `/pages/common/webview/index?title=${title}&url=${site.url}`
		})
	}

	const unTransactionPop = ref(null)
	const unTransactionTip = () => {
		isShowRemind.value = true
		const _remindUnTransactionTip = uni.getStorageSync('remindUnTransactionTip')
		if (!_remindUnTransactionTip) unTransactionPop.value.open()
	}

	const getUnit = (v) => {
		normalOtherData.value.unit = v
	}
	const cargoStatusChange = (value) => {
		if (value == 0) { formData.value.lastSentDays = '' }
		checkChange('currentCargoStatus', value)
	}
	const areaList = ref([])
	const getArea = (v, name) => {
		areaList.value = v
	}

	const currentCargoIndex = ref(0)
	const startDate = ref('')
	const endDate = ref('')
	const bindDateChange = (v) => {
		formData.value.lastSentDate = moment(v.detail.value).format('YYYY-MM-DD')
	}
	const cargoTabChange = (i) => {
		currentCargoIndex.value = i
		formData.value.lastSentDays = ''
		formData.value.lastSentDate = ''
	}

	const updatePublishPackageItem = (item) => {
		const currentItem = publishPackageItemDTOList.value[editItemIndex]
		publishPackageItemDTOList.value[editItemIndex] = Object.assign(currentItem, item)
		isShowEdit.value = false
	}

	const summary = computed(() => {
		if (orderType.value == 0) {
			let o = {
				identifyQuantity: 0,
				referenceTotalPrice: 0,
				totalSellingPrice: 0
			}
			publishPackageItemDTOList.value && publishPackageItemDTOList.value.forEach(item => {
				const { productQuantity, referencePrice, transactionUnitPrice, souvenirCoinNumber } = item
				// const _productQuantity = souvenirCoinNumber*1
				const _referencePrice = referencePrice * 1
				const _transactionUnitPrice = transactionUnitPrice * 1
				const _totalSellingPrice = _transactionUnitPrice * (productQuantity * 1)
				const _totalReferenceTotalPrice = _referencePrice * (productQuantity * 1)
				o.identifyQuantity += souvenirCoinNumber * 1
				o.referenceTotalPrice += _totalReferenceTotalPrice
				o.totalSellingPrice += _totalSellingPrice
			})
			return o
		} else {
			const { transactionUnitPrice, identifyQuantity } = normalOtherData.value
			return {
				identifyQuantity: 0,
				referenceTotalPrice: 0,
				totalSellingPrice: transactionUnitPrice * identifyQuantity
			}
		}
	})

	const deletePublishPackage = (i) => {
		publishPackageItemDTOList.value.splice(i, 1)
	}

	const knownOk = () => {
		if (isRemind.value) uni.setStorageSync('remindUnTransactionTip', 1)
		unTransactionPop.value.close()
	}

	//选择地址
	const closeAreaSelectPop = () => {
		areaSelectPop.value = false
	}
	const clickAreaOpen = () => {
		areaSelectPop.value = true
	}

	const intervalChange = (e) => {
		const v = e.detail.value
		_tradingMarginRatio.value = v
	}
	//预览
	const previewImage = (e) => {
		const currentImg = e.target.dataset.src
		uni.previewImage({
			current: currentImg,
			urls: [currentImg]
		})
	}

	const getMark = (v, mType, consecutiveNumType) => {
		console.log("v: " + JSON.stringify(v));
		console.log("mType: " + JSON.stringify(mType));
		console.log("consecutiveNumType: " + JSON.stringify(consecutiveNumType));
		selectTagsList.value = v
		const _map = {
			'san': '张',
			'shi': '组',
			'bai': '刀'
		}
		formData.value.consecutiveNumType = consecutiveNumType || ''
		normalOtherData.value.unit = _map[mType] || ''
		recognitionNumbersList.value = []
		recognitionNumbers.value = ''
		openPurchaseEdit()
	}
	const filterMark = () => {
		// markDom.value.openPop([{"id":"h00001","name":"全偶数(02468)"},{"id":"v160016","name":"前程朤朤(0211开头)"},{"id":"v00027","name":"尾8"}])
		const _v = Object.assign(selectTagsList.value)
		markDom.value.openPop(_v, formData.value.productCategoryId)
	}

	const _markInfo = ref('')
	const markInfo = computed(() => {
		console.log("selectTagsList.value: " + JSON.stringify(selectTagsList.value));
		return selectTagsList.value.map(item => item.name).join('、')
	})

	const queryCacheCityAndProvinceHandle = async () => {
		const vuex_user_Id = uni.getStorageSync('storage_data').vuex_user_Id
		const res = await queryCacheCityAndProvince(vuex_user_Id)
		const { shippingProvince, shippingCity } = res.data
		formData.value.shippingProvince = shippingProvince
		formData.value.shippingCity = shippingCity
	}
	//鉴定机构
	const upateAppraisalIn = (_o) => {
		const { id, name } = _o
		formData.value.appraisalInstitutionId = id
		formData.value.appraisalInstitutionName = name
	}
	//分类
	const updateClassificationId = (objVo) => {
		formData.value.productCategoryId = objVo.classificationId
		formData.value.productName = objVo.classificationName
	}
	const paperCallBack = (obj) => {
		formData.value.productCategoryId = obj.id
		formData.value.productName = obj.name
		formData.value.productCategoryType = obj.type || ''
	}

	//修改conin list参数
	const updateCoinArgList = (list) => {
		publishGoldCoinObj.value.specItemList = JSON.parse(JSON.stringify(list))
		// console.log("list: " + JSON.stringify(list));
	}

	// 获取coinlist
	emitter.on('getCoinInfo', (obj) => {
		if (obj.specItemList && obj.specItemList.length) {
			const { specItemList } = obj
			const isCoinSet = specItemList[0].coinSet
			normalOtherData.value.unit = (isCoinSet || specItemList.length > 1) ? '套' : '枚'
		}
		formData.value.productCategoryId = 'dc2456b4c0c246eeadfa8161e394f96a'
		formData.value.productName = obj.name
		formData.value.productCategoryType = obj.type || ''
		publishGoldCoinObj.value = JSON.parse(JSON.stringify(obj))
		delete publishGoldCoinObj.value.id
	})

	const categoryChange = (type) => {
		console.log("type: " + JSON.stringify(type));
		tabCategoryType.value = type
		if (type === 'paper_money') {
			formData.value.productCategoryId = ''
			formData.value.productCategoryType = ''
		} else {
			selectTagsList.value = []
			formData.value.productCategoryId = 'dc2456b4c0c246eeadfa8161e394f96a'
		}
	}
	//<!-- <view>最长 {{ 3*30*24}}小时，{{ 3*30 }} 天</view> -->
	const validityPeriodInput = (v) => {
		const MAX_HOUR = 72
		const MAX_DAY = 3 * 30
		if (formData.value.validityPeriodUnit === 0 && (v > MAX_HOUR)) {
			uni.showToast({
				title: `最长${MAX_HOUR}个小时`,
				icon: 'none',
				duration: 2000
			});
		}
		if (formData.value.validityPeriodUnit === 1 && (v > MAX_DAY)) {
			uni.showToast({
				title: `最长${MAX_DAY}天`,
				icon: 'none',
				duration: 2000
			})
		}
	}
	// 处理选项选择
	const handleOptionSelected = (arg) => {
		const { shengName, shiName } = arg
		formData.value.shippingProvince = shengName
		formData.value.shippingCity = shiName
	}


	const checkChange = (props, value) => {
		formData.value[props] = value
		if (props === 'validityPeriodUnit') formData.value.validityPeriod = ''
	}

	//编辑
	const editDom = ref(null)
	const openEditPop = (data, i) => {
		isShowEdit.value = true
		editItemIndex = i
		nextTick(() => {
			const _v = JSON.parse(JSON.stringify(data))
			editDom.value.openPop(_v)
		})
	}

	//求购参数编辑
	const openPurchaseEdit = () => {
		isShowPurchaseEdit.value = true
		nextTick(() => {
			const m = markInfo.value || _markInfo.value
			const _v = { tabCategoryType, markInfo: m, ...normalOtherData.value }
			purchaseEditDom.value.openPop(_v)
		})
	}

	const updatePurchaseArg = (_v) => {
		normalOtherData.value = _v
		isShowPurchaseEdit.value = false
	}

	// 必填项校验
	const formDataVerificationA = () => {
		let flag = true
		let _MUST_MAP_list = []
		const { agreeMarginRules, shippingProvince, agreeDeal, pictureDetails, productCategoryId, productName, validityPeriod, validityPeriodUnit } = formData.value
		const { transactionUnitPrice, identifyQuantity, unit } = normalOtherData.value
		const MAX_HOUR = 72
		const MAX_DAY = 3 * 30
		let periodErrorMsg = ''

		if (orderType.value == 1 || orderType.value == 4) {
			// 普通发布订单
			_MUST_MAP_list = [
				{ value: productCategoryId, msg: '请选择分类' },
				//tabCategoryType.value === 'paper_money'
				{ value: tabCategoryType.value === 'paper_money' ? true : publishGoldCoinObj.value, msg: '请添加纪念币商品' },
				{ value: (tabCategoryType.value === 'paper_money') ? pictureDetails : true, msg: '请上传图片' },
				{ value: productName, msg: '请输入商品名称' },
				{ value: unit, msg: '请选择单位' },
				{ value: transactionUnitPrice, msg: '请输入单价' },
				{ value: typeof(transactionUnitPrice) === 'number', msg: '请输入正确的单价' },
				{ value: identifyQuantity, msg: '请输入数量' },
				{ value: productName, msg: '' },
				{ value: agreeMarginRules, msg: '请同意保证金规则' },
				{ value: (formData.value.currentCargoStatus == 1) ? (formData.value.lastSentDays || formData.value.lastSentDate) : true, msg: '请输入期货最晚发货天数或时间' },
				{ value: formData.value.lastSentDays ? (formData.value.lastSentDays * 1 <= 90) : true, msg: '期货最长发货时间90天' },
				{ value: shippingProvince, msg: '请选择发货地区' },
				{ value: validityPeriod, msg: '请输入有效期时间' },
				{ value: agreeDeal, msg: '艺品双方买卖协议未勾选' }
			]
		} else {
			// 打包订单
			_MUST_MAP_list = [
				{ value: agreeMarginRules, msg: '请同意保证金规则' },
				{ value: shippingProvince, msg: '请选择发货地区' },
				{ value: validityPeriod, msg: '请输入有效期时间' },
				{ value: agreeDeal, msg: '艺品双方买卖协议未勾选' }
			]
		}

		for (const key in _MUST_MAP_list) {
			const item = _MUST_MAP_list[key]
			const { value, msg } = item
			if (!value) {
				uni.showToast({ title: msg, icon: 'none', duration: 2000 })
				flag = false
				return false
			}
		}

		if (validityPeriodUnit === 0 && (validityPeriod > MAX_HOUR)) periodErrorMsg = `有效期最长${MAX_HOUR}小时`
		if (validityPeriodUnit === 1 && (validityPeriod > MAX_DAY)) periodErrorMsg = `有效期最长${MAX_DAY}天`
		if (periodErrorMsg) {
			uni.showToast({ title: periodErrorMsg, icon: 'none', duration: 2000 })
			flag = false
		}
		return flag
	}

	//新建
	const submitHandle = async () => {
		const verResult = formDataVerificationA()
		if (!verResult) return
		const _id = id.value
		let params = {
			...formData.value,
			publishPackageItemDTOList: publishPackageItemDTOList.value,
			tradingMarginRatio: _tradingMarginRatio.value / 100,
		}
		if (_id) params.id = _id
		if ([1, 4, 8, 16].includes(orderType.value)) { //1: 普通订单纸币  4: 普通发布金币
			const { transactionUnitPrice, identifyQuantity, unit } = normalOtherData.value
			params.transactionUnitPrice = transactionUnitPrice
			params.identifyQuantity = identifyQuantity
			params.unit = unit
			//大盘
			if ([8, 16].includes(orderType.value)) {
				params.grailCategoryDTO = grailCategoryDTO.value
			}

			console.log(params)
			if (tabCategoryType.value === 'paper_money') {
				params.numbers = recognitionNumbers.value
				//params.numbers ='J002908401、J002908402、J002908403、J002908404、J002908405、J002908406、J002908407、J002908408、J002908409、J002908410、J002908433'
				params.labelInfos = JSON.stringify(selectTagsList.value)
			}
			if (formData.value.productCategoryId === 'dc2456b4c0c246eeadfa8161e394f96a') {
				params.publishGoldCoinItemDTOList = [publishGoldCoinObj.value]
			}

			isLoading.value = true
			uni.showLoading({ title: '', mask: true })
			const res = id.value ? await updateNormalPublishPackage(params).catch(() => {
				isLoading.value = false
				uni.hideLoading()
			}) : await saveNormalPublishPackage(params).catch(() => {
				isLoading.value = false
				uni.hideLoading()
			})

			if (res.code !== 200) return
			submitAfter(res.data.publishOrderId || res.data)
		} else { //打包发布
			isLoading.value = true
			uni.showLoading({ title: '', mask: true })
			const res = id.value ? await updatePublishPackage(params).catch(() => {
				isLoading.value = false
				uni.hideLoading()
			}) : await savePublishPackage({ ...params, ...initParams.value }).catch(() => {
				isLoading.value = false
				uni.hideLoading()
			})
			if (res.code !== 200) return
			submitAfter()
		}
	}

	const submitAfter = (id = '') => {
		if (id.value) {
			uni.showToast({
				title: '操作成功',
				duration: 2000
			})
		}
		isLoading.value = false
		uni.hideLoading()
		if (orderType.value == 8 || orderType.value == 16) {
			uni.reLaunch({ url: `/pages/information/goodsDetail/grailConfirm?id=${id}` })
			return
		}
		if (id.value) {
			uni.navigateBack({ delta: 1 })
		} else {
			uni.reLaunch({ url: `/pages/information/MyPublish/publishSuccess` })
		}
	}

	const getPublishPackageDetailsHandle = async () => {
		uni.showLoading({ title: '' })
		const res = await getPublishPackageDetails(initParams.value).catch(() => { uni.hideLoading() })
		uni.hideLoading()
		if (res.code !== 200) return
		const _data = res.data
		const { productCategoryType } = _data
		referenceTotalPrice.value = _data.referenceTotalPrice
		publishPackageItemDTOList.value = _data.publishPackageItemDTOList || []
		formData.value.productCategoryType = productCategoryType
	}
	//编辑获取详情
	const gePublishDetailHandle = async (id) => {
		uni.showLoading({ title: '' })
		const res = await gePublishDetail(id)
		uni.hideLoading()
		if (res.code !== 200) return
		const data = res.data
		referenceTotalPrice.value = data.referenceTotalPrice
		publishPackageItemDTOList.value = data.itemDTOList
		for (const key in formData.value) {
			formData.value[key] = data[key]
		}
		_tradingMarginRatio.value = data.tradingMarginRatio * 100
		if (data.labelInfos && ![8, 16].includes(orderType.value)) {
			selectTagsList.value = JSON.parse(data.labelInfos)
		}
		if ([1, 4, 8, 16].includes(orderType.value)) {
			const { identifyQuantity, transactionUnitPrice, unit } = data
			normalOtherData.value.identifyQuantity = identifyQuantity
			normalOtherData.value.transactionUnitPrice = transactionUnitPrice
			normalOtherData.value.unit = unit

			currentCargoIndex.value = (data.lastSentDate) ? 1 : 0
		}
		if ([8, 16].includes(orderType.value)) {
			const _labelInfos = JSON.parse(data.labelInfos)
			const name = _labelInfos.tagName || _labelInfos.name || ''
			_markInfo.value = `${name}、${_labelInfos.spec}`
			tabCategoryType.value = 'paper_money'
			grailCategoryDTO.value = _labelInfos
		}
		if (orderType.value == 1) {
			tabCategoryType.value = 'paper_money'
			if (data.numbers) {
				getPublishSouvenirCoinOrderDetailsHandle(data.numbers)
				recognitionNumbers.value = data.numbers
				recognitionTotalNums.value = data.numbers.split('、').length
				recognitionNumbersList.value = data.numbers.split('、')
			}
		}
		if (orderType.value == 4) {
			tabCategoryType.value = 'gold_coin'
			const _publishGoldCoinObj = data.publishGoldCoinItemDTOList[0]
			publishGoldCoinObj.value = _publishGoldCoinObj
			if (coinListDom.value) {
				coinListDom.value.setCoinList([..._publishGoldCoinObj.specItemList])
			}
		}
		formData.value.agreeDeal = true
		formData.value.appraisalInstitutionId = data.appraisalInstitutionId ? data.appraisalInstitutionId : data.productCondition
	}


	onLoad((e) => {
		orderType.value = e.orderType * 1 || 0
		if (e.productCategoryId) {
			tabCategoryType.value = (e.productCategoryId === 'dc2456b4c0c246eeadfa8161e394f96a ') ? 'gold_coin' : 'paper_money'
			formData.value.productCategoryId = e.productCategoryId
			const c_Map = {
				'dc2456b4c0c246eeadfa8161e394f93a': '2024龙年贺岁纪念钞',
				'dc2456b4c0c246eeadfa8161e394f94a': '2025蛇年贺岁纪念钞'
			}
			formData.value.productName = c_Map[e.productCategoryId]
		}
		if (!e.id && [1, 4, 8, 16].includes(orderType.value)) { //新建普通订单
			nextTick(() => {
				//是否绑定银行卡判断
				// console.log('实名认证判断==',isAuthenticationBank.value)
				if (!isAuthenticationBank.value) {
					authPopDom.value.open()
					return
				}
			})
		}
		// getPurchaseDetailHandle(1909093542508695552)
		/**
		 * 普通订单 pages/information/MyPublish/detail?orderType=1
		 * 求购 pages/information/MyPublish/detail?orderType=6
		 */
		if (!e.id && orderType.value !== 16) queryCacheCityAndProvinceHandle()

		//首页热点纪念币创建
		if (e.coinPublishVo) {
			isHotGoldCoin.value = true
			const coinPublishVo = JSON.parse(decodeURIComponent(e.coinPublishVo))
			const { year, categoryId, categoryName, publishGoldCoinItemDTO, type } = coinPublishVo
			const hotGoldCoin = {
				year,
				categoryId,
				category: publishGoldCoinItemDTO.category,
				specItemList: publishGoldCoinItemDTO.specItemList,
				name: categoryName,
				type
			}

			formData.value.productCategoryId = 'dc2456b4c0c246eeadfa8161e394f96a'
			formData.value.productName = hotGoldCoin.name
			tabCategoryType.value = 'gold_coin'
			normalOtherData.value.unit = '枚'
			const _publishGoldCoinObj = hotGoldCoin
			publishGoldCoinObj.value = _publishGoldCoinObj

			nextTick(() => {
				if (coinListDom.value) coinListDom.value.setCoinList([..._publishGoldCoinObj.specItemList])
			})

			return
		}
		//大盘
		if (!e.id && [8, 16].includes(e.orderType * 1)) {
			_tradingMarginRatio.value = 10
			dealBondList.value = [{ name: '需要保证金', value: true }]
			// const _grailCategoryDTO = {
			// 	productCategoryType: "grail_purchase", //grail_sell grail_purchase
			// 	tagName: "金墩墩(3+0689)",
			// 	consecutiveType: 1,
			// 	productCategoryId: "dc2456b4c0c246eeadfa8161e394f93a",
			// 	specId: "",
			// 	spec: "太极龙(09696开头)",
			// 	desc: "大盘求购"
			// }
			const _grailCategoryDTO = JSON.parse(decodeURIComponent(e.panPublishVo))
			console.log(_grailCategoryDTO)
			const c_Map = {
				'dc2456b4c0c246eeadfa8161e394f93a': '2024龙年贺岁纪念钞',
				'dc2456b4c0c246eeadfa8161e394f94a': '2025蛇年贺岁纪念钞'
			}
			const { productCategoryId, tagName, spec, consecutiveType } = _grailCategoryDTO
			formData.value.productCategoryId = productCategoryId
			_markInfo.value = `${tagName}、${spec}`
			formData.value.productName = c_Map[productCategoryId]
			formData.value.consecutiveType = consecutiveType
			// selectTagsList.value = labelInfos
			tabCategoryType.value = 'paper_money'
			grailCategoryDTO.value = _grailCategoryDTO
		}
		if (e.id) { //编辑
			id.value = e.id
			gePublishDetailHandle(e.id) //出售
		}
		if (e.orderType == 1) {
			if (e.selectTagsListStr) {
				let selectTagsListTemp = JSON.parse(decodeURIComponent(e.selectTagsListStr));
				let mType = e.mType;
				let consecutiveNumType = e.consecutiveNumType;
				getMark(selectTagsListTemp, mType, consecutiveNumType);
			}
		}

		if (e.orderType == 1 || e.orderType == 4) {
			cargoStatusList.value = [
				{ name: '现货', value: 0 },
				{ name: '期货 ', value: 1 }
			]
			startDate.value = moment().format('YYYY-MM-DD')
			endDate.value = moment().add(90, 'days').format('YYYY-MM-DD')
			return
		}

		if (!e.id && orderType.value === 0) { //发布订单新建
			const _params = JSON.parse(decodeURIComponent(e.sellVo))
			const { productTempId, productName, numbers, productCategoryId } = _params
			initParams.value = {
				productCategoryId,
				productName,
				bankNoteNumbers: numbers
			}
			getPublishPackageDetailsHandle()
		}
	})
</script>
<style scoped lang="scss">
	@import "@/static/scss/orderCommon.scss";

	.container {
		width: 750rpx;
		height: 100vh;
		display: flex;
		flex-direction: column;
		font-family: PingFangSC, PingFang SC;
		overflow: hidden;
		background: #F8F8F8;

		.flex-row {
			display: flex;
			justify-content: space-between;
			align-items: center;
		}

		.scroll-tab-menu {
			.menu-item {
				display: inline-block;
				width: auto !important;
			}
		}

		.editArg {
			font-weight: 600;
			font-size: 24rpx;
			color: #2C2E3A;

			.changeIcon {
				width: 24rpx;
				height: 20rpx;
				vertical-align: middle;
				margin-left: 8rpx;
			}
		}

		.pack-title {
			font-weight: 600;
			font-size: 26rpx;
			color: #ABABAB;
			margin-bottom: 20rpx;
		}

		.numbers-box {
			margin-top: 20rpx;

			.sub-detail {
				font-size: 24rpx;
				color: #ABABBB;
				display: flex;
				margin-top: 20rpx;
				justify-content: space-between;
			}

			::v-deep {
				.uni-collapse {
					margin-bottom: 20rpx;
				}

				.uni-collapse-item {
					margin-bottom: 20rpx;
					background: #F8F8F8;
					border-radius: 12rpx;
					padding: 20rpx;
				}

				.uni-collapse-item__wrap {
					background: none;
				}
			}

			.merge-title {
				font-weight: 600;
				font-size: 28rpx;
				color: #2C2E3A;
			}

			.numbers-info {
				padding-top: 15rpx;
				font-weight: 400;
				font-size: 28rpx;
				color: #2C2E3A;
				line-height: 38rpx;
				word-break: break-all;

				// margin-bottom: 20rpx;
				.cell-numbers {
					display: inline-block;
				}
			}
		}

		.pcn-cell {
			height: 50rpx;
			line-height: 50rpx;
			background: #F8F8F8;
			border-radius: 12rpx;
			display: inline-block;
			padding: 0 18rpx;
			font-weight: 400;
			font-size: 26rpx;
			color: #2C2E3B;
			margin-right: 20rpx;
			margin-bottom: 12rpx;

			&.active {
				background: #FDF1DE;
				color: #B6803C;
			}
		}

		.mark-panel {
			background: #F8F8F8;
			border-radius: 12rpx;
			padding: 20rpx;
		}

		.mark-header {
			display: flex;
			justify-content: space-between;
			align-items: center;
			font-weight: 600;
			font-size: 28rpx;
			color: #2C2E3A;
			margin-bottom: 22rpx;

			.filter-icon {
				width: 34rpx;
				height: 28rpx;
				vertical-align: middle;
				margin: -2rpx 6rpx 0 0;
			}
		}

		.mark-desc {
			font-weight: 400;
			font-size: 28rpx;
			color: #BF7D2B;
			line-height: 38rpx;
		}

		.no-data {
			text-align: center;
			font-size: 24rpx;
			color: #C2C2C2;

			image {
				width: 110rpx;
				height: 82rpx;
				margin-bottom: 12rpx;
			}
		}

		.errValid {
			color: red;
			font-size: 24rpx;
			margin: -15rpx 0 15rpx;
			text-align: right;
		}

		.total-summary {
			height: 56rpx;
			line-height: 56rpx;
			background: #F8F8F8;
			border-radius: 12rpx;
			text-align: right;
		}

		.uni-tooltip {
			display: inline-block
		}

		.input {
			::v-deep .input-placeholder {
				color: #ABABAB;
				font-size: 28rpx;
				font-weight: normal !important;
				top: 2rpx !important;
			}

		}

		::v-deep .uni-input-input {
			font-size: 28rpx;
		}

		.scrollX-panel {
			white-space: nowrap;
			overflow-x: scroll !important;
			overflow-y: hidden;
			scroll-behavior: smooth;
			height: 70rpx;
		}

		.check-box {
			.check-icon {
				width: 26rpx;
				height: 26rpx;
				border: 2rpx solid #2C2E3A;
				display: inline-block;
				border-radius: 50%;
				box-sizing: border-box;
				vertical-align: middle;
				margin: -2rpx 6rpx 0 0;
				position: relative;
			}

			&.active {
				.check-icon {
					background: url('/static/images/information/checked-w.png') no-repeat center center;
					background-size: 26rpx 26rpx;
					border: none;
					border: 2rpx solid #FFC400;
				}
			}
		}

		.agreement-row {
			font-weight: 400;
			font-size: 26rpx;
			color: #C2C2C2;

			uni-text {
				color: #FFC400;
			}
		}

		.date-info {
			font-size: 28rpx;

			.hour-cell,
			.day-cell {
				font-weight: 600;
				font-size: 26rpx;
				height: 50rpx;
				line-height: 50rpx;
				padding: 0 14rpx;
				border-radius: 12rpx;
				display: inline-block;
			}

			.hour-cell {
				background: #FFF0DC;
				color: #BF7D2B;
			}

			.day-cell {
				background: #F8F8F8;
				color: #2B2E3C;
			}
		}

		.time-row {
			display: flex;
			padding: 30rpx 0;
			justify-content: space-between;
			align-items: center;
			font-size: 28rpx;

			.label {
				.tip {
					color: #C2C2C2;
					font-family: 24rpx;
				}
			}

			.value {
				.input-field {
					display: inline-block;
					width: 180rpx !important;
					text-align: right;
					vertical-align: middle;
					margin-top: -4rpx;

					::v-deep {
						.uni-easyinput__placeholder-class {
							font-size: 28rpx
						}

						.uni-input-input {
							font-size: 32rpx;
						}

						.uni-easyinput__content-input {
							padding: 0 !important;
						}

						.uni-easyinput__content {
							// border: none;
						}
					}
				}
			}
		}

		.no-need {
			font-size: 24rpx;
			color: #C2C2C2;
			font-weight: normal;
		}

		.spe-textare {
			::v-deep {
				.uni-easyinput__content {
					border: none !important;
				}

				.uni-easyinput__content-textarea {
					padding: 0 !important;
					font-size: 26rpx;
				}

				.uni-easyinput__placeholder-class {
					font-size: 26rpx;
					color: #C2C2C2;
					font-weight: 400;
				}
			}
		}

		.fh-item {
			display: flex;
			align-items: center;
			justify-content: space-between;
			font-weight: 400;
			font-size: 28rpx;
			padding: 28rpx 0;
			border-bottom: 1rpx solid #F3F3F3;

			::v-deep .uni-input-input {
				color: #333;
			}

			.goods-state {
				height: 50rpx;
				background: #FFF0DC;
				border-radius: 12rpx;
				padding: 0 14rpx;
				color: #BF7D2B;
				font-size: 26rpx;
				margin-left: 12rpx;
			}

			&:last-child {
				border: none;
			}

			.left {
				color: #2C2E3A;
			}

			.right {
				text-align: right;
				color: #ABABAB;
			}

			.select-btn {
				.uni-icons {
					display: inline-block;
					vertical-align: middle;
					margin: -5rpx 0 0 4rpx;
				}
			}
		}

		.cell-row {
			display: flex;
			align-items: center;
			justify-content: space-between;
			border-bottom: 1rpx solid #F3F3F3;
			padding: 26rpx 0;

			.label {
				min-width: 140rpx;
			}

			.value {
				flex: 1;
			}

			.custom-radio {
				position: relative;

			}

			.choose-unit {
				font-weight: 400;
				font-size: 28rpx;
				color: #ABABAB;
				width: 100%;
				text-align: right;
			}
		}

		.progress-box {
			margin-bottom: 30rpx;

			uni-slider {
				margin: 0 !important;

				::v-deep {
					.uni-slider-handle-wrapper {
						height: 16rpx;
					}

					.uni-slider-track {
						background: #FFC400 !important;
					}

					.uni-slider-handle {
						display: none;
					}

					.uni-slider-handle,
					.uni-slider-thumb {
						width: 24rpx !important;
						height: 24rpx !important;
						background: #FFFFFF;
						box-shadow: 2rpx 4rpx 8rpx 0rpx rgba(255, 193, 0, 0.53);
						border: 6rpx solid #FFC400;
						display: inline-block;
						border-radius: 50%;
						box-sizing: border-box;
					}

					.uni-slider-handle,
					.uni-slider-thumb {
						margin-top: -12rpx !important;
						margin-left: -10rpx !important;
					}
				}
			}

			.progress-value {
				margin-bottom: 4rpx;
				display: flex;
				position: relative;
				padding-left: 20rpx;
				padding-right: 20rpx;

				.last-value {
					font-weight: 400;
					font-size: 24rpx;
					color: #ABABAB;
					position: absolute;
					right: 0;
				}

				.cell {
					flex: 1;
					box-sizing: border-box;
					position: relative;
					height: 35rpx;

					.txt {
						display: inline-block;
						font-weight: 400;
						font-size: 24rpx;
						color: #ABABAB;
						position: absolute;
						left: -22rpx;
					}
				}
			}

			.progress-bar {
				height: 16rpx;
				background: #F3F3F3;
				border-radius: 8rpx;
				position: relative;

				.bar-active {
					width: 5%;
					height: 16rpx;
					background: #FFC400;
					border-radius: 8rpx;
					position: absolute;
					left: 0;
					top: 0;
				}

				.bar-dot {
					width: 24rpx;
					height: 24rpx;
					background: #FFFFFF;
					box-shadow: 2rpx 4rpx 8rpx 0rpx rgba(255, 193, 0, 0.53);
					border: 6rpx solid #FFC400;
					display: inline-block;
					border-radius: 50%;
					box-sizing: border-box;
					position: absolute;
					top: -5rpx;
					right: 0;
				}
			}
		}

		.total-row {
			font-size: 28rpx;
			margin-bottom: 15rpx;

			.orange {
				color: #FF5500;
			}

			.tip {
				color: #ABABAB;
				font-size: 24rpx;
			}
		}

		.help-info {
			color: #5C97E0;
			display: inline-block;

			.help {
				vertical-align: middle;
				margin-top: -2rpx;
				margin-left: 6rpx;
				display: inline-block;
			}
		}

		.cell-row-spe {
			padding: 34rpx 0;

			.label {
				margin-bottom: 24rpx;
			}
		}

		.arr-up {
			width: 0;
			height: 0;
			border-left: 18rpx solid transparent;
			border-right: 18rpx solid transparent;
			border-bottom: 16rpx solid #F8F8F8;
			display: block;
			margin-left: 36rpx;
		}

		.radio-box {
			.radio-cell {
				height: 50rpx;
				line-height: 50rpx;
				background: #F8F8F8;
				border-radius: 12rpx;
				display: inline-block;
				padding: 0 18rpx;
				font-weight: 400;
				font-size: 26rpx;
				color: #2C2E3B;
				margin-right: 20rpx;
				margin-bottom: 12rpx;

				.tip {
					font-weight: 400;
					font-size: 20rpx;
					color: #FF5500;
				}

				&.active {
					background: #FDF1DE;
					color: #B6803C;
				}
			}

			&.pro-con {
				background: #F8F8F8;
				height: 133rpx !important;
				border-radius: 12rpx;
				// background: #F8F8F8;
				padding: 42rpx 12rpx 0;
				position: relative;

				.radio-cell {
					background: #fff;

					&.active {
						background: #FDF1DE;
						color: #B6803C;
					}
				}
			}
		}

		.menu-item {
			width: 50% !important;
			text-align: center;
		}

		.bottom-summary {
			background: #FFFBF5;
			border-radius: 0rpx 0rpx 12rpx 12rpx;
			padding: 24rpx;
			// margin: 0 -28rpx -28rpx;
			border-top: 2rpx solid #ffe5cd;
			position: relative;
			margin-left: -33rpx;
			margin-right: -33rpx;
			margin-bottom: -26rpx;

			&:before {
				content: '';
				position: absolute;
				left: 0;
				top: -8rpx;
				width: 0;
				height: 0;
				border-color: transparent #ffbb67 transparent transparent;
				border-style: solid;
				border-width: 10rpx 8rpx 0 0;
			}

			&:after {
				content: '';
				position: absolute;
				right: 0;
				top: -8rpx;
				width: 0;
				height: 0;
				border-color: #ffbb67 transparent transparent transparent;
				border-style: solid;
				border-width: 10rpx 0 0 8rpx;
				transform: rotate(180deg);

			}


			.summary-title {
				margin-bottom: 8rpx;
			}

			.summary-value {
				.label {
					font-size: 24rpx;
					color: #ABABAB;
					text-decoration: line-through;
				}

				.value {
					font-weight: 600;
					font-size: 34rpx;
					color: #FF5500;
				}
			}
		}

		.subimt-btn {
			height: 90rpx;
			line-height: 90rpx;
			background: #ffc400;
			border-radius: 52rpx;
			text-align: center;
			font-weight: 600;
			font-size: 32rpx;
			color: #fff;
			display: block;
			letter-spacing: 3rpx;
			margin: 45rpx 28rpx 60rpx;

			&:after {
				display: none;
			}

			&:active {
				opacity: 0.9;
			}
		}

		uni-button[loading]:before {
			margin: -6rpx 5rpx 0 0 !important;
		}
	}

	.view-body {
		flex: 1;
		padding: 20rpx 28rpx;
		overflow-y: scroll;
		-webkit-overflow-scrolling: touch;
	}

	.section-card {
		background: #fff;
		border-radius: 12rpx;
		padding: 26rpx;
		margin-bottom: 20rpx;
		position: relative;

		.pack-cell {
			margin-bottom: 44rpx;

			&:last-child {
				margin-bottom: 14rpx;
			}
		}

		.collection-name {
			color: #ABABAB;
		}

		.idefy-panel {
			display: flex;
			align-items: center;
			justify-content: space-between;
			color: #fff;

			.title-row {
				font-weight: 600;
				font-size: 26rpx;
				margin-bottom: 10rpx;

				.uni-icons {
					vertical-align: middle;
					margin-top: -6rpx;
				}
			}

			.left-add-numbers {
				padding: 16rpx 0 16rpx 16rpx;
				background: url('/static/images/information/blue-bg.png') no-repeat;
				background-size: 100% 100%;
				width: 356rpx;
				height: 190rpx;

				.idefy-row {
					display: flex;

					.idefy-cell {
						flex: 1;
						text-align: center;
						font-weight: 500;
						font-size: 20rpx;
						color: #fff;
						height: 120rpx;
						padding-top: 86rpx;

						.uni-icons {
							vertical-align: middle;
							margin-top: -6rpx;
						}
					}
				}
			}

			.middle-or {
				flex: 1;
				text-align: center;

				.or-icon {
					width: 36rpx;
					height: 36rpx;
					display: block;
					margin: 0 auto;
				}
			}

			.add-label-panel {
				padding: 16rpx;
				background: url('/static/images/information/yellow-bg.png') no-repeat;
				background-size: 100% 100%;
				width: 238rpx;
				height: 190rpx;
			}
		}



		.idefy-box {
			.radio-cell {
				height: 52rpx;
				line-height: 52rpx;
				background: #F8F8F8;
				border-radius: 12rpx;
				display: inline-block;
				padding: 0 18rpx;
				font-weight: 400;
				font-size: 26rpx;
				color: #2C2E3B;
				margin-right: 20rpx;
				margin-bottom: 12rpx;
				position: relative;


				&.active {
					background: #FDF1DE;
					color: #B6803C;
				}
			}
		}

		.title-h1,
		.title-h2 {
			font-weight: 600;
			font-size: 28rpx;
			color: #2C2E3A;
			margin-bottom: 24rpx;

			.tip {
				font-weight: 400;
				font-size: 24rpx;
				color: #ABABAB;
			}

			.icon {
				width: 60rpx;
				height: 56rpx;
				display: inline-block;
				vertical-align: middle;
				margin: -20rpx 0 0 6rpx;
			}
		}

		.title-h2 {
			font-size: 26rpx;
			margin-bottom: 12rpx;
		}

		.action-row {
			display: flex;
			justify-content: space-between;
			align-items: center;

			.price {
				font-weight: 600;
				font-size: 28rpx;
				color: #FF5500;
			}

			.btn-group {
				margin-top: -10rpx;

				.btn {
					height: 56rpx;
					line-height: 56rpx;
					min-width: 112rpx !important;
				}
			}
		}

		.pro-info {
			display: flex;
			justify-content: space-between;

			.img-box {
				width: 156rpx;
				height: 156rpx;
				background: #FFF7DE;
				border-radius: 12rpx;
				margin-right: 16rpx;
				display: flex;
				justify-content: center;
				margin-top: 8rpx;

				image {
					margin: 0 auto;
					max-height: 100%;
					max-width: 100%;
				}
			}

			.right-info {
				flex: 1;

				.title {
					font-weight: 500;
					font-size: 30rpx;
					color: #2C2E3A;
					margin-bottom: 12rpx;

					&.line1 {
						overflow: hidden;
						text-overflow: ellipsis;
						display: -webkit-box;
						-webkit-line-clamp: 1;
						-webkit-box-orient: vertical;
						margin-bottom: 8rpx;
					}

					.total-num {
						font-weight: 400;
						font-size: 28rpx;
						color: #ABABAB;
					}
				}

				.reference-price {
					font-weight: 400;
					font-size: 24rpx;
					color: #ABABBA;
				}

				.desc {
					height: 28rpx;
					line-height: 28rpx;
					margin-bottom: 10rpx;
					color: #656565;
					overflow: hidden;
					text-overflow: ellipsis;
					display: -webkit-box;
					-webkit-line-clamp: 1;
					-webkit-box-orient: vertical;
				}

				.price-row {
					.price {
						color: #FF5500;
						display: inline-block;
						font-size: 24rpx;
						font-weight: 600;
						margin-right: 24rpx;
					}

					.unit {
						font-size: 24rpx;
						color: #ABABAB;
					}

					.big-font {
						font-size: 34rpx !important;
					}

					.edit {
						font-size: 26rpx;
						color: #935223;

						image {
							width: 24rpx;
							height: 28rpx;
							vertical-align: middle;
							margin: -4rpx 6rpx 0 0;
						}
					}
				}
			}
		}
	}

	.tip-body {
		background: #fff;
		width: 654rpx;
		border-radius: 12rpx;
		padding: 36rpx;

		.tip-h1 {
			font-weight: 600;
			font-size: 34rpx;
			color: #2C2E3A;
			margin-bottom: 28rpx;
			text-align: center;
		}

		.tip-title {
			font-weight: 600;
			font-size: 32rpx;
			color: #FFC400;
			margin-bottom: 20rpx;

			image {
				width: 48rpx;
				height: 48rpx;
				vertical-align: middle;
				margin: -3rpx 5rpx 0 0;
			}
		}

		.btn-tip {
			width: 390rpx;
			height: 84rpx;
			line-height: 84rpx;
			background: #FFC400;
			border-radius: 50rpx;
			margin: 0 auto;
			color: #fff;
			font-weight: 600;
			font-size: 30rpx;
			text-align: center;
			margin-bottom: 30rpx;
		}

		.remind-row {
			.radio-icon {
				width: 30rpx;
				height: 30rpx;
				display: inline-block;
				border: 2rpx solid #353741;
				border-radius: 50%;
				vertical-align: middle;
				margin-top: -6rpx;
				margin-right: 6rpx;
				box-sizing: border-box;

				&.active {
					background: url(/static/images/information/checked-w.png) no-repeat center center;
					background-size: 100% 100%;
					border: none;
				}
			}

			text-align: center;
			font-size: 26rpx;
			color: #353741;
		}

		.tip-list {
			padding-left: 55rpx;
			margin-bottom: 30rpx;

			.tip-row {
				line-height: 40rpx;

				.title-h4 {
					position: relative;
					font-weight: 600;
					font-size: 28rpx;
					color: #2C2E3A;

					&:before {
						content: '';
						width: 10rpx;
						height: 10rpx;
						display: block;
						background: #2C2E3A;
						border-radius: 50%;
						position: absolute;
						left: -18rpx;
						top: 18rpx;
					}
				}

				.sub-info {
					font-weight: 400;
					font-size: 26rpx;
					color: #656565;
					margin-bottom: 6rpx;
				}
			}
		}
	}
</style>