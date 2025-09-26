<script>
import { RouterLink } from 'vue-router';
import WasteTypesApi from '@/services/api/WasteTypesApi';
import { toast } from 'vue3-toastify';
import { defineComponent, ref } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import WasteFormInputs from '@/components/waste-types/WasteFormInputs.vue';
import ValidationErrors from '@/components/ValidationErrors.vue';



export default defineComponent({
    name: 'CreateView',

    components: {
        WasteFormInputs,
        ValidationErrors,
    },

    setup() {

        const router = useRouter();
        const route = useRoute();

        const waste = ref({
            name: '',
            description: '',
        });

        const validationErrors = ref([]);


        const createWaste = async () => {

            try {

                validationErrors.value = [];

                const api = new WasteTypesApi();

                await api.create(waste.value);

                toast.success(`Sucesso`, {
                    'theme': 'colored',
                    hideProgressBar: true,
                });

                setTimeout(() => {
                    router.push(`/waste-types`);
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

        return {
            waste,
            createWaste,
            validationErrors,
        }

    }

});

</script>

<template>

    <div class="container-fluid mb-2 mt-4">
        <div class="card shadow-lg">
            <div class="card-header">
                <h4>Novo resíduo</h4>

                <RouterLink class="btn btn-outline-info btn-sm float-start" to="/waste-types">
                    <i class="bi bi-arrow-left-circle me-2"></i>Listar resíduos
                </RouterLink>
            </div>
            <div class="card-body">

                <ValidationErrors :errors="validationErrors" />

                <form @submit.prevent="createWaste">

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