<!-- 我要发货 -->
<template>
  <view class="container deliver-goods-page">
    <custom-nav-bar>我要发货</custom-nav-bar>

    <view class="view-body">
      <!-- card-section start -->
      <view class="card-section">
        <view class="pro-info">商品名称：2024年贺岁纪念钞</view>

        <view class="selected-info">
          <view class="selected-title">已选冠号(共8张)</view>
          <view class="selected-main">
            J012345608、J012345608、J012345608
            J012345608、J012345608、J012345608
          </view>
        </view>
      </view>
      <!-- card-section END -->
      <!-- card-section start -->
      <view class="card-section">
        <view class="addressee-panel">
          <text class="icon-left">收</text>
          <view class="addressee-info">
            <view class="title-h2">收件人信息</view>
            <view class="user-row">
				<text class="nick">用户昵称</text>
				<text class="tel">18320098989</text>
			</view>
            <view class="address-row">上海 上海市 黄浦区 五里桥街道 龙华东</view>
          </view>
        </view>

        <view class="logistics-info">
          <view class="title-h2">物流信息</view>
          <input class="input-field" v-model="logisticsValue" placeholder="请填写快递单号" />
          <view class="title-h2">上传照片 <text class="tip-upload">*最多上传5张图片</text></view>
		  <view class="chooseImage">
			    <!-- 图片 -->
			  <block v-for="(image,index) in imageList" :key="index">
			       <view class="image-item">
			           <uni-icons custom-prefix="custom-icon" @tap="deleteImage(index)" color="#fff" type="closeempty" size="10"></uni-icons>
			           <image class="uni-uploader__img" :src="image" @tap="previewImage" :data-src="image"></image>
			       </view>
			   </block>
				
			  <view class="upload-btn" v-if="IS_SHOW_UPLOAD" @tap="chooseImageEvent">
				  <image src="../../../static/images/order/upload-img-icon.png"></image>
			  </view>
		  </view>
        </view>
      </view>
      <!-- card-section END -->
    </view>
	
	<view class="fixed-bottom" @touchmove.prevent>
	  <view class="inner-section">
	    <button class="contact-btn" open-type="contact">
	      <image src="../../../static/images/order/contact.png"></image>联系
	    </button>
	    <view class="btn-group" @tap="submitHandle">
	      <button class="btn btn-confirm">确定</button>
	    </view>
	  </view>
	</view>
  </view>
</template>
<script setup>
import { ref, watchEffect } from 'vue'
const imageList = ref([])
const _tempFiles = ref([])
const logisticsValue = ref()
const IS_SHOW_UPLOAD = ref(true)
const MAX_COUNT = 5 //最多上传5张图片
// 上传图片
const chooseImageEvent = () => {
  uni.chooseImage({
    count: 5, //默认9
    sizeType: ['original', 'compressed'], //可以指定是原图还是压缩图，默认二者都有
    sourceType: ['album', 'camera'], //从相册选择
    success: (res) => {
	  console.log(res)
	  const { tempFiles, tempFilePaths } = res
	  /**
	   * tempFiles: 图片的本地文件列表，每一项是一个 File 对象
	   * tempFilePaths: 图片的本地文件路径列表
      */
	  imageList.value = imageList.value.concat(tempFilePaths)
	  _tempFiles.value.push(tempFiles)
	  if(imageList.value.length >= MAX_COUNT) IS_SHOW_UPLOAD.value = false
    }
  })
}
//删除
const deleteImage =(index) => {
	imageList.value.splice(index, 1)
}

watchEffect(() => {
  if (imageList.value.length < 5) {
    IS_SHOW_UPLOAD.value = true
  }
})

//预览
const previewImage = (e) => {
  console.log(e)
  const currentImg = e.target.dataset.src
  uni.previewImage({
  	current: currentImg,
  	urls: imageList.value
  })
}

// 提交
const submitHandle =() => {
	console
	console.log(_tempFiles)
	// const uploadTask = uni.uploadFile({
	//  url : '',
	//  filePath: tempFilePaths[0],
	//  name: 'file',
	//  header:{
	//    "Authorization": userinfo.token
	//  },
	//  formData: {
	//   'user': 'test'
	//  },
	//  success: function (uploadFileRes) {
	//   console.log(uploadFileRes.data)
	//   console.log(JSON.parse(uploadFileRes.data) )
	//   uni.showToast({
	//     title:"上传成功",
	//     icon:"success"
	//   })
	//  }
	// })
}
</script>
<style scoped lang="scss">
@import "@/static/scss/orderCommon.scss";

.container {
  width: 750rpx;
  height: 100vh;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: #f8f8f8;
}

.deliver-goods-page {
  .view-body {
    flex: 1;
    padding: 20rpx 28rpx;
    overflow-y: scroll;
    // -webkit-overflow-scrolling: touch;
    background: #f8f8f8;
  }

  .card-section {
    background: #fff;
    border-radius: 12rpx;
    padding: 20rpx;
    position: relative;
    margin-bottom: 20rpx;

    .pro-info {
      font-size: 28rpx;
      margin-bottom: 20rpx;
    }

    .addressee-panel {
      display: flex;
      justify-content: space-between;
      position: relative;
      margin-bottom: 30rpx;

      &:after {
        content: "";
        position: absolute;
        left: 18rpx;
        width: 2rpx;
        top: 0;
        height: 100%;
        border-left: 1px dashed #ffc100;
      }

      .icon-left {
        width: 40rpx;
        height: 60rpx;
        background: url(../../../static/images/order/step_bg.png) no-repeat;
        background-size: 100% auto;
        text-align: center;
        color: #fff;
        font-size: 24rpx;
        padding-top: 6rpx;
        position: relative;
        z-index: 100;
      }

      .addressee-info {
        flex: 1;
        margin-left: 12rpx;

        .user-row {
          color: #2c2e3a;
          font-size: 28rpx;
          margin-bottom: 10rpx;

          .nick {
            font-weight: 600;
            margin-right: 20rpx;
          }

          .tel {
            color: #2c2e3a;
          }
        }

        .address-row {
          color: #656565;
        }
      }
    }

    .logistics-info {
      ::v-deep {
        .input-field {
          height: 66rpx;
          margin-bottom: 20rpx;
        }

        .uni-input-input {
          background: #f8f8f8;
          border-radius: 10rpx;
          padding: 0 12rpx;
          border: 1rpx solid #dfe0e3;
          width: calc(100% - 28rpx);

          &:focus {
            border: 1px solid #2979ff;
          }
        }
      }

      .chooseImage {
        overflow: hidden;
        padding-top: 20rpx;
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 10rpx;
        padding: 10rpx;

        .upload-btn,
        .image-item {
          width: 144rpx;
          height: 144rpx;
          position: relative;
          background: #fafafa;
          border-radius: 16rpx;

          .uni-icons {
            position: absolute;
            right: -6rpx;
            top: -6rpx;
            z-index: 20;
            background: rgba(0, 0, 0, 0.85);
            border-radius: 50%;
            padding: 8rpx;
          }

          image {
            width: 100%;
            height: 100%;
            border-radius: 16rpx;
          }
        }
      }
    }

    .title-h2 {
      font-weight: 600;
      font-size: 28rpx;
      color: #2c2e3a;
      margin-bottom: 12rpx;
      line-height: 50rpx;

      .tip-upload {
        font-size: 24rpx;
        color: #ababab;
        font-weight: 400;
      }
    }
  }
}
</style>

