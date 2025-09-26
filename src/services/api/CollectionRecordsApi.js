import BaseApi from "@/services/api/BaseApi";


class CollectionRecordsApi extends BaseApi {
   

    create(data) {
        return this.post('/collection-records', data);
    }
  
    destroy(id) {
        return this.delete(`/collection-records/${id}`);
    }
}


export default CollectionRecordsApi;
