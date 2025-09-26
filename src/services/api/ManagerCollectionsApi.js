import BaseApi from "@/services/api/BaseApi";


class ManagerCollectionsApi extends BaseApi {
    list() {
        return this.get('/manager-collections');
    }

    create(data) {
        return this.post('/manager-collections', data);
    }

    update(id, data) {
        return this.put(`/manager-collections/${id}`, data);
    }

    destroy(id) {
        return this.delete(`/manager-collections/${id}`);
    }
}


export default ManagerCollectionsApi;
