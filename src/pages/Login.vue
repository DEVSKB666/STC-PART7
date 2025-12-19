<template>
    <div class="min-h-screen flex items-center justify-center">
        <div class="card card-pad w-125">
            <div class="flex">
                <span class="rounded-lg w-8 h-8 bg-yellow-500 flex items-center justify-center">S</span>
                <h1 class="mx-2 mb-2 text-2xl font-semibold">เข้าสู่ระบบ</h1>
            </div>
            <form action="">
                <div class="mb-2">
                    <label for="" class="block text-gray-700 text-xs mb-1">Username</label>
                    <input type="text" class="input">
                </div>
                <div class="mb-2">
                    <label for="" class="block text-gray-700 text-xs mb-1">Password</label>
                    <input type="password" class="input">
                </div>
                <div class="flex items-center justify-center">
                    <button type="submit" class="btn-primary">เข้าสู่ระบบ</button>
                </div>
            </form>
        </div>
    </div>
</template>

<script setup>
import axios from 'axios';
import { reactive } from 'vue';
import router from '../router';

const form = reactive({ username: '', password: '', });

async function submitForm() {
    try {
        const res = await axios.post("/api/auth/login",
            {
                username: form.username,
                password: form.password,
            }
        );
    if (res.status = 200) {
        localStorage.setItem("role", res.data.user.role)
        switch (res.data.user.role) {
            case "Admin":
                router.push('/admin')
                break;
            case "User":
                router.push('/user')
                break;
            case "Department":
                router.push('/department')
                break;
        
            default:
                break;
        }
    } else {
        router.push('/login')
    }
    } catch (e) {

    }
}
</script>