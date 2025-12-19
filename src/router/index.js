import { createRouter, createWebHistory } from "vue-router";

import Login from "../pages/Login.vue";

// ADMIN
import Admin_index from "../pages/Admin/index.vue";
import Admin_Dashboard from "../pages/Admin/Dashboard.vue";
import Admin_Document from "../pages/Admin/Document.vue";
import Admin_Usermanager from "../pages/Admin/Usermanager.vue";
import Admin_Profile from "../pages/Admin/Profile.vue";
import Admin_Department from "../pages/Admin/Department.vue";

// USER
import User_index from "../pages/User/index.vue";
import User_Dashboard from "../pages/User/Dashboard.vue";
import User_Document from "../pages/User/Document.vue";
import User_Profile from "../pages/User/Profile.vue";

// DEPARTMENT
import Depart_index from "../pages/Department/index.vue";
import Depart_Dashboard from "../pages/Department/Dashboard.vue";
import Depart_Document from "../pages/Department/Document.vue";
import Depart_Usermanager from "../pages/Department/Usermanager.vue";
import Depart_Profile from "../pages/Department/Profile.vue";

const routes = [
    { path: '', redirect: '/login'},
    { path: '/login', name: 'Login', component: Login},

    { path: '/admin',
        component: Admin_index,
        children: [
            { path: '', name: 'Admin_Dashboard', component: Admin_Dashboard},
            { path: 'document', name: 'Admin_Document', component: Admin_Document},
            { path: 'usermanager', name: 'Admin_Usermanager', component: Admin_Usermanager},
            { path: 'profile', name: 'Admin_Profile', component: Admin_Profile},
            { path: 'department', name: 'Admin_Department', component: Admin_Department}
        ]
    },
    { path: '/user',
        component: User_index,
        children: [
            { path: '', name: 'User_Dashboard', component: User_Dashboard},
            { path: 'document', name: 'User_Document', component: User_Document},
            { path: 'profile', name: 'User_Profile', component: User_Profile}
        ]
    },
    { path: '/department',
        component: Depart_index,
        children: [
            { path: '', name: 'Depart_Dashboard', component: Depart_Dashboard},
            { path: 'document', name: 'Depart_Document', component: Depart_Document},
            { path: 'usermanager', name: 'Depart_Usermanager', component: Depart_Usermanager},
            { path: 'profile', name: 'Depart_Profile', component: Depart_Profile}
        ]
    }
];

const router = createRouter({
    history: createWebHistory(),
    routes,
});


export default router;