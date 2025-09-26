<script>
import { RouterLink } from 'vue-router';
import RoutesApi from '@/services/api/RoutesApi';
import PointsApi from '@/services/api/PointsApi';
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

        const routeToShow = ref({
            company_id: '',
            name: '',
            description: '',
            company: ref({}),
            points: ref([]),
        });

        const fetchRoute = async () => {

            try {

                const api = new RoutesApi();

                const data = await api.get(`/routes/${route.params.id}`);
                routeToShow.value = data;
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

        const deleteRoute = async (id) => {

            try {

                const confirmed = confirm('Tem certeza da Exclusão?');

                if (!confirmed) {
                    return;
                }

                const api = new RoutesApi();

                await api.destroy(id);

                toast.success(`Sucesso`, {
                    'theme': 'colored',
                    hideProgressBar: true,
                });

                setTimeout(() => {
                    router.push('/routes');
                }, 1000);

            } catch (error) {

                if (error.response && error.response.status !== 401) {
                    toast.error(`Erro ao excluir: ${error}`, {
                        'theme': 'colored',
                        hideProgressBar: true,
                    });
                }

                console.log(`Erro ao excluir: ${error}`);
            }

        }

        const deletePoint = async (id) => {

            try {

                const confirmed = confirm('Tem certeza da Exclusão?');

                if (!confirmed) {
                    return;
                }

                const api = new PointsApi();

                await api.destroy(id);

                toast.success(`Sucesso`, {
                    'theme': 'colored',
                    hideProgressBar: true,
                });

                //Atualizamos localmente a lista de pontos de coletas associadas à rota
                routeToShow.value.points = routeToShow.value.points.filter(point => point.id !== id);

            } catch (error) {

                if (error.response && error.response.status !== 401) {
                    toast.error(`Erro ao excluir: ${error}`, {
                        'theme': 'colored',
                        hideProgressBar: true,
                    });
                }

                console.log(`Erro ao excluir: ${error}`);
            }

        }

        onMounted(fetchRoute);

        return {
            routeToShow,
            isLoading,
            deleteRoute,
            deletePoint,
        }

    }

});

</script>

<template>

    <div class="container-fluid mb-2 mt-4">

        <div class="card shadow-lg">
            <div class="card-header">
                <h4>Detalhes da rota</h4>
                <RouterLink class="btn btn-outline-info btn-sm float-start" to="/routes">
                    <i class="bi bi-arrow-left-circle me-2"></i>Listar rotas
                </RouterLink>
            </div>
            <div class="card-body">

                <LoadingSpinner :isloading="isLoading" />

                <ul class="list-group mb-4">

                    <li class="list-group-item"><strong>Nome da rota :</strong>&nbsp;{{ routeToShow.name }}</li>
                    <li class="list-group-item"><strong>Criada :</strong>&nbsp;{{ routeToShow.created_at }}</li>
                    <li class="list-group-item"><strong>Atualizada :</strong>&nbsp;{{ routeToShow.updated_at }}</li>
                    <li class="list-group-item"><strong>Empresa responsável :</strong>
                        <RouterLink class="btn  btn-outline-info btn-sm ms-3"
                            :to="{ name: 'ShowCompanyView', params: { id: routeToShow.company.id } }">
                            <i class="bi bi-eye me-2"></i>{{ routeToShow.company.name }}
                        </RouterLink>
                    </li>
                    <li class="list-group-item"><strong>Descrição :</strong>&nbsp;{{ routeToShow.description }}</li>

                </ul>

                <RouterLink class="btn btn-primary float-start me-3"
                    :to="{ name: 'EditRouteView', params: { id: routeToShow.id } }">
                    <i class="bi bi-pencil-square me-2"></i>Editar
                </RouterLink>

                <DeleteButton v-if="routeToShow.id" :item-id="routeToShow.id" btnClass="btn btn-danger"
                    @delete="deleteRoute" />

            </div>
        </div>

        <div class="card shadow-lg mt-4">
            <div class="card-header">
                <h4>Histórico de coletas</h4>
                <RouterLink class="btn btn-outline-success btn-sm float-end" to="/points/new">
                    <i class="bi bi-plus-circle me-2"></i>Nova coleta
                </RouterLink>
            </div>
            <div class="card-body">

                <div class="table-responsive">
                    <table class="table">
                        <thead>
                            <tr>
                                <th scope="col">Ações</th>
                                <th scope="col">Status</th>
                                <th scope="col">Endereço da coleta</th>
                                <th scope="col">Data da coleta</th>
                                <th scope="col">Criada</th>
                                <th scope="col">Atualizada</th>
                            </tr>
                        </thead>
                        <tbody>

                            <tr v-if="routeToShow.points.length === 0">
                                <td class="text-center" colspan="6">Não há dados para exibir!</td>
                            </tr>

                            <tr v-else v-for="point in routeToShow.points" :key="point.id">

                                <td>
                                    <DeleteButton v-if="point.id" :item-id="point.id" btnClass="btn btn-danger badge"
                                        @delete="deletePoint" />
                                </td>

                                <td>{{ point.status }}</td>
                                <td>{{ point.address }}</td>
                                <td>{{ point.schedule_time }}</td>
                                <td>{{ point.created_at }}</td>
                                <td>{{ point.updated_at }}</td>
                            </tr>

                        </tbody>
                    </table>
                </div>

            </div>
        </div>


    </div>


</template>

<style scoped></style>