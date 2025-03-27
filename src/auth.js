'use strict'

import config from "../yourperx.config.js";
import axios from "../node_modules/axios/index.js";

class auth {
    constructor() {
        this.axios =  axios.create(config.axios);
        this.token = null;
    }

    async init(clientSecret, clientId) {
        await this.axios.post(
            `/v3/oauth/token`,
            {
                client_id: clientId,
                client_secret: clientSecret,
                grant_type: 'client_credentials',
                scope: '*',
            }
        )
        .then((res) => {
            this.token = res.data.access_token;
        })
        .catch((error) => {
            console.error(error.message);
        });
    }
}

export default new auth();
