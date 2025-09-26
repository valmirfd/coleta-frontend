<script>
import { RouterLink } from 'vue-router';
import ManagerCollectionsApi from '@/services/api/ManagerCollectionsApi';
import CompaniesApi from '@/services/api/CompaniesApi';
import { toast } from 'vue3-toastify';
import { defineComponent, ref, onMounted } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import ValidationErrors from '@/components/ValidationErrors.vue';
import LoadingSpinner from '@/components/LoadingSpinner.vue';


export default defineComponent({
    name: 'EditView',

    components: {
        ValidationErrors,
        LoadingSpinner,
    },

    setup() {

        const router = useRouter();
        const route = useRoute();

        const isLoading = ref(true);

        const collection = ref({
            waste_type_id: '',
            waste_company_id: '',
            quantity: '',
            preferred_date: '',
            status: '',
            address: '',
        });

        const statusOptions = ref([
            { value: 'pending', label: 'Pendente' },
            { value: 'collected', label: 'Coletado' },
            { value: 'cancelled', label: 'Cancelado' },
        ]);



        const companies = ref([]);
        const validationErrors = ref([]);

        const fetchCollection = async () => {

            try {

                const api = new ManagerCollectionsApi();

                const data = await api.get(`/manager-collections/${route.params.id}`);
                collection.value = data;
                isLoading.value = false;

            } catch (error) {

                console.log(`Erro ao recuperar os dados: ${error}`);

                if (error.response && error.response.status !== 401) {
                    toast.error(`Erro ao recuperar os dados: ${error}`, {
                        'theme': 'colored',
                        hideProgressBar: true,
                    });
                }
            }

        }

        const fetchCompanies = async () => {

            try {
                const api = new CompaniesApi();

                const data = await api.list();
                companies.value = data;
                isLoading.value = false;
            } catch (error) {

                console.log(`Erro ao recuperar os dados: ${error}`);

                if (error.response && error.response.status !== 401) {
                    toast.error(`Erro ao recuperar os dados: ${error}`, {
                        'theme': 'colored',
                        hideProgressBar: true,
                    });
                }
            }
        }

        const updateCollection = async () => {

            try {

                validationErrors.value = [];

                const api = new ManagerCollectionsApi();
                await api.update(route.params.id, collection.value);

                toast.success(`Sucesso`, {
                    'theme': 'colored',
                    hideProgressBar: true,
                });

                setTimeout(() => {
                    router.push(`/manager-collections/${route.params.id}`);
                }, 1000);


            } catch (error) {

                console.log(`Erro ao enviar os dados: ${error}`);

                if (error.response.status === 400 && error.response.data.messages) {
                    validationErrors.value = Object.values(error.response.data.messages);
                    return;
                }

                toast.error(`Erro ao enviar os dados: ${error}`, {
                    'theme': 'colored',
                    hideProgressBar: true,
                });

            }
        }


        onMounted(() => {
            fetchCompanies()
            fetchCollection()
        });

        return {
            collection,
            companies,
            updateCollection,
            validationErrors,
            isLoading,
            statusOptions,
        }

    }

});

</script>

<template>

    <div class="container-fluid mb-2 mt-4">
        <div class="card shadow-lg">
            <div class="card-header">
                <h4>Editar solicitação de coleta</h4>

                <RouterLink class="btn btn-outline-info btn-sm float-start"
                    :to="{ name: 'ShowManagerCollectiontView', params: { id: collection.id } }">
                    <i class="bi bi-arrow-left-circle me-2"></i>Detalhes
                </RouterLink>


            </div>
            <div class="card-body">

                <LoadingSpinner :isloading="isLoading" />

                <ValidationErrors :errors="validationErrors" />

                <form @submit.prevent="updateCollection">

                    <div class="mb-2">
                        <label for="company_id" class="form-label">Escolha a empresa</label>
                        <select class="form-select" id="company_id" v-model="collection.company_id">
                            <option v-if="companies.length === 0" disabled>
                                --- Não há empresas disponíveis ---
                            </option>
                            <option v-for="company in companies" :key="company.id" :value="company.id">
                                {{ company.name }}
                            </option>
                        </select>
                    </div>

                    <div class="mb-2">
                        <label for="status" class="form-label">Escolha um status</label>
                        <select class="form-select" id="status" v-model="collection.status">

                            <option v-for="option in statusOptions" :key="option.value" :value="option.value">
                                {{ option.label }}
                            </option>
                        </select>
                    </div>

                    <button class="btn btn-success btn-sm mt-3" type="submit">
                        <i class="bi bi-floppy me-2"></i>Salvar
                    </button>
                </form>
            </div>
        </div>
    </div>

</template>

<style scoped></style>