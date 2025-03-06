<!-- 选择售后类型 -->
<template>
  <uni-popup ref="popup" class="custom-popup" type="bottom" :safeArea="false">
    <view class="pop-header">
      <view class="icon-cell">
        <uni-icons v-if="showType === 2" @click="showType = 1" class="close-btn" custom-prefix="custom-icon"
          color="#ABABAB" type="back" size="22"></uni-icons>
      </view>
      <view class="title">{{ title }}</view>
      <view class="icon-cell">
        <uni-icons @click="closeHandle" class="close-btn" custom-prefix="custom-icon" color="#ABABAB" type="closeempty"
          size="22"></uni-icons>
      </view>
    </view>

    <view class="pop-body">
      <!-- 选择售后类型pop -->
      <view class="select-aftersales" v-if="showType === 1">
        <view class="section-box">
          <view class="header-title">请选择售后类型</view>
          <view class="type-list">
            <view class="cell" v-for="(item, index) in typeList" :key="`t-${index}`" @tap="setType(item)">
              <button class="btn-cell" :class="item.value === formData.type && 'active'">{{ item.name }}</button>
              <text class="tip">{{ item.des }}</text>
            </view>
          </view>
        </view>

        <view class="section-box" style="height: 832rpx;">
          <view class="header-title">请选择退货原因</view>
          <uni-forms :modelValue="formData" ref="formDom" :rules="rules">

            <uni-forms-item label="" name="reason" required>
              <uni-data-checkbox class="radio-define" v-model="formData.reason" @change="reaonChange"
                :localdata="(formData.type === 1) ? reBackReasonList : reBackReason2List" />
            </uni-forms-item>

            <view class="header-title">上传照片<text class="tip">*最多上传4张图片(选填)</text></view>

            <custom-upload-image ref="uploadImg" :MAX_COUNT="4" @callBack="getUploadImg" />
          </uni-forms>
        </view>

        <button class="subimt-btn" @tap="nextStepEvent">下一步</button>
      </view>
      <view class="confirm-refund-information" v-if="showType === 2">
        <view class="section-box">
          <block v-if="data.orderSource === '001'">
            <view class="info-row">商品名称：{{ data.productName }}</view>
            <SelectedCrownNumberList :data="data.crownNumbers" />
          </block>
          <!-- 发布订单-->
          <block v-if="data.orderSource === '002' || data.orderSource === '003'">
            <view class="publish-pro-info" @click="goToPublishDetail">
              <view class="img-box">
                <image class="img" :src="imageList[0]" mode="aspectFit"></image>
              </view>
              <view class="right-info">
                <view class="title flex-item">{{ data.productName }}<uni-icons type="right" size="16" color="#ABABAB" />
                </view>
                <view class="desc line2">{{ data.descriptionDetails }}</view>
              </view>
            </view>
  <!--          <view v-if="data.crownNumbers && data.crownNumbers.length" v-for="(item, i) in data.crownNumbers"
              :key="`list-${i}`">
              <BankNotes :data="item" />
            </view> -->
          </block>

          <view class="ver-mid item-row">
            <view>退款原因</view>
            <view>{{ reasonTxt }}</view>
          </view>

          <view v-if="data.needMargin" style="text-align: right; color: #BF7D2B; font-size: 26rpx;">{{ marginMsg }}
          </view>
          <!-- <view class="reason" v-if="formData.reason === 14">{{ formData.otherReasonDesc }}</view> -->
          <view v-if="formData.submitAfterReasonPictUrls.length">退款上传图片</view>
          <custom-upload-image ref="uploadImg" style="margin-bottom: 12rpx;" :isNeedEdit="false"
            :uploadUrl="formData.submitAfterReasonPictUrls.join(',')" />
          <!-- 仅退款可以修改金额 -->
          <view class="ver-mid item-row" v-if="formData.reason == 23">
            <view class="label">退款金额</view>
            <view class="value">
              <input class="input" v-model="refundPrice" placeholder="请输入" />
              <image class="edit" src="/static/images/order/edit-icon.png"></image>
            </view>
          </view>

		  <block v-if="data.needMargin">
          <!-- 与描述不符，物品损坏 -->
          <block v-if="formData.reason == 11 || formData.reason == 12">
            <view class="ver-mid item-row">
              <view class="label">总货款</view>
              <view class="value">¥{{ data.totalPrice }}</view>
            </view>
            <view class="ver-mid item-row">
              <view class="label">保证金补偿</view>
              <view class="value">¥{{ data.marginAmount }}</view>
            </view>
			<view class="marginAmountTip" style="text-align: right;">{{ data.violationRecord ? '由于卖家超时发货违约，此保证金已转账到您的账户' : '售后完成后此保证金将转账到您的账户'}}</view>
    <!--        <view class="ver-mid item-row">
              <view class="label">退款总金额</view>
              <view class="value">
                <text class="refund-text">¥{{ data.totalPrice + data.marginAmount }}</text>
              </view>
            </view> -->
          </block>
          <!-- 不想要了 -->
          <block v-if="formData.reason == 13">
            <view class="ver-mid item-row">
              <view class="label">总货款</view>
              <view class="value">¥{{ data.totalPrice }}</view>
            </view>
            <view class="ver-mid item-row">
              <view class="label">扣除保证金</view>
              <view class="value">-¥{{ data.marginAmount }}</view>
            </view>
            <view class="ver-mid item-row">
              <view class="label">退款总金额</view>
              <view class="value">
                <text class="refund-text">¥{{ data.totalPrice - data.marginAmount }}</text>
              </view>
            </view>
          </block>
          <!-- 与商家协商一致 -->
          <block v-if="formData.reason == 14 || formData.reason == 23">
            <view class="ver-mid item-row">
              <view class="label">退款总金额</view>
              <view class="value">¥{{ data.totalPrice }}</view>
            </view>
            <view class="marginAmountTip">*当前商品为保证金交易，其中部分货款<text style="color:#FF5500">（共{{ data.marginAmount
                }}元）</text>为商品交易的保证金，也将原路返还至您的账户。</view>
          </block>
          <!-- 与描述不符，物品损坏 -->
          <block v-if="formData.reason == 21">
            <view class="ver-mid item-row">
              <view class="label">申请退款金额</view>
              <view class="value">¥{{ data.totalPrice }}</view>
            </view>
            <view class="ver-mid item-row">
              <view class="label">{{ data.violationRecord ? '保证金补偿' : '扣除保证金' }}</view>
              <view class="value">{{ data.violationRecord ? `¥${data.marginAmount}` : `-¥${data.marginAmount}` }}</view>
            </view>
            <view v-if="data.violationRecord" style="color: #ABABAB; text-align: right;">由于卖家违约，此保证金已转账到您的账户</view>
            <view class="ver-mid item-row">
              <view class="label">退款总金额</view>
              <view class="value">
                <text class="refund-text">¥{{ data.violationRecord ? (data.totalPrice + data.marginAmount) :
                  (data.totalPrice - data.marginAmount) }}</text>
              </view>
            </view>
          </block>
		  </block>
		  <block v-else>
			<view class="ver-mid item-row">
			 	<view class="label">退款总金额</view>
			 	<view class="value">
			 	  <text class="refund-text">¥{{ data.totalPrice }}</text>
			 	</view>
			</view> 
		  </block>
        </view>
        <button class="subimt-btn" @click="submitApplyHandle">提交申请</button>
      </view>
    </view>
  </uni-popup>
</template>

<script setup>
import { computed, ref, reactive, nextTick } from "vue"
import { submitAfterSales, updateAfterSales } from '@/api/order/order.js'
import SelectedCrownNumberList from '../SelectedCrownNumberList.vue'
import BankNotes from "@/pages/information/goodsDetail/components/BankNotes.vue"
import { deepCopy } from "@/utils/common"
const emit = defineEmits(['closePop', 'callBack'])
const popup = ref(null)
const showType = ref(1) //2=>下一步: 确认退款信息
const _afterSalesType = ref(1)
const refundPrice = ref('')
const reasonTxt = ref('')
const data = ref(null)
const isUpdate = ref(false)
const afterSaleCode = ref('')
const marginMsg = ref('')
const violationRecord = ref('') //1 - 表示有违规记录
const typeList = ref([
  { value: 1, name: '退货退款', des: '已收到物品' },
  { value: 2, name: '仅退款', des: '未收到物品' }
])
//退货退款
const reBackReasonList = ref([
  { text: '与描述不符', value: 11, msg: '若此原因属实，您将获得保证金补偿' },
  { text: '物品损坏', value: 12, msg: '若此原因属实，您将获得保证金补偿' },
  { text: '不想要了', value: 13, msg: '由于您是违约方，将扣除您的保证金' },
  { text: '与商家协商一致', value: 14, msg: '将各自退回双方保证金' }
])
//仅退款
/**
 * violationRecord
 * 0 - 表示没有违规记录【未发货48小时内】：由于卖家发货时间还在有效期内，将扣除您的保证金
 * 1 - 表示有违规记录： 由于卖家超时未发货，您将获得保证金补偿
*/
const reBackReason2List = ref([
  { text: '未发货', value: 21, msg: '由于卖家发货时间还在有效期内，将扣除您的保证金' },
  { text: '未收到货', value: 22 },
  { text: '与商家协商一致', value: 23, msg: '将各自退回双方保证金' }
])
const title = computed(() => {
  return showType.value === 1 ? '选择售后类型' : '确认退款信息'
})

const imageList = computed(() => {
  const { itemImageUrl, pictureDetails } = data.value
  const _itemImageUrl = itemImageUrl ? itemImageUrl.split(',') : []
  const _pictureDetails = pictureDetails ? pictureDetails.split(',') : []
  return [..._itemImageUrl, ..._pictureDetails]
})
const openPop = (v, _isUpdate) => {
  data.value = deepCopy(v)
  isUpdate.value = _isUpdate
  if (_isUpdate) {
    formData.type = 2
    typeList.value = [{ value: 2, name: '仅退款', des: '未收到物品' }]
    const { afterSaleDetailVO = {}, afterSaleInfoVO = {} } = v
    afterSaleCode.value = afterSaleInfoVO.afterSaleCode || afterSaleDetailVO.afterSaleCode
  }
  if (v.trackingNumber) {
    reBackReason2List.value = [
      { text: '未收到货', value: 22 },
      { text: '与商家协商一致', value: 23 }
    ]
  } else {
    reBackReason2List.value = [
      { text: '未发货', value: 21 },
      { text: '与商家协商一致', value: 23 }
    ]
  }
  refundPrice.value = v.totalPrice
  popup.value.open()
}

const closePop = () => {
  popup.value.close()
}

const closeHandle = () => {
  closePop()
  setTimeout(() => {
    emit('closePop', false)
  }, 500)
}
const formDom = ref(null)


const formData = reactive({
  type: 1,
  reason: '',
  // otherReasonDesc: '',
  submitAfterReasonPictUrls: []
})

const goToPublishDetail = () => {
  const { publishId, buyerUserId, sellerUserId, orderStatus } = data.value
  const url = `/pages/information/goodsDetail/index?id=${publishId}&finished=2&buyerUserId=${buyerUserId}&sellerUserId=${sellerUserId}&orderStatus=${orderStatus}`
  uni.navigateTo({ url })
}

//校验
const rules = ref({
  reason: {
    rules: [
      {
        required: true,
        errorMessage: '请选择退货原因',
      }
    ]
  },
  // otherReasonDesc: {
  //   rules: [
  //     {
  //       required: true,
  //       errorMessage: '请输入您的退货原因',
  //     }
  //   ]
  // }
})

const getUploadImg = (v) => {
  formData.submitAfterReasonPictUrls = v
}
const reaonChange = (v) => {
  const _data = v.detail.data
  reasonTxt.value = _data.text
  marginMsg.value = _data.msg
  if (_data.value == 21) {
    marginMsg.value = data.value.violationRecord === 0 ? '由于卖家发货时间还在有效期内，将扣除您的保证金' : '由于卖家超时未发货，您将获得保证金补偿'
  }
}
const setType = (o) => {
  formData.reason = ''
  formData.type = o.value
}

const nextStepEvent = () => {
  formDom.value.validate().then(res => {
    showType.value = 2
  })
}

const submitApplyHandle = async () => {
  const { orderCode } = data.value
  const { type, reason, submitAfterReasonPictUrls } = formData
  let params = {
    orderCode,
    afterSaleTypeId: type,
    afterSaleReasonId: reason,
    // otherReasonDesc,
    submitAfterReasonPictUrls: deepCopy(submitAfterReasonPictUrls),
    refundAmt: refundPrice.value
  }
  if (isUpdate.value) { params.afterSaleCode = afterSaleCode.value || '' }
  const res = isUpdate.value ? await updateAfterSales(params) : await submitAfterSales(params)
  if (res.code !== 200) return
  emit('callBack')
  closeHandle()
}

defineExpose({ openPop })
</script>

<style scoped lang="scss">
@import "@/static/scss/orderCommon.scss";

.custom-popup {
  .pop-header {
    height: 88rpx;
    line-height: 88rpx;
    position: relative;
    text-align: center;
    font-weight: 600;
    font-size: 32rpx;
    padding: 0 26rpx;
    color: #656565;
    display: flex;
    align-items: center;
    justify-content: space-between;

    .close-btn {
      line-height: 50rpx;
    }
  }

  .marginAmountTip {
    font-size: 26rpx;
    color: #ABABAB;
    line-height: 38rpx;
  }

  .pop-body {
    overflow-y: auto;
    padding: 0 28rpx 30rpx 28rpx;
    // max-height: 85vh;
    scroll-behavior: smooth;
    -webkit-overflow-scrolling: touch;

    .section-box {
      background: #fff;
      border-radius: 12rpx;
      padding: 20rpx;
      margin-bottom: 20rpx;

      ::v-deep {
        .is-input-border {
          background: #F8F8F8;
          border-radius: 10rpx;
          border: 1rpx solid #DFE0E3;
        }

        .uni-textarea-textarea {
          font-size: 28rpx;
        }

        .uni-easyinput__placeholder-class {
          font-weight: 400;
          font-size: 28rpx;
          color: #ABABAB;
        }

        .checklist-group .checklist-box.is--default .radio__inner {
          border: none;
          width: 28rpx;
          height: 28rpx;
          border: 2rpx solid #ABABAB;
        }

        .checklist-group .checklist-box.is--default.is-checked {
          .radio__inner {
            background: #FFC400 url('../../../../static/images/order/checked.png') no-repeat center center;
            background-size: 100% auto;
            border: none;

            .radio__inner-icon {
              display: none;
            }
          }

          .checklist-text {
            color: #2C2E3A;
          }
        }

        .checklist-group {
          display: block !important;

          .checklist-box {
            padding: 10rpx 0;
          }

          .checklist-text {
            font-weight: 400;
            font-size: 28rpx;
            color: #2C2E3A;
          }
        }

        .uni-forms-item__label {
          display: none;
        }
      }

      .header-title {
        font-weight: 600;
        font-size: 30rpx;
        color: #2C2E3A;
        margin-bottom: 20rpx;

        .tip {
          font-weight: 400;
          font-size: 28rpx;
          color: #ABABAB;
          margin-left: 10rpx;
        }
      }

      .type-list {
        .cell {
          width: 170rpx;
          text-align: center;
          margin-right: 80rpx;
          display: inline-block;

          .tip {
            font-weight: 400;
            font-size: 24rpx;
            color: #ABABAB;
          }

          .btn-cell {
            font-size: 28rpx;
            padding: 0;
            width: 168rpx;
            height: 56rpx;
            line-height: 56rpx;
            border-radius: 12rpx;
            border: 2rpx solid #D8D8D8;
            margin-bottom: 4rpx;

            &::after {
              display: none;
            }

            &.active {
              color: #fff;
              background: #FFC400;
              border: none;
            }
          }
        }
      }
    }
  }

  ::v-deep {
    .uni-popup__wrapper {
      background: #F8F8F8 !important;
      border-radius: 20rpx 20rpx 0rpx 0rpx;
    }
  }

  .subimt-btn {
    height: 104rpx;
    line-height: 104rpx;
    background: #ffc400;
    border-radius: 52rpx;
    text-align: center;
    font-weight: 600;
    font-size: 34rpx;
    color: #fff;
    margin: 0 28rpx;
    display: block;
    letter-spacing: 3rpx;
    margin-top: 45rpx;

    &:after {
      display: none;
    }

    &:active {
      opacity: 0.9;
    }
  }
}

.select-aftersales {
  .section-box {
    background: #fff;
    border-radius: 12rpx;
    padding: 20rpx;
    margin-bottom: 20rpx;

    ::v-deep {
      .is-input-border {
        background: #F8F8F8;
        border-radius: 10rpx;
        border: 1rpx solid #DFE0E3;
      }

      .uni-textarea-textarea {
        font-size: 28rpx;
      }

      .uni-easyinput__placeholder-class {
        font-weight: 400;
        font-size: 28rpx;
        color: #ABABAB;
      }

      .checklist-group .checklist-box.is--default .radio__inner {
        border: none;
        width: 28rpx;
        height: 28rpx;
        border: 2rpx solid #ABABAB;
      }

      .checklist-group .checklist-box.is--default.is-checked {
        .radio__inner {
          background: #FFC400 url('../../../../static/images/order/checked.png') no-repeat center center;
          background-size: 100% auto;
          border: none;

          .radio__inner-icon {
            display: none;
          }
        }

        .checklist-text {
          color: #2C2E3A;
        }
      }

      .checklist-group {
        display: block !important;

        .checklist-box {
          padding: 10rpx 0;
        }

        .checklist-text {
          font-weight: 400;
          font-size: 28rpx;
          color: #2C2E3A;
        }
      }

      .uni-forms-item__label {
        display: none;
      }
    }

    .header-title {
      font-weight: 600;
      font-size: 30rpx;
      color: #2C2E3A;
      margin-bottom: 20rpx;

      .tip {
        font-weight: 400;
        font-size: 28rpx;
        color: #ABABAB;
        margin-left: 10rpx;
      }
    }

    .type-list {
      .cell {
        width: 170rpx;
        text-align: center;
        margin-right: 80rpx;
        display: inline-block;

        .tip {
          font-weight: 400;
          font-size: 24rpx;
          color: #ABABAB;
        }

        .btn-cell {
          font-size: 28rpx;
          padding: 0;
          width: 168rpx;
          height: 56rpx;
          line-height: 56rpx;
          border-radius: 12rpx;
          border: 2rpx solid #D8D8D8;
          margin-bottom: 4rpx;

          &::after {
            display: none;
          }

          &.active {
            color: #fff;
            background: #FFC400;
            border: none;
          }
        }
      }
    }
  }

  ::v-deep {
    .uni-popup__wrapper {
      background: #F8F8F8 !important;
      border-radius: 20rpx 20rpx 0rpx 0rpx;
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
    margin: 0 28rpx;
    display: block;
    letter-spacing: 3rpx;
    margin-top: 45rpx;

    &:after {
      display: none;
    }

    &:active {
      opacity: 0.9;
    }
  }
}

.confirm-refund-information {
  padding-bottom: 40rpx;

  .item-row {
    padding: 12rpx 0;

    .value {
      font-weight: 600;
      font-size: 34rpx;
      color: #2C2E3A;
      display: flex;
      align-items: center;

      .edit {
        width: 22rpx;
        height: 24rpx;
        display: inline-block;
        vertical-align: middle;
        margin-left: 12rpx;
      }

      .refund-text {
        font-weight: 600;
        font-size: 34rpx;
        color: #FF5500;
      }

      .input {
        display: inline-block;
        min-width: 100rpx;
        text-align: right;

        ::v-deep {
          .uni-input-input {
            font-size: 34rpx;
            font-weight: 600;
          }
        }

      }
    }
  }

  .section-box {
    background: #fff;
    border-radius: 12rpx;
    padding: 20rpx;
    margin-bottom: 20rpx;
    font-size: 28rpx;
    min-height: 1052rpx;
    max-height: 96vh;
    overflow-y: auto;

    .info-row {
      margin-bottom: 20rpx;
      font-size: 28rpx;
      color: #2C2E3A;
    }
  }

  .reason {
    color: #ABABAB;
    text-align: right;
    padding-left: 140rpx;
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
    margin: 0 28rpx;
    display: block;
    letter-spacing: 3rpx;
    margin-top: 45rpx;

    &:after {
      display: none;
    }

    &:active {
      opacity: 0.9;
    }
  }
}
</style>
