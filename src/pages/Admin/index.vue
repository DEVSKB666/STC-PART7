<template>
    <div class="text-gray-800">
        <Navbar/>
        <div class="flex">
            <Sidebar/>
            <div class="flex-1 mt-16">
                <main>
                    <router-view></router-view>
                </main>
            </div>
        </div>
    </div>
</template>

<script setup>
import Navbar from '../../components/Navbar.vue';
import Sidebar from '../../components/Sidebar.vue';
</script>