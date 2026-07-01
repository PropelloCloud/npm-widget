'use strict'

class users {
    constructor(api) {
        this.apiInstance = api;
        this.baseUrl = this.apiInstance.baseUrl + 'user/';
    }

    setGetUserUrl(identifier, value) {
        this.apiInstance.setUrl(this.baseUrl + `get/${identifier}/${value}`);
    }

    setGetUserLoginUrl(identifier, value) {
        this.apiInstance.setUrl(this.baseUrl + `login-url/${identifier}/${value}`);
    }

    setDeleteUserUrl(identifier, value) {
        this.apiInstance.setUrl(this.baseUrl + `delete/${identifier}/${value}`);
    }

    setRestoreUserUrl(identifier, value) {
        this.apiInstance.setUrl(this.baseUrl + `restore/${identifier}/${value}`);
    }

    setAnonymiseUserUrl(identifier, value) {
        this.apiInstance.setUrl(this.baseUrl + `anonymise/${identifier}/${value}`);
    }

    setMakeKnownUserUrl(identifier, value) {
        this.apiInstance.setUrl(this.baseUrl + `make-known/${identifier}/${value}`);
    }

    async createUser (user) {
        this.apiInstance.setUrl(this.baseUrl + 'create');

        return await this.apiInstance.post(user);
    }

    async bulkCreateUser (users, sendEmails) {
        this.apiInstance.setUrl(this.baseUrl + 'create/bulk');

        let body = {
            send_activation_email: sendEmails,
            data: users
        };

        return await this.apiInstance.post(body);
    }

    async createUserWithLogin (user) {
        this.apiInstance.setUrl(this.baseUrl + 'create/login-url');

        return await this.apiInstance.post(user);
    }

    async getUserByEmail(email, options = {}) {
        this.setGetUserUrl('email', email);

        return await this.apiInstance.post(options);
    }

    async getUserByUid(UID, options = {}) {
        this.setGetUserUrl('UID', UID);

        return await this.apiInstance.post(options);
    }

    async getUserById(Id, options = {}) {
        this.setGetUserUrl('id', Id);

        return await this.apiInstance.post(options);
    }

    async getUserLoginByEmail(email) {
        this.setGetUserLoginUrl('email', email);

        return await this.apiInstance.post();
    }

    async getUserLoginByUid(UID) {
        this.setGetUserLoginUrl('UID', UID);

        return await this.apiInstance.post();
    }

    async getUserLoginById(Id) {
        this.setGetUserLoginUrl('id', Id);

        return await this.apiInstance.post();
    }

    async deleteUserByEmail(email) {
        this.setDeleteUserUrl('email', email);

        return await this.apiInstance.delete();
    }

    async deleteUserByUid(UID) {
        this.setDeleteUserUrl('UID', UID);

        return await this.apiInstance.delete();
    }

    async deleteUserById(Id) {
        this.setDeleteUserUrl('id', Id);

        return await this.apiInstance.delete();
    }

    async restoreUserByEmail(email) {
        this.setRestoreUserUrl('email', email);

        return await this.apiInstance.post();
    }

    async restoreUserByUid(UID) {
        this.setRestoreUserUrl('UID', UID);

        return await this.apiInstance.post();
    }

    async restoreUserById(Id) {
        this.setRestoreUserUrl('id', Id);

        return await this.apiInstance.post();
    }

    async anonymiseUserByEmail(email) {
        this.setAnonymiseUserUrl('email', email);

        return await this.apiInstance.post();
    }

    async anonymiseUserByUid(UID) {
        this.setAnonymiseUserUrl('UID', UID);

        return await this.apiInstance.post();
    }

    async anonymiseUserById(Id) {
        this.setAnonymiseUserUrl('id', Id);

        return await this.apiInstance.post();
    }

    async makeKnownUserByUid(UID, user) {
        this.setMakeKnownUserUrl('UID', UID);

        return await this.apiInstance.post();
    }

    async makeKnownUserById(Id, user) {
        this.setMakeKnownUserUrl('id', Id);

        return await this.apiInstance.post(user);
    }

    async list(options = {}) {
        this.apiInstance.setUrl(this.baseUrl + 'list');

        return await this.apiInstance.post(options);
    }

    async getRedemptionStatsByEmail(email, options = {}) {
        this.apiInstance.setUrl(this.baseUrl + `stats/email/${email}`);

        return await this.apiInstance.post(options);
    }

    async getRedemptionStatsByUid(uid, options = {}) {
        this.apiInstance.setUrl(this.baseUrl + `stats/UID/${uid}`);

        return await this.apiInstance.post(options);
    }

    async getRedemptionStatsById(id, options = {}) {
        this.apiInstance.setUrl(this.baseUrl + `stats/id/${id}`);

        return await this.apiInstance.post(options);
    }
}

export default users;
