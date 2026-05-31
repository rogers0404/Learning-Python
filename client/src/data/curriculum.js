export const curriculum = [
  {
    id: 1,
    title: 'Python Explorer',
    subtitle: 'Discover the coding universe',
    unlocked: true,
    color: 'from-cyan-400 to-blue-700',
    topics: [
      {
        id: '1-1',
        title: 'What is programming?',
        description: 'Learn what programming is by exploring how computers follow instructions.',
        lesson: {
          explanation: 'Programming is like giving commands to a friendly robot. Python is one of the languages that makes the robot follow your ideas.',
          example: 'print("Hello, world!")\n# This tells the computer to say hello.',
          exercise: 'Write a line that makes the computer say your name.',
          quiz: [
            { question: 'Which command prints text?', choices: ['run()', 'print()', 'say()'], answer: 'print()' }
          ],
          challenge: {
            title: 'Make the computer say hello',
            story: 'A space friend needs a greeting message before launch.',
            objective: 'Use print() to show a friendly hello message.',
            starter: 'print("Hello from")\nprint("Python Explorer")',
            solution: 'print("Hello from Python Explorer!")',
            hint: 'Use one print statement and write a message in quotes.',
            reward: { xp: 15, coins: 5, badges: ['Hello Hero'], challengeId: '1-1' }
          }
        }
      },
      {
        id: '1-2',
        title: 'Python basics',
        description: 'See how Python uses text and commands to create simple programs.',
        lesson: {
          explanation: 'Python programs are built from instructions and words we type in the right order. We can make the computer do fun things by using print and comments.',
          example: 'print("Captain Python")\n# Comments help explain the code',
          exercise: 'Write a program with a printed message and a comment.',
          quiz: [
            { question: 'What does # do in Python?', choices: ['Add color', 'Create a comment', 'Run code'], answer: 'Create a comment' }
          ],
          challenge: {
            title: 'Create a funny robot introduction',
            story: 'Help the coding robot introduce itself to new players.',
            objective: 'Use print() and comments to create a short robot profile.',
            starter: '# Tell the robot who you are\nprint("I am RoboBuddy")',
            solution: 'print("I am RoboBuddy")\nprint("I love pizza and code!")',
            hint: 'Add another print line for the robot hobby.',
            reward: { xp: 18, coins: 8, badges: ['Robot Friend'], challengeId: '1-2' }
          }
        }
      }
    ],
    miniProject: 'Talking Robot'
  },
  {
    id: 2,
    title: 'Variables Kingdom',
    subtitle: 'Store values in magical jars',
    unlocked: false,
    color: 'from-emerald-400 to-teal-700',
    topics: [
      {
        id: '2-1',
        title: 'Variables',
        description: 'Variables keep values safe so you can use them again and again.',
        lesson: {
          explanation: 'A variable is like a treasure box with a name. You can fill it with words or numbers and use it later.',
          example: 'hero = "Luna"\nscore = 25\nprint(hero, score)',
          exercise: 'Create a variable for your favorite snack and print it.',
          quiz: [
            { question: 'What can a variable hold?', choices: ['Only numbers', 'Text or numbers', 'Nothing'], answer: 'Text or numbers' }
          ],
          challenge: {
            title: 'Store your superhero name',
            story: 'Save your secret hero name in a variable and reveal it.',
            objective: 'Use variables and print() to show a hero name.',
            starter: 'hero_name = ""\nprint(hero_name)',
            solution: 'hero_name = "Pixel Ninja"\nprint(hero_name)',
            hint: 'Put the name inside quotes and print the variable.',
            reward: { xp: 20, coins: 10, badges: ['Hero Maker'], challengeId: '2-1' }
          }
        }
      }
    ],
    miniProject: 'Player Profile Generator'
  },
  {
    id: 3,
    title: 'Input Adventure',
    subtitle: 'Talk to your Python program',
    unlocked: false,
    color: 'from-orange-400 to-rose-700',
    topics: [
      {
        id: '3-1',
        title: 'input()',
        description: 'Ask the player for information and use it in your game.',
        lesson: {
          explanation: 'The input() function lets your program listen to the player. It waits for typed answers and remembers them.',
          example: 'name = input("What is your name? ")\nprint("Hello", name)',
          exercise: 'Ask for the player’s favorite color and print a message.',
          quiz: [
            { question: 'Which function asks the player for text?', choices: ['print()', 'input()', 'listen()'], answer: 'input()' }
          ],
          challenge: {
            title: 'Ask the player’s name',
            story: 'The magic kingdom needs to greet the hero by name.',
            objective: 'Use input() and print() to create a welcoming message.',
            starter: 'player = input("What is your name? ")\n# Greet the player',
            solution: 'player = input("What is your name? ")\nprint("Welcome,", player, "to the adventure!")',
            hint: 'Save input to a variable and print it in a sentence.',
            reward: { xp: 22, coins: 12, badges: ['Friendly Host'], challengeId: '3-1' }
          }
        }
      }
    ],
    miniProject: 'Magic Interview Machine'
  },
  {
    id: 4,
    title: 'Conditionals Cave',
    subtitle: 'Choose your adventure path',
    unlocked: false,
    color: 'from-violet-400 to-purple-800',
    topics: [
      {
        id: '4-1',
        title: 'if / else',
        description: 'Make your program choose actions based on what happens.',
        lesson: {
          explanation: 'if and else let your code decide different results. It is like asking a question and choosing a path.',
          example: 'age = 10\nif age >= 10:\n    print("You can play!")\nelse:\n    print("Come back soon.")',
          exercise: 'Write a simple if statement for a number check.',
          quiz: [
            { question: 'Which word starts a condition?', choices: ['if', 'loop', 'print'], answer: 'if' }
          ],
          challenge: {
            title: 'Guessing age game',
            story: 'Build a small game that checks if someone is old enough to enter the cave.',
            objective: 'Use if/else to compare numbers and print a message.',
            starter: 'age = 8\n# Add your if/else statements',
            solution: 'age = 8\nif age >= 10:\n    print("Ready for the cave!")\nelse:\n    print("Wait until you are older.")',
            hint: 'Compare age with 10 and use else for the other path.',
            reward: { xp: 25, coins: 14, badges: ['Cave Explorer'], challengeId: '4-1' }
          }
        }
      }
    ],
    miniProject: 'Treasure Chest Game'
  },
  {
    id: 5,
    title: 'Loop Jungle',
    subtitle: 'Repeat actions with rhythm',
    unlocked: false,
    color: 'from-lime-400 to-emerald-800',
    topics: [
      {
        id: '5-1',
        title: 'for loops',
        description: 'Use loops to repeat actions without writing the same code again.',
        lesson: {
          explanation: 'A for loop repeats a block of code for each item in a list or a range of numbers.',
          example: 'for star in range(3):\n    print("*" )',
          exercise: 'Print the numbers 1 through 5 using a loop.',
          quiz: [
            { question: 'What does range(3) create?', choices: ['Three values', 'A word', 'A picture'], answer: 'Three values' }
          ],
          challenge: {
            title: 'Count rockets',
            story: 'Launch rockets by counting the crew on board.',
            objective: 'Use a loop to print rocket numbers.',
            starter: 'for rocket in range(3):\n    # Print a rocket message',
            solution: 'for rocket in range(3):\n    print("Rocket", rocket + 1, "is ready!")',
            hint: 'Use rocket + 1 to start counting at 1.',
            reward: { xp: 28, coins: 16, badges: ['Space Ranger'], challengeId: '5-1' }
          }
        }
      }
    ],
    miniProject: 'Rocket Launch Countdown'
  },
  {
    id: 6,
    title: 'Function Mountain',
    subtitle: 'Build reusable code tools',
    unlocked: false,
    color: 'from-fuchsia-400 to-pink-800',
    topics: [
      {
        id: '6-1',
        title: 'Functions',
        description: 'Functions let you write a name once and use the same steps many times.',
        lesson: {
          explanation: 'A function is a mini-program inside your program. It helps you keep code neat and reuse tasks.',
          example: 'def greet(name):\n    print("Hello", name)\ngreet("Ariel")',
          exercise: 'Create a function that prints a welcome message.',
          quiz: [
            { question: 'Which keyword defines a function?', choices: ['def', 'for', 'if'], answer: 'def' }
          ],
          challenge: {
            title: 'Create greeting functions',
            story: 'Teach your robot a reusable greeting skill.',
            objective: 'Make a function that prints a message using a name.',
            starter: 'def say_hello(name):\n    # Add the print statement\n\nsay_hello("Nova")',
            solution: 'def say_hello(name):\n    print("Hello", name, "welcome to the hero team!")\n\nsay_hello("Nova")',
            hint: 'Use print inside the function and call it after.',
            reward: { xp: 30, coins: 18, badges: ['Function Friend'], challengeId: '6-1' }
          }
        }
      }
    ],
    miniProject: 'Mini RPG Battle Functions'
  },
  {
    id: 7,
    title: 'Data Types Lab',
    subtitle: 'Organize your magic collections',
    unlocked: false,
    color: 'from-sky-400 to-indigo-900',
    topics: [
      {
        id: '7-1',
        title: 'Lists',
        description: 'Lists hold groups of items so you can keep many values together.',
        lesson: {
          explanation: 'A list is like a treasure pouch that stores many values in order. You can use each item by its position.',
          example: 'inventory = ["wand", "potion", "map"]\nprint(inventory[0])',
          exercise: 'Create a list of three favorite things and print one item.',
          quiz: [
            { question: 'What does a list use to keep values?', choices: ['Braces', 'Brackets', 'Quotes'], answer: 'Brackets' }
          ],
          challenge: {
            title: 'Inventory system',
            story: 'Your hero needs to organize their backpack items.',
            objective: 'Create a list of items and print the first item.',
            starter: 'bag = ["apple", "lamp", "scroll"]\nprint()',
            solution: 'bag = ["apple", "lamp", "scroll"]\nprint(bag[0])',
            hint: 'Use bag[0] to print the first item.',
            reward: { xp: 32, coins: 20, badges: ['Inventory Master'], challengeId: '7-1' }
          }
        }
      }
    ],
    miniProject: 'Pokemon-style Inventory'
  },
  {
    id: 8,
    title: 'Final Creator World',
    subtitle: 'Build your own creator project',
    unlocked: false,
    color: 'from-amber-400 to-rose-900',
    topics: [
      {
        id: '8-1',
        title: 'Final Creator Toolkit',
        description: 'Use everything you learned to build a fun project.',
        lesson: {
          explanation: 'Combine printing, variables, input, conditions, loops, functions, and lists to create a full experience.',
          example: 'def ask():\n    name = input("Your name? ")\n    print("Thanks", name)\nfor i in range(2):\n    ask()',
          exercise: 'Think of a simple game or story and try it in code.',
          quiz: [
            { question: 'What helps you reuse code?', choices: ['functions', 'comments', 'prints'], answer: 'functions' }
          ],
          challenge: {
            title: 'Adventure Story Game',
            story: 'Create a small story with choices and fun results.',
            objective: 'Write a few lines of Python that tell a short interactive story.',
            starter: 'name = input("Hero name: ")\nprint("Welcome,", name)',
            solution: 'name = input("Hero name: ")\nprint("Welcome,", name)\nprint("You find a glowing door.")\nchoice = input("Open it? yes/no: ")\nif choice == "yes":\n    print("A friendly dragon appears!")\nelse:\n    print("You explore the forest instead.")',
            hint: 'Use input() and if/else to make a choice.',
            reward: { xp: 40, coins: 25, badges: ['Final Creator'], challengeId: '8-1' }
          }
        }
      }
    ],
    miniProject: 'Final Creator Project'
  }
];
