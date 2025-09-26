<script>
import { RouterLink } from 'vue-router';
import PointApi from '@/services/api/PointsApi';
import { toast } from 'vue3-toastify';
import { defineComponent, ref, onMounted } from 'vue';
import LoadingSpinner from '@/components/LoadingSpinner.vue';
import { useRouter, useRoute } from 'vue-router';
import DeleteButton from '@/components/DeleteButton.vue';
import ListEventsPoint from '@/components/points/ListEventsPoint.vue';

export default defineComponent({
    name: 'ShowView',

    components: {
        LoadingSpinner,
        DeleteButton,
        ListEventsPoint,
    },

    setup() {

        const router = useRouter();
        const route = useRoute();

        const isLoading = ref(true);

        const point = ref({
            route_id: '',
            address: '',
            schedule_time: '',
            route: ref({}),
            collections_records: ref([]),
        });

        const fetchPoint = async () => {

            try {

                const api = new PointApi();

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

        const deletePoint = async (id) => {

            try {

                const confirmed = confirm('Tem certeza da Exclusão?');

                if (!confirmed) {
                    return;
                }

                const api = new PointApi();

                await api.destroy(id);

                toast.success(`Sucesso`, {
                    'theme': 'colored',
                    hideProgressBar: true,
                });

                setTimeout(() => {
                    router.push('/points');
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

        onMounted(fetchPoint);

        return {
            point,
            isLoading,
            deletePoint,
        }

    }

});

</script>

<template>

    <div class="container-fluid mb-2 mt-4">

        <div class="card shadow-lg">
            <div class="card-header">
                <h4>Detalhes do ponto de coleta</h4>
                <RouterLink class="btn btn-outline-primary btn-sm float-start" to="/points">
                    <i class="bi bi-arrow-left-circle me-2"></i>Listar pontos de coleta
                </RouterLink>
            </div>
            <div class="card-body">

                <LoadingSpinner :isloading="isLoading" />

                <ul class="list-group mb-4">

                    <li class="list-group-item"><strong>Endereço da coleta :</strong>&nbsp;{{ point.address }}</li>
                    <li class="list-group-item"><strong>Status :</strong>&nbsp;{{ point.status }}</li>
                    <li class="list-group-item"><strong>Data e hora programada :</strong>&nbsp;{{ point.schedule_time }}
                    </li>
                    <li class="list-group-item"><strong>Criada :</strong>&nbsp;{{ point.created_at }}</li>
                    <li class="list-group-item"><strong>Rota :</strong>
                        <RouterLink class="btn  btn-outline-info btn-sm ms-3"
                            :to="{ name: 'ShowRouteView', params: { id: point.route.id } }">
                            <i class="bi bi-eye me-2"></i>{{ point.route.name }}
                        </RouterLink>
                    </li>

                </ul>

                <RouterLink class="btn btn-outline-primary float-start me-3"
                    :to="{ name: 'EditPointView', params: { id: point.id } }">
                    <i class="bi bi-pencil-square me-2"></i>Editar
                </RouterLink>

                <RouterLink class="btn btn-outline-warning float-start me-3"
                    :to="{ name: 'EventsPointView', params: { id: point.id } }">
                    <i class="bi bi-clock-history me-2"></i>Eventos
                </RouterLink>

                <DeleteButton v-if="point.id" :item-id="point.id" btnClass="btn btn-outline-danger"
                    @delete="deletePoint" />

            </div>
        </div>

        <ListEventsPoint :point="point" />

    </div>

</template>

<style scoped></style>