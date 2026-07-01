'use strict'

class interactions {
    constructor(api) {
        this.apiInstance = api;
        this.baseUrl = this.apiInstance.baseUrl + 'interactions/';
    }

    async listByEmail(email, filters = {}) {
        this.apiInstance.setUrl(this.baseUrl + `list/email/${email}`);

        return await this.apiInstance.post(filters);
    }

    async listByUid(uid, filters = {}) {
        this.apiInstance.setUrl(this.baseUrl + `list/UID/${uid}`);

        return await this.apiInstance.post(filters);
    }

    async listById(id, filters = {}) {
        this.apiInstance.setUrl(this.baseUrl + `list/id/${id}`);

        return await this.apiInstance.post(filters);
    }

    async storeByEmail(email, interaction) {
        this.apiInstance.setUrl(this.baseUrl + `email/${email}`);

        return await this.apiInstance.post(interaction);
    }

    async storeByUid(uid, interaction) {
        this.apiInstance.setUrl(this.baseUrl + `UID/${uid}`);

        return await this.apiInstance.post(interaction);
    }

    async storeById(id, interaction) {
        this.apiInstance.setUrl(this.baseUrl + `id/${id}`);

        return await this.apiInstance.post(interaction);
    }
}

export default interactions;
