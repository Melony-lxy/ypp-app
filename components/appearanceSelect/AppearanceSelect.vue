<template>
	<view class="view-appearance">
		<view class="view-row">
			<view class="view-little-box" @click="clickBigSelect(true)">
				<image v-if="!ifQuanpin" src="/static/components/numberDiscuss/unselected.png" class="image-selected" />
				<image v-if="ifQuanpin" src="/static/components/numberDiscuss/selected.png" class="image-selected" />
				<text class="text-value">全品</text>
			</view>
		</view>
		<view class="view-row">
			<view class="view-little-box" @click="clickBigSelect(false)">
				<image v-if="ifQuanpin" src="/static/components/numberDiscuss/unselected.png" class="image-selected" />
				<image v-if="!ifQuanpin" src="/static/components/numberDiscuss/selected.png" class="image-selected" />
				<text class="text-value">其他</text>
				<text class="text-desc">（可多选）</text>
			</view>
		</view>
		<view class="view-row">
			<view class="view-little-box" v-for="(item,index) in qwList" @click="clickSelect1(index)">
				<image v-if="ifQuanpin" src="/static/components/numberDiscuss/no_can_select_quan.png"
					class="image-selected" />
				<image v-if="!ifQuanpin&&item.status==0" src="/static/components/numberDiscuss/unselected.png"
					class="image-selected" />
				<image v-if="!ifQuanpin&&item.status==1" src="/static/components/numberDiscuss/selected.png"
					class="image-selected" />
				<text class="text-value">{{item.name}}</text>
			</view>
		</view>
		<view class="view-row">
			<view class="view-little-box" v-for="(item,index) in yzList" @click="clickSelect2(index)">
				<image v-if="ifQuanpin" src="/static/components/numberDiscuss/no_can_select_quan.png"
					class="image-selected" />
				<image v-if="!ifQuanpin&&item.status==0" src="/static/components/numberDiscuss/unselected.png"
					class="image-selected" />
				<image v-if="!ifQuanpin&&item.status==1" src="/static/components/numberDiscuss/selected.png"
					class="image-selected" />
				<text class="text-value">{{item.name}}</text>
			</view>
		</view>
	</view>
</template>

<script setup>
	import {
		ref,
		watch,
		onMounted
	} from 'vue';
	import {
		onLoad
	} from "@dcloudio/uni-app";

	const props = defineProps({
		appearanceName: {
			type: String,
			default: '全品',
		}
	});
	const emit = defineEmits(['updateAppearance']);

	const ifQuanpin = ref(true);

	const appearanceName = ref('');

	const appearanceSet = ref(new Set);

	const qwList = ref([{
			name: "轻微软折",
			status: 0
		},
		{
			name: "轻微印迹",
			status: 0
		},
		{
			name: "轻微污渍",
			status: 0
		},
		{
			name: "轻微破损",
			status: 0
		}
	]);

	const yzList = ref([{
			name: "严重折痕",
			status: 0
		},
		{
			name: "严重印迹",
			status: 0
		},
		{
			name: "严重污渍",
			status: 0
		},
		{
			name: "严重破损",
			status: 0
		}
	]);

	const clickSelect1 = (index) => {
		if (ifQuanpin.value) return;
		qwList.value[index].status = 1;
		yzList.value[index].status = 0;

		appearanceSet.value.add(qwList.value[index].name);
		appearanceSet.value.delete(yzList.value[index].name);
		appearanceSet.value.delete('全品');
		
		appearanceName.value = Array.from(appearanceSet.value).join("/");
		emit('updateAppearance', appearanceName.value);
	}
	const clickSelect2 = (index) => {
		if (ifQuanpin.value) return;
		yzList.value[index].status = 1;
		qwList.value[index].status = 0;

		appearanceSet.value.add(yzList.value[index].name);
		appearanceSet.value.delete(qwList.value[index].name);
		appearanceSet.value.delete('全品');
		
		appearanceName.value = Array.from(appearanceSet.value).join("/");
		emit('updateAppearance', appearanceName.value);
	}
	const clickBigSelect = (bool) => {
		if (ifQuanpin.value == bool) return;
		ifQuanpin.value = bool;
		if (bool) {
			qwList.value.forEach(p => {
				p.status = 0;
			})
			yzList.value.forEach(p => {
				p.status = 0;
			})
			appearanceSet.value.clear();
			appearanceSet.value.add('全品');
		} else {

		}
		
		appearanceName.value = Array.from(appearanceSet.value).join("/");
		emit('updateAppearance', appearanceName.value);
	}
	onLoad(() => {
		if (props.appearanceName) {
			appearanceSet.value = new Set(props.appearanceName.split("/"));
			if (appearanceSet.value.has('全品')) {
				ifQuanpin.value = true;
			} else {
				ifQuanpin.value = false;
				qwList.value.forEach(p => {
					if (appearanceSet.value.has(p.name)) {
						p.status = 1;
					}
				})
				yzList.value.forEach(p => {
					if (appearanceSet.value.has(p.name)) {
						p.status = 1;
					}
				})
			}
			// console.log(appearanceSet.value); // Set { "x", "y", "z" }
		}
	});
</script>

<style scoped lang="scss">
	.view-appearance {
		width: 100%;
		font-family: PingFangSC, PingFang SC;
		font-weight: 400;
		font-size: 28rpx;
		color: #2C2E3A;
		line-height: 28rpx;
		display: flex;
		flex-direction: column;

		.view-row {
			height: 40rpx;
			// padding: 0rpx 20rpx;
			// border: 1rpx solid;
			margin-top: 10rpx;
			margin-bottom: 10rpx;

			display: flex;
			flex-direction: row;
			// align-items: center;

			.view-little-box {
				height: 30rpx;
				display: flex;
				flex-direction: row;
				margin-right: 10rpx;
				// align-items: center;

				.image-selected {
					width: 28rpx;
					height: 28rpx;
					margin-right: 5rpx;
				}

				.text-value {}

				.text-desc {
					color: #ABABAB;
				}
			}
		}

	}
</style>