<template>
	<div>
		这里是vue的layout<span @click="i++">{{ i }}</span>
		<div v-if="code">页面数据错误：{{ code }}</div>
		<sf-route v-else />
	</div>
</template>
<script setup lang="ts">
import { getUA } from "@thestarweb/star-framework-app-web";
import { useRequest, useRoute } from "@thestarweb/star-framework-app-web-vue";
import { onMounted, onUnmounted, ref, watch } from "vue";
const { code } = defineProps<{ code?: number }>();
// const r =useRoute();
// watch(r,()=>{
//     console.log(r);
// })
// console.log(r)
const request = useRequest();
const i = ref(0);
let t: () => void;
onMounted(() => {
	t = request.registerErrorHandle((e) => {
		console.log('请求发生了异常', e);
	});
});
console.log(111, getUA());
onUnmounted(() => {
	t();
});
</script>
