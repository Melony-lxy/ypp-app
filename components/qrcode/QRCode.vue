<template>
  <view>
    <image :src="qrCodeUrl" :style="{ width: width + 'rpx', height: height + 'rpx' }" />
  </view>
</template>

<script setup>
import { ref, watch } from 'vue';
import QRCode from 'qrcode-generator';

const props = defineProps({
  url: {
    type: String,
    required: true
  },
  width: {
    type: Number,
    default: 200 // 默认宽度
  },
  height: {
    type: Number,
    default: 200 // 默认高度
  }
});

const qrCodeUrl = ref('');

// 生成二维码函数
const generateQRCode = (text) => {
  const qr = QRCode(0, 'L'); // 0: QR_CODE_VERSION, 'L': Error Correction Level
  qr.addData(text);
  qr.make();
  const qrCodeImageUrl = qr.createDataURL(4); // 4: Image size
  qrCodeUrl.value = qrCodeImageUrl;
};

// 监视 URL 变化
watch(() => props.url, (newUrl) => {
  generateQRCode(newUrl);
}, { immediate: true });
</script>
