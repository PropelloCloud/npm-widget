'use strict'

class orders {
    constructor(api) {
        this.apiInstance = api;
        this.baseUrl = this.apiInstance.baseUrl + 'orders/';
    }

    async listGroupOrders(options= {}) {
        this.apiInstance.setUrl(this.baseUrl.slice(0, -1));

        return await this.apiInstance.post(options);
    }

    async listUserOrdersByEmail(email, options = {}) {
        this.apiInstance.setUrl(this.baseUrl + `email/${email}`);

        return await this.apiInstance.post(options);
    }

    async listUserOrdersByUid(uid, options = {}) {
        this.apiInstance.setUrl(this.baseUrl + `UID/${uid}`);

        return await this.apiInstance.post(options);
    }

    async listUserOrdersById(id, options = {}) {
        this.apiInstance.setUrl(this.baseUrl + `id/${id}`);

        return await this.apiInstance.post(options);
    }
}

export default orders;
