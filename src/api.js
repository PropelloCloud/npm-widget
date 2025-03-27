'use strict'

import config from "../yourperx.config.js";
import axios from "../node_modules/axios/index.js";

class api {
    constructor(bearerToken) {
        this.apiKey = bearerToken;
        this.baseUrl = `/v3/`;
        this.url = `/v3/`;

        this.axios = axios.create(config.axios);
    }

    setUrl(url) {
        this.url = url
    }

    axiosConfig() {
        return {
            headers: {
                Authorization: `Bearer ${this.apiKey}`,
                "Accept": '*/*',
                "Content-Type": 'application/json',
            }
        };
    }

    async post(request = {}) {
        let _this = this;

        return this.axios.post(_this.url, request, _this.axiosConfig())
            .then((res) => {
                return (res.status === 200)
                    ? res.data
                    : _this.apiError('Error: invalid response code received');
            })
            .catch(function (error) {
                return _this.apiError(error.message, error.status);
            });
    }

    async delete() {
        let _this = this;

        return this.axios.delete(_this.url, _this.axiosConfig())
            .then((res) => {
                return (res.status === 200)
                    ? res.data
                    : _this.apiError('Error: invalid response code received');
            })
            .catch(function (error) {
                return _this.apiError(error.message, error.status);
            });
    }

    apiError(msg, status = 500) {
        return { status: status, data: msg };
    }
}

export default api;
