<template>
  <view class="container">
    <!-- custom-nav-bar -->
    <custom-nav-bar>发布详情</custom-nav-bar>

    <view class="view-body">
      <view class="section-card">
        <view class="collection-name"><text>藏品名称</text> <text>2024年贺岁纪念钞</text></view>
      </view>

      <view class="section-card">
        <view class="title-h1">打包出售包含冠号</view>
        <view class="pack-cell" v-for="item in 3">
          <view class="pro-info">
            <view class="img-box">
              <image class="img" src="/static/images/information/hsc.png"></image>
            </view>
            <view class="right-info">
              <view class="title ver-mid">散钞带4<text class="total-num">数量:8</text></view>
              <view class="desc">J012345671、J012345671、J012345671、J012345671J012345671、J012345671J012345671、J012345671
              </view>
              <view class="reference-price">参考价:¥70.00</view>
              <view class="action-row">
                <view class="price">¥70.00</view>
                <view class="btn-group">
                  <button class="btn">删除</button>
                  <button class="btn btn-confirm" @click="openEditPop">编辑</button>
                </view>
              </view>
            </view>
          </view>
        </view>

        <view class="bottom-summary">
          <view class="summary-title ver-mid">
            <view>识别数量:118张</view>
            <view>出售总价</view>
          </view>
          <view class="summary-value ver-mid">
            <view class="label">参考总价:¥2380.00</view>
            <view class="value">¥1680.00</view>
          </view>
        </view>
      </view>

      <view class="section-card">
        <view class="title-h1">价格/库存/等备份</view>
        <view class="cell-row">
          <view class="label">价格模式</view>
          <view class="value">
            <view class="radio-box">
              <view class="radio-cell active">一口价</view>
            </view>
          </view>
        </view>

        <view class="cell-row">
          <view class="label">交易方式</view>
          <view class="value">
            <view class="radio-box">
              <view class="radio-cell" :class="formData.dealType === 1 && 'active'" @click="formData.dealType=1">担保交易</view>
              <view class="radio-cell" :class="formData.dealType === 2 && 'active'" @click="formData.dealType=2">非担保交易 <text class="tip">!慎选</text></view>
            </view>
          </view>
        </view>

        <view class="cell-row-spe">
          <view class="label">交易保证金 <text class="help-info"><uni-icons custom-prefix="custom-icon" color="#5C97E0"
                type="help" size="22"></uni-icons>保证金说明</text></view>
          <view class="value">
            <view class="radio-box">
              <view class="radio-cell" v-for="item in dealBondList" :class="(item.value === formData.dealBondType) && 'active'" @click="checkChange('dealBondType', item.value)">{{ item.name }}</view>
            </view>
          </view>
        </view>
		<block v-if="formData.dealBondType == 1">
        <view class="progress-box">
          <view class="progress-value">
            <view class="zero">0</view>
            <view v-for="item in progressList" class="cell"><text class="txt">{{ item }}%</text></view>
          </view>
          <view class="progress-bar">
            <!-- style="width:25%;" -->
            <view class="bar-active" style="width: 25%;"><text class="bar-dot"></text></view>
          </view>
        </view>
        <view class="total-row">保证金总金额<text class="orange">0</text>元<text class="tip">(总价金额*保证金档数)</text></view>
        <view><label class="check-box" :class="formData.agreeRules && 'active'" @click="formData.agreeRules = !formData.agreeRules"><text class="check-icon"></text>同意保证金规则</label></view>
        </block>
	  </view>

      <view class="section-card" style="padding-bottom: 4rpx;">
        <view class="title-h1" style="margin-bottom: 0;">发货详情</view>

        <view class="fh-item">
          <view class="left">当前货物状态<text class="goods-state">现货</text></view>
          <view class="right"><text class="help-info"><uni-icons custom-prefix="custom-icon" color="#5C97E0" type="help"
                size="22"></uni-icons>发货说明</text></view>
        </view>
        <view class="fh-item">
          <view class="left">发货地区</view>
          <view class="right">
            <view class="select-btn">选择发货地区<uni-icons color="#C2C2C2" custom-prefix="custom-icon" type="right"
                size="18"></uni-icons></view>
          </view>
        </view>
        <view class="fh-item">
          <view class="left">发货方式</view>
          <view class="right">包邮</view>
        </view>
      </view>
      <view class="section-card" style="padding-bottom: 4rpx;">
        <view class="title-h1" style="margin-bottom: 0;">添加描述详情<text class="no-need">(选填)</text></view>
        <uni-easyinput class="spe-textare" type="textarea" v-model="formData.goodsDesc"
          placeholder="填写纪念钞的详细信息，更利于后期成交(100字以内)" />
        <custom-upload-image ref="uploadImg" :MAX_COUNT="4" />
      </view>

      <view class="section-card" style="padding-bottom: 4rpx;">
        <view class="title-h1">其他</view>
        <view class="date-info">有效期 2 <text class="hour-cell">小时</text> 1 <text class="day-cell">天</text></view>
        <view class="time-row">
          <view class="label">时间<text class="tip">(最长3个月)</text></view>
          <view class="value">12小时<uni-icons color="#C2C2C2" custom-prefix="custom-icon" type="right"
              size="18"></uni-icons></view>
        </view>
      </view>

      <view class="agreement-row"><label class="check-box" :class="formData.agreeDeal && 'active'" @click="formData.agreeDeal = !formData.agreeDeal "><text class="check-icon"></text>同意<text>《艺品品双方买卖协议》</text></label></view>
	
      <button class="subimt-btn" @click="submitHandle">发布</button>
	  {{ formData }}
    </view>
	
	<Edit ref="editDom"></Edit>
  </view>
</template>

<script setup>
import { ref } from 'vue'
import Edit from './components/Edit.vue'
const dealBondList = ref([{name: '需要保证金', value: 1 }, {name: '不需要保证金 ', value: 2 }])
const progressList = ref([5, 10, 15, 20])
const uploadImg = ref(null)
const formData = ref({
	dealType: 1, //交易方式
	dealBondType: 1, //交易保证金
	goodsDesc: '', //描述
	agreeRules: true, //同意保证金
	agreeDeal: true, //同意买卖协议
})


const checkChange = (props, value) => {
	formData.value[props] = value
}

//编辑
const editDom = ref(null)
const openEditPop = () => {
	editDom.value.openPop()
}

const submitHandle = () => {
  console.log(uploadImg.value._tempFiles)
  console.log(formData.value)
}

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

    .value {}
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
  }

  .progress-box {
    margin-bottom: 30rpx;

    .progress-value {
      margin-bottom: 4rpx;
      display: flex;

      .zero {
        font-weight: 400;
        font-size: 24rpx;
        color: #ABABAB;
        padding-left: 10rpx;
      }

      .cell {
        flex: 1;
        box-sizing: border-box;
        text-align: right;

        .txt {
          display: inline-block;
          font-weight: 400;
          font-size: 24rpx;
          color: #ABABAB;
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
      margin-right: 28rpx;
	  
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
  }

  .menu-item {
    width: 50% !important;
    text-align: center;
  }

  .bottom-summary {
    background: #FFFBF5;
    border-radius: 0rpx 0rpx 12rpx 12rpx;
    padding: 24rpx;
    margin: 0 -28rpx -28rpx;
    border-top: 2rpx solid #ffe5cd;
    position: relative;

    &:before {
      content: '';
      position: absolute;
      left: -7rpx;
      top: -10rpx;
      width: 0;
      height: 0;
      border-color: transparent #ffbb67 transparent transparent;
      border-style: solid;
      border-width: 10rpx 8rpx 0 0;
    }

    &:after {
      content: '';
      position: absolute;
      right: -6rpx;
      top: -10rpx;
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
    margin: 0 28rpx;
    display: block;
    letter-spacing: 3rpx;
    margin: 45rpx 0 60rpx;

    &:after {
      display: none;
    }

    &:active {
      opacity: 0.9;
    }
  }
}

.view-body {
  flex: 1;
  padding: 20rpx 28rpx;
  overflow-y: scroll;
  -webkit-overflow-scrolling: touch;
}

.section-card {
  background: #FFFFFF;
  border-radius: 12rpx;
  padding: 26rpx;
  margin-bottom: 20rpx;

  .pack-cell {
    margin-bottom: 44rpx;

    &:last-child {
      margin-bottom: 14rpx;
    }
  }

  .collection-name {
    color: #ABABAB;
  }

  .title-h1 {
    font-weight: 600;
    font-size: 28rpx;
    color: #2C2E3A;
    margin-bottom: 24rpx;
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
        max-width: 70rpx;
        max-height: 100%;
        margin: 0 auto;
      }
    }

    .right-info {
      flex: 1;

      .title {
        font-weight: 500;
        font-size: 30rpx;
        color: #2C2E3A;
        margin-bottom: 12rpx;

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
</style>
