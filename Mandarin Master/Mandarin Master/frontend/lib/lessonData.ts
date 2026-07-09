export type Vocabulary = {
  word: string;
  pinyin: string;
  meaning: string;
};

export type Dialogue = {
  chinese: string;
  pinyin: string;
  english: string;
};

export type DialogueExchange = {
  speaker: 'A' | 'B';
  chinese: string;
  pinyin: string;
  english: string;
};

export type LessonData = {
  chapter_name: {
    chinese: string;
    pinyin: string;
    english: string;
  };
  vocabulary: Vocabulary[];
  dialogues: {
    text1: Dialogue;
    text2: Dialogue;
    text3: Dialogue;
    text4?: Dialogue;
  };
  texts?: {
    text1: { location: string; exchanges: DialogueExchange[] };
    text2: { location: string; exchanges: DialogueExchange[] };
    text3: { location: string; exchanges: DialogueExchange[] };
    text4?: { location: string; exchanges: DialogueExchange[] };
  };
  grammar: string;
  grammarPoints?: { title: string; description: string; example?: string }[];
  exercises: string[];
};

// HSK-1 Lesson Database (Lessons 1-15) - 3 dialogues per lesson
export const lessonDatabase: Record<string, LessonData> = {
  "1": {
    "chapter_name": { "chinese": "你好", "pinyin": "nǐ hǎo", "english": "Hello" },
    "vocabulary": [
      { "word": "你好", "pinyin": "nǐ hǎo", "meaning": "hello" },
      { "word": "您好", "pinyin": "nín hǎo", "meaning": "hello (polite)" },
      { "word": "你们好", "pinyin": "nǐmen hǎo", "meaning": "hello everyone" },
      { "word": "对不起", "pinyin": "duìbuqǐ", "meaning": "sorry" },
      { "word": "没关系", "pinyin": "méiguānxi", "meaning": "it's okay / no problem" }
    ],
    "dialogues": {
      "text1": { "chinese": "你好！你好！", "pinyin": "nǐ hǎo! nǐ hǎo!", "english": "Hello! Hello!" },
      "text2": { "chinese": "您好！你们好！", "pinyin": "nín hǎo! nǐmen hǎo!", "english": "Hello (polite)! Hello everyone!" },
      "text3": { "chinese": "对不起！没关系。", "pinyin": "duìbuqǐ! méiguānxi.", "english": "Sorry! It's okay." }
    },
    "grammar": "Basic greetings: 你好, 您好, 你们好; apologizing and responding: 对不起 / 没关系.",
    "exercises": ["Translate each greeting.", "Write the pinyin for 对不起 and 没关系."]
  },
  "2": {
    "chapter_name": { "chinese": "谢谢", "pinyin": "xièxie", "english": "Thank you" },
    "vocabulary": [
      { "word": "谢谢", "pinyin": "xièxie", "meaning": "thank you" },
      { "word": "不客气", "pinyin": "bù kèqi", "meaning": "you're welcome" },
      { "word": "请", "pinyin": "qǐng", "meaning": "please" },
      { "word": "再见", "pinyin": "zàijiàn", "meaning": "goodbye" },
      { "word": "早上好", "pinyin": "zǎoshang hǎo", "meaning": "good morning" }
    ],
    "dialogues": {
      "text1": { "chinese": "谢谢！不客气。", "pinyin": "xièxie! bù kèqi.", "english": "Thank you! You're welcome." },
      "text2": { "chinese": "请坐！谢谢。", "pinyin": "qǐng zuò! xièxie.", "english": "Please sit! Thank you." },
      "text3": { "chinese": "早上好！谢谢。", "pinyin": "zǎoshang hǎo! xièxie.", "english": "Good morning! Thank you." }
    },
    "grammar": "Use 谢谢 to express thanks and 不客气 to respond politely.",
    "exercises": ["Translate: Thank you and You're welcome.", "Write dialogues using 请 and 谢谢."]
  },
  "3": {
    "chapter_name": { "chinese": "你叫什么名字？", "pinyin": "nǐ jiào shénme míngzi?", "english": "What's your name?" },
    "vocabulary": [
      { "word": "我", "pinyin": "wǒ", "meaning": "I; me" },
      { "word": "你", "pinyin": "nǐ", "meaning": "you" },
      { "word": "他", "pinyin": "tā", "meaning": "he; him" },
      { "word": "她", "pinyin": "tā", "meaning": "she; her" },
      { "word": "名字", "pinyin": "míngzi", "meaning": "name" }
    ],
    "dialogues": {
      "text1": { "chinese": "你叫什么名字？我叫李华。", "pinyin": "nǐ jiào shénme míngzi? wǒ jiào Lǐ Huá.", "english": "What's your name? My name is Li Hua." },
      "text2": { "chinese": "他叫什么名字？他叫王明。", "pinyin": "tā jiào shénme míngzi? tā jiào Wáng Míng.", "english": "What's his name? His name is Wang Ming." },
      "text3": { "chinese": "她是谁？她是我的老师。", "pinyin": "tā shì shéi? tā shì wǒ de lǎoshī.", "english": "Who is she? She is my teacher." }
    },
    "grammar": "Use 叫 to indicate names; question word 谁 to ask about people.",
    "exercises": ["Introduce yourself in Chinese.", "Translate: What is his/her name?"]
  },
  "4": {
    "chapter_name": { "chinese": "她是我的汉语老师", "pinyin": "tā shì wǒ de hànyǔ lǎoshī", "english": "She is my Chinese teacher" },
    "vocabulary": [
      { "word": "她", "pinyin": "tā", "meaning": "she; her" },
      { "word": "老师", "pinyin": "lǎoshī", "meaning": "teacher" },
      { "word": "学生", "pinyin": "xuésheng", "meaning": "student" },
      { "word": "汉语", "pinyin": "hànyǔ", "meaning": "Chinese language" },
      { "word": "我的", "pinyin": "wǒ de", "meaning": "my; mine" }
    ],
    "dialogues": {
      "text1": { "chinese": "她是我的汉语老师。", "pinyin": "tā shì wǒ de hànyǔ lǎoshī.", "english": "She is my Chinese teacher." },
      "text2": { "chinese": "他是学生吗？是，他是学生。", "pinyin": "tā shì xuésheng ma? shì, tā shì xuésheng.", "english": "Is he a student? Yes, he is a student." },
      "text3": { "chinese": "她是谁？她是老师。", "pinyin": "tā shì shéi? tā shì lǎoshī.", "english": "Who is she? She is the teacher." }
    },
    "grammar": "Use 是 to link subject and identity; 吗 forms yes/no questions.",
    "exercises": ["Ask if someone is a teacher or student.", "Write: She is my teacher."]
  },
  "5": {
    "chapter_name": { "chinese": "她女儿今年二十岁", "pinyin": "tā nǚ'er jīnnián èrshí suì", "english": "Her daughter is 20 years old this year" },
    "vocabulary": [
      { "word": "女儿", "pinyin": "nǚ'er", "meaning": "daughter" },
      { "word": "儿子", "pinyin": "érzi", "meaning": "son" },
      { "word": "今年", "pinyin": "jīnnián", "meaning": "this year" },
      { "word": "岁", "pinyin": "suì", "meaning": "years old" },
      { "word": "多大", "pinyin": "duō dà", "meaning": "how old" }
    ],
    "dialogues": {
      "text1": { "chinese": "她女儿今年二十岁。", "pinyin": "tā nǚ'er jīnnián èrshí suì.", "english": "Her daughter is 20 years old this year." },
      "text2": { "chinese": "你儿子多大？他今年十八岁。", "pinyin": "nǐ érzi duō dà? tā jīnnián shíbā suì.", "english": "How old is your son? He is 18 years old this year." },
      "text3": { "chinese": "你多大了？我今年二十五岁。", "pinyin": "nǐ duō dà le? wǒ jīnnián èrshíwǔ suì.", "english": "How old are you? I am 25 years old this year." }
    },
    "grammar": "Use 多大 to ask age; state age with number + 岁.",
    "exercises": ["Ask someone's age.", "Write: My daughter is 10 years old."]
  },
  "6": {
    "chapter_name": { "chinese": "我会说汉语", "pinyin": "wǒ huì shuō hànyǔ", "english": "I can speak Chinese" },
    "vocabulary": [
      { "word": "会", "pinyin": "huì", "meaning": "can; to know how to" },
      { "word": "说", "pinyin": "shuō", "meaning": "to speak" },
      { "word": "汉语", "pinyin": "hànyǔ", "meaning": "Chinese language" },
      { "word": "英语", "pinyin": "yīngyǔ", "meaning": "English language" },
      { "word": "一点儿", "pinyin": "yīdiǎnr", "meaning": "a little" }
    ],
    "dialogues": {
      "text1": { "chinese": "我会说汉语。", "pinyin": "wǒ huì shuō hànyǔ.", "english": "I can speak Chinese." },
      "text2": { "chinese": "你会说英语吗？会一点儿。", "pinyin": "nǐ huì shuō yīngyǔ ma? huì yīdiǎnr.", "english": "Can you speak English? A little." },
      "text3": { "chinese": "他会说汉语吗？不会。", "pinyin": "tā huì shuō hànyǔ ma? bù huì.", "english": "Can he speak Chinese? No." }
    },
    "grammar": "Use 会 to express ability; add 一点儿 to indicate small degree.",
    "exercises": ["Ask if someone can speak a language.", "Write: I can speak English."]
  },
  "7": {
    "chapter_name": { "chinese": "今天几号？", "pinyin": "jīntiān jǐ hào?", "english": "What's the date today?" },
    "vocabulary": [
      { "word": "今天", "pinyin": "jīntiān", "meaning": "today" },
      { "word": "号", "pinyin": "hào", "meaning": "day of the month" },
      { "word": "星期", "pinyin": "xīngqī", "meaning": "week" },
      { "word": "月", "pinyin": "yuè", "meaning": "month" },
      { "word": "年", "pinyin": "nián", "meaning": "year" }
    ],
    "dialogues": {
      "text1": { "chinese": "今天几号？今天十五号。", "pinyin": "jīntiān jǐ hào? jīntiān shíwǔ hào.", "english": "What's the date today? It's the 15th." },
      "text2": { "chinese": "今天星期几？今天星期三。", "pinyin": "jīntiān xīngqī jǐ? jīntiān xīngqīsān.", "english": "What day is today? It's Wednesday." },
      "text3": { "chinese": "今天几月几号？今天三月八号。", "pinyin": "jīntiān jǐ yuè jǐ hào? jīntiān sān yuè bā hào.", "english": "What's the date today? It's March 8th." }
    },
    "grammar": "Use 几号 to ask the date; 星期几 to ask the day of the week.",
    "exercises": ["Ask today's date.", "Write: Today is Monday."]
  },
  "8": {
    "chapter_name": { "chinese": "我想喝茶", "pinyin": "wǒ xiǎng hē chá", "english": "I want to drink tea" },
    "vocabulary": [
      { "word": "想", "pinyin": "xiǎng", "meaning": "to want; to think" },
      { "word": "喝", "pinyin": "hē", "meaning": "to drink" },
      { "word": "茶", "pinyin": "chá", "meaning": "tea" },
      { "word": "咖啡", "pinyin": "kāfēi", "meaning": "coffee" },
      { "word": "水", "pinyin": "shuǐ", "meaning": "water" }
    ],
    "dialogues": {
      "text1": { "chinese": "我想喝茶。", "pinyin": "wǒ xiǎng hē chá.", "english": "I want to drink tea." },
      "text2": { "chinese": "你想喝什么？我想喝咖啡。", "pinyin": "nǐ xiǎng hē shénme? wǒ xiǎng hē kāfēi.", "english": "What do you want to drink? I want to drink coffee." },
      "text3": { "chinese": "你想喝水吗？是的，我想喝水。", "pinyin": "nǐ xiǎng hē shuǐ ma? shì de, wǒ xiǎng hē shuǐ.", "english": "Do you want to drink water? Yes, I want to drink water." }
    },
    "grammar": "Use 想 + verb to express desire; 喝 is the verb for drinking.",
    "exercises": ["Ask what someone wants to drink.", "Write: I want to drink tea/coffee."]
  },
  "9": {
    "chapter_name": { "chinese": "你儿子在哪儿工作？", "pinyin": "nǐ érzi zài nǎr gōngzuò?", "english": "Where does your son work?" },
    "vocabulary": [
      { "word": "在", "pinyin": "zài", "meaning": "at; in" },
      { "word": "哪儿", "pinyin": "nǎr", "meaning": "where" },
      { "word": "工作", "pinyin": "gōngzuò", "meaning": "to work; work" },
      { "word": "学校", "pinyin": "xuéxiào", "meaning": "school" },
      { "word": "医院", "pinyin": "yīyuàn", "meaning": "hospital" }
    ],
    "dialogues": {
      "text1": { "chinese": "你儿子在哪儿工作？他在医院工作。", "pinyin": "nǐ érzi zài nǎr gōngzuò? tā zài yīyuàn gōngzuò.", "english": "Where does your son work? He works at the hospital." },
      "text2": { "chinese": "你在哪儿工作？我在学校工作。", "pinyin": "nǐ zài nǎr gōngzuò? wǒ zài xuéxiào gōngzuò.", "english": "Where do you work? I work at school." },
      "text3": { "chinese": "她在哪里工作？她在北京工作。", "pinyin": "tā zài nǎlǐ gōngzuò? tā zài běijīng gōngzuò.", "english": "Where does she work? She works in Beijing." }
    },
    "grammar": "Use 在 + location + verb to indicate where action takes place.",
    "exercises": ["Ask where someone works.", "Write: I work at a hospital."]
  },
  "10": {
    "chapter_name": { "chinese": "我能坐这儿吗？", "pinyin": "wǒ néng zuò zhèr ma?", "english": "May I sit here?" },
    "vocabulary": [
      { "word": "能", "pinyin": "néng", "meaning": "can; may" },
      { "word": "坐", "pinyin": "zuò", "meaning": "to sit" },
      { "word": "这儿", "pinyin": "zhèr", "meaning": "here" },
      { "word": "那儿", "pinyin": "nàr", "meaning": "there" },
      { "word": "可以", "pinyin": "kěyǐ", "meaning": "may; can" }
    ],
    "dialogues": {
      "text1": { "chinese": "我能坐这儿吗？可以。", "pinyin": "wǒ néng zuò zhèr ma? kěyǐ.", "english": "May I sit here? Yes." },
      "text2": { "chinese": "你能坐那儿吗？不能。", "pinyin": "nǐ néng zuò nàr ma? bù néng.", "english": "Can you sit there? No." },
      "text3": { "chinese": "他可以坐这里吗？可以，他可以坐这里。", "pinyin": "tā kěyǐ zuò zhèlǐ ma? kěyǐ, tā kěyǐ zuò zhèlǐ.", "english": "May he sit here? Yes, he may." }
    },
    "grammar": "Use 能 or 可以 to ask for permission.",
    "exercises": ["Ask politely if you can sit somewhere.", "Write sentences: Can I sit here?"]
  },
  "11": {
    "chapter_name": { "chinese": "现在几点？", "pinyin": "xiànzài jǐ diǎn?", "english": "What time is it now?" },
    "vocabulary": [
      { "word": "现在", "pinyin": "xiànzài", "meaning": "now" },
      { "word": "点", "pinyin": "diǎn", "meaning": "o'clock" },
      { "word": "分", "pinyin": "fēn", "meaning": "minute" },
      { "word": "早上", "pinyin": "zǎoshang", "meaning": "morning" },
      { "word": "晚上", "pinyin": "wǎnshang", "meaning": "evening" }
    ],
    "dialogues": {
      "text1": { "chinese": "现在几点？现在八点。", "pinyin": "xiànzài jǐ diǎn? xiànzài bā diǎn.", "english": "What time is it now? It's 8 o'clock." },
      "text2": { "chinese": "现在几点？现在九点半。", "pinyin": "xiànzài jǐ diǎn? xiànzài jiǔ diǎn bàn.", "english": "What time is it now? It's 9:30." },
      "text3": { "chinese": "你几点去上班？我七点去。", "pinyin": "nǐ jǐ diǎn qù shàngbān? wǒ qī diǎn qù.", "english": "What time do you go to work? I go at 7 o'clock." }
    },
    "grammar": "Use 几点 to ask time; add 半 for half past the hour.",
    "exercises": ["Ask the time and answer.", "Write sentences: I go to work at 8 o'clock."]
  },
  "12": {
    "chapter_name": { "chinese": "明天天气怎么样？", "pinyin": "míngtiān tiānqì zěnmeyàng?", "english": "How is the weather tomorrow?" },
    "vocabulary": [
      { "word": "明天", "pinyin": "míngtiān", "meaning": "tomorrow" },
      { "word": "天气", "pinyin": "tiānqì", "meaning": "weather" },
      { "word": "怎么样", "pinyin": "zěnmeyàng", "meaning": "how about; how is it" },
      { "word": "冷", "pinyin": "lěng", "meaning": "cold" },
      { "word": "热", "pinyin": "rè", "meaning": "hot" }
    ],
    "dialogues": {
      "text1": { "chinese": "明天天气怎么样？明天会下雨。", "pinyin": "míngtiān tiānqì zěnmeyàng? míngtiān huì xià yǔ.", "english": "How is the weather tomorrow? It will rain tomorrow." },
      "text2": { "chinese": "今天很冷，明天会热吗？会。", "pinyin": "jīntiān hěn lěng, míngtiān huì rè ma? huì.", "english": "It's cold today. Will it be hot tomorrow? Yes." },
      "text3": { "chinese": "明天天气怎么样？晴天。", "pinyin": "míngtiān tiānqì zěnmeyàng? qíngtiān.", "english": "How is the weather tomorrow? Sunny." }
    },
    "grammar": "Use 怎么样 to ask about weather; 会 indicates future occurrence.",
    "exercises": ["Ask about tomorrow's weather.", "Write sentences using 今天 and 明天."]
  },
  "13": {
    "chapter_name": { "chinese": "他在学做中国菜呢", "pinyin": "tā zài xué zuò zhōngguó cài ne", "english": "He is learning to cook Chinese food" },
    "vocabulary": [
      { "word": "学", "pinyin": "xué", "meaning": "to learn" },
      { "word": "做", "pinyin": "zuò", "meaning": "to do; to make" },
      { "word": "中国菜", "pinyin": "zhōngguó cài", "meaning": "Chinese food" },
      { "word": "在", "pinyin": "zài", "meaning": "indicates action in progress" },
      { "word": "呢", "pinyin": "ne", "meaning": "particle indicating ongoing action" }
    ],
    "dialogues": {
      "text1": { "chinese": "他在学做中国菜呢。", "pinyin": "tā zài xué zuò zhōngguó cài ne.", "english": "He is learning to cook Chinese food." },
      "text2": { "chinese": "你在学做什么？我在学做中国菜。", "pinyin": "nǐ zài xué zuò shénme? wǒ zài xué zuò zhōngguó cài.", "english": "What are you learning to cook? I'm learning to cook Chinese food." },
      "text3": { "chinese": "他在做作业吗？不，他在学做菜。", "pinyin": "tā zài zuò zuòyè ma? bù, tā zài xué zuò cài.", "english": "Is he doing homework? No, he's learning to cook." }
    },
    "grammar": "Use 在 + verb + 呢 to indicate ongoing action.",
    "exercises": ["Describe what someone is doing.", "Write: I am learning to cook."]
  },
  "14": {
    "chapter_name": { "chinese": "她买了不少衣服", "pinyin": "tā mǎi le bù shǎo yīfu", "english": "She has bought quite a few clothes" },
    "vocabulary": [
      { "word": "买", "pinyin": "mǎi", "meaning": "to buy" },
      { "word": "了", "pinyin": "le", "meaning": "particle indicating completed action" },
      { "word": "不少", "pinyin": "bù shǎo", "meaning": "quite a few; many" },
      { "word": "衣服", "pinyin": "yīfu", "meaning": "clothes" },
      { "word": "商店", "pinyin": "shāngdiàn", "meaning": "store; shop" }
    ],
    "dialogues": {
      "text1": { "chinese": "她买了不少衣服。", "pinyin": "tā mǎi le bù shǎo yīfu.", "english": "She has bought quite a few clothes." },
      "text2": { "chinese": "你买了什么？我买了书和衣服。", "pinyin": "nǐ mǎi le shénme? wǒ mǎi le shū hé yīfu.", "english": "What did you buy? I bought books and clothes." },
      "text3": { "chinese": "他买了很多东西吗？是，他买了很多东西。", "pinyin": "tā mǎi le hěn duō dōngxi ma? shì, tā mǎi le hěn duō dōngxi.", "english": "Did he buy a lot? Yes, he bought a lot." }
    },
    "grammar": "Use 了 after a verb to indicate completed action; 不少 indicates quantity.",
    "exercises": ["Ask: What did she buy?", "Write: I bought books and clothes."]
  },
  "15": {
    "chapter_name": { "chinese": "我是坐飞机来的", "pinyin": "wǒ shì zuò fēijī lái de", "english": "I came here by air" },
    "vocabulary": [
      { "word": "坐", "pinyin": "zuò", "meaning": "to take (transportation)" },
      { "word": "飞机", "pinyin": "fēijī", "meaning": "airplane" },
      { "word": "来", "pinyin": "lái", "meaning": "to come" },
      { "word": "火车", "pinyin": "huǒchē", "meaning": "train" },
      { "word": "汽车", "pinyin": "qìchē", "meaning": "car; bus" }
    ],
    "dialogues": {
      "text1": { "chinese": "我是坐飞机来的。", "pinyin": "wǒ shì zuò fēijī lái de.", "english": "I came here by air." },
      "text2": { "chinese": "你怎么来的？我坐火车来的。", "pinyin": "nǐ zěnme lái de? wǒ zuò huǒchē lái de.", "english": "How did you come here? I came by train." },
      "text3": { "chinese": "他是坐汽车来的？不是，他是坐飞机来的。", "pinyin": "tā shì zuò qìchē lái de? bù shì, tā shì zuò fēijī lái de.", "english": "Did he come by car? No, he came by airplane." }
    },
    "grammar": "Use 是…来的 to indicate how someone arrived; 坐 + transportation indicates travel method.",
    "exercises": ["Ask: How did you come here?", "Write: I came here by bus/plane/train."]
  },

  // ─── HSK-2 Lessons (keys: "2-1" through "2-15") ───────────────────────────
  "2-1": {
    "chapter_name": { "chinese": "九月去北京旅游最好", "pinyin": "Jiǔyuè qù Běijīng lǚyóu zuì hǎo", "english": "September is the best time to visit Beijing" },
    "vocabulary": [
      { "word": "旅游", "pinyin": "lǚyóu", "meaning": "travel, trip" },
      { "word": "觉得", "pinyin": "juéde", "meaning": "to think, to feel" },
      { "word": "最", "pinyin": "zuì", "meaning": "most, to the highest degree" },
      { "word": "为什么", "pinyin": "wèishénme", "meaning": "why" },
      { "word": "也", "pinyin": "yě", "meaning": "also, too" },
      { "word": "运动", "pinyin": "yùndòng", "meaning": "sport, exercise" },
      { "word": "踢足球", "pinyin": "tī zúqiú", "meaning": "play soccer" },
      { "word": "一起", "pinyin": "yìqǐ", "meaning": "together" },
      { "word": "要", "pinyin": "yào", "meaning": "to want, to need" },
      { "word": "新", "pinyin": "xīn", "meaning": "new" },
      { "word": "它", "pinyin": "tā", "meaning": "it" },
      { "word": "眼睛", "pinyin": "yǎnjing", "meaning": "eye" }
    ],
    "dialogues": {
      "text1": {
        "chinese": "我要去北京旅游，你觉得什么时候去最好？——九月去北京旅游最好。——为什么？——因为九月的北京天气不冷也不热。",
        "pinyin": "Wǒ yào qù Běijīng lǚyóu, nǐ juéde shénme shíhou qù zuì hǎo? — Jiǔyuè qù Běijīng lǚyóu zuì hǎo. — Wèishénme? — Yīnwèi jiǔyuè de Běijīng tiānqì bù lěng yě bú rè.",
        "english": "I'm going to Beijing for a trip. When do you think is the best time to go? — September. — Why? — Because the weather in Beijing in September is neither cold nor hot."
      },
      "text2": {
        "chinese": "你喜欢什么运动？——我最喜欢踢足球。——下午我们一起去踢足球吧。——好啊。",
        "pinyin": "Nǐ xǐhuan shénme yùndòng? — Wǒ zuì xǐhuan tī zúqiú. — Xiàwǔ wǒmen yìqǐ qù tī zúqiú ba. — Hǎo a.",
        "english": "What sport do you like? — I like playing soccer the most. — Let's go play soccer together this afternoon. — Okay."
      },
      "text3": {
        "chinese": "我们要不要买几个新的椅子？——好啊。什么时候去买？——明天下午怎么样？你一点能回来吗？——能回来。",
        "pinyin": "Wǒmen yào bú yào mǎi jǐ ge xīn de yǐzi? — Hǎo a. Shénme shíhou qù mǎi? — Míngtiān xiàwǔ zěnmeyàng? Nǐ yì diǎn néng huílái ma? — Néng huílái.",
        "english": "Should we buy a few new chairs? — Okay. When shall we go buy them? — How about tomorrow afternoon? Can you be back at one? — I can."
      },
      "text4": {
        "chinese": "桌子下面有个猫。——那是我的猫，它叫花花。——它很漂亮。——是啊，我觉得它的眼睛最漂亮。——它多大了？——六个多月。",
        "pinyin": "Zhuōzi xiàmiàn yǒu ge māo. — Nà shì wǒ de māo, tā jiào Huāhua. — Tā hěn piàoliang. — Shì a, wǒ juéde tā de yǎnjing zuì piàoliang. — Tā duō dà le? — Liù ge duō yuè.",
        "english": "There is a cat under the table. — That's my cat; its name is Huahua. — It is very beautiful. — Yes, I think its eyes are the most beautiful. — How old is it? — More than six months."
      }
    },
    "texts": {
      "text1": {
        "location": "In the school",
        "exchanges": [
          { "speaker": "A", "chinese": "我要去北京旅游，你觉得什么时候去最好？", "pinyin": "Wǒ yào qù Běijīng lǚyóu, nǐ juéde shénme shíhou qù zuì hǎo?", "english": "I'm going to Beijing for a trip. When do you think is the best time to go?" },
          { "speaker": "B", "chinese": "九月去北京旅游最好。", "pinyin": "Jiǔyuè qù Běijīng lǚyóu zuì hǎo.", "english": "September is the best time to visit Beijing." },
          { "speaker": "A", "chinese": "为什么？", "pinyin": "Wèishénme?", "english": "Why?" },
          { "speaker": "B", "chinese": "因为九月的北京天气不冷也不热。", "pinyin": "Yīnwèi jiǔyuè de Běijīng tiānqì bù lěng yě bú rè.", "english": "Because the weather in Beijing in September is neither cold nor hot." }
        ]
      },
      "text2": {
        "location": "In the school",
        "exchanges": [
          { "speaker": "A", "chinese": "你喜欢什么运动？", "pinyin": "Nǐ xǐhuan shénme yùndòng?", "english": "What sport do you like?" },
          { "speaker": "B", "chinese": "我最喜欢踢足球。", "pinyin": "Wǒ zuì xǐhuan tī zúqiú.", "english": "I like playing soccer the most." },
          { "speaker": "A", "chinese": "下午我们一起去踢足球吧。", "pinyin": "Xiàwǔ wǒmen yìqǐ qù tī zúqiú ba.", "english": "Let's go play soccer together this afternoon." },
          { "speaker": "B", "chinese": "好啊。", "pinyin": "Hǎo a.", "english": "Okay." }
        ]
      },
      "text3": {
        "location": "In the room",
        "exchanges": [
          { "speaker": "A", "chinese": "我们要不要买几个新的椅子？", "pinyin": "Wǒmen yào bú yào mǎi jǐ ge xīn de yǐzi?", "english": "Should we buy a few new chairs?" },
          { "speaker": "B", "chinese": "好啊。什么时候去买？", "pinyin": "Hǎo a. Shénme shíhou qù mǎi?", "english": "Okay. When shall we go buy them?" },
          { "speaker": "A", "chinese": "明天下午怎么样？你一点能回来吗？", "pinyin": "Míngtiān xiàwǔ zěnmeyàng? Nǐ yì diǎn néng huílái ma?", "english": "How about tomorrow afternoon? Can you be back at one o'clock?" },
          { "speaker": "B", "chinese": "能回来。", "pinyin": "Néng huílái.", "english": "I can." }
        ]
      },
      "text4": {
        "location": "In the room",
        "exchanges": [
          { "speaker": "A", "chinese": "桌子下面有个猫。", "pinyin": "Zhuōzi xiàmiàn yǒu ge māo.", "english": "There is a cat under the table." },
          { "speaker": "B", "chinese": "那是我的猫，它叫花花。", "pinyin": "Nà shì wǒ de māo, tā jiào Huāhua.", "english": "That's my cat; its name is Huahua." },
          { "speaker": "A", "chinese": "它很漂亮。", "pinyin": "Tā hěn piàoliang.", "english": "It is very beautiful." },
          { "speaker": "B", "chinese": "是啊，我觉得它的眼睛最漂亮。", "pinyin": "Shì a, wǒ juéde tā de yǎnjing zuì piàoliang.", "english": "Yes, I think its eyes are the most beautiful." },
          { "speaker": "A", "chinese": "它多大了？", "pinyin": "Tā duō dà le?", "english": "How old is it?" },
          { "speaker": "B", "chinese": "六个多月。", "pinyin": "Liù ge duō yuè.", "english": "More than six months." }
        ]
      }
    },
    "grammar": "Superlative 最 (zuì): placed before an adjective/psychological verb to mean 'the most' (e.g., 最好 — best, 最喜欢 — like most). Approximate number 几 (jǐ): followed by a measure word to indicate an indefinite small number less than ten.",
    "grammarPoints": [
      { "title": "Superlative 最 (zuì)", "description": "Place 最 before an adjective or psychological verb to form the superlative.", "example": "九月去北京旅游最好。— September is the best time to visit Beijing." },
      { "title": "Approximate number 几 (jǐ)", "description": "几 + measure word indicates 'a few / several' (an indefinite number under ten).", "example": "买几个新的椅子 — buy a few new chairs" }
    ],
    "exercises": [
      "Translate: When do you think is the best time to visit Shanghai?",
      "Use 最 to compare three seasons: spring, summer, and autumn.",
      "Make a sentence using 几 + measure word.",
      "Describe your favorite sport using 最喜欢."
    ]
  },
  "2-2": {
    "chapter_name": { "chinese": "我每天六点起床", "pinyin": "Wǒ měitiān liù diǎn qǐchuáng", "english": "I get up at six every day" },
    "vocabulary": [
      { "word": "生病", "pinyin": "shēngbìng", "meaning": "to fall ill" },
      { "word": "每", "pinyin": "měi", "meaning": "every, each" },
      { "word": "早上", "pinyin": "zǎoshang", "meaning": "morning" },
      { "word": "跑步", "pinyin": "pǎobù", "meaning": "to run, to jog" },
      { "word": "起床", "pinyin": "qǐchuáng", "meaning": "to get up" },
      { "word": "药", "pinyin": "yào", "meaning": "medicine" },
      { "word": "身体", "pinyin": "shēntǐ", "meaning": "body, health" },
      { "word": "出院", "pinyin": "chūyuàn", "meaning": "to leave hospital" },
      { "word": "高", "pinyin": "gāo", "meaning": "tall" },
      { "word": "米", "pinyin": "mǐ", "meaning": "meter" },
      { "word": "知道", "pinyin": "zhīdào", "meaning": "to know" },
      { "word": "休息", "pinyin": "xiūxi", "meaning": "to rest" },
      { "word": "忙", "pinyin": "máng", "meaning": "busy" },
      { "word": "时间", "pinyin": "shíjiān", "meaning": "time" }
    ],
    "dialogues": {
      "text1": {
        "chinese": "你很少生病，是不是喜欢运动？——是啊，我每天早上都要出去跑步。——你每天几点起床？——我每天六点起床。",
        "pinyin": "Nǐ hěn shǎo shēngbìng, shì bú shì xǐhuan yùndòng? — Shì a, wǒ měitiān zǎoshang dōu yào chūqu pǎobù. — Nǐ měitiān jǐ diǎn qǐchuáng? — Wǒ měitiān liù diǎn qǐchuáng.",
        "english": "You seldom get sick — do you like sports? — Yes, I go out for a run every morning. — What time do you get up every day? — I get up at six every day."
      },
      "text2": {
        "chinese": "吃药了吗？现在身体怎么样？——吃了。现在好多了。——什么时候能出院？——医生说下个星期。",
        "pinyin": "Chī yào le ma? Xiànzài shēntǐ zěnmeyàng? — Chī le. Xiànzài hǎo duō le. — Shénme shíhou néng chūyuàn? — Yīshēng shuō xià ge xīngqī.",
        "english": "Have you taken your medicine? How is your health now? — I have. Much better now. — When can you leave the hospital? — The doctor says next week."
      },
      "text3": {
        "chinese": "大卫今年多大？——二十多岁。——他多高？——一米八几。——你怎么知道这么多？——他是我同学。",
        "pinyin": "Dàwèi jīnnián duō dà? — Èrshí duō suì. — Tā duō gāo? — Yì mǐ bā jǐ. — Nǐ zěnme zhīdào zhème duō? — Tā shì wǒ tóngxué.",
        "english": "How old is David this year? — More than twenty. — How tall is he? — More than 1.8 meters. — How do you know so much? — He is my classmate."
      },
      "text4": {
        "chinese": "张老师星期六也不休息啊？——是啊，他这几天很忙，没有时间休息。——那会很累吧？——他每天回来都很累。",
        "pinyin": "Zhāng lǎoshī xīngqīliù yě bù xiūxi a? — Shì a, tā zhè jǐ tiān hěn máng, méiyǒu shíjiān xiūxi. — Nà huì hěn lèi ba? — Tā měitiān huílái dōu hěn lèi.",
        "english": "Doesn't Teacher Zhang rest on Saturdays either? — Yes, he's been very busy these days and has no time to rest. — That must be very tiring. — He is very tired every day when he returns."
      }
    },
    "texts": {
      "text1": {
        "location": "On the sports ground",
        "exchanges": [
          { "speaker": "A", "chinese": "你很少生病，是不是喜欢运动？", "pinyin": "Nǐ hěn shǎo shēngbìng, shì bú shì xǐhuan yùndòng?", "english": "You seldom get sick. Do you like sports?" },
          { "speaker": "B", "chinese": "是啊，我每天早上都要出去跑步。", "pinyin": "Shì a, wǒ měitiān zǎoshang dōu yào chūqu pǎobù.", "english": "Yes, I go out for a run every morning." },
          { "speaker": "A", "chinese": "你每天几点起床？", "pinyin": "Nǐ měitiān jǐ diǎn qǐchuáng?", "english": "What time do you get up every day?" },
          { "speaker": "B", "chinese": "我每天六点起床。", "pinyin": "Wǒ měitiān liù diǎn qǐchuáng.", "english": "I get up at six every day." }
        ]
      },
      "text2": {
        "location": "In the hospital",
        "exchanges": [
          { "speaker": "A", "chinese": "吃药了吗？现在身体怎么样？", "pinyin": "Chī yào le ma? Xiànzài shēntǐ zěnmeyàng?", "english": "Have you taken your medicine? How is your health now?" },
          { "speaker": "B", "chinese": "吃了。现在好多了。", "pinyin": "Chī le. Xiànzài hǎo duō le.", "english": "I have. It's much better now." },
          { "speaker": "A", "chinese": "什么时候能出院？", "pinyin": "Shénme shíhou néng chūyuàn?", "english": "When can you leave the hospital?" },
          { "speaker": "B", "chinese": "医生说下个星期。", "pinyin": "Yīshēng shuō xià ge xīngqī.", "english": "The doctor says next week." }
        ]
      },
      "text3": {
        "location": "In the playground",
        "exchanges": [
          { "speaker": "A", "chinese": "大卫今年多大？", "pinyin": "Dàwèi jīnnián duō dà?", "english": "How old is David this year?" },
          { "speaker": "B", "chinese": "二十多岁。", "pinyin": "Èrshí duō suì.", "english": "More than twenty years old." },
          { "speaker": "A", "chinese": "他多高？", "pinyin": "Tā duō gāo?", "english": "How tall is he?" },
          { "speaker": "B", "chinese": "一米八几。", "pinyin": "Yì mǐ bā jǐ.", "english": "More than 1.8 meters." },
          { "speaker": "A", "chinese": "你怎么知道这么多？", "pinyin": "Nǐ zěnme zhīdào zhème duō?", "english": "How do you know so much?" },
          { "speaker": "B", "chinese": "他是我同学。", "pinyin": "Tā shì wǒ tóngxué.", "english": "He is my classmate." }
        ]
      },
      "text4": {
        "location": "In the room",
        "exchanges": [
          { "speaker": "A", "chinese": "张老师星期六也不休息啊？", "pinyin": "Zhāng lǎoshī xīngqīliù yě bù xiūxi a?", "english": "Doesn't Teacher Zhang rest on Saturdays either?" },
          { "speaker": "B", "chinese": "是啊，他这几天很忙，没有时间休息。", "pinyin": "Shì a, tā zhè jǐ tiān hěn máng, méiyǒu shíjiān xiūxi.", "english": "Yes, he has been very busy these days and has no time to rest." },
          { "speaker": "A", "chinese": "那会很累吧？", "pinyin": "Nà huì hěn lèi ba?", "english": "That must be very tiring." },
          { "speaker": "B", "chinese": "他每天回来都很累。", "pinyin": "Tā měitiān huílái dōu hěn lèi.", "english": "He is very tired every day when he returns." }
        ]
      }
    },
    "grammar": "Interrogative 多 (duō) + adjective asks about degree: 多大 (how old), 多高 (how tall). Approximate 多 (duō) after a numeral-measure phrase means 'more than': 二十多岁 (more than 20 years old).",
    "grammarPoints": [
      { "title": "Interrogative 多 (duō) — how + adj", "description": "多 before an adjective asks about the degree of that quality.", "example": "他多高？— How tall is he?" },
      { "title": "Approximate 多 (duō) — more than", "description": "多 after a numeral-measure phrase indicates slightly more than the stated amount.", "example": "二十多岁 — more than twenty years old" }
    ],
    "exercises": [
      "Ask how old and how tall your friend is.",
      "Describe your morning routine using 每天 and 都.",
      "Translate: The doctor says I can leave the hospital next Monday.",
      "Make a sentence about someone being too busy to rest."
    ]
  },
  "2-3": {
    "chapter_name": { "chinese": "左边那个红色的是我的", "pinyin": "Zuǒbiān nàge hóngsè de shì wǒ de", "english": "The red one on the left is mine" },
    "vocabulary": [
      { "word": "手表", "pinyin": "shǒubiǎo", "meaning": "wristwatch" },
      { "word": "千", "pinyin": "qiān", "meaning": "thousand" },
      { "word": "报纸", "pinyin": "bàozhǐ", "meaning": "newspaper" },
      { "word": "送", "pinyin": "sòng", "meaning": "to deliver, to give" },
      { "word": "一下", "pinyin": "yíxià", "meaning": "a bit, once (softens tone)" },
      { "word": "牛奶", "pinyin": "niúnǎi", "meaning": "milk" },
      { "word": "房间", "pinyin": "fángjiān", "meaning": "room" },
      { "word": "丈夫", "pinyin": "zhàngfu", "meaning": "husband" },
      { "word": "旁边", "pinyin": "pángbiān", "meaning": "side, beside" },
      { "word": "真", "pinyin": "zhēn", "meaning": "really, indeed" },
      { "word": "粉色", "pinyin": "fěnsè", "meaning": "pink" },
      { "word": "颜色", "pinyin": "yánsè", "meaning": "color" },
      { "word": "左边", "pinyin": "zuǒbiān", "meaning": "left side" },
      { "word": "红色", "pinyin": "hóngsè", "meaning": "red" }
    ],
    "dialogues": {
      "text1": {
        "chinese": "这块手表是你的吗？——不是我的。是我爸爸的。——多少钱买的？——三千多块。",
        "pinyin": "Zhè kuài shǒubiǎo shì nǐ de ma? — Bú shì wǒ de. Shì wǒ bàba de. — Duōshao qián mǎi de? — Sānqiān duō kuài.",
        "english": "Is this watch yours? — It's not mine. It's my father's. — How much did it cost? — More than three thousand yuan."
      },
      "text2": {
        "chinese": "这是今天早上的报纸吗？——不是，是昨天的。——你听，是不是送牛奶的来了？——我看一下。不是，是送报纸的。",
        "pinyin": "Zhè shì jīntiān zǎoshang de bàozhǐ ma? — Bú shì, shì zuótiān de. — Nǐ tīng, shì bú shì sòng niúnǎi de lái le? — Wǒ kàn yíxià. Bú shì, shì sòng bàozhǐ de.",
        "english": "Is this this morning's newspaper? — No, it's yesterday's. — Listen, has the milkman come? — Let me check. No, it's the newsboy."
      },
      "text3": {
        "chinese": "这是谁的房间？——这是我跟我丈夫的，旁边那个小的房间是我女儿的。——你女儿的房间真漂亮！都是粉色的。——是啊，粉色是我女儿最喜欢的颜色。",
        "pinyin": "Zhè shì shéi de fángjiān? — Zhè shì wǒ gēn wǒ zhàngfu de, pángbiān nàge xiǎo de fángjiān shì wǒ nǚ'ér de. — Nǐ nǚ'ér de fángjiān zhēn piàoliang! Dōu shì fěnsè de. — Shì a, fěnsè shì wǒ nǚ'ér zuì xǐhuan de yánsè.",
        "english": "Whose room is this? — It is my husband's and mine. The small room next to it is my daughter's. — Your daughter's room is so beautiful! Everything is pink. — Yes, pink is my daughter's favorite color."
      },
      "text4": {
        "chinese": "你看见我的杯子了吗？——这里有几个杯子，哪个是你的？——左边那个红色的是我的。——给你。",
        "pinyin": "Nǐ kànjiàn wǒ de bēizi le ma? — Zhèlǐ yǒu jǐ ge bēizi, nǎge shì nǐ de? — Zuǒbiān nàge hóngsè de shì wǒ de. — Gěi nǐ.",
        "english": "Have you seen my cup? — There are several cups here; which one is yours? — The red one on the left is mine. — Here you go."
      }
    },
    "texts": {
      "text1": {
        "location": "In the drawing room",
        "exchanges": [
          { "speaker": "A", "chinese": "这块手表是你的吗？", "pinyin": "Zhè kuài shǒubiǎo shì nǐ de ma?", "english": "Is this watch yours?" },
          { "speaker": "B", "chinese": "不是我的。是我爸爸的。", "pinyin": "Bú shì wǒ de. Shì wǒ bàba de.", "english": "It's not mine. It's my father's." },
          { "speaker": "A", "chinese": "多少钱买的？", "pinyin": "Duōshao qián mǎi de?", "english": "How much did it cost?" },
          { "speaker": "B", "chinese": "三千多块。", "pinyin": "Sānqiān duō kuài.", "english": "More than three thousand yuan." }
        ]
      },
      "text2": {
        "location": "In the room",
        "exchanges": [
          { "speaker": "A", "chinese": "这是今天早上的报纸吗？", "pinyin": "Zhè shì jīntiān zǎoshang de bàozhǐ ma?", "english": "Is this this morning's newspaper?" },
          { "speaker": "B", "chinese": "不是，是昨天的。", "pinyin": "Bú shì, shì zuótiān de.", "english": "No, it's yesterday's." },
          { "speaker": "A", "chinese": "你听，是不是送牛奶的来了？", "pinyin": "Nǐ tīng, shì bú shì sòng niúnǎi de lái le?", "english": "Listen, has the milkman come?" },
          { "speaker": "B", "chinese": "我看一下。不是，是送报纸的。", "pinyin": "Wǒ kàn yíxià. Bú shì, shì sòng bàozhǐ de.", "english": "Let me check. No, it's the newsboy." }
        ]
      },
      "text3": {
        "location": "In the room",
        "exchanges": [
          { "speaker": "A", "chinese": "这是谁的房间？", "pinyin": "Zhè shì shéi de fángjiān?", "english": "Whose room is this?" },
          { "speaker": "B", "chinese": "这是我跟我丈夫的，旁边那个小的房间是我女儿的。", "pinyin": "Zhè shì wǒ gēn wǒ zhàngfu de, pángbiān nàge xiǎo de fángjiān shì wǒ nǚ'ér de.", "english": "It is my husband's and mine. The small room next to it is my daughter's." },
          { "speaker": "A", "chinese": "你女儿的房间真漂亮！都是粉色的。", "pinyin": "Nǐ nǚ'ér de fángjiān zhēn piàoliang! Dōu shì fěnsè de.", "english": "Your daughter's room is so beautiful! Everything is pink." },
          { "speaker": "B", "chinese": "是啊，粉色是我女儿最喜欢的颜色。", "pinyin": "Shì a, fěnsè shì wǒ nǚ'ér zuì xǐhuan de yánsè.", "english": "Yes, pink is my daughter's favorite color." }
        ]
      },
      "text4": {
        "location": "In the office",
        "exchanges": [
          { "speaker": "A", "chinese": "你看见我的杯子了吗？", "pinyin": "Nǐ kànjiàn wǒ de bēizi le ma?", "english": "Have you seen my cup?" },
          { "speaker": "B", "chinese": "这里有几个杯子，哪个是你的？", "pinyin": "Zhèlǐ yǒu jǐ ge bēizi, nǎge shì nǐ de?", "english": "There are several cups here; which one is yours?" },
          { "speaker": "A", "chinese": "左边那个红色的是我的。", "pinyin": "Zuǒbiān nàge hóngsè de shì wǒ de.", "english": "The red one on the left is mine." },
          { "speaker": "B", "chinese": "给你。", "pinyin": "Gěi nǐ.", "english": "Here you go." }
        ]
      }
    },
    "grammar": "Structural particle 的 (de): after noun/pronoun/adjective to form a 的-phrase that functions as a noun (e.g., 送报纸的 — the newspaper delivery person). 一下 (yíxià): after a verb to indicate brief duration or soften the tone (e.g., 我看一下 — let me take a look).",
    "grammarPoints": [
      { "title": "的-phrase as noun", "description": "的 after a noun, pronoun, or adjective forms a noun-like phrase; the head noun can be omitted when clear.", "example": "左边那个红色的是我的。— The red one on the left is mine." },
      { "title": "一下 (yíxià) — brief action", "description": "一下 after a verb softens the tone or indicates the action lasts a short time.", "example": "我看一下。— Let me take a look." }
    ],
    "exercises": [
      "Point to objects around you and say which color they are using 颜色.",
      "Use 的 to form a phrase: 'the person delivering milk'.",
      "Ask how much someone's item costs using 多少钱.",
      "Describe whose room something is using the 的-phrase structure."
    ]
  },
  "2-4": {
    "chapter_name": { "chinese": "这个工作是他帮我介绍的", "pinyin": "Zhège gōngzuò shì tā bāng wǒ jièshào de", "english": "This job was recommended by him" },
    "vocabulary": [
      { "word": "生日", "pinyin": "shēngrì", "meaning": "birthday" },
      { "word": "快乐", "pinyin": "kuàilè", "meaning": "happy" },
      { "word": "给", "pinyin": "gěi", "meaning": "to, for" },
      { "word": "接", "pinyin": "jiē", "meaning": "to receive, to answer" },
      { "word": "晚上", "pinyin": "wǎnshang", "meaning": "evening" },
      { "word": "问", "pinyin": "wèn", "meaning": "to ask" },
      { "word": "非常", "pinyin": "fēicháng", "meaning": "very, extremely" },
      { "word": "开始", "pinyin": "kāishǐ", "meaning": "to start" },
      { "word": "已经", "pinyin": "yǐjīng", "meaning": "already" },
      { "word": "长", "pinyin": "cháng", "meaning": "long" },
      { "word": "帮", "pinyin": "bāng", "meaning": "to help" },
      { "word": "介绍", "pinyin": "jièshào", "meaning": "to introduce, to recommend" }
    ],
    "dialogues": {
      "text1": {
        "chinese": "生日快乐！这是送给你的！——是什么？是一本书吗？——对，这本书是我写的。——太谢谢你了！",
        "pinyin": "Shēngrì kuàilè! Zhè shì sòng gěi nǐ de! — Shì shénme? Shì yì běn shū ma? — Duì, zhè běn shū shì wǒ xiě de. — Tài xièxie nǐ le!",
        "english": "Happy birthday! This is for you! — What is it? Is it a book? — Yes, I wrote this book. — Thank you so much!"
      },
      "text2": {
        "chinese": "早上有你的电话。——谁打的？——不知道，是儿子接的。——好，我等一会儿问一下儿子。",
        "pinyin": "Zǎoshang yǒu nǐ de diànhuà. — Shéi dǎ de? — Bù zhīdào, shì érzi jiē de. — Hǎo, wǒ děng yìhuǐr wèn yíxià érzi.",
        "english": "There was a phone call for you this morning. — Who called? — I don't know, our son answered it. — Okay, I'll ask my son in a moment."
      },
      "text3": {
        "chinese": "你喜欢踢足球吗？——非常喜欢。——你是什么时候开始踢足球的？——我十一岁的时候开始踢足球，已经踢了十年了。",
        "pinyin": "Nǐ xǐhuan tī zúqiú ma? — Fēicháng xǐhuan. — Nǐ shì shénme shíhou kāishǐ tī zúqiú de? — Wǒ shíyī suì de shíhou kāishǐ tī zúqiú, yǐjīng tī le shí nián le.",
        "english": "Do you like playing soccer? — I like it very much. — When did you start playing soccer? — I started when I was eleven and have been playing for ten years."
      },
      "text4": {
        "chinese": "你在这儿工作多长时间了？——已经两年多了，我是2011年来的。——你认识谢先生吗？——认识，我们是大学同学，这个工作是他帮我介绍的。",
        "pinyin": "Nǐ zài zhèr gōngzuò duō cháng shíjiān le? — Yǐjīng liǎng nián duō le, wǒ shì èr-líng-yī-yī nián lái de. — Nǐ rènshi Xiè xiānsheng ma? — Rènshi, wǒmen shì dàxué tóngxué, zhège gōngzuò shì tā bāng wǒ jièshào de.",
        "english": "How long have you been working here? — More than two years; I came in 2011. — Do you know Mr. Xie? — Yes, we were college classmates. He recommended me for this job."
      }
    },
    "texts": {
      "text1": {
        "location": "In the break room",
        "exchanges": [
          { "speaker": "A", "chinese": "生日快乐！这是送给你的！", "pinyin": "Shēngrì kuàilè! Zhè shì sòng gěi nǐ de!", "english": "Happy birthday! This is for you!" },
          { "speaker": "B", "chinese": "是什么？是一本书吗？", "pinyin": "Shì shénme? Shì yì běn shū ma?", "english": "What is it? Is it a book?" },
          { "speaker": "A", "chinese": "对，这本书是我写的。", "pinyin": "Duì, zhè běn shū shì wǒ xiě de.", "english": "Yes, I wrote this book." },
          { "speaker": "B", "chinese": "太谢谢你了！", "pinyin": "Tài xièxie nǐ le!", "english": "Thank you so much!" }
        ]
      },
      "text2": {
        "location": "In the house",
        "exchanges": [
          { "speaker": "A", "chinese": "早上有你的电话。", "pinyin": "Zǎoshang yǒu nǐ de diànhuà.", "english": "There was a phone call for you this morning." },
          { "speaker": "B", "chinese": "谁打的？", "pinyin": "Shéi dǎ de?", "english": "Who called?" },
          { "speaker": "A", "chinese": "不知道，是儿子接的。", "pinyin": "Bù zhīdào, shì érzi jiē de.", "english": "I don't know, our son answered it." },
          { "speaker": "B", "chinese": "好，我等一会儿问一下儿子。", "pinyin": "Hǎo, wǒ děng yìhuǐr wèn yíxià érzi.", "english": "Okay, I'll ask my son in a moment." }
        ]
      },
      "text3": {
        "location": "In the kitchen",
        "exchanges": [
          { "speaker": "A", "chinese": "你喜欢踢足球吗？", "pinyin": "Nǐ xǐhuan tī zúqiú ma?", "english": "Do you like playing soccer?" },
          { "speaker": "B", "chinese": "非常喜欢。", "pinyin": "Fēicháng xǐhuan.", "english": "I like it very much." },
          { "speaker": "A", "chinese": "你是什么时候开始踢足球的？", "pinyin": "Nǐ shì shénme shíhou kāishǐ tī zúqiú de?", "english": "When did you start playing soccer?" },
          { "speaker": "B", "chinese": "我十一岁的时候开始踢足球，已经踢了十年了。", "pinyin": "Wǒ shíyī suì de shíhou kāishǐ tī zúqiú, yǐjīng tī le shí nián le.", "english": "I started playing soccer when I was eleven, and I've been playing for ten years." }
        ]
      },
      "text4": {
        "location": "In the office",
        "exchanges": [
          { "speaker": "A", "chinese": "你在这儿工作多长时间了？", "pinyin": "Nǐ zài zhèr gōngzuò duō cháng shíjiān le?", "english": "How long have you been working here?" },
          { "speaker": "B", "chinese": "已经两年多了，我是2011年来的。", "pinyin": "Yǐjīng liǎng nián duō le, wǒ shì èr-líng-yī-yī nián lái de.", "english": "More than two years already. I came here in 2011." },
          { "speaker": "A", "chinese": "你认识谢先生吗？", "pinyin": "Nǐ rènshi Xiè xiānsheng ma?", "english": "Do you know Mr. Xie?" },
          { "speaker": "B", "chinese": "认识，我们是大学同学，这个工作是他帮我介绍的。", "pinyin": "Rènshi, wǒmen shì dàxué tóngxué, zhège gōngzuò shì tā bāng wǒ jièshào de.", "english": "Yes, we were college classmates. He recommended me for this job." }
        ]
      }
    },
    "grammar": "是……的 structure: emphasizes the time, place, manner, or agent of a completed action (e.g., 是谁打的？— Who called?). ……的时候: marks a point in time or period (e.g., 十一岁的时候 — when (I was) eleven). 已经……了: indicates an action already completed or a state that has persisted (e.g., 已经两年多了 — already more than two years).",
    "grammarPoints": [
      { "title": "是……的 — emphasizing past action", "description": "Stresses who, when, where, or how a past action occurred.", "example": "这个工作是他帮我介绍的。— He recommended me for this job." },
      { "title": "……的时候 — at the time when", "description": "Placed after a noun or verb phrase to indicate a time reference.", "example": "我十一岁的时候开始踢足球。— I started playing soccer when I was eleven." },
      { "title": "已经……了 — already", "description": "Indicates a completed action or a persisting state.", "example": "已经踢了十年了。— I have already been playing for ten years." }
    ],
    "exercises": [
      "Use 是……的 to explain how you got your current job or hobby.",
      "Describe when you started learning Chinese using ……的时候.",
      "Make three sentences using 已经……了.",
      "Role-play: wish a friend happy birthday and explain what the gift is."
    ]
  },
  "2-5": {
    "chapter_name": { "chinese": "就买这件吧", "pinyin": "Jiù mǎi zhè jiàn ba", "english": "Take this one" },
    "vocabulary": [
      { "word": "外面", "pinyin": "wàimiàn", "meaning": "outside" },
      { "word": "准备", "pinyin": "zhǔnbèi", "meaning": "to prepare" },
      { "word": "就", "pinyin": "jiù", "meaning": "exactly, then" },
      { "word": "鱼", "pinyin": "yú", "meaning": "fish" },
      { "word": "吧", "pinyin": "ba", "meaning": "suggestion particle" },
      { "word": "件", "pinyin": "jiàn", "meaning": "measure word for clothes" },
      { "word": "还", "pinyin": "hái", "meaning": "still; fairly" },
      { "word": "可以", "pinyin": "kěyǐ", "meaning": "okay; acceptable" },
      { "word": "不错", "pinyin": "búcuò", "meaning": "pretty good" },
      { "word": "考试", "pinyin": "kǎoshì", "meaning": "exam" },
      { "word": "咖啡", "pinyin": "kāfēi", "meaning": "coffee" },
      { "word": "对", "pinyin": "duì", "meaning": "to, for" },
      { "word": "以后", "pinyin": "yǐhòu", "meaning": "after, in the future" }
    ],
    "dialogues": {
      "text1": { "chinese": "晚上我们去饭馆吃饭，怎么样？", "pinyin": "Wǎnshang wǒmen qù fànguǎn chīfàn, zěnmeyàng?", "english": "How about eating at a restaurant tonight?" },
      "text2": { "chinese": "帮我看一下这件衣服怎么样？", "pinyin": "Bāng wǒ kàn yíxià zhè jiàn yīfu zěnmeyàng?", "english": "Help me look at this piece of clothing; what do you think?" },
      "text3": { "chinese": "今天去不去打球？", "pinyin": "Jīntiān qù bú qù dǎqiú?", "english": "Are you going to play ball today?" },
      "text4": { "chinese": "休息一下吧，喝咖啡吗？", "pinyin": "Xiūxi yíxià ba, hē kāfēi ma?", "english": "Let's rest a bit; do you want coffee?" }
    },
    "texts": {
      "text1": {
        "location": "在家里 (In the house)",
        "exchanges": [
          { "speaker": "A", "chinese": "晚上我们去饭馆吃饭，怎么样？", "pinyin": "Wǎnshang wǒmen qù fànguǎn chīfàn, zěnmeyàng?", "english": "How about eating at a restaurant tonight?" },
          { "speaker": "B", "chinese": "我不想去外面吃，我想在家里吃。", "pinyin": "Wǒ bù xiǎng qù wàimiàn chī, wǒ xiǎng zài jiālǐ chī.", "english": "I don't want to eat out; I want to eat at home." },
          { "speaker": "A", "chinese": "那你准备做什么好吃的？", "pinyin": "Nà nǐ zhǔnbèi zuò shénme hǎochī de?", "english": "Then what are you preparing to cook?" },
          { "speaker": "B", "chinese": "就做你爱吃的鱼吧。", "pinyin": "Jiù zuò nǐ ài chī de yú ba.", "english": "Let's just cook the fish you love." }
        ]
      },
      "text2": {
        "location": "在商店 (In a shop)",
        "exchanges": [
          { "speaker": "A", "chinese": "帮我看一下这件衣服怎么样？", "pinyin": "Bāng wǒ kàn yíxià zhè jiàn yīfu zěnmeyàng?", "english": "Help me look at this piece of clothing; what do you think?" },
          { "speaker": "B", "chinese": "颜色还可以，就是有点儿大。", "pinyin": "Yánsè hái kěyǐ, jiùshì yǒudiǎnr dà.", "english": "The color is okay, but it's a bit big." },
          { "speaker": "A", "chinese": "这件小的怎么样？", "pinyin": "Zhè jiàn xiǎo de zěnmeyàng?", "english": "How about this small one?" },
          { "speaker": "B", "chinese": "这件不错，就买这件吧。", "pinyin": "Zhè jiàn búcuò, jiù mǎi zhè jiàn ba.", "english": "This one is good, let's just buy this one." }
        ]
      },
      "text3": {
        "location": "在家里 (In the house)",
        "exchanges": [
          { "speaker": "A", "chinese": "今天去不去打球？", "pinyin": "Jīntiān qù bú qù dǎqiú?", "english": "Are you going to play ball today?" },
          { "speaker": "B", "chinese": "这两天有点儿累，不去打球了。", "pinyin": "Zhè liǎng tiān yǒudiǎnr lèi, bú qù dǎqiú le.", "english": "I've been a bit tired these two days, so I won't go." },
          { "speaker": "A", "chinese": "你在做什么呢？", "pinyin": "Nǐ zài zuò shénme ne?", "english": "What are you doing?" },
          { "speaker": "B", "chinese": "是在想昨天的考试吗？", "pinyin": "Shì zài xiǎng zuótiān de kǎoshì ma?", "english": "Are you thinking about yesterday's exam?" },
          { "speaker": "A", "chinese": "是啊，我觉得听和说还可以，读和写不好。", "pinyin": "Shì a, wǒ juéde tīng hé shuō hái kěyǐ, dú hé xiě bù hǎo.", "english": "Yes, I think listening and speaking were okay, but reading and writing were not good." }
        ]
      },
      "text4": {
        "location": "在家里 (In the house)",
        "exchanges": [
          { "speaker": "A", "chinese": "休息一下吧，喝咖啡吗？", "pinyin": "Xiūxi yíxià ba, hē kāfēi ma?", "english": "Let's rest a bit; do you want coffee?" },
          { "speaker": "B", "chinese": "不喝了，我已经喝了两杯了。", "pinyin": "Bù hē le, wǒ yǐjīng hē le liǎng bēi le.", "english": "No, I've already had two cups." },
          { "speaker": "A", "chinese": "是啊，咖啡喝多了对身体不好。", "pinyin": "Shì a, kāfēi hē duō le duì shēntǐ bù hǎo.", "english": "Yes, drinking too much coffee is not good for your health." },
          { "speaker": "B", "chinese": "以后我少喝一点儿，每天喝一杯。", "pinyin": "Yǐhòu wǒ shǎo hē yìdiǎnr, měitiān hē yì bēi.", "english": "I'll drink less from now on, one cup a day." }
        ]
      }
    },
    "grammar": "副词\"就\"表示在某种条件下自然得出的结论；副词\"还\"表示程度还可以；介词\"对\"表示人或事物之间的关系。",
    "grammarPoints": [
      { "title": "副词 \"就\" — Natural conclusion", "description": "就 indicates a conclusion drawn under certain conditions, or emphasizes decisiveness.", "example": "就买这件吧。(Let's just buy this one.)" },
      { "title": "副词 \"还\" — Passably / fairly", "description": "还 before an adjective or 可以 expresses that something is passable or fairly acceptable.", "example": "颜色还可以，就是有点儿大。(The color is okay, but it's a bit big.)" },
      { "title": "介词 \"对\" — Relationship", "description": "对 indicates the relationship between an action/state and a person or thing.", "example": "咖啡喝多了对身体不好。(Drinking too much coffee is not good for your health.)" }
    ],
    "exercises": ["Use 就 to express a decision.", "Write: Just cook the fish I love.", "Express that something is not good for health using 对."]
  },
  "2-6": {
    "chapter_name": { "chinese": "你怎么不吃了", "pinyin": "Nǐ zěnme bù chī le", "english": "Why don't you eat more?" },
    "vocabulary": [
      { "word": "门", "pinyin": "mén", "meaning": "door" },
      { "word": "自行车", "pinyin": "zìxíngchē", "meaning": "bicycle" },
      { "word": "羊肉", "pinyin": "yángròu", "meaning": "mutton" },
      { "word": "好吃", "pinyin": "hǎochī", "meaning": "delicious" },
      { "word": "面条", "pinyin": "miàntiáo", "meaning": "noodles" },
      { "word": "篮球", "pinyin": "lánqiú", "meaning": "basketball" },
      { "word": "因为", "pinyin": "yīnwèi", "meaning": "because" },
      { "word": "所以", "pinyin": "suǒyǐ", "meaning": "so, therefore" },
      { "word": "游泳", "pinyin": "yóuyǒng", "meaning": "swimming" },
      { "word": "经常", "pinyin": "jīngcháng", "meaning": "often" },
      { "word": "公斤", "pinyin": "gōngjīn", "meaning": "kilogram" }
    ],
    "dialogues": {
      "text1": { "chinese": "你知道小王今天什么时候来吗？", "pinyin": "Nǐ zhīdào Xiǎo Wáng jīntiān shénme shíhou lái ma?", "english": "Do you know when Xiao Wang will come today?" },
      "text2": { "chinese": "今天的羊肉很好吃，你怎么不吃了？", "pinyin": "Jīntiān de yángròu hěn hǎochī, nǐ zěnme bù chī le?", "english": "Today's mutton is delicious. Why don't you eat more?" },
      "text3": { "chinese": "昨天你们怎么都没去打篮球？", "pinyin": "Zuótiān nǐmen zěnme dōu méi qù dǎ lánqiú?", "english": "Why didn't any of you go to play basketball yesterday?" },
      "text4": { "chinese": "经理，我明天想请假。", "pinyin": "Jīnglǐ, wǒ míngtiān xiǎng qǐngjià.", "english": "Manager, I want to ask for leave tomorrow." }
    },
    "texts": {
      "text1": {
        "location": "在学校 (In the school)",
        "exchanges": [
          { "speaker": "A", "chinese": "你知道小王今天什么时候来吗？", "pinyin": "Nǐ zhīdào Xiǎo Wáng jīntiān shénme shíhou lái ma?", "english": "Do you know when Xiao Wang will come today?" },
          { "speaker": "B", "chinese": "他已经来了。", "pinyin": "Tā yǐjīng lái le.", "english": "He is already here." },
          { "speaker": "A", "chinese": "你怎么知道他来了？", "pinyin": "Nǐ zěnme zhīdào tā lái le?", "english": "How do you know he is here?" },
          { "speaker": "B", "chinese": "我在门外看见他的自行车了。", "pinyin": "Wǒ zài mén wài kànjiàn tā de zìxíngchē le.", "english": "I saw his bicycle outside the door." }
        ]
      },
      "text2": {
        "location": "在饭馆 (In a restaurant)",
        "exchanges": [
          { "speaker": "A", "chinese": "今天的羊肉很好吃，你怎么不吃了？", "pinyin": "Jīntiān de yángròu hěn hǎochī, nǐ zěnme bù chī le?", "english": "Today's mutton is delicious. Why don't you eat more?" },
          { "speaker": "B", "chinese": "这个星期天天都吃羊肉，不想吃了。", "pinyin": "Zhège xīngqī tiāntiān dōu chī yángròu, bù xiǎng chī le.", "english": "I've eaten mutton every day this week. I don't want to eat it anymore." },
          { "speaker": "A", "chinese": "那你再吃一点儿面条吧。", "pinyin": "Nà nǐ zài chī yìdiǎnr miàntiáo ba.", "english": "Then have some more noodles." },
          { "speaker": "B", "chinese": "好吧。", "pinyin": "Hǎo ba.", "english": "Okay." }
        ]
      },
      "text3": {
        "location": "在健身房 (In the gym)",
        "exchanges": [
          { "speaker": "A", "chinese": "昨天你们怎么都没去打篮球？", "pinyin": "Zuótiān nǐmen zěnme dōu méi qù dǎ lánqiú?", "english": "Why didn't any of you go to play basketball yesterday?" },
          { "speaker": "B", "chinese": "因为昨天下雨，所以我们都没去。我留在家里看电视了。", "pinyin": "Yīnwèi zuótiān xiàyǔ, suǒyǐ wǒmen dōu méi qù. Wǒ liú zài jiālǐ kàn diànshì le.", "english": "Because it rained yesterday, we didn't go. I stayed home and watched TV." }
        ]
      },
      "text4": {
        "location": "在办公室 (In the office)",
        "exchanges": [
          { "speaker": "A", "chinese": "经理，我明天想请假。", "pinyin": "Jīnglǐ, wǒ míngtiān xiǎng qǐngjià.", "english": "Manager, I want to ask for leave tomorrow." },
          { "speaker": "B", "chinese": "你怎么了？生病了吗？", "pinyin": "Nǐ zěnme le? Shēngbìng le ma?", "english": "What's wrong? Are you sick?" },
          { "speaker": "A", "chinese": "不是，我一个朋友要来北京，我要去机场接他。", "pinyin": "Bú shì, wǒ yí ge péngyou yào lái Běijīng, wǒ yào qù jīchǎng jiē tā.", "english": "No, a friend of mine is coming to Beijing, and I'm going to the airport to pick him up." }
        ]
      }
    },
    "grammar": "疑问代词\"怎么\"询问原因，常带有吃惊或不满的语气；\"因为……所以……\"表示因果关系。",
    "grammarPoints": [
      { "title": "疑问代词 \"怎么\" — Asking for reasons", "description": "怎么 is used to ask about the reason for something, often with a tone of surprise or dissatisfaction.", "example": "你怎么不吃了？(Why don't you eat more?)" },
      { "title": "\"因为……所以……\" — Cause and effect", "description": "因为……所以…… expresses a cause-and-effect relationship.", "example": "因为昨天下雨，所以我们都没去。(Because it rained, we didn't go.)" }
    ],
    "exercises": ["Use 怎么 to ask why someone stopped.", "Write a sentence using 因为……所以……", "Ask for leave from your manager."]
  },
  "2-7": {
    "chapter_name": { "chinese": "你家离公司远吗", "pinyin": "Nǐ jiā lí gōngsī yuǎn ma", "english": "Do you live far from your company?" },
    "vocabulary": [
      { "word": "离", "pinyin": "lí", "meaning": "away from" },
      { "word": "远", "pinyin": "yuǎn", "meaning": "far" },
      { "word": "教室", "pinyin": "jiàoshì", "meaning": "classroom" },
      { "word": "机场", "pinyin": "jīchǎng", "meaning": "airport" },
      { "word": "路", "pinyin": "lù", "meaning": "road" },
      { "word": "公共汽车", "pinyin": "gōnggòng qìchē", "meaning": "bus" },
      { "word": "小时", "pinyin": "xiǎoshí", "meaning": "hour" },
      { "word": "慢", "pinyin": "màn", "meaning": "slow" },
      { "word": "快", "pinyin": "kuài", "meaning": "fast" },
      { "word": "过", "pinyin": "guò", "meaning": "to spend; to celebrate" },
      { "word": "走", "pinyin": "zǒu", "meaning": "to walk" },
      { "word": "到", "pinyin": "dào", "meaning": "to arrive" }
    ],
    "dialogues": {
      "text1": { "chinese": "大卫回来了吗？", "pinyin": "Dàwèi huílái le ma?", "english": "Is David back?" },
      "text2": { "chinese": "你家离公司远吗？", "pinyin": "Nǐ jiā lí gōngsī yuǎn ma?", "english": "Is your home far from the company?" },
      "text3": { "chinese": "今天晚上我们一起吃饭吧，给你过生日。", "pinyin": "Jīntiān wǎnshang wǒmen yìqǐ chīfàn ba, gěi nǐ guò shēngrì.", "english": "Let's have dinner together tonight to celebrate your birthday." },
      "text4": { "chinese": "中午休息时间长吗？", "pinyin": "Zhōngwǔ xiūxi shíjiān cháng ma?", "english": "Is the lunch break long?" }
    },
    "texts": {
      "text1": {
        "location": "在家里 (In the house)",
        "exchanges": [
          { "speaker": "A", "chinese": "大卫回来了吗？", "pinyin": "Dàwèi huílái le ma?", "english": "Is David back?" },
          { "speaker": "B", "chinese": "没有，他还在教室学习呢。", "pinyin": "Méiyǒu, tā hái zài jiàoshì xuéxí ne.", "english": "No, he is still studying in the classroom." },
          { "speaker": "A", "chinese": "已经九点多了，他怎么还在学习？", "pinyin": "Yǐjīng jiǔ diǎn duō le, tā zěnme hái zài xuéxí?", "english": "It's past nine o'clock. Why is he still studying?" },
          { "speaker": "B", "chinese": "明天有考试，他说今天要好好准备。", "pinyin": "Míngtiān yǒu kǎoshì, tā shuō jīntiān yào hǎohǎo zhǔnbèi.", "english": "There is an exam tomorrow. He said he needs to prepare well today." }
        ]
      },
      "text2": {
        "location": "在去机场的路上 (On the way to the airport)",
        "exchanges": [
          { "speaker": "A", "chinese": "你家离公司远吗？", "pinyin": "Nǐ jiā lí gōngsī yuǎn ma?", "english": "Is your home far from the company?" },
          { "speaker": "B", "chinese": "很远，坐公共汽车要一个多小时呢。", "pinyin": "Hěn yuǎn, zuò gōnggòng qìchē yào yí ge duō xiǎoshí ne.", "english": "Very far. It takes more than an hour by bus." },
          { "speaker": "A", "chinese": "坐公共汽车太慢了，你怎么不开车？", "pinyin": "Zuò gōnggòng qìchē tài màn le, nǐ zěnme bù kāichē?", "english": "Taking the bus is too slow. Why don't you drive?" },
          { "speaker": "B", "chinese": "开车也不快，路上车太多了！", "pinyin": "Kāichē yě bú kuài, lùshang chē tài duō le!", "english": "Driving isn't fast either; there is too much traffic on the road!" }
        ]
      },
      "text3": {
        "location": "在健身房 (In the gym)",
        "exchanges": [
          { "speaker": "A", "chinese": "今天晚上我们一起吃饭吧，给你过生日。", "pinyin": "Jīntiān wǎnshang wǒmen yìqǐ chīfàn ba, gěi nǐ guò shēngrì.", "english": "Let's have dinner together tonight to celebrate your birthday." },
          { "speaker": "B", "chinese": "今天离我的生日还有一个多星期呢。", "pinyin": "Jīntiān lí wǒ de shēngrì hái yǒu yí ge duō xīngqī ne.", "english": "My birthday is still more than a week away." },
          { "speaker": "A", "chinese": "下个星期我要去北京出差，今天吃吧。", "pinyin": "Xià ge xīngqī wǒ yào qù Běijīng chūchāi, jīntiān chī ba.", "english": "I'm going to Beijing on a business trip next week, so let's eat today." },
          { "speaker": "B", "chinese": "好吧，离这儿不远有一个中国饭馆，走几分钟就到了。", "pinyin": "Hǎo ba, lí zhèr bù yuǎn yǒu yí ge Zhōngguó fànguǎn, zǒu jǐ fēnzhōng jiù dào le.", "english": "Okay. There is a Chinese restaurant not far from here. It's only a few minutes' walk." }
        ]
      },
      "text4": {
        "location": "在办公室 (In the office)",
        "exchanges": [
          { "speaker": "A", "chinese": "中午休息时间长吗？", "pinyin": "Zhōngwǔ xiūxi shíjiān cháng ma?", "english": "Is the lunch break long?" },
          { "speaker": "B", "chinese": "不长，只有一个小时。", "pinyin": "Bù cháng, zhǐyǒu yí ge xiǎoshí.", "english": "No, it's only one hour." },
          { "speaker": "A", "chinese": "你在那儿工作多长时间了？", "pinyin": "Nǐ zài nàr gōngzuò duō cháng shíjiān le?", "english": "How long have you been working there?" },
          { "speaker": "B", "chinese": "三年多了。", "pinyin": "Sān nián duō le.", "english": "More than three years." }
        ]
      }
    },
    "grammar": "介词\"离\"用于表示两地或两时之间的距离；语气助词\"呢\"用在句末，表示确认事实或引起对方注意。",
    "grammarPoints": [
      { "title": "介词 \"离\" — Distance", "description": "离 indicates the distance between two places or two points in time.", "example": "你家离公司远吗？(Is your home far from the company?)" },
      { "title": "语气助词 \"呢\" — Confirming a fact", "description": "呢 at the end of a sentence confirms a fact or draws the listener's attention.", "example": "他还在教室学习呢。(He is still studying in the classroom.)" }
    ],
    "exercises": ["Ask how far two places are from each other using 离.", "Add 呢 to confirm a fact.", "Describe how long your commute takes."]
  },
  "2-8": {
    "chapter_name": { "chinese": "让我想想再告诉你", "pinyin": "Ràng wǒ xiǎngxiǎng zài gàosu nǐ", "english": "Let me think about it and then I'll tell you" },
    "vocabulary": [
      { "word": "再", "pinyin": "zài", "meaning": "again, then" },
      { "word": "让", "pinyin": "ràng", "meaning": "to let, to allow" },
      { "word": "告诉", "pinyin": "gàosu", "meaning": "to tell" },
      { "word": "等", "pinyin": "děng", "meaning": "to wait" },
      { "word": "找", "pinyin": "zhǎo", "meaning": "to look for" },
      { "word": "事情", "pinyin": "shìqing", "meaning": "thing, matter" },
      { "word": "服务员", "pinyin": "fúwùyuán", "meaning": "waiter/waitress" },
      { "word": "白", "pinyin": "bái", "meaning": "white" },
      { "word": "黑", "pinyin": "hēi", "meaning": "black" },
      { "word": "贵", "pinyin": "guì", "meaning": "expensive" }
    ],
    "dialogues": {
      "text1": { "chinese": "我们下午去看电影，好吗？", "pinyin": "Wǒmen xiàwǔ qù kàn diànyǐng, hǎo ma?", "english": "Let's go to the movies this afternoon, okay?" },
      "text2": { "chinese": "服务员，我们要点菜。", "pinyin": "Fúwùyuán, wǒmen yào diǎncài.", "english": "Waiter, we want to order." },
      "text3": { "chinese": "你看，这件衣服怎么样？", "pinyin": "Nǐ kàn, zhè jiàn yīfu zěnmeyàng?", "english": "Look, what do you think of this piece of clothing?" },
      "text4": { "chinese": "你在那儿找什么呢？", "pinyin": "Nǐ zài nàr zhǎo shénme ne?", "english": "What are you looking for over there?" }
    },
    "texts": {
      "text1": {
        "location": "在教室 (In the classroom)",
        "exchanges": [
          { "speaker": "A", "chinese": "我们下午去看电影，好吗？", "pinyin": "Wǒmen xiàwǔ qù kàn diànyǐng, hǎo ma?", "english": "Let's go to the movies this afternoon, okay?" },
          { "speaker": "B", "chinese": "让我想想再告诉你。", "pinyin": "Ràng wǒ xiǎngxiǎng zài gàosu nǐ.", "english": "Let me think about it and then I'll tell you." },
          { "speaker": "A", "chinese": "外面天气很好，我们去外面踢足球吧。", "pinyin": "Wàimiàn tiānqì hěn hǎo, wǒmen qù wàimiàn tī zúqiú ba.", "english": "The weather is great outside. Let's go play soccer." },
          { "speaker": "B", "chinese": "好，等我一下。", "pinyin": "Hǎo, děng wǒ yíxià.", "english": "Okay, wait for me." }
        ]
      },
      "text2": {
        "location": "在办公室 (In the office)",
        "exchanges": [
          { "speaker": "A", "chinese": "服务员，我们要点菜。", "pinyin": "Fúwùyuán, wǒmen yào diǎncài.", "english": "Waiter, we want to order." },
          { "speaker": "B", "chinese": "好的。这是菜单。", "pinyin": "Hǎo de. Zhè shì càidān.", "english": "Okay. This is the menu." },
          { "speaker": "A", "chinese": "请帮我们介绍一下这儿的特色菜。", "pinyin": "Qǐng bāng wǒmen jièshào yíxià zhèr de tèsècài.", "english": "Please recommend some specialty dishes of yours." },
          { "speaker": "B", "chinese": "好的。", "pinyin": "Hǎo de.", "english": "Okay." }
        ]
      },
      "text3": {
        "location": "在商店 (In a shop)",
        "exchanges": [
          { "speaker": "A", "chinese": "你看，这件衣服怎么样？", "pinyin": "Nǐ kàn, zhè jiàn yīfu zěnmeyàng?", "english": "Look, what do you think of this piece of clothing?" },
          { "speaker": "B", "chinese": "颜色很漂亮，但是有点儿贵。", "pinyin": "Yánsè hěn piàoliang, dànshì yǒudiǎnr guì.", "english": "The color is beautiful, but it's a bit expensive." },
          { "speaker": "A", "chinese": "那件黑色的呢？", "pinyin": "Nà jiàn hēisè de ne?", "english": "How about that black one?" },
          { "speaker": "B", "chinese": "那件不贵，也很漂亮。", "pinyin": "Nà jiàn bú guì, yě hěn piàoliang.", "english": "That one is not expensive and also very beautiful." }
        ]
      },
      "text4": {
        "location": "在办公室 (In the office)",
        "exchanges": [
          { "speaker": "A", "chinese": "你在那儿找什么呢？", "pinyin": "Nǐ zài nàr zhǎo shénme ne?", "english": "What are you looking for over there?" },
          { "speaker": "B", "chinese": "你看见我的手表了吗？", "pinyin": "Nǐ kànjiàn wǒ de shǒubiǎo le ma?", "english": "Have you seen my watch?" },
          { "speaker": "A", "chinese": "我没看见。你看看桌子上面有没有。", "pinyin": "Wǒ méi kànjiàn. Nǐ kànkan zhuōzi shàngmiàn yǒu méiyǒu.", "english": "I haven't. See if it's on the table." },
          { "speaker": "B", "chinese": "也没有。", "pinyin": "Yě méiyǒu.", "english": "No, it's not." }
        ]
      }
    },
    "grammar": "副词\"再\"表示动作的先后顺序；兼语句\"让/使\"表示使令或请求。",
    "grammarPoints": [
      { "title": "副词 \"再\" — Sequential actions", "description": "再 indicates that one action occurs after another is completed.", "example": "让我想想再告诉你。(Let me think and then I'll tell you.)" },
      { "title": "兼语句 \"让\" — Causative structure", "description": "让 + person + verb means 'let/allow someone to do something'.", "example": "让我想想再告诉你。(Let me think about it and then I'll tell you.)" }
    ],
    "exercises": ["Use 让 to ask someone to wait.", "Use 再 to sequence two actions.", "Order food using the waiter dialogue pattern."]
  },
  "2-9": {
    "chapter_name": { "chinese": "题太多，我没做完", "pinyin": "Tí tài duō, wǒ méi zuò wán", "english": "There were too many questions; I didn't finish them all" },
    "vocabulary": [
      { "word": "懂", "pinyin": "dǒng", "meaning": "to understand" },
      { "word": "完", "pinyin": "wán", "meaning": "to finish" },
      { "word": "题", "pinyin": "tí", "meaning": "question, topic" },
      { "word": "意思", "pinyin": "yìsi", "meaning": "meaning; interesting" },
      { "word": "对", "pinyin": "duì", "meaning": "correct, right" },
      { "word": "错", "pinyin": "cuò", "meaning": "wrong" },
      { "word": "从", "pinyin": "cóng", "meaning": "from" },
      { "word": "跳舞", "pinyin": "tiàowǔ", "meaning": "to dance" },
      { "word": "第一", "pinyin": "dì-yī", "meaning": "first" },
      { "word": "希望", "pinyin": "xīwàng", "meaning": "to hope" },
      { "word": "问题", "pinyin": "wèntí", "meaning": "question, problem" },
      { "word": "欢迎", "pinyin": "huānyíng", "meaning": "to welcome" },
      { "word": "上班", "pinyin": "shàngbān", "meaning": "to go to work" }
    ],
    "dialogues": {
      "text1": { "chinese": "今天的考试你做完了吗？", "pinyin": "Jīntiān de kǎoshì nǐ zuò wán le ma?", "english": "Did you finish today's exam?" },
      "text2": { "chinese": "你看见我的笔了吗？", "pinyin": "Nǐ kànjiàn wǒ de bǐ le ma?", "english": "Have you seen my pen?" },
      "text3": { "chinese": "你听懂老师说的话了吗？", "pinyin": "Nǐ tīng dǒng lǎoshī shuō de huà le ma?", "english": "Did you understand what the teacher said?" },
      "text4": { "chinese": "你怎么还没去睡觉？", "pinyin": "Nǐ zěnme hái méi qù shuìjiào?", "english": "Why haven't you gone to sleep yet?" }
    },
    "texts": {
      "text1": {
        "location": "在教室 (In the classroom)",
        "exchanges": [
          { "speaker": "A", "chinese": "今天的考试你做完了吗？", "pinyin": "Jīntiān de kǎoshì nǐ zuò wán le ma?", "english": "Did you finish today's exam?" },
          { "speaker": "B", "chinese": "做完了。", "pinyin": "Zuò wán le.", "english": "Yes, I did." },
          { "speaker": "A", "chinese": "题多吗？", "pinyin": "Tí duō ma?", "english": "Were there many questions?" },
          { "speaker": "B", "chinese": "题太多，我没做完。", "pinyin": "Tí tài duō, wǒ méi zuò wán.", "english": "There were too many. I didn't finish." }
        ]
      },
      "text2": {
        "location": "在图书馆 (In the library)",
        "exchanges": [
          { "speaker": "A", "chinese": "你看见我的笔了吗？", "pinyin": "Nǐ kànjiàn wǒ de bǐ le ma?", "english": "Have you seen my pen?" },
          { "speaker": "B", "chinese": "我没看见。你找找书包里。", "pinyin": "Wǒ méi kànjiàn. Nǐ zhǎozhao shūbāo lǐ.", "english": "I haven't. Check your schoolbag." },
          { "speaker": "A", "chinese": "书包里也没有。", "pinyin": "Shūbāo lǐ yě méiyǒu.", "english": "It's not in the bag either." },
          { "speaker": "B", "chinese": "你看看桌子下面。", "pinyin": "Nǐ kànkan zhuōzi xiàmiàn.", "english": "Look under the table." }
        ]
      },
      "text3": {
        "location": "在办公室 (In the office)",
        "exchanges": [
          { "speaker": "A", "chinese": "你听懂老师说的话了吗？", "pinyin": "Nǐ tīng dǒng lǎoshī shuō de huà le ma?", "english": "Did you understand what the teacher said?" },
          { "speaker": "B", "chinese": "听懂了。", "pinyin": "Tīng dǒng le.", "english": "Yes, I did." },
          { "speaker": "A", "chinese": "那你帮我看看这道题。", "pinyin": "Nà nǐ bāng wǒ kànkan zhè dào tí.", "english": "Then help me look at this question." },
          { "speaker": "B", "chinese": "好的。", "pinyin": "Hǎo de.", "english": "Okay." }
        ]
      },
      "text4": {
        "location": "在家里 (In the house)",
        "exchanges": [
          { "speaker": "A", "chinese": "你怎么还没去睡觉？", "pinyin": "Nǐ zěnme hái méi qù shuìjiào?", "english": "Why haven't you gone to sleep yet?" },
          { "speaker": "B", "chinese": "我在看一本有意思的书。", "pinyin": "Wǒ zài kàn yì běn yǒuyìsi de shū.", "english": "I'm reading an interesting book." },
          { "speaker": "A", "chinese": "明天还要上班，快去睡吧。", "pinyin": "Míngtiān hái yào shàngbān, kuài qù shuì ba.", "english": "You have to go to work tomorrow. Go to sleep quickly." },
          { "speaker": "B", "chinese": "再看几页就去。", "pinyin": "Zài kàn jǐ yè jiù qù.", "english": "I'll go after reading a few more pages." }
        ]
      }
    },
    "grammar": "结果补语：动词后跟形容词或动词，表示动作的结果；介词\"从\"表示时间的起点或空间的起点。",
    "grammarPoints": [
      { "title": "结果补语 — Resultative complement", "description": "A verb followed by an adjective or another verb to show the result of the action.", "example": "题太多，我没做完。(There were too many. I didn't finish.)" },
      { "title": "介词 \"从\" — Starting point", "description": "从 indicates the starting point of an action in time or space.", "example": "从明天开始我要多运动。(Starting from tomorrow I'll exercise more.)" }
    ],
    "exercises": ["Use a resultative complement (做完/听懂).", "Write: I couldn't finish the exam because there were too many questions.", "Use 从 to indicate a starting point."]
  },
  "2-10": {
    "chapter_name": { "chinese": "别找了，手机在桌子上呢", "pinyin": "Bié zhǎo le, shǒujī zài zhuōzi shàng ne", "english": "Stop looking; the phone is on the desk" },
    "vocabulary": [
      { "word": "别", "pinyin": "bié", "meaning": "don't" },
      { "word": "手机", "pinyin": "shǒujī", "meaning": "mobile phone" },
      { "word": "洗", "pinyin": "xǐ", "meaning": "to wash" },
      { "word": "衣服", "pinyin": "yīfu", "meaning": "clothes" },
      { "word": "电脑", "pinyin": "diànnǎo", "meaning": "computer" },
      { "word": "旁边", "pinyin": "pángbiān", "meaning": "beside, next to" },
      { "word": "看见", "pinyin": "kànjiàn", "meaning": "to see" },
      { "word": "笔", "pinyin": "bǐ", "meaning": "pen" },
      { "word": "拿", "pinyin": "ná", "meaning": "to take, to hold" }
    ],
    "dialogues": {
      "text1": { "chinese": "别找了，手机在桌子上呢。", "pinyin": "Bié zhǎo le, shǒujī zài zhuōzi shàng ne.", "english": "Stop looking; the phone is on the desk." },
      "text2": { "chinese": "别看报纸了，医生说你要多休息。", "pinyin": "Bié kàn bàozhǐ le, yīshēng shuō nǐ yào duō xiūxi.", "english": "Stop reading the newspaper. The doctor said you need more rest." },
      "text3": { "chinese": "你看见我的笔了吗？", "pinyin": "Nǐ kànjiàn wǒ de bǐ le ma?", "english": "Have you seen my pen?" },
      "text4": { "chinese": "今天的报纸在哪儿？", "pinyin": "Jīntiān de bàozhǐ zài nǎr?", "english": "Where is today's newspaper?" }
    },
    "texts": {
      "text1": {
        "location": "在家里 (In the house)",
        "exchanges": [
          { "speaker": "A", "chinese": "别找了，手机在桌子上呢。", "pinyin": "Bié zhǎo le, shǒujī zài zhuōzi shàng ne.", "english": "Stop looking; the phone is on the desk." },
          { "speaker": "B", "chinese": "我刚才怎么没看见？", "pinyin": "Wǒ gāngcái zěnme méi kànjiàn?", "english": "Why didn't I see it just now?" },
          { "speaker": "A", "chinese": "你刚才找了吗？", "pinyin": "Nǐ gāngcái zhǎo le ma?", "english": "Did you look just now?" },
          { "speaker": "B", "chinese": "找了，没找到。", "pinyin": "Zhǎo le, méi zhǎodào.", "english": "I did, but I couldn't find it." }
        ]
      },
      "text2": {
        "location": "在教室 (In the classroom)",
        "exchanges": [
          { "speaker": "A", "chinese": "别看报纸了，医生说你要多休息。", "pinyin": "Bié kàn bàozhǐ le, yīshēng shuō nǐ yào duō xiūxi.", "english": "Stop reading the newspaper. The doctor said you need more rest." },
          { "speaker": "B", "chinese": "好吧。我不看了。", "pinyin": "Hǎo ba. Wǒ bú kàn le.", "english": "Okay. I'll stop." },
          { "speaker": "A", "chinese": "喝杯牛奶吧。", "pinyin": "Hē bēi niúnǎi ba.", "english": "Have a cup of milk." },
          { "speaker": "B", "chinese": "谢谢。", "pinyin": "Xièxie.", "english": "Thank you." }
        ]
      },
      "text3": {
        "location": "在商店 (In a shop)",
        "exchanges": [
          { "speaker": "A", "chinese": "你看见我的笔了吗？", "pinyin": "Nǐ kànjiàn wǒ de bǐ le ma?", "english": "Have you seen my pen?" },
          { "speaker": "B", "chinese": "那不是吗？在桌子下面。", "pinyin": "Nà bú shì ma? Zài zhuōzi xiàmiàn.", "english": "Isn't that it? Under the table." },
          { "speaker": "A", "chinese": "哪儿？我看不到。", "pinyin": "Nǎr? Wǒ kàn bù dào.", "english": "Where? I can't see it." },
          { "speaker": "B", "chinese": "我帮你拿吧。", "pinyin": "Wǒ bāng nǐ ná ba.", "english": "Let me get it for you." }
        ]
      },
      "text4": {
        "location": "在办公室 (In the office)",
        "exchanges": [
          { "speaker": "A", "chinese": "今天的报纸在哪儿？", "pinyin": "Jīntiān de bàozhǐ zài nǎr?", "english": "Where is today's newspaper?" },
          { "speaker": "B", "chinese": "在桌子上，手机旁边。", "pinyin": "Zài zhuōzi shàng, shǒujī pángbiān.", "english": "On the table, next to the phone." },
          { "speaker": "A", "chinese": "帮我拿一下报纸。", "pinyin": "Bāng wǒ ná yíxià bàozhǐ.", "english": "Help me get the newspaper." },
          { "speaker": "B", "chinese": "好的。", "pinyin": "Hǎo de.", "english": "Okay." }
        ]
      }
    },
    "grammar": "祈使句\"别……了\"：表示劝阻或制止。",
    "grammarPoints": [
      { "title": "祈使句 \"别……了\" — Don't... anymore", "description": "别 + verb (+ 了) is used to tell someone to stop doing something.", "example": "别找了，手机在桌子上呢。(Stop looking; the phone is on the desk.)" }
    ],
    "exercises": ["Tell someone to stop doing something using 别……了.", "Write: Don't look for it; it's on the table next to the phone.", "Describe where an object is using location words."]
  },
  "2-11": {
    "chapter_name": { "chinese": "他比我大三岁", "pinyin": "Tā bǐ wǒ dà sān suì", "english": "He is three years older than me" },
    "vocabulary": [
      { "word": "唱歌", "pinyin": "chànggē", "meaning": "to sing" },
      { "word": "男", "pinyin": "nán", "meaning": "male" },
      { "word": "女", "pinyin": "nǔ", "meaning": "female" },
      { "word": "孩子", "pinyin": "háizi", "meaning": "child" },
      { "word": "右边", "pinyin": "yòubiān", "meaning": "right side" },
      { "word": "比", "pinyin": "bǐ", "meaning": "than (comparison)" },
      { "word": "矮", "pinyin": "ǎi", "meaning": "short (height)" },
      { "word": "近", "pinyin": "jìn", "meaning": "near" },
      { "word": "岁", "pinyin": "suì", "meaning": "year of age" }
    ],
    "dialogues": {
      "text1": { "chinese": "王老师家离学校远吗？", "pinyin": "Wáng lǎoshī jiā lí xuéxiào yuǎn ma?", "english": "Is Teacher Wang's home far from school?" },
      "text2": { "chinese": "昨天的歌唱得怎么样？", "pinyin": "Zuótiān de gē chàng de zěnmeyàng?", "english": "How was the singing yesterday?" },
      "text3": { "chinese": "这个班的学生多吗？", "pinyin": "Zhège bān de xuésheng duō ma?", "english": "Are there many students in this class?" },
      "text4": { "chinese": "那个正在跑步的人是谁？", "pinyin": "Nàge zhèngzài pǎobù de rén shì shéi?", "english": "Who is that person running over there?" }
    },
    "texts": {
      "text1": {
        "location": "在学校 (In the school)",
        "exchanges": [
          { "speaker": "A", "chinese": "王老师家离学校远吗？", "pinyin": "Wáng lǎoshī jiā lí xuéxiào yuǎn ma?", "english": "Is Teacher Wang's home far from school?" },
          { "speaker": "B", "chinese": "不远，他家比我家近一些。", "pinyin": "Bù yuǎn, tā jiā bǐ wǒ jiā jìn yìxiē.", "english": "Not far; his home is a bit closer than mine." },
          { "speaker": "A", "chinese": "你和他谁大？", "pinyin": "Nǐ hé tā shéi dà?", "english": "Who is older, you or him?" },
          { "speaker": "B", "chinese": "他比我大三岁，他今年二十八岁。", "pinyin": "Tā bǐ wǒ dà sān suì, tā jīnnián èrshíbā suì.", "english": "He is three years older than me; he is 28 this year." }
        ]
      },
      "text2": {
        "location": "在休息室 (In the break room)",
        "exchanges": [
          { "speaker": "A", "chinese": "昨天的歌唱得怎么样？", "pinyin": "Zuótiān de gē chàng de zěnmeyàng?", "english": "How was the singing yesterday?" },
          { "speaker": "B", "chinese": "虽然我唱得不怎么样，但是我很开心。", "pinyin": "Suīrán wǒ chàng de bù zěnmeyàng, dànshì wǒ hěn kāixīn.", "english": "Although my singing wasn't that good, I was very happy." },
          { "speaker": "A", "chinese": "听说你的男朋友唱歌唱得很好。", "pinyin": "Tīngshuō nǐ de nán péngyou chànggē chàng de hěn hǎo.", "english": "I heard your boyfriend sings very well." },
          { "speaker": "B", "chinese": "是啊，他比我唱得好多了。", "pinyin": "Shì a, tā bǐ wǒ chàng de hǎo duō le.", "english": "Yes, he sings much better than I do." }
        ]
      },
      "text3": {
        "location": "在学校 (In the school)",
        "exchanges": [
          { "speaker": "A", "chinese": "这个班的学生多吗？", "pinyin": "Zhège bān de xuésheng duō ma?", "english": "Are there many students in this class?" },
          { "speaker": "B", "chinese": "不多，比那个班少五个学生。", "pinyin": "Bù duō, bǐ nàge bān shǎo wǔ ge xuésheng.", "english": "Not many; five fewer than that class." },
          { "speaker": "A", "chinese": "你们班有多少个男学生？", "pinyin": "Nǐmen bān yǒu duōshao ge nán xuésheng?", "english": "How many male students are in your class?" },
          { "speaker": "B", "chinese": "有十个，女学生比男学生多。", "pinyin": "Yǒu shí ge, nǔ xuésheng bǐ nán xuésheng duō.", "english": "There are ten; there are more female students than male students." }
        ]
      },
      "text4": {
        "location": "在操场 (In the playground)",
        "exchanges": [
          { "speaker": "A", "chinese": "那个正在跑步的人是谁？", "pinyin": "Nàge zhèngzài pǎobù de rén shì shéi?", "english": "Who is that person running over there?" },
          { "speaker": "B", "chinese": "我不认识。", "pinyin": "Wǒ bú rènshi.", "english": "I don't know him." },
          { "speaker": "A", "chinese": "他比大卫跑得快得多。", "pinyin": "Tā bǐ Dàwèi pǎo de kuài de duō.", "english": "He runs much faster than David." },
          { "speaker": "B", "chinese": "可能他是我们的新同学。", "pinyin": "Kěnéng tā shì wǒmen de xīn tóngxué.", "english": "Maybe he is our new classmate." }
        ]
      }
    },
    "grammar": "“比”字句：A + 比 + B + 形容词（+ 数量补语），用于两个事物的比较。",
    "grammarPoints": [
      { "title": "“比” 字句 — Comparison", "description": "A + 比 + B + adjective (+ quantitative complement). Used to compare two things.", "example": "他比我大三岁。(He is three years older than me.)" },
      { "title": "数量补语 — Quantitative complement", "description": "A specific quantity added after the adjective in a 比-sentence to indicate the exact degree of difference.", "example": "比那个班少五个学生。(Five fewer students than that class.)" }
    ],
    "exercises": ["Compare two people using 比.", "Add a quantitative complement: he is 3cm taller than me.", "Ask who is older between two people."]
  },
  "2-12": {
    "chapter_name": { "chinese": "你穿得太少了", "pinyin": "Nǐ chuān de tài shǎo le", "english": "You are wearing too little" },
    "vocabulary": [
      { "word": "穿", "pinyin": "chuān", "meaning": "to wear" },
      { "word": "得", "pinyin": "de", "meaning": "particle after verb describing manner" },
      { "word": "少", "pinyin": "shǎo", "meaning": "few, little" },
      { "word": "刚才", "pinyin": "gāngcái", "meaning": "just now" },
      { "word": "起床", "pinyin": "qǐchuáng", "meaning": "to get up" },
      { "word": "早", "pinyin": "zǎo", "meaning": "early" },
      { "word": "习惯", "pinyin": "xíguàn", "meaning": "habit; to be used to" },
      { "word": "身体", "pinyin": "shēntǐ", "meaning": "body, health" },
      { "word": "感冒", "pinyin": "gǎnmào", "meaning": "cold, flu" },
      { "word": "出院", "pinyin": "chūyàn", "meaning": "to leave hospital" },
      { "word": "进步", "pinyin": "jìnbù", "meaning": "progress" }
    ],
    "dialogues": {
      "text1": { "chinese": "你怎么穿得这么少？外面冷吗？", "pinyin": "Nǐ zěnme chuān de zhème shǎo? Wàimiàn lěng ma?", "english": "Why are you wearing so little? Is it cold outside?" },
      "text2": { "chinese": "你每天几点起床？", "pinyin": "Nǐ měitiān jǐ diǎn qǐchuáng?", "english": "What time do you get up every day?" },
      "text3": { "chinese": "医生，我的感冒好了吗？", "pinyin": "Yīshēng, wǒ de gǎnv mào hǎo le ma?", "english": "Doctor, is my cold better?" },
      "text4": { "chinese": "大卫，你汉语学得怎么样？", "pinyin": "Dàwèi, nǐ Hànyǔ xué de zěnmeyàng?", "english": "David, how is your Chinese study?" }
    },
    "texts": {
      "text1": {
        "location": "在家里 (In the house)",
        "exchanges": [
          { "speaker": "A", "chinese": "你怎么穿得这么少？外面冷吗？", "pinyin": "Nǐ zěnme chuān de zhème shǎo? Wàimiàn lěng ma?", "english": "Why are you wearing so little? Is it cold outside?" },
          { "speaker": "B", "chinese": "外面不冷，我刚才去跑步了。", "pinyin": "Wàimiàn bù lěng, wǒ gāngcái qù pǎobù le.", "english": "It's not cold; I just went for a run." },
          { "speaker": "A", "chinese": "你跑得真快！", "pinyin": "Nǐ pǎo de zhēn kuài!", "english": "You run really fast!" },
          { "speaker": "B", "chinese": "谢谢。", "pinyin": "Xièxie.", "english": "Thanks." }
        ]
      },
      "text2": {
        "location": "在家里 (In the house)",
        "exchanges": [
          { "speaker": "A", "chinese": "你每天几点起床？", "pinyin": "Nǐ měitiān jǐ diǎn qǐchuáng?", "english": "What time do you get up every day?" },
          { "speaker": "B", "chinese": "六点多。", "pinyin": "Liù diǎn duō.", "english": "Past six." },
          { "speaker": "A", "chinese": "起得真早！我八点才起床。", "pinyin": "Qǐ de zhēn zǎo! Wǒ bā diǎn cái qǐchuáng.", "english": "You get up so early! I don't get up until eight." },
          { "speaker": "B", "chinese": "我习惯早起，身体好。", "pinyin": "Wǒ xíguàn zǎoqǐ, shēntǐ hǎo.", "english": "I'm used to getting up early; it's good for health." }
        ]
      },
      "text3": {
        "location": "在病房 (In the ward)",
        "exchanges": [
          { "speaker": "A", "chinese": "医生，我的感冒好了吗？", "pinyin": "Yīshēng, wǒ de gǎnmao hǎo le ma?", "english": "Doctor, is my cold better?" },
          { "speaker": "B", "chinese": "好了。药喝了吗？", "pinyin": "Hǎo le. Yào hē le ma?", "english": "Yes. Have you taken the medicine?" },
          { "speaker": "A", "chinese": "喝了。我觉得现在好多了。", "pinyin": "Hē le. Wǒ juéde xiànzài hǎo duō le.", "english": "I have. I feel much better now." },
          { "speaker": "B", "chinese": "那你今天就可以出院了。", "pinyin": "Nà nǐ jīntiān jiù kěyǐ chūyàn le.", "english": "Then you can be discharged today." }
        ]
      },
      "text4": {
        "location": "在办公室 (In the office)",
        "exchanges": [
          { "speaker": "A", "chinese": "大卫，你汉语学得怎么样？", "pinyin": "Dàwèi, nǐ Hànyǔ xué de zěnmeyàng?", "english": "David, how is your Chinese study?" },
          { "speaker": "B", "chinese": "还不错。我的老师说我进步很快。", "pinyin": "Hái búcuò. Wǒ de lǎoshī shuō wǒ jìnbù hěn kuài.", "english": "Not bad. My teacher says I'm making fast progress." },
          { "speaker": "A", "chinese": "听说你每天都学习到晚上十一点。", "pinyin": "Tīngshuō nǐ měitiān dōu xuéxí dào wǎnshang shìyī diǎn.", "english": "I heard you study until 11 PM every day." },
          { "speaker": "B", "chinese": "是啊，我想早点儿学好汉语。", "pinyin": "Shì a, wǒ xiǎng zǎo diǎnr xuéhǎo Hànyǔ.", "english": "Yes, I want to master Chinese sooner." }
        ]
      }
    },
    "grammar": "状态补语：用\"得\"连接动词和形容词，描述动作的性质或结果。结构：动词 + 得 + 形容词。",
    "grammarPoints": [
      { "title": "状态补语 — Complement of State (verb + 得 + adjective)", "description": "得 connects a verb to an adjective to describe the manner or quality of the action.", "example": "你跑得真快！(You run really fast!)" }
    ],
    "exercises": ["Describe how someone does something using verb + 得 + adjective.", "Write: She sings really well.", "Ask a doctor about your health.", "Describe a study habit."]
  },
  "2-13": {
    "chapter_name": { "chinese": "门开着呢", "pinyin": "Mén kāizhe ne", "english": "The door is open" },
    "vocabulary": [
      { "word": "着", "pinyin": "zhe", "meaning": "particle indicating a continuous state" },
      { "word": "进", "pinyin": "jìn", "meaning": "to enter" },
      { "word": "拿着", "pinyin": "názhe", "meaning": "holding" },
      { "word": "站着", "pinyin": "zhànzhe", "meaning": "standing" },
      { "word": "坐着", "pinyin": "zuòzhe", "meaning": "sitting" },
      { "word": "衬衫", "pinyin": "chènshān", "meaning": "shirt" },
      { "word": "裙子", "pinyin": "qúnzi", "meaning": "skirt" },
      { "word": "超市", "pinyin": "chāoshì", "meaning": "supermarket" },
      { "word": "照片", "pinyin": "zhàopiàn", "meaning": "photo" }
    ],
    "dialogues": {
      "text1": { "chinese": "门开着呢，请进。", "pinyin": "Mén kāizhe ne, qǐng jìn.", "english": "The door is open; please come in." },
      "text2": { "chinese": "听说你女朋友长得很漂亮。", "pinyin": "Tīngshuō nǐ nǚ péngyou zhǎng de hěn piàoliang.", "english": "I heard your girlfriend is very beautiful." },
      "text3": { "chinese": "哪儿有卖书的地方？", "pinyin": "Nǎr yǒu mài shū de dìfang?", "english": "Where is there a place that sells books?" },
      "text4": { "chinese": "你在看什么呢？", "pinyin": "Nǐ zài kàn shénme ne?", "english": "What are you looking at?" }
    },
    "texts": {
      "text1": {
        "location": "在办公室 (In the office)",
        "exchanges": [
          { "speaker": "A", "chinese": "门开着呢，请进。", "pinyin": "Mén kāizhe ne, qǐng jìn.", "english": "The door is open; please come in." },
          { "speaker": "B", "chinese": "谢谢。张医生在吗？", "pinyin": "Xièxie. Zhāng yīshēng zài ma?", "english": "Thank you. Is Doctor Zhang here?" },
          { "speaker": "A", "chinese": "他正在办公室看着报纸呢。", "pinyin": "Tā zhèngzài bàngōngshì kànzhe bàozhǐ ne.", "english": "He is in the office reading a newspaper." }
        ]
      },
      "text2": {
        "location": "在办公室 (In the office)",
        "exchanges": [
          { "speaker": "A", "chinese": "听说你女朋友长得很漂亮。", "pinyin": "Tīngshuō nǐ nǚ péngyou zhǎng de hěn piàoliang.", "english": "I heard your girlfriend is very beautiful." },
          { "speaker": "B", "chinese": "是啊，她眼睛大大的，笑起来很好看。", "pinyin": "Shì a, tā yǎnjing dàdà de, xiào qǐlái hěn hǎokàn.", "english": "Yes, she has big eyes and looks lovely when she smiles." },
          { "speaker": "A", "chinese": "那是谁？是在那儿站着的人吗？", "pinyin": "Nà shì shéi? Shì zài nàr zhànzhe de rén ma?", "english": "Who is that? The person standing over there?" },
          { "speaker": "B", "chinese": "不是，她是拿着红衣服的那个人。", "pinyin": "Bú shì, tā shì názhe hóng yīfu de nàge rén.", "english": "No, she is the one holding the red clothes." }
        ]
      },
      "text3": {
        "location": "在路上 (On the road)",
        "exchanges": [
          { "speaker": "A", "chinese": "哪儿有卖书的地方？", "pinyin": "Nǎr yǒu mài shū de dìfang?", "english": "Where is there a place that sells books?" },
          { "speaker": "B", "chinese": "超市旁边有一个，门外放着很多书。", "pinyin": "Chāoshì pángbiān yǒu yí ge, mén wài fàngzhe hěnduō shū.", "english": "There is one next to the supermarket; there are many books placed outside the door." },
          { "speaker": "A", "chinese": "离这儿远吗？", "pinyin": "Lí zhèr yuǎn ma?", "english": "Is it far from here?" },
          { "speaker": "B", "chinese": "不远，走几分钟就到了。", "pinyin": "Bù yuǎn, zǒu jǐ fēnzhōng jiù dào le.", "english": "Not far; a few minutes' walk and you're there." }
        ]
      },
      "text4": {
        "location": "在路上 (On the road)",
        "exchanges": [
          { "speaker": "A", "chinese": "你在看什么呢？", "pinyin": "Nǐ zài kàn shénme ne?", "english": "What are you looking at?" },
          { "speaker": "B", "chinese": "我在看那张照片。", "pinyin": "Wǒ zài kàn nà zhāng zhàopiàn.", "english": "I'm looking at that photo." },
          { "speaker": "A", "chinese": "照片上的人是谁？", "pinyin": "Zhàopiàn shàng de rén shì shéi?", "english": "Who is the person in the photo?" },
          { "speaker": "B", "chinese": "是我姐姐，她正坐着看书呢。", "pinyin": "Shì wǒ jiějie, tā zhèng zuòzhe kàn shū ne.", "english": "It's my older sister; she is sitting and reading." }
        ]
      }
    },
    "grammar": "\"着\"表示状态的持续：动词 + 着；\"正/正在……呢\"表示动作正在进行。",
    "grammarPoints": [
      { "title": "\"着\" — Continuous state", "description": "Verb + 着 describes a state that persists after an action.", "example": "门开着呢，请进。(The door is open; please come in.)" },
      { "title": "\"正/正在……呢\" — Action in progress", "description": "正 or 正在…呢 indicates that an action is currently ongoing.", "example": "他正在办公室看着报纸呢。(He is in the office reading a newspaper.)" }
    ],
    "exercises": ["Describe objects using verb + 着.", "Say what someone is currently doing using 正在……呢.", "Describe a person by what they are holding or wearing."]
  },
  "2-14": {
    "chapter_name": { "chinese": "你看过那个电影吗", "pinyin": "Nǐ kànguò nàge diànyǐng ma", "english": "Have you seen that movie?" },
    "vocabulary": [
      { "word": "过", "pinyin": "guò", "meaning": "particle for past experience" },
      { "word": "电影", "pinyin": "diànyǐng", "meaning": "movie" },
      { "word": "有名", "pinyin": "yǒumíng", "meaning": "famous" },
      { "word": "次", "pinyin": "cì", "meaning": "time (measure word)" },
      { "word": "意思", "pinyin": "yìsi", "meaning": "meaning, interesting" },
      { "word": "换", "pinyin": "huàn", "meaning": "to change, to exchange" }
    ],
    "dialogues": {
      "text1": { "chinese": "你看过那个电影吗？", "pinyin": "Nǐ kànguò nàge diànyǐng ma?", "english": "Have you seen that movie?" },
      "text2": { "chinese": "你来过中国吗？", "pinyin": "Nǐ láiguò Zhōngguó ma?", "english": "Have you been to China before?" },
      "text3": { "chinese": "你见过张老师吗？", "pinyin": "Nǐ jiànguò Zhāng lǎoshī ma?", "english": "Have you met Teacher Zhang?" },
      "text4": { "chinese": "这个工作你做了多长时间了？", "pinyin": "Zhège gōngzuò nǐ zuò le duō cháng shíjiān le?", "english": "How long have you been doing this job?" }
    },
    "texts": {
      "text1": {
        "location": "在教室 (In the classroom)",
        "exchanges": [
          { "speaker": "A", "chinese": "你看过那个电影吗？", "pinyin": "Nǐ kànguò nàge diànyǐng ma?", "english": "Have you seen that movie?" },
          { "speaker": "B", "chinese": "没看过，听说很有名。", "pinyin": "Méi kànguò, tīngshuō hěn yǒumíng.", "english": "No, but I heard it's very famous." },
          { "speaker": "A", "chinese": "我们一起去吧，我也没看过。", "pinyin": "Wǒmen yìqǐ qù ba, wǒ yě méi kànguò.", "english": "Let's go together; I haven't seen it either." },
          { "speaker": "B", "chinese": "好，票我已经买好了。", "pinyin": "Hǎo, piào wǒ yǐjīng mǎihǎo le.", "english": "Okay, I've already bought the tickets." }
        ]
      },
      "text2": {
        "location": "在教室 (In the classroom)",
        "exchanges": [
          { "speaker": "A", "chinese": "你来过中国吗？", "pinyin": "Nǐ láiguò Zhōngguó ma?", "english": "Have you been to China before?" },
          { "speaker": "B", "chinese": "来过一次，那是五年前。", "pinyin": "Láiguò yí cì, nà shì wǔ nián qián.", "english": "Yes, once, five years ago." },
          { "speaker": "A", "chinese": "你觉得北京怎么样？", "pinyin": "Nǐ juéde Běijīng zěnmeyàng?", "english": "What do you think of Beijing?" },
          { "speaker": "B", "chinese": "很好，北京很大，人也很多。", "pinyin": "Hěn hǎo, Běijīng hěn dà, rén yě hěnduō.", "english": "Very good; Beijing is very big and has many people." }
        ]
      },
      "text3": {
        "location": "在休息室 (In the break room)",
        "exchanges": [
          { "speaker": "A", "chinese": "你见过张老师吗？", "pinyin": "Nǐ jiànguò Zhāng lǎoshī ma?", "english": "Have you met Teacher Zhang?" },
          { "speaker": "B", "chinese": "没见过。听说他去旅游了。", "pinyin": "Méi jiànguò. Tīngshuō tā qù lǚyóu le.", "english": "No. I heard he went traveling." },
          { "speaker": "A", "chinese": "他去哪儿旅游了？", "pinyin": "Tā qù nǎr lǚyóu le?", "english": "Where did he go?" },
          { "speaker": "B", "chinese": "我也不知道。", "pinyin": "Wǒ yě bù zhīdào.", "english": "I don't know either." }
        ]
      },
      "text4": {
        "location": "在学校 (In the school)",
        "exchanges": [
          { "speaker": "A", "chinese": "这个工作你做了多长时间了？", "pinyin": "Zhège gōngzuò nǐ zuò le duō cháng shíjiān le?", "english": "How long have you been doing this job?" },
          { "speaker": "B", "chinese": "已经做了三年了。", "pinyin": "Yǐjīng zuò le sān nián le.", "english": "For three years already." },
          { "speaker": "A", "chinese": "你想换个工作吗？", "pinyin": "Nǐ xiǎng huàn ge gōngzuò ma?", "english": "Do you want to change jobs?" },
          { "speaker": "B", "chinese": "不想，我觉得现在的工作很有意思。", "pinyin": "Bù xiǎng, wǒ juéde xiànzài de gōngzuò hěn yǒuyìsi.", "english": "No, I think my current job is very interesting." }
        ]
      }
    },
    "grammar": "\"过\"表示经历：动词 + 过，强调过去曾经有过某种体验；动词 + (过) + 次表示动作次数。",
    "grammarPoints": [
      { "title": "\"过\" — Past experience", "description": "Verb + 过 indicates the speaker has had the experience of doing something.", "example": "你看过那个电影吗？(Have you seen that movie?)" },
      { "title": "动作次数 — Number of times", "description": "Verb + (过) + 次/遍 expresses how many times an action has been performed.", "example": "来过一次，那是五年前。(Yes, once, five years ago.)" }
    ],
    "exercises": ["Ask about past experiences using 过.", "Say how many times you have done something.", "Ask how long someone has been doing a job."]
  },
  "2-15": {
    "chapter_name": { "chinese": "新年就要到了", "pinyin": "Xīnnián jiùyào dào le", "english": "The New Year is almost here" },
    "vocabulary": [
      { "word": "新年", "pinyin": "xīnnián", "meaning": "New Year" },
      { "word": "准备", "pinyin": "zhǔnbèi", "meaning": "to prepare" },
      { "word": "车票", "pinyin": "chēpiào", "meaning": "ticket (for bus/train)" },
      { "word": "火车", "pinyin": "huǒchē", "meaning": "train" },
      { "word": "东西", "pinyin": "dōngxi", "meaning": "thing, stuff" },
      { "word": "就要……了", "pinyin": "jiùyào... le", "meaning": "about to, soon" },
      { "word": "开始", "pinyin": "kāishǐ", "meaning": "to start" },
      { "word": "紧张", "pinyin": "jǐnzhāng", "meaning": "nervous" }
    ],
    "dialogues": {
      "text1": { "chinese": "时间过得真快，新年就要到了。", "pinyin": "Shíjiān guò de zhēn kuài, xīnnián jiùyào dào le.", "english": "Time flies; the New Year is coming soon." },
      "text2": { "chinese": "你买到回家的车票了吗？", "pinyin": "Nǐ mǎidào huíjiā de chēpiào le ma?", "english": "Did you manage to buy a ticket home?" },
      "text3": { "chinese": "公共汽车就要来了。", "pinyin": "Gōnggòng qìchē jiùyào lái le.", "english": "The bus is coming soon." },
      "text4": { "chinese": "考试就要开始了，你准备好了吗？", "pinyin": "Kǎoshì jiùyào kāishǐ le, nǐ zhǔnbèi hǎo le ma?", "english": "The exam is about to start; are you ready?" }
    },
    "texts": {
      "text1": {
        "location": "在机场 (At the airport)",
        "exchanges": [
          { "speaker": "A", "chinese": "时间过得真快，新年就要到了。", "pinyin": "Shíjiān guò de zhēn kuài, xīnnián jiùyào dào le.", "english": "Time flies; the New Year is coming soon." },
          { "speaker": "B", "chinese": "你新年有什么打算？", "pinyin": "Nǐ xīnnián yǒu shénme dǎsuàn?", "english": "What are your plans for the New Year?" },
          { "speaker": "A", "chinese": "我准备和家人一起去旅游。", "pinyin": "Wǒ zhǔnbèi hé jiārén yìqǐ qù lǚyóu.", "english": "I plan to travel with my family." },
          { "speaker": "B", "chinese": "去哪儿？", "pinyin": "Qù nǎr?", "english": "Where to?" },
          { "speaker": "A", "chinese": "还没想好。", "pinyin": "Hái méi xiǎng hǎo.", "english": "I haven't decided yet." }
        ]
      },
      "text2": {
        "location": "在家里 (In the house)",
        "exchanges": [
          { "speaker": "A", "chinese": "你买到回家的车票了吗？", "pinyin": "Nǐ mǎidào huíjiā de chēpiào le ma?", "english": "Did you manage to buy a ticket home?" },
          { "speaker": "B", "chinese": "买到了。是明天的。", "pinyin": "Mǎidào le. Shì míngtiān de.", "english": "Yes, for tomorrow." },
          { "speaker": "A", "chinese": "几点的火车？", "pinyin": "Jǐ diǎn de huǒchē?", "english": "What time is the train?" },
          { "speaker": "B", "chinese": "早上八点。", "pinyin": "Zǎoshang bā diǎn.", "english": "8 AM." }
        ]
      },
      "text3": {
        "location": "在车站 (At the station)",
        "exchanges": [
          { "speaker": "A", "chinese": "公共汽车就要来了。", "pinyin": "Gōnggòng qìchē jiùyào lái le.", "english": "The bus is coming soon." },
          { "speaker": "B", "chinese": "我们在那儿等。", "pinyin": "Wǒmen zài nàr děng.", "english": "Let's wait over there." },
          { "speaker": "A", "chinese": "你看，那是大卫吗？", "pinyin": "Nǐ kàn, nà shì Dàwèi ma?", "english": "Look, is that David?" },
          { "speaker": "B", "chinese": "是，他拿着很多东西。", "pinyin": "Shì, tā názhe hěnduō dōngxi.", "english": "Yes, he is carrying a lot of things." }
        ]
      },
      "text4": {
        "location": "在办公室 (In the office)",
        "exchanges": [
          { "speaker": "A", "chinese": "考试就要开始了，你准备好了吗？", "pinyin": "Kǎoshì jiùyào kāishǐ le, nǐ zhǔnbèi hǎo le ma?", "english": "The exam is about to start; are you ready?" },
          { "speaker": "B", "chinese": "准备好了。", "pinyin": "Zhǔnbèi hǎo le.", "english": "Yes, I am." },
          { "speaker": "A", "chinese": "别紧张，你会考得很好的。", "pinyin": "Bié jǐnzhāng, nǐ huì kǎo de hěn hǎo de.", "english": "Don't be nervous; you will do great." },
          { "speaker": "B", "chinese": "谢谢。", "pinyin": "Xièxie.", "english": "Thanks." }
        ]
      }
    },
    "grammar": "\"就要……了\"表示动作即将发生；\"好了\"作补语表示动作完成并达到满意的程度。",
    "grammarPoints": [
      { "title": "\"就要……了\" — About to happen", "description": "就要 + verb + 了 indicates that something is about to happen very soon.", "example": "新年就要到了。(The New Year is coming soon.)" },
      { "title": "\"好了\" — Completion complement", "description": "Verb + 好了 indicates an action has been completed to a satisfactory degree.", "example": "准备好了。(I'm ready.)" }
    ],
    "exercises": ["Say what is about to happen using 就要……了.", "Write: The film is about to start.", "Express readiness using 准备好了.", "Ask about travel plans for a holiday."]
  },

  // ─── HSK-3 Lessons (keys: "3-1" through "3-20") ───────────────────────────
  "3-1": {
    "chapter_name": { "chinese": "周末你有什么打算", "pinyin": "Zhōumò nǐ yǒu shénme dǎsuàn?", "english": "What's your plan for the weekend?" },
    "vocabulary": [
      { "word": "周末", "pinyin": "zhōumò", "meaning": "weekend" },
      { "word": "打算", "pinyin": "dǎsuàn", "meaning": "plan; to plan" },
      { "word": "啊", "pinyin": "ā", "meaning": "particle used for confirmation" },
      { "word": "一直", "pinyin": "yìzhí", "meaning": "all along; continuously" },
      { "word": "游戏", "pinyin": "yóuxì", "meaning": "game" },
      { "word": "作业", "pinyin": "zuòyè", "meaning": "homework" },
      { "word": "着急", "pinyin": "zháojí", "meaning": "to worry; anxious" },
      { "word": "复习", "pinyin": "fùxí", "meaning": "to review; revision" },
      { "word": "南方", "pinyin": "nánfāng", "meaning": "south" },
      { "word": "跟", "pinyin": "gēn", "meaning": "with" },
      { "word": "北方", "pinyin": "běifāng", "meaning": "north" },
      { "word": "面包", "pinyin": "miànbāo", "meaning": "bread" },
      { "word": "带", "pinyin": "dài", "meaning": "to bring" },
      { "word": "地图", "pinyin": "dìtú", "meaning": "map" },
      { "word": "搬", "pinyin": "bān", "meaning": "to move" }
    ],
    "dialogues": {
      "text1": { "chinese": "周末你有什么打算？——我早就想好了，请你吃饭，看电影，喝咖啡。——请我？——是啊，我已经找好饭馆了，电影票也买好了。", "pinyin": "Zhōumò nǐ yǒu shénme dǎsuàn?——Wǒ zǎo jiù xiǎng hǎo le, qǐng nǐ chīfàn, kàn diànyǐng, hē kāfēi.——Qǐng wǒ?——Shì ā, wǒ yǐjīng zhǎo hǎo fànguǎn le, diànyǐngpiào yě mǎi hǎo le.", "english": "What is your plan for the weekend?——I've already thought it through: I'll treat you to dinner, a movie, and coffee.——Treat me?——Yes, I've already found a restaurant and bought the movie tickets." },
      "text2": { "chinese": "你一直玩儿游戏，作业写完了吗？——都写完了。——明天不是有考试吗？你怎么一点儿也不着急？——我早就复习好了。", "pinyin": "Nǐ yìzhí wánr yóuxì, zuòyè xiě wán le ma?——Dōu xiě wán le.——Míngtiān bú shì yǒu kǎoshì ma? Nǐ zěnme yìdiǎnr yě bù zháojí?——Wǒ zǎo jiù fùxí hǎo le.", "english": "You've been playing games all along, have you finished your homework?——I've finished it all.——Isn't there an exam tomorrow? Why aren't you worried at all?——I revised everything long ago." },
      "text3": { "chinese": "下个月我去南方旅游，你能跟我一起去吗？", "pinyin": "Xià gè yuè wǒ qù nánfāng lǚyóu, nǐ néng gēn wǒ yìqǐ qù ma?", "english": "I'm going to travel to the South next month, can you go with me?" },
      "text4": { "chinese": "水果、面包、茶都准备好了，我们还带什么？", "pinyin": "Shuǐguǒ, miànbāo, chá dōu zhǔnbèi hǎo le, wǒmen hái dài shénme?", "english": "Fruit, bread, and tea are all ready; what else should we bring?" }
    },
    "grammar": "结果补语'好': Indicates an action is completed satisfactorily. E.g. 我已经准备好去旅游了。(I am prepared for the trip.) | '也/都+不/没'表示否定: Used to express 'not at all'. E.g. 我一点儿也不着急。(I am not worried at all.)",
    "grammarPoints": [
      { "title": "结果补语'好' (The Complement of Result '好')", "description": "Indicates an action is completed satisfactorily.", "example": "我已经准备好去旅游了。— I am prepared for the trip." },
      { "title": "'也/都+不/没'表示否定 (Complete Negation)", "description": "Used to express 'not at all'.", "example": "我一点儿也不着急。— I am not worried at all." }
    ],
    "exercises": []
  },
  "3-2": {
    "chapter_name": { "chinese": "他什么时候回来", "pinyin": "Tā shénme shíhou huílái?", "english": "When will he come back?" },
    "vocabulary": [
      { "word": "腿", "pinyin": "tuǐ", "meaning": "leg" },
      { "word": "疼", "pinyin": "téng", "meaning": "painful; sore" },
      { "word": "脚", "pinyin": "jiǎo", "meaning": "foot" },
      { "word": "容易", "pinyin": "róngyì", "meaning": "easy" },
      { "word": "难", "pinyin": "nán", "meaning": "difficult" },
      { "word": "太太", "pinyin": "tàitai", "meaning": "Mrs.; wife" },
      { "word": "秘书", "pinyin": "mìshū", "meaning": "secretary" },
      { "word": "经理", "pinyin": "jīnglǐ", "meaning": "manager" },
      { "word": "办公室", "pinyin": "bàngōngshì", "meaning": "office" },
      { "word": "拿", "pinyin": "ná", "meaning": "to take; to hold" },
      { "word": "把", "pinyin": "bǎ", "meaning": "measure word for things with handles" },
      { "word": "伞", "pinyin": "sǎn", "meaning": "umbrella" },
      { "word": "其实", "pinyin": "qíshí", "meaning": "actually" },
      { "word": "瘦", "pinyin": "shòu", "meaning": "thin" }
    ],
    "dialogues": {
      "text1": { "chinese": "我下楼去送送小刚。", "pinyin": "Wǒ xià lóu qù sòngsong Xiǎogāng.", "english": "I'm going downstairs to see Xiaogang off." },
      "text2": { "chinese": "你真爱看书，买了这么多书。", "pinyin": "Nǐ zhēn ài kànshū, mǎi le zhème duō shū.", "english": "You really love reading; you bought so many books." },
      "text3": { "chinese": "周经理在办公室吗？", "pinyin": "Zhōu jīnglǐ zài bàngōngshì ma?", "english": "Is Manager Zhou in the office?" },
      "text4": { "chinese": "雨下得真大，你怎么回去？", "pinyin": "Yǔ xià de zhēn dà, nǐ zěnme huíqù?", "english": "It's raining so hard, how will you get back?" }
    },
    "grammar": "简单趋向补语 (Simple Complements of Direction): Indicates the direction of an action. E.g. 他拿了一把伞去。(He took an umbrella with him.)",
    "grammarPoints": [
      { "title": "简单趋向补语 (Simple Complements of Direction)", "description": "Indicates the direction of an action.", "example": "他拿了一把伞去。— He took an umbrella with him." }
    ],
    "exercises": []
  },
  "3-3": {
    "chapter_name": { "chinese": "桌子上放着很多饮料", "pinyin": "Zhuōzi shang fàngzhe hěnduō yǐnliào", "english": "There are plenty of drinks on the table" },
    "vocabulary": [
      { "word": "爬山", "pinyin": "páshān", "meaning": "to climb a mountain" },
      { "word": "衬衫", "pinyin": "chènshān", "meaning": "shirt" },
      { "word": "元", "pinyin": "yuán", "meaning": "unit of currency (Yuan)" },
      { "word": "放", "pinyin": "fàng", "meaning": "to put; to place" },
      { "word": "饮料", "pinyin": "yǐnliào", "meaning": "drink; beverage" }
    ],
    "dialogues": {
      "text1": { "chinese": "明天是休息日，你想去哪儿？——我想去爬山。——你觉得哪座山最好？", "pinyin": "Míngtiān shì xiūxìrì, nǐ xiǎng qù nǎr?——Wǒ xiǎng qù páshān.——Nǐ juéde nǎ zuò shān zuì hǎo?", "english": "Tomorrow is a day off, where do you want to go?——I want to go mountain climbing.——Which mountain do you think is best?" },
      "text2": { "chinese": "你要买什么？——我看看这件衬衫怎么样。", "pinyin": "Nǐ yào mǎi shénme?——Wǒ kànkan zhè jiàn chènshān zěnmeyàng.", "english": "What do you want to buy?——I'll see how this shirt is." },
      "text3": { "chinese": "这件衬衫三千块。", "pinyin": "Zhè jiàn chènshān sānqiān kuài.", "english": "This shirt costs 3000 yuan." },
      "text4": { "chinese": "桌子上放着很多饮料，你喝什么？", "pinyin": "Zhuōzi shang fàngzhe hěnduō yǐnliào, nǐ hē shénme?", "english": "There are many drinks on the table, what are you drinking?" }
    },
    "grammar": "'还是'和'或者': '还是' is used in questions (alternative questions), '或者' is used in statements. E.g. 你去北方还是去南方？(Are you going North or South?) | 存在的表达: Location Word + V着 + Numeral + Measure Word + N. E.g. 桌子上放着一本书。(There is a book on the table.)",
    "grammarPoints": [
      { "title": "'还是'和'或者' (Comparison of '还是' and '或者')", "description": "'还是' is used in questions (alternative questions), while '或者' is used in statements.", "example": "你去北方还是去南方？— Are you going North or South?" },
      { "title": "存在的表达 (Expression of Existence)", "description": "Structure: Location Word + V着 + Numeral + Measure Word + N.", "example": "桌子上放着一本书。— There is a book on the table." }
    ],
    "exercises": []
  },
  "3-4": {
    "chapter_name": { "chinese": "她总是笑着跟客人说话", "pinyin": "Tā zǒngshì xiàozhe gēn kèrén shuōhuà", "english": "She always smiles when talking to customers" },
    "vocabulary": [
      { "word": "比赛", "pinyin": "bǐsài", "meaning": "competition; match" },
      { "word": "又", "pinyin": "yòu", "meaning": "and; also" },
      { "word": "聪明", "pinyin": "cōngming", "meaning": "smart; clever" },
      { "word": "努力", "pinyin": "nǔlì", "meaning": "hardworking" },
      { "word": "总是", "pinyin": "zǒngshì", "meaning": "always" },
      { "word": "客人", "pinyin": "kèrén", "meaning": "guest; customer" }
    ],
    "dialogues": {
      "text1": { "chinese": "你觉得这个比赛怎么样？", "pinyin": "Nǐ juéde zhège bǐsài zěnmeyàng.", "english": "What do you think of this competition?" },
      "text2": { "chinese": "小明又聪明又努力。", "pinyin": "Xiǎomíng yòu cōngming yòu nǔlì.", "english": "Xiaoming is both smart and hardworking." },
      "text3": { "chinese": "她总是笑着跟客人说话。", "pinyin": "Tā zǒngshì xiàozhe gēn kèrén shuōhuà.", "english": "She always smiles when talking to customers." }
    },
    "grammar": "又……又……: Used to describe two characteristics in the same person or thing. E.g. 这个蛋糕又甜又好吃。(This cake is both sweet and delicious.) | 动作的伴随: V1着 + (O1) + V2 + (O2). V1 represents the manner of V2. E.g. 她站着说话。(She speaks while standing.)",
    "grammarPoints": [
      { "title": "又……又……", "description": "Used to describe two characteristics existing in the same person or thing.", "example": "这个蛋糕又甜又好吃。— This cake is both sweet and delicious." },
      { "title": "动作的伴随 (Accompanying Actions)", "description": "Structure: V1着 + (O1) + V2 + (O2). V1 represents the state or manner in which V2 is performed.", "example": "她站着说话。— She speaks while standing." }
    ],
    "exercises": []
  },
  "3-5": {
    "chapter_name": { "chinese": "我最近越来越胖了", "pinyin": "Wǒ zuìjìn yuèlái yuè pàng le", "english": "I am getting fatter and fatter lately" },
    "vocabulary": [
      { "word": "感冒", "pinyin": "gǎnmào", "meaning": "to catch a cold" },
      { "word": "最近", "pinyin": "zuìjìn", "meaning": "lately; recently" },
      { "word": "越", "pinyin": "yuè", "meaning": "more; to exceed" },
      { "word": "春天", "pinyin": "chūntiān", "meaning": "spring" }
    ],
    "dialogues": {
      "text1": { "chinese": "你身体怎么了？感冒了吗？", "pinyin": "Nǐ shēntǐ zěnme le? Gǎnmào le ma?", "english": "What happened to your health? Have you caught a cold?" },
      "text2": { "chinese": "我最近越来越胖了。", "pinyin": "Wǒ zuìjìn yuèlái yuè pàng le.", "english": "I'm getting fatter and fatter lately." },
      "text3": { "chinese": "春天来了，草绿了。", "pinyin": "Chūntiān lái le, cǎo lǜ le.", "english": "Spring has come, and the grass has turned green." }
    },
    "grammar": "'了'表示变化: Used at end of sentence to indicate a new situation or change in state. E.g. 天气冷了。(The weather has turned cold.) | 越来越 + Adj/Mental V: Indicates degree increases over time. E.g. 我越来越喜欢学习汉语了。(I like learning Chinese more and more.)",
    "grammarPoints": [
      { "title": "'了'表示变化 (Indicating a Change)", "description": "Used at the end of a sentence to indicate a new situation or a change in state.", "example": "天气冷了。— The weather has turned cold." },
      { "title": "越来越 + Adj/Mental V", "description": "Indicates that a degree increases over time.", "example": "我越来越喜欢学习汉语了。— I like learning Chinese more and more." }
    ],
    "exercises": []
  },
  "3-6": {
    "chapter_name": { "chinese": "怎么突然找不到了", "pinyin": "Zěnme tūrán zhǎo bú dào le?", "english": "Why are they suddenly gone?" },
    "vocabulary": [
      { "word": "眼镜", "pinyin": "yǎnjìng", "meaning": "glasses" },
      { "word": "刚才", "pinyin": "gāngcái", "meaning": "just now; a moment ago" },
      { "word": "突然", "pinyin": "tūrán", "meaning": "suddenly" },
      { "word": "离开", "pinyin": "líkāi", "meaning": "to leave; to depart" },
      { "word": "清楚", "pinyin": "qīngchu", "meaning": "clear; distinct" },
      { "word": "帮忙", "pinyin": "bāngmáng", "meaning": "to help" }
    ],
    "dialogues": {
      "text1": { "chinese": "你看见我的眼镜了吗？——我刚才还看见在这儿呢。", "pinyin": "Nǐ kànjiàn wǒ de yǎnjìng le ma?——Wǒ gāngcái hái kànjiàn zài zhèr ne.", "english": "Have you seen my glasses?——I just saw them here a moment ago." },
      "text2": { "chinese": "怎么突然找不到了？", "pinyin": "Zěnme tūrán zhǎo bú dào le?", "english": "Why are they suddenly gone?" },
      "text3": { "chinese": "今天的作业写完了吗？", "pinyin": "Jīntiān de zuòyè xiě wán le ma?", "english": "Have you finished today's homework?" },
      "text4": { "chinese": "你怎么还没在那儿喝咖啡？", "pinyin": "Nǐ zěnme hái méi zài nàr hē kāfēi?", "english": "Why aren't you over there drinking coffee yet?" }
    },
    "grammar": "可能补语 (Potential Complements): Indicates whether an action can reach a certain result. Structure: V + 得/不 + Resultative/Directional Complement. E.g. 我听得懂。(I can understand.) / 我找不到我的眼镜。(I can't find my glasses.)",
    "grammarPoints": [
      { "title": "可能补语 (Potential Complements)", "description": "Used to indicate whether an action can reach a certain result or not. Structure: V + 得/不 + Resultative/Directional Complement.", "example": "我找不到我的眼镜。— I can't find my glasses." }
    ],
    "exercises": []
  },
  "3-7": {
    "chapter_name": { "chinese": "我跟她都认识五年了", "pinyin": "Wǒ gēn tā dōu rènshi wǔ nián le", "english": "I've known her for five years" },
    "vocabulary": [
      { "word": "适应", "pinyin": "shìyìng", "meaning": "to adapt; to get used to" },
      { "word": "漂亮", "pinyin": "piàoliang", "meaning": "beautiful" },
      { "word": "同事", "pinyin": "tóngshì", "meaning": "colleague" }
    ],
    "dialogues": {
      "text1": { "chinese": "你在这儿工作多长时间了？", "pinyin": "Nǐ zài zhèr gōngzuò duō cháng shíjiān le?", "english": "How long have you been working here?" },
      "text2": { "chinese": "这件衣服是你买的吗？", "pinyin": "Zhè jiàn yīfu shì nǐ mǎi de ma?", "english": "Did you buy this piece of clothing?" },
      "text3": { "chinese": "我跟她都认识五年了。", "pinyin": "Wǒ gēn tā dōu rènshi wǔ nián le.", "english": "I've known her for five years already." }
    },
    "grammar": "时间段的表达 (Expression of a Period of Time): Indicates the duration of an action. Structure: Subj + V + (O) + V + 了 + Time Duration. E.g. 他在北京住了三年。(He lived in Beijing for three years.)",
    "grammarPoints": [
      { "title": "时间段的表达 (Expression of a Period of Time)", "description": "Used to indicate the duration of an action. Structure: Subj + V + (O) + V + 了 + Time Duration.", "example": "他在北京住了三年。— He lived in Beijing for three years." }
    ],
    "exercises": []
  },
  "3-8": {
    "chapter_name": { "chinese": "你去哪儿我就去哪儿", "pinyin": "Nǐ qù nǎr wǒ jiù qù nǎr", "english": "I'll go wherever you go" },
    "vocabulary": [
      { "word": "新鲜", "pinyin": "xīnxiān", "meaning": "fresh" },
      { "word": "裤子", "pinyin": "kùzi", "meaning": "trousers" },
      { "word": "瘦", "pinyin": "shòu", "meaning": "thin" }
    ],
    "dialogues": {
      "text1": { "chinese": "这些水果真新鲜，我们买西瓜还是苹果？", "pinyin": "Zhèxiē shuǐguǒ zhēn xīnxiān, wǒmen mǎi xīguā háishì píngguǒ?", "english": "This fruit is so fresh, should we buy watermelon or apples?" },
      "text2": { "chinese": "你想喝什么？——你喝什么我就喝什么。", "pinyin": "Nǐ xiǎng hē shénme?——Nǐ hē shénme wǒ jiù hē shénme.", "english": "What do you want to drink?——I'll drink whatever you drink." },
      "text3": { "chinese": "这条裤子怎么样？", "pinyin": "Zhè tiáo kùzi zěnmeyàng?", "english": "How are these trousers?" },
      "text4": { "chinese": "快五年了，你还是那么瘦。", "pinyin": "Kuài wǔ nián le, nǐ háishì nàme shòu.", "english": "It's been almost five years, and you're still that thin." }
    },
    "grammar": "疑问代词活用 (Flexible Use of Interrogative Pronouns): Using two identical interrogative pronouns to refer to the same person, thing, or manner. E.g. 你想吃什么就买什么。(Buy whatever you want to eat.)",
    "grammarPoints": [
      { "title": "疑问代词活用 (Flexible Use of Interrogative Pronouns)", "description": "Using two identical interrogative pronouns to refer to the same person, thing, or manner.", "example": "你想吃什么就买什么。— Buy whatever you want to eat." }
    ],
    "exercises": []
  },
  "3-9": {
    "chapter_name": { "chinese": "她的汉语说得跟中国人一样好", "pinyin": "Tā de Hànyǔ shuō de gēn Zhōngguórén yíyàng hǎo", "english": "She speaks Chinese as well as a Chinese person" },
    "vocabulary": [
      { "word": "一样", "pinyin": "yíyàng", "meaning": "same; alike" },
      { "word": "才", "pinyin": "cái", "meaning": "not until; only then" }
    ],
    "dialogues": {
      "text1": { "chinese": "大卫的汉语说得怎么样？——他的汉语说得跟中国人一样好。", "pinyin": "Dàwèi de Hànyǔ shuō de zěnmeyàng?——Tā de Hànyǔ shuō de gēn Zhōngguórén yíyàng hǎo.", "english": "How is David's Chinese speaking?——He speaks Chinese as well as a Chinese person." },
      "text2": { "chinese": "你怎么现在才来？", "pinyin": "Nǐ zěnme xiànzài cái lái?", "english": "Why did you only arrive just now?" },
      "text3": { "chinese": "", "pinyin": "", "english": "" }
    },
    "grammar": "'跟……一样': Used to indicate that two things are the same or similar. E.g. 这件衣服跟那件一样漂亮。(This piece of clothing is as beautiful as that one.) | '就'和'才': '就' = early/smooth; '才' = late/with difficulty. E.g. 他八点就来了。(He came as early as 8 o'clock.)",
    "grammarPoints": [
      { "title": "'跟……一样' (The Structure '跟……一样')", "description": "Used to indicate that two things are the same or similar.", "example": "这件衣服跟那件一样漂亮。— This piece of clothing is as beautiful as that one." },
      { "title": "'就'和'才' (Comparison of '就' and '才')", "description": "'就' indicates an action happened early or smoothly; '才' indicates an action happened late or with difficulty.", "example": "他八点就来了。— He came as early as 8 o'clock." }
    ],
    "exercises": []
  },
  "3-10": {
    "chapter_name": { "chinese": "数学比历史难多了", "pinyin": "Shùxué bǐ lìshǐ nán duō le", "english": "Math is much harder than history" },
    "vocabulary": [
      { "word": "数学", "pinyin": "shùxué", "meaning": "math" },
      { "word": "比", "pinyin": "bǐ", "meaning": "than (comparison)" },
      { "word": "历史", "pinyin": "lìshǐ", "meaning": "history" },
      { "word": "搬家", "pinyin": "bān jiā", "meaning": "to move house" }
    ],
    "dialogues": {
      "text1": { "chinese": "你觉得数学难吗？——数学比历史难多了。", "pinyin": "Nǐ juéde shùxué nán ma?——Shùxué bǐ lìshǐ nán duō le.", "english": "Do you think math is hard?——Math is much harder than history." },
      "text2": { "chinese": "你搬家了吗？新的地方怎么样？", "pinyin": "Nǐ bānjiā le ma? Xīn de dìfang zěnmeyàng?", "english": "Did you move house? How is the new place?" },
      "text3": { "chinese": "", "pinyin": "", "english": "" }
    },
    "grammar": "'比'字句 (The '比' Sentence): Used to compare two things where one is more something than the other. E.g. 大卫比我高。(David is taller than me.)",
    "grammarPoints": [
      { "title": "'比'字句 (The '比' Sentence)", "description": "Used to compare two things where one is more something than the other.", "example": "大卫比我高。— David is taller than me." }
    ],
    "exercises": []
  },
  "3-11": {
    "chapter_name": { "chinese": "别忘了把空调关了", "pinyin": "Bié wàngle bǎ kōngtiáo guān le", "english": "Don't forget to turn off the air conditioner" },
    "vocabulary": [
      { "word": "超市", "pinyin": "chāoshì", "meaning": "supermarket" },
      { "word": "果汁", "pinyin": "guǒzhī", "meaning": "fruit juice" },
      { "word": "空调", "pinyin": "kōngtiáo", "meaning": "air conditioner" },
      { "word": "关", "pinyin": "guān", "meaning": "to close; to turn off" },
      { "word": "护照", "pinyin": "hùzhào", "meaning": "passport" }
    ],
    "dialogues": {
      "text1": { "chinese": "我要去超市，你跟我一起去吗？——我不去了，你买点儿果汁吧。", "pinyin": "Wǒ yào qù chāoshì, nǐ gēn wǒ yìqǐ qù ma?——Wǒ bú qù le, nǐ mǎidiǎnr guǒzhī ba.", "english": "I'm going to the supermarket, are you coming with me?——I'm not going; buy some fruit juice." },
      "text2": { "chinese": "别忘了把空调关了。", "pinyin": "Bié wàngle bǎ kōngtiáo guān le.", "english": "Don't forget to turn off the air conditioner." },
      "text3": { "chinese": "你把护照放进包里了吗？", "pinyin": "Nǐ bǎ hùzhào fàng jìn bāo li ma?", "english": "Did you put the passport in the bag?" }
    },
    "grammar": "'把'字句 (1): Used when an action is applied to a specific object with a result. Structure: Subj + 把 + Obj + V + 其他成分. E.g. 请把衣服洗了。(Please wash the clothes.)",
    "grammarPoints": [
      { "title": "'把'字句 (1) (The '把' Sentence 1)", "description": "Used when an action is applied to a specific object, resulting in a change or a specific result. Structure: Subj. + 把 + Obj. + V + 其他成分.", "example": "请把衣服洗了。— Please wash the clothes." }
    ],
    "exercises": []
  },
  "3-12": {
    "chapter_name": { "chinese": "把重要的东西放在我这儿吧", "pinyin": "Bǎ zhòngyào de dōngxi fàng zài wǒ zhèr ba", "english": "Leave the important things with me" },
    "vocabulary": [
      { "word": "重要", "pinyin": "zhòngyào", "meaning": "important" },
      { "word": "太阳镜", "pinyin": "tàiyángjìng", "meaning": "sunglasses" }
    ],
    "dialogues": {
      "text1": { "chinese": "今天怎么这么多作业？", "pinyin": "Jīntiān zěnme zhème duō zuòyè?", "english": "Why is there so much homework today?" },
      "text2": { "chinese": "把重要的东西放在我这儿吧。", "pinyin": "Bǎ zhòngyào de dōngxi fàng zài wǒ zhèr ba.", "english": "Leave the important things with me." },
      "text3": { "chinese": "你把太阳镜放哪儿了？", "pinyin": "Nǐ bǎ tàiyángjìng fàng nǎr le?", "english": "Where did you put the sunglasses?" }
    },
    "grammar": "'把'字句 (2): Used when an action changes the location of an object. Structure: Subj + 把 + Obj + V + 在/到/给 + Place/Person. E.g. 我把照片放在桌子上了。(I put the photo on the table.)",
    "grammarPoints": [
      { "title": "'把'字句 (2) (The '把' Sentence 2)", "description": "Used when an action changes the location of an object. Structure: Subj. + 把 + Obj. + V + 在/到/给 + Place/Person.", "example": "我把照片放在桌子上了。— I put the photo on the table." }
    ],
    "exercises": []
  },
  "3-13": {
    "chapter_name": { "chinese": "我是走回来的", "pinyin": "Wǒ shì zǒu huílái de", "english": "I walked back" },
    "vocabulary": [
      { "word": "终于", "pinyin": "zhōngyú", "meaning": "finally; at last" },
      { "word": "爷爷", "pinyin": "yéye", "meaning": "paternal grandfather" },
      { "word": "奶奶", "pinyin": "nǎinai", "meaning": "paternal grandmother" },
      { "word": "礼物", "pinyin": "lǐwù", "meaning": "gift; present" },
      { "word": "遇到", "pinyin": "yùdào", "meaning": "to meet; to run into" },
      { "word": "一边……一边……", "pinyin": "yìbiān...yìbiān...", "meaning": "doing two things at the same time" },
      { "word": "过去", "pinyin": "guòqù", "meaning": "past; to pass by" },
      { "word": "一般", "pinyin": "yìbān", "meaning": "general; ordinary; usually" },
      { "word": "愿意", "pinyin": "yuànyì", "meaning": "to be willing" },
      { "word": "起来", "pinyin": "qǐlái", "meaning": "to get up; upward movement" },
      { "word": "应该", "pinyin": "yīnggāi", "meaning": "should" },
      { "word": "生活", "pinyin": "shēnghuó", "meaning": "life" },
      { "word": "校长", "pinyin": "xiàozhǎng", "meaning": "principal; headmaster" }
    ],
    "dialogues": {
      "text1": { "chinese": "你怎么还没回来？——我正在路上的，我是走回来的。", "pinyin": "Nǐ zěnme hái méi huílái?——Wǒ zhèngzài lù shang de, wǒ shì zǒu huílái de.", "english": "Why haven't you come back yet?——I'm on my way; I walked back." },
      "text2": { "chinese": "你看见我的衬衫了吗？", "pinyin": "Nǐ kànjiàn wǒ de chènshān le ma?", "english": "Have you seen my shirt?" },
      "text3": { "chinese": "你怎么带了这么多东西？", "pinyin": "Nǐ zěnme dài le zhème duō dōngxi?", "english": "How come you brought so many things?" },
      "text4": { "chinese": "爷爷年轻的时候，每天都一边喝茶一边看报纸。", "pinyin": "Yéye niánqīng de shíhou, měitiān dōu yìbiān hē chá yìbiān kàn bàozhǐ.", "english": "When Grandfather was young, he drank tea and read the newspaper every day." }
    },
    "grammar": "复合趋向补语 (Compound Complements of Direction): Verb + Directional Verb + 来/去. E.g. 老师走进了教室来。(The teacher walked into the classroom.) | 一边……一边……: Two simultaneous actions. E.g. 我喜欢一边喝咖啡一边看书。(I like to drink coffee while reading.)",
    "grammarPoints": [
      { "title": "复合趋向补语 (Compound Complements of Direction)", "description": "Formed by 'Verb + Directional Verb + 来/去' to indicate the direction of an action.", "example": "老师走进了教室来。— The teacher walked into the classroom." },
      { "title": "一边……一边……", "description": "Used to indicate two actions occurring simultaneously.", "example": "我喜欢一边喝咖啡一边看书。— I like to drink coffee while reading a book." }
    ],
    "exercises": []
  },
  "3-14": {
    "chapter_name": { "chinese": "你把水果拿过来", "pinyin": "Nǐ bǎ shuǐguǒ ná guòlái", "english": "Please bring the fruit here" },
    "vocabulary": [
      { "word": "坏", "pinyin": "huài", "meaning": "broken; bad" },
      { "word": "经常", "pinyin": "jīngcháng", "meaning": "often" },
      { "word": "扫地", "pinyin": "sǎodì", "meaning": "to sweep the floor" },
      { "word": "洗澡", "pinyin": "xǐzǎo", "meaning": "to take a bath/shower" },
      { "word": "节目", "pinyin": "jiémù", "meaning": "program; show" },
      { "word": "月亮", "pinyin": "yuèliang", "meaning": "moon" },
      { "word": "盘子", "pinyin": "pánzi", "meaning": "plate" },
      { "word": "刮风", "pinyin": "guāfēng", "meaning": "windy; to blow (wind)" },
      { "word": "叔叔", "pinyin": "shūshu", "meaning": "uncle" },
      { "word": "阿姨", "pinyin": "āyí", "meaning": "aunt" },
      { "word": "故事", "pinyin": "gùshi", "meaning": "story" },
      { "word": "声音", "pinyin": "shēngyīn", "meaning": "sound; voice" },
      { "word": "菜单", "pinyin": "càidān", "meaning": "menu" },
      { "word": "简单", "pinyin": "jiǎndān", "meaning": "simple" },
      { "word": "香蕉", "pinyin": "xiāngjiāo", "meaning": "banana" }
    ],
    "dialogues": {
      "text1": { "chinese": "你在看什么呢？", "pinyin": "Nǐ zài kàn shénme ne?", "english": "What are you looking at?" },
      "text2": { "chinese": "你把水果拿过来。", "pinyin": "Nǐ bǎ shuǐguǒ ná guòlái.", "english": "Bring the fruit over here." },
      "text3": { "chinese": "你怎么把空调关了？", "pinyin": "Nǐ zěnme bǎ kōngtiáo guān le?", "english": "Why did you turn off the air conditioner?" },
      "text4": { "chinese": "你要去哪儿？我送你吧。", "pinyin": "Nǐ yào qù nǎr? Wǒ sòng nǐ ba.", "english": "Where are you going? Let me take you." }
    },
    "grammar": "'把'字句 (3): Used with compound directional complements. Structure: Subj + 把 + Obj + V + 上/下/进/出/回/过/起 + 来/去. E.g. 请把书拿出来。(Please take out the book.)",
    "grammarPoints": [
      { "title": "'把'字句 (3) (The '把' Sentence 3)", "description": "Used with compound directional complements. Structure: Subj. + 把 + Obj. + V + 上/下/进/出/回/过/起 + 来/去.", "example": "请把书拿出来。— Please take out the book." }
    ],
    "exercises": []
  },
  "3-15": {
    "chapter_name": { "chinese": "其他都没什么问题", "pinyin": "Qítā dōu méishénme wèntí", "english": "The others are all fine" },
    "vocabulary": [
      { "word": "除了", "pinyin": "chúle", "meaning": "besides; except" },
      { "word": "习惯", "pinyin": "xíguàn", "meaning": "habit; to be used to" },
      { "word": "举行", "pinyin": "jǔxíng", "meaning": "to hold (a meeting/event)" },
      { "word": "世界", "pinyin": "shìjiè", "meaning": "world" },
      { "word": "街道", "pinyin": "jiēdào", "meaning": "street" },
      { "word": "各", "pinyin": "gè", "meaning": "each; every" },
      { "word": "地方", "pinyin": "dìfang", "meaning": "place" },
      { "word": "文化", "pinyin": "wénhuà", "meaning": "culture" },
      { "word": "节日", "pinyin": "jiérì", "meaning": "festival" },
      { "word": "结束", "pinyin": "jiéshù", "meaning": "to end; to finish" },
      { "word": "校长", "pinyin": "xiàozhǎng", "meaning": "principal" },
      { "word": "附近", "pinyin": "fùjìn", "meaning": "nearby" },
      { "word": "层", "pinyin": "céng", "meaning": "floor; layer" },
      { "word": "锻炼", "pinyin": "duànliàn", "meaning": "to exercise" }
    ],
    "dialogues": {
      "text1": { "chinese": "这次考试你准备得怎么样了？", "pinyin": "Zhè cì kǎoshì nǐ zhǔnbèi de zěnmeyàng le?", "english": "How is your preparation for this exam?" },
      "text2": { "chinese": "除了这个，其他都没什么问题。", "pinyin": "Chúle zhège, qítā dōu méishénme wèntí.", "english": "Except for this one, the others are all fine." },
      "text3": { "chinese": "你觉得这里的环境怎么样？", "pinyin": "Nǐ juéde zhèlǐ de huánjìng zěnmeyàng?", "english": "What do you think of the environment here?" },
      "text4": { "chinese": "中国有很多传统节日。", "pinyin": "Zhōngguó yǒu hěnduō chuántǒng jiérì.", "english": "China has many traditional festivals." }
    },
    "grammar": "'除了……以外, 都/还/也……': Used to indicate exclusion ('except for') or inclusion ('in addition to'). E.g. 除了这道题, 我都做了。(Except for this question, I did them all.)",
    "grammarPoints": [
      { "title": "'除了……以外, 都/还/也……'", "description": "Used to indicate exclusion ('except for') or inclusion ('in addition to').", "example": "除了这道题, 我都做了。— Except for this question, I did them all." }
    ],
    "exercises": []
  },
  "3-16": {
    "chapter_name": { "chinese": "我现在累得拿起笔来就能睡着", "pinyin": "Wǒ xiànzài lèi de ná qǐ bǐ lái jiù néng shuìzháo", "english": "I am so tired that I could sleep as soon as I pick up a pen" },
    "vocabulary": [
      { "word": "累", "pinyin": "lèi", "meaning": "tired" },
      { "word": "睡着", "pinyin": "shuìzháo", "meaning": "to fall asleep" }
    ],
    "dialogues": {
      "text1": { "chinese": "你怎么还不睡觉？——我现在累得拿起笔来就能睡着。", "pinyin": "Nǐ zěnme hái bú shuìjiào?——Wǒ xiànzài lèi de ná qǐ bǐ lái jiù néng shuìzháo.", "english": "Why aren't you sleeping yet?——I am so tired now that I could fall asleep as soon as I pick up a pen." },
      "text2": { "chinese": "", "pinyin": "", "english": "" },
      "text3": { "chinese": "", "pinyin": "", "english": "" }
    },
    "grammar": "程度补语 (Complement of Degree): Describes the state or degree of an action or quality. Structure: Adj/V + 得 + Phrase. E.g. 他高兴得跳了起来。(He was so happy that he jumped up.)",
    "grammarPoints": [
      { "title": "程度补语 (Complement of Degree)", "description": "Used to describe the state or degree of an action or quality. Structure: Adj/V + 得 + Phrase.", "example": "他高兴得跳了起来。— He was so happy that he jumped up." }
    ],
    "exercises": []
  },
  "3-17": {
    "chapter_name": { "chinese": "谁都有办法看好你的病", "pinyin": "Shéi dōu yǒu bànfǎ kànhǎo nǐ de bìng", "english": "Everybody has a way to cure your illness" },
    "vocabulary": [
      { "word": "耳朵", "pinyin": "ěrduo", "meaning": "ear" },
      { "word": "办法", "pinyin": "bànfǎ", "meaning": "method; way" },
      { "word": "生病", "pinyin": "shēngbìng", "meaning": "to fall ill" }
    ],
    "dialogues": {
      "text1": { "chinese": "我的耳朵有点儿疼。", "pinyin": "Wǒ de ěrduo yǒudiǎnr téng.", "english": "My ear hurts a little." },
      "text2": { "chinese": "谁都有办法看好你的病。", "pinyin": "Shéi dōu yǒu bànfǎ kànhǎo nǐ de bìng.", "english": "Everybody has a way to cure your illness." },
      "text3": { "chinese": "", "pinyin": "", "english": "" }
    },
    "grammar": "疑问代词表示任指 (Interrogative Pronouns for Universal Inclusion): Pronouns like 谁 (who) or 什么 (what) combined with 都/也 mean 'everyone' or 'everything'. E.g. 谁都喜欢他。(Everybody likes him.)",
    "grammarPoints": [
      { "title": "疑问代词表示任指 (Interrogative Pronouns for Universal Inclusion)", "description": "Interrogative pronouns like 谁 (who) or 什么 (what) combined with 都/也 mean 'everyone' or 'everything'.", "example": "谁都喜欢他。— Everybody likes him." }
    ],
    "exercises": []
  },
  "3-18": {
    "chapter_name": { "chinese": "我相信他们会同意的", "pinyin": "Wǒ xiāngxìn tāmen huì tóngyì de", "english": "I believe they will agree" },
    "vocabulary": [
      { "word": "同意", "pinyin": "tóngyì", "meaning": "to agree" },
      { "word": "相信", "pinyin": "xiāngxìn", "meaning": "to believe" }
    ],
    "dialogues": {
      "text1": { "chinese": "你觉得他们会同意吗？——我相信他们会同意的。", "pinyin": "Nǐ juéde tāmen huì tóngyì ma?——Wǒ xiāngxìn tāmen huì tóngyì de.", "english": "Do you think they will agree?——I believe they will agree." },
      "text2": { "chinese": "", "pinyin": "", "english": "" },
      "text3": { "chinese": "", "pinyin": "", "english": "" }
    },
    "grammar": "'……的' 表示肯定: Used at the end of a sentence to indicate a strong tone of certainty or affirmation. E.g. 他会回来的。(He will come back.)",
    "grammarPoints": [
      { "title": "'……的' 表示肯定 (Using '...de' for Emphasis/Certainty)", "description": "Used at the end of a sentence to indicate a strong tone of certainty or affirmation.", "example": "他会回来的。— He will come back." }
    ],
    "exercises": []
  },
  "3-19": {
    "chapter_name": { "chinese": "你没看出来吗", "pinyin": "Nǐ méi kàn chūlái ma?", "english": "Didn't you recognize it?" },
    "vocabulary": [
      { "word": "画", "pinyin": "huà", "meaning": "to draw; painting" }
    ],
    "dialogues": {
      "text1": { "chinese": "你没看出来吗？这是我画的。", "pinyin": "Nǐ méi kàn chūlái ma? Zhè shì wǒ huà de.", "english": "Didn't you recognize it? I painted this." },
      "text2": { "chinese": "", "pinyin": "", "english": "" },
      "text3": { "chinese": "", "pinyin": "", "english": "" }
    },
    "grammar": "趋向补语的引申用法 (Extended Uses of Directional Complements): '出来' can indicate recognition or discovery through an action. E.g. 我听出来了，这是他的声音。(I can tell by listening; this is his voice.)",
    "grammarPoints": [
      { "title": "趋向补语的引申用法 (Extended Uses of Directional Complements)", "description": "'出来' can be used to indicate recognition or discovery through an action.", "example": "我听出来了，这是他的声音。— I can tell (by listening); this is his voice." }
    ],
    "exercises": []
  },
  "3-20": {
    "chapter_name": { "chinese": "我被他影响了", "pinyin": "Wǒ bèi tā yǐngxiǎng le", "english": "I was influenced by him" },
    "vocabulary": [
      { "word": "被", "pinyin": "bèi", "meaning": "by (passive marker)" },
      { "word": "影响", "pinyin": "yǐngxiǎng", "meaning": "influence; to affect" }
    ],
    "dialogues": {
      "text1": { "chinese": "你为什么喜欢学习汉语？——我被他影响了。", "pinyin": "Nǐ wèishénme xǐhuan xuéxí Hànyǔ?——Wǒ bèi tā yǐngxiǎng le.", "english": "Why do you like studying Chinese?——I was influenced by him." },
      "text2": { "chinese": "", "pinyin": "", "english": "" },
      "text3": { "chinese": "", "pinyin": "", "english": "" }
    },
    "grammar": "'被'字句 (The 'bei' Sentence): Used to form passive sentences. Structure: Receiver + 被 + Doer + V + 其他成分. E.g. 我的蛋糕被弟弟吃了。(My cake was eaten by my younger brother.)",
    "grammarPoints": [
      { "title": "'被'字句 (The 'bèi' Sentence)", "description": "Used to form passive sentences. Structure: Receiver + 被 + Doer + V + 其他成分.", "example": "我的蛋糕被弟弟吃了。— My cake was eaten by my younger brother." }
    ],
    "exercises": []
  },

  // ─── HSK-4 上册 (Shang) Lessons (keys: "4-1" through "4-10") ───────────────
  "4-1": {
    "chapter_name": { "chinese": "简单的爱情", "pinyin": "Jiǎndān de àiqíng", "english": "Simple love" },
    "vocabulary": [],
    "dialogues": { "text1": { "chinese": "", "pinyin": "", "english": "" }, "text2": { "chinese": "", "pinyin": "", "english": "" }, "text3": { "chinese": "", "pinyin": "", "english": "" } },
    "grammar": "HSK 4A Lesson 1",
    "exercises": []
  },
  "4-2": {
    "chapter_name": { "chinese": "真正的朋友", "pinyin": "Zhēnzhèng de péngyou", "english": "A true friend" },
    "vocabulary": [],
    "dialogues": { "text1": { "chinese": "", "pinyin": "", "english": "" }, "text2": { "chinese": "", "pinyin": "", "english": "" }, "text3": { "chinese": "", "pinyin": "", "english": "" } },
    "grammar": "HSK 4A Lesson 2",
    "exercises": []
  },
  "4-3": {
    "chapter_name": { "chinese": "经理对我印象不错", "pinyin": "Jīnglǐ duì wǒ yìnxiàng búcuò", "english": "The manager has a good impression of me" },
    "vocabulary": [],
    "dialogues": { "text1": { "chinese": "", "pinyin": "", "english": "" }, "text2": { "chinese": "", "pinyin": "", "english": "" }, "text3": { "chinese": "", "pinyin": "", "english": "" } },
    "grammar": "HSK 4A Lesson 3",
    "exercises": []
  },
  "4-4": {
    "chapter_name": { "chinese": "不要太着急赚钱", "pinyin": "Búyào tài zháojí zhuànqián", "english": "Don't be in too much of a hurry to make money" },
    "vocabulary": [],
    "dialogues": { "text1": { "chinese": "", "pinyin": "", "english": "" }, "text2": { "chinese": "", "pinyin": "", "english": "" }, "text3": { "chinese": "", "pinyin": "", "english": "" } },
    "grammar": "HSK 4A Lesson 4",
    "exercises": []
  },
  "4-5": {
    "chapter_name": { "chinese": "只买对的，不买贵的", "pinyin": "Zhǐ mǎi duì de, bù mǎi guì de", "english": "Only buy what is right, not what is expensive" },
    "vocabulary": [],
    "dialogues": { "text1": { "chinese": "", "pinyin": "", "english": "" }, "text2": { "chinese": "", "pinyin": "", "english": "" }, "text3": { "chinese": "", "pinyin": "", "english": "" } },
    "grammar": "HSK 4A Lesson 5",
    "exercises": []
  },
  "4-6": {
    "chapter_name": { "chinese": "一分钱一分货", "pinyin": "Yì fēn qián yì fēn huò", "english": "You get what you pay for" },
    "vocabulary": [],
    "dialogues": { "text1": { "chinese": "", "pinyin": "", "english": "" }, "text2": { "chinese": "", "pinyin": "", "english": "" }, "text3": { "chinese": "", "pinyin": "", "english": "" } },
    "grammar": "HSK 4A Lesson 6",
    "exercises": []
  },
  "4-7": {
    "chapter_name": { "chinese": "最好的医生是自己", "pinyin": "Zuì hǎo de yīshēng shì zìjǐ", "english": "The best doctor is yourself" },
    "vocabulary": [],
    "dialogues": { "text1": { "chinese": "", "pinyin": "", "english": "" }, "text2": { "chinese": "", "pinyin": "", "english": "" }, "text3": { "chinese": "", "pinyin": "", "english": "" } },
    "grammar": "HSK 4A Lesson 7",
    "exercises": []
  },
  "4-8": {
    "chapter_name": { "chinese": "生活中不缺少美", "pinyin": "Shēnghuó zhōng bù quēshǎo měi", "english": "Life is not short of beauty" },
    "vocabulary": [],
    "dialogues": { "text1": { "chinese": "", "pinyin": "", "english": "" }, "text2": { "chinese": "", "pinyin": "", "english": "" }, "text3": { "chinese": "", "pinyin": "", "english": "" } },
    "grammar": "HSK 4A Lesson 8",
    "exercises": []
  },
  "4-9": {
    "chapter_name": { "chinese": "阳光总在风雨后", "pinyin": "Yángguāng zǒng zài fēngyǔ hòu", "english": "Sunshine always comes after the rain" },
    "vocabulary": [],
    "dialogues": { "text1": { "chinese": "", "pinyin": "", "english": "" }, "text2": { "chinese": "", "pinyin": "", "english": "" }, "text3": { "chinese": "", "pinyin": "", "english": "" } },
    "grammar": "HSK 4A Lesson 9",
    "exercises": []
  },
  "4-10": {
    "chapter_name": { "chinese": "幸福的标准", "pinyin": "Xìngfú de biāozhǔn", "english": "The standards of happiness" },
    "vocabulary": [],
    "dialogues": { "text1": { "chinese": "", "pinyin": "", "english": "" }, "text2": { "chinese": "", "pinyin": "", "english": "" }, "text3": { "chinese": "", "pinyin": "", "english": "" } },
    "grammar": "HSK 4A Lesson 10",
    "exercises": []
  }
};
