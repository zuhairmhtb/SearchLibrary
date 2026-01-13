import { ElasticSchema, ElasticType } from "../types";

// TODO: Convert this to a typescript interface and add the additional fields from Mapping
const Schema: ElasticSchema = {
    index: 'devicePorts',
    properties: [
        { name: 'id', type: ElasticType.text },
        { name: 'observedAt', type: ElasticType.date },

        { name: 'ipAddress', type: ElasticType.ip },
        { name: 'port', type: ElasticType.number },
        { name: 'l4Protocol', type: ElasticType.array },

        { name: 'edrID', type: ElasticType.array },
        { name: 'hostname', type: ElasticType.array },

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

        { name: 'osType', type: ElasticType.array },

        { name: 'starttls', index: true, type: ElasticType.array },

        // SSLyze
        { name: 'vulnerabilities', index: true, type: ElasticType.array },

        { name: '_ignoredScoreBasis', type: ElasticType.array },

        // ScoreBasis has to be at the bottom, as other fields needs to be merged before we can calculate first the score
        { name: '_scoreBasis', type: ElasticType.array },

        { name: 'workloadName', type: ElasticType.text },
    ]
};


// export const Mappings = {
//     properties: {
//         port: {
//             type: 'integer',
//         },
//         ipAddress: {
//             type: 'ip',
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
// }

export default Schema;