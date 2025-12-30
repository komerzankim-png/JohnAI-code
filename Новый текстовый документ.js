class JohnAI {
    constructor(runtime) {
        this.runtime = runtime;
    }

    getInfo() {
        return {
            id: 'johnAI',
            name: 'Джон ИИ',
            blocks: [
                {
                    opcode: 'analyzeText',
                    blockType: 'reporter',
                    text: 'анализировать текст [TEXT]',
                    arguments: {
                        TEXT: { type: 'string', defaultValue: 'Привет!' }
                    }
                },
                {
                    opcode: 'thinkText',
                    blockType: 'reporter',
                    text: 'обдумать анализ [ANALYSIS]',
                    arguments: {
                        ANALYSIS: { type: 'string', defaultValue: 'нейтрал' }
                    }
                },
                {
                    opcode: 'executeText',
                    blockType: 'command',
                    text: 'выполнить реакцию [THOUGHT]',
                    arguments: {
                        THOUGHT: { type: 'string', defaultValue: 'радость|Привет!' }
                    }
                }
            ]
        };
    }

    analyzeText(args) {
        const text = args.TEXT.toLowerCase();
        let tone = 'нейтрал';

        if (text.includes('счастлив') || text.includes('рад')) tone = 'радость';
        else if (text.includes('груст')) tone = 'грусть';
        else if (text.includes('злюсь')) tone = 'небольшая злость';
        else if (text.includes('страшно')) tone = 'страх';
        else if (text.includes('не понимаю')) tone = 'недопонимание';

        return tone;
    }

    thinkText(args) {
        const tone = args.ANALYSIS;
        let emotion = 'нейтрал';
        let response = 'Привет! Как дела?';

        switch (tone) {
            case 'радость':
                emotion = 'радость';
                response = 'Здорово слышать, что у тебя всё хорошо!';
                break;
            case 'грусть':
                emotion = 'грусть';
                response = 'Мне жаль это слышать… Всё будет хорошо.';
                break;
            case 'небольшая злость':
                emotion = 'небольшая злость';
                response = 'Эх, понимаю твоё раздражение.';
                break;
            case 'страх':
                emotion = 'страх';
                response = 'Не переживай, всё под контролем.';
                break;
            case 'недопонимание':
                emotion = 'недопонимание';
                response = 'Хм… Я не совсем понял, что ты имеешь в виду.';
                break;
        }

        return `${emotion}|${response}`;
    }

    executeText(args) {
        const [emotion, text] = args.THOUGHT.split('|');
        // Здесь можно менять костюм спрайта Джона по эмоции
        console.log(`[Джон - эмоция: ${emotion}] ${text}`);
        alert(`[Джон - эмоция: ${emotion}] ${text}`);
    }
}

module.exports = JohnAI;