"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.helloWorld = void 0;
const helloWorld = (event) => __awaiter(void 0, void 0, void 0, function* () {
    console.log('Received event:', JSON.stringify(event, null, 2));
    const getName = () => {
        var _a, _b;
        if ((_a = event.pathParameters) === null || _a === void 0 ? void 0 : _a.name) {
            return event.pathParameters.name;
        }
        if ((_b = event.queryStringParameters) === null || _b === void 0 ? void 0 : _b.name) {
            return event.queryStringParameters.name;
        }
        return 'World';
    };
    const greetings = 'Hello ' + getName() + '!';
    console.log(greetings);
    return {
        "statusCode": 200,
        "headers": { "content-type": "application/json" },
        body: greetings,
        "isBase64Encoded": false
    };
});
exports.helloWorld = helloWorld;
