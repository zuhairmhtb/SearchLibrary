import { ElasticSchema, ElasticType } from "../types";

// TODO: Convert this to a typescript interface and add the additional fields from Mapping
const Schema: ElasticSchema = {
    index: 'cryptoAssets',
    properties: [
        { name: 'id', type: ElasticType.text },
        { name: 'createdDate', type: ElasticType.date },
        // { name: 'createdDate',  type: ElasticType.date },
        { name: 'port', type: ElasticType.number },
        { name: 'status', type: ElasticType.text },
        { name: 'spec', type: ElasticType.text },
        { name: 'source', type: ElasticType.text },
        { name: 'sourceType', type: ElasticType.text },
        { name: 'usage', type: ElasticType.text },
        { name: 'specFriendlyName', type: ElasticType.text },
        { name: 'usageFriendlyName', type: ElasticType.text },
        { name: 'documentRoot', type: ElasticType.text },
        { name: 'arn', type: ElasticType.text },
        { name: 'manager', type: ElasticType.text },
        { name: 'alias', index: true, type: ElasticType.array },

        // This group is managed by the scoring logic and based in crypto primitives.
        { name: 'protocol', index: true, type: ElasticType.array },
        { name: 'cipherSuite', index: true, type: ElasticType.array },

        { name: 'keyExchange', index: true, type: ElasticType.array },
        { name: 'bulkEncryption', index: true, type: ElasticType.array },
        { name: 'modeOfOperation', index: true, type: ElasticType.array },
        { name: 'signature', index: true, type: ElasticType.array },
        { name: 'hash', index: true, type: ElasticType.array },
        { name: 'mac', index: true, type: ElasticType.array },

        { name: 'cryptoScoreCoarse', type: ElasticType.text },
        { name: 'cryptoScore', type: ElasticType.text, isKeyword: true }, // keyword for sorting - PQC compliance report server prioritization
        { name: 'cryptoStrength', type: ElasticType.array },

        // Certificate fields.
        { name: 'certificate', type: ElasticType.array },

        // Device and keystore context
        { name: 'deviceId', type: ElasticType.text },
        { name: 'ipAddress', type: ElasticType.ip },
        { name: 'keystorePath', type: ElasticType.text },

        // Type: 'certificate' or 'key'
        { name: 'type', type: ElasticType.text },

        // Host
        { name: 'hostname', type: ElasticType.array },
        { name: 'hostnameSource', type: ElasticType.text },

        // Key fields
        { name: 'algorithm', type: ElasticType.text },
        { name: 'bits', type: ElasticType.number },
        { name: 'curve', type: ElasticType.text },

        // CBOM-specific fields
        { name: 'cbomBomRef', type: ElasticType.text },
        { name: 'cbomComponentName', type: ElasticType.text },
        { name: 'cbomComponentVersion', type: ElasticType.text },
        { name: 'cbomComponentType', type: ElasticType.text },
        { name: 'cbomComponentDescription', type: ElasticType.text },
        { name: 'cbomScope', type: ElasticType.text },
        { name: 'cbomPurl', type: ElasticType.text },
        { name: 'cbomBomFormat', type: ElasticType.text },
        { name: 'cbomBomSpecVersion', type: ElasticType.text },
        { name: 'cbomBomSerialNumber', type: ElasticType.text },
        { name: 'cbomBomVersion', type: ElasticType.number },
        { name: 'cbomAlgorithmType', type: ElasticType.text },
        { name: 'cbomAlgorithmPurpose', type: ElasticType.text },
        { name: 'cbomAlgorithmStrength', type: ElasticType.text },
        { name: 'cbomAlgorithmCurve', type: ElasticType.text },
        { name: 'cbomAlgorithmKeySize', type: ElasticType.number },
        { name: 'cbomAlgorithmParameterSetIdentifier', type: ElasticType.text },
        // MODIFIED: Changed from 'managed' to 'arrayMerge' to properly combine connection types
        { name: 'dbConnections', type: ElasticType.array },

        // NEW: For storing tablespace details. Uses 'nested' for accurate querying.
        { name: 'dbTableSpaces', type: ElasticType.nested },

        // NEW: For storing encrypted column groups. Also 'nested'.
        { name: 'dbEncryptedColumns', type: ElasticType.nested },

        { name: '_ignoredScoreBasis', type: ElasticType.array },
        { name: 'observedAt', type: ElasticType.date },
        // ScoreBasis has to be at the bottom, as other fields needs to be merged before we can calculate first the score
        { name: '_scoreBasis', type: ElasticType.array },
    ]
}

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
//         ipAddress: {
//             type: 'ip',
//         },
//     },
// };

export default Schema;