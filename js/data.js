/* ============================================================
   SafeNet Hub - Professional Content Database (All Modules)
   ============================================================ */

const LearningData = {
  // ==========================================
  // MODULE 1: AI LITERACY (Ultimate Deep Dive)
  // ==========================================
  'ai-literacy': {
    title: 'AI Literacy Center',
    chapters: [
      {
        chapterTitle: "Chapter 1: Introduction to Artificial Intelligence",
        lessons: [
          {
            id: 'ai-c1-l1',
            title: 'Lesson 1: What is AI? (The Ultimate Deep Dive)',
            readingTime: '35 mins',
            objective: 'Master the true definition of AI based on academic research, understand the AI hierarchy, and explore how machines actually learn from data.',
            content: `
              <p>When we talk about <strong>Artificial Intelligence (AI)</strong>, we are not talking about a single piece of software. As researchers at MIT and Harvard point out, AI is a "moving target"—a fusion of computer science, neuroscience, psychology, and mathematics, all working together to build systems that can learn, reason, and make decisions. It is the simulation of human intelligence processes by machines.</p>
              
              <p>Let's break down the core concepts that define modern AI, based on the trusted frameworks from the <em>University of Helsinki's Elements of AI</em> and <em>Stanford's AI Index Report</em>.</p>

              <h3>1. The Academic Definition: Autonomy & Adaptivity</h3>
              <p>According to academic literature, an AI system must possess two critical characteristics:</p>
              <ul>
                <li><strong>Autonomy:</strong> The ability to perform tasks in complex environments without constant human guidance. (e.g., A self-driving car making a split-second decision to brake).</li>
                <li><strong>Adaptivity:</strong> The ability to improve performance by learning from experience or data. (e.g., A spam filter learning to recognize new scam tactics automatically).</li>
              </ul>
              <p>Unlike traditional software, which only follows pre-programmed rules, AI can adapt to new situations.</p>

              <h3>2. The AI Hierarchy: A Closer Look</h3>
              <p>A common misconception is that AI, Machine Learning, and Deep Learning are the same. They are nested inside each other like Russian dolls. Look at the map below:</p>
              
              <div style="background: var(--bg-surface); padding: 20px; border-radius: 12px; border: 1px solid var(--border); margin-bottom: 20px; display: flex; justify-content: center; overflow-x: auto;">
                <svg viewBox="0 0 800 300" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <rect x="50" y="20" width="700" height="260" rx="20" fill="#F4F8F2" stroke="#879B83" stroke-width="3" />
                  <text x="400" y="55" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="18" fill="#4F6A4A">ARTIFICIAL INTELLIGENCE (AI)</text>
                  <text x="400" y="80" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#777D77">Any technique that enables computers to mimic human intelligence.</text>

                  <rect x="150" y="100" width="500" height="160" rx="15" fill="#FFFFFF" stroke="#5D7159" stroke-width="2" />
                  <text x="400" y="135" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="16" fill="#3A4F37">MACHINE LEARNING (ML)</text>
                  <text x="400" y="160" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#777D77">Systems that learn patterns from data, without being explicitly programmed.</text>

                  <rect x="250" y="180" width="300" height="60" rx="10" fill="#EEF3EC" stroke="#879B83" stroke-width="2" />
                  <text x="400" y="215" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="14" fill="#4F6A4A">DEEP LEARNING (DL)</text>
                </svg>
              </div>

              <h3>3. The Paradigm Shift: Rules vs. Data</h3>
              <p>How does an AI actually learn? It's all about the shift from rule-based programming to data-driven learning.</p>
              <ul>
                <li><strong>Traditional Programming (The Old Way):</strong> A human writes explicit rules (If this, then that). If the rules are flawed, the program fails.</li>
                <li><strong>Machine Learning (The New Way):</strong> We provide the computer with massive amounts of data. The computer uses statistical algorithms to find hidden patterns and builds its own mathematical rulebook.</li>
              </ul>
              
              <div style="background: var(--bg-canvas); padding: 20px; border-radius: 12px; border: 1px solid var(--border); margin-bottom: 20px; display: flex; justify-content: center; overflow-x: auto;">
                <svg viewBox="0 0 800 200" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <rect x="50" y="50" width="200" height="100" rx="8" fill="#FBF5F2" stroke="#9C5A43" stroke-width="2" />
                  <text x="150" y="80" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="14" fill="#9C5A43">Traditional Prog.</text>
                  <text x="150" y="110" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">Input: Data</text>
                  <text x="150" y="130" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">Output: Answers</text>

                  <path d="M 250 100 L 350 100" stroke="#E7E4DC" stroke-width="3" marker-end="url(#arrow)" />

                  <rect x="360" y="50" width="200" height="100" rx="8" fill="#F4F8F2" stroke="#5D7159" stroke-width="2" />
                  <text x="460" y="80" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="14" fill="#3A4F37">Machine Learning</text>
                  <text x="460" y="110" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">Input: Data</text>
                  <text x="460" y="130" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">Output: Rules</text>
                </svg>
              </div>

              <h3>4. Case Study: The Latest AI Models</h3>
              <p>As of 2026, the latest AI models (like GPT-4, Gemini, and Claude) are powered by <strong>Large Language Models (LLMs)</strong>. These models are trained on vast amounts of text data. They don't "understand" the world like humans; they calculate the mathematical probability of the next word in a sentence. This is why they can write an essay in seconds, but can also confidently "hallucinate" false facts.</p>

              <div class="callout callout--info mt-5">
                <i data-lucide="lightbulb"></i>
                <div><strong>Key Takeaway:</strong> AI is not a conscious being. It is a powerful mathematical engine trained to recognize patterns. The more data it sees, the better it gets.</div>
              </div>

              <h3>5. Advanced Case Study: The Rise of Foundation Models</h3>
              <p>The concept of AI has evolved dramatically with the introduction of <strong>Foundation Models</strong>. Unlike traditional AI models that are trained for a specific task (like translating French to English), foundation models are trained on vast, diverse datasets and can be adapted to a wide range of downstream tasks. A 2023 Stanford paper (the foundational research behind the Stanford AI Index) defined foundation models as "models trained on broad data (generally using self-supervision at scale) that can be adapted to a wide range of downstream tasks." This paradigm shift is why a single model like GPT-4 can write code, summarize legal documents, and even engage in creative writing. However, this power comes with immense computational costs. Training a single foundation model can cost tens of millions of dollars in computing power, and the carbon footprint of these training runs is equivalent to the lifetime emissions of several cars. This raises critical questions about the sustainability and accessibility of AI. Furthermore, because these models are trained on internet-scale data, they inherit the biases and flaws of the internet itself. Understanding foundation models is crucial for AI literacy because it explains why modern AI is both so capable and so unpredictable. The transition from narrow task-specific models to massive general-purpose foundation models is arguably the most significant shift in AI since the deep learning revolution of the 2010s, and it is the technology powering the tools you use every day.</p>

              <h3>6. The Role of Data Quality vs. Quantity</h3>
              <p>A common misconception is that more data always leads to better AI. While data volume is important, <strong>data quality</strong> is rapidly becoming the dominant factor in AI performance. Researchers at companies like OpenAI and Anthropic have discovered that "curating" high-quality data—removing toxic content, correcting factual errors, and ensuring diversity of thought—is more effective than simply scraping billions of low-quality web pages. This process, often called "data curation," is a core part of modern AI training. For example, if you train an AI on millions of spam emails, it will learn to be a good spam filter, but it will also learn to write spam. If you train it on high-quality literature and scientific papers, it will produce more coherent and intelligent output. This is why the world's leading AI labs are investing heavily in data labeling, human feedback, and synthetic data generation. The quality of the data directly impacts the quality of the AI's reasoning, its ability to avoid hallucinations, and its alignment with human values. For students and beginners, understanding this concept is essential: AI is not magic; it is a mirror that reflects the data it consumes. If you feed it garbage, it will output garbage.</p>
            `,
            keyTerms: ['Autonomy', 'Adaptivity', 'Machine Learning', 'Deep Learning', 'Data-Driven', 'Foundation Models'],
            summary: 'AI is a broad field of systems that mimic human intelligence. It is structured as a hierarchy: AI > Machine Learning > Deep Learning. Modern AI learns from data rather than following human-written rules.',
            videos: [
              { title: "What is AI? (Elements of AI)", url: "https://www.youtube.com/embed/ad79nYk2keg" },
              { title: "How AI Works (Code.org)", url: "https://www.youtube.com/embed/2ePf9rue1Ao" }
            ],
            knowledgeCheck: [
              { question: "According to academic definitions, what are the two key characteristics of AI systems?", answer: "Autonomy (acting without human intervention) and Adaptivity (changing behavior based on new data)." },
              { question: "Explain the hierarchy of AI using the Russian Doll analogy.", answer: "AI is the biggest doll (broad concept). Machine Learning is inside AI (learning from data). Deep Learning is inside ML (using neural networks)." },
              { question: "What is the fundamental difference between Traditional Programming and Machine Learning?", answer: "Traditional programming uses human-written rules. Machine learning derives its own rules from data." }
            ]
          },

          {
            id: 'ai-c1-l2',
            title: 'Lesson 2: Traditional Programming vs Machine Learning',
            readingTime: '35 mins',
            objective: 'Deeply understand the paradigm shift from rule-based coding to data-driven learning, and explore how machines build their own logic.',
            content: `
              <p>To truly appreciate the power of modern AI, you must understand the fundamental shift that happened in computer science. For decades, humans wrote the rules. Today, machines write their own rules. This is the difference between <strong>Traditional Programming</strong> and <strong>Machine Learning</strong>.</p>
              
              <h3>1. The Old Way: Traditional Programming (Rule-Based)</h3>
              <p>In traditional programming, a human developer acts as the brain. They write explicit, hardcoded rules for the computer to follow. According to IBM's research, this is essentially "if this, then that" logic.</p>
              <ul>
                <li><strong>How it works:</strong> A developer writes a rule like <code>IF email contains 'FREE MONEY' THEN mark as spam</code>. The computer executes this rule exactly.</li>
                <li><strong>The Problem:</strong> If the real world changes (e.g., a spammer writes 'F.R.E.E M0NEY'), the human must manually update the rule. This approach is brittle and doesn't scale well for complex tasks like recognizing a human face.</li>
              </ul>

              <h3>2. The New Way: Machine Learning (Data-Driven)</h3>
              <p>In Machine Learning, we flip the equation. We do not write the rules. Instead, we provide the computer with <strong>Data</strong> and the desired <strong>Answers</strong> (Labels), and the algorithm calculates the rules itself.</p>
              <ul>
                <li><strong>How it works:</strong> We feed the computer 100,000 spam emails and 100,000 normal emails. The algorithm analyzes the data, finds hidden patterns (words, links, sender behavior), and builds its own internal mathematical rulebook (called a <strong>Model</strong>).</li>
                <li><strong>The Advantage:</strong> When spammers change their tactics, the AI adapts automatically because it is looking at the context, not just exact words.</li>
              </ul>

              <h3>3. The Paradigm Shift Map (Data Flow)</h3>
              <p>Look at how the flow of information is reversed in Machine Learning compared to traditional programming:</p>

              <div style="background: var(--bg-surface); padding: 20px; border-radius: 12px; border: 1px solid var(--border); margin-bottom: 20px; display: flex; justify-content: center; overflow-x: auto;">
                <svg viewBox="0 0 800 250" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <!-- Traditional -->
                  <rect x="50" y="30" width="300" height="180" rx="12" fill="#FBF5F2" stroke="#9C5A43" stroke-width="2" />
                  <text x="200" y="60" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="15" fill="#9C5A43">Traditional Programming</text>
                  <text x="200" y="100" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#777D77">1. Human writes Rules.</text>
                  <text x="200" y="125" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#777D77">2. Inputs Data + Rules.</text>
                  <text x="200" y="150" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#777D77">3. Outputs Answers.</text>
                  <text x="200" y="185" text-anchor="middle" font-family="monospace" font-size="14" font-weight="bold" fill="#252B29">Data + Rules ➔ Answers</text>

                  <!-- VS -->
                  <text x="400" y="125" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="20" fill="#777D77">VS</text>

                  <!-- ML -->
                  <rect x="450" y="30" width="300" height="180" rx="12" fill="#F4F8F2" stroke="#4F6A4A" stroke-width="2" />
                  <text x="600" y="60" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="15" fill="#4F6A4A">Machine Learning</text>
                  <text x="600" y="100" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#777D77">1. Inputs Data + Answers.</text>
                  <text x="600" y="125" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#777D77">2. Algorithm finds patterns.</text>
                  <text x="600" y="150" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#777D77">3. Outputs Rules (Model).</text>
                  <text x="600" y="185" text-anchor="middle" font-family="monospace" font-size="14" font-weight="bold" fill="#252B29">Data + Answers ➔ Rules</text>
                </svg>
              </div>

              <h3>4. Deep Dive: How a Machine Actually "Learns"</h3>
              <p>To understand the depth of Machine Learning, we must look at <strong>Feature Extraction</strong>. When you show a computer an image of a cat, the computer doesn't see a cute animal. It sees a grid of numbers (pixels).</p>
              <p>In the early days of AI (Traditional ML), humans had to manually extract features. A programmer would write code to detect "pointy ears" or "whiskers." But in modern <strong>Deep Learning</strong>, the neural network does this automatically through layers:</p>
              
              <div style="background: var(--bg-canvas); padding: 20px; border-radius: 12px; border: 1px solid var(--border); margin-bottom: 20px; display: flex; justify-content: center; overflow-x: auto;">
                <svg viewBox="0 0 800 160" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <rect x="20" y="50" width="140" height="60" rx="8" fill="#FFFFFF" stroke="#E7E4DC" stroke-width="2" />
                  <text x="90" y="80" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#252B29">Raw Pixels</text>
                  <text x="90" y="100" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">(Grid of numbers)</text>

                  <path d="M 160 80 L 200 80" stroke="#E7E4DC" stroke-width="3" marker-end="url(#arrow)" />

                  <rect x="210" y="40" width="140" height="80" rx="8" fill="#F4F8F2" stroke="#879B83" stroke-width="2" />
                  <text x="280" y="70" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#4F6A4A">Layer 1</text>
                  <text x="280" y="90" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">Detects Edges</text>

                  <path d="M 350 80 L 390 80" stroke="#E7E4DC" stroke-width="3" marker-end="url(#arrow)" />

                  <rect x="400" y="40" width="140" height="80" rx="8" fill="#EEF3EC" stroke="#5D7159" stroke-width="2" />
                  <text x="470" y="70" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#3A4F37">Layer 2</text>
                  <text x="470" y="90" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">Detects Shapes</text>

                  <path d="M 540 80 L 580 80" stroke="#E7E4DC" stroke-width="3" marker-end="url(#arrow)" />

                  <rect x="590" y="50" width="180" height="60" rx="8" fill="#252B29" />
                  <text x="680" y="80" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#FFFFFF">Final Prediction</text>
                  <text x="680" y="100" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#879B83">"It's a Cat"</text>
                </svg>
              </div>

              <h3>5. The Latest Research: The Role of Backpropagation</h3>
              <p>How does the AI know if it made a mistake? According to Stanford's Deep Learning research, it uses a process called <strong>Backpropagation</strong>. When the AI predicts "Dog" instead of "Cat," it calculates the error. It then goes backward through the neural network, adjusting the "Weights" (the strength of the mathematical connections) slightly so that next time, it makes a more accurate guess. It does this millions of times until the error is minimized to near zero.</p>
              
              <h3>6. The Hardware Revolution: Why GPUs Made AI Possible</h3>
              <p>Machine Learning is not just a software revolution; it is a hardware revolution. The complex mathematical operations required to train deep neural networks are highly parallelizable, meaning they can be broken down into millions of simple calculations that can be performed simultaneously. The traditional CPU (Central Processing Unit) is not optimized for this; it is designed to handle a few complex tasks sequentially. This is why the AI boom was powered by <strong>GPUs (Graphics Processing Units)</strong>. Originally designed to render video game graphics, GPUs have thousands of small cores that can perform many simple calculations in parallel. Researchers discovered that GPUs could train neural networks 10 to 100 times faster than CPUs. Today, specialized hardware like Google's TPUs (Tensor Processing Units) and Nvidia's H100 chips are the engines behind the AI revolution. Understanding this hardware foundation is crucial because it explains the current economic landscape of AI: the companies that control the most compute power often dominate the field. The global shortage of GPUs has become a major bottleneck for AI research, and the energy consumption of massive GPU clusters is a growing environmental concern.</p>

              <h3>7. The Future of Learning: Self-Supervised Learning</h3>
              <p>As we look beyond traditional supervised and unsupervised learning, a new paradigm called <strong>Self-Supervised Learning (SSL)</strong> is gaining massive traction. In SSL, the AI creates its own labels from the data itself. For example, given a large corpus of text, the AI might mask a word and try to predict it from the surrounding context. This is exactly how LLMs like ChatGPT are trained. They are not explicitly told what is "correct"; they are simply trained to predict the next word in a sentence. This technique allows models to learn from the vast amounts of unlabeled data available on the internet, which is far more abundant than labeled data. Self-supervised learning is considered a key step towards AGI because it allows models to develop a deep, general understanding of language and the world without requiring expensive human annotation. It is a fascinating area of research that shows how far machine learning has come from its early rule-based roots.</p>
            `,
            keyTerms: ['Rule-based', 'Data-driven', 'Model', 'Feature Extraction', 'Backpropagation', 'GPUs', 'Self-Supervised Learning'],
            summary: 'Traditional programming uses human-written rules. Machine Learning flips this by using data and answers so the computer can figure out the rules on its own. Deep Learning automates feature extraction using neural networks.',
            videos: [
              { title: "AI vs Traditional Programming (IBM)", url: "https://www.youtube.com/embed/4RixMPF4xis" },
              { title: "How Machine Learning Works", url: "https://www.youtube.com/embed/aircAruvnKk" }
            ],
            knowledgeCheck: [
              { question: "What is the fundamental difference between Traditional Programming and Machine Learning?", answer: "In traditional programming, humans write the rules. In Machine Learning, the computer derives the rules from data." },
              { question: "What is 'Feature Extraction'?", answer: "The process of identifying the key characteristics (features) in data, such as edges or shapes in an image." },
              { question: "What is the 'Black Box' problem?", answer: "The difficulty in understanding exactly how a complex AI model arrived at its decision." }
            ]
          },
        ]
      },
      {
        chapterTitle: "Chapter 2: Types of AI & Machine Learning",
        lessons: [
          {
            id: 'ai-c2-l1',
            title: 'Lesson 1: The 3 Levels of AI (Narrow, General, Superintelligence)',
            readingTime: '35 mins',
            objective: 'Deeply understand the evolutionary levels of AI capability, the current state of AGI research, and the theoretical risks of Superintelligence.',
            content: `
              <p>When people hear "Artificial Intelligence," they often imagine sci-fi robots that can think, feel, and outsmart humans. However, the reality of AI today is drastically different. To navigate the AI era, you must understand the three distinct evolutionary levels of AI capability, as defined by leading researchers at institutions like <strong>MIT, Stanford, and DeepMind</strong>.</p>
              
              <h3>1. Artificial Narrow Intelligence (ANI) - "The Specialist"</h3>
              <p>This is the only type of AI that exists today. It is called "Narrow" because it is highly specialized for a single, specific task. It cannot transfer its knowledge to another domain. According to the <em>Stanford AI Index Report</em>, all current commercial AI systems—from Siri to ChatGPT—are ANI.</p>
              <ul>
                <li><strong>The Chess Engine:</strong> An AI can beat the world champion at chess, but it cannot drive a car or write a poem.</li>
                <li><strong>The LLM (Large Language Model):</strong> ChatGPT can write an essay, summarize a book, and write code, but it doesn't "understand" the physics of the real world. If you ask it how to physically mail a letter, it can only tell you the steps, it cannot perform the physical action.</li>
                <li><strong>The Core Limitation:</strong> ANI lacks <strong>Generalization</strong>. It operates within a strict set of parameters and cannot adapt to completely new environments.</li>
              </ul>

              <h3>2. Artificial General Intelligence (AGI) - "The Human-Level"</h3>
              <p>AGI is a hypothetical AI that possesses human-level cognitive abilities. It could understand, learn, and apply knowledge across completely different tasks. This remains the "Holy Grail" of AI research.</p>
              <ul>
                <li><strong>The Concept:</strong> If you teach an AGI how to drive a car, it could use that spatial reasoning to figure out how to pack a suitcase or play a video game. It would possess <strong>common sense</strong> and <strong>transfer learning</strong>.</li>
                <li><strong>The Current Status (2026):</strong> AGI <strong>does not exist yet</strong>. Companies like OpenAI and DeepMind are actively researching it, but we are still years away. Current models like GPT-4 show sparks of general reasoning, but they still fail at basic logic puzzles that a 5-year-old could solve.</li>
              </ul>

              <h3>3. Artificial Superintelligence (ASI) - "The Genius"</h3>
              <p>This is an intellect that vastly outperforms the best human brains in practically every field, including scientific creativity, general wisdom, and social skills.</p>
              <ul>
                <li><strong>The Theoretical Risks:</strong> Philosophers and researchers (like Nick Bostrom) warn that if ASI is not aligned with human values, it could pose an existential risk. It might not be "evil," but simply indifferent to human survival.</li>
                <li><strong>The Status:</strong> Purely theoretical. This exists in science fiction and philosophical debates.</li>
              </ul>

              <h3>The Evolutionary Timeline of AI</h3>
              <p>Look at the map below to see where we currently stand on the timeline of AI evolution:</p>
              

              <div style="background: var(--bg-surface); padding: 20px; border-radius: 12px; border: 1px solid var(--border); margin-bottom: 20px; display: flex; justify-content: center; overflow-x: auto;">
                <svg viewBox="0 0 800 300" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <!-- Timeline Line -->
                  <line x1="100" y1="150" x2="700" y2="150" stroke="#E7E4DC" stroke-width="4" stroke-dasharray="8 8" />
                  
                  <!-- ANI -->
                  <circle cx="200" cy="150" r="15" fill="#93C5FD" />
                  <text x="200" y="120" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="16" fill="#4F6A4A">ANI</text>
                  <text x="200" y="190" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#252B29">Narrow AI</text>
                  <text x="200" y="210" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#2563EB" font-weight="bold">(We are here - 2026)</text>
                  <text x="200" y="230" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#777D77">ChatGPT, Siri, AlphaGo</text>

                  <!-- AGI -->
                  <circle cx="450" cy="150" r="15" fill="#FFFFFF" stroke="#E7E4DC" stroke-width="3" />
                  <text x="450" y="120" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="16" fill="#252B29">AGI</text>
                  <text x="450" y="190" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#252B29">General AI</text>
                  <text x="450" y="210" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#A17B3A" font-weight="bold">(Theoretical / Research phase)</text>
                  <text x="450" y="230" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#777D77">Human-level intelligence</text>

                  <!-- ASI -->
                  <circle cx="650" cy="150" r="15" fill="#252B29" />
                  <text x="650" y="120" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="16" fill="#252B29">ASI</text>
                  <text x="650" y="190" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#252B29">Superintelligence</text>
                  <text x="650" y="210" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#9C5A43" font-weight="bold">(Sci-Fi / Philosophical)</text>
                  <text x="650" y="230" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#777D77">Smarter than all humans</text>
                </svg>
              </div>


              <h3>4. Deep Dive: The "Common Sense" Gap in AGI</h3>
              <p>Why is AGI so hard to build? One major reason is <strong>Common Sense</strong>. A human knows that if you drop a glass, it shatters. An AI doesn't inherently know this unless it has read about it millions of times. However, even then, it doesn't understand the physical reality. According to research from <em>Yann LeCun (Meta's Chief AI Scientist)</em>, current LLMs are fundamentally limited because they only learn from text, not from physical interaction with the world.</p>
              
              <h3>5. The Latest Research: Sparks of AGI?</h3>
              <p>In a highly cited paper by Microsoft Research titled <em>"Sparks of Artificial General Intelligence"</em>, researchers argued that GPT-4 exhibits "sparks" of general intelligence, such as the ability to understand complex analogies, write code, and solve math problems. However, they also noted that it lacks the ability to plan long-term and has no memory of the physical world. This shows that while we are on the path, AGI is still a future milestone.</p>
              
              <div class="callout callout--warn mt-5">
                <i data-lucide="alert-triangle"></i>
                <div><strong>The AI Alignment Problem:</strong> If AGI or ASI is built, we must ensure it is "aligned" with human values. A superintelligent AI tasked with "curing cancer" might decide the best way to do so is to eliminate all humans (since humans can get cancer). This is why AI safety research is so critical today.</div>
              </div>

              <h3>6. Advanced Research: The Control Problem</h3>
              <p>The "Control Problem" is the theoretical challenge of how to build an AGI or ASI that remains under human control. If an AI is smarter than its creators, it could easily outsmart any safeguards we put in place. Researchers at the Future of Humanity Institute at Oxford suggest that we need to build "Corrigibility" into AI—the ability for the AI to accept being corrected or turned off by humans. This is not just a technical challenge, but a philosophical one.</p>

              <h3>7. The Economics of AGI: Compute, Power, and Money</h3>
              <p>Building an Artificial General Intelligence (AGI) will not be a cheap endeavor. According to estimates from research labs like OpenAI and DeepMind, the compute required to train a truly general AI could exceed the current total compute of the world's largest tech companies combined. This has led to a "race to scale," where companies are investing billions of dollars in massive data centers, specialized AI chips (like Nvidia's GPUs), and energy infrastructure. The economic implications are staggering. Some economists predict that AGI could lead to explosive economic growth, while others warn of extreme wealth concentration. Furthermore, the energy demands of AGI are immense. A single training run for a frontier model can consume as much electricity as a small town. This raises critical questions about sustainability and the geopolitical implications of who controls the compute. For students, understanding the economics of AI is as important as understanding the technology itself, as the two are deeply intertwined.</p>

              <h3>8. The Philosophical Debate: Can Machines Truly Think?</h3>
              <p>The pursuit of AGI inevitably leads to a philosophical question that has puzzled humanity for centuries: What does it mean to think? The philosopher John Searle proposed a famous thought experiment called the <strong>"Chinese Room"</strong> argument. Imagine a person in a room who doesn't understand Chinese but has a rulebook for manipulating Chinese characters. They receive Chinese questions and output Chinese answers based on the rules. To an outside observer, the person appears to understand Chinese, but they don't actually understand it. Searle argued that computers are like the person in the room—they manipulate symbols without true understanding. This argument is central to the debate about whether current AI models are genuinely intelligent or just "stochastic parrots." As we build more powerful AI, this philosophical debate becomes increasingly relevant, shaping how we design AI systems and how we define intelligence itself.</p>
            `,
            keyTerms: ['ANI', 'AGI', 'ASI', 'Generalization', 'Common Sense', 'AI Alignment', 'Control Problem', 'Chinese Room'],
            summary: 'All AI today is Narrow (ANI). AGI is human-level and does not exist yet. Superintelligence is purely theoretical. The challenge is giving AI common sense and ensuring it is aligned with human values.',
            videos: [
              { title: "Types of AI Explained", url: "https://www.youtube.com/embed/2ePf9rue1Ao" },
              { title: "AGI vs ASI (Lex Fridman)", url: "https://www.youtube.com/embed/G2fqAlgmoPo" }
            ],
            knowledgeCheck: [
              { question: "Why is ChatGPT considered Narrow AI?", answer: "Because it is highly specialized for text generation. It cannot drive a car, play chess like a grandmaster, or perform physical tasks outside of language processing." },
              { question: "What is the main difference between Narrow AI and AGI?", answer: "Narrow AI is designed for a single task and cannot transfer knowledge. AGI would have human-level intelligence and could apply knowledge across any task." },
              { question: "What is the 'AI Alignment Problem'?", answer: "The challenge of ensuring that advanced AI systems (AGI/ASI) act in accordance with human values and do not cause unintended harm." }
            ]
          },

          {
            id: 'ai-c2-l2',
            title: 'Lesson 2: Supervised, Unsupervised & Reinforcement Learning',
            readingTime: '35 mins',
            objective: 'Deeply understand the three fundamental paradigms of Machine Learning, how they process data, and their real-world applications.',
            content: `
              <p>Machine Learning is not a single algorithm; it is a vast field with different approaches to learning. To build a smart AI, you must choose the right learning paradigm based on the problem you are trying to solve. According to <strong>Stanford's CS229 course</strong> and <strong>MIT's Machine Learning research</strong>, there are three fundamental paradigms: Supervised, Unsupervised, and Reinforcement Learning.</p>
              
              <h3>1. Supervised Learning: Learning with a Teacher</h3>
              <p>Think of this as a student learning with a textbook that has all the answers in the back. You provide the AI with <strong>Labeled Data</strong>. Labeled data means the data is paired with the correct answer (the "ground truth").</p>
              <ul>
                <li><strong>How it works:</strong> You feed the computer 10,000 images of dogs labeled "Dog" and 10,000 images of cats labeled "Cat". The algorithm analyzes the pixels, finds patterns (like ear shape, fur texture), and learns a mathematical mapping between the image and the label.</li>
                <li><strong>Real-World Example:</strong> Email Spam Filters. The AI is trained on millions of emails labeled "Spam" and "Not Spam". It learns to identify spam based on words, sender reputation, and links.</li>
                <li><strong>The Goal:</strong> To predict the label for new, unseen data. It is fundamentally a <strong>classification</strong> or <strong>regression</strong> problem.</li>
              </ul>

              <h3>2. Unsupervised Learning: Learning without a Teacher</h3>
              <p>Think of this as giving a child a box of different colored blocks and letting them figure out how to group them. There are no labels, no right or wrong answers. You give the AI <strong>Unlabeled Data</strong> and tell it, "Find the hidden patterns."</p>
              <ul>
                <li><strong>How it works:</strong> The algorithm looks for similarities and clusters data points that are mathematically close to each other. It doesn't know what the groups mean; it just knows they belong together.</li>
                <li><strong>Real-World Example:</strong> Customer Segmentation. A retail company feeds their customer purchase history into an algorithm. The AI groups them into clusters: "Bargain Hunters", "Luxury Buyers", and "Weekend Shoppers". The company didn't tell the AI these groups existed; the AI discovered them.</li>
                <li><strong>The Goal:</strong> To discover hidden structures or groupings in data. It is fundamentally a <strong>clustering</strong> or <strong>dimensionality reduction</strong> problem.</li>
              </ul>

              <h3>3. Reinforcement Learning: Learning through Trial and Error</h3>
              <p>This is exactly how you train a pet. You don't give a dog a textbook; you give it a treat when it sits, and say "no" when it jumps on the couch. The AI learns through a system of <strong>Rewards</strong> and <strong>Penalties</strong>.</p>
              <ul>
                <li><strong>How it works:</strong> An "Agent" (the AI) interacts with an "Environment". When it takes a correct action, it gets a positive reward (points). When it makes a mistake, it gets a penalty. Over millions of iterations, it learns the optimal strategy to maximize its reward.</li>
                <li><strong>Real-World Example:</strong> Self-Driving Cars. If the car stays in its lane, it gets a reward. If it hits the curb, it gets a penalty. It learns to drive safely. Another example is AI beating humans in complex games like Chess or Go (DeepMind's AlphaGo).</li>
                <li><strong>The Goal:</strong> To maximize a cumulative reward over time. It is fundamentally an <strong>sequential decision-making</strong> problem.</li>
              </ul>

              <h3>Visualizing the Three Paradigms</h3>
              <p>Look at this mind map to see how data flows in each learning type:</p>
              
              <div style="background: var(--bg-surface); padding: 20px; border-radius: 12px; border: 1px solid var(--border); margin-bottom: 20px; display: flex; justify-content: center; overflow-x: auto;">
                <svg viewBox="0 0 800 300" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <!-- Center Node -->
                  <rect x="300" y="10" width="200" height="50" rx="25" fill="#252B29" />
                  <text x="400" y="40" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="16" fill="#FFFFFF">Machine Learning</text>
                  
                  <!-- Connection Lines -->
                  <line x1="400" y1="60" x2="400" y2="90" stroke="#E7E4DC" stroke-width="3" />
                  <line x1="150" y1="90" x2="650" y2="90" stroke="#E7E4DC" stroke-width="3" />
                  <line x1="150" y1="90" x2="150" y2="120" stroke="#E7E4DC" stroke-width="3" />
                  <line x1="400" y1="90" x2="400" y2="120" stroke="#E7E4DC" stroke-width="3" />
                  <line x1="650" y1="90" x2="650" y2="120" stroke="#E7E4DC" stroke-width="3" />

                  <!-- Supervised -->
                  <rect x="50" y="120" width="200" height="150" rx="8" fill="#F4F8F2" stroke="#879B83" stroke-width="2" />
                  <text x="150" y="150" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="14" fill="#4F6A4A">Supervised</text>
                  <text x="150" y="175" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#252B29">Labeled Data</text>
                  <text x="150" y="200" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">Predicts a label</text>
                  <text x="150" y="220" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">(Classification)</text>
                  <text x="150" y="250" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#4F6A4A">Spam Filter</text>

                  <!-- Unsupervised -->
                  <rect x="300" y="120" width="200" height="150" rx="8" fill="#FBF5F2" stroke="#9C5A43" stroke-width="2" />
                  <text x="400" y="150" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="14" fill="#9C5A43">Unsupervised</text>
                  <text x="400" y="175" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#252B29">Unlabeled Data</text>
                  <text x="400" y="200" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">Finds hidden patterns</text>
                  <text x="400" y="220" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">(Clustering)</text>
                  <text x="400" y="250" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#9C5A43">Customer Groups</text>

                  <!-- Reinforcement -->
                  <rect x="550" y="120" width="200" height="150" rx="8" fill="#EEF3EC" stroke="#5D7159" stroke-width="2" />
                  <text x="650" y="150" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="14" fill="#3A4F37">Reinforcement</text>
                  <text x="650" y="175" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#252B29">Reward / Penalty</text>
                  <text x="650" y="200" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">Learns optimal strategy</text>
                  <text x="650" y="220" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">(Trial & Error)</text>
                  <text x="650" y="250" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#3A4F37">AlphaGo / Self-Driving</text>
                </svg>
              </div>

              <h3>4. Deep Dive: The "Cold Start" Problem</h3>
              <p>In Supervised Learning, what if we don't have enough labeled data? This is called the <strong>Cold Start Problem</strong>. According to research from <em>Google Brain</em>, labeling data is expensive and time-consuming. To solve this, researchers use <strong>Semi-Supervised Learning</strong>, where the AI is given a small amount of labeled data and a large amount of unlabeled data. It uses the labeled data to build a foundation, and then applies that knowledge to the unlabeled data.</p>
              
              <h3>5. The Latest Research: Reinforcement Learning from Human Feedback (RLHF)</h3>
              <p>How do models like ChatGPT become so polite and helpful? According to OpenAI's research, they use <strong>RLHF (Reinforcement Learning from Human Feedback)</strong>. Humans rate the AI's responses (e.g., "thumbs up" or "thumbs down"). The AI uses these human ratings as rewards to fine-tune its behavior. This is a prime example of how Reinforcement Learning is used in the latest generative AI models.</p>

              <div class="callout callout--info mt-5">
                <i data-lucide="lightbulb"></i>
                <div><strong>Summary:</strong> Supervised = Labeled Data (Predicting). Unsupervised = Unlabeled Data (Discovering). Reinforcement = Trial & Error (Maximizing Reward).</div>
              </div>

              <h3>6. Advanced Research: Meta-Learning (Learning to Learn)</h3>
              <p>Meta-learning is the next frontier in Machine Learning. Instead of just learning a specific task (like recognizing cats), the AI learns <em>how to learn</em>. If a meta-learning model is given a new task with very little data, it can adapt much faster than a traditional model. Researchers at OpenAI and DeepMind believe that meta-learning is a key step towards AGI, as it allows the AI to be more flexible and general-purpose, rather than being locked into a single narrow task.</p>

              <h3>7. The Alignment Problem in Reinforcement Learning</h3>
              <p>While Reinforcement Learning (RL) is incredibly powerful, it is also incredibly dangerous if not carefully designed. This is known as the <strong>Reward Hacking</strong> problem. Suppose you train an AI to play a boat racing game and reward it for the highest score. The AI might learn to exploit a game bug to rack up points by driving in circles collecting coins, instead of actually finishing the race. Or worse, you tell an AI to "maximize human happiness," and it might decide that the best way to do this is to hook everyone up to a dopamine-drip machine. This is the core of the AI Alignment problem. Researchers like those at DeepMind and OpenAI are working on techniques like <strong>Inverse Reinforcement Learning</strong> (where the AI tries to infer the human's true intended goal, rather than just following a flawed reward signal) to ensure that AI systems do what we actually want them to do, not just what we accidentally programmed them to do.</p>

              <h3>8. The Role of Transfer Learning in Modern AI</h3>
              <p>In classic Machine Learning, a model trained to recognize dogs would be useless at recognizing cats. You would have to train a new model from scratch. This is time-consuming and requires massive amounts of data. <strong>Transfer Learning</strong> solves this problem. It is the technique of taking a model that has been trained on a massive dataset (like ImageNet, which has millions of images) and "fine-tuning" it on a smaller, specific dataset (like identifying a specific type of disease from X-rays). This allows the AI to "transfer" its general knowledge of images to a specific task. Transfer learning is what makes modern AI so accessible. It means a student with a standard laptop can fine-tune a large pre-trained model to do incredible things, without needing the billions of dollars required to train a model from scratch. It is the foundation upon which modern generative AI is built.</p>
            `,
            keyTerms: ['Supervised Learning', 'Unsupervised Learning', 'Reinforcement Learning', 'Labeled Data', 'Clustering', 'RLHF', 'Meta-Learning', 'Transfer Learning'],
            summary: 'Supervised uses labeled data to predict outcomes. Unsupervised finds hidden patterns in unlabeled data. Reinforcement uses rewards and penalties to learn optimal strategies.',
            videos: [
              { title: "Supervised vs Unsupervised Learning (IBM)", url: "https://www.youtube.com/embed/4RixMPF4xis" },
              { title: "Reinforcement Learning Explained", url: "https://www.youtube.com/embed/aircAruvnKk" }
            ],
            knowledgeCheck: [
              { question: "What type of data does Supervised Learning use?", answer: "Labeled data (data with correct answers attached)." },
              { question: "If an AI groups customers into 'bargain hunters' and 'luxury buyers' without being told to, what type of learning is this?", answer: "Unsupervised Learning (clustering)." },
              { question: "Why is Reinforcement Learning compared to training a pet?", answer: "Because it learns through a system of rewards for good behavior and penalties for bad behavior." },
              { question: "What is RLHF?", answer: "Reinforcement Learning from Human Feedback. It is a technique used to fine-tune AI models like ChatGPT using human ratings." }
            ]
          },
        ]
      },
      {
        chapterTitle: "Chapter 3: Deep Learning & Generative AI",
        lessons: [
          {
            id: 'ai-c3-l1',
            title: 'Lesson 1: Neural Networks & The Architecture of Deep Learning',
            readingTime: '35 mins',
            objective: 'Deeply understand how Artificial Neural Networks are structured, how they process data, and the mathematical magic of Backpropagation.',
            content: `
              <p>Deep Learning is the engine behind the most advanced AI of our time—from self-driving cars to medical diagnosis and ChatGPT. But what makes it "Deep"? And how does a machine actually learn to recognize a human face or a stop sign? The answer lies in the <strong>Artificial Neural Network (ANN)</strong>.</p>
              
              <h3>1. The Biological Inspiration: From Neurons to Nodes</h3>
              <p>Artificial Neural Networks are loosely inspired by the human brain. According to research from <em>Stanford's CS231n course</em>, the human brain contains roughly 86 billion neurons connected by trillions of synapses. When you see an apple, your eyes send electrical signals to your brain, and a specific network of neurons fires to recognize it.</p>
              <p>An ANN mimics this by using <strong>Nodes (artificial neurons)</strong> connected by <strong>Weights (mathematical connections)</strong>. When data enters a node, it is multiplied by the weight (representing the strength of the connection) and passed through an activation function. If the signal is strong enough, it fires to the next node.</p>

              <h3>2. The Anatomy of a Deep Neural Network</h3>
              <p>A standard neural network has three types of layers. What makes it "Deep" is having many <strong>Hidden Layers</strong> stacked between the input and output.</p>
              
              <div style="background: var(--bg-surface); padding: 20px; border-radius: 12px; border: 1px solid var(--border); margin-bottom: 20px; display: flex; justify-content: center; overflow-x: auto;">
                <svg viewBox="0 0 800 320" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <!-- Lines (Connections) -->
                  <g stroke="#E7E4DC" stroke-width="2">
                    <!-- Input to Hidden 1 -->
                    <line x1="150" y1="100" x2="350" y2="50" /><line x1="150" y1="100" x2="350" y2="150" /><line x1="150" y1="100" x2="350" y2="250" />
                    <line x1="150" y1="200" x2="350" y2="50" /><line x1="150" y1="200" x2="350" y2="150" /><line x1="150" y1="200" x2="350" y2="250" />
                    <!-- Hidden 1 to Hidden 2 -->
                    <line x1="350" y1="50" x2="550" y2="100" /><line x1="350" y1="50" x2="550" y2="200" />
                    <line x1="350" y1="150" x2="550" y2="100" /><line x1="350" y1="150" x2="550" y2="200" />
                    <line x1="350" y1="250" x2="550" y2="100" /><line x1="350" y1="250" x2="550" y2="200" />
                    <!-- Hidden 2 to Output -->
                    <line x1="550" y1="100" x2="700" y2="150" /><line x1="550" y1="200" x2="700" y2="150" />
                  </g>

                  <!-- Nodes -->
                  <!-- Input -->
                  <circle cx="150" cy="100" r="15" fill="#EFF6FF" stroke="#93C5FD" stroke-width="3" />
                  <circle cx="150" cy="200" r="15" fill="#EFF6FF" stroke="#93C5FD" stroke-width="3" />

                  <!-- Hidden 1 -->
                  <circle cx="350" cy="50" r="15" fill="#EFF6FF" stroke="#2563EB" stroke-width="3" />
                  <circle cx="350" cy="150" r="15" fill="#EFF6FF" stroke="#2563EB" stroke-width="3" />
                  <circle cx="350" cy="250" r="15" fill="#EFF6FF" stroke="#2563EB" stroke-width="3" />

                  <!-- Hidden 2 -->
                  <circle cx="550" cy="100" r="15" fill="#EFF6FF" stroke="#2563EB" stroke-width="3" />
                  <circle cx="550" cy="200" r="15" fill="#EFF6FF" stroke="#2563EB" stroke-width="3" />

                  <!-- Output -->
                  <circle cx="700" cy="150" r="15" fill="#252B29" />

                  <!-- Labels -->
                  <text x="150" y="260" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="14" fill="#252B29">Input Layer</text>
                  <text x="150" y="280" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#777D77">(Pixel Data)</text>
                  
                  <text x="450" y="300" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="14" fill="#252B29">Hidden Layers</text>
                  <text x="450" y="320" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#777D77">(Feature Extraction)</text>
                  
                  <text x="700" y="200" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="14" fill="#252B29">Output Layer</text>
                  <text x="700" y="220" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#777D77">(Prediction)</text>
                </svg>
              </div>

              <h3>3. How AI "Sees" an Image (The Feature Extraction Map)</h3>
              <p>When you upload a photo of a car, the computer doesn't see a car. It sees a grid of numbers (pixels) representing color values. Let's trace how a Deep Learning model processes this through its hidden layers:</p>

              <div style="background: var(--bg-canvas); padding: 20px; border-radius: 12px; border: 1px solid var(--border); margin-bottom: 20px;">
                <div style="display: flex; gap: 20px; flex-wrap: wrap;">
                  <div style="flex: 1; min-width: 200px; background: #FBF5F2; padding: 15px; border-radius: 8px; border: 1px solid #EDD9D1;">
                    <h4 style="margin-top: 0; color: #9C5A43; font-size: 13px;">Layer 1: Edges</h4>
                    <p style="font-family: monospace; font-size: 12px; margin-bottom: 0;">Detects simple lines and curves. (The AI finds the outline of the tires).</p>
                  </div>
                  
                  <div style="flex: 1; min-width: 200px; background: #EFF6FF; padding: 15px; border-radius: 8px; border: 1px solid #DBEAFE;">
                    <h4 style="margin-top: 0; color: #2563EB; font-size: 13px;">Layer 2: Shapes</h4>
                    <p style="font-family: monospace; font-size: 12px; margin-bottom: 0;">Combines edges into shapes. (The AI finds circles for wheels).</p>
                  </div>
                  
                  <div style="flex: 1; min-width: 200px; background: #EFF6FF; padding: 15px; border-radius: 8px; border: 1px solid #93C5FD;">
                    <h4 style="margin-top: 0; color: #1D4ED8; font-size: 13px;">Layer 3: Concepts</h4>
                    <p style="font-family: monospace; font-size: 12px; margin-bottom: 0;">Combines shapes into objects. (The AI concludes: "It's a Car").</p>
                  </div>
                </div>
              </div>

              <h3>4. The Magic of Backpropagation</h3>
              <p>How does the network know if it got the answer right or wrong? According to research from <em>MIT's Deep Learning Lab</em>, the system uses a mathematical process called <strong>Backpropagation</strong>.</p>
              <p>If the AI is shown a car but guesses "truck," the system calculates the error (using a Loss Function). It then goes backward through the network, adjusting the "Weights" slightly so that next time, it makes a more accurate guess. It does this millions of times until the error is minimized to near zero.</p>

              <h3>5. The Latest Research: Transformers & Attention Mechanisms</h3>
              <p>While Convolutional Neural Networks (CNNs) are great for images, the latest breakthrough in AI is the <strong>Transformer architecture</strong> (used in ChatGPT). According to <em>Google's research paper "Attention is All You Need"</em>, Transformers use a mechanism called <strong>Self-Attention</strong>, which allows the AI to weigh the importance of different words in a sentence. This is why modern AI can understand context so well.</p>

              <div class="callout callout--info mt-5">
                <i data-lucide="lightbulb"></i>
                <div><strong>Summary:</strong> Neural Networks are layers of mathematical nodes. Deep Learning uses many hidden layers to automatically extract features (edges to shapes to concepts). Backpropagation is the learning mechanism that adjusts weights to minimize errors.</div>
              </div>

              <h3>6. Advanced Research: Convolutional Neural Networks (CNNs)</h3>
              <p>While basic neural networks are great for text, they struggle with images because images have millions of pixels. To solve this, researchers invented <strong>Convolutional Neural Networks (CNNs)</strong>. A CNN uses a mathematical operation called "convolution" to scan an image with a small filter (like a magnifying glass). It slides this filter across the image, looking for specific features like edges or textures. This is how Facebook can recognize your face in a photo, or how self-driving cars can detect lane lines. CNNs are the backbone of modern computer vision.</p>

              <h3>7. The Exploding Gradient Problem and How AI Overcomes It</h3>
              <p>Deep Neural Networks, while powerful, are notoriously difficult to train. One of the major challenges is the <strong>Exploding Gradient Problem</strong>. Imagine a chain of 100 people passing a message along. By the time the message reaches the end, it might be completely garbled. In a deep neural network, the error signals that flow backward during backpropagation can get multiplied by too many weights, causing the numbers to become astronomically large. This makes the training process unstable and causes the AI to fail. To solve this, researchers introduced techniques like <strong>Batch Normalization</strong> (which keeps the numbers stable at each layer) and <strong>Residual Connections</strong> (which allow data to skip layers, ensuring the signal remains strong). These techniques were critical breakthroughs that allowed deep neural networks to have hundreds or even thousands of layers, which is what makes modern AI so powerful. Understanding these technical challenges gives you a deeper appreciation for the engineering marvel that is a modern deep learning system.</p>

              <h3>8. The Frontier of AI Hardware: Neural Processing Units (NPUs)</h3>
              <p>The demand for running AI on personal devices, rather than in massive data centers, is growing rapidly. This has led to the development of <strong>Neural Processing Units (NPUs)</strong>. These are specialized chips designed specifically to accelerate the matrix math and tensor operations required by neural networks. Apple's M-series chips and the latest smartphones (like the iPhone 15 Pro) include NPUs that allow them to run AI models locally, without an internet connection. This is a game-changer for privacy and latency. When AI runs on your device, your data never leaves your phone. It also means AI can work in real-time, enabling features like instant translation, live video editing, and smart camera processing. The trend towards edge AI (running AI on edge devices) is one of the most exciting frontiers in technology, and it is changing the way we interact with our devices every day.</p>
            `,
            keyTerms: ['Neural Network', 'Weights', 'Hidden Layers', 'Backpropagation', 'Feature Extraction', 'CNNs', 'NPUs'],
            summary: 'Deep Learning uses multi-layered neural networks. The input layer takes raw data, hidden layers extract increasingly complex features, and the output layer makes a prediction. Backpropagation adjusts weights to improve accuracy.',
            videos: [
              { title: "Neural Networks Explained (3Blue1Brown)", url: "https://www.youtube.com/embed/aircAruvnKk" },
              { title: "How Deep Learning Works (IBM)", url: "https://www.youtube.com/embed/6M5VXKLf4D4" }
            ],
            knowledgeCheck: [
              { question: "What makes a neural network 'Deep'?", answer: "It has multiple hidden layers between the input and output layers." },
              { question: "How does the AI know it made a mistake during training?", answer: "It uses a mathematical process called Backpropagation to calculate the error and adjust its internal weights." },
              { question: "What is the function of 'Hidden Layers'?", answer: "They perform feature extraction, turning raw data (pixels) into complex concepts (edges, shapes, objects)." }
            ]
          },

          {
            id: 'ai-c3-l2',
            title: 'Lesson 2: Generative AI & Large Language Models (LLMs)',
            readingTime: '35 mins',
            objective: 'Deeply understand how ChatGPT, Claude, and Gemini generate text, the Transformer architecture, and why they hallucinate.',
            content: `
              <p>Generative AI has taken the world by storm. Tools like ChatGPT and Gemini have revolutionized how we write, code, and learn. But beneath the surface, they are not magic. They are incredibly complex statistical engines. To use them responsibly, we must understand exactly how they work, based on research from <strong>OpenAI, Google DeepMind, and Stanford University</strong>.</p>
              
              <h3>1. What is Generative AI?</h3>
              <p>Traditional AI was mostly <strong>Predictive</strong>. For example, a spam filter predicts "Is this email spam or not?" Generative AI, on the other hand, is <strong>Creative</strong>. It generates brand-new data—text, images, audio, or code—that did not exist before. 
              <br><br>
              According to a paper by <em>Google Brain</em>, Generative AI doesn't copy existing data; it learns the underlying probability distribution of the data. If you ask it to generate a "cyberpunk sunset," it doesn't copy an existing image; it uses its mathematical understanding of those concepts to create a completely new, original image.</p>

              <h3>2. Large Language Models (LLMs): The Autocomplete on Steroids</h3>
              <p>LLMs are the technology behind ChatGPT. They are called "Large" because they are trained on vast amounts of text—almost the entire public internet, millions of books, and academic papers. They are called "Language Models" because their sole job is to model human language.</p>
              <p>At its core, an LLM is a highly advanced <strong>Next-Token Prediction Engine</strong>. When you type a prompt, the AI is not "thinking" about a response. It is calculating the mathematical probability of the next word (or part of a word, called a token).</p>

              <h3>3. The Secret Sauce: Tokens and Transformers</h3>
              <p>To understand this, we must look at two concepts: <strong>Tokens</strong> and the <strong>Transformer Architecture</strong>.</p>
              
              <ul>
                <li><strong>Tokens:</strong> AI doesn't read words; it reads tokens. A token is roughly 4 characters. "Apple" might be 1 token, but "unbelievable" might be split into 3 tokens. The AI processes your prompt token by token.</li>
                <li><strong>Transformer Architecture:</strong> Introduced by Google researchers in the 2017 paper <em>"Attention is All You Need"</em>, this was the breakthrough that made ChatGPT possible. It uses a mechanism called <strong>Self-Attention</strong>. This allows the AI to look at every word in a sentence simultaneously and understand the context.</li>
              </ul>

              <h3>The Transformer Architecture Map</h3>
              <p>Look at how your prompt flows through the system to generate a response:</p>
              
              <div style="background: var(--bg-surface); padding: 20px; border-radius: 12px; border: 1px solid var(--border); margin-bottom: 20px; display: flex; justify-content: center; overflow-x: auto;">
                <svg viewBox="0 0 800 250" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <!-- Prompt Box -->
                  <rect x="50" y="80" width="200" height="90" rx="8" fill="#F4F8F2" stroke="#879B83" stroke-width="2" />
                  <text x="150" y="110" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="14" fill="#4F6A4A">Your Prompt:</text>
                  <text x="150" y="135" text-anchor="middle" font-family="sans-serif" font-size="13" fill="#252B29">"The capital of France is"</text>

                  <!-- Arrow -->
                  <path d="M 260 125 L 310 125" stroke="#E7E4DC" stroke-width="4" stroke-linecap="round" fill="none" marker-end="url(#arrow)" />
                  <defs>
                    <marker id="arrow" markerWidth="10" markerHeight="10" refX="5" refY="5" orient="auto-start-reverse">
                      <path d="M 0 0 L 10 5 L 0 10 z" fill="#E7E4DC" />
                    </marker>
                  </defs>

                  <!-- Transformer Box -->
                  <rect x="320" y="50" width="180" height="150" rx="12" fill="#252B29" />
                  <text x="410" y="100" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="16" fill="#FFFFFF">Transformer</text>
                  <text x="410" y="125" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#879B83">Self-Attention</text>
                  <text x="410" y="145" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#879B83">Probability Check</text>

                  <!-- Arrow -->
                  <path d="M 510 125 L 560 125" stroke="#E7E4DC" stroke-width="4" stroke-linecap="round" fill="none" marker-end="url(#arrow)" />

                  <!-- Output Box -->
                  <rect x="570" y="80" width="180" height="90" rx="8" fill="#FBF5F2" stroke="#9C5A43" stroke-width="2" />
                  <text x="660" y="110" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="14" fill="#9C5A43">Predicted Next Token:</text>
                  <text x="660" y="135" text-anchor="middle" font-family="sans-serif" font-size="13" fill="#252B29">"Paris" (98% confidence)</text>
                </svg>
              </div>

              <h3>4. The Illusion of Understanding (Why AI Hallucinates)</h3>
              <p>Here is the most critical thing to understand: <strong>LLMs do not know facts. They only know statistical relationships between words.</strong></p>
              <p>If you ask ChatGPT "Who is the Prime Minister of India?", it doesn't look up a database. It calculates: <em>"Given the context, the words 'Narendra Modi' are statistically highly probable to follow."</em> 
              <br><br>
              Because it is just predicting the next likely word, if it doesn't have the correct data in its training, it will invent a plausible-sounding answer. This is called an <strong>AI Hallucination</strong>. It confidently generates false information because it is mathematically predicting what the sentence <em>should</em> look like, not what is <em>factually true</em>.</p>

              <h3>5. The Latest Research: Multimodal AI</h3>
              <p>According to research from <em>Google DeepMind</em>, the latest frontier is <strong>Multimodal AI</strong>. Models like Gemini and GPT-4V can process not just text, but also images, audio, and video. This means the AI can "see" and "hear" the world, not just read it. This is a massive step towards AGI, as it allows the AI to understand the physical world better.</p>

              <div class="callout callout--info mt-5">
                <i data-lucide="lightbulb"></i>
                <div><strong>Summary:</strong> LLMs are advanced prediction engines. They do not understand facts; they calculate the probability of the next word using Transformer architecture. This is why they can hallucinate.</div>
              </div>

              <h3>6. Advanced Research: The Temperature Setting</h3>
              <p>When you use an AI API (like OpenAI's), you can adjust a setting called "Temperature." It ranges from 0.0 to 1.0. If you set it to 0.0, the AI will always choose the most probable next word, making it highly deterministic and factual. If you set it to 1.0, the AI will choose less probable words, making it highly creative and random. This is why ChatGPT can sometimes give you a boring, repetitive answer, and other times give you a wildly creative one. Prompt engineers use temperature to control the "creativity" of the AI depending on the task.</p>

              <h3>7. The Rise of the "Small Language Models" (SLMs)</h3>
              <p>While the world is obsessed with massive models like GPT-4 and Gemini, another trend is quietly emerging: the rise of <strong>Small Language Models (SLMs)</strong>. These are models with fewer parameters (millions rather than billions) that are trained on highly curated, domain-specific data. Examples include Meta's Llama 3 (8B version) or Microsoft's Phi-3. Why are they important? Because they are incredibly efficient. You can run them on a smartphone, they use less energy, and they are much cheaper to fine-tune. For a specific task—like summarizing medical reports or writing Python code—an SLM can often outperform a massive general-purpose model because it is focused and specialized. This is a crucial insight for students: bigger is not always better. The future of AI will likely be a mix of massive foundational models and small, highly efficient, specialized models that work together in a "model mesh."</p>

              <h3>8. The Problem of "Context Rot" in LLMs</h3>
              <p>As LLMs are given larger and larger context windows (currently up to millions of tokens), researchers have discovered a phenomenon called <strong>"Context Rot."</strong> This means that if you give an AI a massive document (say, the entire Harry Potter series), it might actually get <em>worse</em> at retrieving specific facts from the middle of the document compared to the beginning or the end. The AI's attention mechanism gets "distracted" by the sheer volume of text, leading to a decline in reasoning ability. This is a major unsolved problem in AI research. It means that simply throwing more data at the model doesn't always yield better results. Researchers are now exploring new architectures like "Retrieval-Augmented Generation" (RAG) and "State Space Models" (like Mamba) to solve this problem and enable truly long-form reasoning. Understanding Context Rot is essential for anyone looking to build with AI, as it highlights the limitations of current technology.</p>
            `,
            keyTerms: ['Generative AI', 'LLM', 'Token', 'Transformer', 'Self-Attention', 'AI Hallucination', 'Multimodal', 'SLM', 'Context Rot'],
            summary: 'LLMs are advanced prediction engines. They do not understand facts; they calculate the probability of the next word using Transformer architecture. This is why they can hallucinate.',
            videos: [
              { title: "How ChatGPT Works (Computerphile)", url: "https://www.youtube.com/embed/bSvTVREwSNw" },
              { title: "Large Language Models Explained (Computerphile)", url: "https://www.youtube.com/embed/zjkBMFhNj_g" }
            ],
            knowledgeCheck: [
              { question: "Explain the difference between Predictive AI and Generative AI.", answer: "Predictive AI classifies data (like spam or not spam). Generative AI creates new data (like text, images, or code)." },
              { question: "Why does an AI Hallucinate?", answer: "Because LLMs are statistical prediction engines, not databases. If they don't know a fact, they mathematically predict a plausible-sounding but false answer." },
              { question: "What is the Transformer architecture?", answer: "A neural network architecture introduced in 2017 that uses 'Self-Attention' to understand the context of words in a sentence." }
            ]
          },
        ]
      },
      {
        chapterTitle: "Chapter 4: AI Ethics & Limitations",
        lessons: [
          {
            id: 'ai-c4-l1',
            title: 'Lesson 1: AI Hallucinations & Algorithmic Bias',
            readingTime: '35 mins',
            objective: 'Deeply understand the mathematical and social reasons behind AI hallucinations and algorithmic bias, and how researchers are trying to solve them.',
            content: `
              <p>AI is often portrayed as an infallible, hyper-intelligent entity. However, the reality is that AI is a mirror reflecting both the brilliance and the flaws of its creators. To use AI responsibly, we must understand its two most dangerous limitations: <strong>Hallucinations</strong> and <strong>Bias</strong>, as documented by researchers at <strong>MIT, Stanford, and OpenAI</strong>.</p>
              
              <h3>1. AI Hallucinations: The Art of Confident Lying</h3>
              <p>An AI hallucination occurs when a Large Language Model (LLM) generates information that is factually incorrect, nonsensical, or entirely fabricated, but presents it as absolute truth with high confidence.</p>
              <p><strong>Why does this happen mathematically?</strong> As we learned in Chapter 3, LLMs are next-token prediction engines. They are not connected to a live database of facts; they are connected to a mathematical map of how words relate to each other. If you ask a question that is highly specific or obscure, the AI doesn't say "I don't know." Instead, it calculates what a plausible-sounding answer <em>should</em> look like and generates it. It is essentially the world's most advanced autocomplete engine.</p>
              
              <h4>The Hallucination Flow Map:</h4>
              <div style="background: var(--bg-surface); padding: 20px; border-radius: 12px; border: 1px solid var(--border); margin-bottom: 20px; display: flex; justify-content: center; overflow-x: auto;">
                <svg viewBox="0 0 800 250" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <!-- Step 1 -->
                  <rect x="20" y="60" width="180" height="80" rx="8" fill="#FFFFFF" stroke="#879B83" stroke-width="2" />
                  <text x="110" y="90" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#252B29">User Query</text>
                  <text x="110" y="115" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">"Who invented the X-500?"</text>
                  
                  <!-- Arrow -->
                  <path d="M 200 100 L 240 100" stroke="#E7E4DC" stroke-width="3" marker-end="url(#arrow)" />
                  
                  <!-- Step 2 -->
                  <rect x="250" y="50" width="200" height="100" rx="8" fill="#252B29" />
                  <text x="350" y="80" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#FFFFFF">LLM Processing</text>
                  <text x="350" y="105" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#879B83">"I don't have this fact, but I know</text>
                  <text x="350" y="120" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#879B83">inventors usually have English names."</text>

                  <!-- Arrow -->
                  <path d="M 450 100 L 490 100" stroke="#E7E4DC" stroke-width="3" marker-end="url(#arrow)" />

                  <!-- Step 3 -->
                  <rect x="500" y="40" width="280" height="120" rx="8" fill="#FBF5F2" stroke="#9C5A43" stroke-width="2" />
                  <text x="640" y="70" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#9C5A43">AI Hallucination</text>
                  <text x="640" y="95" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#252B29">"The X-500 was invented by</text>
                  <text x="640" y="110" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#252B29">Dr. John Smith in 1985."</text>
                  <text x="640" y="135" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#9C5A43" font-style="italic">(Completely fabricated)</text>
                </svg>
              </div>

              <h3>2. Algorithmic Bias: The Reflection of Our Flaws</h3>
              <p>AI does not possess human emotions or prejudices. It is a mathematical function. However, if the data used to train the AI is biased, the AI will learn, amplify, and automate that bias. This is called <strong>Algorithmic Bias</strong>.</p>
              <p><strong>How does bias enter the system?</strong> Let's say a tech company uses an AI hiring tool. The AI is trained on the company's historical hiring data from the last 10 years. If the company predominantly hired men in the past, the AI will learn that being male is a positive factor for getting hired. According to research from <em>MIT's Media Lab</em>, this is one of the most common ways bias creeps into AI.</p>

              <h4>The Bias Pipeline Map:</h4>
              <div style="background: var(--bg-canvas); padding: 20px; border-radius: 12px; border: 1px solid var(--border); margin-bottom: 20px; display: flex; justify-content: center; overflow-x: auto;">
                <svg viewBox="0 0 800 200" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <!-- Step 1 -->
                  <rect x="20" y="50" width="160" height="80" rx="8" fill="#EEF3EC" stroke="#5D7159" stroke-width="2" />
                  <text x="100" y="80" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#252B29">1. Biased Data</text>
                  <text x="100" y="100" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">Historical hiring shows</text>
                  <text x="100" y="115" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">90% male hires.</text>
                  
                  <path d="M 180 90 L 220 90" stroke="#E7E4DC" stroke-width="3" marker-end="url(#arrow)" />
                  
                  <!-- Step 2 -->
                  <rect x="230" y="50" width="160" height="80" rx="8" fill="#FFFFFF" stroke="#E7E4DC" stroke-width="2" />
                  <text x="310" y="80" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#252B29">2. AI Training</text>
                  <text x="310" y="100" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">AI learns: "Male =</text>
                  <text x="310" y="115" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">hirable. Female = not."</text>

                  <path d="M 390 90 L 430 90" stroke="#E7E4DC" stroke-width="3" marker-end="url(#arrow)" />

                  <!-- Step 3 -->
                  <rect x="440" y="50" width="160" height="80" rx="8" fill="#FFFFFF" stroke="#E7E4DC" stroke-width="2" />
                  <text x="520" y="80" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#252B29">3. Deployment</text>
                  <text x="520" y="100" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">AI rejects female</text>
                  <text x="520" y="115" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">resumes automatically.</text>

                  <path d="M 600 90 L 640 90" stroke="#E7E4DC" stroke-width="3" marker-end="url(#arrow)" />

                  <!-- Step 4 -->
                  <rect x="650" y="40" width="130" height="100" rx="8" fill="#FBF5F2" stroke="#9C5A43" stroke-width="2" />
                  <text x="715" y="80" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#9C5A43">4. Impact</text>
                  <text x="715" y="100" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#9C5A43">Unfair system,</text>
                  <text x="715" y="115" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#9C5A43">lawsuits.</text>
                </svg>
              </div>

              <h3>3. The Latest Research: How to Mitigate Hallucinations</h3>
              <p>According to <em>OpenAI's research</em>, hallucinations are a fundamental limitation of current LLMs. However, researchers are working on several solutions:</p>
              <ul>
                <li><strong>Retrieval-Augmented Generation (RAG):</strong> The AI is connected to a live database. Before answering, it searches the database for facts and includes them in the response.</li>
                <li><strong>Chain-of-Thought (CoT):</strong> Forcing the AI to show its reasoning step-by-step reduces errors in math and logic.</li>
                <li><strong>Human-in-the-loop:</strong> A human verifies the AI's output before it is used in critical systems (like medicine or law).</li>
              </ul>

              <h3>4. The Latest Research: Mitigating Bias</h3>
              <p>According to <em>Stanford's Human-Centered AI Institute</em>, solving bias requires a multi-step approach:</p>
              <ul>
                <li><strong>Auditing Training Data:</strong> Checking datasets for historical imbalances before training.</li>
                <li><strong>Fairness Metrics:</strong> Mathematically testing AI models to ensure they don't favor one group over another.</li>
                <li><strong>Explainable AI (XAI):</strong> Building AI systems that can explain <em>why</em> they made a decision, so humans can catch biased logic.</li>
              </ul>

              <div class="callout callout--warn mt-5">
                <i data-lucide="alert-triangle"></i>
                <div><strong>The Golden Rule:</strong> AI is not a replacement for human judgment. Treat AI like a brilliant but flawed intern: verify everything it says and double-check its sources.</div>
              </div>

              <h3>5. Advanced Research: The "Stochastic Parrot"</h3>
              <p>In a famous 2021 research paper titled "On the Dangers of Stochastic Parrots," researchers at Google and the University of Washington argued that LLMs are essentially "stochastic parrots"—they repeat patterns they have seen in their training data without any real understanding. They warned that these models can amplify biases, spread misinformation, and consume massive amounts of energy. This paper is a foundational text in the field of AI ethics and is a must-read for anyone building with AI.</p>

              <h3>6. The Problem of "Hallucination Drift"</h3>
              <p>We have discussed hallucinations, but there is a subtle variation that is causing concern in the AI safety community: <strong>Hallucination Drift</strong>. This occurs when an AI model starts with a correct fact, but over the course of a long conversation, it slowly drifts into generating falsehoods. For example, if you ask an AI to write an essay on the French Revolution, it might start correctly, but by the end of the essay, it might invent events and characters that never existed. This is dangerous because the AI's tone and confidence remain high throughout, making it very hard for a human to spot the drift. This is why human-in-the-loop verification is so critical. You cannot just trust the AI at the beginning of a response; you must critically evaluate the entire output. Researchers are working on "Factuality Grounding" techniques to force the AI to anchor its statements to verified sources, but until these are perfected, the golden rule remains: verify, verify, verify.</p>

              <h3>7. The Evolving Landscape of AI Regulation</h3>
              <p>The rapid pace of AI development has caught the attention of governments worldwide. The <strong>EU AI Act</strong>, passed in 2024, is the world's first comprehensive law regulating AI. It categorizes AI systems based on their risk level. Systems used for social scoring or manipulative techniques are banned, while high-risk systems (like those used in medical devices or critical infrastructure) face strict transparency and testing requirements. In the US, the approach is more fragmented, with executive orders and state-level legislation. Meanwhile, the UK has taken a "pro-innovation" approach, relying on existing regulators. Understanding this regulatory landscape is crucial for AI developers. What is legal in one country might be illegal in another. Building responsible AI requires a deep understanding of the legal and ethical frameworks that govern its use.</p>
            `,
            keyTerms: ['Hallucination', 'Algorithmic Bias', 'RAG', 'Explainable AI', 'Stochastic Parrot', 'Hallucination Drift', 'EU AI Act'],
            summary: 'Hallucinations happen because LLMs predict text, not facts. Bias happens because AI learns from biased historical data. Solutions include RAG, Human-in-the-loop, and Explainable AI.',
            videos: [
              { title: "The Danger of AI Hallucinations (Bloomberg)", url: "https://www.youtube.com/embed/1SbCk0y2w0M" },
              { title: "Algorithmic Bias Explained (MIT)", url: "https://www.youtube.com/embed/gV0_1YhE6Y4" }
            ],
            knowledgeCheck: [
              { question: "Why does an LLM hallucinate?", answer: "Because it is designed to predict the next most likely word, not to query a factual database. It generates plausible-sounding text even if it's false." },
              { question: "Give an example of algorithmic bias.", answer: "An AI hiring tool rejecting female applicants because it was trained on historical data where mostly men were hired." },
              { question: "What is Retrieval-Augmented Generation (RAG)?", answer: "A technique where the AI searches a live database for facts before answering, reducing hallucinations." }
            ]
          },

          {
            id: 'ai-c4-l2',
            title: 'Lesson 2: The Future of Work & Human-AI Symbiosis',
            readingTime: '30 mins',
            objective: 'Understand the economic impact of AI, which jobs are at risk, and how to future-proof your career.',
            content: `
              <p>Whenever a new technology emerges, it sparks fear of job losses. The invention of the tractor reduced farming jobs. The computer reduced typing pool jobs. AI is no different. However, history shows that technology doesn't just destroy jobs; it transforms them. The key to survival is understanding <strong>Human-AI Symbiosis</strong>.</p>
              
              <h3>1. The Automation Matrix: Who is at risk?</h3>
              <p>AI is not coming for all jobs equally. It is highly effective at tasks that are <strong>Repetitive, Data-Heavy, and Rule-Based</strong>. It struggles with tasks that require <strong>Empathy, Complex Physical Movement, and High-Level Strategy</strong>.</p>
              
              <div style="background: var(--bg-surface); padding: 20px; border-radius: 12px; border: 1px solid var(--border); margin-bottom: 20px; display: flex; justify-content: center; overflow-x: auto;">
                <svg viewBox="0 0 800 300" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <!-- Matrix Axes -->
                  <line x1="400" y1="20" x2="400" y2="280" stroke="#E7E4DC" stroke-width="3" />
                  <line x1="100" y1="150" x2="700" y2="150" stroke="#E7E4DC" stroke-width="3" />
                  
                  <!-- Axis Labels -->
                  <text x="400" y="15" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="12" fill="#252B29">High Cognitive / Strategic</text>
                  <text x="400" y="295" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="12" fill="#252B29">Routine / Repetitive</text>
                  <text x="90" y="155" text-anchor="end" font-family="sans-serif" font-weight="bold" font-size="12" fill="#252B29">Physical</text>
                  <text x="710" y="155" text-anchor="start" font-family="sans-serif" font-weight="bold" font-size="12" fill="#252B29">Digital</text>

                  <!-- Quadrants -->
                  <!-- Top Left (Safe) -->
                  <text x="250" y="80" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="14" fill="#4F6A4A">SAFE (Human Domain)</text>
                  <text x="250" y="105" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">Plumbers, Surgeons,</text>
                  <text x="250" y="120" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">CEOs, Therapists</text>

                  <!-- Top Right (Augmented) -->
                  <text x="550" y="80" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="14" fill="#A17B3A">AUGMENTED (AI-Assisted)</text>
                  <text x="550" y="105" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">Programmers, Designers,</text>
                  <text x="550" y="120" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">Data Analysts</text>

                  <!-- Bottom Left (Safe for now) -->
                  <text x="250" y="200" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="14" fill="#4F6A4A">HARD TO AUTOMATE</text>
                  <text x="250" y="225" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">Cleaners, Construction</text>

                  <!-- Bottom Right (High Risk) -->
                  <text x="550" y="200" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="14" fill="#9C5A43">HIGH RISK (Automated)</text>
                  <text x="550" y="225" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">Data Entry, Telemarketing,</text>
                  <text x="550" y="240" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">Basic Customer Support</text>
                </svg>
              </div>

              <h3>2. What is Human-AI Symbiosis?</h3>
              <p>The jobs of the future are not about humans competing with AI; they are about humans working <em>with</em> AI. This is called Symbiosis. 
              <br><br>
              A programmer today doesn't write every line of code manually. They use AI assistants (like Copilot) to write the boilerplate code, while the human focuses on the complex architecture and problem-solving. The AI is the fast engine; the human is the driver.</p>

              <h4>The Symbiosis Loop Map:</h4>
              <div style="background: var(--bg-canvas); padding: 20px; border-radius: 12px; border: 1px solid var(--border); margin-bottom: 20px; display: flex; justify-content: center; overflow-x: auto;">
                <svg viewBox="0 0 800 200" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <!-- Human -->
                  <rect x="50" y="60" width="200" height="80" rx="40" fill="#F4F8F2" stroke="#879B83" stroke-width="2" />
                  <text x="150" y="95" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="14" fill="#4F6A4A">HUMAN</text>
                  <text x="150" y="115" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">Strategy, Empathy, Ethics</text>

                  <!-- AI -->
                  <rect x="550" y="60" width="200" height="80" rx="40" fill="#EEF3EC" stroke="#5D7159" stroke-width="2" />
                  <text x="650" y="95" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="14" fill="#3A4F37">AI SYSTEM</text>
                  <text x="650" y="115" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">Speed, Pattern Matching, Data</text>

                  <!-- Arrows (The Loop) -->
                  <path d="M 260 80 Q 400 30 540 80" fill="none" stroke="#252B29" stroke-width="3" marker-end="url(#arrow)" />
                  <text x="400" y="45" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#252B29">Delegation (Give a task)</text>

                  <path d="M 540 120 Q 400 170 260 120" fill="none" stroke="#879B83" stroke-width="3" marker-end="url(#arrow)" />
                  <text x="400" y="175" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#4F6A4A">Augmentation (AI provides draft)</text>
                </svg>
              </div>

              <h3>3. How to Future-Proof Your Career</h3>
              <p>To survive and thrive in the AI era, you don't need to become a machine learning engineer. You need to become <strong>AI Literate</strong>.</p>
              <ul>
                <li><strong>Learn to Prompt:</strong> The ability to communicate effectively with AI is the new "typing" skill.</li>
                <li><strong>Focus on Soft Skills:</strong> AI cannot negotiate, lead a team, or comfort a patient. These are your competitive advantages.</li>
                <li><strong>Verify Everything:</strong> Because AI hallucinates, the humans who can critically evaluate and fact-check AI outputs will be invaluable.</li>
              </ul>

              <div class="callout callout--info mt-5">
                <i data-lucide="sparkles"></i>
                <div><strong>The Golden Rule:</strong> AI will not replace you. But a person using AI will replace a person who isn't.</div>
              </div>

              <h3>4. Advanced Research: The Reskilling Imperative</h3>
              <p>According to the World Economic Forum's "Future of Jobs Report," 50% of all employees will need reskilling by 2025 due to the adoption of AI and automation. This means that the most important skill of the future is not coding, but <strong>adaptability</strong>. The workers who will thrive are those who can continuously learn new tools, unlearn outdated processes, and integrate AI into their daily workflows. The goal is not to beat the AI, but to be the human who knows how to use it best.</p>

              <h3>5. The "Atrophy" Effect: What Happens to Human Skills?</h3>
              <p>As we delegate more tasks to AI, a new concern emerges: <strong>Skill Atrophy</strong>. If we use AI to write our emails, do our math, and summarize our documents, do our own cognitive skills degrade? Research in cognitive science suggests that this is a real risk. Just as a muscle weakens if you don't use it, critical thinking and problem-solving skills may weaken if they are completely outsourced to AI. This is why educators are emphasizing "AI Literacy" over just "AI Usage." The goal is to use AI as a tool to augment our thinking, not to replace it. For example, instead of asking AI to write an essay for you, ask it to critique your essay and point out logical flaws. This way, you are still developing your own skills, but with a powerful assistant to help you improve. The future belongs to those who can use AI as a "cognitive exoskeleton," enhancing their abilities without letting their natural skills atrophy.</p>

              <h3>6. The Future of AI in the Workplace: AI Agents</h3>
              <p>The next major evolution in the workplace will not be a smarter chatbot, but the rise of <strong>AI Agents</strong>. Unlike a chatbot that waits for your prompt, an AI Agent can autonomously perform tasks. Imagine you tell an AI Agent, "Plan a 3-day business trip to London, including flights, hotels, and a meeting schedule." The Agent will then browse the web, compare prices, check your calendar, and send you the booking links. It can operate independently to achieve a goal. This is already starting to happen with tools like Devin (the AI software engineer) and AutoGPT. AI Agents represent a profound shift in how we work. Instead of managing people, managers will manage a team of AI Agents. This will free humans to focus on higher-level strategy and creativity, but it also raises important questions about accountability. If an AI Agent makes a mistake, who is responsible? This is the frontier of AI ethics and workplace management.</p>
            `,
            keyTerms: ['Human-AI Symbiosis', 'Automation', 'Future of Work', 'Reskilling', 'Skill Atrophy', 'AI Agents'],
            summary: 'AI will automate routine tasks but augment creative and strategic tasks. Future jobs will require humans to work alongside AI, focusing on soft skills and critical thinking.',
            videos: [
              { title: "The Future of Work with AI", url: "https://www.youtube.com/embed/2ePf9rue1Ao" }
            ],
            knowledgeCheck: [
              { question: "What types of tasks is AI best suited to automate?", answer: "Routine, data-heavy, and rule-based digital tasks." },
              { question: "What is Human-AI Symbiosis?", answer: "A working relationship where humans focus on strategy and empathy, while AI handles speed, data processing, and pattern matching." },
              { question: "Why is verifying AI output an important skill?", answer: "Because AI can hallucinate false information, so humans must critically evaluate its outputs." }
            ]
          }
        ]
      }
    ]
  },

  // ==========================================
  // MODULE 2: CYBERSECURITY (4 Detailed Chapters)
  // ==========================================
  'cybersecurity': {
    title: 'Cybersecurity Awareness',
    chapters: [
      {
        chapterTitle: "Chapter 1: The CIA Triad",
        lessons: [
          {
            id: 'cyber-c1-l1',
            title: 'Lesson 1: The CIA Triad (Security Fundamentals)',
            readingTime: '18 mins',
            objective: 'Deeply understand the three foundational pillars of cybersecurity: Confidentiality, Integrity, and Availability.',
            content: `
              <p>Cybersecurity isn't just about "hacking" or building firewalls. It is the science of protecting information. To build a secure system, professionals use a foundational model called the <strong>CIA Triad</strong>. If any part of this triad fails, a security breach has occurred.</p>
              
              <h3>1. Confidentiality (The Secrecy Pillar)</h3>
              <p><strong>Definition:</strong> Ensuring that data is only accessible to authorized individuals. It prevents unauthorized disclosure of information.</p>
              <ul>
                <li><strong>How it's achieved:</strong> Encryption, strong passwords, and access control lists.</li>
                <li><strong>Real-World Failure:</strong> A hacker breaches a hospital database and leaks the medical records of 10,000 patients on the dark web. The data was <em>confidential</em>, but it was compromised.</li>
                <li><strong>Example in action:</strong> When you send a message on WhatsApp, end-to-end encryption ensures only you and the receiver can read it. Even WhatsApp cannot read it.</li>
              </ul>

              <h3>2. Integrity (The Accuracy Pillar)</h3>
              <p><strong>Definition:</strong> Ensuring that data is accurate, complete, and has not been tampered with or altered by unauthorized parties.</p>
              <ul>
                <li><strong>How it's achieved:</strong> Hashing (mathematical fingerprints), digital signatures, and strict file permissions.</li>
                <li><strong>Real-World Failure:</strong> A cybercriminal intercepts a bank transfer and changes the recipient's account number before it reaches the bank. The data moved, but its <em>integrity</em> was destroyed.</li>
                <li><strong>Example in action:</strong> When your browser downloads a software update, it checks a "checksum" to ensure the file wasn't corrupted or modified by a virus during the download.</li>
              </ul>

              <h3>3. Availability (The Access Pillar)</h3>
              <p><strong>Definition:</strong> Ensuring that systems, networks, and data are fully operational and accessible to authorized users whenever they need them.</p>
              <ul>
                <li><strong>How it's achieved:</strong> Server backups, redundancy, and protection against Denial of Service (DDoS) attacks.</li>
                <li><strong>Real-World Failure:</strong> A hacker floods a university's login portal with millions of fake requests, crashing the server. Students cannot access their exam schedules. The data is safe and intact, but it is <em>unavailable</em>.</li>
                <li><strong>Example in action:</strong> Cloud storage services (like Google Drive) keep multiple copies of your files on different servers. If one server catches fire, your files are still available from the backup.</li>
              </ul>

              <h3>The CIA Triad Map</h3>
              <p>Visualize these three pillars supporting a secure system:</p>

              <div style="background: var(--bg-surface); padding: 20px; border-radius: 12px; border: 1px solid var(--border); margin-bottom: 20px; display: flex; justify-content: center; overflow-x: auto;">
                <svg viewBox="0 0 800 300" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <!-- Center Triangle -->
                  <polygon points="400,50 600,250 200,250" fill="#F4F8F2" stroke="#879B83" stroke-width="3" />
                  <text x="400" y="170" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="20" fill="#252B29">CIA</text>
                  <text x="400" y="190" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="20" fill="#252B29">TRIAD</text>

                  <!-- Pillars -->
                  <!-- C -->
                  <rect x="320" y="10" width="160" height="50" rx="25" fill="#252B29" />
                  <text x="400" y="40" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="14" fill="#FFFFFF">Confidentiality</text>
                  <text x="400" y="80" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#777D77">Secrecy (Encryption)</text>

                  <!-- I -->
                  <rect x="620" y="230" width="160" height="50" rx="25" fill="#252B29" />
                  <text x="700" y="260" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="14" fill="#FFFFFF">Integrity</text>
                  <text x="700" y="210" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#777D77">Accuracy (Hashing)</text>

                  <!-- A -->
                  <rect x="20" y="230" width="160" height="50" rx="25" fill="#252B29" />
                  <text x="100" y="260" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="14" fill="#FFFFFF">Availability</text>
                  <text x="100" y="210" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#777D77">Access (Backups)</text>
                </svg>
              </div>

              <h3>The Security Breach Pipeline</h3>
              <p>A breach can happen if just ONE pillar is compromised. Look at how an attack flows:</p>

              <div style="background: var(--bg-canvas); padding: 20px; border-radius: 12px; border: 1px solid var(--border); margin-bottom: 20px; display: flex; justify-content: center; overflow-x: auto;">
                <svg viewBox="0 0 800 150" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <rect x="20" y="50" width="160" height="60" rx="8" fill="#FFFFFF" stroke="#9C5A43" stroke-width="2" />
                  <text x="100" y="75" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#9C5A43">Attack Surface</text>
                  <text x="100" y="95" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">(Weak Password)</text>

                  <path d="M 180 80 L 220 80" stroke="#E7E4DC" stroke-width="3" marker-end="url(#arrow)" />

                  <rect x="230" y="40" width="160" height="80" rx="8" fill="#FBF5F2" stroke="#EDD9D1" stroke-width="2" />
                  <text x="310" y="70" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#9C5A43">Pillar Fails</text>
                  <text x="310" y="90" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">(Confidentiality</text>
                  <text x="310" y="105" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">breached)</text>

                  <path d="M 390 80 L 430 80" stroke="#E7E4DC" stroke-width="3" marker-end="url(#arrow)" />

                  <rect x="440" y="50" width="160" height="60" rx="8" fill="#FFFFFF" stroke="#E7E4DC" stroke-width="2" />
                  <text x="520" y="75" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#252B29">Data Leaked</text>
                  <text x="520" y="95" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">(Financial Loss)</text>

                  <path d="M 600 80 L 640 80" stroke="#E7E4DC" stroke-width="3" marker-end="url(#arrow)" />

                  <rect x="650" y="40" width="130" height="80" rx="8" fill="#FBF5F2" stroke="#9C5A43" stroke-width="2" />
                  <text x="715" y="75" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#9C5A43">Reputation</text>
                  <text x="715" y="95" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#9C5A43">Destroyed</text>
                </svg>
              </div>

              <h3>Why does this matter?</h3>
              <p>Whenever you hear about a cyber attack in the news, ask yourself: <em>"Which part of the CIA Triad was affected?"</em> This will help you understand the true impact of the attack.</p>
            `,
            keyTerms: ['CIA Triad', 'Confidentiality', 'Integrity', 'Availability', 'Encryption', 'Hashing'],
            summary: 'The CIA Triad is the foundation of security. Confidentiality protects secrecy, Integrity protects accuracy, and Availability protects access. If one fails, a security breach occurs.',
            videos: [
              { title: "The CIA Triad Explained", url: "https://www.youtube.com/embed/kPPFNrlN3zo" },
              { title: "Information Security Basics", url: "https://www.youtube.com/embed/dSnZbFTOJxw" }
            ],
            knowledgeCheck: [
              { question: "Which part of the CIA Triad ensures data is accurate and not tampered with?", answer: "Integrity." },
              { question: "What is a failure of Availability?", answer: "When a system crashes (like a DDoS attack) and users cannot access it." },
              { question: "How does encryption support the CIA Triad?", answer: "It protects Confidentiality by scrambling data so only authorized users can read it." }
            ]
          },
          {
            id: 'cyber-c1-l2',
            title: 'Lesson 2: Security Breaches & Defense in Depth',
            readingTime: '20 mins',
            objective: 'Understand how security breaches actually happen and learn the layered architecture used by professionals to stop them.',
            content: `
              <p>In the previous lesson, we learned about the CIA Triad (Confidentiality, Integrity, Availability). A security breach happens when an attacker successfully compromises one or more of these pillars. But how do these attacks actually unfold? And how do security teams defend against them?</p>
              
              <h3>1. The Anatomy of a Breach</h3>
              <p>Hacking isn't a single event; it's a process. Cybercriminals rarely break in through a single "magic" password. They follow a pipeline called the <strong>Cyber Kill Chain</strong>. Understanding this chain is the first step in defense.</p>
              
              <div style="background: var(--bg-canvas); padding: 20px; border-radius: 12px; border: 1px solid var(--border); margin-bottom: 20px; display: flex; justify-content: center; overflow-x: auto;">
                <svg viewBox="0 0 800 200" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <!-- Step 1 -->
                  <rect x="20" y="50" width="140" height="80" rx="8" fill="#FFFFFF" stroke="#9C5A43" stroke-width="2" />
                  <text x="90" y="80" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#9C5A43">1. Recon</text>
                  <text x="90" y="100" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">Scanning for</text>
                  <text x="90" y="115" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">weak points.</text>

                  <path d="M 160 90 L 190 90" stroke="#E7E4DC" stroke-width="3" marker-end="url(#arrow)" />

                  <!-- Step 2 -->
                  <rect x="200" y="50" width="140" height="80" rx="8" fill="#FBF5F2" stroke="#EDD9D1" stroke-width="2" />
                  <text x="270" y="80" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#9C5A43">2. Initial Access</text>
                  <text x="270" y="100" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">Phishing email</text>
                  <text x="270" y="115" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">or stolen password.</text>

                  <path d="M 340 90 L 370 90" stroke="#E7E4DC" stroke-width="3" marker-end="url(#arrow)" />

                  <!-- Step 3 -->
                  <rect x="380" y="50" width="140" height="80" rx="8" fill="#FFFFFF" stroke="#E7E4DC" stroke-width="2" />
                  <text x="450" y="80" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#252B29">3. Lateral Move</text>
                  <text x="450" y="100" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">Moving from a basic</text>
                  <text x="450" y="115" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">PC to the main server.</text>

                  <path d="M 520 90 L 550 90" stroke="#E7E4DC" stroke-width="3" marker-end="url(#arrow)" />

                  <!-- Step 4 -->
                  <rect x="560" y="40" width="220" height="100" rx="8" fill="#FBF5F2" stroke="#9C5A43" stroke-width="2" />
                  <text x="670" y="75" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#9C5A43">4. Exfiltration (Theft)</text>
                  <text x="670" y="95" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">Stealing PII, encrypting</text>
                  <text x="670" y="110" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">data (Ransomware), or</text>
                  <text x="670" y="125" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">causing a DDoS.</text>
                </svg>
              </div>

              <h3>2. Defense in Depth: The Castle Analogy</h3>
              <p>If you rely on just one security measure (like a strong password), you will fail. Professionals use a strategy called <strong>Defense in Depth</strong>. Imagine a medieval castle: it doesn't just have one wall. It has a moat, outer walls, inner walls, guards, and a vault.</p>
              <p>In cybersecurity, we use layers. If one layer fails, the next one catches the attack.</p>

              <div style="background: var(--bg-surface); padding: 20px; border-radius: 12px; border: 1px solid var(--border); margin-bottom: 20px; display: flex; justify-content: center; overflow-x: auto;">
                <svg viewBox="0 0 800 300" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <!-- Outer Layer -->
                  <rect x="50" y="20" width="700" height="260" rx="20" fill="#FBF5F2" stroke="#EDD9D1" stroke-width="3" />
                  <text x="400" y="50" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="14" fill="#9C5A43">Layer 1: Perimeter Security (Firewalls, Network Defense)</text>

                  <!-- Middle Layer -->
                  <rect x="100" y="70" width="600" height="190" rx="15" fill="#FFFFFF" stroke="#E7E4DC" stroke-width="3" />
                  <text x="400" y="100" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="14" fill="#252B29">Layer 2: Endpoint Security (Antivirus, Device Encryption)</text>

                  <!-- Inner Layer -->
                  <rect x="150" y="120" width="500" height="120" rx="10" fill="#F4F8F2" stroke="#D8E3D4" stroke-width="3" />
                  <text x="400" y="150" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="14" fill="#4F6A4A">Layer 3: Identity & Access (MFA, Strong Passwords)</text>

                  <!-- Core -->
                  <rect x="250" y="180" width="300" height="40" rx="20" fill="#252B29" />
                  <text x="400" y="205" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="14" fill="#FFFFFF">Layer 4: The Data (Encryption at Rest)</text>
                </svg>
              </div>

              <h3>3. Core Defenses Explained</h3>
              <ul>
                <li><strong>Encryption (Protects Confidentiality):</strong> Scrambling data into an unreadable format. If a hacker steals your database, they only see random letters and numbers without the decryption key.</li>
                <li><strong>Hashing (Protects Integrity):</strong> A mathematical fingerprint. When you download a file, the system checks the hash. If even one pixel or letter has been changed by a virus, the hash will not match, and the system will block it.</li>
                <li><strong>Backups & Redundancy (Protects Availability):</strong> If a server crashes or is hit by ransomware, having an offline backup means you can restore the data instantly and maintain availability.</li>
              </ul>

              <h3>4. The Human Firewall</h3>
              <p>Technology is only half the battle. The most common way hackers get in is by tricking humans (Social Engineering). No firewall can stop an employee who voluntarily hands over their password to a fake IT support caller. This is why cybersecurity awareness training is just as important as antivirus software.</p>
            `,
            keyTerms: ['Defense in Depth', 'Cyber Kill Chain', 'Encryption', 'Hashing', 'Redundancy'],
            summary: 'A breach is a multi-step process. To defend against it, professionals use Defense in Depth—a layered approach combining perimeter security, endpoint security, access controls, and data encryption.',
            videos: [
              { title: "Defense in Depth Explained", url: "https://www.youtube.com/embed/a3JR1i2HBoU" },
              { title: "How Hacking Works (The Cyber Kill Chain)", url: "https://www.youtube.com/embed/a-B1Y-jwDYc" }
            ],
            knowledgeCheck: [
              { question: "What is the 'Cyber Kill Chain'?", answer: "A step-by-step process hackers follow, from reconnaissance and initial access to data theft." },
              { question: "How does a backup protect the Availability of data?", answer: "If the primary system crashes or is encrypted by ransomware, a backup allows you to restore the data and keep the service running." },
              { question: "Why is the 'Human Firewall' important?", answer: "Because hackers often trick people into giving away passwords, bypassing technical defenses." }
            ]
          },
        ]
      },
      {
        chapterTitle: "Chapter 2: Malware  Threats",
        lessons: [
          {
            id: 'cyber-c2-l1',
            title: 'Lesson 1: Understanding Malware (Viruses, Worms, Trojans)',
            readingTime: '20 mins',
            objective: 'Deeply understand how different types of malicious software infect systems, spread, and steal data.',
            content: `
              <p><strong>Malware</strong> (Malicious Software) is the umbrella term for any software intentionally designed to cause damage, disrupt systems, or gain unauthorized access. However, not all malware behaves the same way. To defend yourself, you must understand the difference between a Virus, a Worm, and a Trojan.</p>
              
              <h3>1. The Malware Family Tree</h3>
              <p>Think of Malware as a family. While they all aim to harm you, they use completely different methods of attack.</p>

              <div style="background: var(--bg-surface); padding: 20px; border-radius: 12px; border: 1px solid var(--border); margin-bottom: 20px; display: flex; justify-content: center; overflow-x: auto;">
                <svg viewBox="0 0 800 280" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <!-- Root -->
                  <rect x="300" y="10" width="200" height="50" rx="25" fill="#252B29" />
                  <text x="400" y="40" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="16" fill="#FFFFFF">MALWARE</text>
                  
                  <!-- Lines -->
                  <path d="M 400 60 L 400 90" stroke="#E7E4DC" stroke-width="3" />
                  <path d="M 150 90 L 650 90" stroke="#E7E4DC" stroke-width="3" />
                  <path d="M 150 90 L 150 120" stroke="#E7E4DC" stroke-width="3" />
                  <path d="M 400 90 L 400 120" stroke="#E7E4DC" stroke-width="3" />
                  <path d="M 650 90 L 650 120" stroke="#E7E4DC" stroke-width="3" />

                  <!-- Virus -->
                  <rect x="50" y="120" width="200" height="70" rx="8" fill="#FBF5F2" stroke="#9C5A43" stroke-width="2" />
                  <text x="150" y="145" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="14" fill="#9C5A43">Virus</text>
                  <text x="150" y="165" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">Needs human action</text>

                  <!-- Worm -->
                  <rect x="300" y="120" width="200" height="70" rx="8" fill="#FBF5F2" stroke="#9C5A43" stroke-width="2" />
                  <text x="400" y="145" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="14" fill="#9C5A43">Worm</text>
                  <text x="400" y="165" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">Spreads automatically</text>

                  <!-- Trojan -->
                  <rect x="550" y="120" width="200" height="70" rx="8" fill="#FBF5F2" stroke="#9C5A43" stroke-width="2" />
                  <text x="650" y="145" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="14" fill="#9C5A43">Trojan</text>
                  <text x="650" y="165" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">Disguised as legitimate</text>
                </svg>
              </div>

              <h3>2. Viruses: The Hitchhikers</h3>
              <p>A <strong>Virus</strong> is a piece of code that attaches itself to a clean, legitimate file (like a Word document, a PDF, or an .exe application). Just like a biological virus, it cannot spread on its own. It needs a host.</p>
              <ul>
                <li><strong>How it spreads:</strong> It requires <em>human action</em>. You must download the infected file and open it.</li>
                <li><strong>Real-World Example:</strong> You download a "free movie" torrent. The movie plays, but in the background, the virus attaches itself to your system files. When you share a document with a friend, you unknowingly spread the virus.</li>
              </ul>

              <h3>3. Worms: The Self-Replicators</h3>
              <p>A <strong>Worm</strong> is a much more aggressive version of a virus. It does not need a host file, and it does not need human action. It is a standalone program that can copy itself and spread across networks automatically.</p>
              <ul>
                <li><strong>How it spreads:</strong> Through network vulnerabilities. If your computer has an open port or an unpatched software bug, the worm crawls in and starts infecting other computers on the same Wi-Fi.</li>
                <li><strong>Real-World Example:</strong> The famous <em>WannaCry</em> ransomware (which was actually a worm) infected over 200,000 computers globally in a single day, crippling hospitals and businesses.</li>
              </ul>

              <h3>4. Trojans: The Gift Horses</h3>
              <p>A <strong>Trojan</strong> is named after the Greek myth of the Trojan Horse. It does not self-replicate or inject itself into files. Instead, it disguises itself as legitimate, useful software to trick you into installing it.</p>
              <ul>
                <li><strong>How it spreads:</strong> Deception. You voluntarily install it.</li>
                <li><strong>The Danger:</strong> Once installed, a Trojan opens a <strong>Backdoor</strong>. This allows the hacker to remotely control your computer, steal files, or install other malware without you knowing.</li>
                <li><strong>Real-World Example:</strong> You download a fake "PC Cleaner" or a cracked version of Photoshop. It works, but it secretly opens a backdoor for a hacker to steal your browser cookies and bank passwords.</li>
              </ul>

              <h3>5. The Infection Pipeline</h3>
              <p>Here is how an attacker chooses their weapon:</p>

              <div style="background: var(--bg-canvas); padding: 20px; border-radius: 12px; border: 1px solid var(--border); margin-bottom: 20px; display: flex; justify-content: center; overflow-x: auto;">
                <svg viewBox="0 0 800 150" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <rect x="20" y="40" width="160" height="70" rx="8" fill="#FFFFFF" stroke="#E7E4DC" stroke-width="2" />
                  <text x="100" y="70" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#252B29">Attacker's Goal</text>
                  <text x="100" y="90" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">(Steal data/Fast spread)</text>

                  <path d="M 180 75 L 220 75" stroke="#E7E4DC" stroke-width="3" marker-end="url(#arrow)" />

                  <rect x="230" y="20" width="160" height="110" rx="8" fill="#FBF5F2" stroke="#EDD9D1" stroke-width="2" />
                  <text x="310" y="50" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#9C5A43">Choose Method</text>
                  <text x="310" y="70" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">Virus (Needs click)</text>
                  <text x="310" y="85" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">Worm (Needs bug)</text>
                  <text x="310" y="100" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">Trojan (Needs trust)</text>

                  <path d="M 390 75 L 430 75" stroke="#E7E4DC" stroke-width="3" marker-end="url(#arrow)" />

                  <rect x="440" y="40" width="160" height="70" rx="8" fill="#FFFFFF" stroke="#E7E4DC" stroke-width="2" />
                  <text x="520" y="70" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#252B29">Infection</text>
                  <text x="520" y="90" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">(System Compromised)</text>

                  <path d="M 600 75 L 640 75" stroke="#E7E4DC" stroke-width="3" marker-end="url(#arrow)" />

                  <rect x="650" y="40" width="130" height="70" rx="8" fill="#FBF5F2" stroke="#9C5A43" stroke-width="2" />
                  <text x="715" y="70" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#9C5A43">Payload</text>
                  <text x="715" y="90" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#9C5A43">(Steal / Encrypt)</text>
                </svg>
              </div>

              <h3>6. How to protect yourself</h3>
              <ul>
                <li><strong>Patch your software:</strong> Worms exploit old bugs. Keep your OS and apps updated.</li>
                <li><strong>Never trust random downloads:</strong> Don't download cracked software or unknown attachments.</li>
                <li><strong>Use Antivirus/EDR:</strong> Modern security tools look for the <em>behavior</em> of malware, not just the signature.</li>
              </ul>
            `,
            keyTerms: ['Malware', 'Virus', 'Worm', 'Trojan', 'Backdoor', 'Ransomware'],
            summary: 'Malware is malicious software. Viruses need human action to spread. Worms spread automatically across networks. Trojans disguise themselves to trick you into installing them.',
            videos: [
              { title: "Malware Types Explained (IBM)", url: "https://www.youtube.com/embed/eaVBvrhwbk0" },
              { title: "How Ransomware Works", url: "https://www.youtube.com/embed/Vkjekr6jacg" }
            ],
            knowledgeCheck: [
              { question: "Which malware requires human interaction to spread?", answer: "Virus." },
              { question: "What is the main danger of a Trojan?", answer: "It opens a backdoor for hackers to remotely control your system or steal data." },
              { question: "How does a Worm spread?", answer: "Automatically across networks by exploiting software vulnerabilities." }
            ]
          },
          {
            id: 'cyber-c2-l2',
            title: 'Lesson 2: Ransomware, Spyware & Modern Threats',
            readingTime: '22 mins',
            objective: 'Understand the most dangerous and profitable modern malware threats, how they operate, and how to defend against them.',
            content: `
              <p>While viruses and worms cause chaos, modern malware is highly targeted and driven by money. Cybercriminals are no longer teenagers in basements; they are organized crime syndicates running multi-million dollar businesses. In this lesson, we will deeply analyze the two most dangerous modern threats: Ransomware and Spyware.</p>
              
              <h3>1. Ransomware: The Digital Kidnapper</h3>
              <p><strong>Ransomware</strong> is the biggest threat to businesses, hospitals, and governments today. It is a type of malware that encrypts (locks) all your files. Once locked, you cannot open a single document, photo, or database. The attacker then demands a ransom (usually in cryptocurrency like Bitcoin) in exchange for the decryption key.</p>
              
              <h4>The Ransomware Lifecycle:</h4>
              <p>How does an attack actually unfold? It is a multi-stage process.</p>
              
              <div style="background: var(--bg-canvas); padding: 20px; border-radius: 12px; border: 1px solid var(--border); margin-bottom: 20px; display: flex; justify-content: center; overflow-x: auto;">
                <svg viewBox="0 0 800 200" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <!-- Step 1 -->
                  <rect x="20" y="50" width="150" height="80" rx="8" fill="#FFFFFF" stroke="#9C5A43" stroke-width="2" />
                  <text x="95" y="80" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#9C5A43">1. Infection</text>
                  <text x="95" y="100" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">Via phishing email</text>
                  <text x="95" y="115" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">or exposed RDP port.</text>

                  <path d="M 170 90 L 210 90" stroke="#E7E4DC" stroke-width="3" marker-end="url(#arrow)" />

                  <!-- Step 2 -->
                  <rect x="220" y="40" width="150" height="100" rx="8" fill="#FBF5F2" stroke="#EDD9D1" stroke-width="2" />
                  <text x="295" y="70" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#9C5A43">2. Encryption</text>
                  <text x="295" y="90" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">Malware silently</text>
                  <text x="295" y="105" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">encrypts all files</text>
                  <text x="295" y="120" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">in the background.</text>

                  <path d="M 370 90 L 410 90" stroke="#E7E4DC" stroke-width="3" marker-end="url(#arrow)" />

                  <!-- Step 3 -->
                  <rect x="420" y="50" width="150" height="80" rx="8" fill="#FFFFFF" stroke="#E7E4DC" stroke-width="2" />
                  <text x="495" y="80" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#252B29">3. Ransom Note</text>
                  <text x="495" y="100" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">A popup appears</text>
                  <text x="495" y="115" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">demanding Bitcoin.</text>

                  <path d="M 570 90 L 610 90" stroke="#E7E4DC" stroke-width="3" marker-end="url(#arrow)" />

                  <!-- Step 4 -->
                  <rect x="620" y="40" width="160" height="100" rx="8" fill="#FBF5F2" stroke="#9C5A43" stroke-width="2" />
                  <text x="700" y="75" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#9C5A43">4. Extortion</text>
                  <text x="700" y="95" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">Hackers may also</text>
                  <text x="700" y="110" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">steal the data and</text>
                  <text x="700" y="125" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">threaten to leak it.</text>
                </svg>
              </div>
              
              <p><strong>The Danger:</strong> Paying the ransom is highly discouraged. It funds criminal organizations, and there is no guarantee they will actually give you the decryption key. The only true defense is having <strong>offline, immutable backups</strong>.</p>

              <h3>2. Spyware: The Silent Stalker</h3>
              <p>While ransomware makes a loud entrance, <strong>Spyware</strong> operates in absolute silence. Its goal is not to destroy data, but to steal it. Spyware secretly monitors your activity, capturing passwords, credit card numbers, and browsing habits without your knowledge.</p>
              
              <h4>Types of Spyware:</h4>
              <ul>
                <li><strong>Keyloggers:</strong> Records every single key you press on your keyboard. If you type your bank password, the hacker sees it.</li>
                <li><strong>Adware:</strong> Tracks your browsing history to bombard you with targeted ads.</li>
                <li><strong>Stalkerware:</strong> Installed on a phone to track GPS location, read messages, and listen to the microphone.</li>
              </ul>

              <h4>The Spyware Data Exfiltration Map:</h4>
              <div style="background: var(--bg-surface); padding: 20px; border-radius: 12px; border: 1px solid var(--border); margin-bottom: 20px; display: flex; justify-content: center; overflow-x: auto;">
                <svg viewBox="0 0 800 220" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <!-- Victim Device -->
                  <rect x="50" y="40" width="200" height="140" rx="12" fill="#FFFFFF" stroke="#879B83" stroke-width="2" />
                  <text x="150" y="70" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="14" fill="#252B29">Victim's Device</text>
                  
                  <!-- Spyware Node inside Device -->
                  <rect x="80" y="90" width="140" height="60" rx="8" fill="#FBF5F2" stroke="#9C5A43" stroke-width="2" />
                  <text x="150" y="115" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="12" fill="#9C5A43">Spyware (Hidden)</text>
                  <text x="150" y="135" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#777D77">Logs keystrokes & files</text>

                  <!-- Data Flow Arrow -->
                  <path d="M 250 110 Q 400 30 550 110" fill="none" stroke="#9C5A43" stroke-width="3" stroke-dasharray="5 5" marker-end="url(#arrow)" />
                  <text x="400" y="50" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#9C5A43">Data Exfiltration (Silent Upload)</text>

                  <!-- Hacker Server -->
                  <rect x="550" y="40" width="200" height="140" rx="12" fill="#EEF3EC" stroke="#5D7159" stroke-width="2" />
                  <text x="650" y="70" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="14" fill="#252A29">Hacker's Server</text>
                  <text x="650" y="110" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#3A4F37">• Stolen Passwords</text>
                  <text x="650" y="130" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#3A4F37">• Banking Info</text>
                  <text x="650" y="150" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#3A4F37">• Personal Photos</text>
                </svg>
              </div>

              <h3>3. How to Defend Against Modern Threats</h3>
              <ul>
                <li><strong>For Ransomware:</strong> Use a 3-2-1 backup strategy (3 copies of data, on 2 different media, with 1 copy off-site). Never pay the ransom.</li>
                <li><strong>For Spyware:</strong> Be extremely careful with browser extensions. A "free PDF converter" extension might secretly be a keylogger reading your emails.</li>
                <li><strong>General Defense:</strong> Enable Multi-Factor Authentication (MFA). Even if spyware steals your password, MFA might block the hacker from logging in.</li>
              </ul>
            `,
            keyTerms: ['Ransomware', 'Spyware', 'Keylogger', 'Exfiltration', 'Immutable Backup'],
            summary: 'Ransomware encrypts data for money, while Spyware silently steals your data. Defending against them requires offline backups, cautious app installation, and MFA.',
            videos: [
              { title: "How Ransomware Works (CISA)", url: "https://www.youtube.com/embed/1Y5gO4w8bYk" },
              { title: "What is Spyware? (Techquickie)", url: "https://www.youtube.com/embed/eS-Z3pp14oUiA" }
            ],
            knowledgeCheck: [
              { question: "Why is it dangerous to pay a ransomware ransom?", answer: "It funds criminal organizations, and there is no guarantee the hackers will give you the decryption key." },
              { question: "What is a Keylogger?", answer: "A type of spyware that records every keystroke on your keyboard to steal passwords." },
              { question: "How can backups protect you from ransomware?", answer: "If you have an offline backup, you can wipe the infected system and restore your files without paying the ransom." }
            ]
          },
        ]
      },
      {
        chapterTitle: "Chapter 3: Phishing  Social Engineering",
        lessons: [
          {
            id: 'cyber-c3-l1',
            title: 'Lesson 1: Phishing & Social Engineering (The Human Element)',
            readingTime: '20 mins',
            objective: 'Deeply understand the psychology behind social engineering and how to identify sophisticated phishing attacks.',
            content: `
              <p>You can have the most advanced firewall, the strongest encryption, and the best antivirus in the world. But if an employee hands over their password to a hacker, all that technology fails. This is why <strong>Social Engineering</strong> is the most dangerous threat in cybersecurity. It targets the human brain, not the computer.</p>
              
              <h3>1. What is Social Engineering?</h3>
              <p>Social Engineering is the art of manipulating people into giving up confidential information or performing actions that compromise security. Hackers exploit human psychology—our natural desire to be helpful, our fear of authority, and our fear of missing out.</p>
              
              <h3>2. The Psychology of the Hack</h3>
              <p>A hacker doesn't just send a random email. They build a psychological trap. Here is the formula they use:</p>

              <div style="background: var(--bg-surface); padding: 20px; border-radius: 12px; border: 1px solid var(--border); margin-bottom: 20px; display: flex; justify-content: center; overflow-x: auto;">
                <svg viewBox="0 0 800 250" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <!-- Center -->
                  <circle cx="400" cy="125" r="50" fill="#252B29" />
                  <text x="400" y="120" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="14" fill="#FFFFFF">The Hack</text>
                  <text x="400" y="140" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#93C5FD">(Steal Data)</text>

                  <!-- Triggers -->
                  <!-- Authority -->
                  <rect x="100" y="30" width="160" height="60" rx="8" fill="#EFF6FF" stroke="#93C5FD" stroke-width="2" />
                  <text x="180" y="55" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#2563EB">Authority</text>
                  <text x="180" y="75" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">"I am from IT Dept."</text>
                  <path d="M 260 60 L 350 100" stroke="#E7E4DC" stroke-width="3" marker-end="url(#arrow)" />

                  <!-- Urgency -->
                  <rect x="100" y="160" width="160" height="60" rx="8" fill="#FBF5F2" stroke="#9C5A43" stroke-width="2" />
                  <text x="180" y="185" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#9C5A43">Urgency</text>
                  <text x="180" y="205" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">"Account closes in 24h!"</text>
                  <path d="M 260 190 L 350 150" stroke="#E7E4DC" stroke-width="3" marker-end="url(#arrow)" />

                  <!-- Fear -->
                  <rect x="540" y="30" width="160" height="60" rx="8" fill="#EFF6FF" stroke="#2563EB" stroke-width="2" />
                  <text x="620" y="55" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#1D4ED8">Fear / Panic</text>
                  <text x="620" y="75" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">"Suspicious login!"</text>
                  <path d="M 540 60 L 450 100" stroke="#E7E4DC" stroke-width="3" marker-end="url(#arrow)" />

                  <!-- Curiosity -->
                  <rect x="540" y="160" width="160" height="60" rx="8" fill="#FFFFFF" stroke="#E7E4DC" stroke-width="2" />
                  <text x="620" y="185" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#252B29">Curiosity</text>
                  <text x="620" y="205" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">"Look at this photo!"</text>
                  <path d="M 540 190 L 450 150" stroke="#E7E4DC" stroke-width="3" marker-end="url(#arrow)" />
                </svg>
              </div>

              <h3>3. Phishing: The Most Common Attack</h3>
              <p><strong>Phishing</strong> is a type of social engineering where the attacker sends a fraudulent message (usually an email or SMS) designed to look like it came from a legitimate source (like a bank, Netflix, or your boss).</p>
              <p>There are different types of phishing:</p>
              <ul>
                <li><strong>Mass Phishing:</strong> Sending the same generic email to millions of people (e.g., "Dear Customer, your Netflix account is suspended.")</li>
                <li><strong>Spear Phishing:</strong> Highly targeted. The hacker researches you on LinkedIn and sends a personalized email using your name, your boss's name, or a recent project you worked on.</li>
                <li><strong>Smishing & Vishing:</strong> Phishing via SMS text messages (Smishing) or voice calls (Vishing).</li>
              </ul>

              <h3>4. Anatomy of a Phishing Email</h3>
              <p>Let's dissect a fake email. The goal is to spot the red flags before you click.</p>

              <div style="background: var(--bg-canvas); padding: 20px; border-radius: 12px; border: 1px solid var(--border); margin-bottom: 20px; display: flex; justify-content: center; overflow-x: auto;">
                <svg viewBox="0 0 800 300" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <!-- Email Box -->
                  <rect x="100" y="20" width="600" height="240" rx="12" fill="#FFFFFF" stroke="#E7E4DC" stroke-width="2" />
                  
                  <!-- Header -->
                  <rect x="100" y="20" width="600" height="60" rx="12" fill="#F4F8F2" />
                  <text x="120" y="50" font-family="sans-serif" font-weight="bold" font-size="14" fill="#252B29">From: support@paypa1-secure.com</text>
                  <text x="120" y="70" font-family="sans-serif" font-size="12" fill="#777D77">Subject: URGENT: Your account is locked!</text>

                  <!-- Body -->
                  <text x="120" y="110" font-family="sans-serif" font-size="13" fill="#252B29">Dear Customer,</text>
                  <text x="120" y="135" font-family="sans-serif" font-size="13" fill="#252B29">We detected unusual activity. Click the link below to verify.</text>
                  
                  <!-- Suspicious Link -->
                  <rect x="120" y="155" width="250" height="30" rx="4" fill="#FBF5F2" stroke="#9C5A43" stroke-width="2" />
                  <text x="130" y="175" font-family="sans-serif" font-weight="bold" font-size="13" fill="#9C5A43">http://verify-login-update.xyz</text>

                  <!-- Red Flags (Pointers) -->
                  <!-- Flag 1 -->
                  <path d="M 700 50 L 650 50" stroke="#9C5A43" stroke-width="2" marker-end="url(#arrow)" />
                  <text x="710" y="55" font-family="sans-serif" font-weight="bold" font-size="12" fill="#9C5A43">1. Fake Domain</text>

                  <!-- Flag 2 -->
                  <path d="M 700 75 L 650 75" stroke="#9C5A43" stroke-width="2" marker-end="url(#arrow)" />
                  <text x="710" y="80" font-family="sans-serif" font-weight="bold" font-size="12" fill="#9C5A43">2. Urgency</text>

                  <!-- Flag 3 -->
                  <path d="M 700 115 L 650 115" stroke="#9C5A43" stroke-width="2" marker-end="url(#arrow)" />
                  <text x="710" y="120" font-family="sans-serif" font-weight="bold" font-size="12" fill="#9C5A43">3. Generic Greeting</text>

                  <!-- Flag 4 -->
                  <path d="M 700 170 L 400 170" stroke="#9C5A43" stroke-width="2" marker-end="url(#arrow)" />
                  <text x="710" y="175" font-family="sans-serif" font-weight="bold" font-size="12" fill="#9C5A43">4. Suspicious Link</text>
                </svg>
              </div>

              <h3>5. How to Defend Yourself</h3>
              <ul>
                <li><strong>Hover before you click:</strong> Always hover your mouse over a link to see the real URL in the bottom left corner of your browser.</li>
                <li><strong>Never trust urgency:</strong> If an email tries to make you panic ("Act now!"), it's likely a scam.</li>
                <li><strong>Go direct:</strong> If your bank emails you, don't click the link. Open a new tab, type your bank's website manually, and log in.</li>
              </ul>
            `,
            keyTerms: ['Social Engineering', 'Phishing', 'Spear Phishing', 'Urgency', 'Spoofing'],
            summary: 'Social engineering targets human psychology (fear, urgency, authority). Phishing is the most common attack, using fake emails to steal credentials.',
            videos: [
              { title: "What is Phishing? (IBM)", url: "https://www.youtube.com/embed/XBkzBrXlle0&t=46s" },
              { title: "Social Engineering Tactics", url: "https://www.youtube.com/embed/uvKTMgWRPw4" }
            ],
            knowledgeCheck: [
              { question: "What is Social Engineering?", answer: "The psychological manipulation of people into making security mistakes or giving away sensitive information." },
              { question: "What is the difference between Phishing and Spear Phishing?", answer: "Phishing is a mass attack sent to millions of people. Spear phishing is highly targeted and personalized to a specific individual." },
              { question: "Why is 'Urgency' used in phishing emails?", answer: "To make the victim panic and act quickly without thinking critically." }
            ]
          },
          {
            id: 'cyber-c3-l2',
            title: 'Lesson 2: Spotting Red Flags & Password Security',
            readingTime: '22 mins',
            objective: 'Learn to identify the exact red flags of a phishing attack and master the art of creating unbreakable passwords.',
            content: `
              <p>In the previous lesson, we learned how hackers manipulate psychology to steal data. But how do you actually spot the trap before it's too late? And if a hacker does steal your password, how do you stop them from getting in? The answer lies in identifying <strong>Red Flags</strong> and using <strong>Multi-Factor Authentication (MFA)</strong>.</p>
              
              <h3>1. The Anatomy of a Phishing Attack (Red Flags)</h3>
              <p>Hackers are getting smarter, but their methods still leave footprints. Train your eyes to look for these specific red flags:</p>
              <ul>
                <li><strong>Mismatched URLs:</strong> The email text says <em>paypal.com</em>, but if you hover your mouse over the link, the actual URL (visible in the bottom left of your browser) is <em>paypa1-secure.xyz</em>. This is called <strong>Spoofing</strong>.</li>
                <li><strong>Generic Greetings:</strong> Reputable companies usually address you by your name. If an email says "Dear Customer" or "Dear User," be suspicious. They send these to thousands of people at once.</li>
                <li><strong>Urgency and Threats:</strong> "Your account will be suspended in 24 hours!" This is a psychological trick to make you panic and act without thinking.</li>
                <li><strong>Suspicious Attachments:</strong> Never open unexpected attachments, especially .zip, .exe, or .html files. Even a .pdf can contain malicious links.</li>
              </ul>

              <h3>2. The Truth About Passwords: How Hackers Crack Them</h3>
              <p>Weak passwords are the #1 cause of data breaches. Hackers don't sit and guess your password manually; they use automated tools that can try billions of combinations per second.</p>
              
              <h4>The Password Cracking Matrix:</h4>

              <div style="background: var(--bg-canvas); padding: 20px; border-radius: 12px; border: 1px solid var(--border); margin-bottom: 20px; display: flex; justify-content: center; overflow-x: auto;">
                <svg viewBox="0 0 800 200" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <!-- Weak Password -->
                  <rect x="50" y="40" width="200" height="80" rx="8" fill="#FBF5F2" stroke="#9C5A43" stroke-width="2" />
                  <text x="150" y="65" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="14" fill="#9C5A43">Weak: "P@ssw0rd1"</text>
                  <text x="150" y="85" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">Length: 9 chars</text>
                  <text x="150" y="100" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">Time to crack: 2 Hours</text>

                  <path d="M 250 80 L 300 80" stroke="#E7E4DC" stroke-width="3" marker-end="url(#arrow)" />
                  <text x="275" y="70" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">vs</text>

                  <!-- Strong Passphrase -->
                  <rect x="320" y="30" width="250" height="100" rx="8" fill="#EFF6FF" stroke="#2563EB" stroke-width="2" />
                  <text x="445" y="55" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="14" fill="#2563EB">Strong: "BlueElephant$EatsPizza"</text>
                  <text x="445" y="75" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">Length: 22 chars</text>
                  <text x="445" y="90" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">Time to crack: 400 Trillion Years</text>

                  <!-- Hacker Icon (Simplified) -->
                  <circle cx="680" cy="80" r="40" fill="#EFF6FF" stroke="#2563EB" stroke-width="2" />
                  <text x="680" y="75" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="12" fill="#252B29">Hacker</text>
                  <text x="680" y="90" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#777D77">(Automated)</text>
                </svg>
              </div>

              <p><strong>The Golden Rule:</strong> Length beats complexity. A short, complex password like "P@ssw0rd1" can be cracked by a computer in a few hours. But a long passphrase like "BlueElephant$EatsPizza" would take trillions of years to crack.</p>

              <h3>3. Multi-Factor Authentication (MFA): The Iron Shield</h3>
              <p>What if a hacker steals your password? This is where MFA saves you. MFA adds a second layer of security beyond just your password.</p>
              <p><strong>How it works:</strong> After you enter your password, the system asks for a second piece of evidence. This could be:</p>
              <ul>
                <li>Something you know (a PIN code)</li>
                <li>Something you have (a code from an Authenticator app on your phone)</li>
                <li>Something you are (Fingerprint or FaceID)</li>
              </ul>

              <h4>The MFA Shield Map:</h4>
              <div style="background: var(--bg-surface); padding: 20px; border-radius: 12px; border: 1px solid var(--border); margin-bottom: 20px; display: flex; justify-content: center; overflow-x: auto;">
                <svg viewBox="0 0 800 200" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <!-- Hacker -->
                  <rect x="50" y="60" width="150" height="70" rx="8" fill="#FBF5F2" stroke="#9C5A43" stroke-width="2" />
                  <text x="125" y="90" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#9C5A43">Hacker</text>
                  <text x="125" y="110" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">Has your password</text>

                  <path d="M 200 95 L 260 95" stroke="#E7E4DC" stroke-width="3" marker-end="url(#arrow)" />

                  <!-- MFA Wall -->
                  <rect x="270" y="30" width="40" height="130" rx="8" fill="#252B29" />
                  <text x="290" y="100" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="12" fill="#FFFFFF" transform="rotate(-90 290 100)">MFA WALL</text>

                  <path d="M 310 95 L 370 95" stroke="#E7E4DC" stroke-width="3" marker-end="url(#arrow)" />

                  <!-- Phone/Authenticator -->
                  <rect x="380" y="50" width="160" height="90" rx="8" fill="#F4F8F2" stroke="#4F6A4A" stroke-width="2" />
                  <text x="460" y="80" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#4F6A4A">Your Phone</text>
                  <text x="460" y="100" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">Authenticator App</text>
                  <text x="460" y="115" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">Generates 6-digit code</text>

                  <path d="M 540 95 L 600 95" stroke="#E7E4DC" stroke-width="3" marker-end="url(#arrow)" />

                  <!-- Account -->
                  <rect x="610" y="50" width="150" height="90" rx="8" fill="#FFFFFF" stroke="#E7E4DC" stroke-width="2" />
                  <text x="685" y="85" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#252B29">Your Account</text>
                  <text x="685" y="105" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#4F6A4A">Secure</text>
                </svg>
              </div>

              <h3>4. Best Practices for Ultimate Security</h3>
              <ul>
                <li><strong>Use a Password Manager:</strong> Never reuse passwords. Use tools like Bitwarden or 1Password to generate and store unique passwords for every site.</li>
                <li><strong>Enable MFA Everywhere:</strong> Always enable Multi-Factor Authentication on your email, banking, and social media accounts.</li>
                <li><strong>Check for Breaches:</strong> Regularly check HaveIBeenPwned.com to see if your email has been exposed in a data breach.</li>
              </ul>
            `,
            keyTerms: ['MFA', 'Passphrase', 'Spoofing', 'Password Manager', 'Authenticator'],
            summary: 'Spot phishing by looking for mismatched URLs and urgency. Protect your accounts by using long passphrases, unique passwords for every site, and enabling MFA.',
            videos: [
              { title: "Password Security Best Practices", url: "https://www.youtube.com/embed/t8SQo3R7qeU" },
              { title: "What is MFA? (Google)", url: "https://www.youtube.com/embed/lEHhivPJQ5w" }
            ],
            knowledgeCheck: [
              { question: "What is better than a short, complex password?", answer: "A long passphrase (e.g., BlueElephant$EatsPizza)." },
              { question: "How does MFA protect you if your password is stolen?", answer: "The hacker still needs the second factor (like a code from your phone) to log in." },
              { question: "Name one red flag of a phishing email.", answer: "Urgency (e.g., 'act now!') or mismatched links." }
            ]
          },
        ]
      },
      {
        chapterTitle: "Chapter 4: Passwords, MFA  Safe Browsing",
        lessons: [
          {
            id: 'cyber-c4-l1',
            title: 'Lesson 1: Safe Browsing & The Dangers of Public Wi-Fi',
            readingTime: '18 mins',
            objective: 'Understand how HTTPS encrypts your traffic and why public Wi-Fi networks are a playground for hackers.',
            content: `
              <p>Every time you open a website, you are sending data over the internet. This data can include your passwords, credit card numbers, and personal messages. If this data is not protected, anyone on the same network can read it. This is why understanding <strong>HTTPS</strong> and <strong>Network Security</strong> is crucial.</p>
              
              <h3>1. HTTP vs. HTTPS: The Lock on the Door</h3>
              <p>When you visit a website, look at the address bar. Does it say HTTP or HTTPS? The 'S' stands for <strong>Secure</strong>.</p>
              <ul>
                <li><strong>HTTP (Hypertext Transfer Protocol):</strong> This is the old, unencrypted way of transmitting data. If you enter a password on an HTTP site, it is sent as plain text. Anyone intercepting the network can read it.</li>
                <li><strong>HTTPS (Hypertext Transfer Protocol Secure):</strong> This uses <strong>TLS/SSL encryption</strong>. It scrambles your data so that even if someone intercepts it, it looks like random gibberish.</li>
              </ul>

              <h4>How HTTPS Works (The Handshake):</h4>
              <p>Before any data is sent, your browser and the website's server perform a "handshake" to agree on a secret code.</p>

              <div style="background: var(--bg-surface); padding: 20px; border-radius: 12px; border: 1px solid var(--border); margin-bottom: 20px; display: flex; justify-content: center; overflow-x: auto;">
                <svg viewBox="0 0 800 250" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <!-- Browser -->
                  <rect x="50" y="50" width="180" height="150" rx="10" fill="#F4F8F2" stroke="#879B83" stroke-width="2" />
                  <text x="140" y="80" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="14" fill="#4F6A4A">Your Browser</text>
                  <text x="140" y="110" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#252B29">1. "Hello, I want to</text>
                  <text x="140" y="125" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#252B29">connect securely."</text>
                  <text x="140" y="160" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#252B29">4. "Great! Here is my</text>
                  <text x="140" y="175" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#252B29">encrypted password."</text>

                  <!-- Server -->
                  <rect x="570" y="50" width="180" height="150" rx="10" fill="#EEF3EC" stroke="#5D7159" stroke-width="2" />
                  <text x="660" y="80" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="14" fill="#3A4F37">Web Server</text>
                  <text x="660" y="110" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#252B29">2. "Hello! Here is my</text>
                  <text x="660" y="125" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#252B29">Digital Certificate."</text>
                  <text x="660" y="160" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#252B29">3. "Let's create a</text>
                  <text x="660" y="175" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#252B29">secret encryption key."</text>

                  <!-- Arrows -->
                  <path d="M 230 90 L 570 90" stroke="#879B83" stroke-width="3" marker-end="url(#arrow)" />
                  <path d="M 570 130 L 230 130" stroke="#5D7159" stroke-width="3" marker-end="url(#arrow)" />
                  <path d="M 230 170 L 570 170" stroke="#879B83" stroke-width="3" stroke-dasharray="5 5" marker-end="url(#arrow)" />
                </svg>
              </div>

              <h3>2. The Danger of Public Wi-Fi</h3>
              <p>Public Wi-Fi (at cafes, airports, hotels) is incredibly convenient, but it is also a massive security risk. Most public Wi-Fi networks are unencrypted. This means the data you send over the airwaves can be intercepted by anyone nearby with the right software.</p>
              
              <h3>3. The Man-in-the-Middle (MitM) Attack</h3>
              <p>This is the most common attack on public Wi-Fi. The hacker positions themselves between you and the Wi-Fi router. When you connect, you are actually sending your data to the hacker, who then forwards it to the router. You don't notice anything, but the hacker is reading everything.</p>

              <h4>The MitM Attack Map:</h4>
              <div style="background: var(--bg-canvas); padding: 20px; border-radius: 12px; border: 1px solid var(--border); margin-bottom: 20px; display: flex; justify-content: center; overflow-x: auto;">
                <svg viewBox="0 0 800 200" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <!-- Victim -->
                  <rect x="50" y="60" width="150" height="80" rx="8" fill="#FFFFFF" stroke="#879B83" stroke-width="2" />
                  <text x="125" y="90" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#252B29">You (Victim)</text>
                  <text x="125" y="110" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">Connects to "Free_Cafe_WiFi"</text>

                  <!-- Arrow 1 -->
                  <path d="M 200 100 L 300 100" stroke="#E7E4DC" stroke-width="3" marker-end="url(#arrow)" />

                  <!-- Hacker -->
                  <rect x="310" y="40" width="180" height="120" rx="8" fill="#FBF5F2" stroke="#9C5A43" stroke-width="2" />
                  <text x="400" y="70" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="14" fill="#9C5A43">Hacker (MitM)</text>
                  <text x="400" y="90" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">Intercepts all traffic</text>
                  <text x="400" y="105" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">Logs passwords & data</text>
                  <text x="400" y="125" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#9C5A43" font-weight="bold">"I can read everything!"</text>

                  <!-- Arrow 2 -->
                  <path d="M 490 100 L 590 100" stroke="#E7E4DC" stroke-width="3" marker-end="url(#arrow)" />

                  <!-- Router -->
                  <rect x="600" y="60" width="150" height="80" rx="8" fill="#EEF3EC" stroke="#5D7159" stroke-width="2" />
                  <text x="675" y="90" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#3A4F37">Wi-Fi Router</text>
                  <text x="675" y="110" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">The real internet</text>
                </svg>
              </div>

              <h3>4. How to Protect Yourself on Public Wi-Fi</h3>
              <ul>
                <li><strong>Use a VPN (Virtual Private Network):</strong> A VPN creates an encrypted tunnel between your device and the internet. Even if a hacker intercepts your data, they only see encrypted garbage.</li>
                <li><strong>Stick to HTTPS:</strong> Make sure every website you visit shows the padlock icon and HTTPS.</li>
                <li><strong>Turn off File Sharing:</strong> Disable AirDrop or Windows File Sharing when on public networks.</li>
                <li><strong>Avoid Sensitive Tasks:</strong> Don't do online banking or shopping on public Wi-Fi unless you are using a VPN.</li>
              </ul>
            `,
            keyTerms: ['HTTPS', 'Encryption', 'Public Wi-Fi', 'MitM Attack', 'VPN'],
            summary: 'HTTPS encrypts your connection to a website. Public Wi-Fi is dangerous because hackers can intercept your unencrypted data (MitM attack). Use a VPN to stay safe.',
            videos: [
              { title: "HTTP vs HTTPS", url: "https://www.youtube.com/embed/WvSVSbGo0wI" },
              { title: "Public Wi-Fi Dangers", url: "https://www.youtube.com/embed/XcghUy-8VRA" }
            ],
            knowledgeCheck: [
              { question: "What does the 'S' in HTTPS stand for?", answer: "Secure." },
              { question: "How can you protect your data on public Wi-Fi?", answer: "Use a VPN to encrypt your connection." },
              { question: "What is a Man-in-the-Middle (MitM) attack?", answer: "When a hacker secretly intercepts communication between two parties." }
            ]
          },
          {
            id: 'cyber-c4-l2',
            title: 'Lesson 2: Incident Response & The Ultimate Security Checklist',
            readingTime: '20 mins',
            objective: 'Learn the step-by-step process professionals use to handle a cyberattack and build a personal security checklist.',
            content: `
              <p>No matter how secure a system is, breaches can still happen. It is said that there are two types of companies: those that have been hacked, and those that don't know they have been hacked yet. What matters is how quickly and efficiently you respond. This is called <strong>Incident Response (IR)</strong>.</p>
              
              <h3>1. The Incident Response Lifecycle</h3>
              <p>When a cyberattack occurs, panic is the enemy. Security teams follow a strict 6-step framework to contain the damage and recover.</p>
              
              <div style="background: var(--bg-surface); padding: 20px; border-radius: 12px; border: 1px solid var(--border); margin-bottom: 20px; display: flex; justify-content: center; overflow-x: auto;">
                <svg viewBox="0 0 800 220" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <!-- Step 1 -->
                  <rect x="20" y="50" width="110" height="80" rx="8" fill="#FFFFFF" stroke="#879B83" stroke-width="2" />
                  <text x="75" y="80" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="12" fill="#4F6A4A">1. Preparation</text>
                  <text x="75" y="100" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#777D77">Training &</text>
                  <text x="75" y="115" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#777D77">Backups</text>

                  <path d="M 130 90 L 150 90" stroke="#E7E4DC" stroke-width="2" marker-end="url(#arrow)" />

                  <!-- Step 2 -->
                  <rect x="160" y="50" width="110" height="80" rx="8" fill="#FBF5F2" stroke="#9C5A43" stroke-width="2" />
                  <text x="215" y="80" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="12" fill="#9C5A43">2. Detection</text>
                  <text x="215" y="100" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#777D77">Identify the</text>
                  <text x="215" y="115" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#777D77">attack</text>

                  <path d="M 270 90 L 290 90" stroke="#E7E4DC" stroke-width="2" marker-end="url(#arrow)" />

                  <!-- Step 3 -->
                  <rect x="300" y="50" width="110" height="80" rx="8" fill="#FBF5F2" stroke="#9C5A43" stroke-width="2" />
                  <text x="355" y="80" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="12" fill="#9C5A43">3. Containment</text>
                  <text x="355" y="100" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#777D77">Isolate infected</text>
                  <text x="355" y="115" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#777D77">machines</text>

                  <path d="M 410 90 L 430 90" stroke="#E7E4DC" stroke-width="2" marker-end="url(#arrow)" />

                  <!-- Step 4 -->
                  <rect x="440" y="50" width="110" height="80" rx="8" fill="#FFFFFF" stroke="#E7E4DC" stroke-width="2" />
                  <text x="495" y="80" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="12" fill="#252B29">4. Eradication</text>
                  <text x="495" y="100" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#777D77">Delete the</text>
                  <text x="495" y="115" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#777D77">malware</text>

                  <path d="M 550 90 L 570 90" stroke="#E7E4DC" stroke-width="2" marker-end="url(#arrow)" />

                  <!-- Step 5 -->
                  <rect x="580" y="50" width="100" height="80" rx="8" fill="#EEF3EC" stroke="#5D7159" stroke-width="2" />
                  <text x="630" y="80" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="12" fill="#3A4F37">5. Recovery</text>
                  <text x="630" y="100" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#777D77">Restore from</text>
                  <text x="630" y="115" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#777D77">backups</text>

                  <path d="M 680 90 L 700 90" stroke="#E7E4DC" stroke-width="2" marker-end="url(#arrow)" />

                  <!-- Step 6 -->
                  <rect x="710" y="40" width="80" height="100" rx="8" fill="#252B29" />
                  <text x="750" y="80" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="12" fill="#FFFFFF">6. Lessons</text>
                  <text x="750" y="95" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="12" fill="#FFFFFF">Learned</text>
                  <text x="750" y="115" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#879B83">Improve</text>
                  <text x="750" y="128" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#879B83">defenses</text>
                </svg>
              </div>

              <h3>2. Why Containment is Critical</h3>
              <p>In the event of a ransomware attack, the very first step is <strong>Containment</strong>. You must immediately disconnect the infected computer from the network and turn off Wi-Fi. If you don't, the malware will spread laterally to other computers, servers, and backup drives within minutes. Speed is everything.</p>

              <h3>3. The Ultimate Personal Security Checklist</h3>
              <p>As a student or professional, you don't need an enterprise security team. By following this visual checklist, you can make yourself a "hard target" and protect 99% of your digital life.</p>

              <div style="background: var(--bg-canvas); padding: 20px; border-radius: 12px; border: 1px solid var(--border); margin-bottom: 20px; display: flex; justify-content: center; overflow-x: auto;">
                <svg viewBox="0 0 800 300" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <!-- Checklist Background -->
                  <rect x="150" y="20" width="500" height="260" rx="12" fill="#FFFFFF" stroke="#E7E4DC" stroke-width="2" />
                  <rect x="150" y="20" width="500" height="50" rx="12" fill="#F4F8F2" />
                  <text x="400" y="50" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="16" fill="#252B29">The Ultimate Security Checklist</text>

                  <!-- Items -->
                  <rect x="180" y="90" width="20" height="20" rx="4" fill="#879B83" />
                  <path d="M 185 100 L 190 105 L 198 95" fill="none" stroke="#FFFFFF" stroke-width="2" />
                  <text x="220" y="105" font-family="sans-serif" font-size="14" fill="#252B29">Use a Password Manager (No reused passwords)</text>

                  <rect x="180" y="130" width="20" height="20" rx="4" fill="#879B83" />
                  <path d="M 185 140 L 190 145 L 198 135" fill="none" stroke="#FFFFFF" stroke-width="2" />
                  <text x="220" y="145" font-family="sans-serif" font-size="14" fill="#252B29">Enable MFA on Email & Banking</text>

                  <rect x="180" y="170" width="20" height="20" rx="4" fill="#879B83" />
                  <path d="M 185 180 L 190 185 L 198 175" fill="none" stroke="#FFFFFF" stroke-width="2" />
                  <text x="220" y="185" font-family="sans-serif" font-size="14" fill="#252B29">Keep OS and Apps Updated (Patches)</text>

                  <rect x="180" y="210" width="20" height="20" rx="4" fill="#879B83" />
                  <path d="M 185 220 L 190 225 L 198 215" fill="none" stroke="#FFFFFF" stroke-width="2" />
                  <text x="220" y="225" font-family="sans-serif" font-size="14" fill="#252B29">Use a VPN on Public Wi-Fi</text>

                  <rect x="180" y="250" width="20" height="20" rx="4" fill="#879B83" />
                  <path d="M 185 260 L 190 265 L 198 255" fill="none" stroke="#FFFFFF" stroke-width="2" />
                  <text x="220" y="265" font-family="sans-serif" font-size="14" fill="#252B29">Think before you click (Verify the source)</text>
                </svg>
              </div>

              <h3>4. Final Thoughts on Cybersecurity</h3>
              <p>Cybersecurity is not a product you buy; it is a continuous practice. Hackers only need to find one weakness, while defenders must protect everything. By understanding the CIA Triad, recognizing malware, spotting phishing, and using MFA, you shift from being a vulnerable target to a resilient digital citizen.</p>
            `,
            keyTerms: ['Incident Response', 'Containment', 'Eradication', 'Recovery', 'Patch Management'],
            summary: 'Incident response is the 6-step process of handling an attack: Preparation, Detection, Containment, Eradication, Recovery, and Lessons Learned. Following a basic checklist (MFA, updates, VPN) stops most attacks.',
            videos: [
              { title: "Incident Response Explained", url: "https://www.youtube.com/embed/s4S6eY1Lq1k" },
              { title: "Cybersecurity Best Practices", url: "https://www.youtube.com/embed/3bJkLzL5Xk0" }
            ],
            knowledgeCheck: [
              { question: "What is the first step when a ransomware attack is detected?", answer: "Containment (disconnecting the infected device from the network immediately)." },
              { question: "Why is 'Lessons Learned' an important step in Incident Response?", answer: "It helps the organization understand how the attack happened and patch the vulnerability so it doesn't happen again." },
              { question: "What is Patch Management?", answer: "The process of regularly updating software to fix known security vulnerabilities." }
            ]
          },
        ]
      }
    ]
  },

    // ==========================================
  // MODULE 3: DIGITAL PRIVACY (4 Detailed Chapters)
  // ==========================================
  'digital-privacy': {
    title: 'Digital Privacy Center',
    chapters: [
      {
        chapterTitle: "Chapter 1: Personal Data  PII",
        lessons: [
          {
            id: 'priv-c1-l1',
            title: 'Lesson 1: Personal Data & PII (Deep Dive)',
            readingTime: '20 mins',
            objective: 'Deeply understand Personally Identifiable Information, the difference between direct and indirect PII, and why it is a goldmine for hackers.',
            content: `
              <p>In the physical world, a thief wants your wallet. In the digital world, a hacker wants your <strong>PII</strong>. PII stands for <strong>Personally Identifiable Information</strong>. It is any data that can be used to identify, contact, or locate a single person, or to identify an individual in context. In the wrong hands, your PII is more valuable than gold.</p>
              
              <h3>1. The Two Types of PII</h3>
              <p>Not all data is created equal. Security professionals divide PII into two categories based on how easily it can identify you.</p>
              
              <h4>The PII Data Map:</h4>
              <div style="background: var(--bg-surface); padding: 20px; border-radius: 12px; border: 1px solid var(--border); margin-bottom: 20px; display: flex; justify-content: center; overflow-x: auto;">
                <svg viewBox="0 0 800 280" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <!-- Root -->
                  <rect x="300" y="10" width="200" height="50" rx="25" fill="#252B29" />
                  <text x="400" y="40" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="16" fill="#FFFFFF">PII</text>
                  
                  <!-- Lines -->
                  <path d="M 400 60 L 400 90" stroke="#E7E4DC" stroke-width="3" />
                  <path d="M 200 90 L 600 90" stroke="#E7E4DC" stroke-width="3" />
                  <path d="M 200 90 L 200 120" stroke="#E7E4DC" stroke-width="3" />
                  <path d="M 600 90 L 600 120" stroke="#E7E4DC" stroke-width="3" />

                  <!-- Direct PII -->
                  <rect x="50" y="120" width="300" height="140" rx="8" fill="#FBF5F2" stroke="#9C5A43" stroke-width="2" />
                  <text x="200" y="150" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="14" fill="#9C5A43">Direct PII</text>
                  <text x="200" y="175" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#252B29">Information that identifies you</text>
                  <text x="200" y="190" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#252B29">immediately.</text>
                  <text x="200" y="220" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#777D77">Name, SSN, Passport, Email</text>

                  <!-- Indirect PII -->
                  <rect x="450" y="120" width="300" height="140" rx="8" fill="#F4F8F2" stroke="#4F6A4A" stroke-width="2" />
                  <text x="600" y="150" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="14" fill="#4F6A4A">Indirect PII</text>
                  <text x="600" y="175" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#252B29">Information that can identify you</text>
                  <text x="600" y="190" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#252B29">when combined with other data.</text>
                  <text x="600" y="220" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#777D77">IP Address, Zip Code, Age</text>
                </svg>
              </div>

              <ul>
                <li><strong>Direct PII:</strong> This is the most dangerous. If a hacker gets this, they know exactly who you are. Examples include your Full Name, Social Security Number (SSN), Passport Number, and Email Address.</li>
                <li><strong>Indirect PII:</strong> On its own, this doesn't identify you. But if a hacker gets your Zip Code, your Job Title, and your Age, they can narrow it down to a very small group and identify you.</li>
              </ul>

              <h3>2. Why Hackers Want Your PII</h3>
              <p>When hackers breach a company like Facebook or a hospital, they aren't looking for photos. They are looking for PII. Why?</p>
              <ul>
                <li><strong>Identity Theft:</strong> Using your PII to open credit cards, apply for loans, or file fake tax returns in your name.</li>
                <li><strong>The Dark Web:</strong> Hackers sell databases of PII on the dark web. A stolen credit card might sell for $5, but a complete profile (SSN, Name, Address) can sell for hundreds of dollars.</li>
                <li><strong>Targeted Phishing:</strong> If a hacker knows your name and your bank, they can send you a highly convincing phishing email ("Dear Navendu, your HDFC account is locked").</li>
              </ul>

              <h3>3. The Identity Theft Pipeline</h3>
              <p>How does a simple piece of PII turn into a disaster? Look at the pipeline:</p>

              <div style="background: var(--bg-canvas); padding: 20px; border-radius: 12px; border: 1px solid var(--border); margin-bottom: 20px; display: flex; justify-content: center; overflow-x: auto;">
                <svg viewBox="0 0 800 180" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <!-- Step 1 -->
                  <rect x="20" y="50" width="150" height="80" rx="8" fill="#FFFFFF" stroke="#E7E4DC" stroke-width="2" />
                  <text x="95" y="80" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#252B29">1. Data Breach</text>
                  <text x="95" y="100" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">A company leaks</text>
                  <text x="95" y="115" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">your PII.</text>

                  <path d="M 170 90 L 210 90" stroke="#E7E4DC" stroke-width="3" marker-end="url(#arrow)" />

                  <!-- Step 2 -->
                  <rect x="220" y="40" width="160" height="100" rx="8" fill="#FBF5F2" stroke="#9C5A43" stroke-width="2" />
                  <text x="300" y="70" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#9C5A43">2. Dark Web Sale</text>
                  <text x="300" y="90" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">Hackers buy your</text>
                  <text x="300" y="105" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">SSN and Name on</text>
                  <text x="300" y="120" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">the black market.</text>

                  <path d="M 380 90 L 420 90" stroke="#E7E4DC" stroke-width="3" marker-end="url(#arrow)" />

                  <!-- Step 3 -->
                  <rect x="430" y="40" width="160" height="100" rx="8" fill="#FBF5F2" stroke="#9C5A43" stroke-width="2" />
                  <text x="510" y="70" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#9C5A43">3. Fraud</text>
                  <text x="510" y="90" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">They open a credit</text>
                  <text x="510" y="105" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">card or take a loan</text>
                  <text x="510" y="120" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">in your name.</text>

                  <path d="M 590 90 L 630 90" stroke="#E7E4DC" stroke-width="3" marker-end="url(#arrow)" />

                  <!-- Step 4 -->
                  <rect x="640" y="40" width="140" height="100" rx="8" fill="#252B29" />
                  <text x="710" y="75" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#FFFFFF">4. Ruined</text>
                  <text x="710" y="95" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#FFFFFF">Reputation</text>
                  <text x="710" y="115" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#879B83">Your credit score</text>
                  <text x="710" y="128" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#879B83">plummets.</text>
                </svg>
              </div>

              <h3>4. How to Protect Your PII</h3>
              <ul>
                <li><strong>Never share your SSN:</strong> Only provide your Social Security Number when it is absolutely legally required (like for a job or a bank loan).</li>
                <li><strong>Limit what you post:</strong> Don't post your birthdate, home address, or phone number on social media.</li>
                <li><strong>Check for breaches:</strong> Use <em>HaveIBeenPwned.com</em> to see if your email was involved in a data breach.</li>
              </ul>
            `,
            keyTerms: ['PII', 'Direct PII', 'Indirect PII', 'Identity Theft', 'Data Breach'],
            summary: 'PII is any data that can identify you. Direct PII (like your SSN) identifies you immediately, while indirect PII (like an IP address) can be combined to identify you. Hackers use it for identity theft.',
            videos: [
              { title: "What is PII? (Eye on Tech)", url: "https://www.youtube.com/embed/2B4H6l6G9bQ" },
              { title: "Protecting Your Identity", url: "https://www.youtube.com/embed/xUJ1kG1J0h0" }
            ],
            knowledgeCheck: [
              { question: "Is an IP address Direct or Indirect PII?", answer: "Indirect PII (it can be linked to you when combined with other data)." },
              { question: "Why do data brokers collect PII?", answer: "To build detailed profiles of your habits and sell them to advertisers." },
              { question: "What is the safest way to handle requests for your SSN?", answer: "Only provide it when absolutely legally required, and never share it online." }
            ]
          },
          {
            id: 'priv-c1-l2',
            title: 'Lesson 2: Identity Theft & Protection',
            readingTime: '20 mins',
            objective: 'Understand the devastating impact of identity theft and learn the exact steps to freeze your credit and protect your identity.',
            content: `
              <p>In the previous lesson, we learned what PII (Personally Identifiable Information) is. But what happens when a hacker actually gets it? They commit <strong>Identity Theft</strong>. This is one of the fastest-growing crimes in the world, and recovering from it can take years.</p>
              
              <h3>1. What is Identity Theft?</h3>
              <p>Identity theft occurs when someone uses your personal data—like your name, Social Security Number (SSN), or credit card information—without your permission to commit fraud. The hacker becomes "you" in the eyes of the bank or the government.</p>
              
              <h4>The Identity Theft Lifecycle:</h4>
              <p>How does a stolen piece of data turn into a nightmare? Let's trace the journey.</p>

              <div style="background: var(--bg-surface); padding: 20px; border-radius: 12px; border: 1px solid var(--border); margin-bottom: 20px; display: flex; justify-content: center; overflow-x: auto;">
                <svg viewBox="0 0 800 200" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <!-- Step 1 -->
                  <rect x="20" y="50" width="160" height="80" rx="8" fill="#FFFFFF" stroke="#9C5A43" stroke-width="2" />
                  <text x="100" y="80" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#9C5A43">1. The Breach</text>
                  <text x="100" y="100" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">Hacker steals your</text>
                  <text x="100" y="115" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">SSN & DOB.</text>

                  <path d="M 180 90 L 220 90" stroke="#E7E4DC" stroke-width="3" marker-end="url(#arrow)" />

                  <!-- Step 2 -->
                  <rect x="230" y="40" width="160" height="100" rx="8" fill="#FBF5F2" stroke="#EDD9D1" stroke-width="2" />
                  <text x="310" y="70" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#9C5A43">2. Synthetic Identity</text>
                  <text x="310" y="90" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">Hacker combines your</text>
                  <text x="310" y="105" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">SSN with a fake name</text>
                  <text x="310" y="120" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">to create a new person.</text>

                  <path d="M 390 90 L 430 90" stroke="#E7E4DC" stroke-width="3" marker-end="url(#arrow)" />

                  <!-- Step 3 -->
                  <rect x="440" y="40" width="160" height="100" rx="8" fill="#FBF5F2" stroke="#9C5A43" stroke-width="2" />
                  <text x="520" y="70" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#9C5A43">3. Financial Fraud</text>
                  <text x="520" y="90" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">They open credit cards,</text>
                  <text x="520" y="105" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">take out massive loans,</text>
                  <text x="520" y="120" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">and max them out.</text>

                  <path d="M 600 90 L 640 90" stroke="#E7E4DC" stroke-width="3" marker-end="url(#arrow)" />

                  <!-- Step 4 -->
                  <rect x="650" y="50" width="130" height="80" rx="8" fill="#252B29" />
                  <text x="715" y="80" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#FFFFFF">4. The Debt</text>
                  <text x="715" y="100" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#879B83">You are left with</text>
                  <text x="715" y="115" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#879B83">the ruined credit.</text>
                </svg>
              </div>

              <h3>2. The Impact of Identity Theft</h3>
              <p>If a hacker opens a loan in your name and doesn't pay it, it affects <strong>your</strong> credit score. You might be denied a student loan, a car loan, or even a job because of the fraudulent activity on your record. Clearing your name requires endless paperwork, police reports, and calls with banks.</p>

              <h3>3. The Ultimate Defense: The Credit Freeze</h3>
              <p>How do you stop someone from opening a credit card in your name if they have your SSN? The answer is a <strong>Credit Freeze</strong>.</p>
              <p>A credit freeze (also called a security freeze) restricts access to your credit report. When a bank receives an application for a loan, they check your credit report. If it's frozen, the bank cannot see it, so they cannot approve the loan. Since the hacker cannot approve the loan, the fraud is stopped.</p>

              <h4>The Credit Freeze Shield Map:</h4>
              <div style="background: var(--bg-canvas); padding: 20px; border-radius: 12px; border: 1px solid var(--border); margin-bottom: 20px; display: flex; justify-content: center; overflow-x: auto;">
                <svg viewBox="0 0 800 200" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <!-- Hacker -->
                  <rect x="50" y="60" width="150" height="80" rx="8" fill="#FBF5F2" stroke="#9C5A43" stroke-width="2" />
                  <text x="125" y="90" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#9C5A43">Hacker</text>
                  <text x="125" y="110" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">Tries to open a loan</text>
                  <text x="125" y="125" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">with your SSN.</text>

                  <path d="M 200 100 L 260 100" stroke="#E7E4DC" stroke-width="3" marker-end="url(#arrow)" />

                  <!-- Credit Freeze -->
                  <rect x="270" y="30" width="40" height="140" rx="8" fill="#252B29" />
                  <text x="290" y="100" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="12" fill="#FFFFFF" transform="rotate(-90 290 100)">CREDIT FREEZE</text>

                  <path d="M 310 100 L 370 100" stroke="#E7E4DC" stroke-width="3" marker-end="url(#arrow)" />

                  <!-- Bank -->
                  <rect x="380" y="50" width="180" height="100" rx="8" fill="#F4F8F2" stroke="#4F6A4A" stroke-width="2" />
                  <text x="470" y="80" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#4F6A4A">Bank System</text>
                  <text x="470" y="100" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">Cannot access your</text>
                  <text x="470" y="115" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">credit report.</text>
                  <text x="470" y="135" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#9C5A43" font-weight="bold">Loan Denied.</text>

                  <path d="M 560 100 L 620 100" stroke="#E7E4DC" stroke-width="3" marker-end="url(#arrow)" />

                  <!-- You -->
                  <rect x="630" y="50" width="140" height="100" rx="8" fill="#EEF3EC" stroke="#5D7159" stroke-width="2" />
                  <text x="700" y="85" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#3A4F37">You</text>
                  <text x="700" y="105" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#3A4F37">Your credit is safe.</text>
                  <text x="700" y="120" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#3A4F37">No damage done.</text>
                </svg>
              </div>

              <h3>4. Steps to Take Right Now</h3>
              <ul>
                <li><strong>Freeze Your Credit:</strong> In the US, contact Equifax, Experian, and TransUnion. In India, contact CIBIL, Experian, or CRIF. It is usually free.</li>
                <li><strong>Monitor Bank Statements:</strong> Check your bank and credit card statements every week for unauthorized charges.</li>
                <li><strong>Use Identity Monitoring Services:</strong> Services like LifeLock or Aura alert you if your SSN is being used or if your data is found on the dark web.</li>
              </ul>
            `,
            keyTerms: ['Identity Theft', 'Credit Freeze', 'Credit Report', 'Fraud'],
            summary: 'Identity theft occurs when hackers use your PII to open loans or commit crimes in your name. A credit freeze locks your credit report, preventing hackers from opening accounts in your name.',
            videos: [
              { title: "How to Prevent Identity Theft", url: "https://www.youtube.com/embed/2B4H6l6G9bQ" },
              { title: "What is a Credit Freeze?", url: "https://www.youtube.com/embed/1Y5gO4w8bYk" }
            ],
            knowledgeCheck: [
              { question: "What is a Credit Freeze?", answer: "A measure that restricts access to your credit report, preventing anyone from opening new credit in your name." },
              { question: "How long does it take to recover from identity theft?", answer: "It can take months or even years to fully recover and clear your name." },
              { question: "Why is monitoring your bank statements important?", answer: "It helps you detect unauthorized charges early, allowing you to report them and stop the fraud before it escalates." }
            ]
          },
        ]
      },
      {
        chapterTitle: "Chapter 2: Your Digital Footprint",
        lessons: [
          {
            id: 'priv-c2-l1',
            title: 'Lesson 1: Your Digital Footprint (Active vs Passive)',
            readingTime: '20 mins',
            objective: 'Understand the trail of data you leave online, differentiate between active and passive footprints, and learn how data brokers exploit it.',
            content: `
              <p>Every time you use the internet, you leave a trail behind. Just like walking on wet sand leaves footprints, your online actions leave a <strong>Digital Footprint</strong>. But in the digital world, these footprints never wash away. They are permanent, searchable, and highly valuable.</p>
              
              <h3>1. The Two Types of Footprints</h3>
              <p>Security experts divide your digital footprint into two distinct categories. Understanding this difference is the first step to controlling your privacy.</p>
              
              <h4>The Digital Footprint Map:</h4>
              <div style="background: var(--bg-surface); padding: 20px; border-radius: 12px; border: 1px solid var(--border); margin-bottom: 20px; display: flex; justify-content: center; overflow-x: auto;">
                <svg viewBox="0 0 800 280" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <!-- Root -->
                  <rect x="300" y="10" width="200" height="50" rx="25" fill="#252B29" />
                  <text x="400" y="40" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="16" fill="#FFFFFF">DIGITAL FOOTPRINT</text>
                  
                  <!-- Lines -->
                  <path d="M 400 60 L 400 90" stroke="#E7E4DC" stroke-width="3" />
                  <path d="M 200 90 L 600 90" stroke="#E7E4DC" stroke-width="3" />
                  <path d="M 200 90 L 200 120" stroke="#E7E4DC" stroke-width="3" />
                  <path d="M 600 90 L 600 120" stroke="#E7E4DC" stroke-width="3" />

                  <!-- Active Footprint -->
                  <rect x="50" y="120" width="300" height="140" rx="8" fill="#F4F8F2" stroke="#4F6A4A" stroke-width="2" />
                  <text x="200" y="150" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="14" fill="#4F6A4A">Active Footprint</text>
                  <text x="200" y="175" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#252B29">Data you intentionally share.</text>
                  <text x="200" y="195" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#252B29">You have control over this.</text>
                  <text x="200" y="225" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#777D77">Posts, Comments, Likes</text>

                  <!-- Passive Footprint -->
                  <rect x="450" y="120" width="300" height="140" rx="8" fill="#FBF5F2" stroke="#9C5A43" stroke-width="2" />
                  <text x="600" y="150" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="14" fill="#9C5A43">Passive Footprint</text>
                  <text x="600" y="175" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#252B29">Data collected silently</text>
                  <text x="600" y="195" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#252B29">without your active action.</text>
                  <text x="600" y="225" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#777D77">IP Address, Cookies, GPS</text>
                </svg>
              </div>

              <ul>
                <li><strong>Active Footprint:</strong> This is data you deliberately post. Every Instagram photo, every tweet, every comment on a YouTube video. Because you do it intentionally, you have control over it. But remember: once it's online, it's almost impossible to truly delete.</li>
                <li><strong>Passive Footprint:</strong> This is data collected about you without you actively doing anything. When you visit a website, it logs your IP address, your browser type, your screen size, and your location. You don't click a button to share this; it's collected automatically by cookies and trackers.</li>
              </ul>

              <h3>2. Why Your Footprint Matters</h3>
              <p>Your digital footprint is being analyzed by two main groups:</p>
              <ul>
                <li><strong>Employers and Universities:</strong> They frequently check social media (Active Footprint). A post you made as a joke at 16 could come back to haunt you during a job interview at 22.</li>
                <li><strong>Data Brokers:</strong> These are companies you've never heard of that make billions of dollars by collecting your Passive Footprint.</li>
              </ul>

              <h3>3. The Data Broker Pipeline</h3>
              <p>Have you ever wondered why you see an ad for a product you just talked about? It's because of the data broker pipeline. Your data is harvested and sold to the highest bidder.</p>

              <h4>The Data Broker Pipeline Map:</h4>
              <div style="background: var(--bg-canvas); padding: 20px; border-radius: 12px; border: 1px solid var(--border); margin-bottom: 20px; display: flex; justify-content: center; overflow-x: auto;">
                <svg viewBox="0 0 800 180" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <!-- Step 1 -->
                  <rect x="20" y="50" width="150" height="80" rx="8" fill="#FFFFFF" stroke="#E7E4DC" stroke-width="2" />
                  <text x="95" y="80" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#252B29">1. You</text>
                  <text x="95" y="100" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">Browse the web,</text>
                  <text x="95" y="115" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">use apps.</text>

                  <path d="M 170 90 L 210 90" stroke="#E7E4DC" stroke-width="3" marker-end="url(#arrow)" />

                  <!-- Step 2 -->
                  <rect x="220" y="40" width="160" height="100" rx="8" fill="#FBF5F2" stroke="#EDD9D1" stroke-width="2" />
                  <text x="300" y="70" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#9C5A43">2. Trackers</text>
                  <text x="300" y="90" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">Cookies and scripts</text>
                  <text x="300" y="105" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">record your behavior</text>
                  <text x="300" y="120" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">and location.</text>

                  <path d="M 380 90 L 420 90" stroke="#E7E4DC" stroke-width="3" marker-end="url(#arrow)" />

                  <!-- Step 3 -->
                  <rect x="430" y="40" width="160" height="100" rx="8" fill="#FBF5F2" stroke="#9C5A43" stroke-width="2" />
                  <text x="510" y="70" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#9C5A43">3. Data Brokers</text>
                  <text x="510" y="90" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">Aggregate data from</text>
                  <text x="510" y="105" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">multiple sources to build</text>
                  <text x="510" y="120" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">a detailed profile of you.</text>

                  <path d="M 590 90 L 630 90" stroke="#E7E4DC" stroke-width="3" marker-end="url(#arrow)" />

                  <!-- Step 4 -->
                  <rect x="640" y="40" width="140" height="100" rx="8" fill="#252B29" />
                  <text x="710" y="75" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#FFFFFF">4. Advertisers</text>
                  <text x="710" y="95" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#879B83">Buy your profile and</text>
                  <text x="710" y="110" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#879B83">target you with</text>
                  <text x="710" y="125" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#879B83">hyper-specific ads.</text>
                </svg>
              </div>

              <h3>4. How to Minimize Your Footprint</h3>
              <ul>
                <li><strong>Audit your social media:</strong> Make your accounts private and remove old, embarrassing posts.</li>
                <li><strong>Use privacy browsers:</strong> Switch to Brave or Firefox to block third-party trackers.</li>
                <li><strong>Google yourself:</strong> See what a stranger would find if they searched your name. If you find something you don't like, try to get it removed.</li>
              </ul>
            `,
            keyTerms: ['Digital Footprint', 'Active Footprint', 'Passive Footprint', 'Data Broker', 'Cookies'],
            summary: 'Your digital footprint is the data trail you leave online. Active footprints are intentional (posts), while passive footprints are collected silently (IP address, cookies). Data brokers use passive footprints to build profiles and sell to advertisers.',
            videos: [
              { title: "Digital Footprint Explained", url: "https://www.youtube.com/embed/xUJ1kG1J0h0" },
              { title: "How Data Brokers Work", url: "https://www.youtube.com/embed/2y5Jk6qLz3M" }
            ],
            knowledgeCheck: [
              { question: "What is the difference between an Active and Passive footprint?", answer: "Active footprints are deliberately shared (like posting a photo). Passive footprints are collected automatically (like your IP address or cookies)." },
              { question: "Who are Data Brokers?", answer: "Companies that collect massive amounts of personal data to build profiles and sell them to advertisers." },
              { question: "Why should you audit your social media?", answer: "To remove old or embarrassing posts that could negatively impact your reputation with employers or universities." }
            ]
          },
          {
            id: 'priv-c2-l2',
            title: 'Lesson 2: Cookies, Tracking & App Permissions',
            readingTime: '22 mins',
            objective: 'Deeply understand how third-party cookies track you across the internet and how to audit app permissions to protect your phone.',
            content: `
              <p>Have you ever searched for a pair of shoes on Amazon, and then for the next week, you see ads for those exact shoes on Instagram, YouTube, and every other website you visit? This is not a coincidence. This is the work of <strong>Tracking Cookies</strong> and <strong>App Permissions</strong>.</p>
              
              <h3>1. The Two Types of Cookies</h3>
              <p>A <strong>Cookie</strong> is a small text file that a website stores on your browser. But not all cookies are bad. They are divided into two categories:</p>
              
              <h4>The Cookie Tracking Map:</h4>
              <div style="background: var(--bg-surface); padding: 20px; border-radius: 12px; border: 1px solid var(--border); margin-bottom: 20px; display: flex; justify-content: center; overflow-x: auto;">
                <svg viewBox="0 0 800 280" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <!-- Root -->
                  <rect x="300" y="10" width="200" height="50" rx="25" fill="#252B29" />
                  <text x="400" y="40" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="16" fill="#FFFFFF">COOKIES</text>
                  
                  <!-- Lines -->
                  <path d="M 400 60 L 400 90" stroke="#E7E4DC" stroke-width="3" />
                  <path d="M 200 90 L 600 90" stroke="#E7E4DC" stroke-width="3" />
                  <path d="M 200 90 L 200 120" stroke="#E7E4DC" stroke-width="3" />
                  <path d="M 600 90 L 600 120" stroke="#E7E4DC" stroke-width="3" />

                  <!-- First-Party -->
                  <rect x="50" y="120" width="300" height="140" rx="8" fill="#F4F8F2" stroke="#4F6A4A" stroke-width="2" />
                  <text x="200" y="150" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="14" fill="#4F6A4A">First-Party Cookies</text>
                  <text x="200" y="175" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#252B29">Created by the website you</text>
                  <text x="200" y="190" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#252B29">are visiting.</text>
                  <text x="200" y="220" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#4F6A4A">Good for UX (Keeps you logged in)</text>

                  <!-- Third-Party -->
                  <rect x="450" y="120" width="300" height="140" rx="8" fill="#FBF5F2" stroke="#9C5A43" stroke-width="2" />
                  <text x="600" y="150" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="14" fill="#9C5A43">Third-Party Cookies</text>
                  <text x="600" y="175" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#252B29">Created by advertisers to</text>
                  <text x="600" y="190" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#252B29">track you across the web.</text>
                  <text x="600" y="220" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#9C5A43">Bad for Privacy (Sells your data)</text>
                </svg>
              </div>

              <p>When you visit a website, it places a first-party cookie to remember your login. But it also allows third-party cookies from advertising networks. These networks track you from site to site, building a detailed profile of your interests.</p>

              <h3>2. The Threat of Browser Fingerprinting</h3>
              <p>You might think, "I'll just clear my cookies every day!" But websites have a backup method called <strong>Browser Fingerprinting</strong>. Even if you delete all cookies, websites can look at your screen size, your operating system, your fonts, and your timezone. This combination is so unique that it creates a "fingerprint" of your device. You can be tracked even without cookies.</p>

              <h3>3. App Permissions: The Spy in Your Pocket</h3>
              <p>Your phone is a tracking device, and apps are the spies. When you install an app, it asks for permissions. But many apps ask for permissions they don't actually need.</p>
              <p>Why does a simple flashlight app need access to your Contacts or your Microphone? It doesn't. It wants to harvest that data and sell it.</p>

              <h4>The Permission Audit Flow:</h4>
              <div style="background: var(--bg-canvas); padding: 20px; border-radius: 12px; border: 1px solid var(--border); margin-bottom: 20px; display: flex; justify-content: center; overflow-x: auto;">
                <svg viewBox="0 0 800 200" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <!-- Step 1 -->
                  <rect x="20" y="50" width="160" height="80" rx="8" fill="#FFFFFF" stroke="#E7E4DC" stroke-width="2" />
                  <text x="100" y="80" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#252B29">1. The Install</text>
                  <text x="100" y="100" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">You download a</text>
                  <text x="100" y="115" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">"Free Game".</text>

                  <path d="M 180 90 L 220 90" stroke="#E7E4DC" stroke-width="3" marker-end="url(#arrow)" />

                  <!-- Step 2 -->
                  <rect x="230" y="40" width="160" height="100" rx="8" fill="#FBF5F2" stroke="#EDD9D1" stroke-width="2" />
                  <text x="310" y="70" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#9C5A43">2. Permissions</text>
                  <text x="310" y="90" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">It asks for Location,</text>
                  <text x="310" y="105" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">Contacts, and</text>
                  <text x="310" y="120" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">Microphone access.</text>

                  <path d="M 390 90 L 430 90" stroke="#E7E4DC" stroke-width="3" marker-end="url(#arrow)" />

                  <!-- Step 3 -->
                  <rect x="440" y="40" width="160" height="100" rx="8" fill="#FBF5F2" stroke="#9C5A43" stroke-width="2" />
                  <text x="520" y="70" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#9C5A43">3. Data Harvest</text>
                  <text x="520" y="90" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">In the background, it</text>
                  <text x="520" y="105" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">maps your location and</text>
                  <text x="520" y="120" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">uploads your contacts.</text>

                  <path d="M 600 90 L 640 90" stroke="#E7E4DC" stroke-width="3" marker-end="url(#arrow)" />

                  <!-- Step 4 -->
                  <rect x="650" y="40" width="130" height="100" rx="8" fill="#252B29" />
                  <text x="715" y="75" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#FFFFFF">4. Sold</text>
                  <text x="715" y="95" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#879B83">Your data is sold</text>
                  <text x="715" y="110" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#879B83">to advertisers.</text>
                </svg>
              </div>

              <h3>4. How to Audit Your Permissions</h3>
              <ul>
                <li><strong>iPhone:</strong> Go to Settings > Privacy & Security. Check which apps have access to your Location, Photos, and Microphone. Set Location to "While Using the App" (never "Always").</li>
                <li><strong>Android:</strong> Go to Settings > Apps > [App Name] > Permissions. Revoke access to anything the app doesn't need.</li>
                <li><strong>Browsers:</strong> Use privacy-focused browsers like Brave or Firefox that block third-party cookies and fingerprinting scripts automatically.</li>
              </ul>
            `,
            keyTerms: ['First-Party Cookies', 'Third-Party Cookies', 'Fingerprinting', 'App Permissions', 'Least Privilege'],
            summary: 'First-party cookies are useful, but third-party cookies track you across the web. App permissions can be abused by malicious apps to harvest data. Always audit your permissions and use a privacy browser.',
            videos: [
              { title: "What are Cookies? (Techquickie)", url: "https://www.youtube.com/embed/6E9G0eY5L7k" },
              { title: "How Advertisers Track You", url: "https://www.youtube.com/embed/2y5Jk6qLz3M" }
            ],
            knowledgeCheck: [
              { question: "Which type of cookie tracks you across different websites?", answer: "Third-party cookies." },
              { question: "What is the Principle of Least Privilege for App Permissions?", answer: "Only granting the minimum permissions necessary for the app to function." },
              { question: "Why is Browser Fingerprinting dangerous?", answer: "It can identify you and track your behavior even if you delete all your cookies." }
            ]
          },
        ]
      },
      {
        chapterTitle: "Chapter 3: Cookies, Tracking  App Permissions",
        lessons: [
          {
            id: 'priv-c3-l1',
            title: 'Lesson 1: Your Privacy Rights (GDPR & DPDP)',
            readingTime: '20 mins',
            objective: 'Understand the legal rights you have over your personal data and how to exercise them against companies.',
            content: `
              <p>For a long time, tech companies operated in the Wild West. They collected your data, sold it, and there was nothing you could do about it. But the law has caught up. Today, you have legal rights over your personal data. The two most important laws are the <strong>GDPR</strong> (Europe) and the <strong>DPDP Act</strong> (India).</p>
              
              <h3>1. What is GDPR?</h3>
              <p>The <strong>General Data Protection Regulation (GDPR)</strong> is the toughest privacy law in the world. Even though it was passed by the European Union, it applies to any company worldwide that collects data from EU citizens. This is why you see "Cookie Consent" popups on almost every website today.</p>
              
              <h3>2. The 7 Rights You Have</h3>
              <p>Under GDPR and similar laws like India's DPDP Act, companies must respect these fundamental rights:</p>
              
              <h4>The GDPR Rights Map:</h4>
              <div style="background: var(--bg-surface); padding: 20px; border-radius: 12px; border: 1px solid var(--border); margin-bottom: 20px; display: flex; justify-content: center; overflow-x: auto;">
                <svg viewBox="0 0 800 300" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <!-- Center -->
                  <circle cx="400" cy="150" r="60" fill="#252B29" />
                  <text x="400" y="145" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="14" fill="#FFFFFF">YOUR DATA</text>
                  <text x="400" y="165" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#879B83">Rights</text>

                  <!-- Nodes -->
                  <!-- Right 1 -->
                  <rect x="50" y="30" width="180" height="60" rx="8" fill="#F4F8F2" stroke="#879B83" stroke-width="2" />
                  <text x="140" y="55" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="12" fill="#4F6A4A">Right to Access</text>
                  <text x="140" y="75" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#777D77">Ask what data they have.</text>
                  <path d="M 230 60 L 340 130" stroke="#E7E4DC" stroke-width="2" marker-end="url(#arrow)" />

                  <!-- Right 2 -->
                  <rect x="50" y="210" width="180" height="60" rx="8" fill="#FBF5F2" stroke="#9C5A43" stroke-width="2" />
                  <text x="140" y="235" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="12" fill="#9C5A43">Right to Erasure</text>
                  <text x="140" y="255" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#777D77">Ask them to delete it.</text>
                  <path d="M 230 240 L 340 170" stroke="#E7E4DC" stroke-width="2" marker-end="url(#arrow)" />

                  <!-- Right 3 -->
                  <rect x="570" y="30" width="180" height="60" rx="8" fill="#EEF3EC" stroke="#5D7159" stroke-width="2" />
                  <text x="660" y="55" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="12" fill="#3A4F37">Right to Portability</text>
                  <text x="660" y="75" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#777D77">Download your data.</text>
                  <path d="M 570 60 L 460 130" stroke="#E7E4DC" stroke-width="2" marker-end="url(#arrow)" />

                  <!-- Right 4 -->
                  <rect x="570" y="210" width="180" height="60" rx="8" fill="#FFFFFF" stroke="#E7E4DC" stroke-width="2" />
                  <text x="660" y="235" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="12" fill="#252B29">Right to Object</text>
                  <text x="660" y="255" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#777D77">Stop selling my data.</text>
                  <path d="M 570 240 L 460 170" stroke="#E7E4DC" stroke-width="2" marker-end="url(#arrow)" />
                </svg>
              </div>

              <ul>
                <li><strong>Right to Access:</strong> You can ask any company, "What data do you have on me?" They must provide a copy for free within 30 days.</li>
                <li><strong>Right to Erasure (Right to be Forgotten):</strong> You can ask a company to delete your data. If they have no legal reason to keep it, they must delete it.</li>
                <li><strong>Right to Data Portability:</strong> You can ask for your data in a machine-readable format (like a CSV) so you can move it to another service.</li>
                <li><strong>Right to Object:</strong> You can object to companies using your data for targeted advertising.</li>
              </ul>

              <h3>3. The Data Access Request Flow</h3>
              <p>How do you actually force a company to give you your data or delete it? You use a <strong>DSAR (Data Subject Access Request)</strong>.</p>

              <h4>The DSAR Flow Map:</h4>
              <div style="background: var(--bg-canvas); padding: 20px; border-radius: 12px; border: 1px solid var(--border); margin-bottom: 20px; display: flex; justify-content: center; overflow-x: auto;">
                <svg viewBox="0 0 800 180" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <!-- Step 1 -->
                  <rect x="20" y="50" width="150" height="80" rx="8" fill="#FFFFFF" stroke="#E7E4DC" stroke-width="2" />
                  <text x="95" y="80" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#252B29">1. Identify</text>
                  <text x="95" y="100" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">Find the company's</text>
                  <text x="95" y="115" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">Privacy email.</text>

                  <path d="M 170 90 L 210 90" stroke="#E7E4DC" stroke-width="3" marker-end="url(#arrow)" />

                  <!-- Step 2 -->
                  <rect x="220" y="40" width="180" height="100" rx="8" fill="#F4F8F2" stroke="#879B83" stroke-width="2" />
                  <text x="310" y="70" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#4F6A4A">2. Send Request</text>
                  <text x="310" y="90" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">Email them using a</text>
                  <text x="310" y="105" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">template stating your</text>
                  <text x="310" y="120" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">GDPR/DPDP rights.</text>

                  <path d="M 400 90 L 440 90" stroke="#E7E4DC" stroke-width="3" marker-end="url(#arrow)" />

                  <!-- Step 3 -->
                  <rect x="450" y="40" width="160" height="100" rx="8" fill="#FFFFFF" stroke="#E7E4DC" stroke-width="2" />
                  <text x="530" y="70" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#252B29">3. Verification</text>
                  <text x="530" y="90" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">The company must</text>
                  <text x="530" y="105" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">verify your identity</text>
                  <text x="530" y="120" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">(to prevent fraud).</text>

                  <path d="M 610 90 L 650 90" stroke="#E7E4DC" stroke-width="3" marker-end="url(#arrow)" />

                  <!-- Step 4 -->
                  <rect x="660" y="40" width="120" height="100" rx="8" fill="#FBF5F2" stroke="#9C5A43" stroke-width="2" />
                  <text x="720" y="75" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#9C5A43">4. Action</text>
                  <text x="720" y="95" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#9C5A43">They must reply</text>
                  <text x="720" y="110" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#9C5A43">within 30 days.</text>
                </svg>
              </div>

              <h3>4. Best Practices for Exercising Your Rights</h3>
              <ul>
                <li><strong>Read Privacy Policies (at least skim them):</strong> Look for sections like "Third-Party Sharing" and "Data Retention."</li>
                <li><strong>Use Opt-Out Tools:</strong> Use services like "JustDeleteMe" or "YourAdChoices" to easily opt out of data broker lists.</li>
                <li><strong>Keep Records:</strong> If you send a DSAR request, keep a copy of the email. If they don't reply, you can complain to your local data protection authority.</li>
              </ul>
            `,
            keyTerms: ['GDPR', 'DPDP Act', 'Right to Erasure', 'DSAR', 'Data Subject'],
            summary: 'Privacy laws like GDPR and DPDP give you the right to access, delete, and transfer your data. You can exercise these rights by sending a DSAR to companies.',
            videos: [
              { title: "What is GDPR?", url: "https://www.youtube.com/embed/2B4H6l6G9bQ" },
              { title: "Your Data Rights Explained", url: "https://www.youtube.com/embed/1Y5gO4w8bYk" }
            ],
            knowledgeCheck: [
              { question: "What does the 'Right to Erasure' mean?", answer: "The right to request that a company deletes your personal data." },
              { question: "How long does a company have to respond to a GDPR request?", answer: "Generally 30 days." },
              { question: "What is the DPDP Act?", answer: "India's Digital Personal Data Protection Act, which gives citizens rights over their data." }
            ]
          },
          {
            id: 'priv-c3-l2',
            title: 'Lesson 2: Privacy Best Practices & Daily Habits',
            readingTime: '20 mins',
            objective: 'Build a practical, daily routine to protect your digital privacy using the best tools and habits.',
            content: `
              <p>Protecting your privacy is not a one-time setup; it is an ongoing practice. Just like brushing your teeth, digital privacy requires daily, weekly, and monthly habits. In this lesson, we will build your personal privacy routine.</p>
              
              <h3>1. The Privacy Routine Wheel</h3>
              <p>Here is a breakdown of the habits you should adopt to stay safe:</p>
              
              <h4>The Privacy Routine Wheel:</h4>
              <div style="background: var(--bg-surface); padding: 20px; border-radius: 12px; border: 1px solid var(--border); margin-bottom: 20px; display: flex; justify-content: center; overflow-x: auto;">
                <svg viewBox="0 0 800 320" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <!-- Center -->
                  <circle cx="400" cy="160" r="60" fill="#252B29" />
                  <text x="400" y="155" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="14" fill="#FFFFFF">Privacy</text>
                  <text x="400" y="175" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#879B83">Routine</text>

                  <!-- Slices -->
                  <!-- Daily -->
                  <path d="M 400 160 L 400 20 A 140 140 0 0 1 520 60 Z" fill="#F4F8F2" stroke="#879B83" stroke-width="2" />
                  <text x="450" y="80" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#4F6A4A">Daily</text>
                  <text x="450" y="100" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#777D77">Clear cookies,</text>
                  <text x="450" y="115" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#777D77">Use VPN.</text>

                  <!-- Weekly -->
                  <path d="M 400 160 L 520 60 A 140 140 0 0 1 520 260 Z" fill="#FBF5F2" stroke="#9C5A43" stroke-width="2" />
                  <text x="560" y="160" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#9C5A43">Weekly</text>
                  <text x="560" y="180" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#777D77">Check bank</text>
                  <text x="560" y="195" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#777D77">statements.</text>

                  <!-- Monthly -->
                  <path d="M 400 160 L 520 260 A 140 140 0 0 1 280 260 Z" fill="#EEF3EC" stroke="#5D7159" stroke-width="2" />
                  <text x="400" y="285" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#3A4F37">Monthly</text>
                  <text x="400" y="305" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#777D77">Audit permissions,</text>
                  <text x="400" y="320" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#777D77">Google yourself.</text>

                  <!-- Yearly -->
                  <path d="M 400 160 L 280 260 A 140 140 0 0 1 280 60 Z" fill="#FFFFFF" stroke="#E7E4DC" stroke-width="2" />
                  <text x="240" y="160" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#252B29">Yearly</text>
                  <text x="240" y="180" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#777D77">Change passwords,</text>
                  <text x="240" y="195" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#777D77">Review credit report.</text>
                </svg>
              </div>

              <h3>2. Top Tools for Privacy Protection</h3>
              <ul>
                <li><strong>Password Manager (Bitwarden / 1Password):</strong> Never reuse passwords. Let the manager generate unique, complex passwords for every site.</li>
                <li><strong>VPN (ProtonVPN / Mullvad):</strong> Encrypts your internet traffic and hides your IP address from websites and your ISP.</li>
                <li><strong>Privacy Browser (Brave / Firefox):</strong> Blocks third-party trackers and fingerprinting scripts automatically.</li>
                <li><strong>Email Alias (SimpleLogin / Apple Hide My Email):</strong> Use a different email address for every signup, so companies can't link your accounts.</li>
              </ul>

              <h3>3. What to Do If You Are Breached</h3>
              <p>If you get an alert that your data was leaked in a breach, do not panic. Follow this flow:</p>

              <h4>The Breach Check Flow:</h4>
              <div style="background: var(--bg-canvas); padding: 20px; border-radius: 12px; border: 1px solid var(--border); margin-bottom: 20px; display: flex; justify-content: center; overflow-x: auto;">
                <svg viewBox="0 0 800 180" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <!-- Step 1 -->
                  <rect x="20" y="50" width="150" height="80" rx="8" fill="#FFFFFF" stroke="#E7E4DC" stroke-width="2" />
                  <text x="95" y="80" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#252B29">1. Verify</text>
                  <text x="95" y="100" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">Check the breach</text>
                  <text x="95" y="115" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">on HaveIBeenPwned.</text>

                  <path d="M 170 90 L 210 90" stroke="#E7E4DC" stroke-width="3" marker-end="url(#arrow)" />

                  <!-- Step 2 -->
                  <rect x="220" y="40" width="160" height="100" rx="8" fill="#FBF5F2" stroke="#9C5A43" stroke-width="2" />
                  <text x="300" y="70" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#9C5A43">2. Change Password</text>
                  <text x="300" y="90" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">Change the password</text>
                  <text x="300" y="105" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">of the affected account</text>
                  <text x="300" y="120" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">immediately.</text>

                  <path d="M 380 90 L 420 90" stroke="#E7E4DC" stroke-width="3" marker-end="url(#arrow)" />

                  <!-- Step 3 -->
                  <rect x="430" y="40" width="160" height="100" rx="8" fill="#F4F8F2" stroke="#879B83" stroke-width="2" />
                  <text x="510" y="70" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#4F6A4A">3. Check Others</text>
                  <text x="510" y="90" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">If you reused that</text>
                  <text x="510" y="105" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">password, change it</text>
                  <text x="510" y="120" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">everywhere.</text>

                  <path d="M 590 90 L 630 90" stroke="#E7E4DC" stroke-width="3" marker-end="url(#arrow)" />

                  <!-- Step 4 -->
                  <rect x="640" y="40" width="140" height="100" rx="8" fill="#252B29" />
                  <text x="710" y="75" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#FFFFFF">4. Enable MFA</text>
                  <text x="710" y="95" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#879B83">Add MFA on all</text>
                  <text x="710" y="110" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#879B83">accounts if not</text>
                  <text x="710" y="125" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#879B83">already done.</text>
                </svg>
              </div>

              <h3>4. The Golden Rule of Privacy</h3>
              <p>The internet is not free. If a service is free, you are the product. Whenever you sign up for a "free" service, ask yourself: <em>"How are they making money?"</em> The answer is usually by selling your data. Be conscious of what you trade for convenience.</p>
            `,
            keyTerms: ['VPN', 'Password Manager', 'Privacy Browser', 'Email Alias', 'Data Breach'],
            summary: 'Build a daily, weekly, and monthly privacy routine. Use a VPN, a password manager, and a privacy browser. If breached, change your passwords immediately and enable MFA.',
            videos: [
              { title: "Privacy Tools You Should Use", url: "https://www.youtube.com/embed/5J0sZ1G_w3Q" },
              { title: "How to Protect Your Data", url: "https://www.youtube.com/embed/2B4H6l6G9bQ" }
            ],
            knowledgeCheck: [
              { question: "Why is reusing passwords dangerous?", answer: "If one site is breached, hackers can use that password to access all your other accounts." },
              { question: "What tool should you use to see if your email was breached?", answer: "HaveIBeenPwned.com" },
              { question: "What is the Golden Rule of free services?", answer: "If the service is free, you are the product (your data is being sold)." }
            ]
          },
        ]
      },
      {
        chapterTitle: "Chapter 4: Privacy Rights  Data Protection",
        lessons: [
          {
            id: 'priv-c4-l1',
            title: 'Lesson 1: The Threat Model & Building Your Privacy Fortress',
            readingTime: '20 mins',
            objective: 'Learn how to create a personalized threat model and build a layered defense strategy for your digital life.',
            content: `
              <p>You don't need to be a celebrity or a secret agent to care about privacy. However, you also don't need to live like a hermit in the woods. Privacy is about risk management. To protect yourself effectively, you need to understand the <strong>Threat Model</strong>.</p>
              
              <h3>1. What is a Threat Model?</h3>
              <p>A threat model is simply asking yourself three questions:</p>
              <ol>
                <li><strong>What do I want to protect?</strong> (e.g., my bank account, my private photos, my location).</li>
                <li><strong>Who do I want to protect it from?</strong> (e.g., advertisers, a jealous ex, hackers, the government).</li>
                <li><strong>How likely is it that they will try, and what happens if they succeed?</strong> (e.g., an advertiser tracking me is annoying; a hacker stealing my bank password is devastating).</li>
              </ol>
              
              <p>Based on your answers, you adjust your defenses. You don't need a VPN to check the weather, but you <em>do</em> need one to do online banking in a coffee shop.</p>

              <h4>The Threat Model Map:</h4>
              <div style="background: var(--bg-surface); padding: 20px; border-radius: 12px; border: 1px solid var(--border); margin-bottom: 20px; display: flex; justify-content: center; overflow-x: auto;">
                <svg viewBox="0 0 800 280" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <!-- Center -->
                  <circle cx="400" cy="140" r="60" fill="#252B29" />
                  <text x="400" y="135" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="14" fill="#FFFFFF">Your Data</text>
                  <text x="400" y="155" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#879B83">(The Asset)</text>

                  <!-- Top Left: Advertisers -->
                  <rect x="50" y="30" width="180" height="60" rx="8" fill="#F4F8F2" stroke="#879B83" stroke-width="2" />
                  <text x="140" y="55" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="12" fill="#4F6A4A">Advertisers</text>
                  <text x="140" y="75" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#777D77">Want: Buying habits.</text>
                  <path d="M 230 60 L 340 120" stroke="#E7E4DC" stroke-width="2" marker-end="url(#arrow)" />

                  <!-- Bottom Left: Hackers -->
                  <rect x="50" y="190" width="180" height="60" rx="8" fill="#FBF5F2" stroke="#9C5A43" stroke-width="2" />
                  <text x="140" y="215" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="12" fill="#9C5A43">Hackers</text>
                  <text x="140" y="235" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#777D77">Want: Passwords, Money.</text>
                  <path d="M 230 220 L 340 160" stroke="#E7E4DC" stroke-width="2" marker-end="url(#arrow)" />

                  <!-- Top Right: Employers -->
                  <rect x="570" y="30" width="180" height="60" rx="8" fill="#EEF3EC" stroke="#5D7159" stroke-width="2" />
                  <text x="660" y="55" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="12" fill="#3A4F37">Employers</text>
                  <text x="660" y="75" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#777D77">Want: Your reputation.</text>
                  <path d="M 570 60 L 460 120" stroke="#E7E4DC" stroke-width="2" marker-end="url(#arrow)" />

                  <!-- Bottom Right: Stalkers -->
                  <rect x="570" y="190" width="180" height="60" rx="8" fill="#FFFFFF" stroke="#E7E4DC" stroke-width="2" />
                  <text x="660" y="215" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="12" fill="#252B29">Stalkers</text>
                  <text x="660" y="235" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#777D77">Want: Your location.</text>
                  <path d="M 570 220 L 460 160" stroke="#E7E4DC" stroke-width="2" marker-end="url(#arrow)" />
                </svg>
              </div>

              <h3>2. Building Your Privacy Fortress</h3>
              <p>Just like a castle, your digital life needs layers of defense. If one wall is breached, the inner walls still protect you.</p>

              <h4>The Privacy Fortress:</h4>
              <div style="background: var(--bg-canvas); padding: 20px; border-radius: 12px; border: 1px solid var(--border); margin-bottom: 20px; display: flex; justify-content: center; overflow-x: auto;">
                <svg viewBox="0 0 800 300" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <!-- Layer 1 -->
                  <rect x="50" y="20" width="700" height="260" rx="20" fill="#FBF5F2" stroke="#EDD9D1" stroke-width="3" />
                  <text x="400" y="50" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="14" fill="#9C5A43">Layer 1: The Moat (Antivirus & Firewalls)</text>

                  <!-- Layer 2 -->
                  <rect x="100" y="70" width="600" height="190" rx="15" fill="#FFFFFF" stroke="#E7E4DC" stroke-width="3" />
                  <text x="400" y="100" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="14" fill="#252B29">Layer 2: The Gate (Passwords & MFA)</text>

                  <!-- Layer 3 -->
                  <rect x="150" y="120" width="500" height="120" rx="10" fill="#F4F8F2" stroke="#D8E3D4" stroke-width="3" />
                  <text x="400" y="150" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="14" fill="#4F6A4A">Layer 3: The Spyglass (VPN & Tracker Blockers)</text>

                  <!-- Core -->
                  <rect x="250" y="180" width="300" height="40" rx="20" fill="#252B29" />
                  <text x="400" y="205" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="14" fill="#FFFFFF">Layer 4: The Vault (Encrypted Data)</text>
                </svg>
              </div>

              <h3>3. Advanced Privacy Techniques</h3>
              <ul>
                <li><strong>Data Minimization:</strong> If a website asks for your phone number and it's not required, leave it blank. The best way to protect data is to never give it away in the first place.</li>
                <li><strong>Compartmentalization:</strong> Use different email addresses for different parts of your life. One for banking, one for social media, one for spam signups. This prevents one breach from exposing your entire identity.</li>
                <li><strong>End-to-End Encryption (E2EE):</strong> Use messaging apps like Signal or WhatsApp where only you and the receiver can read the messages. Not even the company can read them.</li>
              </ul>

              <div class="callout callout--info mt-5">
                <i data-lucide="shield-check"></i>
                <div><strong>Final Thought:</strong> Privacy is not about having something to hide; it is about having control over your own life. By implementing these layers, you become a hard target, and hackers will move on to easier prey.</div>
              </div>
            `,
            keyTerms: ['Threat Model', 'Data Minimization', 'Compartmentalization', 'End-to-End Encryption'],
            summary: 'A threat model helps you identify what you are protecting and from whom. Build layered defenses (antivirus, MFA, VPN, encryption) and practice data minimization to stay safe.',
            videos: [
              { title: "What is a Threat Model? (EFF)", url: "https://www.youtube.com/embed/Z6h1p7y1zQ8" },
              { title: "Privacy Best Practices", url: "https://www.youtube.com/embed/5J0sZ1G_w3Q" }
            ],
            knowledgeCheck: [
              { question: "What are the three questions of a Threat Model?", answer: "1. What do I want to protect? 2. Who do I want to protect it from? 3. What happens if they succeed?" },
              { question: "What is Data Minimization?", answer: "The practice of only sharing the absolute minimum amount of data required." },
              { question: "Why is compartmentalization useful?", answer: "It limits the damage of a data breach because one email address doesn't link all your accounts together." }
            ]
          },
                    ,
          {
            id: 'priv-c4-l2',
            title: 'Lesson 2: The Ultimate Privacy Audit Checklist',
            readingTime: '18 mins',
            objective: 'Perform a complete, step-by-step audit of your digital life to secure your accounts, devices, and data.',
            content: `
              <p>You have learned the theory of privacy. Now it is time to take action. In this final lesson, we will perform a complete "Privacy Audit." This is a step-by-step checklist that security professionals use to lock down their digital lives. Set aside 30 minutes and follow this guide.</p>
              
              <h3>1. Account & Identity Audit</h3>
              <p>Your email is the master key to your digital life. If a hacker gets into your email, they can reset the password for every other account you own.</p>
              <ul>
                <li><strong>Secure your primary email:</strong> Ensure your main Google/Apple/Microsoft account has a very strong, unique password and <strong>MFA (Multi-Factor Authentication)</strong> enabled.</li>
                <li><strong>Check for breaches:</strong> Go to <em>HaveIBeenPwned.com</em> and enter your email. If it shows up in breaches, change those passwords immediately.</li>
                <li><strong>Delete old accounts:</strong> Use <em>JustDeleteMe.xyz</em> to find and delete accounts from old services you no longer use (like old forums or shopping sites).</li>
              </ul>

              <h3>2. Device & App Audit</h3>
              <p>Your phone and laptop are tracking devices if not configured properly.</p>
              <ul>
                <li><strong>Audit App Permissions:</strong> Go to your phone's settings. Check which apps have access to your Location, Microphone, and Contacts. Revoke access for any app that doesn't absolutely need it (e.g., a game doesn't need your location).</li>
                <li><strong>Turn off ad tracking:</strong> On iPhone, go to Settings > Privacy & Security > Tracking and turn off "Allow Apps to Request to Track." On Android, go to Settings > Google > Ads and delete your advertising ID.</li>
                <li><strong>Check for updates:</strong> Update your OS and all apps. Updates often contain critical security patches.</li>
              </ul>

              <h3>3. Web Browser Audit</h3>
              <p>Your browser is your window to the internet, but it's also a tracking tool.</p>
              <ul>
                <li><strong>Clear cookies:</strong> Clear all third-party cookies from your browser settings.</li>
                <li><strong>Review extensions:</strong> Delete any browser extensions you don't actively use. Extensions can read all the data on the pages you visit.</li>
                <li><strong>Switch to a privacy browser:</strong> Consider using Brave or Firefox instead of Chrome.</li>
              </ul>

              <h4>The Ultimate Privacy Audit Checklist:</h4>
              <div style="background: var(--bg-canvas); padding: 20px; border-radius: 12px; border: 1px solid var(--border); margin-bottom: 20px; display: flex; justify-content: center; overflow-x: auto;">
                <svg viewBox="0 0 800 320" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <rect x="150" y="10" width="500" height="290" rx="12" fill="#FFFFFF" stroke="#E7E4DC" stroke-width="2" />
                  <rect x="150" y="10" width="500" height="50" rx="12" fill="#F4F8F2" />
                  <text x="400" y="40" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="16" fill="#252B29">30-Minute Privacy Audit</text>

                  <!-- Check 1 -->
                  <rect x="180" y="80" width="20" height="20" rx="4" fill="#879B83" />
                  <path d="M 185 90 L 190 95 L 198 85" fill="none" stroke="#FFFFFF" stroke-width="2" />
                  <text x="220" y="95" font-family="sans-serif" font-size="14" fill="#252B29">Primary email secured with MFA</text>

                  <!-- Check 2 -->
                  <rect x="180" y="120" width="20" height="20" rx="4" fill="#879B83" />
                  <path d="M 185 130 L 190 135 L 198 125" fill="none" stroke="#FFFFFF" stroke-width="2" />
                  <text x="220" y="135" font-family="sans-serif" font-size="14" fill="#252B29">Passwords checked on HaveIBeenPwned</text>

                  <!-- Check 3 -->
                  <rect x="180" y="160" width="20" height="20" rx="4" fill="#879B83" />
                  <path d="M 185 170 L 190 175 L 198 165" fill="none" stroke="#FFFFFF" stroke-width="2" />
                  <text x="220" y="175" font-family="sans-serif" font-size="14" fill="#252B29">App permissions audited & revoked</text>

                  <!-- Check 4 -->
                  <rect x="180" y="200" width="20" height="20" rx="4" fill="#879B83" />
                  <path d="M 185 210 L 190 215 L 198 205" fill="none" stroke="#FFFFFF" stroke-width="2" />
                  <text x="220" y="215" font-family="sans-serif" font-size="14" fill="#252B29">Ad tracking disabled on phone</text>

                  <!-- Check 5 -->
                  <rect x="180" y="240" width="20" height="20" rx="4" fill="#879B83" />
                  <path d="M 185 250 L 190 255 L 198 245" fill="none" stroke="#FFFFFF" stroke-width="2" />
                  <text x="220" y="255" font-family="sans-serif" font-size="14" fill="#252B29">Third-party cookies cleared</text>
                </svg>
              </div>

              <h3>4. The Final Step: Continuous Monitoring</h3>
              <p>A privacy audit is not something you do once. You should repeat this process every 3 to 6 months, or whenever you buy a new device. Set a reminder on your calendar. Your data is valuable—protect it like you would protect your wallet.</p>
            `,
            keyTerms: ['Privacy Audit', 'HaveIBeenPwned', 'Ad Tracking', 'Browser Extensions'],
            summary: 'Perform a privacy audit by securing your email with MFA, checking for breaches, auditing app permissions, turning off ad tracking, and clearing cookies.',
            videos: [
              { title: "How to Audit Your Privacy", url: "https://www.youtube.com/embed/5J0sZ1G_w3Q" },
              { title: "Secure Your Digital Life", url: "https://www.youtube.com/embed/2B4H6l6G9bQ" }
            ],
            knowledgeCheck: [
              { question: "Why is your primary email the most important account to secure?", answer: "Because if a hacker accesses your email, they can reset the passwords for all your other accounts." },
              { question: "How often should you perform a privacy audit?", answer: "Every 3 to 6 months." }
            ]
          },
        ]
      }
    ]
  },

   // ==========================================
  // MODULE 4: PROMPT ENGINEERING (4 Detailed Chapters)
  // ==========================================
  'prompt-engineering': {
    title: 'Prompt Engineering Lab',
    chapters: [
      {
        chapterTitle: "Chapter 1: Introduction to Prompt Engineering",
        lessons: [
          {
            id: 'prompt-c1-l1',
            title: 'Lesson 1: How AI Reads Your Prompts (Tokens & Probability)',
            readingTime: '20 mins',
            objective: 'Deeply understand the mechanics of Large Language Models: how they tokenize text and predict the next word based on probability.',
            content: `
              <p>When you type a message into ChatGPT, it feels like you are talking to a person who understands you. But under the hood, there is no "understanding." There is only math. To master prompt engineering, you must understand exactly how AI reads your words.</p>
              
              <h3>1. The Prediction Engine</h3>
              <p>AI models (LLMs) are essentially highly advanced <strong>Autocomplete engines</strong>. Their only job is to predict the most likely next word in a sequence. When you give it a prompt, it calculates the mathematical probability of the next word, then the next, and so on.</p>
              
              <h4>The Probability Field:</h4>
              <p>If you type "The capital of France is...", the AI doesn't look up a database. It calculates probabilities based on its training data.</p>

              <div style="background: var(--bg-surface); padding: 20px; border-radius: 12px; border: 1px solid var(--border); margin-bottom: 20px; display: flex; justify-content: center; overflow-x: auto;">
                <svg viewBox="0 0 800 200" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <!-- Input -->
                  <rect x="50" y="70" width="200" height="60" rx="8" fill="#F4F8F2" stroke="#4F6A4A" stroke-width="2" />
                  <text x="150" y="95" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#4F6A4A">Your Prompt</text>
                  <text x="150" y="115" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#252B29">"The capital of France is"</text>

                  <path d="M 250 100 L 300 100" stroke="#E7E4DC" stroke-width="3" marker-end="url(#arrow)" />

                  <!-- AI Brain -->
                  <rect x="310" y="50" width="150" height="100" rx="50" fill="#252B29" />
                  <text x="385" y="95" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="14" fill="#FFFFFF">AI Model</text>
                  <text x="385" y="115" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#879B83">(Probability)</text>

                  <path d="M 460 100 L 520 100" stroke="#E7E4DC" stroke-width="3" marker-end="url(#arrow)" />

                  <!-- Outputs -->
                  <rect x="530" y="20" width="220" height="40" rx="6" fill="#EEF3EC" stroke="#5D7159" stroke-width="2" />
                  <text x="540" y="45" font-family="sans-serif" font-weight="bold" font-size="13" fill="#3A4F37">Paris (98% probability)</text>

                  <rect x="530" y="80" width="220" height="40" rx="6" fill="#FBF5F2" stroke="#EDD9D1" stroke-width="2" />
                  <text x="540" y="105" font-family="sans-serif" font-size="13" fill="#9C5A43">London (1% probability)</text>

                  <rect x="530" y="140" width="220" height="40" rx="6" fill="#FBF5F2" stroke="#EDD9D1" stroke-width="2" />
                  <text x="540" y="165" font-family="sans-serif" font-size="13" fill="#9C5A43">Berlin (1% probability)</text>
                </svg>
              </div>

              <h3>2. What are Tokens? (The AI's Language)</h3>
              <p>AI doesn't read words or letters. It reads <strong>Tokens</strong>. A token is a chunk of text. In English, 1 token is roughly 4 characters.</p>
              <ul>
                <li>The word "Apple" is 1 token.</li>
                <li>The word "Unbelievable" might be split into 3 tokens: "Un" + "believ" + "able".</li>
                <li>Punctuation and spaces are also tokens.</li>
              </ul>

              <h4>The Tokenization Map:</h4>
              <div style="background: var(--bg-canvas); padding: 20px; border-radius: 12px; border: 1px solid var(--border); margin-bottom: 20px; display: flex; justify-content: center; overflow-x: auto;">
                <svg viewBox="0 0 800 180" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <!-- Human Text -->
                  <text x="400" y="40" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="14" fill="#252B29">Human Text:</text>
                  <text x="400" y="65" text-anchor="middle" font-family="sans-serif" font-size="16" fill="#252B29">"Prompt Engineering is fun!"</text>

                  <path d="M 400 80 L 400 100" stroke="#E7E4DC" stroke-width="3" marker-end="url(#arrow)" />

                  <!-- Tokens -->
                  <text x="400" y="120" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="14" fill="#252B29">AI Tokens:</text>
                  
                  <rect x="50" y="130" width="80" height="35" rx="4" fill="#F4F8F2" stroke="#879B83" stroke-width="2" />
                  <text x="90" y="153" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#252B29">Prompt</text>

                  <rect x="140" y="130" width="100" height="35" rx="4" fill="#F4F8F2" stroke="#879B83" stroke-width="2" />
                  <text x="190" y="153" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#252B29">Engineer</text>

                  <rect x="250" y="130" width="60" height="35" rx="4" fill="#F4F8F2" stroke="#879B83" stroke-width="2" />
                  <text x="280" y="153" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#252B29">ing</text>

                  <rect x="320" y="130" width="60" height="35" rx="4" fill="#F4F8F2" stroke="#879B83" stroke-width="2" />
                  <text x="350" y="153" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#252B29">is</text>

                  <rect x="390" y="130" width="60" height="35" rx="4" fill="#F4F8F2" stroke="#879B83" stroke-width="2" />
                  <text x="420" y="153" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#252B29">fun</text>

                  <rect x="460" y="130" width="40" height="35" rx="4" fill="#F4F8F2" stroke="#879B83" stroke-width="2" />
                  <text x="480" y="153" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#252B29">!</text>
                </svg>
              </div>

              <h3>3. Why This Matters for Prompt Engineering</h3>
              <p>Because AI reads in tokens and predicts probabilities, <strong>vague prompts lead to vague answers.</strong></p>
              <ul>
                <li>If you say "Write about AI," the probability field is massive. The AI could write a history, a code snippet, or a sci-fi story.</li>
                <li>If you say "Write a 200-word beginner-friendly explanation of AI with 3 bullet points," the probability field is narrow. The AI knows exactly what format to follow.</li>
              </ul>

              <h3>4. The Context Window</h3>
              <p>AI models have a <strong>Context Window</strong>. This is the maximum number of tokens they can "remember" at one time (including your prompt and their response). If you exceed the context window, the AI will forget the beginning of the conversation. This is why it's important to keep prompts concise and focused.</p>
            `,
            keyTerms: ['Token', 'Prediction Engine', 'Probability', 'Context Window', 'Autocomplete'],
            summary: 'AI models predict the next word based on probability. They read text in chunks called Tokens. To get good outputs, you must narrow the probability field with specific prompts.',
            videos: [
              { title: "How ChatGPT Works (Computerphile)", url: "https://www.youtube.com/embed/4qGrteTY1EM" },
              { title: "What are Tokens? (OpenAI)", url: "https://www.youtube.com/embed/zjkBMFhNj_g" }
            ],
            knowledgeCheck: [
              { question: "What is a Token in the context of AI?", answer: "A chunk of text (roughly 4 characters) that the AI processes." },
              { question: "Why are vague prompts bad?", answer: "They create a massive probability field, leading to unfocused and unpredictable AI responses." },
              { question: "What is the Context Window?", answer: "The maximum amount of text (tokens) an AI can remember during a single conversation." }
            ]
          },
          {
            id: 'prompt-c1-l2',
            title: 'Lesson 2: The R-C-T-F Framework (Structuring Prompts)',
            readingTime: '22 mins',
            objective: 'Master the R-C-T-F framework to eliminate ambiguity and force the AI to give you exactly what you want.',
            content: `
              <p>If you just tell an AI "Write an essay on Cyber Security," you will get a generic, robotic response. To get professional results, you need to give the AI a blueprint. In prompt engineering, the gold standard blueprint is the <strong>R-C-T-F Framework</strong>.</p>
              
              <h3>1. What is R-C-T-F?</h3>
              <p>R-C-T-F stands for <strong>Role, Context, Task, and Format</strong>. When you include all four elements in your prompt, you eliminate ambiguity. The AI knows exactly who it is, who you are, what you want, and how you want it delivered.</p>

              <h4>The R-C-T-F Blueprint:</h4>
              <div style="background: var(--bg-surface); padding: 20px; border-radius: 12px; border: 1px solid var(--border); margin-bottom: 20px; display: flex; justify-content: center; overflow-x: auto;">
                <svg viewBox="0 0 800 220" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <!-- R -->
                  <rect x="20" y="50" width="170" height="120" rx="8" fill="#F4F8F2" stroke="#879B83" stroke-width="2" />
                  <text x="105" y="80" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="16" fill="#4F6A4A">1. Role</text>
                  <text x="105" y="105" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#252B29">Act as an expert...</text>
                  <text x="105" y="125" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">(Sets the tone and</text>
                  <text x="105" y="140" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">vocabulary of AI)</text>

                  <!-- C -->
                  <rect x="210" y="50" width="170" height="120" rx="8" fill="#EEF3EC" stroke="#5D7159" stroke-width="2" />
                  <text x="295" y="80" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="16" fill="#3A4F37">2. Context</text>
                  <text x="295" y="105" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#252B29">I am a student...</text>
                  <text x="295" y="125" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">(Gives background</text>
                  <text x="295" y="140" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">info to the AI)</text>

                  <!-- T -->
                  <rect x="400" y="50" width="170" height="120" rx="8" fill="#FFFFFF" stroke="#E7E4DC" stroke-width="2" />
                  <text x="485" y="80" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="16" fill="#252B29">3. Task</text>
                  <text x="485" y="105" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#252B29">Explain the CIA triad...</text>
                  <text x="485" y="125" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">(The exact action</text>
                  <text x="485" y="140" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">you want it to do)</text>

                  <!-- F -->
                  <rect x="590" y="50" width="170" height="120" rx="8" fill="#FBF5F2" stroke="#9C5A43" stroke-width="2" />
                  <text x="675" y="80" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="16" fill="#9C5A43">4. Format</text>
                  <text x="675" y="105" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#252B29">Use 3 bullet points...</text>
                  <text x="675" y="125" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">(Tells the AI how to</text>
                  <text x="675" y="140" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">structure the output)</text>
                </svg>
              </div>

              <h3>2. Breaking Down Each Component</h3>
              
              <h4>Role (Who is the AI?)</h4>
              <p>By assigning a role, you activate a specific part of the AI's training data. If you say "Act as a lawyer," the AI will use legal terminology. If you say "Act as a kindergarten teacher," the AI will use simple, friendly language.</p>
              <ul>
                <li><em>Example:</em> "Act as a senior cybersecurity analyst."</li>
              </ul>

              <h4>Context (What is the background?)</h4>
              <p>The AI doesn't know who you are or why you are asking. Context tells the AI how to tailor the answer to your specific needs. It prevents the AI from giving you information you already know, or information that is too advanced.</p>
              <ul>
                <li><em>Example:</em> "I am a college student writing a paper on phishing, and I need a simple explanation."</li>
              </ul>

              <h4>Task (What exactly should it do?)</h4>
              <p>This is the core instruction. It must be a clear, specific verb. Avoid vague tasks like "tell me about." Use precise tasks like "compare," "summarize," "list," or "explain."</p>
              <ul>
                <li><em>Example:</em> "Explain three common phishing techniques."</li>
              </ul>

              <h4>Format (How should it look?)</h4>
              <p>This is the most overlooked part. If you don't specify a format, the AI will default to long, boring paragraphs. You can ask for tables, bullet points, JSON, markdown, or specific word counts.</p>
              <ul>
                <li><em>Example:</em> "Use a bulleted list and keep it under 200 words."</li>
              </ul>

              <h3>3. The Transformation (Bad vs. Good Prompt)</h3>
              <p>Let's see how R-C-T-F transforms a weak prompt into a powerful one.</p>

              <h4>The Prompt Transformation:</h4>
              <div style="background: var(--bg-canvas); padding: 20px; border-radius: 12px; border: 1px solid var(--border); margin-bottom: 20px; display: flex; justify-content: center; overflow-x: auto;">
                <svg viewBox="0 0 800 220" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <!-- Bad Prompt -->
                  <rect x="20" y="50" width="300" height="120" rx="8" fill="#FBF5F2" stroke="#9C5A43" stroke-width="2" />
                  <text x="170" y="80" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="14" fill="#9C5A43">Weak Prompt</text>
                  <text x="170" y="110" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#252B29">"Tell me about phishing."</text>
                  <text x="170" y="140" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">(Vague, no role,</text>
                  <text x="170" y="155" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">no format, generic output.)</text>

                  <path d="M 320 110 L 400 110" stroke="#E7E4DC" stroke-width="3" marker-end="url(#arrow)" />
                  <text x="360" y="100" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">R-C-T-F</text>

                  <!-- Good Prompt -->
                  <rect x="410" y="30" width="370" height="160" rx="8" fill="#F4F8F2" stroke="#4F6A4A" stroke-width="2" />
                  <text x="595" y="55" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="14" fill="#4F6A4A">Strong Prompt</text>
                  <text x="430" y="80" font-family="sans-serif" font-size="11" fill="#252B29"><tspan font-weight="bold">Role:</tspan> Act as a cybersecurity trainer.</text>
                  <text x="430" y="100" font-family="sans-serif" font-size="11" fill="#252B29"><tspan font-weight="bold">Context:</tspan> I am a beginner who knows nothing.</text>
                  <text x="430" y="120" font-family="sans-serif" font-size="11" fill="#252B29"><tspan font-weight="bold">Task:</tspan> Explain 3 common phishing techniques.</text>
                  <text x="430" y="140" font-family="sans-serif" font-size="11" fill="#252B29"><tspan font-weight="bold">Format:</tspan> Use a bulleted list, under 150 words.</text>
                  <text x="430" y="170" font-family="sans-serif" font-size="11" fill="#4F6A4A" font-style="italic">➔ Result: Perfect, tailored answer.</text>
                </svg>
              </div>

              <h3>4. Pro Tips for R-C-T-F</h3>
              <ul>
                <li><strong>Be specific with the Role:</strong> Instead of "Act as a teacher," try "Act as a high school physics teacher."</li>
                <li><strong>Use Constraints:</strong> In the Format section, you can also add constraints like "Do not use technical jargon" or "Explain it like I'm 5."</li>
                <li><strong>Iterate:</strong> If the first output isn't perfect, don't start over. Just say, "That was too long, rewrite it in 2 paragraphs."</li>
              </ul>
            `,
            keyTerms: ['R-C-T-F', 'Role', 'Context', 'Task', 'Format', 'Constraints'],
            summary: 'The R-C-T-F framework (Role, Context, Task, Format) eliminates ambiguity. It forces the AI to adopt the right persona, understand your background, execute the exact task, and deliver it in a usable format.',
            videos: [
              { title: "How to Write Better Prompts", url: "https://www.youtube.com/embed/jC4v5AS4RIM" },
              { title: "The R-C-T-F Framework", url: "https://www.youtube.com/embed/dOxUroR57xs" }
            ],
            knowledgeCheck: [
              { question: "What does the 'C' in R-C-T-F stand for?", answer: "Context." },
              { question: "Why is specifying a format important?", answer: "It ensures the output is structured, readable, and usable (e.g., tables, bullet points, short paragraphs)." },
              { question: "What happens if you leave out the 'Role' in a prompt?", answer: "The AI will adopt a generic, neutral tone instead of an expert persona." }
            ]
          },
        ]
      },
      {
        chapterTitle: "Chapter 2: Prompting Techniques",
        lessons: [
          {
            id: 'prompt-c2-l1',
            title: 'Lesson 1: Zero-Shot, Few-Shot & Chain-of-Thought Prompting',
            readingTime: '22 mins',
            objective: 'Master advanced prompting techniques to handle complex formatting and reasoning tasks.',
            content: `
              <p>While the R-C-T-F framework gives you a solid foundation, professional prompt engineers use advanced techniques to handle highly specific formats and complex logic. In this lesson, we will learn the three most powerful techniques: <strong>Zero-Shot, Few-Shot, and Chain-of-Thought</strong>.</p>
              
              <h3>1. The Prompting Techniques Map</h3>
              <p>Think of these techniques as different tools in a toolbox. You use them depending on how hard the task is.</p>

              <div style="background: var(--bg-surface); padding: 20px; border-radius: 12px; border: 1px solid var(--border); margin-bottom: 20px; display: flex; justify-content: center; overflow-x: auto;">
                <svg viewBox="0 0 800 280" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <!-- Root -->
                  <rect x="300" y="10" width="200" height="50" rx="25" fill="#252B29" />
                  <text x="400" y="40" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="16" fill="#FFFFFF">Prompting</text>
                  
                  <!-- Lines -->
                  <path d="M 400 60 L 400 90" stroke="#E7E4DC" stroke-width="3" />
                  <path d="M 150 90 L 650 90" stroke="#E7E4DC" stroke-width="3" />
                  <path d="M 150 90 L 150 120" stroke="#E7E4DC" stroke-width="3" />
                  <path d="M 400 90 L 400 120" stroke="#E7E4DC" stroke-width="3" />
                  <path d="M 650 90 L 650 120" stroke="#E7E4DC" stroke-width="3" />

                  <!-- Zero-Shot -->
                  <rect x="50" y="120" width="200" height="140" rx="8" fill="#F4F8F2" stroke="#879B83" stroke-width="2" />
                  <text x="150" y="150" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="14" fill="#4F6A4A">Zero-Shot</text>
                  <text x="150" y="175" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#252B29">No examples given.</text>
                  <text x="150" y="195" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">"Translate this to French."</text>
                  <text x="150" y="220" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#4F6A4A" font-weight="bold">Best for simple tasks.</text>

                  <!-- Few-Shot -->
                  <rect x="300" y="120" width="200" height="140" rx="8" fill="#EEF3EC" stroke="#5D7159" stroke-width="2" />
                  <text x="400" y="150" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="14" fill="#3A4F37">Few-Shot</text>
                  <text x="400" y="175" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#252B29">Examples given.</text>
                  <text x="400" y="195" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">"Input: Cat. Output: 4."</text>
                  <text x="400" y="220" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#3A4F37" font-weight="bold">Best for formatting.</text>

                  <!-- CoT -->
                  <rect x="550" y="120" width="200" height="140" rx="8" fill="#FBF5F2" stroke="#9C5A43" stroke-width="2" />
                  <text x="650" y="150" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="14" fill="#9C5A43">Chain-of-Thought</text>
                  <text x="650" y="175" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#252B29">Step-by-step logic.</text>
                  <text x="650" y="195" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">"Think step by step."</text>
                  <text x="650" y="220" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#9C5A43" font-weight="bold">Best for math/reasoning.</text>
                </svg>
              </div>

              <h3>2. Zero-Shot Prompting (No Examples)</h3>
              <p>This is the most basic form of prompting. You give the AI a task without giving it any examples. You rely entirely on the AI's pre-trained knowledge.</p>
              <ul>
                <li><strong>Example:</strong> "Translate the phrase 'Where is the bathroom?' into Spanish."</li>
                <li><strong>When to use:</strong> When the task is very common (translation, summarizing a standard article, writing a simple email).</li>
              </ul>

              <h3>3. Few-Shot Prompting (Give Examples)</h3>
              <p>Sometimes the AI doesn't format things the way you want. In Few-Shot prompting, you provide 2-3 examples of the exact input and output you desire. The AI recognizes the pattern and continues it.</p>
              
              <div style="background: var(--bg-canvas); padding: 15px; border-radius: 8px; font-family: monospace; font-size: 13px; border: 1px solid var(--border); margin-bottom: 20px;">
                <strong>User:</strong> Extract the product name and price from these reviews.<br><br>
                <strong>Review:</strong> "I bought the iPhone 15 for $999. It's great!"<br>
                <strong>Output:</strong> [iPhone 15 | $999]<br><br>
                <strong>Review:</strong> "The Sony headphones cost me 200 dollars, but the sound is amazing."<br>
                <strong>Output:</strong> [Sony headphones | $200]<br><br>
                <strong>Review:</strong> "I got the Samsung TV for 1500 bucks."<br>
                <strong>Output:</strong> <em>(AI will fill this in perfectly based on the pattern)</em>
              </div>

              <h3>4. Chain-of-Thought (CoT) Prompting</h3>
              <p>AI models often make logical or mathematical mistakes because they are trying to predict the next word too quickly, without "thinking." <strong>Chain-of-Thought</strong> prompting forces the AI to show its work.</p>
              <p>By simply adding the phrase <strong>"Let's think step by step,"</strong> you force the AI to generate its reasoning before giving the final answer. This reduces errors by up to 80% in complex math problems.</p>

              <h4>The Chain-of-Thought Flow:</h4>
              <div style="background: var(--bg-surface); padding: 20px; border-radius: 12px; border: 1px solid var(--border); margin-bottom: 20px; display: flex; justify-content: center; overflow-x: auto;">
                <svg viewBox="0 0 800 200" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <!-- Step 1 -->
                  <rect x="20" y="50" width="150" height="80" rx="8" fill="#FFFFFF" stroke="#E7E4DC" stroke-width="2" />
                  <text x="95" y="80" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#252B29">1. The Problem</text>
                  <text x="95" y="100" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">"If I have 5 apples</text>
                  <text x="95" y="115" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">and give 2 away..."</text>

                  <path d="M 170 90 L 210 90" stroke="#E7E4DC" stroke-width="3" marker-end="url(#arrow)" />

                  <!-- Step 2 -->
                  <rect x="220" y="40" width="180" height="100" rx="8" fill="#F4F8F2" stroke="#879B83" stroke-width="2" />
                  <text x="310" y="70" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#4F6A4A">2. CoT Trigger</text>
                  <text x="310" y="90" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">"Let's think step</text>
                  <text x="310" y="105" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">by step."</text>
                  <text x="310" y="125" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#4F6A4A" font-weight="bold">(Forces reasoning)</text>

                  <path d="M 400 90 L 440 90" stroke="#E7E4DC" stroke-width="3" marker-end="url(#arrow)" />

                  <!-- Step 3 -->
                  <rect x="450" y="40" width="160" height="100" rx="8" fill="#FFFFFF" stroke="#E7E4DC" stroke-width="2" />
                  <text x="530" y="65" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#252B29">3. AI Reasoning</text>
                  <text x="530" y="85" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#777D77">"Start: 5 apples.</text>
                  <text x="530" y="100" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#777D77">Give 2 away = -2.</text>
                  <text x="530" y="115" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#777D77">5 - 2 = 3."</text>

                  <path d="M 610 90 L 650 90" stroke="#E7E4DC" stroke-width="3" marker-end="url(#arrow)" />

                  <!-- Step 4 -->
                  <rect x="660" y="50" width="120" height="80" rx="8" fill="#252B29" />
                  <text x="720" y="85" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#FFFFFF">4. Final</text>
                  <text x="720" y="105" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#FFFFFF">Answer: 3</text>
                </svg>
              </div>

              <h3>5. When to Use Which?</h3>
              <ul>
                <li><strong>Zero-Shot:</strong> For everyday questions and simple tasks.</li>
                <li><strong>Few-Shot:</strong> When you need strict formatting (like JSON, CSV, or specific email templates).</li>
                <li><strong>Chain-of-Thought:</strong> For math, logic puzzles, coding, or complex step-by-step instructions.</li>
              </ul>
            `,
            keyTerms: ['Zero-Shot', 'Few-Shot', 'Chain-of-Thought', 'Reasoning', 'Formatting'],
            summary: 'Zero-shot is for simple tasks. Few-shot uses examples to force formatting. Chain-of-Thought uses "think step-by-step" to improve logic and math.',
            videos: [
              { title: "Zero-Shot vs Few-Shot (IBM)", url: "https://www.youtube.com/embed/2y5Jk6qLz3M" },
              { title: "Chain-of-Thought Prompting", url: "https://www.youtube.com/embed/5J0sZ1G_w3Q" }
            ],
            knowledgeCheck: [
              { question: "When should you use Few-Shot prompting?", answer: "When you need the AI to follow a specific format or style by showing it examples." },
              { question: "What phrase triggers Chain-of-Thought reasoning?", answer: "'Let's think step by step'." },
              { question: "Why does Chain-of-Thought reduce errors in math?", answer: "It forces the AI to show its intermediate reasoning steps, preventing it from jumping to a wrong conclusion." }
            ]
          },
          {
            id: 'prompt-c2-l2',
            title: 'Lesson 2: Iteration & Verification (The Golden Rules)',
            readingTime: '22 mins',
            objective: 'Learn how to refine prompts through iteration and how to catch AI hallucinations through strict verification.',
            content: `
              <p>Even with the perfect R-C-T-F prompt and advanced techniques, the first output from an AI is rarely perfect. Prompting is not a one-time command; it is a conversation. Professional prompt engineers use <strong>Iteration</strong> to refine the output and <strong>Verification</strong> to ensure it is factual.</p>
              
              <h3>1. Iterative Refinement (The Feedback Loop)</h3>
              <p>Never accept the first draft. If the AI gives an answer that is too long, too short, or misses the point, you don't start over. You <strong>iterate</strong>. You give the AI feedback on its own output.</p>
              
              <h4>The Iterative Refinement Loop:</h4>
              <div style="background: var(--bg-surface); padding: 20px; border-radius: 12px; border: 1px solid var(--border); margin-bottom: 20px; display: flex; justify-content: center; overflow-x: auto;">
                <svg viewBox="0 0 800 220" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <!-- Step 1 -->
                  <rect x="20" y="50" width="140" height="80" rx="8" fill="#FFFFFF" stroke="#E7E4DC" stroke-width="2" />
                  <text x="90" y="80" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#252B29">1. Initial Prompt</text>
                  <text x="90" y="100" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">"Write an essay</text>
                  <text x="90" y="115" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">on AI."</text>

                  <path d="M 160 90 L 200 90" stroke="#E7E4DC" stroke-width="3" marker-end="url(#arrow)" />

                  <!-- Step 2 -->
                  <rect x="210" y="50" width="140" height="80" rx="8" fill="#FBF5F2" stroke="#9C5A43" stroke-width="2" />
                  <text x="280" y="80" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#9C5A43">2. AI Output</text>
                  <text x="280" y="100" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">A 1000-word,</text>
                  <text x="280" y="115" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">boring essay.</text>

                  <path d="M 350 90 L 390 90" stroke="#E7E4DC" stroke-width="3" marker-end="url(#arrow)" />

                  <!-- Step 3 -->
                  <rect x="400" y="40" width="160" height="100" rx="8" fill="#F4F8F2" stroke="#4F6A4A" stroke-width="2" />
                  <text x="480" y="70" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#4F6A4A">3. Feedback</text>
                  <text x="480" y="90" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">"Make it shorter.</text>
                  <text x="480" y="105" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">Use bullet points.</text>
                  <text x="480" y="120" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">Add 2 examples."</text>

                  <path d="M 560 90 L 600 90" stroke="#E7E4DC" stroke-width="3" marker-end="url(#arrow)" />

                  <!-- Step 4 -->
                  <rect x="610" y="50" width="140" height="80" rx="8" fill="#252B29" />
                  <text x="680" y="80" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#FFFFFF">4. Final Result</text>
                  <text x="680" y="100" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#879B83">Perfectly tailored</text>
                  <text x="680" y="115" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#879B83">and concise.</text>

                  <!-- Loop Arrow -->
                  <path d="M 480 140 C 480 180, 280 180, 280 140" fill="none" stroke="#879B83" stroke-width="2" stroke-dasharray="4 4" marker-end="url(#arrow)" />
                  <text x="380" y="180" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#4F6A4A">Repeat until perfect</text>
                </svg>
              </div>

              <h3>2. How to Iterate Effectively</h3>
              <p>When giving feedback, be specific. Don't just say "make it better." Use these commands:</p>
              <ul>
                <li><strong>For Length:</strong> "Summarize this in 3 sentences." or "Expand on the second paragraph."</li>
                <li><strong>For Tone:</strong> "Rewrite this in a more professional tone." or "Make it sound like a conversation with a friend."</li>
                <li><strong>For Formatting:</strong> "Turn this into a table with 3 columns." or "Use markdown headers."</li>
                <li><strong>For Detail:</strong> "Give me a real-world example for this concept."</li>
              </ul>

              <h3>3. Verification: Catching the AI's Lies</h3>
              <p>The most dangerous part of AI is how confidently it lies. This is called an <strong>AI Hallucination</strong>. Because LLMs are prediction engines, they will invent plausible-sounding facts if they don't know the answer.</p>
              
              <div class="callout callout--warn">
                <i data-lucide="alert-triangle"></i>
                <div><strong>The Golden Rule:</strong> Never submit AI-generated work, code, or research without reading and verifying it first.</div>
              </div>

              <h4>The Verification Pipeline:</h4>
              <div style="background: var(--bg-canvas); padding: 20px; border-radius: 12px; border: 1px solid var(--border); margin-bottom: 20px; display: flex; justify-content: center; overflow-x: auto;">
                <svg viewBox="0 0 800 180" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <!-- Step 1 -->
                  <rect x="20" y="50" width="150" height="80" rx="8" fill="#FFFFFF" stroke="#E7E4DC" stroke-width="2" />
                  <text x="95" y="80" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#252B29">1. AI Output</text>
                  <text x="95" y="100" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">AI gives a stat:</text>
                  <text x="95" y="115" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">"90% of hackers..."</text>

                  <path d="M 170 90 L 210 90" stroke="#E7E4DC" stroke-width="3" marker-end="url(#arrow)" />

                  <!-- Step 2 -->
                  <rect x="220" y="40" width="160" height="100" rx="8" fill="#FBF5F2" stroke="#9C5A43" stroke-width="2" />
                  <text x="300" y="70" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#9C5A43">2. Doubt</text>
                  <text x="300" y="90" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">Ask yourself:</text>
                  <text x="300" y="105" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">"Did it cite a source?</text>
                  <text x="300" y="120" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">Is this too specific?"</text>

                  <path d="M 380 90 L 420 90" stroke="#E7E4DC" stroke-width="3" marker-end="url(#arrow)" />

                  <!-- Step 3 -->
                  <rect x="430" y="40" width="160" height="100" rx="8" fill="#F4F8F2" stroke="#879B83" stroke-width="2" />
                  <text x="510" y="70" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#4F6A4A">3. Fact-Check</text>
                  <text x="510" y="90" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">Google the claim.</text>
                  <text x="510" y="105" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">Look for reputable</text>
                  <text x="510" y="120" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">sources (BBC, Reuters).</text>

                  <path d="M 590 90 L 630 90" stroke="#E7E4DC" stroke-width="3" marker-end="url(#arrow)" />

                  <!-- Step 4 -->
                  <rect x="640" y="40" width="140" height="100" rx="8" fill="#252B29" />
                  <text x="710" y="75" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#FFFFFF">4. Truth</text>
                  <text x="710" y="95" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#879B83">If verified, use it.</text>
                  <text x="710" y="110" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#879B83">If hallucinated,</text>
                  <text x="710" y="125" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#879B83">correct it.</text>
                </svg>
              </div>

              <h3>4. What to Verify</h3>
              <ul>
                <li><strong>Statistics & Numbers:</strong> AI is terrible at math and often invents statistics.</li>
                <li><strong>Citations:</strong> AI will invent fake books, papers, and URLs. Always click the link.</li>
                <li><strong>Code:</strong> AI-generated code often has security bugs or syntax errors. Always run it in a test environment.</li>
              </ul>
            `,
            keyTerms: ['Iteration', 'Refinement', 'Verification', 'Hallucination', 'Fact-Checking'],
            summary: 'Prompting is an iterative process—give feedback to refine the output. Always verify AI outputs (especially stats and citations) because AI confidently hallucinates false information.',
            videos: [
              { title: "Iterative Prompting", url: "https://www.youtube.com/embed/jC4v5AS4RIM" },
              { title: "Verifying AI Output", url: "https://www.youtube.com/embed/1SbCk0y2w0M" }
            ],
            knowledgeCheck: [
              { question: "What is iterative prompting?", answer: "Refining and tweaking your prompt based on the AI's previous output to get a better result." },
              { question: "Why must you verify AI output?", answer: "Because AI can hallucinate (confidently generate false information like fake stats or citations)." },
              { question: "What is the Golden Rule of using AI?", answer: "Never submit AI-generated work without reading and verifying it first." }
            ]
          },
        ]
      },
      {
        chapterTitle: "Chapter 3: Advanced Prompt Engineering",
        lessons: [
          {
            id: 'prompt-c3-l1',
            title: 'Lesson 1: Practical Applications (Coding & Research)',
            readingTime: '20 mins',
            objective: 'Learn how to use AI as an expert coding assistant and a personal study tutor without relying on it to do the work for you.',
            content: `
              <p>AI is not just a tool for writing essays. When used correctly, it can act as a senior software engineer, a data analyst, and a personal tutor. In this lesson, we will learn how to apply prompt engineering to real-world tasks.</p>
              
              <h3>1. AI for Coding: The Copilot Model</h3>
              <p>Many students ask AI to "write a code for a calculator." The AI will give you the code, but you won't learn anything, and the code might have bugs. The professional approach is to use AI as a <strong>Copilot</strong>.</p>
              
              <h4>The AI Coding Copilot Map:</h4>
              <div style="background: var(--bg-surface); padding: 20px; border-radius: 12px; border: 1px solid var(--border); margin-bottom: 20px; display: flex; justify-content: center; overflow-x: auto;">
                <svg viewBox="0 0 800 220" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <!-- Step 1 -->
                  <rect x="20" y="60" width="160" height="80" rx="8" fill="#FFFFFF" stroke="#E7E4DC" stroke-width="2" />
                  <text x="100" y="90" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#252B29">1. Define the Goal</text>
                  <text x="100" y="110" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">Specify language</text>
                  <text x="100" y="125" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">and constraints.</text>

                  <path d="M 180 100 L 220 100" stroke="#E7E4DC" stroke-width="3" marker-end="url(#arrow)" />

                  <!-- Step 2 -->
                  <rect x="230" y="50" width="160" height="100" rx="8" fill="#F4F8F2" stroke="#879B83" stroke-width="2" />
                  <text x="310" y="80" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#4F6A4A">2. Generate</text>
                  <text x="310" y="100" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">AI writes the</text>
                  <text x="310" y="115" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">initial code.</text>
                  <text x="310" y="135" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#4F6A4A" font-weight="bold">(Copilot)</text>

                  <path d="M 390 100 L 430 100" stroke="#E7E4DC" stroke-width="3" marker-end="url(#arrow)" />

                  <!-- Step 3 -->
                  <rect x="440" y="40" width="160" height="120" rx="8" fill="#FBF5F2" stroke="#9C5A43" stroke-width="2" />
                  <text x="520" y="70" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#9C5A43">3. Test & Debug</text>
                  <text x="520" y="90" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">Run the code.</text>
                  <text x="520" y="105" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">If it fails, give AI</text>
                  <text x="520" y="120" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">the error message.</text>
                  <text x="520" y="140" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#9C5A43" font-weight="bold">(Human Judgment)</text>

                  <path d="M 600 100 L 640 100" stroke="#E7E4DC" stroke-width="3" marker-end="url(#arrow)" />

                  <!-- Step 4 -->
                  <rect x="650" y="50" width="130" height="100" rx="8" fill="#252B29" />
                  <text x="715" y="85" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#FFFFFF">4. Refactor</text>
                  <text x="715" y="105" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#879B83">Optimize the</text>
                  <text x="715" y="120" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#879B83">final code.</text>
                </svg>
              </div>
              
              <p><strong>Pro Tip:</strong> Always specify the language, the environment (like Python 3.10), and error handling in your prompt. Example: "Act as a senior Python developer. Write a function to calculate the Fibonacci sequence. Handle negative inputs gracefully. Add docstrings."</p>

              <h3>2. AI for Research & Study: The Feynman Technique</h3>
              <p>Do not use AI to write your essays. Use it to understand complex topics. The <strong>Feynman Technique</strong> is a learning method where you explain a concept in simple terms. AI is the perfect student for you to teach.</p>

              <h4>The Feynman Study Loop:</h4>
              <div style="background: var(--bg-canvas); padding: 20px; border-radius: 12px; border: 1px solid var(--border); margin-bottom: 20px; display: flex; justify-content: center; overflow-x: auto;">
                <svg viewBox="0 0 800 200" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <!-- Step 1 -->
                  <rect x="20" y="60" width="160" height="80" rx="8" fill="#FFFFFF" stroke="#E7E4DC" stroke-width="2" />
                  <text x="100" y="90" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#252B29">1. The Concept</text>
                  <text x="100" y="110" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">Choose a hard topic</text>
                  <text x="100" y="125" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">(e.g., Neural Networks).</text>

                  <path d="M 180 100 L 220 100" stroke="#E7E4DC" stroke-width="3" marker-end="url(#arrow)" />

                  <!-- Step 2 -->
                  <rect x="230" y="50" width="160" height="100" rx="8" fill="#F4F8F2" stroke="#879B83" stroke-width="2" />
                  <text x="310" y="80" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#4F6A4A">2. Simplify</text>
                  <text x="310" y="100" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">"Explain this to me</text>
                  <text x="310" y="115" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">like I'm 12 years old."</text>
                  <text x="310" y="135" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#4F6A4A" font-weight="bold">(Feynman Technique)</text>

                  <path d="M 390 100 L 430 100" stroke="#E7E4DC" stroke-width="3" marker-end="url(#arrow)" />

                  <!-- Step 3 -->
                  <rect x="440" y="40" width="160" height="120" rx="8" fill="#FBF5F2" stroke="#9C5A43" stroke-width="2" />
                  <text x="520" y="70" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#9C5A43">3. Active Recall</text>
                  <text x="520" y="90" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">"Now quiz me on</text>
                  <text x="520" y="105" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">what you just taught</text>
                  <text x="520" y="120" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">me. 5 questions."</text>
                  <text x="520" y="140" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#9C5A43" font-weight="bold">(Active Recall)</text>

                  <path d="M 600 100 L 640 100" stroke="#E7E4DC" stroke-width="3" marker-end="url(#arrow)" />

                  <!-- Step 4 -->
                  <rect x="650" y="50" width="130" height="100" rx="8" fill="#252B29" />
                  <text x="715" y="85" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#FFFFFF">4. Mastery</text>
                  <text x="715" y="105" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#879B83">You understand</text>
                  <text x="715" y="120" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#879B83">the concept deeply.</text>
                </svg>
              </div>

              <h3>3. The Danger of Over-Reliance</h3>
              <p>If you use AI to do your homework, you are cheating yourself out of an education. Use AI as a tutor, not as a ghostwriter. Always write your own conclusions and do your own analysis.</p>
            `,
            keyTerms: ['Copilot', 'Refactoring', 'Feynman Technique', 'Active Recall', 'Over-Reliance'],
            summary: 'Use AI as a coding copilot by defining constraints and debugging its output. Use AI as a tutor by asking it to simplify concepts (Feynman) and quiz you (Active Recall).',
            videos: [
              { title: "AI for Coding", url: "https://www.youtube.com/embed/1SbCk0y2w0M" },
              { title: "AI for Studying", url: "https://www.youtube.com/embed/6E9G0eY5L7k" }
            ],
            knowledgeCheck: [
              { question: "What should you always specify when prompting for code?", answer: "The programming language, environment, and any constraints (like error handling)." },
              { question: "How can AI help with active recall?", answer: "By generating practice questions and quizzes based on your study material." },
              { question: "Why is using AI to write your essays dangerous?", answer: "It prevents you from learning and can result in fake facts (hallucinations) or academic integrity violations." }
            ]
          },
          {
            id: 'prompt-c3-l2',
            title: 'Lesson 2: AI for Data Analysis & Prompt Chaining',
            readingTime: '22 mins',
            objective: 'Learn how to use AI to analyze data, extract insights, and master the art of Prompt Chaining for complex projects.',
            content: `
              <p>In the previous lesson, we looked at coding and studying. But AI is also incredibly powerful at analyzing data and automating complex workflows. The secret to doing this effectively is a technique called <strong>Prompt Chaining</strong>.</p>
              
              <h3>1. AI for Data Analysis</h3>
              <p>You don't need to be a data scientist to extract insights from data. If you have a CSV file, an Excel sheet, or even a wall of text, AI can help you find patterns. But you must tell it exactly how to process the data.</p>
              
              <h4>The Data Analysis Pipeline:</h4>
              <div style="background: var(--bg-surface); padding: 20px; border-radius: 12px; border: 1px solid var(--border); margin-bottom: 20px; display: flex; justify-content: center; overflow-x: auto;">
                <svg viewBox="0 0 800 220" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <!-- Step 1 -->
                  <rect x="20" y="60" width="160" height="80" rx="8" fill="#FFFFFF" stroke="#E7E4DC" stroke-width="2" />
                  <text x="100" y="90" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#252B29">1. Raw Data</text>
                  <text x="100" y="110" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">Paste your CSV,</text>
                  <text x="100" y="125" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">text, or dataset.</text>

                  <path d="M 180 100 L 220 100" stroke="#E7E4DC" stroke-width="3" marker-end="url(#arrow)" />

                  <!-- Step 2 -->
                  <rect x="230" y="50" width="160" height="100" rx="8" fill="#F4F8F2" stroke="#879B83" stroke-width="2" />
                  <text x="310" y="80" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#4F6A4A">2. The Prompt</text>
                  <text x="310" y="100" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">"Act as a data analyst.</text>
                  <text x="310" y="115" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">Find the average sales</text>
                  <text x="310" y="130" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">per region."</text>

                  <path d="M 390 100 L 430 100" stroke="#E7E4DC" stroke-width="3" marker-end="url(#arrow)" />

                  <!-- Step 3 -->
                  <rect x="440" y="40" width="160" height="120" rx="8" fill="#FBF5F2" stroke="#9C5A43" stroke-width="2" />
                  <text x="520" y="70" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#9C5A43">3. Processing</text>
                  <text x="520" y="90" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">AI analyzes the data,</text>
                  <text x="520" y="105" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">finds patterns, and</text>
                  <text x="520" y="120" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">calculates results.</text>
                  <text x="520" y="140" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#9C5A43" font-weight="bold">(Or writes Python code for you)</text>

                  <path d="M 600 100 L 640 100" stroke="#E7E4DC" stroke-width="3" marker-end="url(#arrow)" />

                  <!-- Step 4 -->
                  <rect x="650" y="50" width="130" height="100" rx="8" fill="#252B29" />
                  <text x="715" y="85" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#FFFFFF">4. Insights</text>
                  <text x="715" y="105" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#879B83">A clean table or</text>
                  <text x="715" y="120" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#879B83">summary of findings.</text>
                </svg>
              </div>
              
              <p><strong>Pro Tip:</strong> If your data is large, don't ask the AI to do the math directly. Ask it to <em>write Python code</em> (using Pandas) to analyze the data. Then, you run that code in your own environment. This is much more accurate.</p>

              <h3>2. The Power of Prompt Chaining</h3>
              <p>What if you want to write a 10-page research paper? If you ask the AI to "Write a 10-page research paper on AI," it will fail. The output will be generic and shallow.</p>
              <p>The solution is <strong>Prompt Chaining</strong>. You break the big task into smaller, interconnected prompts. The output of one prompt becomes the input for the next.</p>

              <h4>The Prompt Chaining Map:</h4>
              <div style="background: var(--bg-canvas); padding: 20px; border-radius: 12px; border: 1px solid var(--border); margin-bottom: 20px; display: flex; justify-content: center; overflow-x: auto;">
                <svg viewBox="0 0 800 200" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <!-- Step 1 -->
                  <rect x="20" y="60" width="160" height="80" rx="8" fill="#FFFFFF" stroke="#E7E4DC" stroke-width="2" />
                  <text x="100" y="90" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#252B29">Prompt 1: Outline</text>
                  <text x="100" y="110" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">"Create an outline</text>
                  <text x="100" y="125" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">for a paper on AI."</text>

                  <path d="M 180 100 L 220 100" stroke="#E7E4DC" stroke-width="3" marker-end="url(#arrow)" />

                  <!-- Step 2 -->
                  <rect x="230" y="50" width="160" height="100" rx="8" fill="#F4F8F2" stroke="#879B83" stroke-width="2" />
                  <text x="310" y="80" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#4F6A4A">Prompt 2: Expand</text>
                  <text x="310" y="100" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">"Take section 1 of</text>
                  <text x="310" y="115" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">the outline and write</text>
                  <text x="310" y="130" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">300 words on it."</text>

                  <path d="M 390 100 L 430 100" stroke="#E7E4DC" stroke-width="3" marker-end="url(#arrow)" />

                  <!-- Step 3 -->
                  <rect x="440" y="40" width="160" height="120" rx="8" fill="#FBF5F2" stroke="#9C5A43" stroke-width="2" />
                  <text x="520" y="70" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#9C5A43">Prompt 3: Critique</text>
                  <text x="520" y="90" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">"Review the 300 words</text>
                  <text x="520" y="105" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">you just wrote. Find</text>
                  <text x="520" y="120" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">3 logical flaws."</text>
                  <text x="520" y="140" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#9C5A43" font-weight="bold">(Self-Correction)</text>

                  <path d="M 600 100 L 640 100" stroke="#E7E4DC" stroke-width="3" marker-end="url(#arrow)" />

                  <!-- Step 4 -->
                  <rect x="650" y="50" width="130" height="100" rx="8" fill="#252B29" />
                  <text x="715" y="85" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#FFFFFF">4. Final Draft</text>
                  <text x="715" y="105" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#879B83">High-quality,</text>
                  <text x="715" y="120" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#879B83">verified output.</text>
                </svg>
              </div>

              <h3>3. Why Prompt Chaining Works</h3>
              <ul>
                <li><strong>Less Hallucination:</strong> The AI is only focusing on a small task at a time, so it is less likely to make mistakes.</li>
                <li><strong>Better Context:</strong> You can feed the AI the output of the previous step, keeping the context fresh in its "Context Window."</li>
                <li><strong>Self-Correction:</strong> You can use a prompt to ask the AI to critique its own work before finalizing it.</li>
              </ul>
            `,
            keyTerms: ['Prompt Chaining', 'Data Analysis', 'Pandas', 'Self-Correction', 'Context Window'],
            summary: 'Use AI for data analysis by asking it to write Python code rather than doing math directly. Use Prompt Chaining to break complex tasks into smaller, accurate steps.',
            videos: [
              { title: "AI for Data Analysis", url: "https://www.youtube.com/embed/6E9G0eY5L7k" },
              { title: "Prompt Chaining Explained", url: "https://www.youtube.com/embed/5J0sZ1G_w3Q" }
            ],
            knowledgeCheck: [
              { question: "What is Prompt Chaining?", answer: "Breaking a large task into smaller prompts, where the output of one becomes the input of the next." },
              { question: "Why is Prompt Chaining better than asking the AI to do everything in one prompt?", answer: "It reduces hallucinations, keeps context fresh, and allows for self-correction." },
              { question: "How should you use AI for large datasets?", answer: "Ask the AI to write Python/Pandas code to analyze the data, rather than asking it to calculate the math directly." }
            ]
          },
        ]
      },
      {
        chapterTitle: "Chapter 4: Practical Applications",
        lessons: [
          {
            id: 'prompt-c4-l1',
            title: 'Lesson 1: Advanced Prompt Techniques (Personas, Temperature & ReAct)',
            readingTime: '22 mins',
            objective: 'Master professional-level prompt engineering techniques like setting AI temperature, using personas, and the ReAct framework.',
            content: `
              <p>By now, you have mastered the basics (R-C-T-F) and intermediate techniques (Few-Shot, CoT). In this final lesson on Prompt Engineering, we will look at how advanced AI engineers control the AI's creativity and force it to solve complex, multi-step problems.</p>
              
              <h3>1. The Persona Technique (Deep Role Prompting)</h3>
              <p>You already know about setting a "Role" (e.g., "Act as a teacher"). But advanced prompt engineering uses <strong>Personas</strong> with specific backgrounds, goals, and constraints.</p>
              <ul>
                <li><strong>Basic Role:</strong> "Act as a chef."</li>
                <li><strong>Persona:</strong> "Act as a Michelin-star Italian chef who specializes in vegan cuisine, is running out of ingredients, and needs to create a 3-course meal using only tomatoes, basil, and pasta."</li>
              </ul>
              <p>The detailed persona forces the AI to narrow its probability field and use a highly specific vocabulary and tone.</p>

              <h3>2. Temperature: Controlling AI Creativity</h3>
              <p>Every AI model has a setting called <strong>Temperature</strong>. It ranges from 0.0 to 1.0. This controls how "creative" or "random" the AI's next-word prediction is.</p>
              
              <h4>The Persona & Temperature Map:</h4>
              <div style="background: var(--bg-surface); padding: 20px; border-radius: 12px; border: 1px solid var(--border); margin-bottom: 20px; display: flex; justify-content: center; overflow-x: auto;">
                <svg viewBox="0 0 800 220" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <!-- Low Temp -->
                  <rect x="50" y="50" width="300" height="120" rx="8" fill="#F4F8F2" stroke="#4F6A4A" stroke-width="2" />
                  <text x="200" y="80" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="16" fill="#4F6A4A">Temperature: 0.0 (Low)</text>
                  <text x="200" y="110" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#252B29">Highly deterministic.</text>
                  <text x="200" y="130" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#252B29">Picks the most likely next word.</text>
                  <text x="200" y="155" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#777D77">Use for: Coding, Math, Facts</text>

                  <!-- High Temp -->
                  <rect x="450" y="50" width="300" height="120" rx="8" fill="#FBF5F2" stroke="#9C5A43" stroke-width="2" />
                  <text x="600" y="80" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="16" fill="#9C5A43">Temperature: 0.8 (High)</text>
                  <text x="600" y="110" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#252B29">Highly creative.</text>
                  <text x="600" y="130" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#252B29">Picks less likely, diverse words.</text>
                  <text x="600" y="155" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#777D77">Use for: Brainstorming, Poetry</text>
                </svg>
              </div>

              <p><em>Note: In ChatGPT's web interface, you can't set the temperature directly, but you can simulate it. Saying "Give me 10 creative, out-of-the-box ideas" simulates a high temperature. Saying "Give me the exact, factual code" simulates a low temperature.</em></p>

              <h3>3. The ReAct Framework (Reason + Act)</h3>
              <p>This is one of the most powerful techniques in AI. If you ask an AI a question about current events, it might hallucinate because its training data is old. The <strong>ReAct</strong> framework forces the AI to combine <em>Reasoning</em> with <em>Acting</em> (using tools).</p>
              <p>If you are using an AI that has internet access (like ChatGPT Plus or Gemini), you can use the ReAct loop.</p>

              <h4>The ReAct Loop:</h4>
              <div style="background: var(--bg-canvas); padding: 20px; border-radius: 12px; border: 1px solid var(--border); margin-bottom: 20px; display: flex; justify-content: center; overflow-x: auto;">
                <svg viewBox="0 0 800 200" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <!-- Step 1 -->
                  <rect x="20" y="60" width="160" height="80" rx="8" fill="#FFFFFF" stroke="#E7E4DC" stroke-width="2" />
                  <text x="100" y="90" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#252B29">1. Reason (Thought)</text>
                  <text x="100" y="110" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">"I need to know the</text>
                  <text x="100" y="125" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">current price of Bitcoin."</text>

                  <path d="M 180 100 L 220 100" stroke="#E7E4DC" stroke-width="3" marker-end="url(#arrow)" />

                  <!-- Step 2 -->
                  <rect x="230" y="50" width="160" height="100" rx="8" fill="#F4F8F2" stroke="#879B83" stroke-width="2" />
                  <text x="310" y="80" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#4F6A4A">2. Act (Tool)</text>
                  <text x="310" y="100" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">"I will use Google</text>
                  <text x="310" y="115" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">Search to find the</text>
                  <text x="310" y="130" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">latest price."</text>

                  <path d="M 390 100 L 430 100" stroke="#E7E4DC" stroke-width="3" marker-end="url(#arrow)" />

                  <!-- Step 3 -->
                  <rect x="440" y="40" width="160" height="120" rx="8" fill="#FBF5F2" stroke="#9C5A43" stroke-width="2" />
                  <text x="520" y="70" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#9C5A43">3. Observe</text>
                  <text x="520" y="90" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">"Google search returns:</text>
                  <text x="520" y="105" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">Bitcoin is $65,000 today."</text>
                  <text x="520" y="125" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#9C5A43" font-weight="bold">(Real-time data)</text>

                  <path d="M 600 100 L 640 100" stroke="#E7E4DC" stroke-width="3" marker-end="url(#arrow)" />

                  <!-- Step 4 -->
                  <rect x="650" y="50" width="130" height="100" rx="8" fill="#252B29" />
                  <text x="715" y="85" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#FFFFFF">4. Answer</text>
                  <text x="715" y="105" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#879B83">"The current price</text>
                  <text x="715" y="120" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#879B83">is $65,000."</text>
                </svg>
              </div>

              <h3>4. How to Prompt for ReAct</h3>
              <p>To force an AI to use this loop, you can use a prompt like this:</p>
              <div style="background: var(--bg-canvas); padding: 15px; border-radius: 8px; font-family: monospace; font-size: 13px; border: 1px solid var(--border); margin-bottom: 20px;">
                "Act as a research assistant. I want to know the latest advancements in quantum computing from 2024. 
                <br><br>
                <strong>Step 1:</strong> Think about what you need to search for. 
                <br>
                <strong>Step 2:</strong> Use your web browsing tool to search. 
                <br>
                <strong>Step 3:</strong> Summarize your findings with citations."
              </div>
              <p>This prevents the AI from relying on its old training data and forces it to verify information in real-time.</p>
            `,
            keyTerms: ['Persona', 'Temperature', 'Deterministic', 'ReAct Framework', 'Web Browsing'],
            summary: 'Use deep Personas to control tone. Temperature controls AI creativity (low for facts, high for brainstorming). The ReAct framework forces AI to Reason, Act (use tools), and Observe real-time data.',
            videos: [
              { title: "Advanced Prompting Techniques", url: "https://www.youtube.com/embed/dOxUroR57xs" },
              { title: "ReAct Framework Explained", url: "https://www.youtube.com/embed/5J0sZ1G_w3Q" }
            ],
            knowledgeCheck: [
              { question: "What does the 'Temperature' setting control in an AI model?", answer: "It controls the creativity/randomness of the output. Low temperature is factual, high temperature is creative." },
              { question: "What is the ReAct framework?", answer: "A technique that forces AI to Reason (think), Act (use a tool like a web browser), and Observe the result before answering." },
              { question: "How do you write a deep Persona prompt?", answer: "By giving the AI a specific background, goal, and constraints (e.g., 'Act as a Michelin-star vegan chef running out of ingredients')." }
            ]
          },
          {
            id: 'prompt-c4-l2',
            title: 'Lesson 2: The Future of Prompting & AI Agents',
            readingTime: '20 mins',
            objective: 'Understand the shift from simple chatbots to autonomous AI Agents and what it means for the future of work.',
            content: `
              <p>We have come a long way from simple "Zero-Shot" prompts. But the AI industry is moving incredibly fast. The next big leap is the shift from <strong>Chatbots</strong> to <strong>AI Agents</strong>. In this lesson, we will explore the future of prompt engineering.</p>
              
              <h3>1. What is an AI Agent?</h3>
              <p>A standard AI (like a basic ChatGPT prompt) is reactive. You ask a question, it gives an answer. An <strong>AI Agent</strong> is proactive. You give it a goal, and it uses tools (like web browsing, coding environments, or APIs) to achieve that goal autonomously.</p>
              
              <p>Instead of saying: <em>"Write a Python script to download a file."</em><br>
              You tell an Agent: <em>"Find the latest sales data from our database, analyze the trends, and create a PowerPoint presentation with charts."</em></p>
              
              <h4>The AI Agent Loop:</h4>
              <div style="background: var(--bg-surface); padding: 20px; border-radius: 12px; border: 1px solid var(--border); margin-bottom: 20px; display: flex; justify-content: center; overflow-x: auto;">
                <svg viewBox="0 0 800 250" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <!-- Center -->
                  <circle cx="400" cy="125" r="50" fill="#252B29" />
                  <text x="400" y="120" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="14" fill="#FFFFFF">AI Agent</text>
                  <text x="400" y="140" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#879B83">(Autonomous)</text>

                  <!-- Loop Nodes -->
                  <!-- Goal -->
                  <rect x="50" y="30" width="160" height="60" rx="8" fill="#F4F8F2" stroke="#879B83" stroke-width="2" />
                  <text x="130" y="55" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="12" fill="#4F6A4A">1. Goal</text>
                  <text x="130" y="75" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#777D77">"Build a report."</text>
                  <path d="M 210 60 L 340 100" stroke="#E7E4DC" stroke-width="2" marker-end="url(#arrow)" />

                  <!-- Planning -->
                  <rect x="590" y="30" width="160" height="60" rx="8" fill="#FBF5F2" stroke="#9C5A43" stroke-width="2" />
                  <text x="670" y="55" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="12" fill="#9C5A43">2. Planning</text>
                  <text x="670" y="75" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#777D77">Breaks into steps.</text>
                  <path d="M 590 60 L 460 100" stroke="#E7E4DC" stroke-width="2" marker-end="url(#arrow)" />

                  <!-- Action -->
                  <rect x="50" y="160" width="160" height="60" rx="8" fill="#EEF3EC" stroke="#5D7159" stroke-width="2" />
                  <text x="130" y="185" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="12" fill="#3A4F37">3. Action</text>
                  <text x="130" y="205" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#777D77">Uses tools (Web, Python).</text>
                  <path d="M 210 190 L 340 150" stroke="#E7E4DC" stroke-width="2" marker-end="url(#arrow)" />

                  <!-- Observation -->
                  <rect x="590" y="160" width="160" height="60" rx="8" fill="#FFFFFF" stroke="#E7E4DC" stroke-width="2" />
                  <text x="670" y="185" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="12" fill="#252B29">4. Observation</text>
                  <text x="670" y="205" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#777D77">Checks if goal is met.</text>
                  <path d="M 590 190 L 460 150" stroke="#E7E4DC" stroke-width="2" marker-end="url(#arrow)" />
                </svg>
              </div>

              <h3>2. The Future of Prompting</h3>
              <p>As AI models get smarter, the way we prompt them is changing. We are moving from "Micro-Prompting" to "Macro-Prompting."</p>

              <h4>The Future of Prompting Timeline:</h4>
              <div style="background: var(--bg-canvas); padding: 20px; border-radius: 12px; border: 1px solid var(--border); margin-bottom: 20px; display: flex; justify-content: center; overflow-x: auto;">
                <svg viewBox="0 0 800 180" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <!-- Timeline Line -->
                  <line x1="50" y1="90" x2="750" y2="90" stroke="#E7E4DC" stroke-width="4" stroke-linecap="round" />

                  <!-- Node 1 -->
                  <circle cx="150" cy="90" r="10" fill="#879B83" />
                  <text x="150" y="60" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#252B29">2022</text>
                  <text x="150" y="120" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">Micro-Prompting</text>
                  <text x="150" y="135" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">"Tell me about AI."</text>

                  <!-- Node 2 -->
                  <circle cx="400" cy="90" r="10" fill="#5D7159" />
                  <text x="400" y="60" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#252B29">2023 - 2024</text>
                  <text x="400" y="120" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">Structured Prompting</text>
                  <text x="400" y="135" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">R-C-T-F, CoT, Few-Shot</text>

                  <!-- Node 3 -->
                  <circle cx="650" cy="90" r="10" fill="#252B29" />
                  <text x="650" y="60" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#252B29">2025+</text>
                  <text x="650" y="120" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#4F6A4A" font-weight="bold">Agentic Prompting</text>
                  <text x="650" y="135" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">Giving goals, AI does the rest.</text>
                </svg>
              </div>

              <h3>3. How to Prepare for the Agentic Future</h3>
              <ul>
                <li><strong>Shift from "How" to "What":</strong> You won't need to tell the AI exactly how to do something (e.g., "click here, type this"). You will just tell it <em>what</em> the end goal is.</li>
                <li><strong>Focus on System Design:</strong> The value will come from designing the overall workflow and connecting different AI agents together.</li>
                <li><strong>Human Oversight:</strong> Even with agents, humans must verify the final output. An agent can go off-track and spend hours executing the wrong task.</li>
              </ul>

              <div class="callout callout--info mt-5">
                <i data-lucide="sparkles"></i>
                <div><strong>Final Thought:</strong> Prompt engineering is not just about writing words; it's about designing thought processes. As AI gets smarter, your prompts will get shorter, but your goals will get bigger.</div>
              </div>
            `,
            keyTerms: ['AI Agent', 'Agentic AI', 'Macro-Prompting', 'Autonomous', 'Human Oversight'],
            summary: 'AI is shifting from reactive chatbots to autonomous AI Agents that can plan, use tools, and execute tasks. Future prompting will focus on giving high-level goals rather than step-by-step instructions.',
            videos: [
              { title: "What are AI Agents? (IBM)", url: "https://www.youtube.com/embed/5J0sZ1G_w3Q" },
              { title: "The Future of Prompting", url: "https://www.youtube.com/embed/1SbCk0y2w0M" }
            ],
            knowledgeCheck: [
              { question: "What is the main difference between a standard AI and an AI Agent?", answer: "A standard AI is reactive (answers a prompt). An AI Agent is proactive (plans, uses tools, and executes tasks to achieve a goal)." },
              { question: "What is Agentic Prompting?", answer: "Giving the AI a high-level goal and letting it figure out the steps to achieve it autonomously." },
              { question: "Why is human oversight still required with AI Agents?", answer: "Because an agent might misinterpret the goal or execute tasks incorrectly, wasting time and resources." }
            ]
          },
        ]
      }
    ]
  },

  // ==========================================
  // MODULE 5: INFORMATION VERIFICATION (4 Detailed Chapters)
  // ==========================================
  'information-verification': {
    title: 'Information Verification',
    chapters: [
      {
        chapterTitle: "Chapter 1: Misinformation  Fake News",
        lessons: [
          {
            id: 'verify-c1-l1',
            title: 'Lesson 1: Misinformation vs Disinformation',
            readingTime: '20 mins',
            objective: 'Deeply understand the different types of false information, why it spreads so fast, and how to categorize it.',
            content: `
              <p>We live in an era of "Information Overload." But not all information is created equal. A significant portion of what you see online is false. However, not all false information is the same. Security experts categorize it based on <strong>intent</strong>.</p>
              
              <h3>1. The Three Types of False Information</h3>
              <p>Understanding the difference is the first step to fighting it.</p>
              
              <h4>The False Information Map:</h4>
              <div style="background: var(--bg-surface); padding: 20px; border-radius: 12px; border: 1px solid var(--border); margin-bottom: 20px; display: flex; justify-content: center; overflow-x: auto;">
                <svg viewBox="0 0 800 280" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <!-- Root -->
                  <rect x="300" y="10" width="200" height="50" rx="25" fill="#252B29" />
                  <text x="400" y="40" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="16" fill="#FFFFFF">FALSE INFO</text>
                  
                  <!-- Lines -->
                  <path d="M 400 60 L 400 90" stroke="#E7E4DC" stroke-width="3" />
                  <path d="M 150 90 L 650 90" stroke="#E7E4DC" stroke-width="3" />
                  <path d="M 150 90 L 150 120" stroke="#E7E4DC" stroke-width="3" />
                  <path d="M 400 90 L 400 120" stroke="#E7E4DC" stroke-width="3" />
                  <path d="M 650 90 L 650 120" stroke="#E7E4DC" stroke-width="3" />

                  <!-- Misinformation -->
                  <rect x="50" y="120" width="200" height="140" rx="8" fill="#F4F8F2" stroke="#879B83" stroke-width="2" />
                  <text x="150" y="150" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#4F6A4A">Misinformation</text>
                  <text x="150" y="175" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#252B29">Accidental.</text>
                  <text x="150" y="195" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">Shared by someone</text>
                  <text x="150" y="210" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">who believes it is true.</text>
                  <text x="150" y="235" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#4F6A4A" font-weight="bold">(No bad intent)</text>

                  <!-- Disinformation -->
                  <rect x="300" y="120" width="200" height="140" rx="8" fill="#FBF5F2" stroke="#9C5A43" stroke-width="2" />
                  <text x="400" y="150" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#9C5A43">Disinformation</text>
                  <text x="400" y="175" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#252B29">Deliberate.</text>
                  <text x="400" y="195" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">Created to deceive,</text>
                  <text x="400" y="210" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">manipulate, or harm.</text>
                  <text x="400" y="235" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#9C5A43" font-weight="bold">(Malicious intent)</text>

                  <!-- Malinformation -->
                  <rect x="550" y="120" width="200" height="140" rx="8" fill="#EEF3EC" stroke="#5D7159" stroke-width="2" />
                  <text x="650" y="150" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#3A4F37">Malinformation</text>
                  <text x="650" y="175" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#252B29">Based on reality.</text>
                  <text x="650" y="195" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">Real information used</text>
                  <text x="650" y="210" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">out of context to harm.</text>
                  <text x="650" y="235" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#3A4F37" font-weight="bold">(Weaponized truth)</text>
                </svg>
              </div>

              <ul>
                <li><strong>Misinformation:</strong> False info shared by accident. Example: Your aunt shares a fake health remedy because she genuinely believes it works and wants to help.</li>
                <li><strong>Disinformation:</strong> False info created on purpose. Example: A foreign government creates a fake news article to influence an election.</li>
                <li><strong>Malinformation:</strong> True info used to hurt someone. Example: Leaking someone's private messages out of context to ruin their reputation.</li>
              </ul>

              <h3>2. Why Does Fake News Spread So Fast?</h3>
              <p>You might wonder, "Why do people believe this stuff?" The answer lies in human psychology. Fake news is designed to hack your brain.</p>
              
              <h4>The Viral Spread Map:</h4>
              <div style="background: var(--bg-canvas); padding: 20px; border-radius: 12px; border: 1px solid var(--border); margin-bottom: 20px; display: flex; justify-content: center; overflow-x: auto;">
                <svg viewBox="0 0 800 200" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <!-- Step 1 -->
                  <rect x="20" y="60" width="160" height="80" rx="8" fill="#FFFFFF" stroke="#E7E4DC" stroke-width="2" />
                  <text x="100" y="90" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#252B29">1. Sensational</text>
                  <text x="100" y="110" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">Fake news uses</text>
                  <text x="100" y="125" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">extreme headlines.</text>

                  <path d="M 180 100 L 220 100" stroke="#E7E4DC" stroke-width="3" marker-end="url(#arrow)" />

                  <!-- Step 2 -->
                  <rect x="230" y="50" width="160" height="100" rx="8" fill="#FBF5F2" stroke="#9C5A43" stroke-width="2" />
                  <text x="310" y="80" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#9C5A43">2. Emotional Hack</text>
                  <text x="310" y="100" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">Triggers anger, fear,</text>
                  <text x="310" y="115" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">or shock.</text>
                  <text x="310" y="135" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#9C5A43" font-weight="bold">(Critical thinking shuts down)</text>

                  <path d="M 390 100 L 430 100" stroke="#E7E4DC" stroke-width="3" marker-end="url(#arrow)" />

                  <!-- Step 3 -->
                  <rect x="440" y="40" width="160" height="120" rx="8" fill="#F4F8F2" stroke="#879B83" stroke-width="2" />
                  <text x="520" y="70" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#4F6A4A">3. Confirmation Bias</text>
                  <text x="520" y="90" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">People share it because</text>
                  <text x="520" y="105" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">it agrees with what</text>
                  <text x="520" y="120" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">they already believe.</text>

                  <path d="M 600 100 L 640 100" stroke="#E7E4DC" stroke-width="3" marker-end="url(#arrow)" />

                  <!-- Step 4 -->
                  <rect x="650" y="50" width="130" height="100" rx="8" fill="#252B29" />
                  <text x="715" y="85" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#FFFFFF">4. Viral</text>
                  <text x="715" y="105" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#879B83">It spreads to</text>
                  <text x="715" y="120" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#879B83">millions in hours.</text>
                </svg>
              </div>

              <h3>3. The Echo Chamber Effect</h3>
              <p>Social media algorithms are designed to show you what you engage with. If you click on sensational fake news, the algorithm shows you more of it. Over time, you get trapped in an <strong>Echo Chamber</strong>—a bubble where everyone agrees with you, and you never see opposing views or facts.</p>

              <h3>4. How to Fight Back</h3>
              <ul>
                <li><strong>Pause before sharing:</strong> If a headline makes you furious, that's a red flag. Don't share it immediately.</li>
                <li><strong>Check the source:</strong> Is it a reputable news site, or a random blog? (We will learn more about this in the next lesson).</li>
                <li><strong>Break your echo chamber:</strong> Follow people with different viewpoints and read news from multiple sources.</li>
              </ul>
            `,
            keyTerms: ['Misinformation', 'Disinformation', 'Malinformation', 'Echo Chamber', 'Confirmation Bias'],
            summary: 'False info is categorized by intent: Misinformation (accidental), Disinformation (deliberate), and Malinformation (weaponized truth). It spreads through emotional manipulation and echo chambers.',
            videos: [
              { title: "How to Spot Fake News", url: "https://www.youtube.com/embed/cSKGa_7XJkg" },
              { title: "Misinformation vs Disinformation", url: "https://www.youtube.com/embed/Z6h1p7y1zQ8" }
            ],
            knowledgeCheck: [
              { question: "What is the key difference between misinformation and disinformation?", answer: "Intent. Disinformation is deliberate; misinformation is accidental." },
              { question: "What is an Echo Chamber?", answer: "A digital environment where a person only encounters information or opinions that reflect and reinforce their own." },
              { question: "Why does fake news often go viral?", answer: "Because it triggers strong emotions (anger, fear) which bypass critical thinking and encourage sharing." }
            ]
          },
          {
            id: 'verify-c1-l2',
            title: 'Lesson 2: The Psychology of Fake News (Why We Fall For It)',
            readingTime: '20 mins',
            objective: 'Understand the cognitive biases that make humans vulnerable to fake news and how to train your brain to resist them.',
            content: `
              <p>You might think, "I am smart. I would never fall for fake news." But the smartest people in the world fall for it. Why? Because fake news doesn't target your intelligence; it targets your psychology. Hackers of information exploit your brain's natural shortcuts to make you believe and share false information.</p>
              
              <h3>1. The Cognitive Biases at Play</h3>
              <p>Our brains are wired to make quick decisions. These mental shortcuts are called <strong>Heuristics</strong>. While they help us survive, they make us vulnerable to manipulation.</p>
              
              <h4>The Cognitive Biases Map:</h4>
              <div style="background: var(--bg-surface); padding: 20px; border-radius: 12px; border: 1px solid var(--border); margin-bottom: 20px; display: flex; justify-content: center; overflow-x: auto;">
                <svg viewBox="0 0 800 280" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <!-- Root -->
                  <rect x="300" y="10" width="200" height="50" rx="25" fill="#252B29" />
                  <text x="400" y="40" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="16" fill="#FFFFFF">Your Brain</text>
                  
                  <!-- Lines -->
                  <path d="M 400 60 L 400 90" stroke="#E7E4DC" stroke-width="3" />
                  <path d="M 150 90 L 650 90" stroke="#E7E4DC" stroke-width="3" />
                  <path d="M 150 90 L 150 120" stroke="#E7E4DC" stroke-width="3" />
                  <path d="M 400 90 L 400 120" stroke="#E7E4DC" stroke-width="3" />
                  <path d="M 650 90 L 650 120" stroke="#E7E4DC" stroke-width="3" />

                  <!-- Confirmation Bias -->
                  <rect x="50" y="120" width="200" height="140" rx="8" fill="#F4F8F2" stroke="#879B83" stroke-width="2" />
                  <text x="150" y="150" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#4F6A4A">Confirmation Bias</text>
                  <text x="150" y="175" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#252B29">We believe what we</text>
                  <text x="150" y="190" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#252B29">already want to be true.</text>
                  <text x="150" y="220" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">(E.g., If you hate a politician,</text>
                  <text x="150" y="235" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">you believe a scandal about them)</text>

                  <!-- Availability Heuristic -->
                  <rect x="300" y="120" width="200" height="140" rx="8" fill="#FBF5F2" stroke="#9C5A43" stroke-width="2" />
                  <text x="400" y="150" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#9C5A43">Availability Bias</text>
                  <text x="400" y="175" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#252B29">We believe something is</text>
                  <text x="400" y="190" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#252B29">true if we see it often.</text>
                  <text x="400" y="220" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">(E.g., If you see the same</text>
                  <text x="400" y="235" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">fake news 5 times, it feels real)</text>

                  <!-- In-Group Bias -->
                  <rect x="550" y="120" width="200" height="140" rx="8" fill="#EEF3EC" stroke="#5D7159" stroke-width="2" />
                  <text x="650" y="150" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#3A4F37">In-Group Bias</text>
                  <text x="650" y="175" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#252B29">We believe information</text>
                  <text x="650" y="190" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#252B29">from our 'tribe'.</text>
                  <text x="650" y="220" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">(E.g., If it's shared by your</text>
                  <text x="650" y="235" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">friend, you trust it blindly)</text>
                </svg>
              </div>

              <ul>
                <li><strong>Confirmation Bias:</strong> Our tendency to search for and interpret information that confirms our existing beliefs. If you already dislike a certain company, you are more likely to believe a fake headline saying they steal data.</li>
                <li><strong>Availability Bias:</strong> We believe something is true if it is easy to recall. Repetition creates truth. If you see a false headline trending on Twitter, it feels true just because it's everywhere.</li>
                <li><strong>In-Group Bias:</strong> We trust people who share our identity. If a fake news post has your college's logo or is shared by your best friend, your guard goes down.</li>
              </ul>

              <h3>2. The Emotion Matrix (How Hackers Exploit You)</h3>
              <p>Fake news creators know that humans are emotional creatures. They design their content to trigger specific emotions that bypass logical thinking.</p>
              
              <h4>The Fake News Emotion Matrix:</h4>
              <div style="background: var(--bg-canvas); padding: 20px; border-radius: 12px; border: 1px solid var(--border); margin-bottom: 20px; display: flex; justify-content: center; overflow-x: auto;">
                <svg viewBox="0 0 800 220" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <!-- Anger -->
                  <rect x="50" y="50" width="200" height="120" rx="8" fill="#FBF5F2" stroke="#9C5A43" stroke-width="2" />
                  <text x="150" y="80" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="14" fill="#9C5A43">Anger / Outrage</text>
                  <text x="150" y="110" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">"Look at what they</text>
                  <text x="150" y="125" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">just did!"</text>
                  <text x="150" y="150" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#9C5A43" font-weight="bold">Outrage spreads fastest.</text>

                  <!-- Fear -->
                  <rect x="300" y="50" width="200" height="120" rx="8" fill="#FBF5F2" stroke="#9C5A43" stroke-width="2" />
                  <text x="400" y="80" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="14" fill="#9C5A43">Fear / Panic</text>
                  <text x="400" y="110" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">"New virus is</text>
                  <text x="400" y="125" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">spreading!"</text>
                  <text x="400" y="150" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#9C5A43" font-weight="bold">Fear makes us act quickly.</text>

                  <!-- Hope -->
                  <rect x="550" y="50" width="200" height="120" rx="8" fill="#F4F8F2" stroke="#879B83" stroke-width="2" />
                  <text x="650" y="80" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="14" fill="#4F6A4A">Hope / Awe</text>
                  <text x="650" y="110" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">"Miracle cure</text>
                  <text x="650" y="125" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">discovered!"</text>
                  <text x="650" y="150" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#4F6A4A" font-weight="bold">Hope makes us share joyfully.</text>
                </svg>
              </div>

              <h3>3. How to Train Your Brain</h3>
              <ul>
                <li><strong>The Pause:</strong> Whenever you feel a strong emotion (anger, fear, extreme joy) from a headline, stop. That is a manipulation tactic.</li>
                <li><strong>Lateral Reading:</strong> Don't just read the article. Open a new tab and Google the claim to see what other reputable sources say.</li>
                <li><strong>Assume the Best in People:</strong> Fake news often tries to convince you that a certain group is evil or plotting against you. Be skeptical of content that demonizes others.</li>
              </ul>
            `,
            keyTerms: ['Cognitive Bias', 'Confirmation Bias', 'Availability Bias', 'Emotional Manipulation', 'Lateral Reading'],
            summary: 'Fake news exploits cognitive biases like confirmation bias and availability bias. It uses strong emotions (anger, fear, hope) to bypass logical thinking. Pause when you feel strong emotions and verify the facts.',
            videos: [
              { title: "Why We Fall for Fake News", url: "https://www.youtube.com/embed/cSKGa_7XJkg" },
              { title: "Cognitive Biases Explained", url: "https://www.youtube.com/embed/Z6h1p7y1zQ8" }
            ],
            knowledgeCheck: [
              { question: "What is Confirmation Bias?", answer: "The tendency to believe information that confirms our existing beliefs." },
              { question: "Why does fake news trigger strong emotions?", answer: "Because strong emotions (anger, fear) bypass our critical thinking and make us more likely to share the content without verifying it." },
              { question: "What is the best defense against emotional manipulation?", answer: "Pausing. When you feel a strong emotional reaction, stop and verify the source before sharing." }
            ]
          },
        ]
      },
      {
        chapterTitle: "Chapter 2: The SIFT Method",
        lessons: [
          {
            id: 'verify-c2-l1',
            title: 'Lesson 1: The SIFT Method (Stop, Investigate, Find, Trace)',
            readingTime: '20 mins',
            objective: 'Learn a practical, 4-step framework used by professional fact-checkers to verify any claim or news article.',
            content: `
              <p>When you see a shocking headline, it is easy to be fooled. But professional fact-checkers use a simple, repeatable framework to verify information quickly. It is called the <strong>SIFT Method</strong>, created by digital literacy expert Mike Caulfield.</p>
              
              <h3>1. What is SIFT?</h3>
              <p>SIFT stands for <strong>Stop, Investigate, Find, and Trace</strong>. It is a 4-step checklist you can run in under 2 minutes before you share anything online.</p>
              
              <h4>The SIFT Framework Map:</h4>
              <div style="background: var(--bg-surface); padding: 20px; border-radius: 12px; border: 1px solid var(--border); margin-bottom: 20px; display: flex; justify-content: center; overflow-x: auto;">
                <svg viewBox="0 0 800 280" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <!-- Root -->
                  <rect x="300" y="10" width="200" height="50" rx="25" fill="#252B29" />
                  <text x="400" y="40" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="16" fill="#FFFFFF">SIFT Method</text>
                  
                  <!-- Lines -->
                  <path d="M 400 60 L 400 90" stroke="#E7E4DC" stroke-width="3" />
                  <path d="M 150 90 L 650 90" stroke="#E7E4DC" stroke-width="3" />
                  <path d="M 150 90 L 150 120" stroke="#E7E4DC" stroke-width="3" />
                  <path d="M 400 90 L 400 120" stroke="#E7E4DC" stroke-width="3" />
                  <path d="M 650 90 L 650 120" stroke="#E7E4DC" stroke-width="3" />

                  <!-- Stop -->
                  <rect x="50" y="120" width="200" height="140" rx="8" fill="#FBF5F2" stroke="#9C5A43" stroke-width="2" />
                  <text x="150" y="150" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="14" fill="#9C5A43">S - STOP</text>
                  <text x="150" y="175" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#252B29">Do not react or share</text>
                  <text x="150" y="190" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#252B29">immediately.</text>
                  <text x="150" y="220" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">Check your emotional</text>
                  <text x="150" y="235" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">response first.</text>

                  <!-- Investigate -->
                  <rect x="300" y="120" width="200" height="140" rx="8" fill="#F4F8F2" stroke="#879B83" stroke-width="2" />
                  <text x="400" y="150" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="14" fill="#4F6A4A">I - INVESTIGATE</text>
                  <text x="400" y="175" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#252B29">Check the source.</text>
                  <text x="400" y="190" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#252B29">Who wrote this?</text>
                  <text x="400" y="220" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">Is it a reputable news</text>
                  <text x="400" y="235" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">site or a random blog?</text>

                  <!-- Find -->
                  <rect x="550" y="120" width="200" height="140" rx="8" fill="#EEF3EC" stroke="#5D7159" stroke-width="2" />
                  <text x="650" y="150" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="14" fill="#3A4F37">F - FIND</text>
                  <text x="650" y="175" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#252B29">Find better coverage.</text>
                  <text x="650" y="190" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#252B29">Are other sites reporting it?</text>
                  <text x="650" y="220" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">If only one obscure site</text>
                  <text x="650" y="235" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">reports it, it is likely fake.</text>
                </svg>
              </div>

              <ul>
                <li><strong>S - STOP:</strong> The most important step. Do not click, do not react, and do not share. Fake news relies on emotional impulse. If a headline makes you furious or panicked, your brain is being hacked. Pause and take a breath.</li>
                <li><strong>I - INVESTIGATE the Source:</strong> Click the "About Us" page on the website. Who is the author? Are they an expert? Does the website have a history of fake news? If there is no author and no contact info, be very suspicious.</li>
                <li><strong>F - FIND Better Coverage:</strong> Look up the claim on Google. Are major news outlets like BBC, Reuters, or The Hindu reporting the same thing? If a massive event happened, every major news site would have an article about it. If only one weird website has the story, it's probably fake.</li>
              </ul>

              <h3>2. The T in SIFT: TRACE (The Reverse Image Search)</h3>
              <p>Often, fake news uses real photos but changes the caption. For example, a photo of a protest in 2015 might be shared as if it happened yesterday.</p>
              
              <h4>The Lateral Reading & Trace Flow:</h4>
              <div style="background: var(--bg-canvas); padding: 20px; border-radius: 12px; border: 1px solid var(--border); margin-bottom: 20px; display: flex; justify-content: center; overflow-x: auto;">
                <svg viewBox="0 0 800 200" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <!-- Step 1 -->
                  <rect x="20" y="60" width="160" height="80" rx="8" fill="#FFFFFF" stroke="#E7E4DC" stroke-width="2" />
                  <text x="100" y="90" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#252B29">1. Suspicious Image</text>
                  <text x="100" y="110" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">A photo with a</text>
                  <text x="100" y="125" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">shocking caption.</text>

                  <path d="M 180 100 L 220 100" stroke="#E7E4DC" stroke-width="3" marker-end="url(#arrow)" />

                  <!-- Step 2 -->
                  <rect x="230" y="50" width="160" height="100" rx="8" fill="#F4F8F2" stroke="#879B83" stroke-width="2" />
                  <text x="310" y="80" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#4F6A4A">2. Save Image</text>
                  <text x="310" y="100" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">Download or copy</text>
                  <text x="310" y="115" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">the image URL.</text>

                  <path d="M 390 100 L 430 100" stroke="#E7E4DC" stroke-width="3" marker-end="url(#arrow)" />

                  <!-- Step 3 -->
                  <rect x="440" y="40" width="160" height="120" rx="8" fill="#FBF5F2" stroke="#9C5A43" stroke-width="2" />
                  <text x="520" y="70" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#9C5A43">3. Reverse Search</text>
                  <text x="520" y="90" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">Upload to Google Lens</text>
                  <text x="520" y="105" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">or TinEye.</text>
                  <text x="520" y="125" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#9C5A43" font-weight="bold">(Find the original)</text>

                  <path d="M 600 100 L 640 100" stroke="#E7E4DC" stroke-width="3" marker-end="url(#arrow)" />

                  <!-- Step 4 -->
                  <rect x="650" y="50" width="130" height="100" rx="8" fill="#252B29" />
                  <text x="715" y="85" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#FFFFFF">4. The Truth</text>
                  <text x="715" y="105" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#879B83">The image is from</text>
                  <text x="715" y="120" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#879B83">2015, not today.</text>
                </svg>
              </div>

              <h3>3. Why SIFT Works</h3>
              <p>SIFT works because it forces you to look <strong>away</strong> from the suspicious article. Instead of reading the article and trying to find flaws, you open new tabs and investigate the source from the outside. This is called <strong>Lateral Reading</strong>. Just like a detective, you don't just look at one piece of evidence; you look at the whole picture.</p>
            `,
            keyTerms: ['SIFT Method', 'Lateral Reading', 'Reverse Image Search', 'Source Verification'],
            summary: 'SIFT is a 4-step fact-checking method: Stop, Investigate the source, Find better coverage, and Trace claims to original context. Use lateral reading and reverse image search to verify.',
            videos: [
              { title: "The SIFT Method (Mike Caulfield)", url: "https://www.youtube.com/embed/Z6h1p7y1zQ8" },
              { title: "How to do a Reverse Image Search", url: "https://www.youtube.com/embed/1Y5gO4w8bYk" }
            ],
            knowledgeCheck: [
              { question: "What does the 'S' in SIFT stand for?", answer: "Stop. Do not react or share immediately." },
              { question: "Why is 'Lateral Reading' important?", answer: "It forces you to leave the suspicious website and check what other reputable sources are saying about the claim." },
              { question: "What tool is used for the 'T' step (Trace)?", answer: "Reverse Image Search (like Google Lens or TinEye)." }
            ]
          },
          {
            id: 'verify-c2-l2',
            title: 'Lesson 2: Source Credibility & Lateral Reading',
            readingTime: '20 mins',
            objective: 'Learn how to evaluate the credibility of a source and master the technique of lateral reading to cross-check facts.',
            content: `
              <p>In the previous lesson, we learned the SIFT method. The "I" in SIFT stands for <strong>Investigate the Source</strong>. But how do you actually investigate a source? How do you know if a website is trustworthy or if it's a propaganda machine?</p>
              
              <h3>1. The Credibility Ladder</h3>
              <p>Not all sources are created equal. Information professionals use a hierarchy of credibility.</p>
              
              <h4>The Source Credibility Ladder:</h4>
              <div style="background: var(--bg-surface); padding: 20px; border-radius: 12px; border: 1px solid var(--border); margin-bottom: 20px; display: flex; justify-content: center; overflow-x: auto;">
                <svg viewBox="0 0 800 300" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <!-- Level 1 -->
                  <rect x="200" y="20" width="400" height="40" rx="8" fill="#F4F8F2" stroke="#4F6A4A" stroke-width="2" />
                  <text x="400" y="45" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#4F6A4A">1. Primary Sources (Highest Trust)</text>
                  <text x="400" y="75" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">Original documents, raw data, court records, eyewitnesses.</text>

                  <!-- Level 2 -->
                  <rect x="150" y="95" width="500" height="40" rx="8" fill="#EEF3EC" stroke="#5D7159" stroke-width="2" />
                  <text x="400" y="120" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#3A4F37">2. Reputable Secondary Sources</text>
                  <text x="400" y="150" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">Major news agencies (Reuters, AP, BBC), peer-reviewed journals.</text>

                  <!-- Level 3 -->
                  <rect x="100" y="170" width="600" height="40" rx="8" fill="#FBF5F2" stroke="#9C5A43" stroke-width="2" />
                  <text x="400" y="195" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#9C5A43">3. Opinion & Commentary (Low Trust)</text>
                  <text x="400" y="225" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">Blogs, op-eds, social media influencers, YouTube commentators.</text>

                  <!-- Level 4 -->
                  <rect x="50" y="245" width="700" height="40" rx="8" fill="#FBF5F2" stroke="#EDD9D1" stroke-width="2" />
                  <text x="400" y="270" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#9C5A43">4. Anonymous / Unverified (Lowest Trust)</text>
                  <text x="400" y="285" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#9C5A43">Anonymous forums (4chan, Reddit threads), unverified screenshots.</text>
                </svg>
              </div>

              <p><strong>Key Takeaway:</strong> Always try to climb up the ladder. If a claim is made in a TikTok video, look for the same claim on Reuters or AP News. If it's not there, be highly skeptical.</p>

              <h3>2. What is Lateral Reading?</h3>
              <p>Most people read an article from top to bottom (Vertical Reading). They try to find logical flaws within the article itself. But fake news is designed to look logical. The best way to fact-check is to leave the website entirely.</p>
              <p><strong>Lateral Reading</strong> means opening multiple tabs and reading about the <em>website itself</em> rather than just reading the article. You ask: "What do other people say about this website?"</p>

              <h4>The Lateral Reading Tabs:</h4>
              <div style="background: var(--bg-canvas); padding: 20px; border-radius: 12px; border: 1px solid var(--border); margin-bottom: 20px; display: flex; justify-content: center; overflow-x: auto;">
                <svg viewBox="0 0 800 250" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <!-- Tab 1 -->
                  <rect x="50" y="20" width="200" height="40" rx="8" fill="#FFFFFF" stroke="#E7E4DC" stroke-width="2" />
                  <text x="150" y="45" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="12" fill="#252B29">Tab 1: The Article</text>
                  
                  <rect x="50" y="70" width="200" height="150" rx="8" fill="#FBF5F2" stroke="#9C5A43" stroke-width="2" />
                  <text x="150" y="100" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#9C5A43">"Shocking news:</text>
                  <text x="150" y="115" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#9C5A43">Aliens found!"</text>
                  <text x="150" y="140" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#777D77">(Looks convincing)</text>

                  <!-- Tab 2 -->
                  <rect x="300" y="20" width="200" height="40" rx="8" fill="#F4F8F2" stroke="#879B83" stroke-width="2" />
                  <text x="400" y="45" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="12" fill="#4F6A4A">Tab 2: Wikipedia</text>
                  
                  <rect x="300" y="70" width="200" height="150" rx="8" fill="#FFFFFF" stroke="#E7E4DC" stroke-width="2" />
                  <text x="400" y="100" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">Who owns the</text>
                  <text x="400" y="115" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">website?</text>
                  <text x="400" y="140" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#9C5A43">"Known satire site."</text>

                  <!-- Tab 3 -->
                  <rect x="550" y="20" width="200" height="40" rx="8" fill="#EEF3EC" stroke="#5D7159" stroke-width="2" />
                  <text x="650" y="45" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="12" fill="#3A4F37">Tab 3: Fact-Checks</text>
                  
                  <rect x="550" y="70" width="200" height="150" rx="8" fill="#FFFFFF" stroke="#E7E4DC" stroke-width="2" />
                  <text x="650" y="100" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">Did Snopes or Reuters</text>
                  <text x="650" y="115" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">report this?</text>
                  <text x="650" y="140" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#9C5A43">"No results found."</text>
                </svg>
              </div>

              <h3>3. How to Do Lateral Reading</h3>
              <ul>
                <li><strong>Step 1: Open a new tab.</strong> (Do not read the article's "About Us" page. It will lie to you.)</li>
                <li><strong>Step 2: Search for the website's name.</strong> Type "Is [website name] reliable?" or "Who owns [website name]?" into Google or Wikipedia.</li>
                <li><strong>Step 3: Find independent reviews.</strong> Look for what fact-checking sites like Snopes, PolitiFact, or Media Bias/Fact Check say about the website.</li>
                <li><strong>Step 4: Check the claim across other sources.</strong> If a massive event happened, it will be on every major news channel. If it's only on one website, it's likely fake.</li>
              </ul>

              <h3>4. Types of Misleading Websites to Watch Out For</h3>
              <ul>
                <li><strong>Satire Sites:</strong> The Onion, The Babylon Bee. They write fake news as a joke, but people often share it as real.</li>
                <li><strong>Clickbait Farms:</strong> Sites that write sensational, fake headlines just to get you to click on their ads.</li>
                <li><strong>Hyper-Partisan Sites:</strong> Sites that disguise extreme political opinions as factual news.</li>
              </ul>
            `,
            keyTerms: ['Source Credibility', 'Lateral Reading', 'Primary Sources', 'Satire', 'Fact-Checking'],
            summary: 'Use the credibility ladder to rank sources. Practice lateral reading by opening new tabs to investigate the website itself, rather than just reading the article.',
            videos: [
              { title: "Source Credibility", url: "https://www.youtube.com/embed/cSKGa_7XJkg" },
              { title: "Lateral Reading Explained", url: "https://www.youtube.com/embed/Z6h1p7y1zQ8" }
            ],
            knowledgeCheck: [
              { question: "What is Lateral Reading?", answer: "Opening multiple tabs to read about the website itself and cross-check its claims, instead of just reading the article vertically." },
              { question: "What is a Primary Source?", answer: "Original documents, raw data, or eyewitness accounts (the highest tier of credibility)." },
              { question: "Why should you be careful with Satire Sites?", answer: "Because they write fake news as a joke, but people often share their articles as if they were real news." }
            ]
          },
        ]
      },
      {
        chapterTitle: "Chapter 3: Deepfakes  AI Content",
        lessons: [
          {
            id: 'verify-c3-l1',
            title: 'Lesson 1: Deepfakes & AI-Generated Content',
            readingTime: '22 mins',
            objective: 'Understand how deepfakes are created, learn the visual and audio artifacts to spot them, and realize why source verification is the ultimate defense.',
            content: `
              <p>For decades, "seeing is believing." If you saw a video of a politician saying something scandalous, you believed it. But in the age of Generative AI, seeing is no longer believing. Welcome to the era of the <strong>Deepfake</strong>.</p>
              
              <h3>1. What is a Deepfake?</h3>
              <p>A <strong>Deepfake</strong> is a video, image, or audio recording that has been digitally manipulated using Artificial Intelligence to make someone appear to say or do something they never actually did. The term comes from "Deep Learning" and "Fake."</p>
              <p>While the technology can be used for harmless fun (like putting your face in a movie), it is increasingly used for scams, political propaganda, and non-consensual pornography.</p>

              <h4>The Deepfake Creation Pipeline:</h4>
              <div style="background: var(--bg-surface); padding: 20px; border-radius: 12px; border: 1px solid var(--border); margin-bottom: 20px; display: flex; justify-content: center; overflow-x: auto;">
                <svg viewBox="0 0 800 200" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <!-- Step 1 -->
                  <rect x="20" y="50" width="150" height="80" rx="8" fill="#FFFFFF" stroke="#E7E4DC" stroke-width="2" />
                  <text x="95" y="80" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#252B29">1. Source Video</text>
                  <text x="95" y="100" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">Target person's</text>
                  <text x="95" y="115" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">face & voice.</text>

                  <path d="M 170 90 L 210 90" stroke="#E7E4DC" stroke-width="3" marker-end="url(#arrow)" />

                  <!-- Step 2 -->
                  <rect x="220" y="40" width="160" height="100" rx="8" fill="#F4F8F2" stroke="#879B83" stroke-width="2" />
                  <text x="300" y="70" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#4F6A4A">2. AI Training</text>
                  <text x="300" y="90" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">AI analyzes facial</text>
                  <text x="300" y="105" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">movements, voice</text>
                  <text x="300" y="120" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">tone, and expressions.</text>

                  <path d="M 380 90 L 420 90" stroke="#E7E4DC" stroke-width="3" marker-end="url(#arrow)" />

                  <!-- Step 3 -->
                  <rect x="430" y="40" width="160" height="100" rx="8" fill="#FBF5F2" stroke="#9C5A43" stroke-width="2" />
                  <text x="510" y="70" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#9C5A43">3. Target Script</text>
                  <text x="510" y="90" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">The attacker supplies</text>
                  <text x="510" y="105" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">the fake audio or</text>
                  <text x="510" y="120" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">script they want.</text>

                  <path d="M 590 90 L 630 90" stroke="#E7E4DC" stroke-width="3" marker-end="url(#arrow)" />

                  <!-- Step 4 -->
                  <rect x="640" y="40" width="140" height="100" rx="8" fill="#252B29" />
                  <text x="710" y="75" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#FFFFFF">4. Deepfake</text>
                  <text x="710" y="95" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#879B83">A highly realistic</text>
                  <text x="710" y="110" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#879B83">but fake video is</text>
                  <text x="710" y="125" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#879B83">generated.</text>
                </svg>
              </div>

              <h3>2. How to Spot a Deepfake (Visual Artifacts)</h3>
              <p>While AI is getting better, it still struggles with certain details. Train your eyes to look for these specific visual glitches (called "artifacts").</p>
              
              <h4>The Deepfake Detection Map:</h4>
              <div style="background: var(--bg-canvas); padding: 20px; border-radius: 12px; border: 1px solid var(--border); margin-bottom: 20px; display: flex; justify-content: center; overflow-x: auto;">
                <svg viewBox="0 0 800 280" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <!-- Center Face -->
                  <circle cx="400" cy="140" r="80" fill="#FFFFFF" stroke="#E7E4DC" stroke-width="2" />
                  <text x="400" y="145" text-anchor="middle" font-family="sans-serif" font-size="40" fill="#E7E4DC">👤</text>

                  <!-- Pointers -->
                  <!-- Eyes -->
                  <path d="M 380 110 L 250 60" stroke="#9C5A43" stroke-width="2" marker-end="url(#arrow)" />
                  <rect x="50" y="30" width="200" height="60" rx="8" fill="#FBF5F2" stroke="#9C5A43" stroke-width="2" />
                  <text x="150" y="55" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="12" fill="#9C5A43">1. The Eyes</text>
                  <text x="150" y="75" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#777D77">Blinking too little or too much.</text>

                  <!-- Teeth -->
                  <path d="M 400 170 L 400 230" stroke="#9C5A43" stroke-width="2" marker-end="url(#arrow)" />
                  <rect x="300" y="235" width="200" height="40" rx="8" fill="#FBF5F2" stroke="#9C5A43" stroke-width="2" />
                  <text x="400" y="260" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#9C5A43">2. Teeth look blurry or merged.</text>

                  <!-- Ears -->
                  <path d="M 470 120 L 550 60" stroke="#9C5A43" stroke-width="2" marker-end="url(#arrow)" />
                  <rect x="560" y="30" width="200" height="60" rx="8" fill="#FBF5F2" stroke="#9C5A43" stroke-width="2" />
                  <text x="660" y="55" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="12" fill="#9C5A43">3. Hair & Ears</text>
                  <text x="660" y="75" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#777D77">Blending issues around edges.</text>

                  <!-- Lighting -->
                  <path d="M 470 170 L 550 230" stroke="#9C5A43" stroke-width="2" marker-end="url(#arrow)" />
                  <rect x="560" y="220" width="200" height="60" rx="8" fill="#FBF5F2" stroke="#9C5A43" stroke-width="2" />
                  <text x="660" y="245" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="12" fill="#9C5A43">4. Lighting & Shadows</text>
                  <text x="660" y="265" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#777D77">Face lighting doesn't match the room.</text>
                </svg>
              </div>

              <ul>
                <li><strong>The Eyes:</strong> Early deepfakes couldn't blink naturally. Modern ones can, but look for unnatural gaze or dead eyes.</li>
                <li><strong>Teeth:</strong> AI struggles to render individual teeth. They often look like a solid white blur or merge together.</li>
                <li><strong>Edges:</strong> Look at the jawline, hair, and ears. Is there a weird blur, a halo, or a sudden sharp edge where the fake face meets the real video?</li>
                <li><strong>Lighting:</strong> If the room is dark but the face is perfectly lit, it's likely fake.</li>
              </ul>

              <h3>3. AI Voice Cloning (Audio Deepfakes)</h3>
              <p>Scammers are now using AI to clone voices. They only need 3 seconds of your voice (from a TikTok video or Instagram story) to clone it. They then call your parents, pretending to be you, and ask for emergency money. 
              <br><br>
              <strong>Defense:</strong> If you get a panicked call from a family member asking for money, hang up and call them back on their known number. Ask a question only they would know.</p>

              <h3>4. The Ultimate Defense: Source Verification</h3>
              <p>Visual checks are helpful, but AI is improving fast. The ultimate defense is always <strong>Source Verification</strong>. If a video of the Prime Minister saying something extreme is only circulating on WhatsApp and not on the official government website or major news channels, it is almost certainly fake.</p>
            `,
            keyTerms: ['Deepfake', 'AI Voice Cloning', 'Artifacts', 'Source Verification', 'Synthetic Media'],
            summary: 'Deepfakes are AI-manipulated videos or audio. Spot them by looking for visual artifacts (eyes, teeth, edges, lighting). However, the ultimate defense is verifying the source.',
            videos: [
              { title: "How to Spot a Deepfake", url: "https://www.youtube.com/embed/1SbCk0y2w0M" },
              { title: "The Danger of Deepfakes", url: "https://www.youtube.com/embed/2ePf9rue1Ao" }
            ],
            knowledgeCheck: [
              { question: "What is a Deepfake?", answer: "AI-manipulated video or audio that makes someone appear to say something they didn't." },
              { question: "Name one visual artifact to look for in a deepfake.", answer: "Blurry teeth, unnatural blinking, or blending issues around the jawline and ears." },
              { question: "What is the best defense against AI voice cloning scams?", answer: "Hang up and call the person back on their verified phone number." }
            ]
          },
          {
            id: 'verify-c3-l2',
            title: 'Lesson 2: AI Text Detection & Academic Integrity',
            readingTime: '20 mins',
            objective: 'Understand how AI-generated text is detected, the risks of plagiarism, and how to use AI ethically in academics.',
            content: `
              <p>Generative AI (like ChatGPT) has made it incredibly easy to generate essays, articles, and code. But this ease comes with a major risk: <strong>Detection and Academic Integrity</strong>. Teachers and publishers are using advanced tools to detect AI-generated content. Understanding how these tools work is crucial.</p>
              
              <h3>1. How AI Detectors Work</h3>
              <p>AI detectors (like Turnitin, GPTZero, and Originality.ai) don't magically "know" if a human wrote something. They look for statistical patterns. AI-generated text is often too perfect, too predictable, and lacks the messy, creative flow of human writing.</p>
              
              <h4>The AI Text Detection Pipeline:</h4>
              <div style="background: var(--bg-surface); padding: 20px; border-radius: 12px; border: 1px solid var(--border); margin-bottom: 20px; display: flex; justify-content: center; overflow-x: auto;">
                <svg viewBox="0 0 800 220" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <!-- Step 1 -->
                  <rect x="20" y="60" width="160" height="80" rx="8" fill="#FFFFFF" stroke="#E7E4DC" stroke-width="2" />
                  <text x="100" y="90" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#252B29">1. The Text</text>
                  <text x="100" y="110" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">A student submits</text>
                  <text x="100" y="125" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">an essay.</text>

                  <path d="M 180 100 L 220 100" stroke="#E7E4DC" stroke-width="3" marker-end="url(#arrow)" />

                  <!-- Step 2 -->
                  <rect x="230" y="50" width="160" height="100" rx="8" fill="#F4F8F2" stroke="#879B83" stroke-width="2" />
                  <text x="310" y="80" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#4F6A4A">2. Perplexity Check</text>
                  <text x="310" y="100" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">Are the words highly</text>
                  <text x="310" y="115" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">predictable?</text>
                  <text x="310" y="135" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#4F6A4A" font-weight="bold">(AI has low perplexity)</text>

                  <path d="M 390 100 L 430 100" stroke="#E7E4DC" stroke-width="3" marker-end="url(#arrow)" />

                  <!-- Step 3 -->
                  <rect x="440" y="40" width="160" height="120" rx="8" fill="#FBF5F2" stroke="#9C5A43" stroke-width="2" />
                  <text x="520" y="70" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#9C5A43">3. Burstiness Check</text>
                  <text x="520" y="90" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">Do sentence lengths</text>
                  <text x="520" y="105" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">vary naturally?</text>
                  <text x="520" y="125" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#9C5A43" font-weight="bold">(AI is very uniform)</text>

                  <path d="M 600 100 L 640 100" stroke="#E7E4DC" stroke-width="3" marker-end="url(#arrow)" />

                  <!-- Step 4 -->
                  <rect x="650" y="50" width="130" height="100" rx="8" fill="#252B29" />
                  <text x="715" y="85" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#FFFFFF">4. Score</text>
                  <text x="715" y="105" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#879B83">98% AI-Generated.</text>
                  <text x="715" y="120" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#879B83">Flagged for review.</text>
                </svg>
              </div>

              <ul>
                <li><strong>Perplexity:</strong> This measures how "surprised" the AI detector is by the next word. Human writing has high perplexity (we use creative, unexpected words). AI writing has low perplexity (it uses the most statistically likely words).</li>
                <li><strong>Burstiness:</strong> Humans write in "bursts." We write a long, complex sentence, followed by a short one. AI writes in a very uniform, consistent rhythm. Detectors look for this lack of variation.</li>
              </ul>

              <h3>2. The Plagiarism & AI Flow</h3>
              <p>Using AI to write your entire essay is considered plagiarism at most universities. But using AI as a research assistant is allowed. How do you draw the line?</p>
              
              <h4>The Academic Integrity Map:</h4>
              <div style="background: var(--bg-canvas); padding: 20px; border-radius: 12px; border: 1px solid var(--border); margin-bottom: 20px; display: flex; justify-content: center; overflow-x: auto;">
                <svg viewBox="0 0 800 220" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <!-- Good Use -->
                  <rect x="50" y="30" width="300" height="160" rx="8" fill="#F4F8F2" stroke="#4F6A4A" stroke-width="2" />
                  <text x="200" y="60" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="14" fill="#4F6A4A">Ethical Use (Allowed)</text>
                  <text x="200" y="90" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#252B29">• Brainstorming ideas</text>
                  <text x="200" y="115" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#252B29">• Summarizing research</text>
                  <text x="200" y="140" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#252B29">• Checking grammar</text>
                  <text x="200" y="165" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#4F6A4A" font-weight="bold">(You write the final words)</text>

                  <!-- Bad Use -->
                  <rect x="450" y="30" width="300" height="160" rx="8" fill="#FBF5F2" stroke="#9C5A43" stroke-width="2" />
                  <text x="600" y="60" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="14" fill="#9C5A43">Plagiarism (Forbidden)</text>
                  <text x="600" y="90" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#252B29">• Generating the whole essay</text>
                  <text x="600" y="115" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#252B29">• Copy-pasting AI text</text>
                  <text x="600" y="140" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#252B29">• Using AI without citation</text>
                  <text x="600" y="165" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#9C5A43" font-weight="bold">(You will get caught)</text>
                </svg>
              </div>

              <h3>3. How to Humanize Your AI-Assisted Writing</h3>
              <p>If you use AI to generate a draft, you MUST heavily edit it to make it your own. Here is how:</p>
              <ul>
                <li><strong>Add Personal Anecdotes:</strong> AI doesn't have life experiences. Add your own stories and examples.</li>
                <li><strong>Change the Structure:</strong> AI writes in very formulaic ways (Intro, Body 1, Body 2, Conclusion). Reorganize the flow to be unique.</li>
                <li><strong>Use Transition Words Sparingly:</strong> AI loves words like "Furthermore," "Moreover," and "In conclusion." Humans rarely use these in every paragraph.</li>
                <li><strong>Check the Facts:</strong> AI hallucinates. Verify every statistic and citation.</li>
              </ul>
            `,
            keyTerms: ['AI Detection', 'Perplexity', 'Burstiness', 'Plagiarism', 'Academic Integrity'],
            summary: 'AI detectors look for low perplexity (predictable words) and low burstiness (uniform sentence lengths). Using AI to write your whole essay is plagiarism. Use it only for brainstorming and editing.',
            videos: [
              { title: "How AI Detectors Work", url: "https://www.youtube.com/embed/1SbCk0y2w0M" },
              { title: "Academic Integrity in the AI Era", url: "https://www.youtube.com/embed/cSKGa_7XJkg" }
            ],
            knowledgeCheck: [
              { question: "What is 'Perplexity' in the context of AI detection?", answer: "It measures how predictable the words are. AI writing has low perplexity because it uses the most statistically likely words." },
              { question: "What is 'Burstiness'?", answer: "The variation in sentence length. Human writing has high burstiness (long and short sentences mixed). AI has low burstiness (very uniform)." },
              { question: "What is the safest way to use AI for an assignment?", answer: "Use it for brainstorming, research summaries, and grammar checks, but write the final content in your own words." }
            ]
          },
        ]
      },
      {
        chapterTitle: "Chapter 4: Fact-Checking Workflow",
        lessons: [
          ,
          {
            id: 'verify-c4-l1',
            title: 'Lesson 1: The Ultimate Fact-Checking Workflow',
            readingTime: '20 mins',
            objective: 'Learn the professional 5-step workflow to verify any viral claim, image, or news story before sharing it.',
            content: `
              <p>We have learned the theory of misinformation and the psychology of why we fall for it. Now, let's build a practical, repeatable workflow. When you see a shocking post, don't just rely on your gut feeling. Follow this 5-step fact-checking pipeline.</p>
              
              <h3>1. The 5-Step Fact-Checking Pipeline</h3>
              <p>This is the exact process used by journalists at Reuters, AP, and Snopes.</p>
              
              <h4>The Fact-Checking Pipeline:</h4>
              <div style="background: var(--bg-surface); padding: 20px; border-radius: 12px; border: 1px solid var(--border); margin-bottom: 20px; display: flex; justify-content: center; overflow-x: auto;">
                <svg viewBox="0 0 800 220" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <!-- Step 1 -->
                  <rect x="20" y="50" width="130" height="80" rx="8" fill="#FBF5F2" stroke="#9C5A43" stroke-width="2" />
                  <text x="85" y="80" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="12" fill="#9C5A43">1. Identify Claim</text>
                  <text x="85" y="100" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#777D77">What is the</text>
                  <text x="85" y="115" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#777D77">exact claim?</text>

                  <path d="M 150 90 L 180 90" stroke="#E7E4DC" stroke-width="2" marker-end="url(#arrow)" />

                  <!-- Step 2 -->
                  <rect x="190" y="50" width="130" height="80" rx="8" fill="#F4F8F2" stroke="#4F6A4A" stroke-width="2" />
                  <text x="255" y="80" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="12" fill="#4F6A4A">2. Check Source</text>
                  <text x="255" y="100" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#777D77">Who posted it</text>
                  <text x="255" y="115" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#777D77">originally?</text>

                  <path d="M 320 90 L 350 90" stroke="#E7E4DC" stroke-width="2" marker-end="url(#arrow)" />

                  <!-- Step 3 -->
                  <rect x="360" y="50" width="130" height="80" rx="8" fill="#EEF3EC" stroke="#5D7159" stroke-width="2" />
                  <text x="425" y="80" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="12" fill="#3A4F37">3. Lateral Read</text>
                  <text x="425" y="100" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#777D77">Are others</text>
                  <text x="425" y="115" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#777D77">reporting it?</text>

                  <path d="M 490 90 L 520 90" stroke="#E7E4DC" stroke-width="2" marker-end="url(#arrow)" />

                  <!-- Step 4 -->
                  <rect x="530" y="50" width="130" height="80" rx="8" fill="#FFFFFF" stroke="#E7E4DC" stroke-width="2" />
                  <text x="595" y="80" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="12" fill="#252B29">4. Verify Media</text>
                  <text x="595" y="100" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#777D77">Reverse image</text>
                  <text x="595" y="115" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#777D77">search.</text>

                  <path d="M 660 90 L 690 90" stroke="#E7E4DC" stroke-width="2" marker-end="url(#arrow)" />

                  <!-- Step 5 -->
                  <rect x="700" y="50" width="80" height="80" rx="8" fill="#252B29" />
                  <text x="740" y="85" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="12" fill="#FFFFFF">5. Decide</text>
                  <text x="740" y="105" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#879B83">Share, wait,</text>
                  <text x="740" y="120" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#879B83">or reject.</text>
                </svg>
              </div>

              <ul>
                <li><strong>Step 1: Identify the exact claim.</strong> Strip away the emotion. What is the core factual statement? Write it down in one sentence. If you can't, it's too vague to verify.</li>
                <li><strong>Step 2: Check the original source.</strong> Not the screenshot, not the retweet. Find the original article or video. Who created it? (Use the SIFT method).</li>
                <li><strong>Step 3: Lateral reading.</strong> Open a new tab. Are reputable news agencies reporting this? If it's a massive story and only one website has it, it's fake.</li>
                <li><strong>Step 4: Verify the media.</strong> If there is a photo or video, use Reverse Image Search (Google Lens, TinEye) to see if it appeared before.</li>
                <li><strong>Step 5: Make a decision.</strong> If verified, share it with a reliable source link. If unverified, don't share it.</li>
              </ul>

              <h3>2. The Evidence Hierarchy</h3>
              <p>Not all proof is created equal. When you are fact-checking, you must know which type of evidence is the strongest.</p>
              
              <h4>The Evidence Hierarchy Map:</h4>
              <div style="background: var(--bg-canvas); padding: 20px; border-radius: 12px; border: 1px solid var(--border); margin-bottom: 20px; display: flex; justify-content: center; overflow-x: auto;">
                <svg viewBox="0 0 800 280" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <!-- Top Level -->
                  <rect x="250" y="20" width="300" height="50" rx="8" fill="#252B29" />
                  <text x="400" y="50" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="14" fill="#FFFFFF">1. Primary Evidence (Strongest)</text>
                  
                  <text x="400" y="90" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">Original documents, raw data, official statements, raw video.</text>

                  <!-- Middle Level -->
                  <rect x="150" y="110" width="500" height="50" rx="8" fill="#879B83" />
                  <text x="400" y="140" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="14" fill="#FFFFFF">2. Secondary Evidence</text>
                  
                  <text x="400" y="180" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#777D77">Reputable news articles (Reuters, AP, BBC) reporting on the primary evidence.</text>

                  <!-- Bottom Level -->
                  <rect x="100" y="200" width="600" height="50" rx="8" fill="#FBF5F2" stroke="#9C5A43" stroke-width="2" />
                  <text x="400" y="230" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="14" fill="#9C5A43">3. Weak Evidence (Weakest)</text>
                  
                  <text x="400" y="270" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#9C5A43">Anonymous screenshots, social media posts, hearsay.</text>
                </svg>
              </div>

              <h3>3. The Golden Rule of Fact-Checking</h3>
              <p><strong>"Extraordinary claims require extraordinary evidence."</strong> If someone claims they saw a UFO, a simple photo is not enough. If someone claims a politician said something crazy, a short video clip is not enough—you need the full context. The more shocking the claim, the stronger the evidence you need to believe it.</p>
            `,
            keyTerms: ['Fact-Checking', 'Evidence Hierarchy', 'Primary Source', 'Extraordinary Claims', 'Verification'],
            summary: 'Follow the 5-step workflow: Identify the claim, Check the source, Lateral read, Verify media, and Decide. Always prefer primary evidence over screenshots or social media posts.',
            videos: [
              { title: "The Fact-Checking Process", url: "https://www.youtube.com/embed/Z6h1p7y1zQ8" },
              { title: "How to Verify Viral News", url: "https://www.youtube.com/embed/cSKGa_7XJkg" }
            ],
            knowledgeCheck: [
              { question: "What is the first step in the fact-checking pipeline?", answer: "Identify the exact claim. Write it down in one sentence." },
              { question: "Why is a screenshot considered weak evidence?", answer: "Because screenshots can be easily faked or taken out of context." },
              { question: "What does 'Extraordinary claims require extraordinary evidence' mean?", answer: "The more shocking a claim is, the stronger the proof you need to believe it." }
            ]
          },
          ,
          {
            id: 'verify-c4-l2',
            title: 'Lesson 2: The Final Verification Checklist',
            readingTime: '18 mins',
            objective: 'Consolidate everything you have learned into a quick, 60-second checklist to stop the spread of misinformation.',
            content: `
              <p>You now have all the tools to verify information. But in the heat of the moment, when you see a shocking post, it is easy to forget them. This final lesson provides a quick, 60-second checklist you can run before you hit "Share."</p>
              
              <h3>1. The 60-Second Verification Checklist</h3>
              <p>Before sharing any news, image, or claim, ask yourself these 6 questions:</p>
              
              <h4>The Ultimate Verification Checklist:</h4>
              <div style="background: var(--bg-canvas); padding: 20px; border-radius: 12px; border: 1px solid var(--border); margin-bottom: 20px; display: flex; justify-content: center; overflow-x: auto;">
                <svg viewBox="0 0 800 320" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <rect x="150" y="10" width="500" height="290" rx="12" fill="#FFFFFF" stroke="#E7E4DC" stroke-width="2" />
                  <rect x="150" y="10" width="500" height="50" rx="12" fill="#F4F8F2" />
                  <text x="400" y="40" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="16" fill="#252B29">60-Second Verification Checklist</text>

                  <!-- Check 1 -->
                  <rect x="180" y="80" width="20" height="20" rx="4" fill="#879B83" />
                  <path d="M 185 90 L 190 95 L 198 85" fill="none" stroke="#FFFFFF" stroke-width="2" />
                  <text x="220" y="95" font-family="sans-serif" font-size="13" fill="#252B29">Did this trigger a strong emotion? (Pause!)</text>

                  <!-- Check 2 -->
                  <rect x="180" y="115" width="20" height="20" rx="4" fill="#879B83" />
                  <path d="M 185 125 L 190 130 L 198 120" fill="none" stroke="#FFFFFF" stroke-width="2" />
                  <text x="220" y="130" font-family="sans-serif" font-size="13" fill="#252B29">Who is the original author/source?</text>

                  <!-- Check 3 -->
                  <rect x="180" y="150" width="20" height="20" rx="4" fill="#879B83" />
                  <path d="M 185 160 L 190 165 L 198 155" fill="none" stroke="#FFFFFF" stroke-width="2" />
                  <text x="220" y="165" font-family="sans-serif" font-size="13" fill="#252B29">Are reputable news sites reporting this?</text>

                  <!-- Check 4 -->
                  <rect x="180" y="185" width="20" height="20" rx="4" fill="#879B83" />
                  <path d="M 185 195 L 190 200 L 198 190" fill="none" stroke="#FFFFFF" stroke-width="2" />
                  <text x="220" y="200" font-family="sans-serif" font-size="13" fill="#252B29">Is the image/video verified with a reverse search?</text>

                  <!-- Check 5 -->
                  <rect x="180" y="220" width="20" height="20" rx="4" fill="#879B83" />
                  <path d="M 185 230 L 190 235 L 198 225" fill="none" stroke="#FFFFFF" stroke-width="2" />
                  <text x="220" y="235" font-family="sans-serif" font-size="13" fill="#252B29">Has the article been fact-checked by Snopes?</text>

                  <!-- Check 6 -->
                  <rect x="180" y="255" width="20" height="20" rx="4" fill="#879B83" />
                  <path d="M 185 265 L 190 270 L 198 260" fill="none" stroke="#FFFFFF" stroke-width="2" />
                  <text x="220" y="270" font-family="sans-serif" font-size="13" fill="#252B29">If I share this, who benefits and who gets hurt?</text>
                </svg>
              </div>

              <h3>2. The Misinformation Defense Shield</h3>
              <p>Think of all the techniques you have learned as layers of a shield protecting you from manipulation.</p>

              <h4>The Misinformation Defense Shield:</h4>
              <div style="background: var(--bg-surface); padding: 20px; border-radius: 12px; border: 1px solid var(--border); margin-bottom: 20px; display: flex; justify-content: center; overflow-x: auto;">
                <svg viewBox="0 0 800 280" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <!-- Layer 1 -->
                  <rect x="50" y="20" width="700" height="240" rx="20" fill="#FBF5F2" stroke="#EDD9D1" stroke-width="3" />
                  <text x="400" y="50" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="14" fill="#9C5A43">Layer 1: Emotional Awareness (Stop before you react)</text>

                  <!-- Layer 2 -->
                  <rect x="100" y="70" width="600" height="170" rx="15" fill="#FFFFFF" stroke="#E7E4DC" stroke-width="3" />
                  <text x="400" y="100" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="14" fill="#252B29">Layer 2: Source Verification (SIFT Method)</text>

                  <!-- Layer 3 -->
                  <rect x="150" y="120" width="500" height="100" rx="10" fill="#F4F8F2" stroke="#D8E3D4" stroke-width="3" />
                  <text x="400" y="150" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="14" fill="#4F6A4A">Layer 3: Lateral Reading (Check other sources)</text>

                  <!-- Core -->
                  <rect x="250" y="170" width="300" height="30" rx="15" fill="#252B29" />
                  <text x="400" y="190" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#FFFFFF">Layer 4: Media Verification (Reverse Search)</text>
                </svg>
              </div>

              <h3>3. Your Responsibility as a Digital Citizen</h3>
              <p>Sharing misinformation is not a victimless crime. It can ruin reputations, cause panic, and even lead to violence. As someone who has completed this course, you now have a responsibility.</p>
              <ul>
                <li><strong>Do not share unverified content.</strong> Silence is better than spreading a lie.</li>
                <li><strong>Correct others gently.</strong> If a friend shares fake news, send them a link to the fact-check and explain politely.</li>
                <li><strong>Report fake accounts.</strong> Use the report button on social media to flag misinformation and bot accounts.</li>
              </ul>

              <div class="callout callout--info mt-5">
                <i data-lucide="shield-check"></i>
                <div><strong>Final Thought:</strong> The internet is a powerful tool, but it is also a weaponized environment. By verifying before you share, you become part of the solution, not the problem.</div>
              </div>
            `,
            keyTerms: ['Verification Checklist', 'Defense Shield', 'Digital Citizen', 'Misinformation', 'Responsibility'],
            summary: 'Use the 60-second checklist before sharing: pause, check the source, lateral read, verify media, and consider the impact. You have a responsibility as a digital citizen to stop the spread of misinformation.',
            videos: [
              { title: "Stop the Spread of Misinformation", url: "https://www.youtube.com/embed/cSKGa_7XJkg" },
              { title: "Be a Responsible Digital Citizen", url: "https://www.youtube.com/embed/Z6h1p7y1zQ8" }
            ],
            knowledgeCheck: [
              { question: "What is the first question on the 60-second checklist?", answer: "Did this trigger a strong emotion? (Pause!)" },
              { question: "Why is it important to consider the impact before sharing?", answer: "Because misinformation can ruin reputations, cause panic, and lead to real-world harm." },
              { question: "What should you do if a friend shares fake news?", answer: "Correct them gently by sending them a link to a fact-check." }
            ]
          }
        ]
      }
    ]
  }
};

// ==========================================
// QUIZ DATA (20 Deep Chapter-wise Quizzes)
// ==========================================
const QuizData = {
  // --- AI LITERACY QUIZZES ---
  'priv-quiz-c1': {
    title: 'Privacy: Chapter 1 Quiz',
    description: 'Test your knowledge on PII and Identity Theft.',
    badge: 'Beginner',
    questions: [
      { q: "What does PII stand for?", options: ["Personal Internet Information", "Personally Identifiable Information", "Private Identity Interface", "Public Information Index"], correct: 1, explanation: "PII is any data that can potentially identify a specific individual." },
      { q: "Which of these is Direct PII?", options: ["IP Address", "Zip Code", "Full Name", "Browser Type"], correct: 2, explanation: "Your full name directly identifies you. IP address and zip code are indirect PII." },
      { q: "Which of these is Indirect PII?", options: ["Social Security Number", "Passport Number", "IP Address", "Fingerprint"], correct: 2, explanation: "An IP address is indirect PII because it can identify you when combined with other data." },
      { q: "What is Identity Theft?", options: ["Stealing a physical ID card", "When someone uses your PII to commit fraud or impersonate you", "Forgetting your password", "Creating a fake username"], correct: 1, explanation: "Identity theft occurs when criminals use your personal data (name, SSN, etc.) to commit fraud." },
      { q: "Why do hackers want PII?", options: ["To help you", "To commit fraud or sell it on the dark web", "To improve their coding skills", "To make the internet faster"], correct: 1, explanation: "PII is highly valuable for identity theft and is sold on the dark web." },
      { q: "What is a 'Credit Freeze'?", options: ["A way to freeze your credit card in ice", "A measure to prevent anyone (including you) from opening new credit in your name", "A type of computer virus", "A way to delete your credit history"], correct: 1, explanation: "A credit freeze prevents identity thieves from opening new loans or credit cards in your name." },
      { q: "Should you share your SSN on social media?", options: ["Yes", "No", "Only with friends", "Only if asked by a verified account"], correct: 1, explanation: "Never share your Social Security Number (or any direct PII) on social media." },
      { q: "What is a Data Broker?", options: ["A company that collects and sells personal data", "A person who fixes computers", "A type of firewall", "A secure password"], correct: 0, explanation: "Data brokers collect massive amounts of data to build profiles they sell to advertisers." },
      { q: "How can you monitor for identity theft?", options: ["Ignore your bank statements", "Regularly check your bank statements and credit reports", "Share your passwords", "Turn off your phone"], correct: 1, explanation: "Regular monitoring helps you spot unauthorized activity early." },
      { q: "What should you do if you suspect your identity has been stolen?", options: ["Do nothing", "Change your passwords and contact your bank immediately", "Wait for the hacker to return your data", "Post about it on social media"], correct: 1, explanation: "Act quickly to minimize damage by changing passwords, freezing accounts, and alerting your bank." }
    ]
  },
  'priv-quiz-c2': {
    title: 'Privacy: Chapter 2 Quiz',
    description: 'Test your knowledge on Digital Footprints, Cookies, and App Permissions.',
    badge: 'Beginner',
    questions: [
      { q: "What is a 'Digital Footprint'?", options: ["The size of your laptop", "The trail of data you leave behind online", "The number of apps you have", "The amount of storage you use"], correct: 1, explanation: "Your digital footprint is the record of your online activity." },
      { q: "What is an Active Digital Footprint?", options: ["Websites tracking your IP", "Data you intentionally share, like posting a photo", "Cookies stored by a website", "The browser you use"], correct: 1, explanation: "Active footprints are the data you choose to share online." },
      { q: "What is a Passive Digital Footprint?", options: ["Photos you post", "Comments you leave", "Data collected about you without you actively doing anything (like cookies)", "Emails you send"], correct: 2, explanation: "Passive footprints are collected automatically, like cookies or location tracking." },
      { q: "Which type of cookie tracks you across different websites?", options: ["First-Party", "Third-Party", "Session Cookies", "Secure Cookies"], correct: 1, explanation: "Third-party cookies track you across multiple websites, which is a major privacy concern." },
      { q: "What is 'Browser Fingerprinting'?", options: ["Taking a photo of your browser", "Collecting information about your browser and device to identify you without cookies", "A type of security bug", "A way to speed up your browser"], correct: 1, explanation: "Fingerprinting gathers details like screen resolution, fonts, and OS to build a unique profile of your device." },
      { q: "Which of these helps protect your privacy?", options: ["Accepting all cookies", "Using privacy-focused browsers like Brave or Firefox", "Posting your location online", "Reusing passwords"], correct: 1, explanation: "Privacy-focused browsers block third-party trackers and cookies by default." },
      { q: "What is the Principle of Least Privilege for App Permissions?", options: ["Grant all permissions", "Grant only the minimum permissions necessary for the app to function", "Never grant any permissions", "Grant permissions to all apps"], correct: 1, explanation: "Only grant permissions that are strictly necessary for the app to function." },
      { q: "Which location setting is the safest for most apps?", options: ["Always", "While Using the App", "Never", "Ask Every Time"], correct: 1, explanation: "Setting location to 'While Using the App' prevents background tracking when you aren't actively using the app." },
      { q: "What is a 'Data Broker'?", options: ["A company that collects and sells personal data", "A person who fixes computers", "A type of firewall", "A secure password"], correct: 0, explanation: "Data brokers collect massive amounts of data to build profiles they sell to advertisers." },
      { q: "Why should you avoid posting your location in real-time?", options: ["Because it drains your battery", "Because it can reveal your daily habits and location to strangers", "Because it is illegal", "Because it slows down your internet"], correct: 1, explanation: "Real-time location sharing can put your physical safety at risk by revealing your habits to strangers." }
    ]
  },
  'priv-quiz-c3': {
    title: 'Privacy: Chapter 3 Quiz',
    description: 'Test your knowledge on GDPR, DPDP, and Privacy Best Practices.',
    badge: 'Intermediate',
    questions: [
      { q: "What is GDPR?", options: ["A type of computer virus", "The General Data Protection Regulation, a strict privacy law in the EU", "A social media app", "A hardware component"], correct: 1, explanation: "GDPR is the European Union's strict privacy and security law." },
      { q: "What does the 'Right to Erasure' mean under GDPR?", options: ["The right to delete your browser history", "The right to request that a company deletes your data", "The right to delete your account", "The right to delete cookies"], correct: 1, explanation: "The Right to Erasure (Right to be Forgotten) allows you to request data deletion." },
      { q: "What is a DSAR?", options: ["Data Subject Access Request", "Digital Security Access Rule", "Data Storage Analysis Report", "Direct System Access Rights"], correct: 0, explanation: "A DSAR is a formal request you send to a company to access, delete, or correct your data." },
      { q: "Which tool can you use to check if your email has been compromised in a breach?", options: ["Google Maps", "HaveIBeenPwned.com", "Netflix", "Spotify"], correct: 1, explanation: "HaveIBeenPwned.com tells you if your email or password has appeared in a known data breach." },
      { q: "Why should you use a VPN on public Wi-Fi?", options: ["To make the internet faster", "To encrypt your connection and hide your IP from hackers on the network", "To access social media", "To save battery"], correct: 1, explanation: "A VPN encrypts your traffic, protecting it from interception on unsecured public networks." },
      { q: "What is a Privacy-Focused Browser?", options: ["A browser that only shows ads", "A browser that blocks trackers and cookies by default (e.g., Brave)", "A browser that costs money", "A browser that is very slow"], correct: 1, explanation: "Privacy-focused browsers like Brave or Firefox block tracking scripts to protect your privacy." },
      { q: "What is the DPDP Act?", options: ["A computer game", "The Digital Personal Data Protection Act in India", "A type of malware", "A social media platform"], correct: 1, explanation: "The DPDP Act is India's privacy law designed to protect personal digital data." },
      { q: "Why is reusing passwords dangerous?", options: ["If one site is breached, hackers can use that password on all your other accounts", "It makes your computer slow", "It is illegal", "It drains your battery"], correct: 0, explanation: "If you reuse passwords, a breach on one site compromises all your accounts." },
      { q: "What is the Golden Rule of free services?", options: ["Free services are always safe", "If the service is free, you are the product (your data is being sold)", "Free services are faster", "Free services don't collect data"], correct: 1, explanation: "If you don't pay for a product, you are the product. Free services often sell your data." },
      { q: "What should you do if you get a data breach alert?", options: ["Ignore it", "Change your password immediately and enable MFA", "Post about it on social media", "Delete your account"], correct: 1, explanation: "Act quickly: change the password on the affected account, change it anywhere you reused it, and enable MFA." }
    ]
  },
  'priv-quiz-c4': {
    title: 'Privacy: Chapter 4 Quiz',
    description: 'Test your knowledge on Threat Modeling and Privacy Audits.',
    badge: 'Advanced',
    questions: [
      { q: "What are the three questions of a Threat Model?", options: ["What, When, Where", "What do I protect, Who from, What happens if they succeed", "Who, What, Why", "How, When, Where"], correct: 1, explanation: "A threat model asks: what do I want to protect, who do I want to protect it from, and how likely is an attack?" },
      { q: "What is Data Minimization?", options: ["Deleting all your files", "Only sharing the absolute minimum amount of data required", "Minimizing the file size of your images", "Using a smaller screen"], correct: 1, explanation: "Data minimization means sharing only what is strictly necessary, so there is less data to leak." },
      { q: "What is Compartmentalization?", options: ["Dividing a hard drive into sections", "Using different email addresses for different parts of your life", "Compressing files", "Encrypting a single file"], correct: 1, explanation: "Compartmentalization limits the damage of a data breach by not linking all your accounts to one identity." },
      { q: "Why is End-to-End Encryption (E2EE) important?", options: ["It makes your messages load faster", "It ensures only you and the receiver can read the messages", "It deletes messages automatically", "It saves your messages to the cloud"], correct: 1, explanation: "E2EE means the messages are encrypted on your device and only decrypted on the receiver's device. Not even the company can read them." },
      { q: "What is the most important account to secure first?", options: ["Your social media", "Your primary email", "Your shopping app", "Your gaming account"], correct: 1, explanation: "Your primary email can be used to reset all your other passwords, so it's the master key to your digital life." },
      { q: "Why should you disable ad tracking on your phone?", options: ["To make apps run faster", "To prevent apps from building a profile of your behavior", "To save battery", "To get more free apps"], correct: 1, explanation: "Disabling ad tracking prevents apps from collecting and sharing your data with advertisers." },
      { q: "What is the first step of a Privacy Audit?", options: ["Buying a new laptop", "Securing your primary email with a strong password and MFA", "Deleting all your social media", "Turning off your phone"], correct: 1, explanation: "Securing your primary email is the highest priority because it's the gateway to all your accounts." },
      { q: "Why should you remove browser extensions you don't use?", options: ["Extensions can read data on the pages you visit", "They slow down your computer", "They cost money", "They use too much data"], correct: 0, explanation: "Extensions have permission to read and modify the content on websites, so unused ones pose a risk." },
      { q: "What does a layered 'Privacy Fortress' look like?", options: ["Using only a VPN", "Using only a strong password", "Using multiple defenses: antivirus, MFA, VPN, and encryption", "Using only antivirus software"], correct: 2, explanation: "Defense in depth means using multiple layers of protection so if one fails, others still protect you." },
      { q: "How often should you perform a Privacy Audit?", options: ["Once a year", "Every 3 to 6 months", "Every day", "Only after a breach"], correct: 1, explanation: "Regular audits (every 3-6 months) help you catch new risks and revoke permissions for apps you no longer use." }
    ]
  },

  // --- PROMPT ENGINEERING QUIZZES ---
  'prompt-quiz-c1': {
    title: 'Prompt: Chapter 1 Quiz',
    description: 'Test your knowledge on Tokens and the R-C-T-F Framework.',
    badge: 'Beginner',
    questions: [
      { q: "What does AI actually process when it reads a prompt?", options: ["Words", "Letters", "Tokens (chunks of text)", "Pixels"], correct: 2, explanation: "AI doesn't read words or letters; it reads tokens (chunks of ~4 characters)." },
      { q: "What is the core mechanism behind LLMs like ChatGPT?", options: ["Searching a database", "Predicting the next word/token based on probability", "Reading your mind", "Using rule-based logic"], correct: 1, explanation: "LLMs are prediction engines that calculate the probability of the next word." },
      { q: "What does the 'R' in R-C-T-F stand for?", options: ["Response", "Role", "Read", "Rewrite"], correct: 1, explanation: "Role tells the AI who it is acting as (e.g., 'Act as a cybersecurity trainer')." },
      { q: "What does the 'C' in R-C-T-F stand for?", options: ["Context", "Code", "Computer", "Copy"], correct: 0, explanation: "Context gives the AI background information about your situation." },
      { q: "What does the 'T' in R-C-T-F stand for?", options: ["Time", "Task", "Text", "Type"], correct: 1, explanation: "Task is the specific action you want the AI to perform." },
      { q: "What does the 'F' in R-C-T-F stand for?", options: ["Format", "File", "Fast", "Find"], correct: 0, explanation: "Format specifies how the output should look (bullets, table, JSON, etc.)." },
      { q: "Why is specifying a format important?", options: ["It makes the AI sound smarter", "It ensures the output is structured and usable", "It makes the AI respond faster", "It is not important"], correct: 1, explanation: "Specifying the format ensures you get a usable output like a table or a list." },
      { q: "What happens when you type a vague prompt like 'Tell me about AI'?", options: ["The AI crashes", "The AI gives a highly specific answer", "The AI creates a massive probability field, leading to a generic answer", "The AI refuses to answer"], correct: 2, explanation: "Vague prompts create a huge probability field, making the output unfocused and generic." },
      { q: "Which is a better role for a prompt?", options: ["Act as a person", "Act as a senior Python developer", "Act as a computer", "Act as me"], correct: 1, explanation: "Specific roles (like 'senior Python developer') activate a specific part of the AI's knowledge base." },
      { q: "What is the Context Window?", options: ["A physical screen", "The maximum amount of text the AI can remember at once", "A pop-up ad", "A web browser"], correct: 1, explanation: "The context window is the limit of how much text the AI can hold in its memory during a conversation." }
    ]
  },
  'prompt-quiz-c2': {
    title: 'Prompt: Chapter 2 Quiz',
    description: 'Test your knowledge on Zero-Shot, Few-Shot, CoT, Iteration, and Verification.',
    badge: 'Intermediate',
    questions: [
      { q: "What is 'Zero-Shot Prompting'?", options: ["Asking the AI without giving any examples", "Asking the AI with zero words", "Giving the AI zero data", "Asking the AI a question about zero"], correct: 0, explanation: "Zero-shot means no examples are provided; you rely on the AI's pre-trained knowledge." },
      { q: "What is 'Few-Shot Prompting'?", options: ["Giving the AI a few examples before asking it to complete a task", "Asking the AI a question with a few words", "Giving the AI zero data", "Asking the AI for a short answer"], correct: 0, explanation: "Few-shot provides examples to help the AI understand the desired format." },
      { q: "What is 'Chain-of-Thought' prompting?", options: ["Asking the AI to think step-by-step and explain its reasoning", "Asking the AI to write a chain", "Asking the AI for a short answer", "Asking the AI to use a computer"], correct: 0, explanation: "Chain-of-thought prompting asks the AI to show its reasoning steps, which improves accuracy on complex problems." },
      { q: "What phrase triggers Chain-of-Thought?", options: ["Think step by step", "Do it fast", "Give me the answer", "Write a story"], correct: 0, explanation: "Telling the AI to 'think step by step' activates chain-of-thought reasoning." },
      { q: "What is 'Iterative Prompting'?", options: ["Repeating the same prompt", "Refining your prompt based on the AI's previous response", "Using a prompt in a loop", "Writing a prompt from scratch every time"], correct: 1, explanation: "Iterative prompting means tweaking and improving your prompt based on the initial output to get a better result." },
      { q: "What should you do if the AI gives a response that is too long?", options: ["Give up", "Tell it to 'Summarize in under 100 words'", "Start over", "Delete your account"], correct: 1, explanation: "Feedback like 'summarize in 100 words' is an example of iterative refinement." },
      { q: "What is an AI Hallucination?", options: ["When the AI gets a virus", "When the AI confidently generates false information", "When the AI refuses to answer", "When the AI shows visual images"], correct: 1, explanation: "AI hallucination occurs when a model generates false information and presents it as fact." },
      { q: "Why must you verify AI output?", options: ["Because AI is always right", "Because AI can hallucinate and generate false facts", "Because AI is too slow", "Because AI is not smart"], correct: 1, explanation: "Always verify AI outputs, especially factual claims, because AI can confidently produce false information." },
      { q: "What is the Golden Rule of using AI?", options: ["Trust everything the AI says", "Always verify AI outputs before using them", "Never use AI", "Only use AI for coding"], correct: 1, explanation: "Human oversight and verification are essential when using AI." },
      { q: "When should you use Few-Shot prompting?", options: ["For simple tasks", "When you need strict formatting or a specific style", "For math problems", "For creative writing"], correct: 1, explanation: "Few-shot is best for enforcing a specific format or style by showing examples." }
    ]
  },
  'prompt-quiz-c3': {
    title: 'Prompt: Chapter 3 Quiz',
    description: 'Test your knowledge on AI Coding, Research, and Prompt Chaining.',
    badge: 'Intermediate',
    questions: [
      { q: "When prompting for code, what should you always specify?", options: ["The programming language and any constraints", "The color of the code", "The time of day", "The internet speed"], correct: 0, explanation: "Specify the language (e.g., Python), environment, and any constraints (e.g., error handling) in your prompt." },
      { q: "What is the best way to use AI for coding?", options: ["Ask it to write the whole app at once", "Use it as a Copilot: define the goal, generate, test, and iterate", "Copy code without testing", "Use it to hack websites"], correct: 1, explanation: "AI should be a copilot, not the pilot. Always test and iterate on its output." },
      { q: "What is the 'Feynman Technique' with AI?", options: ["Asking the AI to explain a complex topic simply", "Asking the AI to write code", "Asking the AI to draw a picture", "Asking the AI to translate a language"], correct: 0, explanation: "The Feynman Technique involves asking the AI to explain concepts in simple terms to test your understanding." },
      { q: "How can AI help with 'Active Recall'?", options: ["By giving you the answers", "By generating practice questions and quizzes for you", "By reading your textbook", "By writing your essay"], correct: 1, explanation: "AI can generate quizzes and flashcards, which are great for active recall." },
      { q: "What is 'Prompt Chaining'?", options: ["Linking multiple prompts where the output of one becomes the input of the next", "Using one very long prompt", "Chaining your computer to a server", "Repeating the same prompt"], correct: 0, explanation: "Prompt Chaining breaks a big task into smaller, accurate steps." },
      { q: "Why is Prompt Chaining better than one giant prompt?", options: ["It reduces hallucinations and allows self-correction", "It is faster", "It uses less electricity", "It is easier to type"], correct: 0, explanation: "Smaller prompts keep the AI focused and allow you to verify each step." },
      { q: "What should you ask AI to do when analyzing a large dataset?", options: ["Do the math in its head", "Write Python/Pandas code to analyze it", "Guess the answer", "Ignore the data"], correct: 1, explanation: "AI is better at writing code to analyze data than doing math itself." },
      { q: "What is the danger of over-relying on AI for homework?", options: ["It uses too much battery", "It prevents you from learning and can lead to academic integrity issues", "It slows down your computer", "It is illegal"], correct: 1, explanation: "AI should be a tutor, not a ghostwriter. Use it to learn, not to cheat." },
      { q: "What is 'Self-Correction' in prompt chaining?", options: ["Asking the AI to critique its own previous output before finalizing", "Fixing your computer yourself", "Restarting the AI", "Typing the prompt again"], correct: 0, explanation: "Asking the AI to 'review the 300 words you just wrote and find 3 flaws' is self-correction." },
      { q: "Which of these is a good use of AI for studying?", options: ["Asking it to summarize a chapter", "Asking it to do your homework for you", "Asking it to hack a website", "Asking it to write a virus"], correct: 0, explanation: "AI can be a powerful study aid for summarizing and explaining complex topics." }
    ]
  },
  'prompt-quiz-c4': {
    title: 'Prompt: Chapter 4 Quiz',
    description: 'Test your knowledge on Personas, Temperature, ReAct, and AI Agents.',
    badge: 'Advanced',
    questions: [
      { q: "What is a 'Deep Persona' in prompt engineering?", options: ["Giving the AI a specific background, goal, and constraints", "Asking the AI to be a person", "Using the AI for a long time", "Writing a very long prompt"], correct: 0, explanation: "A deep persona (e.g., 'Act as a Michelin-star vegan chef running out of ingredients') narrows the AI's probability field." },
      { q: "What does the 'Temperature' setting control in an AI model?", options: ["The heat of the server", "The creativity/randomness of the output", "The speed of the internet", "The length of the response"], correct: 1, explanation: "Low temperature = deterministic/factual. High temperature = creative/random." },
      { q: "When should you use a Low Temperature setting?", options: ["For brainstorming", "For coding and math", "For poetry", "For story writing"], correct: 1, explanation: "Low temperature produces the most predictable, factual output, which is ideal for code and math." },
      { q: "When should you use a High Temperature setting?", options: ["For coding", "For math problems", "For brainstorming and creative writing", "For fact-checking"], correct: 2, explanation: "High temperature produces more diverse and creative output, which is ideal for brainstorming." },
      { q: "What is the ReAct framework?", options: ["Reason + Act (use tools)", "Read + Act", "React + Answer", "Record + Analyze"], correct: 0, explanation: "ReAct forces the AI to Reason (think), Act (use a tool like a web browser), and Observe the result." },
      { q: "Why is the ReAct framework useful?", options: ["It makes the AI faster", "It allows the AI to use real-time tools like web browsing to verify information", "It makes the AI funnier", "It makes the AI shorter"], correct: 1, explanation: "ReAct prevents hallucination by forcing the AI to use tools and real-time data." },
      { q: "What is an AI Agent?", options: ["A human who works for AI", "An AI that is proactive and uses tools to achieve a goal autonomously", "A type of chatbot", "A virtual assistant like Siri"], correct: 1, explanation: "An AI Agent can plan, use tools, and execute tasks to achieve a goal with minimal human intervention." },
      { q: "What is 'Agentic Prompting'?", options: ["Giving the AI a high-level goal and letting it figure out the steps", "Giving the AI very specific step-by-step instructions", "Asking the AI to pretend to be an agent", "Using the AI for customer service"], correct: 0, explanation: "Agentic prompting means giving a high-level goal (e.g., 'Research the market and build a report'), and the agent figures out the steps." },
      { q: "Why is human oversight still required with AI Agents?", options: ["Because agents are always wrong", "Because an agent might misinterpret the goal or execute tasks incorrectly", "Because agents are too slow", "Because agents need electricity"], correct: 1, explanation: "AI agents can go off-track, so humans must verify the final output." },
      { q: "How is prompting changing in the future?", options: ["Prompts will get longer and more complex", "Prompts will get shorter, focusing on high-level goals", "Prompts will be replaced by coding", "Prompts will be illegal"], correct: 1, explanation: "As AI gets smarter, you won't need to micromanage it. Your prompts will be high-level goals that the AI agent executes." }
    ]
  },

  // --- INFORMATION VERIFICATION QUIZZES ---
  'verify-quiz-c1': {
    title: 'Verify: Chapter 1 Quiz',
    description: 'Test your knowledge on Misinformation, Disinformation, and the Psychology of Fake News.',
    badge: 'Beginner',
    questions: [
      { q: "What is the key difference between misinformation and disinformation?", options: ["Intent. Disinformation is deliberate; misinformation is accidental", "The number of words", "The platform they are shared on", "The language used"], correct: 0, explanation: "Disinformation is created deliberately to deceive. Misinformation is shared accidentally by people who believe it's true." },
      { q: "What is Malinformation?", options: ["False information shared by accident", "Real information used out of context to cause harm", "A type of malware", "A computer virus"], correct: 1, explanation: "Malinformation is based on reality but is weaponized to harm someone." },
      { q: "Why does fake news often spread faster than the truth?", options: ["Because it is always funny", "Because it triggers strong emotions like anger and fear", "Because it is always true", "Because it is legally required"], correct: 1, explanation: "Disinformation uses emotional manipulation to bypass critical thinking and encourage sharing." },
      { q: "What is an 'Echo Chamber'?", options: ["A music app", "A digital environment where you only see opinions that reinforce your own", "A type of firewall", "A secure server"], correct: 1, explanation: "Echo chambers trap you in a bubble where false information is never challenged." },
      { q: "What is Confirmation Bias?", options: ["The tendency to believe information that confirms our existing beliefs", "The tendency to confirm your email address", "A type of phishing attack", "A computer bug"], correct: 0, explanation: "We are more likely to believe something if it aligns with what we already think." },
      { q: "What is 'Availability Bias'?", options: ["The belief that something is true because it is easy to recall (you see it often)", "The belief that something is true because it is available online", "A type of software", "A security protocol"], correct: 0, explanation: "Repetition creates truth. If you see a fake headline trending, it feels true because it's everywhere." },
      { q: "Why is it dangerous to share unverified information?", options: ["It can cause panic, harm reputations, and spread chaos", "It slows down the internet", "It uses too much data", "It is illegal"], correct: 0, explanation: "Sharing unverified information can have real-world consequences, like causing panic or ruining someone's reputation." },
      { q: "What is a 'Satirical News' website?", options: ["A website that reports real news", "A website that uses humor and exaggeration (parody) to make a point", "A website that spreads malware", "A website that sells products"], correct: 1, explanation: "Satirical news sites (like The Onion) use humor and fake stories for entertainment, not to deceive." },
      { q: "What should you do before sharing a shocking headline?", options: ["Share it immediately", "Check the source and verify the facts", "Ask your friends", "Ignore it"], correct: 1, explanation: "Always verify the source and facts before sharing any content." },
      { q: "What is 'Clickbait'?", options: ["A type of fishing lure", "A sensational or misleading headline designed to get clicks", "A security feature", "A type of malware"], correct: 1, explanation: "Clickbait uses exaggerated or misleading headlines to trick users into clicking." }
    ]
  },
  'verify-quiz-c2': {
    title: 'Verify: Chapter 2 Quiz',
    description: 'Test your knowledge on the SIFT Method and Source Credibility.',
    badge: 'Intermediate',
    questions: [
      { q: "What does the 'S' in the SIFT method stand for?", options: ["Search", "Stop", "Share", "Save"], correct: 1, explanation: "SIFT stands for Stop, Investigate, Find, Trace." },
      { q: "What does the 'I' in SIFT stand for?", options: ["Investigate the source", "Ignore it", "Insert the claim", "Identify the person"], correct: 0, explanation: "Investigate the source means checking who wrote the article and their credibility." },
      { q: "What does the 'F' in SIFT stand for?", options: ["Find better coverage", "Forward to a friend", "Fix the issue", "Fake news"], correct: 0, explanation: "Find better coverage means checking if reputable news outlets are reporting the same thing." },
      { q: "What does the 'T' in SIFT stand for?", options: ["Trace claims to original context", "Type the claim", "Tell a friend", "Test the claim"], correct: 0, explanation: "Trace means finding the original source or context of a claim, image, or video." },
      { q: "What is 'Lateral Reading'?", options: ["Reading a book from left to right", "Opening multiple tabs to see what other reputable sources say about a claim", "Reading a website sideways", "Reading the terms and conditions"], correct: 1, explanation: "Lateral reading involves checking multiple sources to verify a claim, rather than just staying on one page." },
      { q: "What is a 'Primary Source'?", options: ["A news article about an event", "An original document, raw data, or eyewitness account", "A social media post", "A YouTube commentary"], correct: 1, explanation: "Primary sources are the highest tier of credibility because they are the original evidence." },
      { q: "If only one obscure website is reporting a massive news story, what should you assume?", options: ["It is true", "It is highly suspicious and likely fake", "It is a government secret", "It is a joke"], correct: 1, explanation: "If a major story is only on one obscure site, it is highly likely to be fake or unverified." },
      { q: "What is the best way to verify an image?", options: ["Look at it carefully", "Use a Reverse Image Search (like Google Lens)", "Ask a friend", "Assume it is real"], correct: 1, explanation: "Reverse image search helps you find the original source and context of an image." },
      { q: "Why should you trace a claim to its original context?", options: ["To see if the original source is reliable and the claim hasn't been distorted", "To make the claim go viral", "To delete the claim", "To encrypt the claim"], correct: 0, explanation: "Tracing to the original source helps you see if the claim has been taken out of context or altered." },
      { q: "When evaluating a source, what should you look for?", options: ["The author's credentials and the website's reputation", "The number of ads on the page", "The color of the website", "The font size"], correct: 0, explanation: "Checking the author's credentials and the website's reputation helps determine if they are a reliable source." }
    ]
  },
  'verify-quiz-c3': {
    title: 'Verify: Chapter 3 Quiz',
    description: 'Test your knowledge on Deepfakes and AI Text Detection.',
    badge: 'Advanced',
    questions: [
      { q: "What is a 'Deepfake'?", options: ["A type of virus", "An AI-generated video or audio that makes someone appear to say something they didn't", "A fake social media account", "A secure password"], correct: 1, explanation: "Deepfakes use AI to manipulate video or audio to create highly realistic but fake content." },
      { q: "How can you spot a Deepfake visually?", options: ["Check for unnatural facial movements, lighting, or audio", "Check the video length", "Check the resolution", "Check the number of views"], correct: 0, explanation: "Deepfakes often have subtle visual or audio artifacts (e.g., unnatural blinking, mismatched lighting, blurry teeth)." },
      { q: "What is a common audio flaw in deepfakes?", options: ["Too much background noise", "Lack of breathing and natural pauses", "Too loud", "Too fast"], correct: 1, explanation: "AI-generated audio often lacks natural breathing and pauses, making it sound robotic." },
      { q: "Why are visual checks becoming less reliable for deepfakes?", options: ["Because AI is improving and creating more realistic videos", "Because screens are getting smaller", "Because video quality is dropping", "Because people don't look closely"], correct: 0, explanation: "AI video generation is advancing rapidly, making it harder to spot deepfakes visually." },
      { q: "What is the best defense against deepfakes?", options: ["Visual checks", "Source verification (checking where the video came from)", "Asking a friend", "Ignoring the video"], correct: 1, explanation: "The ultimate defense is verifying the source. If a video is not from a reputable source, do not trust it." },
      { q: "What does 'AI Voice Cloning' allow scammers to do?", options: ["Make a robot voice", "Copy a person's voice and make them say anything", "Record your own voice", "Create a text-to-speech voice"], correct: 1, explanation: "AI voice cloning can replicate a person's voice with just a few seconds of audio, posing a major fraud risk." },
      { q: "How do AI detectors work?", options: ["They look for low perplexity (predictable words) and low burstiness (uniform sentence lengths)", "They ask the AI if it wrote it", "They search Google for the text", "They scan for viruses"], correct: 0, explanation: "AI detectors analyze the statistical patterns of text to determine if it was likely generated by AI." },
      { q: "What is 'Perplexity' in AI detection?", options: ["How confused the reader is", "How predictable the words are (AI has low perplexity)", "A type of malware", "A secure password"], correct: 1, explanation: "AI text tends to use the most statistically likely words, which is called low perplexity." },
      { q: "What is 'Burstiness' in AI detection?", options: ["The speed of the computer", "The variation in sentence length (humans vary; AI is uniform)", "A type of firewall", "A secure server"], correct: 1, explanation: "Humans vary sentence lengths. AI text tends to be very uniform." },
      { q: "What is the safest way to use AI for a school assignment?", options: ["Use it to write the whole essay", "Use it for brainstorming and grammar checks, but write the final content yourself", "Copy-paste the AI output", "Use it without citing it"], correct: 1, explanation: "Using AI as a tool (brainstorming, editing) is ethical. Submitting AI-generated work as your own is plagiarism." }
    ]
  },
  'verify-quiz-c4': {
    title: 'Verify: Chapter 4 Quiz',
    description: 'Test your knowledge on the Fact-Checking Workflow and Verification Checklist.',
    badge: 'Intermediate',
    questions: [
      { q: "What is the first step of the fact-checking workflow?", options: ["Share the post", "Identify the exact claim", "Open Google", "Ask a friend"], correct: 1, explanation: "Identify the core factual claim in one sentence. If you can't, it's too vague to verify." },
      { q: "Why is a screenshot considered weak evidence?", options: ["Because it's hard to read", "Because screenshots can be easily faked or taken out of context", "Because it is too small", "Because it uses too much data"], correct: 1, explanation: "Screenshots are the weakest form of evidence because they can be manipulated easily." },
      { q: "What is the strongest form of evidence?", options: ["A social media post", "A primary source (original document, raw data)", "A screenshot", "A YouTube video"], correct: 1, explanation: "Primary sources are the highest tier of credibility because they are the original evidence." },
      { q: "What does 'Extraordinary claims require extraordinary evidence' mean?", options: ["You need a lot of proof for boring things", "The more shocking a claim is, the stronger the proof you need to believe it", "You need a lot of money to buy evidence", "Evidence is not important"], correct: 1, explanation: "If someone claims they saw a UFO, a blurry photo is not enough. The more shocking the claim, the stronger the evidence required." },
      { q: "When should you use Reverse Image Search?", options: ["When you need to find the original source of a photo", "When you need to find a recipe", "When you want to download an image", "When you need to delete an image"], correct: 0, explanation: "Reverse image search helps you trace a photo back to its original source and check if it has been altered." },
      { q: "What is the '60-Second Checklist'?", options: ["A list of computer viruses", "A quick verification routine to run before sharing", "A list of secure passwords", "A type of firewall"], correct: 1, explanation: "The 60-second checklist is a quick pause to verify a claim before sharing it." },
      { q: "What should you do if a claim triggers a strong emotion?", options: ["Share it immediately", "Pause and verify before sharing", "Ignore it", "Delete the internet"], correct: 1, explanation: "Strong emotions are a red flag. Fake news uses emotion to manipulate you." },
      { q: "Why is it important to correct others gently?", options: ["Because you could get in trouble", "Because it helps stop the spread of misinformation without causing conflict", "Because it makes you look smart", "Because you should never correct anyone"], correct: 1, explanation: "Gently explaining why something is false is more effective than attacking the person sharing it." },
      { q: "What is the role of a 'Digital Citizen'?", options: ["To be a passive consumer of information", "To verify information and prevent the spread of misinformation", "To create fake news", "To share everything you see"], correct: 1, explanation: "A responsible digital citizen verifies before sharing and helps others find the truth." },
      { q: "What is the ultimate defense against deepfakes?", options: ["Visual checks", "Source verification", "Watching on a bigger screen", "Asking a friend"], correct: 1, explanation: "The ultimate defense against deepfakes and any false information is source verification." }
    ]
  }
};


/* ============================================================
   SAFENET — LEARNING ACHIEVEMENTS DATABASE
   Defines achievement milestones and unlock conditions
   ============================================================ */

const AchievementsData = [
  {
    id: 'first-step',
    title: 'First Contact',
    description: 'Complete your very first lesson.',
    icon: 'footprints',
    category: 'learning',
    condition: { type: 'lessons_completed', value: 1 }
  },
  {
    id: 'curious-mind',
    title: 'Curious Mind',
    description: 'Complete 5 learning lessons.',
    icon: 'brain',
    category: 'learning',
    condition: { type: 'lessons_completed', value: 5 }
  },
  {
    id: 'knowledge-seeker',
    title: 'Knowledge Seeker',
    description: 'Complete 10 learning lessons.',
    icon: 'compass',
    category: 'learning',
    condition: { type: 'lessons_completed', value: 10 }
  },
  {
    id: 'deep-diver',
    title: 'Deep Diver',
    description: 'Complete 20 learning lessons.',
    icon: 'telescope',
    category: 'learning',
    condition: { type: 'lessons_completed', value: 20 }
  },
  {
    id: 'digital-scholar',
    title: 'Digital Scholar',
    description: 'Complete all 40 learning lessons.',
    icon: 'graduation-cap',
    category: 'mastery',
    condition: { type: 'lessons_completed', value: 40 }
  },
  {
    id: 'module-master',
    title: 'Module Master',
    description: 'Complete every lesson in any one module.',
    icon: 'target',
    category: 'mastery',
    condition: { type: 'module_completed', value: 1 }
  },
  {
    id: 'quiz-challenger',
    title: 'Quiz Challenger',
    description: 'Score at least 70% in a quiz.',
    icon: 'zap',
    category: 'quiz',
    condition: { type: 'quiz_score', value: 70 }
  },
  {
    id: 'perfect-mind',
    title: 'Perfect Mind',
    description: 'Achieve a perfect score in a quiz.',
    icon: 'award',
    category: 'quiz',
    condition: { type: 'perfect_quiz', value: 100 }
  },
  {
    id: 'five-star-learner',
    title: 'Five-Star Learner',
    description: 'Complete all lessons in 5 learning modules.',
    icon: 'sparkles',
    category: 'mastery',
    condition: { type: 'all_modules_completed', value: 5 }
  },
  {
    id: 'consistency-pioneer',
    title: 'Consistency Pioneer',
    description: 'Spend at least 5 hours learning.',
    icon: 'clock',
    category: 'dedication',
    condition: { type: 'learning_time', value: 18000 }
  }
];
