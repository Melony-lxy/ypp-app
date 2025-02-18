<!-- 选择售后类型 -->
<template>
  <view class="select-aftersales">
    <view class="section-box">
      <view class="header-title">请选择售后类型</view>
      <view class="type-list">
        <view class="cell" v-for="(item, index) in typeList" :key="`t-${index}`" @tap="setType(item.value)">
          <button class="btn-cell" :class="item.value === formData.type && 'active'">{{ item.name }}</button>
          <text class="tip">{{ item.des }}</text>
        </view>
      </view>
    </view>

    <view class="section-box" style="height: 832rpx;">
      <view class="header-title">请选择退货原因</view>
      <uni-forms :modelValue="formData" ref="formDom" :rules="rules">

        <uni-forms-item v-if="formData.type === 1" label="" name="reason" required>
          <uni-data-checkbox class="radio-define" v-model="formData.reason" :localdata="reBackReasonList" />
        </uni-forms-item>


        <block v-if="formData.type === 2">
          <uni-forms-item label="" name="reason2" required>
            <uni-data-checkbox class="radio-define" v-model="formData.reason" :localdata="reBackReason2List" />
          </uni-forms-item>
        </block>

        <block v-if="formData.reason === 4">
          <uni-forms-item name="reasonDesc" label="" required>
            <uni-easyinput type="textarea" v-model="formData.reasonDesc" placeholder="请输入您的退货原因" />
          </uni-forms-item>
        </block>
        <view class="header-title">上传照片<text class="tip">*最多上传4张图片(选填)</text></view>
        <!-- 图片上传 -->
        <custom-upload-image ref="uploadImg" :MAX_COUNT="4" />
      </uni-forms>
    </view>

    <button class="subimt-btn" @tap="submitHandle">下一步</button>
    {{ formData }}
  </view>
</template>

<script setup>
import { reactive, ref } from "vue"
const popup = ref(null)
const formDom = ref(null)

const typeList = ref([
  { value: 1, name: '退货退款', des: '已收到物品' },
  { value: 2, name: '仅退款', des: '未收到物品' }
])
//退货退款
const reBackReasonList = ref([
  { text: '与描述不符', value: 11 },
  { text: '物品损坏', value: 12 },
  { text: '不想要了', value: 13 },
  { text: '其它', value: 14 }
])
//仅退款
const reBackReason2List = ref([
  { text: '未发货', value: 21 },
  { text: '未收到货', value: 22 },
  { text: '与商家协商一致', value: 23 }
])

const formData = reactive({
  type: 1,
  reason: '',
  reasonDesc: ''
})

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
  reason2: {
    rules: [
      {
        required: true,
        errorMessage: '请选择退货原因',
      }
    ]
  },
  reasonDesc: {
    rules: [
      {
        required: true,
        errorMessage: '请输入您的退货原因',
      }
    ]
  }
})

const openPop = () => {
  popup.value.open()
}

const setType = (v) => {
  formData.reason = ''
  formData.type = v
}

const emits = defineEmits(['nextCallback'])
const submitHandle = () => {
  formDom.value.validate().then(res => {
    const reason = res.reason || res.reason2
    // console.log({ type: formData.type, ...res, reason })
	
	emits('nextCallback', formData.type)
  })
}

defineExpose({ openPop })
</script>

<style scoped lang="scss">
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
</style>
