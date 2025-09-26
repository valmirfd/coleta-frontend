<script>
import { RouterLink } from 'vue-router';
import CompaniesApi from '@/services/api/CompaniesApi';
import { toast } from 'vue3-toastify';
import { defineComponent, ref, onMounted } from 'vue';
import LoadingSpinner from '@/components/LoadingSpinner.vue';

export default defineComponent({
    name: 'CompaniesView',

    components: {
        LoadingSpinner,
    },

    setup() {
        const companies = ref([]);
        const isLoading = ref(true);

        const fetchCompanies = async () => {

            try {
                const api = new CompaniesApi();
                const data = await api.list();
                companies.value = data;
                isLoading.value = false;
            } catch (error) {
                if (error.response && error.response.status !== 401) {
                    toast.error(`Erro ao recuperar as empresas: ${error}`, {
                        'theme': 'colored',
                        hideProgressBar: true,
                    });
                }

                console.log(`Erro ao recuperar as empresas: ${error}`);
            }
        }

        

        onMounted(fetchCompanies);

        return { companies, isLoading };
    }
});

</script>

<template>

    <div class="container-fluid mb-2 mt-4">
        <div class="card shadow-lg">
            <div class="card-header">
                <h4>Empresas de coleta</h4>
                <RouterLink class="btn btn-outline-success btn-sm float-end" to="/companies/new">
                    <i class="bi bi-plus-circle me-2"></i>Nova empresa
                </RouterLink>
            </div>
            <div class="card-body">

                <LoadingSpinner :isloading="isLoading" />

                <div class="table-responsive">
                    <table class="table">
                        <thead>
                            <tr>
                                <th scope="col">Ações</th>
                                <th scope="col">Empresa</th>
                                <th scope="col">Criada</th>
                                <th scope="col">Atualizada</th>
                            </tr>
                        </thead>
                        <tbody>

                            <tr v-if="companies.length === 0">
                                <td class="text-center" colspan="4">Não há dados para exibir!</td>
                            </tr>

                            <tr v-else v-for="company in companies" :key="company.id">
                                <td>
                                    <RouterLink class="btn btn-outline-primary btn-sm float-start"
                                        :to="{ name: 'ShowCompanyView', params: { id: company.id } }">
                                        <i class="bi bi-eye-fill me-2"></i>Detalhes
                                    </RouterLink>
                                </td>
                                <td>{{ company.name }}</td>
                                <td>{{ company.created_at }}</td>
                                <td>{{ company.updated_at }}</td>
                            </tr>

                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    </div>

</template>

<style scoped></style>