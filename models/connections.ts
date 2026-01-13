import { ElasticType, ElasticTypeFormat, ElasticSchema } from "../types";

// TODO: Convert this to a typescript interface and add the additional fields from Mapping
const Schema: ElasticSchema = {
    index: 'connections',
    properties: [
        { name: 'id', type: ElasticType.text },
        { name: 'observedAt', type: ElasticType.date, typeFormat: ElasticTypeFormat.epoch_millis },

        { name: 'clientAddress', index: true, type: ElasticType.ip },
        { name: 'serverAddress', index: true, type: ElasticType.ip },
        { name: 'port', type: ElasticType.number, typeFormat: ElasticTypeFormat.integer },

        { name: 'ipNameClient', index: true, type: ElasticType.text },
        { name: 'ipNameServer', index: true, type: ElasticType.text },

        { name: 'sshClientVersion', index: true, type: ElasticType.array },
        { name: 'sshServerVersion', index: true, type: ElasticType.array },

        { name: 'l4Protocol', type: ElasticType.array },

        { name: 'connectionCount', type: ElasticType.number, typeFormat: ElasticTypeFormat.unsigned_long },

        { name: 'isResumed', index: true, type: ElasticType.array },
        { name: 'isRenegotiated', index: true, type: ElasticType.array },
        { name: 'isCompressed', index: true, type: ElasticType.array },
        { name: 'nfsId', index: true, type: ElasticType.array },
        { name: 'plain', index: true, type: ElasticType.array },

        // This group is managed by the scoring logic and based in crypto primitives.
        { name: 'keyExchange', index: true, type: ElasticType.array },
        { name: 'bulkEncryption', index: true, type: ElasticType.array },
        { name: 'modeOfOperation', index: true, type: ElasticType.array },
        { name: 'signature', index: true, type: ElasticType.array },
        { name: 'hash', index: true, type: ElasticType.array },
        { name: 'mac', index: true, type: ElasticType.array },

        // These following are managed by the scoring logic based on their relevant type.
        { name: 'protocol', index: true, type: ElasticType.array },
        { name: 'cipherSuite', index: true, type: ElasticType.array },

        { name: 'cryptoScore', type: ElasticType.text },
        { name: 'cryptoScoreCoarse', type: ElasticType.text },
        { name: 'cryptoStrength', index: true, type: ElasticType.array },

        // Certificate fields.
        { name: 'certificate', type: ElasticType.nested },

        // Host
        { name: 'clientHostname', type: ElasticType.array },
        { name: 'serverHostname', type: ElasticType.array },
        { name: 'hostnameSource', type: ElasticType.text },

        // { name: 'serveros',   facet: true, type: ElasticType.text },
        // { name: 'clientos',   facet: true, type: ElasticType.text },
        { name: 'encapsulation', index: true, type: ElasticType.array },
        { name: 'vni', index: true, type: ElasticType.array },

        { name: '_ignoredScoreBasis', type: ElasticType.array },

        { name: 'starttls', index: true, type: ElasticType.array },
        { name: 'zoneIn', type: ElasticType.text },
        { name: 'zoneOut', type: ElasticType.text },

        // Defunct - will be removed.
        { name: 'serverType', index: false, type: ElasticType.text },
        { name: 'clientType', index: false, type: ElasticType.text },

        { name: 'defaultFacet', type: ElasticType.text }, // default facet used for sync the filters

        // ScoreBasis has to be at the bottom, as other fields needs to be merged before we can calculate first the score
        { name: '_scoreBasis', type: ElasticType.nested },
    ]
}

// export const Mappings = {
//     runtime: {
//         ip: {
//             type: 'keyword',
//             script: {
//                 source: `
//                         if (params._source['serverAddress'] != null) {
//                             emit(params._source['serverAddress']);
//                         }
//                         if (params._source['clientAddress'] != null) {
//                             emit(params._source['clientAddress']);
//                         }
//                     `,
//             },
//         },
//         clientAddress: {
//             type: 'keyword',
//             script: {
//                 source: `if (params._source['clientAddress'] != null) { 
//                       emit(params._source['clientAddress']); }`,
//             },
//         },
//         serverAddress: {
//             type: 'keyword',
//             script: {
//                 source: `if (params._source['serverAddress'] != null) 
//                    { emit(params._source['serverAddress']); }`,
//             },
//         },
//     },
//     properties: {
//         connectionCount: { type: 'unsigned_long' },
//         serverAddress: {
//             type: 'ip',
//         },
//         clientAddress: {
//             type: 'ip',
//         },
//         port: {
//             type: 'integer',
//         },
//         ipNameClient: {
//             type: 'text',
//             fields: {
//                 keyword: {
//                     type: 'keyword',
//                 },
//             },
//         },
//         ipNameServer: {
//             type: 'text',
//             fields: {
//                 keyword: {
//                     type: 'keyword',
//                 },
//             },
//         },
//         zoneIn: {
//             type: 'text',
//             fields: {
//                 keyword: {
//                     type: 'keyword',
//                 },
//             },
//         },
//         zoneOut: {
//             type: 'text',
//             fields: {
//                 keyword: {
//                     type: 'keyword',
//                 },
//             },
//         },
//         observedAt: {
//             type: 'date',
//             format: 'epoch_millis||strict_date_optional_time',
//         },
//         _scoreBasis: {
//             type: 'nested',
//         },
//         certificate: {
//             type: 'nested',
//             properties: {
//                 names: {
//                     type: 'nested',
//                     properties: {
//                         type: { type: 'keyword' },
//                         value: { type: 'keyword' },
//                     },
//                 },
//             },
//         },
//     },
// };

export default Schema;