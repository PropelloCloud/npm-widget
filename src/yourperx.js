'use strict'

import auth from "./auth.js";
import api from "./api.js";
import users from "./users.js";

class YourPerx {
    initWithBearer(bearerToken) {
        this.api = new api(bearerToken);
        this.users = new users(this.api);
    }

    async init(clientSecret = null, clientId = null) {
        await auth.init(clientSecret, clientId);

        if (auth.token !== null) {
            this.api = new api(auth.token);
            this.users = new users(this.api);
        }
    }

    async getBearer(clientSecret = null, clientId = null) {
        await this.init(clientSecret, clientId);

        return auth.token;
    }
}

export default new YourPerx();
