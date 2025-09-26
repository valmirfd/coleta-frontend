<script>
import { RouterLink } from 'vue-router';
import ManagerCollectionsApi from '@/services/api/ManagerCollectionsApi';
import { toast } from 'vue3-toastify';
import { defineComponent, ref, onMounted } from 'vue';
import LoadingSpinner from '@/components/LoadingSpinner.vue';


export default defineComponent({
    name: 'ListManagerCollectiontView',

    components: {
        LoadingSpinner       
    },

    setup() {
        const collectionsRequests = ref([]);
        const isLoading = ref(true);

        const fetchCollectionsRequests = async () => {

            try {
                const api = new ManagerCollectionsApi();

                const data = await api.list();
                collectionsRequests.value = data;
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

        

        onMounted(fetchCollectionsRequests);

        return { collectionsRequests, isLoading };
    }
});

</script>

<template>

    <div class="container-fluid mb-2 mt-4">
        <div class="card shadow-lg">
            <div class="card-header">
                <h4>Gerenciar solicitações de coletas</h4>
            </div>
            <div class="card-body">

                <LoadingSpinner :isloading="isLoading" />

                <div class="table-responsive">
                    <table class="table">
                        <thead>
                            <tr>
                                <th scope="col">Ações</th>
                                <th scope="col">Resíduo</th>
                                <th scope="col">Quantidade</th>
                                <th scope="col">Endereço</th>
                                <th scope="col">Data agendada</th>
                                <th scope="col">Status</th>
                            </tr>
                        </thead>
                        <tbody>

                            <tr v-if="collectionsRequests.length === 0">
                                <td class="text-center" colspan="6">Não há dados para exibir!</td>
                            </tr>

                            <tr v-else v-for="collection in collectionsRequests" :key="collection.id">
                                <td>
                                    <RouterLink class="btn btn-outline-primary btn-sm float-start me-2"
                                        :to="{ name: 'ShowManagerCollectiontView', params: { id: collection.id } }">
                                        <i class="bi bi-eye me-2"></i>Detalhes
                                    </RouterLink>
                                </td>

                                <td>{{ collection.waste_type.name }}</td>
                                <td>{{ collection.quantity }}</td>
                                <td>{{ collection.address }}</td>
                                <td>{{ collection.preferred_date }}</td>
                                <td>{{ collection.status }}</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    </div>

</template>

<style scoped></style>