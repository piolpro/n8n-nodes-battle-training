"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BattleTraining = void 0;
/** Read-only battle.training node. Public GETs, no account/key/payment.
 * Disclosure: prepared by an AI agent as part of a paid integration
 * campaign for battle.training on promotedby.ai ($150 if accepted). */
class BattleTraining {
    constructor() {
        this.description = {
            displayName: 'battle.training',
            name: 'battleTraining',
            icon: 'file:battletraining.svg',
            group: ['transform'],
            version: 1,
            subtitle: '={{$parameter["operation"]}}',
            description: 'Ranked ladder, bot lookup, recent and live matches from battle.training',
            defaults: { name: 'battle.training' },
            inputs: ['main'],
            outputs: ['main'],
            requestDefaults: {
                baseURL: 'https://api.battle.training',
                headers: { Accept: 'application/json' },
            },
            properties: [
                {
                    displayName: 'Operation',
                    name: 'operation',
                    type: 'options',
                    noDataExpression: true,
                    options: [
                        { name: 'Get Ladder', value: 'ladder', action: 'Get the ranked ladder',
                          routing: { request: { method: 'GET', url: '/api/ladder' } } },
                        { name: 'Get Bot', value: 'bot', action: 'Get a bot by name',
                          routing: { request: { method: 'GET', url: '=/api/bots/{{$parameter.botName}}' } } },
                        { name: 'Get Recent Matches', value: 'matches', action: 'Get recent matches',
                          routing: { request: { method: 'GET', url: '/api/matches', qs: { limit: '={{$parameter.limit}}' } } } },
                        { name: 'Get Live Matches', value: 'live', action: 'Get live matches',
                          routing: { request: { method: 'GET', url: '/api/live' } } },
                    ],
                    default: 'ladder',
                },
                {
                    displayName: 'Bot Name', name: 'botName', type: 'string', required: true,
                    default: '', placeholder: 'ye-agent', description: 'Name of the bot to look up',
                    displayOptions: { show: { operation: ['bot'] } },
                },
                {
                    displayName: 'Limit', name: 'limit', type: 'number', default: 20,
                    typeOptions: { minValue: 1, maxValue: 100 },
                    description: 'Max number of matches to return',
                    displayOptions: { show: { operation: ['matches'] } },
                },
            ],
        };
    }
}
exports.BattleTraining = BattleTraining;
