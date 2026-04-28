import type {APIGatewayProxyEvent, APIGatewayProxyResult, Handler} from 'aws-lambda';

export const helloWorld: Handler<APIGatewayProxyEvent, APIGatewayProxyResult> = async (event) => {
    console.log('Received event:', JSON.stringify(event, null, 2));

    const getName = () => {
        if (event.pathParameters?.name) {
            return event.pathParameters.name;
        }

        if (event.queryStringParameters?.name) {
            return event.queryStringParameters.name;
        }

        return 'World';
    }

    const greetings = 'Hello ' + getName() + '!';
    console.log(greetings);
    return {
        "statusCode": 200,
        "headers": {"content-type": "application/json"},
        body: greetings,
        "isBase64Encoded": false
    };
}