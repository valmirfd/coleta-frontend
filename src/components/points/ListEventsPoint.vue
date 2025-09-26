<script>

import { defineComponent, ref, watch } from 'vue';
import { toast } from 'vue3-toastify';
import CollectionRecordsApi from '@/services/api/CollectionRecordsApi';
import DeleteButton from '@/components/DeleteButton.vue';


export default defineComponent({

    name: 'ListEventsView',
    components: {
        DeleteButton,
    },

    props: {
        point: {
            type: Object,
            required: true,
        }
    },

    setup(props) {

        const collectionsRecords = ref([...props.point.collections_records]);

        watch(
            () => props.point.collections_records,
            (newValue) => {
                collectionsRecords.value = [...newValue];
            }
        );

        const deleteCollectionRecord = async (id) => {

            try {

                const confirmed = confirm('Tem certeza da Exclusão?');

                if (!confirmed) {
                    return;
                }

                const api = new CollectionRecordsApi();

                await api.destroy(id);

                toast.success(`Sucesso`, {
                    'theme': 'colored',
                    hideProgressBar: true,
                });

                collectionsRecords.value = collectionsRecords.value.filter(record => record.id !== id);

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

        return { collectionsRecords, deleteCollectionRecord };

    }

});

</script>

<template>

    <div class="card shadow-lg mt-4">
        <div class="card-header">
            <h4>Registros detalhados da coleta</h4>
        </div>
        <div class="card-body">

            <div class="table-responsive">
                <table class="table">
                    <thead>
                        <tr>
                            <th scope="col">Ações</th>
                            <th scope="col">Resíduo</th>
                            <th scope="col">Quantidade coletada</th>
                            <th scope="col">Data da coleta</th>
                            <th scope="col">Observações</th>
                            <th scope="col">Criado</th>
                        </tr>
                    </thead>
                    <tbody>

                        <tr v-if="collectionsRecords.length === 0">
                            <td class="text-center" colspan="6">Não há dados para exibir!</td>
                        </tr>

                        <tr v-else v-for="collection in collectionsRecords" :key="collection.id">
                            <td>
                                <DeleteButton v-if="collection.id" :item-id="collection.id" btnClass="btn btn-danger badge"
                                    @delete="deleteCollectionRecord" />
                            </td>
                            <td>{{ collection.waste_type.name }}</td>
                            <td>{{ collection.quantity }}</td>
                            <td>{{ collection.collection_date }}</td>
                            <td>{{ collection.notes }}</td>
                            <td>{{ collection.created_at }}</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    </div>

</template>

<style scoped></style>