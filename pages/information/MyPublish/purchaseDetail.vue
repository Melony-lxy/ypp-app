<!-- 求购详情 -->
<template>
	<view class="container">
		<block v-if="isAuthenticationBank">
			<!-- custom-nav-bar -->
			<custom-nav-bar>发布求购</custom-nav-bar>
			<view class="view-body">
				<!-- 	tabCategoryType{{ tabCategoryType }}
			<view>{{ formData }}</view> -->
				<view class="section-card">
					<view class="title-h2">分类</view>

					<BanknotesCategory v-if="fininshedLoading" :disabled="!!id" :otherArg="{ isEdit: !!id || isHotGoldCoin, productCategoryId: formData.productCategoryId, orderType}" @paperCallBack="paperCallBack" @tabChange="categoryChange">
					</BanknotesCategory>

					<view v-show="formData.productCategoryId === 'dc2456b4c0c246eeadfa8161e394f96a' || orderType == 4">
						<CoinList ref="coinListDom" :isCanChangePro="!isHotGoldCoin" @updateParentCoinList="updateCoinArgList" :isCanEdit="id ? false : true"></CoinList>
					</view>
				</view>
				<view class="section-card">
					<input class="input" type="text" :disabled="isEditDisabled" v-model="formData.productName" placeholder="请输入商品名称">
				</view>

				<block v-if="(tabCategoryType === 'paper_money')">
					<view class="section-card">
						<view class="mark-header">
							<view>标签</view>
							<view v-if="!isEditDisabled" @click="filterMark">
								<image class="filter-icon" src="/static/images/information/filter-icon.png" />筛选标签
							</view>
						</view>
						<view class="no-data" v-if="!selectTagsList.length">
							<image src="/static/images/information/noData.png" />
							<view>暂无信息</view>
						</view>
						<view v-else class="mark-desc">{{ markInfo }}</view>
					</view>
					<view class="section-card" v-if="markInfo">
						<view class="title-h1">发布求购冠号详情</view>
						<view class="pack-cell">
							<view class="pro-info">
								<view class="img-box">
									<image class="img" :src="`/static/images/information/${moneyImgType[formData.productCategoryId]}.png`" mode="aspectFit"></image>
								</view>
								<view class="right-info">
									<view class="title ver-mid line1">{{ markInfo }}</view>
									<view style="margin-bottom: 20rpx; color: #ABABAB; font-size: 24rpx;">
										<text style="margin-right: 10rpx;">数量:{{ purTagsOtheArg.identifyQuantity }}{{ purTagsOtheArg.unit}}</text>
										<text>最小确认数量:{{ purTagsOtheArg.minimumConfirmationQuantity }}{{ purTagsOtheArg.unit}}</text>
									</view>
									<view class="action-row">

										<view class="price" style="line-height: 1;">
											<view style="font-size:22rpx; color: #ABABBB; font-weight: normal;">交易单价</view>
											<view>¥{{ purTagsOtheArg.transactionUnitPrice }}</view>
										</view>
										<view class="btn-group" style="margin: 0; line-height: 1;">
											<button class="btn" v-if="!isEditDisabled" @click="selectTagsList = []">删除</button>
											<button class="btn btn-confirm" @click="openPurchaseEdit()">编辑</button>
										</view>
									</view>
								</view>
							</view>
						</view>
						<view class="bottom-summary">
							<view class="summary-title ver-mid" style="justify-content: right;">
								<view>求购总价</view>
							</view>
							<view class="summary-value ver-mid" style="justify-content: right;">
								<view class="value">¥{{ purTagsOtheArg.transactionUnitPrice *  purTagsOtheArg.identifyQuantity}}</view>
							</view>
						</view>
					</view>
				</block>
				<view class="section-card" v-if="tabCategoryType === 'paper_money'">
					<view class="title-h2" style="margin-top: 26rpx;">鉴定机构</view>
					<BanknoteEvaluate ref="banknoteEvaluateDom" :disabled="isEditDisabled" :id="formData.appraisalInstitutionId" @callBack="upateAppraisalIn" />
				</view>

				<view class="section-card">
					<view class="title-h1">价格/库存/等</view>
					<template v-if="tabCategoryType === 'gold_coin'">
						<view class="cell-row">
							<view class="label">单位</view>
							<view class="value ver-mid">
								<view class="choose-unit" @tap="!isEditDisabled && selectUnitDom.openPop({ tabCategoryType, unit: normalOtherData.unit })">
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
								<input style="flex: 1; text-align: right; font-size: 28rpx; font-weight: 600; margin-right: 6rpx;" class="input" type="number" v-model="normalOtherData.identifyQuantity" placeholder="请输入">
								<text> {{ normalOtherData.unit }}</text>
							</view>
						</view>
						<view class="cell-row">
							<view class="label">最小确认数量</view>
							<view class="value ver-mid">
								<input :disabled="isEditDisabled" style="flex: 1; text-align: right; font-size: 28rpx; font-weight: 600; margin-right: 6rpx;" class="input" type="number" v-model="normalOtherData.minimumConfirmationQuantity" placeholder="请输入">
								<text> {{ normalOtherData.unit }}</text>
							</view>
						</view>
						<block v-if="normalOtherData.identifyQuantity && normalOtherData.transactionUnitPrice">
							<view class="cell-row">
								<view class="label">总价值</view>
								<view class="value" style="text-align: right;">
									<text style="font-size: 34rpx; color: #FF5500; font-weight: 600;">¥{{(normalOtherData.transactionUnitPrice * normalOtherData.identifyQuantity).toFixed(2) }}</text>
								</view>
							</view>
							<view class="total-summary">
								¥{{ normalOtherData.transactionUnitPrice }}/{{ normalOtherData.unit }} x{{normalOtherData.identifyQuantity }}{{normalOtherData.unit }}
							</view>
						</block>
					</template>
					<view class="cell-row">
						<view class="label">价格模式</view>
						<view class="value">
							<view class="radio-box">
								<view class="radio-cell" v-for="item in priceModelList" :class="(item.value === formData.priceModel) && 'active'" @click="checkChange('priceModel', item.value)">{{item.name }}</view>
							</view>
						</view>
					</view>

					<view class="cell-row">
						<view class="label">交易方式</view>
						<view class="value">
							<view v-if="isEditDisabled" class="radio-box">
								<view class="radio-cell active" style="margin-bottom: 0;">{{ formData.transactionMode === 1 ? '担保交易' : '非担保交易'}}</view>
							</view>
							<view class="radio-box" v-else>
								<view class="radio-cell" style="margin-bottom: 0;" :class="formData.transactionMode === 1 && 'active'" @click="formData.transactionMode = 1">担保交易</view>
								<view class="radio-cell" style="margin-bottom: 0;" :class="formData.transactionMode === 0 && 'active'" @click="formData.transactionMode = 0, unTransactionTip()">非担保交易 <text class="tip">!慎选</text></view>
								<text class="help-info" @click="isShowRemind = false, unTransactionPop.open()"><uni-icons custom-prefix="custom-icon" color="#5C97E0" type="help" size="22"></uni-icons></text>
							</view>
						</view>
					</view>

					<view class="cell-row-spe" v-if="formData.transactionMode">
						<view class="label">
							交易保证金
							<view @click="handlePrivacy(5, '保证金说明')" style="display: inline-block;">
								<text class="help-info"><uni-icons custom-prefix="custom-icon" color="#5C97E0" type="help" size="22"></uni-icons>保证金说明</text>
							</view>

						</view>
						<view class="value">
							<view class="radio-box">
								<template v-if="isEditDisabled">
									<view class="radio-cell active">{{ formData.needTradeMargin? '需要保证金' : '不需要保证金'}}</view>
								</template>
								<template v-else>
									<view class="radio-cell" v-for="item in dealBondList" :class="(item.value === formData.needTradeMargin) && 'active'" @click="checkChange('needTradeMargin', item.value)">{{ item.name }}</view>
								</template>
							</view>
						</view>
					</view>
					<block v-if="formData.transactionMode && formData.needTradeMargin == 1">
						<view class="progress-box">
							<view class="progress-value">
								<view v-for="item in progressList" class="cell"><text class="txt">{{ item }}%</text></view>
								<view class="last-value">20%</view>
							</view>
							<slider :disabled="isEditDisabled" @change="intervalChange" :step="5" :value="_tradingMarginRatio" min="5" max="20" />
						</view>
						<view class="total-row">保证金总金额<text class="orange">{{ marginTotal }}</text>元<text class="tip">(总价金额*保证金档数)</text>
						</view>
					</block>
					<view v-if="formData.transactionMode"><label class="check-box" :class="formData.agreeMarginRules && 'active'" @click="formData.agreeMarginRules = !formData.agreeMarginRules"><text class="check-icon"></text>同意保证金规则</label>
					</view>
				</view>

				<view class="section-card" style="padding-bottom: 4rpx;">
					<view class="title-h1" style="margin-bottom: 0;">求购详情</view>

					<view class="fh-item">
						<view class="left">当前货物状态<text class="goods-state">现货</text></view>
						<view class="right">
							<view @click="handlePrivacy(6, '发货说明')">
								<text class="help-info"><uni-icons custom-prefix="custom-icon" color="#5C97E0" type="help" size="22"></uni-icons>发货说明</text>
							</view>
						</view>
					</view>
					<view class="fh-item">
						<view class="left">收货地址</view>
						<view class="right">
							<view class="select-btn" @click="selectAddress">
								<text v-if="formData.shippingProvince" style="color: #333;">{{ formData.shippingProvince }} {{formData.shippingCity }}</text>
								<text v-else>选择收货地址</text>
								<uni-icons color="#C2C2C2" custom-prefix="custom-icon" type="right" size="18"></uni-icons>
							</view>
						</view>
					</view>
					<view class="fh-item">
						<view class="left">发货方式</view>
						<view class="right">包邮</view>
					</view>
				</view>
				<!-- 求购 -->
				<view class="section-card" style="padding-bottom: 4rpx;">
					<view class="title-h1">添加详情</view>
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
							<template v-if="isEditDisabled">{{ formData.validityPeriod }}</template>
							<uni-easyinput v-else type="number" class="input-field" :clearable="false" :trim="false" :inputBorder="false" v-model="formData.validityPeriod" placeholder="请输入" @input="validityPeriodInput"></uni-easyinput>
							{{ formData.validityPeriodUnit === 0 ? '小时' : '天' }}
							<uni-icons color="#C2C2C2" custom-prefix="custom-icon" type="right" size="18"></uni-icons>
						</view>
					</view>
					<view class="errValid">最长{{ (formData.validityPeriodUnit == 1) ? '90天' : '72小时' }}</view>
				</view>

				<view class="agreement-row"><label class="check-box" :class="formData.agreeDeal && 'active'" @click="formData.agreeDeal = !formData.agreeDeal"><text class="check-icon"></text>同意<text @click="handlePrivacy(4, '艺品品双方买卖协议')">《艺品品双方买卖协议》</text></label></view>

				<button class="subimt-btn" :loading="isLoading" :disabled="isLoading" @click="submitPurchaseHanle()">发布</button>
				<!-- (orderType == 6 ) -->
			</view>
		</block>

		<PurchaseArgEdit v-if="isShowPurchaseEdit" ref="purchaseEditDom" @callBack="updatePurchaseArg"></PurchaseArgEdit>
		<!-- <AreaSelect2 v-if="areaSelectPop" @close="closeAreaSelectPop" @optionSelected="handleOptionSelected"
		:shengCode="formData.shippingProvince" :shiCode="formData.shippingCity" /> -->
		<!-- 实名认证pop -->
		<custom-confirm ref="authPopDom" title="实名认证" @sumitEvent="goToNameAuth" @cancelEvent="authCancelEvent" :maskClick="false" confirmText="去实名">
			您还未实名认证，请先去实名哦～
		</custom-confirm>
		<!-- 选择单位 -->
		<SelectUnit ref="selectUnitDom" @callBack="getUnit" />
		<!-- 选择标签 -->
		<SelectMark ref="markDom" :componentType="1" @callBack="getMark" />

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
	import PurchaseArgEdit from './components/PurchaseArgEdit.vue'
	import SelectMark from './components/SelectMark.vue'
	import CoinList from './components/CoinList.vue'
	import SelectUnit from './components/SelectUnit.vue'
	import { getPublishPackageDetails, getPurchaseDetail, savePublishPackage, gePublishDetail, updatePublishPackage, saveNormalPublishPackage, updateNormalPublishPackage, savePurchaseOrder } from '@/api/information/publish.js'
	import AreaSelect2 from '@/components/areaSelect2/AreaSelect2.vue'
	import AddressPop from '@/components/addressPop/AddressPop.vue'
	import config from '@/config.js'
	import { format } from 'echarts'
	import { goToNameAuth, getUnitByNumType } from '@/utils/common.js'
	import store from '@/store'
	const isAuthenticationBank = computed(() => [2, 3].includes(store.state.user.finishLevel))
	const isLoading = ref(false)
	const isRemind = ref(false)
	const isShowRemind = ref(true)
	const globalConfig = ref(config)
	const areaSelectPop = ref(false)
	const isShowEdit = ref(false)
	const id = ref('')
	const orderType = ref(0) //0:打包发布订单（默认） 1:纸币普通发布  2:求购  4:金币的普通发布  
	const _tradingMarginRatio = ref(5)
	const initParams = ref(null)
	const authPopDom = ref(null)
	const selectAreaDom = ref(null)
	const coinListDom = ref()
	const markDom = ref(null)
	const changePaperArgDom = ref(null)
	const purchaseEditDom = ref(null)
	const isShowPurchaseEdit = ref(null)
	const referenceTotalPrice = ref('')
	const selectTagsList = ref([])
	const fininshedLoading = ref(false)
	let editItemIndex = ''
	const isProductConditionSelected = ref(false)
	const scrollBody = ref(null)
	const isHotGoldCoin = ref(false)
	const selectUnitDom = ref(null)
	const publishPackageItemDTOList = ref([]) // 打包出售包含冠号
	const isEditDisabled = ref(false) //只有 数量、单价、描述 可编辑
	const priceModelList = ref([
		{ name: '一口价', value: 0 },
		// {name: '议价 ', value: 1 },
	])
	const publishGoldCoinObj = ref(null) //纪念币
	const moneyImgType = ref({
		'dc2456b4c0c246eeadfa8161e394f93a': 'long-s',
		'dc2456b4c0c246eeadfa8161e394f94a': 'she-s'
	})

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
	// const agreeDeal = ref(true)
	const progressList = ref([5, 10, 15]) //5, 10, 15, 20
	const uploadImg = ref(null)
	const purchaseOrderItemId = ref('')
	const formData = ref({
		productCategoryId: '',
		productCategoryType: '',
		consecutiveNumType: '',
		productName: '',
		productCondition: '',
		priceModel: 0, //价格模式 0一口价 1:议价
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

	//金币
	const normalOtherData = ref({
		transactionUnitPrice: '',
		identifyQuantity: '',
		unit: '',
		minimumConfirmationQuantity: ''
	})

	//求购纸币标签其他参数
	const purTagsOtheArg = ref({
		transactionUnitPrice: '',
		identifyQuantity: '',
		unit: '',
		minimumConfirmationQuantity: ''
	})
	/****** 选择收货地址 Start ******/
	const isShowAddressPop = ref(false)
	const updateAddress = (v) => {
		const { id, province, city, district, detailAddress } = v
		formData.value.shippingProvince = province
		formData.value.shippingCity = city
		formData.value.userAddressId = id
	}
	/****** 选择收货地址 END ******/
	//保证金总金额 总价金额*保证金档数
	const marginTotal = computed(() => {
		const totalPrice = purTagsOtheArg.value.transactionUnitPrice * purTagsOtheArg.value.identifyQuantity
		return Math.ceil((totalPrice * _tradingMarginRatio.value / 100) || 0)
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

	const selectAddress = () => {
		if (isEditDisabled.value) return
		isShowAddressPop.value = true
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

	const knownOk = () => {
		if (isRemind.value) uni.setStorageSync('remindUnTransactionTip', 1)
		unTransactionPop.value.close()
	}


	const intervalChange = (e) => {
		const v = e.detail.value
		_tradingMarginRatio.value = v
	}

	const getMark = (v, mType, consecutiveNumType) => {
		selectTagsList.value = v
		const _map = {
			'san': '张',
			'shi': '组',
			'bai': '刀'
		}
		formData.value.consecutiveNumType = consecutiveNumType
		purTagsOtheArg.value.unit = _map[mType] || ''
		openPurchaseEdit()
	}
	const filterMark = () => {
		// markDom.value.openPop([{"id":"h00001","name":"全偶数(02468)"},{"id":"v160016","name":"前程朤朤(0211开头)"},{"id":"v00027","name":"尾8"}])
		const _v = Object.assign(selectTagsList.value)
		markDom.value.openPop(_v, formData.value.productCategoryId)
	}
	const markInfo = computed(() => {
		return selectTagsList.value.map(item => item.name).join('、')
	})

	//鉴定机构
	const upateAppraisalIn = (_o) => {
		const { id, name } = _o
		formData.value.appraisalInstitutionId = id
		formData.value.appraisalInstitutionName = name
	}

	const paperCallBack = (obj) => {
		formData.value.productCategoryId = obj.id
		formData.value.productName = obj.name
		formData.value.productCategoryType = obj.type || ''
	}

	//修改conin list参数
	const updateCoinArgList = (list) => {
		publishGoldCoinObj.value.specItemList = JSON.parse(JSON.stringify(list))
	}

	// 获取coinlist
	emitter.on('getCoinInfo', (obj) => {
		// console.log(obj)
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
		tabCategoryType.value = type
		if (type === 'paper_money') {
			formData.value.productCategoryId = ''
			formData.value.productCategoryType = ''
		} else {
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

	const checkChange = (props, value) => {
		if (isEditDisabled.value) return
		formData.value[props] = value
		if (props === 'validityPeriodUnit') formData.value.validityPeriod = ''
	}

	//求购参数编辑
	const openPurchaseEdit = () => {
		isShowPurchaseEdit.value = true
		nextTick(() => {
			const _v = { tabCategoryType, markInfo, ...purTagsOtheArg.value }
			purchaseEditDom.value.openPop(_v)
		})
	}

	const updatePurchaseArg = (_v) => {
		purTagsOtheArg.value = _v
		isShowPurchaseEdit.value = false
	}

	// 必填项校验
	const formDataVerificationA = () => {
		let flag = true
		let _MUST_MAP_list = []
		const { agreeMarginRules, shippingProvince, agreeDeal, pictureDetails, productCategoryId, productName, validityPeriod, validityPeriodUnit } = formData.value
		const MAX_HOUR = 72
		const MAX_DAY = 3 * 30
		let periodErrorMsg = ''

		const { transactionUnitPrice, identifyQuantity, unit, minimumConfirmationQuantity } = purTagsOtheArg.value
		const purchaseArg = transactionUnitPrice && identifyQuantity && unit && minimumConfirmationQuantity
		const _identifyQuantity = normalOtherData.value.identifyQuantity
		const _minimumConfirmationQuantity = normalOtherData.value.minimumConfirmationQuantity
		_MUST_MAP_list = [
			{ value: productCategoryId, msg: '请选择分类' },
			{ value: (tabCategoryType.value === 'paper_money') ? true : publishGoldCoinObj.value, msg: '请添加纪念币商品' },
			{ value: (tabCategoryType.value === 'paper_money') ? true : normalOtherData.value.transactionUnitPrice, msg: '请输入商品单价' },
			{ value: (tabCategoryType.value === 'paper_money') ? true : normalOtherData.value.identifyQuantity, msg: '请输入商品数量' },
			{ value: (tabCategoryType.value === 'paper_money') ? selectTagsList.value.length : true, msg: '请选择标签' },
			{ value: (tabCategoryType.value === 'paper_money') ? identifyQuantity * 1 >= minimumConfirmationQuantity * 1 : _identifyQuantity * 1 >= _minimumConfirmationQuantity * 1, msg: '最小确认数量不能大于商数量' },

			{ value: (tabCategoryType.value === 'paper_money') ? purchaseArg : true, msg: '求购冠号详情中数量、最小确认数量、交易单价、单位不能为空，请在编辑中修改' },
			{ value: agreeMarginRules, msg: '请同意保证金规则' },
			{ value: shippingProvince, msg: '请选择收货地址' },
			{ value: validityPeriod, msg: '请输入有效期时间' },
			{ value: agreeDeal, msg: '艺品双方买卖协议未勾选' }
		]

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

	// 发布求购
	const submitPurchaseHanle = async () => {
		const verResult = formDataVerificationA()
		if (!verResult) return

		isLoading.value = true
		uni.showLoading({ title: '', mask: true })

		const {
			priceModel,
			transactionMode,
			needTradeMargin,
			validityPeriodUnit,
			validityPeriod,
			agreeMarginRules,
			currentCargoStatus,
			shippingProvince,
			shippingCity,
			userAddressId,
			delivery,
			tradingMarginRatio,
			agreeDeal
		} = formData.value
		const { productCategoryId, productCategoryType, productName, productCondition, descriptionDetails, appraisalInstitutionName, appraisalInstitutionId, consecutiveNumType } = formData.value

		//金币额外参数
		const goldCoinParams = {
			purchaseOrderItemId: purchaseOrderItemId.value,
			descriptionDetails,
			...normalOtherData.value,
			...publishGoldCoinObj.value
		}

		//纸币额外参数
		const paperParmas = {
			purchaseOrderItemId: purchaseOrderItemId.value,
			descriptionDetails,
			labelInfos: [...selectTagsList.value],
			consecutiveNumType,
			appraisalInstitutionName,
			appraisalInstitutionId,
			...purTagsOtheArg.value
		}

		const params = {
			id: id.value,
			productCategoryId,
			productCondition,
			productName,
			productCategoryType,
			operatorType: id.value ? 1 : 0, //操作类型 0表示新建 1表示修改
			priceModel,
			transactionMode,
			needTradeMargin,
			validityPeriodUnit,
			validityPeriod,
			agreeMarginRules,
			currentCargoStatus,
			shippingProvince,
			shippingCity,
			userAddressId,
			delivery,
			tradingMarginRatio: _tradingMarginRatio.value / 100,
			agreeDeal,
			purchaseOrderItemVOS: (tabCategoryType.value === 'paper_money') ? [paperParmas] : [goldCoinParams]
		}

		const res = await savePurchaseOrder(params).catch(() => { isLoading.value = false })
		if (res.code !== 200) return
		submitAfter()
	}


	const submitAfter = () => {
		if (id.value) {
			uni.showToast({
				title: '操作成功',
				duration: 2000
			})
		}
		isLoading.value = false
		uni.hideLoading()
		if (id.value) {
			uni.navigateTo({ url: '/pages/information/MyPublish/index?tabId=2' })
		} else {
			uni.reLaunch({ url: `/pages/information/MyPublish/publishSuccess?tabId=2` })
		}
	}


	//获取求购详情
	const getPurchaseDetailHandle = async (id) => {
		uni.showLoading({ title: '' })
		const res = await getPurchaseDetail(id)
		fininshedLoading.value = true
		uni.hideLoading()
		const data = res.data
		for (const key in formData.value) {
			formData.value[key] = data[key]
		}
		_tradingMarginRatio.value = data.tradingMarginRatio * 100
		const { productCategoryType, purchaseOrderItemVOS } = data
		const { labelInfos, appraisalInstitutionId, appraisalInstitutionName, descriptionDetails, specItemList, categoryId, category, year } = purchaseOrderItemVOS[0]
		formData.value.appraisalInstitutionId = appraisalInstitutionId
		formData.value.appraisalInstitutionName = appraisalInstitutionName
		formData.value.descriptionDetails = descriptionDetails
		purchaseOrderItemId.value = purchaseOrderItemVOS[0].purchaseOrderItemId
		tabCategoryType.value = productCategoryType === 'gold_coin' ? 'gold_coin' : 'paper_money'
		selectTagsList.value = labelInfos

		//金币
		if (productCategoryType === 'gold_coin') {
			for (const key in normalOtherData.value) {
				normalOtherData.value[key] = purchaseOrderItemVOS[0][key]
			}
			const _publishGoldCoinObj = { specItemList, year, categoryId, category }
			publishGoldCoinObj.value = _publishGoldCoinObj
			if (coinListDom.value) {
				coinListDom.value.setCoinList([..._publishGoldCoinObj.specItemList])
			}
		} else { //纸币
			for (const key in purTagsOtheArg.value) {
				purTagsOtheArg.value[key] = purchaseOrderItemVOS[0][key]
			}
		}

	}

	onLoad((e) => {
		if (e.productCategoryId) {
			formData.value.productCategoryId = e.productCategoryId
			tabCategoryType.value = 'paper_money'
			const c_Map = {
				'dc2456b4c0c246eeadfa8161e394f93a': '2024龙年贺岁纪念钞',
				'dc2456b4c0c246eeadfa8161e394f94a': '2025蛇年贺岁纪念钞'
			}
			formData.value.productName = c_Map[e.productCategoryId]
		}
		nextTick(() => {
			//是否绑定银行卡判断
			// console.log('实名认证判断==',isAuthenticationBank.value)
			if (!isAuthenticationBank.value) {
				authPopDom.value.open()
				return
			}
		})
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
			formData.value.productCategoryType = 'gold_coin'
			tabCategoryType.value = 'gold_coin'
			normalOtherData.value.unit = '枚'
			const _publishGoldCoinObj = hotGoldCoin
			publishGoldCoinObj.value = _publishGoldCoinObj

			nextTick(() => {
				if (coinListDom.value) coinListDom.value.setCoinList([..._publishGoldCoinObj.specItemList])
			})
			fininshedLoading.value = true
			return
		}
		//大盘
		if (e.dapan) {
			const dapan = {
				"productCategoryId": "dc2456b4c0c246eeadfa8161e394f93a",
				"productName": "2024龙年贺岁纪念钞",
				"labelInfos": [{
					"id": "h00006",
					"name": "金墩墩(3+0689)"
				}, {
					"id": "v170032",
					"name": "太极龙(09696开头)"
				}],
				"transactionUnitPrice": 88,
				"identifyQuantity": "10",
				"unit": "组",
				"minimumConfirmationQuantity": "2"
			}
			const { productCategoryId, productName, identifyQuantity, transactionUnitPrice, unit, labelInfos, minimumConfirmationQuantity } = dapan
			formData.value.productCategoryId = productCategoryId
			formData.value.productName = productName
			selectTagsList.value = labelInfos
			tabCategoryType.value = 'paper_money'
			purTagsOtheArg.value.identifyQuantity = identifyQuantity
			purTagsOtheArg.value.transactionUnitPrice = transactionUnitPrice
			purTagsOtheArg.value.unit = unit
			purTagsOtheArg.value.minimumConfirmationQuantity = minimumConfirmationQuantity
			fininshedLoading.value = true
			return
		}
		if (e.selectTagsListStr) {
			let selectTagsListTemp = JSON.parse(decodeURIComponent(e.selectTagsListStr));
			let mType = e.mType;
			let consecutiveNumType = e.consecutiveNumType;
			getMark(selectTagsListTemp, mType, consecutiveNumType);
		}
		orderType.value = e.orderType * 1 || 0
		if (e.id) { //编辑
			isEditDisabled.value = true
			id.value = e.id
			fininshedLoading.value = false
			getPurchaseDetailHandle(e.id)
		} else {
			fininshedLoading.value = true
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

		.numbers-box {
			background: #F8F8F8;
			border-radius: 12rpx;
			padding: 20rpx;
			margin-top: 20rpx;

			::v-deep {

				.uni-collapse,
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
				color: #BF7D2B;
				line-height: 38rpx;
				word-break: break-all;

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

		::v-deep .uni-input-input:disabled {
			opacity: 0.9;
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

		.flex-row {
			display: flex;
			justify-content: space-between;
			align-items: center;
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