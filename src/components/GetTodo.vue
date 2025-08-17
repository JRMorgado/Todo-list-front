<script setup>
import { useTodoStore } from '@/stores/ApiStore';
import { ref, watchEffect } from 'vue';
import IconCircle from './icons/IconCircle.vue';
import IconTrash from './icons/IconTrash.vue';
import CrossedCircle from './icons/iconChecked.vue';
import { useUpdateStore } from '@/stores/updateStore';

const todos = ref([])
const todoStore = useTodoStore();
const updateStore = useUpdateStore();

watchEffect(async () => {
    if (updateStore.update !== 200) return
        
   try {
        todos.value = await todoStore.getTodos();
   } catch (error) {
    console.log(error)
   } 
})

async function handleEdit(id){
    updateStore.updateValue(0)
    try {
        const res = await todoStore.editTodo(id)
        updateStore.updateValue(res);
    } catch (error) {
        console.log(error)
    }
}

async function handleDelete(id) {
    updateStore.updateValue(0)
    try {
        const res = await todoStore.deleteTodo(id);
        updateStore.updateValue(res);
    } catch (error) {
        console.log(error)
    }
}
</script>

<template>

    <template v-if="todos.length">
        <div class="flex items-center justify-between  w-lg text-2xl font-semibold px-3  bg-white/30 backdrop:blur-md rounded-full mb-4" v-for="todo of todos" :key="todo._id">
            <div class="flex items-center py-4 px-2.5 justify-between gap-3">
                <IconCircle v-if="todo.done === false" @click="handleEdit(todo._id)"/>
                <CrossedCircle v-else/>
                <p :class="{'line-through' : todo.done}">
                    {{ todo.task }}
                </p>
            </div>
            <div>
                <IconTrash class="" @click="handleDelete(todo._id)"/>
            </div>
        </div>
    </template>

    <div v-else>
        <h2>No record</h2>
    </div>


</template>