<script>
import { RouterLink } from 'vue-router';
import CompaniesApi from '@/services/api/CompaniesApi';
import RoutesApi from '@/services/api/RoutesApi';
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
        const company = ref({
            name: '',
            email: '',
            phone: '',
            address: '',
            routes: ref([]),
        });

        const fetchCompany = async () => {

            try {

                const api = new CompaniesApi();
                const data = await api.get(`/companies/${route.params.id}`);
                company.value = data;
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

        const deleteCompany = async (id) => {

            try {

                const confirmed = confirm('Tem certeza da Exclusão?');

                if (!confirmed) {
                    return;
                }

                const api = new CompaniesApi();

                await api.destroy(id);

                toast.success(`Sucesso`, {
                    'theme': 'colored',
                    hideProgressBar: true,
                });

                setTimeout(() => {
                    router.push('/companies');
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

               company.value.routes = company.value.routes.filter(route => route.id !== id);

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

        onMounted(fetchCompany);

        return {
            company,
            isLoading,
            deleteCompany,
            deleteRoute,
        }

    }

});

</script>

<template>

    <div class="container-fluid mb-2 mt-4">

        <div class="card shadow-lg">
            <div class="card-header">
                <h4>Detalhes da Empresas</h4>
                <RouterLink class="btn btn-outline-info btn-sm float-start" to="/companies">
                    <i class="bi bi-arrow-left-circle me-2"></i>Listar empresas
                </RouterLink>
            </div>

            <div class="card-body">

                <LoadingSpinner :isloading="isLoading" />

                <ul class="list-group mb-4">

                    <li class="list-group-item"><strong>Empresa :</strong>&nbsp;{{ company.name }}</li>
                    <li class="list-group-item"><strong>Email :</strong>&nbsp;{{ company.email }}</li>
                    <li class="list-group-item"><strong>Telefone :</strong>&nbsp;{{ company.phone }}</li>
                    <li class="list-group-item"><strong>Endereço :</strong>&nbsp;{{ company.address }}</li>
                    <li class="list-group-item"><strong>Criada :</strong>&nbsp;{{ company.created_at }}</li>
                    <li class="list-group-item"><strong>Atualizada :</strong>&nbsp;{{ company.updated_at }}</li>



                </ul>

                <RouterLink class="btn btn-primary float-start me-3"
                    :to="{ name: 'EditCompanyView', params: { id: company.id } }">
                    <i class="bi bi-pencil-square me-2"></i>Editar
                </RouterLink>

                <DeleteButton v-if="company.id" :item-id="company.id" btnClass="btn btn-danger"
                    @delete="deleteCompany" />


            </div>



        </div>

        <div class="card shadow-lg mt-4">
            <div class="card-header">
                <h4>Rotas associadas à empresa</h4>
                <RouterLink class="btn btn-outline-success btn-sm float-end" to="/routes/new">
                    <i class="bi bi-plus-circle me-2"></i>Criar nova rota
                </RouterLink>
            </div>

            <div class="card-body">

                <div class="table-responsive">
                    <table class="table">
                        <thead>
                            <tr>
                                <th scope="col">Ações</th>
                                <th scope="col">Nome</th>
                                <th scope="col">Descrição</th>
                            </tr>
                        </thead>
                        <tbody>

                            <tr v-if="company.routes.length === 0">
                                <td class="text-center" colspan="3">Não há dados para exibir!</td>
                            </tr>

                            <tr v-else v-for="routeObj in company.routes" :key="routeObj.id">
                                <td>
                                    <RouterLink class="btn btn-outline-primary btn-sm float-start me-2"
                                        :to="{ name: 'ShowRouteView', params: { id: routeObj.id } }">
                                        <i class="bi bi-eye-fill me-2"></i>Detalhes
                                    </RouterLink>

                                    <DeleteButton v-if="routeObj.id" :item-id="routeObj.id" btnClass="btn btn-outline-danger btn-sm"
                                        @delete="deleteRoute" />
                                </td>

                                <td>{{ routeObj.name }}</td>
                                <td>{{ routeObj.description }}</td>

                            </tr>

                        </tbody>
                    </table>
                </div>


            </div>



        </div>


    </div>

</template>

<style scoped></style>