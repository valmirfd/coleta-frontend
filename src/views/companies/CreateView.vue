<script>
import { RouterLink } from 'vue-router';
import CompaniesApi from '@/services/api/CompaniesApi';
import { toast } from 'vue3-toastify';
import { defineComponent, ref } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import CompanyFormInputs from '@/components/companies/CompanyFormInputs.vue';
import ValidationErrors from '@/components/ValidationErrors.vue';


export default defineComponent({
    name: 'CreateView',

    components: {
        CompanyFormInputs,
        ValidationErrors,
    },

    setup() {

        const router = useRouter();
        const route = useRoute();
        const company = ref({
            name: '',
            email: '',
            phone: '',
            address: '',
        });

        const validationErrors = ref([]);

        const createCompany = async () => {

            try {

                validationErrors.value = [];

                const api = new CompaniesApi();

                await api.create(company.value);

                toast.success(`Sucesso`, {
                    'theme': 'colored',
                    hideProgressBar: true,
                });

                setTimeout(() => {
                    router.push(`/companies`);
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


        return {
            company,
            createCompany,
            validationErrors,
        }

    }

});

</script>

<template>

    <div class="container-fluid mb-2 mt-4">
        <div class="card shadow-lg">
            <div class="card-header">
                <h4>Nova Empresas</h4>

                <RouterLink class="btn btn-outline-info btn-sm float-start" to="/companies">
                    <i class="bi bi-arrow-left-circle me-2"></i>Voltar
                </RouterLink>
            </div>
            <div class="card-body">

                <ValidationErrors :errors="validationErrors" />

                <form @submit.prevent="createCompany">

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