import type {Handler} from 'aws-lambda';

type HelloWorldEvent = {
    name?: string;
}

export const helloWorld: Handler<HelloWorldEvent, string> = async (event) => {
    console.log('Received event:', JSON.stringify(event, null, 2));
    console.log('name = ', event.name);

    const name = event.name ?? "World";
    const greetings = 'Hello ' + name + '!';
    console.log(greetings);
    return greetings;
}