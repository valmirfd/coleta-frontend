<script>
import { RouterLink } from 'vue-router';
import CompaniesApi from '@/services/api/CompaniesApi';
import { toast } from 'vue3-toastify';
import { defineComponent, ref, onMounted } from 'vue';
import LoadingSpinner from '@/components/LoadingSpinner.vue';
import { useRouter, useRoute } from 'vue-router';
import CompanyFormInputs from '@/components/companies/CompanyFormInputs.vue';
import ValidationErrors from '@/components/ValidationErrors.vue';


export default defineComponent({
    name: 'ShowView',

    components: {
        LoadingSpinner,
        CompanyFormInputs,
        ValidationErrors,
    },

    setup() {

        const router = useRouter();
        const route = useRoute();
        const isLoading = ref(true);
        const company = ref({
            name: '',
            email: '',
            phone: '',
            address: '',
            routes: ref([]),
        });

        const validationErrors = ref([]);


        const fetchCompany = async () => {

            try {

                const api = new CompaniesApi();
                const data = await api.get(`/companies/${route.params.id}`);
                company.value = data;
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

        const updateCompany = async () => {

            try {

                validationErrors.value = [];

                const api = new CompaniesApi();

                await api.update(route.params.id, company.value);

                toast.success(`Sucesso`, {
                    'theme': 'colored',
                    hideProgressBar: true,
                });

                setTimeout(() => {
                    router.push(`/companies/${route.params.id}`);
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

        onMounted(fetchCompany);

        return {
            company,
            isLoading,
            updateCompany,
            validationErrors,
        }

    }

});

</script>

<template>

    <div class="container-fluid mb-2 mt-4">
        <div class="card shadow-lg">
            <div class="card-header">
                <h4>Editar Empresas</h4>

                <RouterLink class="btn btn-outline-info btn-sm float-start"
                    :to="{ name: 'ShowCompanyView', params: { id: company.id } }">
                    <i class="bi bi-arrow-left-circle me-2"></i>Voltar
                </RouterLink>
            </div>
            <div class="card-body">

                <LoadingSpinner :isloading="isLoading" />

                <ValidationErrors :errors="validationErrors" />

                <form @submit.prevent="updateCompany">

                    <CompanyFormInputs :company="company" />

                    <button class="btn btn-success btn-sm mt-3" type="submit">
                        <i class="bi bi-floppy me-2"></i>Salvar
                    </button>
                </form>
            </div>
        </div>
    </div>

</template>

<style scoped></style>