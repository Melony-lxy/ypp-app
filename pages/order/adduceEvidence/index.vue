<!-- 举证 -->
<template>
  <view class="container">
	<custom-nav-bar>
		<view class="spe-navi ver-mid">
			<text class="title">举证</text>
			<navigator class="link" url="/pages/information/withdrawaRecord/index">历史举证</navigator>
		</view>
	</custom-nav-bar>
    <!-- view-body -->
    <view class="view-body">
		<view class="card-section">
			<view class="header-title">添加举证描述</view>
			<uni-forms :modelValue="formData" ref="formDom" :rules="rules">
			  <uni-forms-item name="reasonDesc" label="" required>
			    <uni-easyinput type="textarea" v-model="formData.reasonDesc" placeholder="请输入更详细的举证原因" />
			  </uni-forms-item>
			
			  <view class="header-title">添加照片/视频<text class="tip"></text></view>
			  <!-- 图片上传 -->
			  <custom-upload-image ref="uploadImg" :MAX_COUNT="4" />
			</uni-forms>
		</view>
		<button class="subimt-btn" @tap="submitHandle">确定发送</button>
    </view>
  </view>
</template>
<script setup>
import { computed, ref, reactive } from "vue"
const popup = ref(null)
const formDom = ref(null)
const formData = reactive({
  reasonDesc: ''
})

//校验
const rules = ref({
  reasonDesc: {
    rules: [
      {
        required: true,
        errorMessage: '请输入您的退货原因',
      }
    ]
  }
})

const submitHandle = () => {
  formDom.value.validate().then(res => {
    console.log(res)
  })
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
  
  .spe-navi {
  	 width: 100%;
  	 
  	 .title { flex: 1;}
  	 .link {
  		 position: absolute;
  		 right: 28rpx;
  		 color: #2C2E3A;
  		 display: inline-block;
  		 font-size: 30rpx;
  		 
  		 &.navigator-hover {  background: none;}
  	 }
  }
}


.view-body {
  flex: 1;
  padding: 20rpx 28rpx;
  overflow-y: scroll;
   -webkit-overflow-scrolling: touch;

  .card-section {
    background: #fff;
    border-radius: 12rpx;
    padding: 24rpx 20rpx;
    margin-bottom: 20rpx;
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
	margin-top: 50rpx;
  
    &:after {
      display: none;
    }
  
    &:active {
      opacity: 0.9;
    }
  }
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
  
    .uni-forms-item__label {
      display: none;
    }
  }
</style>
