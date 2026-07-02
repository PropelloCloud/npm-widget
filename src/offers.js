'use strict'

class offers {
    constructor(api) {
        this.apiInstance = api;
        this.baseUrl = this.apiInstance.baseUrl + 'offers/';
    }

    async list(options = {}) {
        this.apiInstance.setUrl(this.baseUrl + 'list');

        return await this.apiInstance.post(options);
    }

    async get(id, options = {}) {
        this.apiInstance.setUrl(this.baseUrl + `get/${id}`);

        return await this.apiInstance.post(options);
    }
}

export default offers;
