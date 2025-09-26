<script>
import { RouterLink } from 'vue-router';
import PointsApi from '@/services/api/PointsApi';
import RoutesApi from '@/services/api/RoutesApi';
import { toast } from 'vue3-toastify';
import { defineComponent, ref, onMounted } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import PointFormInputs from '@/components/points/PointFormInputs.vue';
import ValidationErrors from '@/components/ValidationErrors.vue';
import LoadingSpinner from '@/components/LoadingSpinner.vue';


export default defineComponent({
    name: 'EditView',

    components: {
        PointFormInputs,
        ValidationErrors,
        LoadingSpinner,
    },

    setup() {

        const router = useRouter();
        const route = useRoute();

        const isLoading = ref(true);

        const point = ref({
            status: '',
            route_id: '',
            address: '',
            addressschedule_time: '',
        });

        const routesOptions = ref([]);
        const validationErrors = ref([]);

        const fetchPoint = async () => {

            try {

                const api = new PointsApi();

                const data = await api.get(`/points/${route.params.id}`);
                point.value = data;
                isLoading.value = false;

            } catch (error) {

                if (error.response && error.response.status !== 401) {
                    toast.error(`Erro ao recuperar os dados: ${error}`, {
                        'theme': 'colored',
                        hideProgressBar: true,
                    });
                }

                console.log(`Erro ao recuperar os dados: ${error}`);
            }

        }

        const fetchRoutes = async () => {

            try {
                const api = new RoutesApi();
                const data = await api.list();
                routesOptions.value = data;
                isLoading.value = false;
            } catch (error) {
                if (error.response && error.response.status !== 401) {
                    toast.error(`Erro ao recuperar os dados: ${error}`, {
                        'theme': 'colored',
                        hideProgressBar: true,
                    });
                }

                console.log(`Erro ao recuperar os dados: ${error}`);
            }
        }

        const updatePoint = async () => {

            try {

                validationErrors.value = [];

                const api = new PointsApi();

                await api.update(route.params.id, point.value);

                toast.success(`Sucesso`, {
                    'theme': 'colored',
                    hideProgressBar: true,
                });

                setTimeout(() => {
                    router.push(`/points/${route.params.id}`);
                }, 1000);


            } catch (error) {

                if (error.response.status === 400 && error.response.data.messages) {
                    validationErrors.value = Object.values(error.response.data.messages);
                    return;
                }

                toast.error(`Erro ao editar os dados: ${error}`, {
                    'theme': 'colored',
                    hideProgressBar: true,
                });

                console.log(`Erro ao editar os dados: ${error}`);
            }

        }

        onMounted(() => {
            fetchPoint();
            fetchRoutes();
        });

        return {
            point,
            routesOptions,
            updatePoint,
            validationErrors,
            isLoading,
        }

    }

});

</script>

<template>

    <div class="container-fluid mb-2 mt-4">
        <div class="card shadow-lg">
            <div class="card-header">
                <h4>Editar ponto de coleta</h4>

                <RouterLink class="btn btn-outline-info btn-sm float-start"
                    :to="{ name: 'ShowPointView', params: { id: point.id } }">
                    <i class="bi bi-arrow-left-circle me-2"></i>Voltar
                </RouterLink>
            </div>
            <div class="card-body">

                <LoadingSpinner :isloading="isLoading" />

                <ValidationErrors :errors="validationErrors" />

                <form @submit.prevent="updatePoint">

                    <PointFormInputs :point="point" :routesOptions="routesOptions" />

                    <button class="btn btn-success btn-sm mt-3" type="submit">
                        <i class="bi bi-floppy me-2"></i>Salvar
                    </button>
                </form>
            </div>
        </div>
    </div>

</template>

<style scoped></style>