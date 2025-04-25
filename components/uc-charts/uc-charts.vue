<template>
	<!-- #ifdef APP | H5 -->
	<view style="position: relative">
		<view :prop="option" :change:prop="echarts.updateEcharts" :id="canvasId" class="echarts" :data-option="JSON.stringify(option)"></view>
	</view>
	<!-- #endif -->
	<!-- #ifndef APP | H5 -->
	<view style="text-align: center;">非 APP、H5 环境不支持</view>
	<!-- #endif -->
</template>


<script>
	let index = 0;
	let currentPage = null
	export default {
		props: {
			option: {
				type: Object,
				default () {
					return {}
				}
			}
		},
		data() {
			// #ifdef APP
			const pages = getCurrentPages()
			if (pages[pages.length - 1] !== currentPage) {
				currentPage = pages[pages.length - 1]
				index = 0
			}
			// #endif
			return {
				canvasId: 'render_canvas_' + (index++),
			}
		},
		computed: {
			chartOption() {
				const option = this.option || {}
				option.tooltip = option.tooltip || {}
				return option
			}
		},
		methods: {
			onDataIndexChange(dataIndex) {
				// console.log('转一手dataIndex:', dataIndex);
				uni.$emit('getDataIndex', dataIndex);
			}
		}
	}
</script>

<script module="echarts" lang="renderjs">
	const charts = {};
	let index = 0;
	export default {
		data() {
			return {
				innerCanvasId: 'render_canvas_' + (index++),
				isLongPress: false, // 标志位，用于区分长按和点击
				longPressTimer: null, // 长按计时器
				isScrolling: false, // 是否正在滚动
			}
		},
		computed: {
			// #ifdef H5
			icid() {
				return this.canvasId
			},
			icoption() {
				return this.chartOption
			},
			icroot() {
				return '/'
			}
			// #endif				
			// #ifdef APP
			icid() {
				return this.innerCanvasId
			},
			icoption() {
				const canvas = document.getElementById(this.icid);
				return JSON.parse(canvas.dataset.option)
			},
			icroot() {
				return ''
			}
			// #endif
		},
		async mounted() {
			// #ifndef H5 | APP
			return
			// #endif

			if (!window.echarts) {
				await this.loadScript(this.icroot + 'static/js/echarts.min.js');
				await this.loadScript(this.icroot + 'static/js/echarts-gl.min.js');
			}
			this.initEcharts()
		},
		destroyed() {
			const chart = charts[this.icid]
			chart.dispose();
			charts[this.icid] = null
		},
		methods: {
			loadScript(src) {
				return new Promise(function(resolve, reject) {
					const s = document.createElement('script');
					let r = false;
					s.type = 'text/javascript';
					s.src = src;
					s.async = true;
					s.onerror = function(err) {
						reject(err, s);
					};
					s.onload = s.onreadystatechange = function() {
						if (!r && (!this.readyState || this.readyState == 'complete')) {
							r = true;
							resolve();
						}
					};
					const t = document.getElementsByTagName('head')[0];
					t.append(s);
				});
			},
			initEcharts() {
				const canvas = document.getElementById(this.icid);
				const chart = charts[this.icid] = window.echarts.init(canvas)

				// 默认关闭十字线，并开启滚动数据
				const optionWithTooltipAndDataZoom = {
					...this.icoption,
					tooltip: {
						...(this.icoption.tooltip || {}),
						triggerOn: 'none', // 默认关闭十字线
					},
					dataZoom: [{
						type: 'inside', // 内置型 dataZoom，用于滚动数据
						start: 90, // 初始显示范围起点
						end: 100, // 初始显示范围终点
						disabled: false, // 启用滚动
					}],
				};

				chart.setOption(optionWithTooltipAndDataZoom);


				// chart.setOption(this.icoption)
				// 监听鼠标移动事件
				chart.on('mousemove', (params) => {
					if (params && params.dataIndex !== undefined) {
						if (params.dataIndex) {
							this.$ownerInstance.callMethod('onDataIndexChange', params.dataIndex);
						}
					}
				});
				// 长按开启十字线，并关闭滚动
				// canvas.addEventListener('longpress', () => {
				// 	// 如果是长按，则忽略双击事件
				// 	if (!this.isLongPress) {
				// 		this.isLongPress = true; // 重置标志位
				// 		console.log("1111: " + JSON.stringify(1111));
				// 		chart.setOption({
				// 			tooltip: {
				// 				triggerOn: 'mousemove', // 开启十字线
				// 			},
				// 			dataZoom: [{
				// 				type: 'inside',
				// 				disabled: true, // 禁用滚动
				// 			}],
				// 		});
				// 	} else {
				// 		this.isLongPress = false; // 重置标志位
				// 		console.log("222: " + JSON.stringify(222));
				// 		chart.setOption({
				// 			tooltip: {
				// 				triggerOn: 'none', // 开启十字线
				// 			},
				// 			dataZoom: [{
				// 				type: 'inside',
				// 				disabled: false, // 禁用滚动
				// 			}],
				// 		});
				// 	}
				// });


				// 手动实现长按检测
				canvas.addEventListener('touchstart', (event) => {
					console.log('进来开始。。。。。。。。。。。');
					// 初始化状态
					// this.isScrolling = false;

					// 设置长按计时器
					this.longPressTimer = setTimeout(() => {
						if (!this.isScrolling) {
							console.log("长按触发");

							// 如果是长按，则忽略双击事件
							if (!this.isLongPress) {
								this.isLongPress = true; // 重置标志位
								console.log("1111: " + JSON.stringify(1111));
								chart.setOption({
									tooltip: {
										triggerOn: 'mousemove', // 开启十字线
									},
									dataZoom: [{
										type: 'inside',
										disabled: true, // 禁用滚动
									}],
								});
							} else {
								this.isLongPress = false; // 重置标志位
								console.log("222: " + JSON.stringify(222));
								chart.setOption({
									tooltip: {
										triggerOn: 'none', // 开启十字线
									},
									dataZoom: [{
										type: 'inside',
										disabled: false, // 禁用滚动
									}],
								});
							}


						}
					}, 1000); // 长按时间为 500 毫秒
				});

				// 检测滚动手势
				canvas.addEventListener('touchmove', () => {
					console.log('进来移动。。。。。。。。。。。');
					this.isScrolling = true; // 标记为滚动
					clearTimeout(this.longPressTimer); // 取消长按计时器
				});
				// 触摸结束时清理计时器
				canvas.addEventListener('touchend', () => {
					console.log('进来结束。。。。。。。。。。。');
					this.isScrolling = false;
					clearTimeout(this.longPressTimer); // 清理计时器
				});


			},
			updateEcharts(newValue, oldValue, ownerInstance, instance) {
				const chart = charts[this.icid]
				if (chart) {
					chart.clear();
					chart.setOption(newValue)
				}
			}
		}
	}
</script>

<style>
	.echarts {
		width: 100%;
		height: 100%;
	}

	.custom-tooltips {
		position: absolute;
		background-color: rgba(0, 0, 0, 0.8);
		padding: 20rpx;
	}
</style>