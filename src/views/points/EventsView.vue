<script>
import { RouterLink } from 'vue-router';
import PointsApi from '@/services/api/PointsApi';
import WasteTypesApi from '@/services/api/WasteTypesApi';
import CollectionRecordsApi from '@/services/api/CollectionRecordsApi';
import { toast } from 'vue3-toastify';
import { defineComponent, ref, onMounted } from 'vue';
import LoadingSpinner from '@/components/LoadingSpinner.vue';
import { useRouter, useRoute } from 'vue-router';
import DeleteButton from '@/components/DeleteButton.vue';
import ValidationErrors from '@/components/ValidationErrors.vue';

export default defineComponent({
    name: 'ShowView',

    components: {
        LoadingSpinner,
        DeleteButton,
        ValidationErrors,
    },

    setup() {

        const router = useRouter();
        const route = useRoute();

        const isLoading = ref(true);
        const validationErrors = ref([]);
        const wasteOptions = ref([]);
        const pointId = ref();

        pointId.value = route.params.id;

        const collectionRecord = ref({
            point_id: pointId.value,
            waste_type_id: '',
            quantity: '',
            collection_date: '',
            notes: '',
        });

        const createCollectionRecord = async () => {

            try {

                validationErrors.value = [];

                const api = new CollectionRecordsApi();

                await api.create(collectionRecord.value);

                toast.success(`Sucesso`, {
                    'theme': 'colored',
                    hideProgressBar: true,
                });

                setTimeout(() => {
                    router.push(`/points/${route.params.id}`);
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

        onMounted(fetchWasteTypes);

        return {
            pointId,
            collectionRecord,
            wasteOptions,
            isLoading,
            validationErrors,
            createCollectionRecord,
        }

    }

});

</script>

<template>

    <div class="container-fluid mb-2 mt-4">
        <div class="card shadow-lg">
            <div class="card-header">
                <h4>Registrar detalhes da coleta</h4>
                <RouterLink class="btn  btn-outline-primary btn-sm ms-3"
                    :to="{ name: 'ShowPointView', params: { id: pointId } }">
                    <i class="bi bi-arrow-left-circle me-2"></i>Detalhes
                </RouterLink>
            </div>
            <div class="card-body">

                <ValidationErrors :errors="validationErrors" />

                <form @submit.prevent="createCollectionRecord">

                    <div class="mb-2">
                        <label for="waste_type_id" class="form-label">Escolha um resíduo</label>
                        <select class="form-select" id="waste_type_id" v-model="collectionRecord.waste_type_id">
                            <option v-if="wasteOptions.length === 0" disabled>
                                --- Não há resíduos disponíveis ---
                            </option>

                            <option v-for="waste in wasteOptions" :key="waste.id" :value="waste.id">
                                {{ waste.name }}
                            </option>

                        </select>
                    </div>



                    <div class="mb-2">
                        <label for="quantity" class="form-label">Quantidade coletado (KG)</label>
                        <input type="number" class="form-control" id="quantity" v-model="collectionRecord.quantity">
                    </div>

                    <div class="mb-2">
                        <label for="collection_date" class="form-label">Data da coleta</label>
                        <input type="datetime-local" class="form-control" id="collection_date"
                            v-model="collectionRecord.collection_date">
                    </div>

                    <div class="mb-2">
                        <label for="notes" class="form-label">Observações</label>
                        <input type="text" class="form-control" id="notes" v-model="collectionRecord.notes">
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