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
				chart.setOption(this.icoption)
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