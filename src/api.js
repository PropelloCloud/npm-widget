'use strict'

import axios from "axios";

class api {
    constructor(bearerToken) {
        this.apiKey = bearerToken;
        this.baseUrl = "https://api.yourperx.com/v3/";
        this.url = "https://api.yourperx.com/v3/";
    }

    setUrl(url) {
        this.url = url
    }

    axiosConfig() {
        return {
            headers: {
                Authorization: `Bearer ${this.apiKey}`
            }
        };
    }

    async post(request = {}) {
        let _this = this;

        return axios.post(_this.url, request, _this.axiosConfig())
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

        return axios.delete(_this.url, _this.axiosConfig())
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
