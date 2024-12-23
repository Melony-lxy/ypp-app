<template>
  <view class="chooseImage">
	<view class="upload-btn" v-if="IS_SHOW_UPLOAD" @click="chooseImageEvent">
	   <image src="/static/images/order/upload-img-icon.png"></image>
	</view>
    <!-- 图片 -->
    <block v-for="(image, index) in imageList" :key="index">
      <view class="image-item">
        <uni-icons custom-prefix="custom-icon" @tap="deleteImage(index)" color="#fff" type="closeempty"
          size="10"></uni-icons>
        <image class="uni-uploader__img" :src="image" @tap="previewImage" :data-src="image"></image>
      </view>
    </block>

  </view>
</template>

<script setup>
import { ref, watchEffect } from 'vue'
const props = defineProps({
  uploadUrl: {
    type: String,
    default: "",
  },
  MAX_COUNT: {
    type: Number,
    default: 5,
  }
})
const imageList = ref([])
const _tempFiles = ref([])
const logisticsValue = ref()
const IS_SHOW_UPLOAD = ref(true)
const MAX_COUNT = props.MAX_COUNT  //最多上传n张图片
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
	  if(imageList.value.length >=  MAX_COUNT) IS_SHOW_UPLOAD.value = false
    }
  })
}
//删除
const deleteImage =(index) => {
	imageList.value.splice(index, 1)
	_tempFiles.value.splice(index, 1)
}

watchEffect(() => {
  if (imageList.value.length < MAX_COUNT) {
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
	//  url: props.apiUrl,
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

defineExpose({ _tempFiles })
</script>
<style scoped lang="scss">
.chooseImage {
  overflow: hidden;
  padding-top: 20rpx;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10rpx;
  padding: 10rpx 0;

  .upload-btn,
  .image-item {
    width: 134rpx;
    height: 134rpx;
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
</style>
