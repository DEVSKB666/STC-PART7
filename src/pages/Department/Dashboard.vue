<template>
    <div class="container p-4">
        <div class="flex items-center justify-between">
            <h1 class="text-2xl font-semibold">Dashobard</h1>
            <span class="badge">แดชบอร์ด</span>
        </div>
        <div class="mt-4">
            <div class="grid grid-cols-3 gap-4">
                <div class="card card-pad text-center">
                    <p class="text-sm badge">ผู้ใช้งานทั้งหมด</p>
                    <p class="text-3xl font-semibold">20</p>
                </div>
                <div class="card card-pad text-center">
                    <p class="text-sm badge">แผนกทั้งหมด</p>
                    <p class="text-3xl font-semibold">20</p>
                </div>
                <div class="card card-pad text-center">
                    <p class="text-sm badge">จำนวนเอกสารทั้งหมด</p>
                    <p class="text-3xl font-semibold">20</p>
                </div>
            </div>
        </div>
        <div class="mt-3">
            <div class="card card-pad">
                <div class="flex items-start">
                    <h1 class="text-xl font-semibold">จัดการผู้ใช้งาน
                        <p class="text-sm text-gray-400">Usermanger</p>
                    </h1>
                </div>
                <div class="relatve overflow-x-auto rounded-lg mt-2">
                    <table class="text-sm text-left w-full">
                        <thead class="bg-gray-300">
                            <tr>
                                <th class="px-6 py-3">#ลำดับ</th>
                                <th class="px-6 py-3">รูป</th>
                                <th class="px-6 py-3">ชื่อผู้ใช้</th>
                                <th class="px-6 py-3">ชื่อนามสกุล</th>
                                <th class="px-6 py-3">แผนก</th>
                                <th class="px-6 py-3">จัดการ</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr class="bg-white border-b hover:bg-slate-50 transition">
                                <td class="px-6 py-3">1</td>
                                <td class="px-6 py-3">
                                    <img src="" alt="" class="w-24 h-24 rounded-full">
                                </td>
                                <td class="px-6 py-3">Admin</td>
                                <td class="px-6 py-3">Ronnachai Suwannasorn</td>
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
    </div>
</template>