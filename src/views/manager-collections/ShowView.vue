<script>
import { RouterLink } from 'vue-router';
import ManagerCollectionsApi from '@/services/api/ManagerCollectionsApi';
import { toast } from 'vue3-toastify';
import { defineComponent, ref, onMounted } from 'vue';
import LoadingSpinner from '@/components/LoadingSpinner.vue';
import { useRouter, useRoute } from 'vue-router';
import DeleteButton from '@/components/DeleteButton.vue';

export default defineComponent({
    name: 'ShowView',

    components: {
        LoadingSpinner,
        DeleteButton,
    },

    setup() {

        const router = useRouter();
        const route = useRoute();

        const isLoading = ref(true);

        const collection = ref({
            user: ref({}),
            waste_type: ref({}),
            company: ref({}),
            address: '',
            quantity: '',
            preferred_date: '',
            status: '',
        });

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

        const deleteCollection = async (id) => {

            try {

                const confirmed = confirm('Tem certeza da Exclusão?');

                if (!confirmed) {
                    return;
                }

                const api = new ManagerCollectionsApi();

                await api.destroy(id);

                toast.success(`Sucesso`, {
                    'theme': 'colored',
                    hideProgressBar: true,
                });

                setTimeout(() => {
                    router.push('/manager-collections');
                }, 1000);

            } catch (error) {

                console.log(`Erro ao excluir: ${error}`);

                if (error.response && error.response.status !== 401) {
                    toast.error(`Erro ao excluir: ${error}`, {
                        'theme': 'colored',
                        hideProgressBar: true,
                    });
                }
            }

        }



        onMounted(fetchCollection);

        return {
            collection,
            isLoading,
            deleteCollection,
        }

    }

});

</script>

<template>

    <div class="container-fluid mb-2 mt-4">

        <div class="card shadow-lg">
            <div class="card-header">
                <h4>Detalhes da solicitação</h4>
                <RouterLink class="btn btn-outline-info btn-sm float-start" to="/manager-collections">
                    <i class="bi bi-arrow-left-circle me-2"></i>Listar solicitações
                </RouterLink>
            </div>

            <div class="card-body">

                <LoadingSpinner :isloading="isLoading" />

                <ul class="list-group mb-4">

                    <li class="list-group-item"><strong>Status :</strong>&nbsp;{{ collection.status }}</li>

                    <li class="list-group-item"><strong>Tipo deresíduo :&nbsp;&nbsp;</strong>
                        
                        <RouterLink class="btn btn-outline-warning"
                            :to="{ name: 'EditWasteView', params: { id: collection.waste_type.id } }">
                            <i class="bi bi-eye me-2"></i>{{ collection.waste_type.name }}
                        </RouterLink>
                    </li>

                    <li class="list-group-item"><strong>Quantidade :</strong>&nbsp;{{ collection.quantity }}</li>

                    <li class="list-group-item"><strong>Empresa rsponsável :</strong>&nbsp;&nbsp;

                        <span v-if="!collection?.company?.name" class="badge bg-danger me-2">Aguardando definição</span>

                        <RouterLink v-else class="btn btn-outline-primary"
                            :to="{ name: 'ShowCompanyView', params: { id: collection.company.id } }">
                            <i class="bi bi-eye me-2"></i>{{ collection.company.name }}
                        </RouterLink>
                    </li>

                    <li class="list-group-item"><strong>Endereço :</strong>&nbsp;{{ collection.address }}</li>
                    <li class="list-group-item"><strong>Data prevista :</strong>&nbsp;{{ collection.preferred_date }}
                    </li>
                    <li class="list-group-item"><strong>Criada :</strong>&nbsp;{{ collection.created_at }}</li>
                    <li class="list-group-item"><strong>Atualizada :</strong>&nbsp;{{ collection.updated_at }}</li>

                </ul>

                <RouterLink class="btn btn-primary float-start me-3"
                    :to="{ name: 'EditManagerCollectiontView', params: { id: collection.id } }">
                    <i class="bi bi-pencil-square me-2"></i>Editar
                </RouterLink>

                <DeleteButton v-if="collection.id" :item-id="collection.id" btnClass="btn btn-danger"
                    @delete="deleteCollection" />


            </div>



        </div>

    </div>

</template>

<style scoped></style>