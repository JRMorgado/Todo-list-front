<script setup>
import { ref } from 'vue';
import { useTodoStore } from '@/stores/ApiStore';
import { useUpdateStore } from '@/stores/updateStore';

const taskInput = ref('');
const todoStore = useTodoStore();
const updateStore = useUpdateStore();

async function handleAdd() {
    try {
        updateStore.updateValue(0);
        const res = await todoStore.createTodo(taskInput.value);
        updateStore.updateValue(res.status);
        taskInput.value = ''
        // console.log(res.status)
    } catch (error) {
        console.log(error)
    }
}
</script>
<template>
    <div class="mb-4 w-lg flex">
        <input class="p-2.5 w-full transition-colors duration-200 ease-in-out focus:outline-0 focus:bg-slate-300 bg-slate-200 border-2 border-sky-400 text-2xl rounded-tl-2xl rounded-bl-2xl" v-model="taskInput" type="text" placeholder="Enter Task">
        <button class="py-2.5 px-4 bg-sky-400 text-2xl font-semibold rounded-tr-2xl rounded-br-2xl cursor-pointer transition-colors duration-500 ease-in-out hover:bg-sky-500 h" type="button" @click="handleAdd">Add</button>
    </div>
</template>