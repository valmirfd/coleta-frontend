export const managerCollectionsRoutes = [

    {
        path: '/manager-collections',
        name: 'ListManagerCollectionsView',
        component: () => import('@/views/manager-collections/ListView.vue'),
        meta: {
            requireAuth: true,
            isSuperadmin: true,
        }
    },

    {
        path: '/manager-collections/:id',
        name: 'ShowManagerCollectiontView',
        component: () => import('@/views/manager-collections/ShowView.vue'),
        props: true,
        meta: {
            requireAuth: true,
            isSuperadmin: true,
        }
    },

    {
        path: '/manager-collections/edit/:id',
        name: 'EditManagerCollectiontView',
        component: () => import('@/views/manager-collections/EditView.vue'),
        props: true,
        meta: {
            requireAuth: true,
            isSuperadmin: true,
        }
    },
];