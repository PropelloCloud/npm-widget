'use strict'

import auth from "./auth.js";
import api from "./api.js"
import users from "./users.js";

class propello {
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
}

export default new propello();
