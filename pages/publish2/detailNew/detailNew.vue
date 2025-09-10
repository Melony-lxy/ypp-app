<template>
	<view class="container-sell">
		<view class="view-header">
			<image @click="clickBack" class="back-button" src="/static/images/head/back_image.png"></image>
			<text class="title-text">发布出售</text>
		</view>
		<view class="view-body">
			<template v-if="orderType===0">
				<PackagePublishProduct ref="packagePBRef" :productName="initParams?.productName||''" @updatePackageList="updatePackageListMethod" />
			</template>
			<template v-if="[1,4,8].includes(orderType)">
				<view class="section-card" style="padding-bottom: 28rpx; margin-top: 20rpx;">
					<view class="title-h1">分类/鉴定机构</view>
					<view class="title-h1" style="margin-top: 30rpx; margin-bottom: 26rpx;">分类</view>
					<OrdinaryPublishProduct ref="ordinaryPBRef" :classificationId="formData.productCategoryId" :tabCategoryType="tabCategoryType" :operateType="operateType" @paperCallBack="paperCallBack" @coinCallBackInfo="coinCallBackMethod" @coinCallBackArgList="coinCallBackArgListMethod" @tabChange="categoryChange" />
				</view>
				<view class="section-card" style="position: relative; padding-bottom: 30rpx;" v-if="[1,4].includes(orderType) && tabCategoryType === 'paper_money' && ['dc2456b4c0c246eeadfa8161e394f93a','dc2456b4c0c246eeadfa8161e394f94a'].includes(formData.productCategoryId)">
					<view class="between-style">
						<view>
							<text class="title-h1">添加纪念钞属性</text>
							<template v-if="!recognitionNumbersList.length && !selectTagsList.length">
								<text class="text-rybs">详细的属性更容易被搜索到哟～</text>
								<image style="width: 60rpx; height: 56rpx; position: absolute; top: 8rpx;" src="/static/images/information/kt.png"></image>
							</template>
						</view>
						<view class="between-style" @click="changePaperArg" v-if="recognitionNumbersList.length || selectTagsList.length">
							<text class="text-ggsx">更改属性</text>
							<image class="changeIcon" src="/static/images/information/changeArg.png" style="width:24rpx; height: 20rpx; margin-left: 8rpx;" />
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
						<view class="mark-desc">{{ markInfo }}</view>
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
				<view class="section-card" style=" padding-bottom: 32rpx;">
					<input class="input-spmc" type="text" v-model="formData.productName" placeholder="请输入商品名称" placeholder-style="font-size:28rpx;">
				</view>

				<template v-if="[1,4,8].includes(orderType) && (tabCategoryType === 'paper_money')&& formData.productCategoryId">
					<view class="section-card" v-if="_markInfo || markInfo">
						<view class="title-h1">发布出售冠号详情</view>
						<view class="pack-cell">
							<view class="pro-info">
								<view class="img-box">
									<image class="img" :src="getMoneyImgUrl(formData.productCategoryId)" mode="aspectFit"></image>
								</view>
								<view class="right-info">
									<view class="title ver-mid line1">{{ _markInfo || markInfo }}</view>
									<view style="margin-bottom: 20rpx; color: #ABABAB; font-size: 24rpx;">
										<text style="margin-right: 10rpx;">数量:{{ normalOtherData.identifyQuantity }}{{ normalOtherData.unit}}</text>
										<text>最小确认数量:{{ normalOtherData.minimumConfirmationQuantity }}{{ normalOtherData.unit }}</text>
									</view>
									<view class="action-row">
										<view class="price" style="line-height: 1;">
											<view style="font-size:22rpx; color: #ABABBB; font-weight: normal;">交易单价</view>
											<view>¥{{ normalOtherData.transactionUnitPrice }}</view>
										</view>
										<view class="btn-group" style="margin: 0; line-height: 1;">
											<label class="btn btn-delete" v-if="![8].includes(orderType)" @click="selectTagsList = []">删除</label>
											<label class="btn btn-confirm" @click="openPurchaseEdit()">编辑</label>
										</view>
									</view>
								</view>
							</view>
						</view>
						<view class="bottom-summary">
							<view class="summary-title ver-mid" style="justify-content: right;">
								出售总价
							</view>
							<view class="summary-value ver-mid" style="justify-content: right;">
								<view class="value">¥{{ summary.totalSellingPrice }}</view>
							</view>
						</view>
					</view>
				</template>

				<view class="section-card" style="padding-bottom: 20rpx;" v-if="tabCategoryType === 'paper_money' && [1,4].includes(orderType)">
					<view class="title-h1" style="margin-bottom: 20rpx;">鉴定机构</view>
					<BanknoteEvaluate :id="formData.appraisalInstitutionId" @callBack="upateAppraisalIn" />
				</view>
			</template>

			<view class="section-card" style="padding-bottom: 40rpx;">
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
						<view class="label">数量</view>
						<view class="value ver-mid">
							<input style="flex: 1; text-align: right; font-size: 28rpx; font-weight: 600; margin-right: 6rpx;" class="input" type="digit" v-model="normalOtherData.identifyQuantity" placeholder="请输入大于0的整数" @input="handleQuantityInput">
							<text> {{ normalOtherData.unit }}</text>
						</view>
					</view>
					<view class="cell-row">
						<view class="label">最小确认数量</view>
						<view class="value ver-mid">
							<input style="flex: 1; text-align: right; font-size: 28rpx; font-weight: 600; margin-right: 6rpx;" class="input" type="digit" v-model="normalOtherData.minimumConfirmationQuantity" placeholder="请输入" @input="handleMinQuantityInput">
							<text> {{ normalOtherData.unit }}</text>
						</view>
					</view>
					<view class="cell-row">
						<view class="label">单价</view>
						<view class="value ver-mid">
							<input style="flex: 1; text-align: right; color: #FF5500; font-size: 28rpx; font-weight: 600; margin-right: 6rpx;" type="digit" class="input" v-model.number="normalOtherData.transactionUnitPrice" placeholder="请输入">
							<text style="color: #ABABAB;" v-if="normalOtherData.unit">¥/{{ normalOtherData.unit }}</text>
						</view>
					</view>
					<block v-if="normalOtherData.identifyQuantity &&  normalOtherData.transactionUnitPrice">
						<view class="cell-row">
							<view class="label">总价值</view>
							<view class="value" style="text-align: right;">
								<text style="font-size: 34rpx; color: #FF5500; font-weight: 600;">¥{{ (normalOtherData.transactionUnitPrice*normalOtherData.identifyQuantity).toFixed(2) }}</text>
							</view>
						</view>
						<!-- <view class="total-summary">
							¥{{ normalOtherData.transactionUnitPrice }}/{{ normalOtherData.unit }} x{{ normalOtherData.identifyQuantity }}{{ normalOtherData.unit }}
						</view> -->
					</block>
				</block>
				<view class="cell-row" v-if="orderType===0&&packageType==2">
					<view class="label">最小确认数量</view>
					<view class="value ver-mid">
						<input style="flex: 1; text-align: right; font-size: 28rpx; font-weight: 600; margin-right: 6rpx;" class="input" type="digit" v-model="normalOtherData.minimumConfirmationQuantity" placeholder="请输入" @input="handleMinQuantityInput">
						<text> {{ normalOtherData.unit }}</text>
					</view>
				</view>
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
							<template v-if="![8].includes(orderType)&&businessType==1">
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
						<slider @change="intervalChange" :disabled="orderType == 8" :step="5" :value="_tradingMarginRatio" min="5" max="20" />
					</view>
					<view class="total-row">保证金总金额<text class="orange">{{ marginTotal }}</text>元<text class="tip">(总价金额*保证金档数)</text></view>
				</block>
				<view><label class="check-box" :class="formData.agreeMarginRules && 'active'" @click="formData.agreeMarginRules = !formData.agreeMarginRules"><text class="check-icon"></text>同意保证金规则</label></view>
			</view>

			<view class="section-card" style="padding-bottom: 20rpx;">
				<view class="title-h1" style="margin-bottom: 0;">发货详情</view>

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

				<view class="fh-item">
					<view class="left">发货地区</view>
					<view class="right">
						<view class="select-btn" @click="clickAreaOpen">
							<text v-if="formData.shippingProvince" style="color: #333;">{{ formData.shippingProvince }} {{ formData.shippingCity }}</text>
							<text v-else>选择发货地区</text>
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

			<view class="section-card" style="padding-bottom: 4rpx;" v-if="orderType!=0">
				<view class="title-h1">添加图片详情</view>
				<custom-upload-image ref="uploadImg" style="margin-bottom: 12rpx;" :uploadUrl="formData.pictureDetails" @callBack="getUploadImg" :MAX_COUNT="5" />
				<uni-easyinput class="spe-textare" type="textarea" v-model="formData.descriptionDetails" placeholder="填写详细信息，更利于后期成交哦(100字以内)" />
			</view>

			<view class="section-card" style="padding-bottom: 24rpx;">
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

			<label class="subimt-btn" @click="submitHandle()">发布</label>
		</view>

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
		<!-- 标签参数修改 -->
		<PurchaseArgEdit v-if="isShowPurchaseEdit" ref="purchaseEditDom" @callBack="updatePurchaseArg"></PurchaseArgEdit>
		<AreaSelect2 v-if="areaSelectPop" @close="closeAreaSelectPop" @optionSelected="handleOptionSelected" />
		<!-- 更改属性 -->
		<ChangePaperArg ref="changePaperArgDom" @openRecognition="(v) => openRecognition(v)" @filterMark="filterMark"></ChangePaperArg>
		<!-- 号码识别 -->
		<Recognition v-if="ifRecognition" :classificationId="formData.productCategoryId" :productName="formData.productName" :recognitionType="recognitionType" @updateNumbers="updateNumbersMethod" @close="closeRecognition()" />
		<!-- 选择单位 -->
		<SelectUnit ref="selectUnitDom" @callBack="getUnit" />
		<!-- 选择标签 -->
		<SelectMark ref="markDom" @callBack="getMark" />
		<!-- 实名认证pop -->
		<custom-confirm ref="authPopDom" title="实名认证" @sumitEvent="goToNameAuth" @cancelEvent="authCancelEvent" :maskClick="false" confirmText="去实名">
			您还未实名认证，请先去实名哦～
		</custom-confirm>
	</view>
</template>

<script setup>
	import { ref, computed, nextTick } from 'vue';
	import { onLoad } from "@dcloudio/uni-app";
	import store from '@/store';
	import { getPublishPackageDetails, savePublishPackage, gePublishDetail, updatePublishPackage, saveNormalPublishPackage, updateNormalPublishPackage, getPublishSouvenirCoinOrderDetails, queryCacheCityAndProvince } from '@/api/publish/publish.js';
	import { getPublishPackageItemDTOList, getUnitByNumType, goToNameAuth, getMoneyImgUrl } from '@/utils/common.js';
	import { BanknoteCaregoryEnum } from '@/enum/BanknoteCaregoryEnum.js';
	import moment from 'moment';

	import OrdinaryPublishProduct from '../components/OrdinaryPublishProduct.vue';
	import PackagePublishProduct from '../components/PackagePublishProduct.vue';
	import Recognition from '@/components/recognition/Recognition.vue';
	import SelectUnit from '../components/SelectUnit.vue';
	import AreaSelect2 from '@/components/areaSelect2/AreaSelect2.vue';
	import ChangePaperArg from '../components/ChangePaperArg.vue';
	import PurchaseArgEdit from '../components/PurchaseArgEdit.vue';
	import SelectMark from '../components/SelectMark.vue';
	import config from '@/config.js';
	const globalConfig = ref(config);

	const isAuthenticationBank = computed(() => [2, 3].includes(store.state.user.finishLevel));
	const userId = computed(() => store.state.user.userId);
	const businessType = computed(() => store.state.user.businessType);

	const orderType = ref(-1); //   0:打包发布订单,从我的仓库号码列表进入   1:纸币普通发布   4:金币的普通发布    8：大盘出售
	const operateType = ref('add'); //add新增 update修改
	const ifEditCategory = ref('canUpadte');
	const tabCategoryType = ref(''); //paper_money纸币  gold_coin贵金属纪念币  all全部
	const id = ref('');
	const selectTagsList = ref([]);
	const isLoading = ref(false);

	const priceModelList = ref([
		{ name: '一口价', value: 0 },
		// {name: '议价 ', value: 1 },
	])
	const publishGoldCoinObj = ref(null) //纪念币
	const isHotGoldCoin = ref(false)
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
		// { name: '预售 ', value: 1 },
	])
	const progressList = ref([5, 10, 15]) //5, 10, 15, 20
	const _tradingMarginRatio = ref(5)
	const publishPackageItemDTOList = ref([])

	const currentCargoIndex = ref(0)
	const startDate = ref('')
	const endDate = ref('')

	/****** 图片识别 start 识别类型 1图片识别  2号码识别 ******/
	const recognitionType = ref('')
	const recognitionTotalNums = ref(0)
	const recognitionNumbersList = ref([])
	const recognitionNumbers = ref('')
	const ifRecognition = ref(false)

	const packageType = ref('')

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
	});
	const initParams = ref(null);

	//普通订单额外数据
	const normalOtherData = ref({
		transactionUnitPrice: '',
		identifyQuantity: '',
		unit: '',
		minimumConfirmationQuantity: ''
	});

	//大盘出售、求购
	const grailCategoryDTO = ref(null)

	const bookNoteNumberInfoDetailList = ref([])

	/****** 选择标签 ******/
	const markDom = ref(null)
	const _markInfo = ref('')
	const markInfo = computed(() => {
		// console.log("selectTagsList.value: " + JSON.stringify(selectTagsList.value));
		return selectTagsList.value.map(item => item.name).join('、')
	})

	const summary = computed(() => {
		const { transactionUnitPrice, identifyQuantity } = normalOtherData.value
		return {
			identifyQuantity: 0,
			referenceTotalPrice: 0,
			totalSellingPrice: (transactionUnitPrice * identifyQuantity).toFixed(2)
		}
	})

	//保证金总金额 总价金额*保证金档数
	const marginTotal = computed(() => {
		return Number(((summary.value.totalSellingPrice * _tradingMarginRatio.value / 100) || 0).toFixed(2))
	})

	const clickBack = () => {
		uni.navigateBack({
			delta: 1
		});
	};

	/****** 选择单位 ******/
	const selectUnitDom = ref(null);
	const getUnit = (v) => {
		normalOtherData.value.unit = v
	}

	/****** 鉴定机构 ******/
	const upateAppraisalIn = (_o) => {
		const { id, name } = _o
		formData.value.appraisalInstitutionId = id
		formData.value.appraisalInstitutionName = name
	}

	/****** 打包发布组件 ******/
	const packagePBRef = ref(null);
	const updatePackageListMethod = (list) => {
		publishPackageItemDTOList.value = list;
	}

	/****** 选择大类组件 ******/
	const ordinaryPBRef = ref(null);
	const paperCallBack = (obj) => {
		formData.value.productCategoryId = obj.id
		formData.value.productName = obj.name
		formData.value.productCategoryType = obj.type || ''
	}
	const coinCallBackMethod = (obj) => {
		if (obj.specItemList && obj.specItemList.length) {
			const { specItemList } = obj
			const isCoinSet = specItemList[0].coinSet
			normalOtherData.value.unit = (isCoinSet || specItemList.length > 1) ? '套' : '枚'
		}
		formData.value.productName = obj.name
		publishGoldCoinObj.value = JSON.parse(JSON.stringify(obj))
	}
	const coinCallBackArgListMethod = (list) => {
		publishGoldCoinObj.value.specItemList = JSON.parse(JSON.stringify(list))
	}
	const categoryChange = (obj) => {
		tabCategoryType.value = obj.code
		formData.value.productCategoryId = obj.productCategoryId;
		formData.value.productCategoryType = obj.code;

		selectTagsList.value = [];
		formData.value.consecutiveNumType = ''
		formData.value.appraisalInstitutionId = ''
		formData.value.appraisalInstitutionName = ''
		formData.value.productName = ''
	}

	const intervalChange = (e) => {
		const v = e.detail.value
		_tradingMarginRatio.value = v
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

	const uploadImg = ref(null);
	const getUploadImg = (imgList) => {
		formData.value.pictureDetails = imgList.join(',')
	}


	/****** 选择标签 ******/
	const filterMark = () => {
		const _v = Object.assign(selectTagsList.value)
		markDom.value.openPop(_v, formData.value.productCategoryId)
	}
	const getMark = (v, mType, consecutiveNumType) => {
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

	/****** 实名认证弹框 ******/
	const authPopDom = ref(null)
	const authCancelEvent = () => {
		uni.reLaunch({
			url: '/pages/index'
		})
	}

	/****** 更改纪念钞属性 Start ******/
	const changePaperArgDom = ref(null)
	const changePaperArg = () => {
		changePaperArgDom.value.openPop()
	}


	/****** 图片识别 start 识别类型 1图片识别  2号码识别 ******/
	const openRecognition = (type) => {
		recognitionType.value = type
		ifRecognition.value = true
	}
	const closeRecognition = () => {
		ifRecognition.value = false
	}
	const updateNumbersMethod = (mergedNumList) => {
		recognitionNumbers.value = mergedNumList.join('、')
		recognitionNumbersList.value = mergedNumList
		selectTagsList.value = []
		getPublishSouvenirCoinOrderDetailsHandle(recognitionNumbers.value)
	}

	/****** 求购参数编辑 ******/
	const isShowPurchaseEdit = ref(false);
	const purchaseEditDom = ref(null);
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

	/****** 选择地区 ******/
	const areaSelectPop = ref(false)
	const closeAreaSelectPop = () => {
		areaSelectPop.value = false
	}
	const clickAreaOpen = () => {
		areaSelectPop.value = true
	}
	const handleOptionSelected = (arg) => {
		const { shengName, shiName } = arg
		formData.value.shippingProvince = shengName
		formData.value.shippingCity = shiName
	}

	/****** 非担保交易说明 ******/
	const isRemind = ref(false)
	const isShowRemind = ref(true)
	const unTransactionPop = ref(null)
	const unTransactionTip = () => {
		isShowRemind.value = true
		const _remindUnTransactionTip = uni.getStorageSync('remindUnTransactionTip')
		if (!_remindUnTransactionTip) unTransactionPop.value.open()
	}
	const knownOk = () => {
		if (isRemind.value) uni.setStorageSync('remindUnTransactionTip', 1)
		unTransactionPop.value.close()
	}

	const bindDateChange = (v) => {
		formData.value.lastSentDate = moment(v.detail.value).format('YYYY-MM-DD')
	}
	const cargoTabChange = (i) => {
		currentCargoIndex.value = i
		formData.value.lastSentDays = ''
		formData.value.lastSentDate = ''
	}
	const cargoStatusChange = (value) => {
		if (value == 0) { formData.value.lastSentDays = '' }
		checkChange('currentCargoStatus', value)
	}
	const checkChange = (props, value) => {
		formData.value[props] = value
		if (props === 'validityPeriodUnit') formData.value.validityPeriod = ''
	}

	const handlePrivacy = (index, title) => {
		let site = globalConfig.value.appInfo.agreements[index]
		uni.navigateTo({
			url: `/pages/common/webview/index?title=${title}&url=${site.url}`
		})
	}

	const handleQuantityInput = (e) => {
		let value = e.detail.value
		value = value.replace(/[^\d]/g, '')
		normalOtherData.value.identifyQuantity = value
		normalOtherData.value.minimumConfirmationQuantity = value
	}
	const handleMinQuantityInput = (e) => {
		let value = e.detail.value
		value = value.replace(/[^\d]/g, '')
		normalOtherData.value.minimumConfirmationQuantity = value
	}


	// 必填项校验
	const formDataVerificationA = () => {
		let flag = true
		let _MUST_MAP_list = []
		const { agreeMarginRules, shippingProvince, agreeDeal, pictureDetails, productCategoryId, productName, validityPeriod, validityPeriodUnit } = formData.value
		const { transactionUnitPrice, identifyQuantity, unit, minimumConfirmationQuantity } = normalOtherData.value
		const MAX_HOUR = 72
		const MAX_DAY = 3 * 30
		let periodErrorMsg = ''

		if (orderType.value == 1 || orderType.value == 4 || orderType.value == 8) {
			// 普通发布订单
			_MUST_MAP_list = [
				{ value: productCategoryId, msg: '请选择分类' },
				//tabCategoryType.value === 'paper_money'
				{ value: tabCategoryType.value === 'paper_money' ? true : (publishGoldCoinObj.value && Object.keys(publishGoldCoinObj.value).length > 0), msg: '请添加纪念币商品' },
				// { value: (tabCategoryType.value === 'paper_money' && orderType.value !== 8) ? pictureDetails : true, msg: '请上传图片' },
				{ value: productName, msg: '请输入商品名称' },
				{ value: unit, msg: '请选择单位' },
				{ value: transactionUnitPrice, msg: '请输入单价' },
				{ value: typeof(transactionUnitPrice) === 'number', msg: '请输入正确的单价' },
				{ value: identifyQuantity, msg: '请输入数量' },
				{ value: minimumConfirmationQuantity, msg: '请输入最小数量' },
				{ value: identifyQuantity * 1 >= minimumConfirmationQuantity * 1, msg: '最小确认数量不能大于商数量' },
				{ value: productName, msg: '' },
				{ value: agreeMarginRules, msg: '请同意保证金规则' },
				{ value: (formData.value.currentCargoStatus == 1) ? (formData.value.lastSentDays || formData.value.lastSentDate) : true, msg: '请输入预售最晚发货天数或时间' },
				{ value: formData.value.lastSentDays ? (formData.value.lastSentDays * 1 <= 90) : true, msg: '预售最长发货时间90天' },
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

		if (orderType.value === 0 && packageType.value == 2) {
			if (!minimumConfirmationQuantity) {
				uni.showToast({ title: '请输入最小数量', icon: 'none', duration: 2000 })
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
		if ([1, 4, 8].includes(orderType.value)) { //1: 普通订单纸币  4: 普通发布金币
			const { transactionUnitPrice, identifyQuantity, unit, minimumConfirmationQuantity } = normalOtherData.value
			params.transactionUnitPrice = transactionUnitPrice
			params.identifyQuantity = identifyQuantity
			params.unit = unit
			params.minimumConfirmationQuantity = minimumConfirmationQuantity
			//大盘
			if ([8].includes(orderType.value)) {
				params.grailCategoryDTO = grailCategoryDTO.value
			}

			if (tabCategoryType.value === 'paper_money') {
				params.numbers = recognitionNumbers.value
				params.labelInfos = JSON.stringify(selectTagsList.value)
			}
			if (formData.value.productCategoryId === BanknoteCaregoryEnum.GOLD_SILVER_COINS_GENERAL.code || formData.value.productCategoryId === BanknoteCaregoryEnum.COMMON_GOLD_SILVER_COINS_GENERAL.code) {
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
			// console.log("params: \n" + JSON.stringify(params, null, 2));
		} else { //打包发布
			isLoading.value = true
			uni.showLoading({ title: '', mask: true })
			if (orderType.value === 0 && packageType.value == 2) {
				params.minimumConfirmationQuantity = normalOtherData.value.minimumConfirmationQuantity
			}
			const res = id.value ? await updatePublishPackage(params).catch(() => {
				isLoading.value = false
				uni.hideLoading()
			}) : await savePublishPackage({ ...params, ...initParams.value }).catch(() => {
				isLoading.value = false
				uni.hideLoading()
			})
			if (res.code !== 200) return
			submitAfter()
			// console.log("params: " + JSON.stringify({ ...params, ...initParams.value }));

		}
	}

	const submitAfter = (idMid = '') => {
		uni.showToast({
			title: '操作成功',
			duration: 2000
		})
		isLoading.value = false
		uni.hideLoading()
		if (orderType.value == 8) {
			if (id.value) {
				uni.redirectTo({ url: `/pages/publish/goodsDetail/grailConfirm?id=${id.value}` })
			} else {
				uni.redirectTo({ url: `/pages/publish/goodsDetail/grailConfirm?id=${idMid}` })
			}
		} else {
			if (id.value) {
				uni.navigateBack({ delta: 1 })
			} else {
				uni.redirectTo({ url: '/pages/publish/myPublish/publishSuccess' })
			}
		}
	}



	// 分割线----------------下面是初始加载方法
	const queryCacheCityAndProvinceHandle = async () => {
		const res = await queryCacheCityAndProvince(userId.value)
		const { shippingProvince, shippingCity } = res.data
		formData.value.shippingProvince = shippingProvince
		formData.value.shippingCity = shippingCity
	}

	const getPublishPackageDetailsHandle = async (sellVo) => {
		uni.showLoading({ title: '' })
		const _params = JSON.parse(decodeURIComponent(sellVo))
		console.log("_params: " + JSON.stringify(_params));
		packageType.value = _params.packageType;
		const { productName, numbers, productCategoryId } = _params
		initParams.value = {
			productCategoryId,
			productName,
			bankNoteNumbers: numbers
		}
		// console.log("initParams.value: " + JSON.stringify(initParams.value));
		const res = await getPublishPackageDetails(initParams.value).catch(() => { uni.hideLoading() })

		uni.hideLoading()
		if (res.code !== 200) return
		const _data = res.data
		const { productCategoryType } = _data
		publishPackageItemDTOList.value = _data.publishPackageItemDTOList || []
		packagePBRef.value.setPackageList(publishPackageItemDTOList.value);
		formData.value.productCategoryType = productCategoryType
	}

	const getPublishSouvenirCoinOrderDetailsHandle = async (bankNoteNumbers) => {
		const res = await getPublishSouvenirCoinOrderDetails({ bankNoteNumbers, productCategoryId: formData.value.productCategoryId })
		bookNoteNumberInfoDetailList.value = res.data || []
	}

	const gePublishDetailHandle = async (id) => {
		uni.showLoading({ title: '' })
		const res = await gePublishDetail(id)
		uni.hideLoading()
		if (res.code !== 200) return
		const data = res.data
		publishPackageItemDTOList.value = data.itemDTOList
		if (publishPackageItemDTOList.value && publishPackageItemDTOList.value.length > 0) {
			initParams.value = { productName: data.productName };
			packagePBRef.value.setPackageList(publishPackageItemDTOList.value);
		}
		for (const key in formData.value) {
			formData.value[key] = data[key]
		}
		_tradingMarginRatio.value = data.tradingMarginRatio * 100
		if (data.labelInfos && ![8].includes(orderType.value)) {
			selectTagsList.value = JSON.parse(data.labelInfos)
		}
		if ([1, 4, 8].includes(orderType.value)) {
			const { identifyQuantity, transactionUnitPrice, unit, minimumConfirmationQuantity } = data
			normalOtherData.value.identifyQuantity = identifyQuantity
			normalOtherData.value.transactionUnitPrice = transactionUnitPrice
			normalOtherData.value.unit = unit
			normalOtherData.value.minimumConfirmationQuantity = minimumConfirmationQuantity

			currentCargoIndex.value = (data.lastSentDate) ? 1 : 0
		}
		if ([8].includes(orderType.value)) {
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
			tabCategoryType.value = data.productCategoryType
			// console.log("tabCategoryType.value: " + JSON.stringify(tabCategoryType.value));
			const _publishGoldCoinObj = data.publishGoldCoinItemDTOList[0]
			publishGoldCoinObj.value = _publishGoldCoinObj
			if (ordinaryPBRef.value) {
				ordinaryPBRef.value.setCoinList(tabCategoryType.value, [..._publishGoldCoinObj.specItemList])
			}
		}
		if ([1, 8].includes(orderType.value)) {
			ordinaryPBRef.value.setClassificationId(formData.value.productCategoryId)
		}

		formData.value.agreeDeal = true
		formData.value.appraisalInstitutionId = data.appraisalInstitutionId ? data.appraisalInstitutionId : data.productCondition
	}


	onLoad((e) => {
		queryCacheCityAndProvinceHandle();
		if (e.id) {
			operateType.value = 'update';
			id.value = e.id;
		} else {
			operateType.value = 'add';
		};
		if (!e.orderType) {
			orderType.value = 0;
		} else {
			orderType.value = Number(e.orderType);
		};


		nextTick(() => {
			//是否绑定银行卡判断
			// console.log('实名认证判断==',isAuthenticationBank.value)
			if (!isAuthenticationBank.value) {
				authPopDom.value.open()
				return
			}
		})

		if (orderType.value == 1 || orderType.value == 4) {
			cargoStatusList.value = [
				{ name: '现货', value: 0 },
				{ name: '预售 ', value: 1 }
			]
			startDate.value = moment().format('YYYY-MM-DD')
			endDate.value = moment().add(90, 'days').format('YYYY-MM-DD')
		}

		//新增时候1：纸币和金银币     修改的时候 1是纸币 4是金银币
		if (operateType.value === 'add' && orderType.value === 1) {
			tabCategoryType.value = 'all';
			if (e.productCategoryId) {
				ifEditCategory.value = 'noUpdate';
				tabCategoryType.value = (e.productCategoryId === BanknoteCaregoryEnum.GOLD_SILVER_COINS_GENERAL.code) ? 'gold_coin' : 'paper_money'
				formData.value.productCategoryId = e.productCategoryId
				const c_Map = {
					'dc2456b4c0c246eeadfa8161e394f93a': '2024龙年贺岁纪念钞',
					'dc2456b4c0c246eeadfa8161e394f94a': '2025蛇年贺岁纪念钞'
				}
				formData.value.productName = c_Map[e.productCategoryId]
			}
		} else if (operateType.value === 'update' && orderType.value === 1) {
			tabCategoryType.value = 'paper_money';
		} else if (operateType.value === 'update' && orderType.value === 4) {
			tabCategoryType.value = 'gold_coin';
		};
		if (orderType.value === 1) {
			if (e.selectTagsListStr) {
				let selectTagsListTemp = JSON.parse(decodeURIComponent(e.selectTagsListStr));
				let mType = e.mType;
				let consecutiveNumType = e.consecutiveNumType;
				// console.log("selectTagsListTemp: " + JSON.stringify(selectTagsListTemp));
				// console.log("mType: " + JSON.stringify(mType));
				getMark(selectTagsListTemp, mType, consecutiveNumType);
			}
		};
		//首页热点纪念币创建
		if (e.coinPublishVo) {
			// isHotGoldCoin.value = true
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

			formData.value.productCategoryId = BanknoteCaregoryEnum.GOLD_SILVER_COINS_GENERAL.code
			formData.value.productName = hotGoldCoin.name
			tabCategoryType.value = 'gold_coin'
			normalOtherData.value.unit = '枚'
			const _publishGoldCoinObj = hotGoldCoin
			publishGoldCoinObj.value = _publishGoldCoinObj

			nextTick(() => {
				if (ordinaryPBRef.value) {
					ordinaryPBRef.value.setCoinList('gold_coin', [..._publishGoldCoinObj.specItemList])
				}
			})

			// return
		};
		//大盘
		if (operateType.value === 'add' && orderType.value === 8) {
			_tradingMarginRatio.value = 10
			dealBondList.value = [{ name: '需要保证金', value: true }]
			const _grailCategoryDTO = JSON.parse(decodeURIComponent(e.panPublishVo))
			// console.log(_grailCategoryDTO)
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
			const _map = {
				1: '张',
				2: '组',
				3: '刀'
			}
			normalOtherData.value.unit = _map[consecutiveType]
			tabCategoryType.value = 'paper_money'
			grailCategoryDTO.value = _grailCategoryDTO
		};
		if (operateType.value === 'update') {
			// console.log('进来打包发布更新了');
			gePublishDetailHandle(e.id);
		};
		if (operateType.value === 'add' && orderType.value === 0) {
			getPublishPackageDetailsHandle(e.sellVo);
		};

	});
</script>

<style scoped lang="scss">
	.container-sell {
		background: #F8F8F8;
		width: 100vw;
		height: 100vh;
		display: flex;
		flex-direction: column;
		overflow: hidden;
		font-family: PingFangSC, PingFang SC;

		.between-style {
			display: flex;
			align-items: center;
			justify-content: space-between;
		}

		.ver-mid {
			display: flex;
			align-items: center;
			justify-content: space-between;
		}

		.view-header {
			width: 100vw;
			flex: 0 0 206rpx;
			padding-top: 126rpx;
			background: #FFFFFF;
			display: flex;
			flex-direction: row;
			justify-content: center;
			border-bottom: 4rpx solid #F3F3F3;
			position: relative;

			.back-button {
				width: 48rpx;
				height: 48rpx;
				left: 16rpx;
				top: 118rpx;
				position: absolute;
			}

			.title-text {
				font-weight: 500;
				font-size: 34rpx;
				color: #2C2E3B;
				line-height: 34rpx;
			}
		}

		.input {

			// border: 1rpx solid;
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

		.total-summary {
			height: 56rpx;
			line-height: 56rpx;
			background: #F8F8F8;
			border-radius: 12rpx;
			text-align: right;
		}

		.scroll-tab-menu {
			white-space: nowrap;
			overflow-x: scroll !important;
			overflow-y: hidden;
			scroll-behavior: smooth;
			-webkit-overflow-scrolling: touch;
			height: 80rpx;
			background: #fff;

			.menu-item {
				display: inline-block;
				padding: 0 22rpx;
				position: relative;
				height: 80rpx;
				font-weight: 400;
				font-size: 28rpx;
				color: #ABABAB;

				&.active {
					color: #2c2e3a;
					font-size: 32rpx;
					font-weight: 600;

					&:after {
						content: "";
						width: 52rpx;
						height: 8rpx;
						background: linear-gradient(270deg, #fff8e2 0%, #ffc400 100%);
						border-radius: 4rpx;
						position: absolute;
						bottom: 6rpx;
						left: 50%;
						margin-left: -26rpx;
					}
				}

				.name {
					line-height: 76rpx;
				}

				.count {
					position: absolute;
					background: #FF5500;
					color: #fff;
					height: 28rpx;
					min-width: 28rpx;
					line-height: 28rpx;
					border-radius: 28rpx;
					font-size: 22rpx;
					display: inline-block;
					text-align: center;
					padding: 0 2rpx;
					box-sizing: border-box;
				}
			}
		}

		.date-info {
			font-size: 28rpx;
			margin-top: 20rpx;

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

		.errValid {
			color: red;
			font-size: 24rpx;
			margin: -15rpx 0 15rpx;
			text-align: right;
		}



		.view-body {
			flex: 1;
			width: 100vw;
			display: flex;
			flex-direction: column;
			padding: 0rpx 28rpx 68rpx;
			// border: 1rpx solid;
			overflow-y: auto;

			.agreement-row {
				font-weight: 400;
				font-size: 26rpx;
				color: #C2C2C2;

				uni-text {
					color: #FFC400;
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



			.section-card {
				background: #FFFFFF;
				border-radius: 12rpx;
				padding: 32rpx 20rpx 0;
				display: flex;
				flex-direction: column;
				margin: 0 0 20rpx;

				.title-h1 {
					font-weight: 600;
					font-size: 28rpx;
					color: #2C2E3A;
					line-height: 28rpx;
				}

				.text-rybs {
					font-weight: 400;
					font-size: 24rpx;
					color: #ABABAB;
					line-height: 28rpx;
					margin-left: 8rpx;
				}

				.text-ggsx {
					font-weight: 600;
					font-size: 24rpx;
					color: #2C2E3A;
					line-height: 24rpx;
				}

				.input-spmc {
					font-weight: 400;
					font-size: 28rpx;
					color: #2C2E3A;
					line-height: 28rpx;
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

				.idefy-panel {
					display: flex;
					align-items: center;
					justify-content: space-between;
					color: #fff;
					margin-top: 30rpx;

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


				.mark-panel {
					background: #F8F8F8;
					border-radius: 12rpx;
					padding: 20rpx;
					margin-top: 24rpx;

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

				.pack-cell {
					margin-bottom: 44rpx;

					&:nth-child(2) {
						margin-top: 30rpx;
					}

					&:last-child {
						margin-bottom: 14rpx;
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

				.action-row {
					display: flex;
					flex-direction: row;
					align-items: center;
					justify-content: space-between;

					.price {
						font-weight: 600;
						font-size: 28rpx;
						color: #FF5500;
					}

					.btn-group {
						display: flex;
						column-gap: 30rpx;

						.btn {
							width: 112rpx;
							height: 56rpx;
							border-radius: 28rpx;
							font-weight: 400;
							font-size: 28rpx;
							line-height: 28rpx;
							display: flex;
							align-items: center;
							justify-content: center;
						}

						.btn-delete {
							border-radius: 28rpx;
							border: 2rpx solid #D8D8D8;
							color: #2C2E39;
						}

						.btn-confirm {
							background: #FFC400;
							color: #FFFFFF;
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
	}
</style>