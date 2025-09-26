<script>
import { RouterLink } from 'vue-router';
import UserCollectionsRequestsApi from '@/services/api/UserCollectionsRequestsApi';
import WasteTypesApi from '@/services/api/WasteTypesApi';
import { toast } from 'vue3-toastify';
import { defineComponent, ref, onMounted } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import CollectionFormInputs from '@/components/collection-requests/CollectionFormInputs.vue';
import ValidationErrors from '@/components/ValidationErrors.vue';
import LoadingSpinner from '@/components/LoadingSpinner.vue';


export default defineComponent({
    name: 'EditView',

    components: {
        CollectionFormInputs,
        ValidationErrors,
        LoadingSpinner,
    },

    setup() {

        const router = useRouter();
        const route = useRoute();

        const isLoading = ref(true);

        const collectionRequest = ref({
            waste_type_id: '',
            quantity: '',
            preferred_date: '',
            address: '',
        });

        const wasteOptions = ref([]);
        const validationErrors = ref([]);

        const fetchCollectionRequest = async () => {

            try {

                const api = new UserCollectionsRequestsApi();

                const data = await api.get(`/collection-requests/${route.params.id}`);
                collectionRequest.value = data;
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

        const fetchWasteTypes = async () => {

            try {
                const api = new WasteTypesApi();
                const data = await api.list();
                wasteOptions.value = data;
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

        const updateCollectionRequest = async () => {

            try {

                validationErrors.value = [];

                const api = new UserCollectionsRequestsApi();
                await api.update(route.params.id, collectionRequest.value);

                toast.success(`Sucesso`, {
                    'theme': 'colored',
                    hideProgressBar: true,
                });

                setTimeout(() => {
                    router.push(`/collection-requests`);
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
            fetchWasteTypes()
            fetchCollectionRequest()
        });

        return {
            collectionRequest,
            wasteOptions,
            updateCollectionRequest,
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
                <h4>Editar solicitação de coleta</h4>



                <RouterLink class="btn btn-outline-info btn-sm float-start" to="/collection-requests">
                    <i class="bi bi-arrow-left-circle me-2"></i>Listar minhas solicitações
                </RouterLink>
            </div>
            <div class="card-body">

                <LoadingSpinner :isloading="isLoading" />

                <ValidationErrors :errors="validationErrors" />

                <form @submit.prevent="updateCollectionRequest">

                    <CollectionFormInputs :collectionRequest="collectionRequest" :wasteOptions="wasteOptions" />

                    <button class="btn btn-success btn-sm mt-3" type="submit">
                        <i class="bi bi-floppy me-2"></i>Salvar
                    </button>
                </form>
            </div>
        </div>
    </div>

</template>

<style scoped></style>