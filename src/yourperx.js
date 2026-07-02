'use strict'

import auth from "./auth.js";
import api from "./api.js";
import users from "./users.js";
import groups from "./groups.js";
import orders from "./orders.js";
import offers from "./offers.js";
import interactions from "./interactions.js";

class YourPerx {
    initWithBearer(bearerToken) {
        this.api = new api(bearerToken);
        this.users = new users(this.api);
        this.groups = new groups(this.api);
        this.orders = new orders(this.api);
        this.offers = new offers(this.api);
        this.interactions = new interactions(this.api);
    }

    async init(clientSecret = null, clientId = null) {
        await auth.init(clientSecret, clientId);

        if (auth.token !== null) {
            this.api = new api(auth.token);
            this.users = new users(this.api);
            this.groups = new groups(this.api);
            this.orders = new orders(this.api);
            this.offers = new offers(this.api);
            this.interactions = new interactions(this.api);
        }
    }

    async getBearer(clientSecret = null, clientId = null) {
        await this.init(clientSecret, clientId);

        return auth.token;
    }
}

export default new YourPerx();
