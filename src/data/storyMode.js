/**
 * Story Mode - Narrative wrapper for coding education
 * Transforms lessons into an epic adventure
 */

export const storyData = {
  // Story arc for Python course
  'python-basics': {
    title: '🐍 The Python Chronicles',
    description: 'Join Agent Py on a mission to save the Digital Realm',
    character: '🕵️ Agent Py',
    theme: 'cyber-spy',
    chapters: {
      'python-basics-1': {
        chapter: 1,
        title: 'First Contact',
        story: 'Welcome, recruit! The Digital Realm needs you. Your first mission: learn to communicate with our systems using the ancient language of Python. Master the print() command to send your first message!',
        missionBrief: 'Establish communication with the mainframe',
        reward: 'Communication Badge 📡'
      },
      'python-basics-2': {
        chapter: 2,
        title: 'Data Vault Access',
        story: 'Excellent work! Now we need you to store classified information. Variables are your digital lockers - they hold secrets, numbers, and crucial mission data. Learn to create and manage them!',
        missionBrief: 'Store and retrieve confidential data',
        reward: 'Data Keeper Medal 💾'
      },
      'python-basics-3': {
        chapter: 3,
        title: 'Calculation Protocol',
        story: 'The enemy is encrypting their messages with mathematical codes! You must master Python\'s calculation abilities to decrypt their plans. Add, subtract, multiply - break their codes!',
        missionBrief: 'Decrypt enemy communications using math',
        reward: 'Code Breaker Badge 🔢'
      },
      'python-basics-4': {
        chapter: 4,
        title: 'Interactive Interrogation',
        story: 'We\'ve captured an AI informant! Use input() to question it and gather intelligence. Your ability to interact with users is crucial for this mission.',
        missionBrief: 'Extract information from digital sources',
        reward: 'Interrogator Token 🎤'
      },
      'python-basics-5': {
        chapter: 5,
        title: 'Decision Point',
        story: 'CRITICAL ALERT! Multiple paths lie ahead. You must make split-second decisions using if statements. The fate of the mission depends on your logic!',
        missionBrief: 'Navigate through conditional scenarios',
        reward: 'Decision Maker Emblem ⚖️'
      },
      'python-basics-6': {
        chapter: 6,
        title: 'Loop of Eternity',
        story: 'The enemy has deployed repeating drone attacks! Use for loops to automate your defenses. Repeat your actions efficiently - time is running out!',
        missionBrief: 'Automate defensive systems with loops',
        reward: 'Automation Expert Star ⭐'
      },
      'python-basics-7': {
        chapter: 7,
        title: 'Persistence Protocol',
        story: 'Their firewall won\'t break easily. Keep trying with while loops! Persistence is key - your code must run until the objective is complete.',
        missionBrief: 'Break through enemy defenses with repetition',
        reward: 'Persistent Hacker Shield 🛡️'
      },
      'python-basics-8': {
        chapter: 8,
        title: 'Arsenal Assembly',
        story: 'Build your digital arsenal! Lists let you store multiple weapons, tools, and resources. Organize your inventory for the battles ahead!',
        missionBrief: 'Organize multiple resources efficiently',
        reward: 'Master Organizer Crown 👑'
      },
      'python-basics-9': {
        chapter: 9,
        title: 'Special Operations',
        story: 'You\'re ready for specialized missions! Functions are your secret weapons - reusable code that you can deploy anywhere. Create your tactical toolkit!',
        missionBrief: 'Develop reusable mission protocols',
        reward: 'Tactical Genius Trophy 🏆'
      },
      'python-basics-10': {
        chapter: 10,
        title: 'Final Showdown',
        story: '🚨 THE ULTIMATE TEST! The enemy mainframe is exposed. Combine everything you\'ve learned in an epic guessing game battle. This is it, Agent Py - save the Digital Realm!',
        missionBrief: 'Deploy all skills to defeat the final boss',
        reward: 'Digital Realm Savior Medal 🎖️'
      }
    }
  },

  // Story arc for JavaScript course
  'javascript-basics': {
    title: '⚡ The Web Wizards Quest',
    description: 'Master JavaScript magic to bring websites to life',
    character: '🧙 Wizard CodeMaster',
    theme: 'fantasy-magic',
    chapters: {
      'js-basics-1': {
        chapter: 1,
        title: 'The First Spell',
        story: 'Welcome to the Wizarding Academy of Web Magic! Your wand... I mean keyboard... awaits. Cast your first spell using console.log() to summon messages in the mystical browser console!',
        missionBrief: 'Learn your first incantation',
        reward: 'Apprentice Wand 🪄'
      },
      'js-basics-2': {
        chapter: 2,
        title: 'Magical Containers',
        story: 'Every wizard needs potion bottles! Variables (let and const) are your magical containers. Store spells, numbers, and enchanted objects safely!',
        missionBrief: 'Master the art of magical storage',
        reward: 'Potion Master Badge 🧪'
      },
      'js-basics-3': {
        chapter: 3,
        title: 'Spell Functions',
        story: 'Create reusable spells with functions! Arrow functions are the modern way - short, powerful, elegant. Build your spellbook!',
        missionBrief: 'Craft your first magical functions',
        reward: 'Spellbook of Power 📖'
      },
      'js-basics-4': {
        chapter: 4,
        title: 'Array of Artifacts',
        story: 'The dungeon is filled with magical artifacts! Use arrays and their mystical methods (map, filter) to organize and transform your loot!',
        missionBrief: 'Collect and organize magical items',
        reward: 'Artifact Collector Medallion 🗝️'
      },
      'js-basics-5': {
        chapter: 5,
        title: 'Object Grimoire',
        story: 'Objects are complex spells that hold multiple properties! Group related magical data together. Create powerful enchanted entities!',
        missionBrief: 'Master advanced magical structures',
        reward: 'Grand Grimoire 📜'
      },
      'js-basics-6': {
        chapter: 6,
        title: 'Path of Choices',
        story: 'A fork in the enchanted forest! Use if/else to make critical decisions. Choose wisely, young wizard!',
        missionBrief: 'Navigate the branching paths',
        reward: 'Wisdom Crystal 💎'
      },
      'js-basics-7': {
        chapter: 7,
        title: 'The Repetition Ritual',
        story: 'Some spells must be cast multiple times! Master the three sacred loops (for, for...of, while) to channel repeating magic!',
        missionBrief: 'Learn the art of magical repetition',
        reward: 'Loop Master Ring 💍'
      },
      'js-basics-8': {
        chapter: 8,
        title: 'Template of Power',
        story: 'Upgrade your incantations with template literals! Embed variables directly into your spells for maximum effect!',
        missionBrief: 'Master advanced spell formatting',
        reward: 'Template Tome 📚'
      },
      'js-basics-9': {
        chapter: 9,
        title: 'DOM Manipulation Magic',
        story: 'The most powerful magic of all - controlling the web page itself! Manipulate the Document Object Model to bend reality!',
        missionBrief: 'Control the fabric of web reality',
        reward: 'Reality Bender Staff 🪄✨'
      },
      'js-basics-10': {
        chapter: 10,
        title: 'The Final Enchantment',
        story: '⚡ LEGENDARY QUEST! Create a complete todo app using all your JavaScript magic. Prove you\'re a true Web Wizard!',
        missionBrief: 'Craft the Ultimate Magical Application',
        reward: 'Web Wizard Supreme Crown 👑⚡'
      }
    }
  },

  // Story arc for C++ course
  'cpp-basics': {
    title: '⚙️ The System Engineers Mission',
    description: 'Build powerful systems with C++ engineering',
    character: '🔧 Engineer Max',
    theme: 'engineering-tech',
    chapters: {
      'cpp-basics-1': {
        chapter: 1,
        title: 'System Boot',
        story: 'Welcome to Systems Engineering! You\'re joining an elite team that builds the world\'s fastest software. Your first task: initialize a C++ program and display system messages!',
        missionBrief: 'Initialize the core system',
        reward: 'System Engineer Badge 🔧'
      },
      'cpp-basics-2': {
        chapter: 2,
        title: 'Memory Allocation',
        story: 'C++ gives you direct control over computer memory! Declare typed variables and allocate resources efficiently. Every byte counts!',
        missionBrief: 'Master typed memory management',
        reward: 'Memory Manager Chip 💾'
      },
      'cpp-basics-3': {
        chapter: 3,
        title: 'Input/Output Systems',
        story: 'Build an interactive interface! Use cin to capture user input and create responsive systems. Real-time communication is essential!',
        missionBrief: 'Create responsive I/O systems',
        reward: 'Interface Designer Medal 🖥️'
      },
      'cpp-basics-4': {
        chapter: 4,
        title: 'Logic Gates',
        story: 'Implement decision-making circuits! Conditionals are your logic gates - route data flow based on conditions!',
        missionBrief: 'Design conditional logic circuits',
        reward: 'Logic Gate Architect Star ⭐'
      },
      'cpp-basics-5': {
        chapter: 5,
        title: 'Iteration Engine',
        story: 'Build a high-speed iteration engine with for loops! Process millions of operations per second!',
        missionBrief: 'Construct ultra-fast loops',
        reward: 'Speed Engineer Trophy 🏎️'
      },
      'cpp-basics-6': {
        chapter: 6,
        title: 'Continuous Operations',
        story: 'Some systems must run continuously! Implement while loops for persistent monitoring and operations!',
        missionBrief: 'Design persistent monitoring systems',
        reward: 'Persistence Operator Badge 🔄'
      },
      'cpp-basics-7': {
        chapter: 7,
        title: 'Array Processing',
        story: 'Handle massive datasets with arrays! Efficient data processing is the foundation of system engineering!',
        missionBrief: 'Master bulk data processing',
        reward: 'Data Processor Emblem 📊'
      },
      'cpp-basics-8': {
        chapter: 8,
        title: 'Modular Architecture',
        story: 'Design modular systems with functions! Break complex problems into reusable components!',
        missionBrief: 'Build scalable modular code',
        reward: 'Architect Master Key 🔑'
      },
      'cpp-basics-9': {
        chapter: 9,
        title: 'Direct Memory Access',
        story: 'ADVANCED! Access memory directly with pointers! This is raw power - use it wisely!',
        missionBrief: 'Master low-level memory control',
        reward: 'Memory Master Shield 🛡️'
      },
      'cpp-basics-10': {
        chapter: 10,
        title: 'System Integration',
        story: '🚨 FINAL PROJECT! Build a complete calculator system combining all your engineering skills! Show your mastery!',
        missionBrief: 'Engineer the Ultimate Calculator',
        reward: 'Master Systems Engineer Crown 👑🔧'
      }
    }
  },

  // Story arc for Java course
  'java-basics': {
    title: '☕ The Enterprise Architect Journey',
    description: 'Build enterprise-grade systems with Java',
    character: '🏢 Architect Java',
    theme: 'corporate-tech',
    chapters: {
      'java-basics-1': {
        chapter: 1,
        title: 'Enterprise Onboarding',
        story: 'Welcome to Java Corp! You\'re joining the world\'s most successful enterprise development team. Begin with the classic "Hello World" - every Java architect starts here!',
        missionBrief: 'Complete your first enterprise task',
        reward: 'Junior Developer Badge 💼'
      },
      'java-basics-2': {
        chapter: 2,
        title: 'Type-Safe Architecture',
        story: 'Java\'s strength is its type safety! Declare strongly-typed variables for bulletproof enterprise applications!',
        missionBrief: 'Implement type-safe data storage',
        reward: 'Type Safety Medal 🔒'
      },
      'java-basics-3': {
        chapter: 3,
        title: 'User Interface Layer',
        story: 'Build interactive applications with Scanner! Every enterprise system needs user input handling!',
        missionBrief: 'Create responsive user interfaces',
        reward: 'UI Developer Certificate 📱'
      },
      'java-basics-4': {
        chapter: 4,
        title: 'Business Logic Layer',
        story: 'Implement complex business rules with conditionals! Decision-making is the heart of enterprise software!',
        missionBrief: 'Code business logic rules',
        reward: 'Business Analyst Star ⭐'
      },
      'java-basics-5': {
        chapter: 5,
        title: 'Batch Processing',
        story: 'Process large datasets with for loops! Enterprise systems handle millions of records daily!',
        missionBrief: 'Implement high-volume processing',
        reward: 'Batch Processor Trophy 📦'
      },
      'java-basics-6': {
        chapter: 6,
        title: 'Continuous Services',
        story: 'Build services that run 24/7 with while loops! Enterprise applications never sleep!',
        missionBrief: 'Design always-on systems',
        reward: 'Service Engineer Badge 🌐'
      },
      'java-basics-7': {
        chapter: 7,
        title: 'Data Collections',
        story: 'Manage enterprise data with arrays! Organize information efficiently for maximum performance!',
        missionBrief: 'Master enterprise data structures',
        reward: 'Data Architect Emblem 🗄️'
      },
      'java-basics-8': {
        chapter: 8,
        title: 'Method Engineering',
        story: 'Design reusable methods for maintainable enterprise code! Clean architecture is professional architecture!',
        missionBrief: 'Build clean method structures',
        reward: 'Clean Code Certificate 📜'
      },
      'java-basics-9': {
        chapter: 9,
        title: 'Object-Oriented Design',
        story: 'Master OOP - the foundation of Java! Create classes and objects for real-world modeling!',
        missionBrief: 'Design object-oriented systems',
        reward: 'OOP Master Medallion 🎯'
      },
      'java-basics-10': {
        chapter: 10,
        title: 'Enterprise Capstone',
        story: '☕ FINAL PROJECT! Build a complete banking system using all Java principles! Demonstrate your enterprise architecture mastery!',
        missionBrief: 'Architect a Production System',
        reward: 'Enterprise Architect Crown 👑☕'
      }
    }
  },

  // Story arc for C Programming course
  'c-basics': {
    title: '©️ The System Architect Mission',
    description: 'Master low-level programming and system design',
    character: '⚙️ Engineer Carter',
    theme: 'systems-engineering',
    chapters: {
      'c-basics-1': {
        chapter: 1,
        title: 'First Contact',
        story: 'Welcome to C - the language that powers operating systems! Your journey into system-level programming begins with the classic "Hello World"!',
        missionBrief: 'Write your first C program',
        reward: 'C Programmer Badge ©️'
      },
      'c-basics-2': {
        chapter: 2,
        title: 'Data Foundation',
        story: 'Every system needs data! Master variables and data types - the building blocks of all programs!',
        missionBrief: 'Declare and use different data types',
        reward: 'Type Master Key 🔑'
      },
      'c-basics-3': {
        chapter: 3,
        title: 'Arithmetic Engine',
        story: 'Build computational power with operators! Addition, multiplication, modulus - the math behind the machine!',
        missionBrief: 'Perform calculations with operators',
        reward: 'Calculator Core ⚡'
      },
      'c-basics-4': {
        chapter: 4,
        title: 'Communication Protocol',
        story: 'Programs must communicate! Learn scanf and printf - the input/output foundation of C!',
        missionBrief: 'Read user input and display output',
        reward: 'I/O Master Badge 📡'
      },
      'c-basics-5': {
        chapter: 5,
        title: 'Decision Matrix',
        story: 'Programs must make choices! Master if-else statements to create intelligent decision-making systems!',
        missionBrief: 'Implement conditional logic',
        reward: 'Logic Gate Module 🎯'
      },
      'c-basics-6': {
        chapter: 6,
        title: 'Iteration Engine',
        story: 'Automate repetitive tasks with for loops! Build efficient iteration systems like a true engineer!',
        missionBrief: 'Master the for loop',
        reward: 'Loop Architect Medal 🔁'
      },
      'c-basics-7': {
        chapter: 7,
        title: 'Conditional Loops',
        story: 'While loops give you dynamic control! Execute code until conditions change - the power of conditional iteration!',
        missionBrief: 'Implement while loop logic',
        reward: 'Dynamic Control Unit 🔄'
      },
      'c-basics-8': {
        chapter: 8,
        title: 'Array Systems',
        story: 'Store and process multiple values efficiently! Arrays are the foundation of data processing!',
        missionBrief: 'Work with arrays',
        reward: 'Array Processor Chip 💾'
      },
      'c-basics-9': {
        chapter: 9,
        title: 'Function Modules',
        story: 'Break down complexity with functions! Reusable code modules are the mark of professional engineering!',
        missionBrief: 'Create and use functions',
        reward: 'Modular Design Certificate 📐'
      },
      'c-basics-10': {
        chapter: 10,
        title: 'Pointer Power',
        story: '©️ FINAL CHALLENGE! Master pointers - the ultimate power of C! Direct memory access gives you complete control!',
        missionBrief: 'Understand and use pointers',
        reward: 'C Master Supreme Crown 👑©️'
      }
    }
  },

  // Story arc for Data Structures course
  'data-structures': {
    title: '🏗️ The Algorithm Architect Journey',
    description: 'Design efficient data organization systems',
    character: '🧠 Architect Alex',
    theme: 'algorithmic-design',
    chapters: {
      'ds-1': {
        chapter: 1,
        title: 'The Blueprint',
        story: 'Every great structure begins with understanding! Learn how data structures organize information for optimal performance!',
        missionBrief: 'Understand data structure fundamentals',
        reward: 'Foundation Stone 🏛️'
      },
      'ds-2': {
        chapter: 2,
        title: 'Sequential Storage',
        story: 'Arrays are the bedrock of data storage! Master sequential access and dynamic resizing!',
        missionBrief: 'Implement array operations',
        reward: 'Array Master Badge 📊'
      },
      'ds-3': {
        chapter: 3,
        title: 'Linked Chain',
        story: 'Connect nodes in a chain! Linked lists provide dynamic, flexible data storage!',
        missionBrief: 'Build a linked list',
        reward: 'Chain Architect Medal 🔗'
      },
      'ds-4': {
        chapter: 4,
        title: 'Stack Architecture',
        story: 'LIFO - Last In, First Out! Stacks are everywhere - from function calls to undo operations!',
        missionBrief: 'Implement a stack',
        reward: 'Stack Builder Tool 📚'
      },
      'ds-5': {
        chapter: 5,
        title: 'Queue Design',
        story: 'FIFO - First In, First Out! Queues manage order and fairness in computing!',
        missionBrief: 'Create a queue system',
        reward: 'Queue Manager Badge 🎫'
      },
      'ds-6': {
        chapter: 6,
        title: 'Hash Power',
        story: 'Lightning-fast lookups with hash tables! O(1) access time - the speed of light!',
        missionBrief: 'Use hash tables effectively',
        reward: 'Hash Master Key 🔑'
      },
      'ds-7': {
        chapter: 7,
        title: 'Tree of Knowledge',
        story: 'Hierarchical data needs hierarchical structures! Binary trees organize data in layers!',
        missionBrief: 'Build a binary tree',
        reward: 'Tree Architect Branch 🌳'
      },
      'ds-8': {
        chapter: 8,
        title: 'Binary Search Power',
        story: 'Ordered trees enable blazing fast searches! BST operations in O(log n) time!',
        missionBrief: 'Implement BST operations',
        reward: 'Search Optimizer Medal 🔍'
      },
      'ds-9': {
        chapter: 9,
        title: 'Priority Systems',
        story: 'Some tasks are more important! Heaps give you priority queue superpowers!',
        missionBrief: 'Master heap operations',
        reward: 'Priority Controller 🎯'
      },
      'ds-10': {
        chapter: 10,
        title: 'Graph Networks',
        story: 'Connect everything! Graphs model relationships and networks in the real world!',
        missionBrief: 'Represent graphs',
        reward: 'Network Architect Badge 🕸️'
      },
      'ds-11': {
        chapter: 11,
        title: 'Breadth First',
        story: 'Explore level by level! BFS finds shortest paths and explores neighbors first!',
        missionBrief: 'Implement BFS traversal',
        reward: 'BFS Explorer Compass 🧭'
      },
      'ds-12': {
        chapter: 12,
        title: 'Depth First',
        story: 'Dive deep into paths! DFS explores as far as possible before backtracking!',
        missionBrief: 'Master DFS traversal',
        reward: 'DFS Navigator Map 🗺️'
      },
      'ds-13': {
        chapter: 13,
        title: 'Sorting Mastery',
        story: 'Order from chaos! Compare sorting algorithms and understand efficiency trade-offs!',
        missionBrief: 'Implement sorting algorithms',
        reward: 'Sort Master Certificate 📋'
      },
      'ds-14': {
        chapter: 14,
        title: 'Search Optimization',
        story: 'Finding needles in haystacks! Binary search cuts search time exponentially!',
        missionBrief: 'Master search algorithms',
        reward: 'Search Engine Core 🔎'
      },
      'ds-15': {
        chapter: 15,
        title: 'LRU Cache Challenge',
        story: '🏗️ ULTIMATE CHALLENGE! Build an LRU Cache combining hash tables and linked lists! The pinnacle of data structure mastery!',
        missionBrief: 'Implement production-grade LRU Cache',
        reward: 'Data Structures Supreme Crown 👑🏗️'
      }
    }
  }
};

/**
 * Get story data for a specific lesson
 */
export function getStoryForLesson(lessonId) {
  for (const courseId in storyData) {
    const course = storyData[courseId];
    if (course.chapters[lessonId]) {
      return {
        courseStory: {
          title: course.title,
          character: course.character,
          theme: course.theme
        },
        lessonStory: course.chapters[lessonId]
      };
    }
  }
  return null;
}

/**
 * Check if lesson has story mode
 */
export function hasStory(lessonId) {
  return getStoryForLesson(lessonId) !== null;
}
