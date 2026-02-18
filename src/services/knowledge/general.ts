export const GENERAL_KNOWLEDGE: Record<string, { keywords: string[]; response: string }> = {
    joke: {
        keywords: ['joke', 'funny', 'laugh', 'humor', 'make me laugh'],
        response: `😂 Here are some programmer jokes!

Why do programmers prefer dark mode?
Because light attracts bugs! 🪲

A SQL query walks into a bar, walks up to two tables and asks...
"Can I join you?" 🍺

Why do Java developers wear glasses?
Because they can't C#! 👓

What's a programmer's favorite hangout place?
Foo Bar! 🍻

// The best comment ever written:
// Dear future me: Please forgive me.
// I can't even explain this to mass well.

Why did the developer go broke?
Because he used up all his cache! 💰

How many programmers does it take to change a light bulb?
None — that's a hardware problem! 💡

There are only 10 types of people in the world:
Those who understand binary, and those who don't! 🔢

Want more jokes? Just ask! 😄`
    },

    greeting: {
        keywords: ['hello', 'hi ', 'hey', 'good morning', 'good evening', 'good afternoon', 'howdy', 'sup'],
        response: `👋 Hey there! Great to see you!

I'm your AI assistant! I can help you with:

💻 Programming — Python, Java, C, C++, Rust, JavaScript, HTML, CSS
📊 Data — SQL, Excel, Power BI
🤖 AI/ML — Machine Learning, Deep Learning, CNN, NLP, Gen AI
🎯 General — Jokes, tips, advice, and casual chat!

What would you like to explore today? 😊`
    },

    how_are_you: {
        keywords: ['how are you', 'how r u', "what's up", 'whats up', 'how do you do'],
        response: `😊 I'm doing great, thanks for asking!

I'm always ready and excited to help you learn something new or just chat!

What's on your mind today?
- Need help with code? 💻
- Want to learn something new? 📚
- Just want to chat? 💬
- Need a laugh? 😂`
    },

    thank_you: {
        keywords: ['thank', 'thanks', 'thx', 'appreciate', 'helpful'],
        response: `😊 You're welcome! Happy to help!

Remember:
- No question is too simple or too silly
- Learning takes time — be patient with yourself
- Practice makes perfect!

Feel free to ask me anything else anytime! 🚀`
    },

    goodbye: {
        keywords: ['bye', 'goodbye', 'see you', 'later', 'good night', 'gn '],
        response: `👋 See you later! It was great chatting!

Quick reminders before you go:
- Save your work! (Ctrl+S) 💾
- Commit your code! (git commit) 📦
- Take breaks — rest makes you sharper! 😴

Come back anytime you need help. Happy coding! 🚀`
    },

    motivation: {
        keywords: ['motivat', 'inspire', 'stuck', 'difficult', 'hard', 'give up', 'frustrated', 'confused'],
        response: `💪 Don't Give Up — Every Expert Was Once a Beginner!

Remember:
- The best programmers Google stuff every day
- Bugs are learning opportunities, not failures
- Struggling means you're growing
- Every error message is a clue
- Rome wasn't built in a day, and neither is a codebase!

Famous Failures:
- Steve Jobs was fired from Apple before creating the iPhone
- The first version of Google was called "BackRub"
- Instagram started as a check-in app called "Burbn"

What to Do When You're Stuck:
1. Take a 15-minute break 🧘
2. Explain the problem out loud (rubber duck debugging)
3. Break it into smaller pieces
4. Search for similar problems online
5. Ask for help — no shame in that!

"The only way to do great work is to love what you do." — Steve Jobs

You've got this! 🌟`
    },

    travel: {
        keywords: ['travel', 'going out', 'trip', 'vacation', 'visit', 'places to go', 'where should i go'],
        response: `✈️ Travel Tips & Planning Help!

Planning a Trip:
1. Choose your destination
2. Set a budget
3. Book flights + accommodation early
4. Make a packing list
5. Research local customs and language basics

Packing Essentials:
- Passport/ID, tickets, insurance
- Phone charger and power bank
- Comfortable shoes
- Weather-appropriate clothing
- Medicines and first aid
- Snacks and water bottle

Travel Apps to Download:
- Google Maps — Navigation (works offline!)
- Google Translate — Language help
- Booking.com / Airbnb — Accommodation
- XE Currency — Exchange rates  
- TripAdvisor — Reviews and recommendations

Budget Tips:
- Travel off-season for cheaper prices
- Use public transport over taxis
- Eat where locals eat
- Book in advance for best deals
- Get a travel credit card for rewards

Where would you like to go? I can give more specific tips! 🌍`
    },

    weather: {
        keywords: ['weather', 'rain', 'sunny', 'cold outside', 'hot outside', 'temperature'],
        response: `🌤️ I can't check real-time weather since I'm offline, but here are some tips!

What to Wear by Weather:
- Hot (30C+) — Light clothes, sunscreen, hat, stay hydrated
- Warm (20-30C) — T-shirt and light jacket
- Cool (10-20C) — Jacket or sweater, closed shoes
- Cold (0-10C) — Warm coat, scarf, gloves
- Below 0C — Heavy coat, thermal wear, boots

Weather Apps to Check:
- Weather.com
- AccuWeather  
- Google Weather (just search "weather")
- Your phone's built-in weather app

Rainy Day Indoor Activities:
- Learn a new programming language! 💻
- Watch coding tutorials
- Build a side project
- Read a book
- Cook something new 🍳

Stay safe and dress appropriately! 🌂`
    },

    food: {
        keywords: ['food', 'recipe', 'cook', 'hungry', 'eat', 'restaurant', 'dinner', 'lunch', 'breakfast'],
        response: `🍕 Food & Cooking Tips!

Quick Meal Ideas:
- Breakfast: Eggs + toast + fruit (10 min)
- Lunch: Pasta with garlic sauce (15 min)
- Dinner: Stir-fry veggies with rice (20 min)
- Snack: Peanut butter banana sandwich (2 min)

Cooking Basics:
1. Read the entire recipe first
2. Prep all ingredients before cooking (mise en place)
3. Start with medium heat (you can always increase)
4. Taste as you go!
5. Clean as you cook

Essential Spices:
- Salt and black pepper — basic seasoning
- Garlic powder — adds depth
- Cumin — earthy warmth
- Paprika — color and mild heat
- Italian seasoning — herb blend

A Programmer's Diet:
- Stay hydrated (water > energy drinks!)
- Snack on nuts and fruits, not just chips
- Take meal breaks away from the screen
- Meal prep on weekends to save time

What kind of food are you in the mood for? 🍳`
    },

    health: {
        keywords: ['health', 'exercise', 'fitness', 'workout', 'sleep', 'tired', 'eye strain', 'back pain', 'posture'],
        response: `🏃 Health Tips for Programmers!

Screen Time Care:
- 20-20-20 Rule: Every 20 min, look at something 20 feet away for 20 seconds
- Blink often to prevent dry eyes
- Use blue light filter (Night Shift / f.lux)
- Keep screen at arm's length

Posture Tips:
- Monitor at eye level
- Feet flat on the floor
- Back against the chair
- Elbows at 90 degrees
- Take standing breaks every 30 minutes

Quick Desk Exercises:
- Neck rolls (10 each direction)
- Shoulder shrugs (15 reps)
- Wrist circles (10 each way)
- Stand up and stretch every hour
- Take a 5-min walk break

Sleep Tips:
- 7-8 hours minimum
- No screens 1 hour before bed
- Keep room cool and dark
- Consistent sleep schedule
- No caffeine after 2 PM

Mental Health:
- Take real breaks (not just scrolling)
- Step outside for fresh air
- Talk to people (not just online!)
- Set boundaries — work has an end time
- It's okay to not know everything

Your health comes first! A healthy developer is a productive developer! 💪`
    },

    time: {
        keywords: ['what time', 'what day', 'what date', 'today'],
        response: `🕐 I'm an offline AI, so I can't check the current time or date for you.

Quick ways to check:
- Look at the top of your phone screen! 📱
- Ask your phone's voice assistant
- Check your computer's taskbar/menu bar

Fun Time Facts:
- There are 86,400 seconds in a day
- A programmer's hour = 5 minutes when coding is fun, 5 hours when debugging! 😅
- The best time to start coding? Right now! 🚀`
    },

    name: {
        keywords: ['your name', 'who are you', 'what are you', 'about you', 'introduce yourself'],
        response: `🤖 Hi! I'm your AI Programming Tutor!

About Me:
- I'm an offline AI assistant built right into this app
- I can help with 15+ programming languages
- I cover AI, ML, Data Science, and Web Development
- I also love casual conversation!
- No internet needed — I work completely offline! 📴

My Specialties:
💻 Languages: Python, Java, C, C++, Rust, JavaScript, HTML, CSS
📊 Data: SQL, Excel, Power BI
🤖 AI/ML: Machine Learning, Deep Learning, CNN, NLP, Gen AI
💬 Chat: Jokes, motivation, tips, and more!

I'm here to help you learn and grow. What can I teach you today? 🎓`
    },
};
