# Propello Cloud - API V3

This package is intended to allow clients to integrate with the 
Propello Cloud API with minimal intervention.

## Installation

It is strongly recommended that you implement this package via CDN,
by including the following in the `head` of your platform:

```html
<script src="https://unpkg.com/yourperx@latest/dist/main.js" rel="preload"></script>
```

This will ensure you always have access to the latest version with no need to install 
any updates. Alternatively you can install the package directly:

```shell
# For NPM
npm i yourperx

# For Yarn
yarn add yourperx
```

If you are installing directly (as opposed to using the CDN)
you will need to import the package in order to use it:

```shell
import YourPerx from 'yourperx';

# If we want to make the API globally accessible:
window.YourPerx = YourPerx;
```

## Authorisation

In order to authorize your integration you will need to intialise 
with either a bearer token or you client secret & ID. The following
methods are available for initialisation:

```shell
# Via Bearer Token
let bearerToken = 'abc123...';

YourPerx.initWithBearer(bearerToken);

# Via Client Secret & ID
let clientSecret = 'abc123...',
    clientId = 123;
    
YourPerx.init(clientSecret, clientId);
```
#### NOTE: it is highly recommended that you implement the bearer token method as this requires fewer calls to the API and is far less data intensive.

Bearer tokens last approx. 1 year and can be generated from your client secret
& ID as follows:

```javascript
let clientSecret = 'abc123...',
    clientId = 123;

YourPerx.getBearer(clientSecret, clientId)
    .then((bearerToken) => {
        console.log(bearerToken);
    });
```

## Security

Propello cloud does not bear any liability or responsibility for the security of your
API credentials; as such it is vital that you take all possible steps to prevent
unauthorised access. We recommend the usage of the [dotenv](https://www.npmjs.com/package/dotenv)
package which will enable the storing & accessing of credentials in a secure `.env` file.

## Usage

Currently, all of Propello Clouds V3 User endpoints have been implemented in this package. 

#### NOTE: all API methods are async and must be handled as such.

The following methods are currently available:

```javascript
// Creates User
YourPerx.users.createUser((Object) userObject);

// Bulk create users (max 100)
YourPerx.users.bulkCreateUser((Array) arrayOfUserObjects, (Boolean) sendRegistrationEmails);

// Creates User and returns user login URL
YourPerx.users.createUserWithLogin((Object) userObject);

// Returns User Details
YourPerx.users.getUserByEmail((String) emailAddress, (Object) options);
YourPerx.users.getUserByUid((String) uniqueId, (Object) options);
YourPerx.users.getUserById((Number) Id, (Object) options);

// Returns user login URL
YourPerx.users.getUserLoginByEmail((String) emailAddress);
YourPerx.users.getUserLoginByUid((String) uniqueId);
YourPerx.users.getUserLoginById((Number) Id);

// Deletes user
YourPerx.users.deleteUserByEmail((String) emailAddress);
YourPerx.users.deleteUserByUid((String) uniqueId);
YourPerx.users.deleteUserById((Number) Id);

// Restores deleted user
YourPerx.users.restoreUserByEmail((String) emailAddress);
YourPerx.users.restoreUserByUid((String) uniqueId);
YourPerx.users.restoreUserById((Number) Id);

// Anonymise user data
YourPerx.users.anonymiseUserByEmail((String) emailAddress);
YourPerx.users.anonymiseUserByUid((String) uniqueId);
YourPerx.users.anonymiseUserById((Number) Id);

// Retore anonymised user with details
YourPerx.users.makeKnownUserByUid((String) UniqueId, (Object) userObject)
YourPerx.users.makeKnownUserById((Number) Id, (Object) userObject)
// Restore anonymised user with details
YourPerx.users.makeKnownUserByUid((String) uniqueId, (Object) userObject);
YourPerx.users.makeKnownUserById((Number) Id, (Object) userObject);

// Returns a paginated list of users
YourPerx.users.list((Object) options);
// Available filters: per_page, page, updated_from, updated_to, organisation_group_id

// Returns redemption stats for a user
YourPerx.users.getRedemptionStatsByEmail((String) emailAddress, (Object) options);
YourPerx.users.getRedemptionStatsByUid((String) uniqueId, (Object) options);
YourPerx.users.getRedemptionStatsById((Number) Id, (Object) options);
```

### Groups

```javascript
// Returns the current organisation group
YourPerx.groups.get();

// If your token has organisation or global access, pass the group ID explicitly
YourPerx.groups.get((Number) organisationGroupId);

// Returns all organisation groups (requires organisation-level access)
YourPerx.groups.list();
```

### Orders

```javascript
// Returns a paginated list of all orders for the group
YourPerx.orders.listGroupOrders((Object) filters);
// Available filters: per_page, page, order_created_from, order_created_to, order_status, brand_id, brand_name, organisation_group_id

// Returns orders for a specific user
YourPerx.orders.listUserOrdersByEmail((String) emailAddress, (Object) filters);
YourPerx.orders.listUserOrdersByUid((String) uniqueId, (Object) filters);
YourPerx.orders.listUserOrdersById((Number) Id, (Object) filters);
```

### Offers

```javascript
// Returns a list of offers
YourPerx.offers.list((Object) options);

// Returns a single offer by ID
YourPerx.offers.get((Number) Id, (Object) options);
```

### Interactions

```javascript
// Returns a list of interactions for a specific user
YourPerx.interactions.listByEmail((String) emailAddress, (Object) filters);
YourPerx.interactions.listByUid((String) uniqueId, (Object) filters);
YourPerx.interactions.listById((Number) Id, (Object) filters);

// Stores an interaction for a specific user
YourPerx.interactions.storeByEmail((String) emailAddress, (Object) interaction);
YourPerx.interactions.storeByUid((String) uniqueId, (Object) interaction);
YourPerx.interactions.storeById((Number) Id, (Object) interaction);
```
