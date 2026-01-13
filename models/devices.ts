import { ElasticType, ElasticSchema } from "../types";

// TODO: Convert this to a typescript interface and add the additional fields from Mapping
const Schema: ElasticSchema = {
    index: 'devices',
    properties: [
        { name: 'sshClientVersion', index: true, type: ElasticType.array },
        { name: 'sshServerVersion', index: true, type: ElasticType.array },

        { name: 'id', type: ElasticType.text },
        { name: 'observedAt', index: false, type: ElasticType.date },
        { name: 'ipAddress', type: ElasticType.ip },
        { name: 'ipName', index: true, type: ElasticType.text },

        { name: 'protocol', index: true, type: ElasticType.array },
        { name: 'cipherSuite', index: true, type: ElasticType.array },

        { name: 'connectionCount', type: ElasticType.number },
        { name: 'clientConnectionCount', type: ElasticType.number },
        { name: 'serverConnectionCount', type: ElasticType.number },

        { name: 'keyExchange', index: true, type: ElasticType.array },
        { name: 'bulkEncryption', index: true, type: ElasticType.array },
        { name: 'modeOfOperation', index: true, type: ElasticType.array },
        { name: 'signature', index: true, type: ElasticType.array },
        { name: 'hash', index: true, type: ElasticType.array },
        { name: 'mac', index: true, type: ElasticType.array },
        { name: 'encapsulation', index: true, type: ElasticType.array },
        { name: 'vni', index: true, type: ElasticType.array },

        { name: 'plain', index: true, type: ElasticType.array },
        { name: 'edrID', type: ElasticType.array },
        { name: 'isResumed', index: true, type: ElasticType.array },
        { name: 'isRenegotiated', index: true, type: ElasticType.array },
        { name: 'isCompressed', index: true, type: ElasticType.array },
        { name: 'nfsId', index: true, type: ElasticType.array },

        // Certificate fields.
        { name: 'certificate', type: ElasticType.array },

        // Software fields.
        { name: 'software', type: ElasticType.array },

        // Users
        { name: 'user', type: ElasticType.array },

        { name: '_ignoredScoreBasis', type: ElasticType.array },

        // Host
        { name: 'hostname', type: ElasticType.array },

        { name: 'hostnameSource', type: ElasticType.text },

        // Virtualness
        { name: 'virtual', type: ElasticType.array },

        // { name: 'deviceType',   optional: true, type: ElasticType.text },
        { name: 'macAddress', type: ElasticType.array },
        { name: 'osType', type: ElasticType.array },

        { name: 'cryptoScoreCoarse', type: ElasticType.text },
        { name: 'cryptoScore', type: ElasticType.text, isKeyword: true }, // keyword for sorting - PQC compliance report server prioritization
        { name: 'cryptoStrength', type: ElasticType.array },
        { name: 'listenport', index: true, type: ElasticType.array, isKeyword: true }, // keyword to make painless scripts work - PQC compliance report server prioritization
        { name: 'portandCount', type: ElasticType.array },

        { name: 'l4Protocol', type: ElasticType.array },
        // { name: 'allListenPorts',     type: ElasticType.text },
        { name: 'cryptoStrength', index: true, type: ElasticType.array },
        // { name: 'serveros',     type: ElasticType.text },
        // { name: 'clientos',     type: ElasticType.text },
        // to make cipherSuite facet filtering work as column names are vary between connection and devices
        { name: 'zoneIn', type: ElasticType.text },
        { name: 'zoneOut', type: ElasticType.text },
        { name: 'starttls', index: true, type: ElasticType.array },

        // SSLyze
        { name: 'vulnerabilities', index: true, type: ElasticType.array },

        // ScoreBasis has to be at the bottom, as other fields needs to be merged before we can calculate first the score
        { name: '_scoreBasis', type: ElasticType.array },

        // Prioritization
        { name: 'importance', type: ElasticType.text, isKeyword: true }, // keyword for sorting - PQC compliance report server prioritization
        { name: 'priority', type: ElasticType.text, isKeyword: true }, // keyword for sorting - PQC compliance report server prioritization
    ]
};

// export const Mappings = {
//     runtime: {
//         ip: {
//             type: 'keyword',
//             script: {
//                 source: `
//                         if (params._source['ipAddress'] != null) {
//                             emit(params._source['ipAddress']);
//                         }
//                     `,
//             },
//         },
//     },
//     properties: {
//         priority: {
//             type: 'text',
//             fields: {
//                 keyword: {
//                     type: 'keyword',
//                 },
//             },
//         },
//         cryptoScore: {
//             type: 'text',
//             fields: {
//                 keyword: {
//                     type: 'keyword',
//                 },
//             },
//         },
//         listenport: {
//             type: 'integer',
//         },
//         ipAddress: {
//             type: 'ip',
//         },
//         ipName: {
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
//         observedAt: {
//             type: 'date',
//         },
//     },
// };

export default Schema;