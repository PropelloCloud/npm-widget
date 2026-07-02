'use strict'

class interactions {
    constructor(api) {
        this.apiInstance = api;
        this.baseUrl = this.apiInstance.baseUrl + 'interactions/';
    }

    async listByEmail(email, options = {}) {
        this.apiInstance.setUrl(this.baseUrl + `list/email/${email}`);

        return await this.apiInstance.post(options);
    }

    async listByUid(uid, options = {}) {
        this.apiInstance.setUrl(this.baseUrl + `list/UID/${uid}`);

        return await this.apiInstance.post(options);
    }

    async listById(id, options = {}) {
        this.apiInstance.setUrl(this.baseUrl + `list/id/${id}`);

        return await this.apiInstance.post(options);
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
