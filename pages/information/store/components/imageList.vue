<template>
  <view>
	  <view class="image-container">
	    <view v-for="colNum in state.columnNum" :key="`item-${colNum.id}`" class="columnItem">
		 <purchaseItem 
		 v-for="(item, i) in state.columnData[colNum]"
		 :key="`str${item.id}`"
		 :item="item"
		 :pageFrom="pageFrom"
		 @load="imageLoad"
		 v-if="type==2" />
		 
	     <child-item
		    v-else
	        v-for="(item, i) in state.columnData[colNum]"
	        :key="`str${item.id}`"
	        :item="item"
			:pageFrom="pageFrom"
	        @load="imageLoad"
	      />
	    </view>
	  </view>
	  <!-- <view v-if="!loading && !state.totalList.length" class="loading">暂无数据</view> -->
  </view>
</template>
<script setup>
  import { onLoad } from '@dcloudio/uni-app'
  import { data } from './data.js'
  import { ref, reactive, getCurrentInstance, watchEffect, watch } from 'vue'
  import { myPublishList } from '@/api/information/publish.js'
  import childItem from './child-item.vue'
  import purchaseItem from './purchaseItem.vue'
  
  const { proxy } = getCurrentInstance()
  const emit = defineEmits(['getData'])
  const noMoreData = ref(false)
  const loading = ref(true)
  const props = defineProps({
	  currentPageNo: {
		 type: Number,
         default: 0
	  },
	  dataList: {
		type: Array,
		default: function() {
			return []
		}
	  },
	  show: {
		type: Boolean,
		default: true
	  },
	  pageFrom: { 
		type: String,
		default: ''  
	  },
	  // 1:出售 2:求购
	  type: {
		type: Number,
		default: 1   
	  }
  })
  const state = reactive({
    columnNum: 2,
    minHeightColNum: 1,
    columnData: {},
    totalList: [],
    pages: {
      page: 1,
      pageSize: 10,
    }
  })
  onLoad(() => {
    setDefaultData()
	loading.value = true
    // getData()
  })
  
  const navigateBackHandle = () => {
	  uni.navigateBack({
	  	delta: 1,
	  	animationType: 'pop-out',
	  	animationDuration: 200
	  });
  }


  /** @图片加载成功 **/
  function imageLoad() {
    getMinHeightColumnNum().then(() => loadNextItem())
  }

  /** @加载下一个元素 **/
  function loadNextItem() {
	loading.value = false
    const totalLength = Object.values(state.columnData).flat().length
    if (totalLength == state.totalList.length) return
    state.columnData[state.minHeightColNum].push(state.totalList[totalLength])
  }

  /** @获取最小列数 **/
  async function getMinHeightColumnNum() {
    let minHeight = Infinity // 初始化为无限大
    return new Promise((resolve) => {
      $('.columnItem', proxy).then((columItems) => {
        columItems.forEach((item, index) => {
          if (item.height < minHeight) {
            minHeight = item.height
            state.minHeightColNum = index + 1
          }
        })
        resolve()
      })
    })
  }

  /** @设置默认数据 **/
  function setDefaultData() {
	state.minHeightColNum = 1 //不加下拉刷新会错位
    state.totalList = []
    Array(state.columnNum)
      .fill(null)
      .map((item, i) => {
        state.columnData[i + 1] = []
      })
  }

  function $(selecter, proxy) {
    return new Promise((resolve) => {
      uni
        .createSelectorQuery()
        .in(proxy)
        .selectAll(selecter)
        .boundingClientRect()
        .exec((res) => {
          resolve(res[0])
        })
    })
  }
  watch([() => props.dataList], (newValue, oldValue) => {
	if(props.currentPageNo == 0) {
		loading.value = true
		setDefaultData()
	}
	state.totalList = props.dataList
    setTimeout(() =>{
	  loadNextItem()
	},50)
  },{
	  deep: true
  })
  
 //  watchEffect(() => {
	// if(props.currentPageNo == 0) setDefaultData()
 //  })
  
  defineExpose({ state, loadNextItem, setDefaultData, noMoreData })
</script>
<style scoped lang="scss">

  .image-container {
    display: flex;
    padding: 20rpx;
    .columnItem {
      width: 50%;
      height: fit-content;
      & + .columnItem {
        margin-left: 20rpx;
      }
    }
  }
  .loading {
    padding: 20rpx;
    text-align: center;
    font-size: 28rpx;
    color: #aaa;
  }
  .empty-cell {
	height: 448rpx;  
  }
</style>
