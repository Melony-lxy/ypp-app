<!-- 订单详情中已选冠号列表 -->
<template>
  <view class="select-gh-box">
    <view class="select-header"><text>已选冠号</text><text>参考价格</text></view>
   <view class="select-wrap">
     <view class="item-row" v-for="(item, i) in data" :key="`m-${i}`">
        <view class="info-row">
          <text class="number" style="white-space: pre-line;">{{ getPublishPackageItemDTOList(item.crownType, item.numDetails) }}</text>
          <text class="price">¥{{ item.referencePrice }}</text>
        </view>
        <view class="mark-row">
          <text class="mark">{{ item.productConditionName }}</text><text class="mark">{{ item.productRateName }}</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, reactive } from "vue"
import { getPublishPackageItemDTOList } from '@/utils/common.js'
const props = defineProps({
	data: {
		type: Array,
		default: function() {
			return []
		}
	}
})
</script>

<style scoped lang="scss">
.select-gh-box {
  .select-header {
    display: flex;
    justify-content: space-between;
    font-size: 26rpx;
    color: #ababab;
    margin-bottom: 12rpx;
  }

  .select-wrap {
    background: #fffdf7;
    border-radius: 12rpx;
    padding: 0 20rpx;
    margin-bottom: 12rpx;

    .item-row {
      padding: 24rpx 0;
      border-bottom: 1rpx solid #d8d8d8;

      &:last-child {
        border: none;
      }

      .info-row {
        display: flex;
        justify-content: space-between;
        align-items: center;
        font-size: 28rpx;
        line-height: 28rpx;
        color: #2c2e3a;
        margin-bottom: 12rpx;

        .number {
          font-weight: 600;
        }

        .price {
          font-weight: 400;
        }
      }

      .mark {
        background: #fdf1de;
        border-radius: 16rpx;
        display: inline-block;
        color: #bf7d2b;
        font-size: 22rpx;
        padding: 4rpx 14rpx;
        margin-right: 10rpx;
      }
    }
  }
}
</style>