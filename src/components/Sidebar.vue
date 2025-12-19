<template>
    <aside class="sidebar border-r border-gray-200">
        <div class="flex flex-col h-full">
            <div class="pt-14">
                <div class="bg-gray-900 p-2 text-white rounded-2xl flex items-center justify-center">
                    <span>ยินดีต้อนรับ: </span>
                    <p class="bg-red-500 mx-2 p-1 rounded-lg">Admin</p>
                </div>
            </div>

            <nav class="space-y-1 mt-2">
                <router-link v-for="link in links" :key="link.name" :to="link.to"
                    class="text-black block px-3 py-2 rounded-lg hover:bg-gray-200">
                    {{ link.name }}
                </router-link>
            </nav>
        </div>
    </aside>
</template>


<script setup>
import { computed } from 'vue';

const props = defineProps({
    role: { type: String, default: 'department' }
});

const roleMenus = {
    admin: [
        { name: 'หน้าหลัก', to: '/admin' },
        { name: 'ส่งเอกสาร', to: '/admin/document' },
        { name: 'จัดการผู้ใช้งาน', to: '/admin/usermanager' },
        { name: 'แก้ไขข้อมูลส่วนตัว', to: '/admin/profile' },
        { name: 'แผนก', to: '/admin/department' }
    ],
    user: [
        { name: 'หน้าหลัก', to: '/user' },
        { name: 'ส่งเอกสาร', to: '/user/document' },
        { name: 'แก้ไขข้อมูลส่วนตัว', to: '/user/profile' },
    ],
    department: [
        { name: 'หน้าหลัก', to: '/department' },
        { name: 'ส่งเอกสาร', to: '/department/document' },
        { name: 'จัดการผู้ใช้งาน', to: '/department/usermanager' },
        { name: 'แก้ไขข้อมูลส่วนตัว', to: '/admin/profile' },
    ],
};

const links = computed(() => roleMenus[props.role] || []);

</script>