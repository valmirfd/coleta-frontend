<script>
import { RouterLink } from 'vue-router';
import WasteTypesApi from '@/services/api/WasteTypesApi';
import { toast } from 'vue3-toastify';
import { defineComponent, ref, onMounted } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import WasteFormInputs from '@/components/waste-types/WasteFormInputs.vue';
import ValidationErrors from '@/components/ValidationErrors.vue';
import LoadingSpinner from '@/components/LoadingSpinner.vue';


export default defineComponent({
    name: 'EditView',

    components: {
        WasteFormInputs,
        ValidationErrors,
        LoadingSpinner,
    },

    setup() {

        const router = useRouter();
        const route = useRoute();

        const isLoading = ref(true);

        const waste = ref({
            name: '',
            description: '',
        });

        const validationErrors = ref([]);

        const fetchWaste = async () => {

            try {

                const api = new WasteTypesApi();

                const data = await api.get(`/waste-types/${route.params.id}`);
                waste.value = data;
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


        const updateWaste = async () => {

            try {

                validationErrors.value = [];

                const api = new WasteTypesApi();

                await api.update(route.params.id, waste.value);

                toast.success(`Sucesso`, {
                    'theme': 'colored',
                    hideProgressBar: true,
                });

                setTimeout(() => {
                    router.push(`/waste-types`);
                }, 1000);


            } catch (error) {

                console.log(`Erro ao editar os dados: ${error}`);

                if (error.response.status === 400 && error.response.data.messages) {
                    validationErrors.value = Object.values(error.response.data.messages);
                    return;
                }

                toast.error(`Erro ao editar os dados: ${error}`, {
                    'theme': 'colored',
                    hideProgressBar: true,
                });
            }

        }

        onMounted(() => {
            fetchWaste();            
        });

        return {
            waste,
            updateWaste,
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
                <h4>Editar resíduo</h4>

                <RouterLink class="btn btn-outline-info btn-sm float-start" to="/waste-types">
                    <i class="bi bi-arrow-left-circle me-2"></i>Listar resíduos
                </RouterLink>
            </div>
            <div class="card-body">

                <LoadingSpinner :isloading="isLoading" />

                <ValidationErrors :errors="validationErrors" />

                <form @submit.prevent="updateWaste">

                    <WasteFormInputs :waste="waste" />

                    <button class="btn btn-success btn-sm mt-3" type="submit">
                        <i class="bi bi-floppy me-2"></i>Salvar
                    </button>
                </form>
            </div>
        </div>
    </div>

</template>

<style scoped></style>