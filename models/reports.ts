import { ElasticSchema, ElasticType } from "../types";

// TODO: Convert this to a typescript interface and add the additional fields from Mapping
const Schema: ElasticSchema = {
    index: 'reports',
    properties: [
        { name: 'reportID', type: ElasticType.text },
        { name: 'requestTimestamp', type: ElasticType.number },
        { name: 'generationTimestamp', type: ElasticType.number },
        { name: 'requestor', type: ElasticType.text, isKeyword: true },
        { name: 'pdf', type: ElasticType.text }, // base64-encoded
        { name: 'reportType', type: ElasticType.number },
        { name: 'viewId', type: ElasticType.text },
        { name: 'viewName', type: ElasticType.text },
    ]
};

// export const Mappings = {
//     properties: {
//         requestor: {
//             type: 'text',
//             fields: {
//                 keyword: {
//                     type: 'keyword',
//                 },
//             },
//         },
//         pdf: { type: 'text' }, // Base64 string as text
//         reportType: { type: 'integer' },
//         requestTimestamp: { type: 'date' },
//         generationTimestamp: { type: 'date' },
//         status: {
//             type: 'text',
//             fields: {
//                 keyword: {
//                     type: 'keyword',
//                 },
//             },
//         },
//     },
// };

export default Schema;