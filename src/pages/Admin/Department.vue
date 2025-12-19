<template>
    <div class="container p-4">
        <div class="flex items-center justify-between">
            <h1 class="text-2xl font-semibold">Department</h1>
            <span class="badge">จัดการแผนก</span>
        </div>
        <div class="mt-3">
            <div class="card card-pad">
                <div class="flex items-center justify-between">
                    <h1 class="text-xl font-semibold">จัดการแผนก</h1>
                    <button type="button" class="btn-primary w-40 bg-blue-500 hover:bg-blue-400" @click="addDepart">+
                        เพิ่มแผนก</button>
                </div>
                <div class="relatve overflow-x-auto rounded-lg mt-2">
                    <table class="text-sm text-left w-full">
                        <thead class="bg-gray-300">
                            <tr>
                                <th class="px-6 py-3">#ลำดับ</th>
                                <th class="px-6 py-3">แผนก</th>
                                <th class="px-6 py-3">จัดการ</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr class="bg-white border-b hover:bg-slate-50 transition">
                                <td class="px-6 py-3">1</td>
                                <td class="px-6 py-3">Electronics</td>
                                <td class="px-6 py-3">
                                    <router-link to="/admin/usermanager" class="btn-primary">
                                        Edit
                                    </router-link>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>

        <div v-if="showModal" class="flex items-center justify-center fixed z-50 inset-0">
            <div class="bg-black/40 inset-0 absolute"></div>
            <div class="card card-pad w-[500px] z-10">
                <div class="flex items-center justify-between">
                    <h1 class="text-xl">เพิ่มแผนก</h1>
                    <button type="submit" class="btn-primary w-10" @click="closeModal">X</button>
                </div>
                <form action="">
                    <div class="mt-2">
                        <label for="" class="block text-gray-700 text-xs mb-1">ชื่อแผนก</label>
                        <input type="text" class="input" placeholder="electronics" required>
                    </div>
                    <div class="mt-3 flex items-center justify-end">
                        <button type="submit" class="btn-primary w-20">ยืนยัน</button>
                        <button type="submit" class="btn-primary bg-gray-400 hover:bg-gray-300 w-20 mx-2"
                            @click="closeModal">ยกเลืก</button>
                    </div>
                </form>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const showModal = ref(false);

function addDepart() {
    showModal.value = true;
}

function closeModal() {
    showModal.value = false;
}

</script>