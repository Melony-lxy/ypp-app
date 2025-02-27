<template>
  <!-- <button @click="openChat">OpenChat</button> -->
  <view>
  	<web-view :fullscreen="false" src="https://api.kuaidi100.com/tools/map/d6221a0cb34638c5cd6325e3e6c07b09_121.473667,31.230525_5"></web-view>
  </view>
</template>
<script>
  export default {
    methods: {
      openChat() {
        // 1v1 chat: conversationID = `C2C${userID}`
        // group chat: conversationID = `GROUP${groupID}`
        const conversationID = 'C2C888';
        uni.navigateTo({
          url: `/TUIKit/components/TUIChat/index?conversationID=${conversationID}`
        });
      }
    }
  }
</script>