<script setup>
import CreateTodo from '@/components/CreateTodo.vue';
import GetTodo from '@/components/GetTodo.vue';


</script>
<template>
    <div class="flex flex-col w-2xl border-2 border-slate-100 bg-white/10 m-auto items-center justify-center py-6 rounded-2xl  shadow-xl/30 shadow-gray-700 backdrop:blur-3xl">
        <h2 class="text-3xl mb-3 font-bold font">Todo List</h2>
        <CreateTodo/>
        <GetTodo/>

    </div>
</template>