'use strict'

import axios from "axios";

class auth {
    async init(clientSecret, clientId) {
        this.token = await axios.post(
            "https://api.yourperx.com/v3/oauth/token",
            {
                client_id: clientId,
                client_secret: clientSecret,
                grant_type: 'client_credentials',
                scope: '*'
            },
            {
                headers: {
                    "Accept": 'application/json',
                    "Content-Type": 'application/json',
                }
            }
        )
        .then((res) => {
            return res.data.access_token;
        })
        .catch((error) => {
            return null;
        });
    }
}

export default new auth();
