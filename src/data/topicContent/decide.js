// ─── Content: "What Should AI Decide?" ───
// Source: WhatShouldAIDecide_121826.md (Remi Kalir and Hannah Rozear,
// December 2026), with copy edits Remi approved on December 18. Prose is
// theirs, transcribed into this file's structure; where structure needed a
// judgment call (Learner Notes as step instructor notes, the IEEE Watson
// article added to Further Recommendations for the disciplinary extension
// that cites it), see claude/TOPIC_12_STATUS_2026-12-18.md.
//
// The expert quote owns [^1]; the introduction picks up at [^2].

import DecideIllustration from "../../components/illustrations/DecideIllustration.jsx";

export const decideContent = {
  Illustration: DecideIllustration,

  expertQuote: {
    text: "Sometimes there is talk of ‘artificial moral agents,’ as if machines were able to distinguish between right and wrong with greater consistency than a human being. Yet moral judgment cannot be reduced to calculation, for it involves conscience, personal responsibility and the recognition of the other as a person. Therefore, it is not permissible to entrust lethal or otherwise irreversible decisions to artificial systems.[^1]",
    source: "Pope Leo XIV, [Encyclical on AI](https://www.vatican.va/content/leo-xiv/en/encyclicals/documents/20260515-magnifica-humanitas.html#Weapons_and_artificial_intelligence), Weapons and Artificial Intelligence",
  },

  introduction: [
    "For everyday tasks like drafting an email or summarizing background information, an AI error might not significantly influence a consequential decision. But what happens when AI is embedded in systems responsible for high stakes decisions? Decisions like: who gets bail, who gets hired, what diagnosis a patient receives, or who is targeted in a military strike? One approach to reducing the risks of AI in these scenarios is ensuring **“human-in-the-loop”** (HITL) systems, in which a human oversees or monitors the decisions made by automated systems.[^2] While HITL can improve safety and accountability, it can be costly, time-consuming, and difficult to scale. Another critical issue to ponder is **AI accountability**: when AI contributes to a harmful decision, who should be held legally and morally responsible? The operator? The AI company? Students should consider a range of scenarios in which AI influences high-stakes decisions and develop their own views not only about whether AI can make these decisions, but whether it should.",
  ],

  keyTerms: [
    {
      term: "Humans-in-the-loop (HITL)",
      definition: "A system or process in which a human actively participates in the operation, supervision or decision-making of an automated system.",
    },
    {
      term: "AI Accountability",
      definition: "The idea that artificial intelligence should be developed, deployed, and utilized so that responsibility for bad outcomes can be assigned to liable parties.",
    },
    {
      term: "Red Line",
      definition: "A theoretical boundary that you should not, or would not, cross.",
    },
  ],

  learningObjectives: [
    "Reflect on the types of decisions AI tools are making across a range of domains",
    "Consider who the stakeholders of AI systems are and what motivates their positions",
    "Develop a personal framework for distinguishing use cases where you are comfortable with AI making decisions vs. cases where you are not",
    "Recognize that people hold different perspectives on AI’s appropriate role, shaped by their values, identity, and personal circumstances",
  ],

  activities: [
    {
      id: "decide-1",
      slug: "stoplight-framework",
      number: 1,
      type: "in-class",
      title: "The Stoplight Framework for AI Decision-Making",
      tagline: "Would I use AI for that?",
      purpose: "This activity invites students to reflect on their personal and ethical boundaries for using AI across everyday information tasks related to health, school, financial, personal, and professional decisions.",
      objectives: [
        "Identify factors that impact the risks associated with using AI for different tasks",
        "Develop a personal framework for distinguishing use cases where you are comfortable with AI making decisions vs. cases where you are not",
        "Recognize that people hold different perspectives on AI’s appropriate role, shaped by their values, identity, and personal circumstances",
      ],
      steps: [
        {
          label: "Part 1 — In-Class Discussion",
          time: "5 min",
          detail: "Warm-up discussion (have students write this down individually):\n- What’s an area of your life that you would *never* want to use AI for?\n- What’s an area of your life that you are completely comfortable using AI for?\n- What factors contribute to your view of AI (or use NOT to use AI)?\n\nAsk a few students to share some factors that they think about when considering AI use.\n\nIntroduce the Stoplight Framework (link in topic resources). The stoplight will serve as a metaphor for considering our personal AI use:\n- RED: I wouldn’t use AI.\n- YELLOW: I would use AI with caution.\n- GREEN: I’m comfortable with using AI.\n\nDiscuss that the context and consequences of AI use may impact how much risk you assign an AI task. For example, if you’re using AI to create a clever team name for trivia vs. using AI to make a decision about whether you should up the dosage of a medication you are taking.",
        },
        {
          label: "Part 2 — Small Group Discussions of AI Scenarios",
          time: "~15 min",
          detail: "Share the guiding questions and scenarios on a slide or handout.\n\nGuiding Questions/Factors to Consider:\n- What’s the cost, or consequence, if AI gets it wrong?\n- Can I verify the AI output?\n- What information am I sharing? Do I have privacy concerns?\n- Would I be comfortable disclosing my use of AI for this?\n\nBreak the class into groups of 3-4 and give each student a set of green, yellow, and red index cards.\n\nScenarios:\n\n**Health**\n- You’ve had a headache for three days. Would you use AI to figure out what might be causing it?\n- You receive medical test results that you don’t understand. Would you upload them to AI for help interpreting them?\n- You have a smartwatch that can provide AI health insights. Would you trust these?\n\n**School/Research/Academics**\n- You didn’t understand a concept from a class lecture and need to study it for the exam. Would you use AI to explain it to you?\n- You found a document in your library’s archives. Would you ask AI to explain the background and context of the document?\n- You’re writing a research paper and need a few sources to fill in some gaps. Would you use AI to find these sources?\n\n**Financial/Professional**\n- You have some savings and want to start investing. Would you use AI to help you decide what to invest your money in?\n- You’re interested in doing research in a professor’s lab. Would you use AI to draft an email to them?\n\n**Personal**\n- Your grandparent has passed away, and you’ve been asked to give the eulogy. But you’re having a hard time getting started. Would you use AI to help you write it?\n- You have a disagreement with a roommate, friend, or significant other. Would you ask AI for help strategizing how to respond?\n\n**[OPTIONAL] Write-your-own Scenarios:** Discuss with your group a RED and GREEN scenario and write them down on the index cards.",
          instructorNote: "Alternative (for online) – you could assign an emoji, color, or thumbs up/thumbs down, in lieu of index cards. Depending on your class or your area of interest, you can adapt these scenarios any way you like. Keep it non-judgmental. Let students discuss the scenarios without listening in too much. The goals are for students to discuss with their peers with minimal intervention from the instructor.",
        },
        {
          label: "Part 3 — Whole Class Debrief",
          time: "~10 min",
          detail: "- Was there one scenario where your group had full consensus? Why was that one easy to agree on?\n- Which scenario did your group disagree on? What were the points of disagreement?",
        },
        {
          label: "Part 4 — Individual Reflection",
          detail: "Ask each student to write their own personal “rule of thumb” for using AI. This could be 2-3 sentences following the template:\n\n“I’m comfortable using AI when __________ [fill in the blank], but I would hold back using it for __________ [fill in the blank]. The contexts where I’d be most cautious about using AI are __________ [fill in the blank].”",
          instructorNote: "Extension – the Stoplight framework is versatile. If you wanted to, you could have students collaboratively develop a GREEN-YELLOW-RED set of guidelines for how they will use AI in your class.",
        },
      ],
      grading: [
        "Students actively participate in small group discussions.",
        "Students submit a “rule of thumb” written reflection.",
        "Students demonstrate they have considered different perspectives through participation in the whole class debrief.",
      ],
      resources: [
        {
          title: "Stoplight Framework for Ethical AI Use (downloadable PDF)",
          url: "/stoplight-framework.pdf",
        },
      ],
    },
    {
      id: "decide-2",
      slug: "ai-policy-close-reading",
      number: 2,
      type: "in-class",
      title: "AI Policy on Warfare & Surveillance: A Close Reading",
      tagline: "Analyzing what AI leaders are sharing about their company’s stance on AI ethics",
      purpose: "AI companies are not neutral actors. The decisions their leaders make about who to work with (and under what conditions) can shape how AI gets used in high-stakes contexts. This activity asks students to slow down and read that decision-making closely through the companies’ own words.",
      objectives: [
        "Analyze primary source documents from AI companies to see how they frame their values and responsibilities",
        "Evaluate whether the company’s stated “red lines” are substantive or not",
        "Practice cooperative learning through a jigsaw activity",
      ],
      sharedFramework: {
        name: "Jigsaw Technique",
        description: "A cooperative learning structure where each group masters one piece of content, then regroups to teach peers with the goal of building collective understanding",
        alsoUsedIn: ["sustainable", "spy"],
      },
      steps: [
        {
          label: "Step 1 — Pre-Class Reading & Annotation",
          time: "Individual, before class",
          detail: "Each student reads one company statement and one shared news piece.\n\nEach group reads and annotates one of the following primary source statements:\n- Group A: OpenAI, Our agreement with the Department of War, February 28, 2026.\n- Group B: Anthropic, Statement from Dario Amodei on our discussions with the Department of War, February 26, 2026.\n\nBoth groups read the following short news piece:\n- Wall Street Journal, What’s Really at Stake in the Fight Between Anthropic and the Pentagon, March 1st, 2026.\n\nWhile reading, students should take notes on the following questions:\n- What is the company’s stance on working with governments and militaries?\n- What “red lines” does the CEO/company claim they will not cross?\n- What safeguards do they say are in place to ensure those lines aren’t crossed?\n- What questions does the document leave unanswered for you?",
          instructorNote: "Divide the class into two groups before the session and assign readings accordingly. Consider assigning a brief annotation task (e.g. highlight a claim that surprised you, one you found credible, one you found unconvincing).",
        },
        {
          label: "Step 2 — Original Groups",
          time: "~15 min",
          detail: "Meet with peers who read the same company statement. Discuss the following questions:\n- What was your gut reaction to the statement?\n- What surprised you?\n- What were the “red lines” the company claimed it wouldn’t cross?\n- What safeguards did they propose?\n- Did the statement feel substantive, or more of a PR piece for the company?\n\nSelect one person to take notes.",
        },
        {
          label: "Step 3 — Mixed Groups",
          time: "~15 min",
          detail: "Reorganize into mixed groups that include students from both groups. Each person gives a 2-3 minutes summary of their document - the gist, key claims, and most important “red lines”.\n\nThen as a group discuss:\n- Where do the two companies overlap in their stated positions?\n- Where do they differ? (How? In tone? Specificity? Or their “red lines”?)\n- Do their \"red lines\" feel equivalent? Or does one company seem to be drawing a harder or more credible line than the other?\n- What does each company's framing reveal about how they understand their own power and responsibility?",
          instructorNote: "Mix groups up so that each new group has at least one rep from Group A (OpenAI) and one from Group B (Anthropic). Groups of 4 work well.",
        },
        {
          label: "Step 4 — Whole-Class Discussion",
          time: "~15 min",
          detail: "Bring the class back together for a closing discussion. Consider the following questions:\n- What are your major takeaways about how these two AI CEOs understand their role in high-stakes contexts like warfare and surveillance?\n- Did reading the actual statements change how you think about either company? In what direction?\n- Who is *not* represented in these statements — whose voices or perspectives are absent from the conversation about how AI should be used in warfare and surveillance?\n- What would you want these companies to say that they didn't?",
          instructorNote: "You may want to use a shared digital tool (Padlet, Google Doc, or Wooclap) to capture takeaways in real time, especially in larger classes. Consider asking one spokesperson per mixed group to share a single insight before opening the floor.",
        },
      ],
      grading: [
        "Pre-class reading completed and annotated, with at least three specific observations noted (one reaction, one named \"red line,\" one unanswered question)",
        "Active participation in Step 2: contributing substantively to the group's interpretation of their assigned document, not just summarizing",
        "Effective peer teaching in Step 3: clearly conveying the gist and key claims of your document to students who haven't read it",
        "At least one contribution to the whole-class discussion in Step 4 that moves beyond personal reaction to engage with the text or a peer's interpretation",
      ],
      resources: [
        {
          title: "OpenAI: Our agreement with the Department of War (February 28, 2026)",
          url: "https://openai.com/index/our-agreement-with-the-department-of-war/",
        },
        {
          title: "Anthropic: Statement from Dario Amodei on our discussions with the Department of War (February 26, 2026)",
          url: "https://www.anthropic.com/news/statement-department-of-war",
        },
        {
          title: "Wall Street Journal: What’s Really at Stake in the Fight Between Anthropic and the Pentagon (March 1, 2026)",
          url: "https://www.wsj.com/tech/ai/whats-really-at-stake-in-the-fight-between-anthropic-and-the-pentagon-d450c1a1",
        },
      ],
    },
    {
      id: "decide-3",
      slug: "stakeholder-role-play",
      number: 3,
      type: "in-class",
      title: "What Should AI Decide? Role Playing Stakeholder Groups",
      tagline: "Investigating how different stakeholder groups approach AI decision-making",
      purpose: "AI systems don’t affect everyone equally. Their impacts are evaluated by different stakeholders using different criteria. This activity asks students to research and inhabit one of those stakeholder perspectives and make the case for their point of view.",
      objectives: [
        "Consider who the stakeholders of AI systems are and what motivates their positions",
        "Examine how different roles shape the way people assess risk, accountability, and whether human oversight is required",
        "Analyze the ethical implications of AI systems that are integrated across different domains",
      ],
      steps: [
        {
          label: "Step 1 — Pre-Reading",
          detail: "Review the article assigned to your group. As you read it, consider:\n- What AI system is being described? What decisions is it tasked with making?\n- Who is affected by this system, and how?\n- What arguments are made for and against its use?\n\nCome to class prepared to draw on these readings as evidence for your stakeholder’s perspective.\n\nTopics:\n- Amazon’s Machine-Learning Recruiting Tool\n- The Gospel, AI system for identifying military targets\n- Arkansas Medicaid Algorithm",
          instructorNote: "This activity uses a role play structure in which students adopt assigned stakeholder perspectives to analyze AI decision-making across different domains. It works best after students have had some introduction and grounding in the topic. Plan for about 50-60 minutes total. The stakeholder cards can be printed out, or shared digitally. For larger classes, roles could be expanded.",
        },
        {
          label: "Step 2 — Role Assignment",
          time: "~5 min",
          detail: "Break students into groups of ~4. Each student draws a card to determine their role:\n- Engineer/Designer\n- Policymaker\n- Affected Person\n- Technology Executive\n\nOnce you have your role, prepare your perspective on your own. You can use anything you want for background brainstorming and reading (web search, library, no AI) to gather perspective on your stakeholder or technology. Use the guiding questions on your role card to prepare.",
          instructorNote: "Within each group of 4, each student draws a stakeholder card at random. For groups larger than 4, a role can be repeated. You can cut these out and put them on index cards, or distribute them digitally.",
        },
        {
          label: "Step 3 — Stakeholder Presentations",
          time: "~20 min",
          detail: "Each student presents their stakeholder’s perspective to their group. Aim for 3-4 minutes per person. As each person speaks, classmates note:\n- one point they agree with\n- one concern they hadn’t considered\n\nAfter all four perspectives are presented, discuss briefly as a group:\n- Where did your stakeholders disagree?\n- Was there any common ground?",
        },
        {
          label: "Step 4 — Whole-Class Debrief",
          time: "~10 min",
          detail: "Each group shares:\n- One key insight from their discussion\n- One question they want to pursue further\n\nAll group discussion:\n- Across all the scenarios, which stakeholder perspective do you think is most underrepresented in real-world decisions about AI deployment? How would things change if their voice carried more weight?\n- Was there any agreement among stakeholders? Describe.",
          instructorNote: "Ask one spokesperson per group to share a key insight and open question.",
        },
      ],
      blocks: [
        {
          kind: "stakeholderCards",
          afterStep: 2,
          cards: [
            {
              role: "Engineer/Designer",
              whoYouAre: "You are a software engineer or AI researcher who helped design or improve this AI system. Your job is to make the technology as accurate, reliable, and useful as possible.",
              priorities: [
                "Building systems that perform well",
                "Improving accuracy and reducing errors",
                "Identifying and fixing bias in data and algorithms",
                "Explaining how the AI works and its limitations",
              ],
              questions: [
                "Is the AI actually more accurate than humans?",
                "What evidence shows the system works?",
                "Could the model be improved with better data or testing?",
                "What safeguards should be added before deployment?",
              ],
              remember: "You understand the technology better than most people, but you also know that no AI system is perfect.",
            },
            {
              role: "Policymaker",
              whoYouAre: "You are a government official, legislator, or regulator responsible for protecting the public while encouraging innovation. You must balance competing interests and create policies that are fair and practical.",
              priorities: [
                "Public safety",
                "Fairness and equal treatment",
                "Transparency and accountability",
                "Creating laws and regulations that organizations can realistically follow",
              ],
              questions: [
                "Should AI be allowed in this situation?",
                "What rules or oversight are needed?",
                "How much human involvement should be required?",
                "Who is responsible if something goes wrong?",
              ],
              remember: "You are thinking about what is best for society as a whole, not just one individual or one company.",
            },
            {
              role: "Affected Person",
              whoYouAre: "You are someone whose life has been directly affected by this AI system. Depending on the case, you might be a job applicant, a Medicaid recipient, or a civilian living in a conflict zone.",
              priorities: [
                "Being treated fairly",
                "Having your rights respected",
                "Understanding how decisions are made",
                "Having a way to challenge or appeal decisions",
              ],
              questions: [
                "Can I trust this system?",
                "Was I judged fairly?",
                "If the AI makes a mistake, how can I correct it?",
                "Would I rather have a human make this decision?",
              ],
              remember: "Even if the AI works well overall, a single mistake can have life-changing consequences for you.",
            },
            {
              role: "Technology Executive",
              whoYouAre: "You are an executive at the company that developed or sells the AI system. You are responsible for bringing successful products to market while maintaining the company's reputation and meeting legal obligations.",
              priorities: [
                "Developing innovative products",
                "Keeping customers and investors satisfied",
                "Managing legal and financial risks",
                "Maintaining public trust in the company",
              ],
              questions: [
                "Does this AI provide real value?",
                "Are the benefits greater than the risks?",
                "What happens if the system fails?",
                "How can we deploy this technology responsibly?",
              ],
              remember: "You want your company to succeed, but public trust and ethical failures can have long-term consequences.",
            },
          ],
        },
      ],
      grading: [
        "Student demonstrated that they did the reading as they prepared for their role play",
        "Active engagement in the stakeholder presentation",
        "Active listening to peers’ presentations",
      ],
      resources: [
        {
          title: "Reuters: Amazon scraps secret AI recruiting tool that showed bias against women (Dastin, 2018)",
          url: "https://www.reuters.com/article/world/insight-amazon-scraps-secret-ai-recruiting-tool-that-showed-bias-against-women-idUSKCN1MK0AG/",
        },
        {
          title: "NPR: Israel is using an AI system to find targets in Gaza. Experts say it’s just the start (Brumfiel, 2023)",
          url: "https://www.npr.org/2023/12/14/1218643254/israel-is-using-an-ai-system-to-find-targets-in-gaza-experts-say-its-just-the-st",
        },
        {
          title: "The Guardian: What happened when a ‘wildly irrational’ algorithm made crucial healthcare decisions (McCormick, 2021)",
          url: "https://www.theguardian.com/us-news/2021/jul/02/algorithm-crucial-healthcare-decisions",
        },
      ],
    },
  ],

  conversationStarters: [
    {
      id: "cs-decide-1",
      prompt: "What are some contexts where you are comfortable with AI making decisions?",
    },
    {
      id: "cs-decide-2",
      prompt: "What are some contexts where you are not comfortable with AI making decisions?",
    },
    {
      id: "cs-decide-3",
      prompt: "What are factors that may influence hasty, or bad, decision-making in humans? Can you think of examples where machines could help prevent human errors/biases?",
    },
    {
      id: "cs-decide-4",
      prompt: "What are factors that might influence bad decisions by machines? How might humans help mitigate those machine errors/biases?",
    },
    {
      id: "cs-decide-5",
      prompt: "If AI makes a mistake, who do you think should be accountable? The AI company? The user? The engineer?",
    },
    {
      id: "cs-decide-6",
      prompt: "What is the balance between the benefit of AI’s efficiencies, and the risks posed to us, if something goes wrong?",
    },
  ],

  furtherRecommendations: [
    {
      title: "Angus, D. C., et al, … JAMA Summit on AI. (2025). AI, Health, and Health Care Today and Tomorrow: The JAMA Summit Report on Artificial Intelligence. *JAMA*, *334*(18), 1650–1664.",
      url: "https://doi.org/10.1001/jama.2025.18490",
    },
    {
      title: "Dorsey, J. (2025). The erosion of human(e) judgement in targeting? Quantification logics, AI-enabled decision support systems and proportionality assessments in IHL. *International Review of the Red Cross*, *107*(930), 1041–1071.",
      url: "https://doi.org/10.1017/S1816383125100969",
    },
    {
      title: "Johnson, J. (2026). Can AI behave ethically during military crises? Preserving human moral agency. *International Affairs*, *102*(1), 63–83.",
      url: "https://doi.org/10.1093/ia/iiaf191",
    },
    {
      title: "Kuruc, M. (2024). Geopolitics of Artificial Intelligence: Development & Regulation in the Age of AI Race. *SAIS Review of International Affairs*, *44*(2), 47–55.",
      url: "https://doi.org/10.1353/sais.2024.a950956",
    },
    {
      title: "Kwik, J. (2025). Digital Yes-Men: How to Deal With Sycophantic Military AI? *Global Policy*, *16*(3), 467–473.",
      url: "https://doi.org/10.1111/1758-5899.70042",
    },
    {
      title: "Rudin, C., Wang, C., & Coker, B. (2020). [The Age of Secrecy and Unfairness in Recidivism Prediction](https://doi.org/10.1162/99608f92.6ed64b30). *Harvard Data Science Review*, *2*(1).",
      url: "https://doi.org/10.1162/99608f92.6ed64b30",
    },
    {
      title: "Rudin, C. (2019). Stop explaining black box machine learning models for high stakes decisions and use interpretable models instead. *Nature Machine Intelligence*, *1*(5), 206–215.",
      url: "https://doi.org/10.1038/s42256-019-0048-x",
    },
    {
      title: "Schwarz, E. (2024, April 12). Gaza war: Israel using AI to identify human targets raising fears that innocents are being caught in the net. *The Conversation.*",
      url: "https://doi.org/10.64628/AB.qknfkhy6f",
    },
    {
      title: "World Economic Forum. (2025). [AI red lines: the opportunities and challenges of setting limits](https://www.weforum.org/stories/2025/03/ai-red-lines-uses-behaviours/). *World Economic Forum*.",
      url: "https://www.weforum.org/stories/2025/03/ai-red-lines-uses-behaviours/",
    },
    {
      title: "Strickland, E. (2019, April 2). [*How IBM Watson Overpromised and Underdelivered on AI Health Care*](https://spectrum.ieee.org/how-ibm-watson-overpromised-and-underdelivered-on-ai-health-care). *IEEE Spectrum*.",
      url: "https://spectrum.ieee.org/how-ibm-watson-overpromised-and-underdelivered-on-ai-health-care",
    },
  ],

  pageNotes: [
    {
      id: 1,
      text: "Leo XIV. (2026, May 15). [*Magnifica Humanitas: On Safeguarding the Human Person in the Time of Artificial Intelligence*](https://www.vatican.va/content/leo-xiv/en/encyclicals/documents/20260515-magnifica-humanitas.html#Weapons_and_artificial_intelligence). The Holy See.",
    },
    {
      id: 2,
      text: "Stryker, C. (2025, July 8). [*What Is Human In The Loop (HITL)? | IBM*](https://www.ibm.com/think/topics/human-in-the-loop).",
    },
  ],

  disciplinaryExtensions: [
    {
      id: "de-decide-1",
      discipline: "Economics / Markets & Management",
      prompt: "Research algorithmic credit scoring and automated loans. How do these automated systems impact different segments of the population?",
    },
    {
      id: "de-decide-2",
      discipline: "Computer Science / Engineering",
      prompt: "Investigate ‘explainability’ techniques in machine learning. How do these techniques improve transparency for AI systems? What are the limits?",
    },
    {
      id: "de-decide-3",
      discipline: "Global Health / Medicine",
      prompt: "Review the case of IBM Watson’s rollout in Clinical settings. Why did Watson fail? How might the Watson case inform the current conversation about how we roll out AI safely in healthcare contexts? Recommended reading: How IBM Watson Overpromised and Underdelivered on AI Health Care (link in topic resources).",
    },
    {
      id: "de-decide-4",
      discipline: "Religious Studies",
      prompt: "Close reading and discussion of Pope Leo XIV’s Encyclical on AI. What new issues arise related to AI and moral responsibility? Religious ethics?",
    },
  ],

  connectedTopics: [
    {
      topicId: "spy",
      relation: "AI tools rely on our personal data to make decisions, raising concerns about privacy and surveillance",
    },
    {
      topicId: "trust",
      relation: "When AI is embedded into decision-making tools, reliability becomes important because errors can have real-world consequences",
    },
  ],
};
