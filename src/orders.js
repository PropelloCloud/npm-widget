'use strict'

class orders {
    constructor(api) {
        this.apiInstance = api;
        this.baseUrl = this.apiInstance.baseUrl + 'orders/';
    }

    async listGroupOrders(filters = {}) {
        this.apiInstance.setUrl(this.baseUrl.slice(0, -1));

        return await this.apiInstance.post(filters);
    }

    async listUserOrdersByEmail(email, filters = {}) {
        this.apiInstance.setUrl(this.baseUrl + `email/${email}`);

        return await this.apiInstance.post(filters);
    }

    async listUserOrdersByUid(uid, filters = {}) {
        this.apiInstance.setUrl(this.baseUrl + `UID/${uid}`);

        return await this.apiInstance.post(filters);
    }

    async listUserOrdersById(id, filters = {}) {
        this.apiInstance.setUrl(this.baseUrl + `id/${id}`);

        return await this.apiInstance.post(filters);
    }
}

export default orders;
