export const sendJSONResponse = (res, statusCode, payload) => {
    res.setHeader('Content-Type', 'application/json')
    res.setHeader('Access-Control-Allow-Origin', '*') // for CORS
    res.setHeader('Access-Control-Allow-Methods', 'GET') // for CORS
    res.statusCode = statusCode
    res.end(JSON.stringify(payload))
}