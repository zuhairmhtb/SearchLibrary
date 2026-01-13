// TODO: Convert this to a typescript interface and add the additional fields from Mapping

import { ElasticType, ElasticSchema } from "../types";

const Schema: ElasticSchema = {
    index: 'softwares',
    properties: [
        { name: 'id', type: ElasticType.text },

        { name: 'name', type: ElasticType.text },
        { name: 'path', type: ElasticType.text },
        { name: 'version', type: ElasticType.text },

        { name: 'observedAt', type: ElasticType.date },
        { name: 'osType', type: ElasticType.array },

        { name: 'edrID', type: ElasticType.array },
        { name: 'hostname', type: ElasticType.array },
        { name: 'user', type: ElasticType.array },

        { name: 'ipAddress', type: ElasticType.ip },
        { name: 'port', type: ElasticType.number },
        { name: 'l4Protocol', type: ElasticType.array },
        { name: 'sarif_results', type: ElasticType.array },

        { name: 'connectionCount', type: ElasticType.number },

        // These following are managed by the scoring logic based on their relevant type.
        { name: 'protocol', index: true, type: ElasticType.array },
        { name: 'cipherSuite', index: true, type: ElasticType.array },

        { name: 'cryptoScore', type: ElasticType.text },
        { name: 'cryptoScoreCoarse', type: ElasticType.text },
        { name: 'cryptoStrength', type: ElasticType.array },

        { name: 'plain', index: true, type: ElasticType.array },

        // Certificate fields.
        { name: 'certificate', type: ElasticType.array },

        // Software fields.
        { name: 'software', type: ElasticType.array },

        { name: 'starttls', index: true, type: ElasticType.array },

        // SSLyze
        { name: 'vulnerabilities', index: true, type: ElasticType.array },

        { name: '_ignoredScoreBasis', type: ElasticType.array },
        { name: '_scoreBasis', type: ElasticType.array },
        { name: 'workloadName', type: ElasticType.text },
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
//         connectionCount: { type: 'unsigned_long' },
//         ipAddress: {
//             type: 'ip',
//         },
//         port: {
//             type: 'integer',
//         },
//         sarif_results: {
//             type: 'nested',
//             dynamic: true,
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