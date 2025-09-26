<script>
import { RouterLink } from 'vue-router';
import CompaniesApi from '@/services/api/CompaniesApi';
import RoutesApi from '@/services/api/RoutesApi';
import { toast } from 'vue3-toastify';
import { defineComponent, ref, onMounted } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import RouteFormInputs from '@/components/routes/RouteFormInputs.vue';
import ValidationErrors from '@/components/ValidationErrors.vue';
import LoadingSpinner from '@/components/LoadingSpinner.vue';


export default defineComponent({
    name: 'CreateView',

    components: {
        RouteFormInputs,
        ValidationErrors,
        LoadingSpinner,
    },

    setup() {

        const router = useRouter();
        const route = useRoute();

        const isLoading = ref(true);

        const companyRoute = ref({
            name: '',
            company_id: '',
            description: '',
        });

        const companiesOptions = ref([]);

        const validationErrors = ref([]);

        const fetchCompanies = async () => {

            try {
                const api = new CompaniesApi();
                const data = await api.list();
                companiesOptions.value = data;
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

        const createRoute = async () => {

            try {

                validationErrors.value = [];

                const api = new RoutesApi();

                await api.create(companyRoute.value);

                toast.success(`Sucesso`, {
                    'theme': 'colored',
                    hideProgressBar: true,
                });

                setTimeout(() => {
                    router.push(`/routes`);
                }, 1000);


            } catch (error) {

                if (error.response.status === 400 && error.response.data.messages) {
                    validationErrors.value = Object.values(error.response.data.messages);
                    return;
                }

                toast.error(`Erro ao enviar os dados: ${error}`, {
                    'theme': 'colored',
                    hideProgressBar: true,
                });

                console.log(`Erro ao enviar os dados: ${error}`);
            }

        }

        onMounted(fetchCompanies);

        return {
            companyRoute,
            companiesOptions,
            createRoute,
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
                <h4>Nova rota de coleta</h4>

                <RouterLink class="btn btn-outline-info btn-sm float-start" to="/routes">
                    <i class="bi bi-arrow-left-circle me-2"></i>Voltar
                </RouterLink>
            </div>
            <div class="card-body">

                <LoadingSpinner :isloading="isLoading" />

                <ValidationErrors :errors="validationErrors" />

                <form @submit.prevent="createRoute">

                    <RouteFormInputs :companyRoute="companyRoute" :companiesOptions="companiesOptions" />

                    <button class="btn btn-success btn-sm mt-3" type="submit">
                        <i class="bi bi-floppy me-2"></i>Salvar
                    </button>
                </form>
            </div>
        </div>
    </div>

</template>

<style scoped></style>