'use strict'

class groups {
    constructor(api) {
        this.apiInstance = api;
        this.baseUrl = this.apiInstance.baseUrl + 'group/';
    }

    async get(organisationGroupId = null) {
        this.apiInstance.setUrl(this.baseUrl.slice(0, -1));

        const body = organisationGroupId ? { organisation_group_id: organisationGroupId } : {};

        return await this.apiInstance.post(body);
    }

    async list() {
        this.apiInstance.setUrl(this.baseUrl + 'list');

        return await this.apiInstance.post();
    }
}

export default groups;
