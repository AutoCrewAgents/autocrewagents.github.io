// =====================================================================
//  EDIT THIS FILE TO CHANGE THE SITE
//
//  All text, links, demos and numbers on the site come from here.
//  Anything that starts with "EDIT:" shows with a dashed orange outline
//  so you can spot it. Replace the whole text to remove the outline.
// =====================================================================

window.SITE = {
  name: "AutoCrew Agents",

  tagline:
    "We build AI agents, chatbots and automations that work like an extra crew beside your team, handling the repetitive work every day.",

  // Contact. Leave email "" to hide the email form and send people to Upwork instead.
  email: "",
  upwork: "https://www.upwork.com/freelancers/~019b0330a03612c4c7",
  github: "https://github.com/AutoCrewAgents",
  // Where "Book a call" buttons go. "#contact" scrolls to the contact section.
  bookCall: "#contact",

  // Short facts under the hero. Figures come from the founder's Upwork profile.
  heroFacts: ["100+ projects delivered", "100% Job Success Score", "6+ years in ML and AI"],

  // Rating line next to the stars in the hero, from the Upwork profile.
  heroRating: "4.8 average from 79 client reviews on Upwork",

  // Numbers in the "Track record" section, from the Upwork profile (Dec 2026).
  stats: [
    { value: "118", label: "completed Upwork contracts" },
    { value: "100%", label: "Upwork Job Success Score" },
    { value: "79", label: "client reviews on Upwork" },
    { value: "4.8", label: "average client rating" },
  ],

  // Services. icon: chat | agent | flow | model
  services: [
    {
      icon: "chat",
      title: "AI chatbots",
      text: "Website and WhatsApp assistants that answer from your own documents, book appointments and hand hard questions to a person.",
      points: ["Trained on your FAQs and docs", "Works on web, WhatsApp and Slack", "Shows its sources"],
      price: "Fixed quote after a free call",
    },
    {
      icon: "agent",
      title: "AI agents and RAG",
      text: "Agents that search your files, call your tools and finish multi-step work, from one agent to a team of agents.",
      points: ["Search across PDFs, sheets and wikis", "Connects to CRM, email and APIs", "Human approval where it matters"],
      price: "Fixed quote after a free call",
    },
    {
      icon: "flow",
      title: "Workflow automation",
      text: "Leads, invoices, emails and reports that move between your tools without copy and paste.",
      points: ["Email and inbox triage", "Document and invoice extraction", "Scheduled reports"],
      price: "Fixed quote after a free call",
    },
  ],

  // Tools shown in the strip under services.
  tools: ["Python", "LLM APIs", "RAG", "Vector search"],

  // Demo builds. For each one:
  //   media: picture or video in the repo (the demos folder holds a designed thumbnail for each)
  //   repo:  link to the demo's code on GitHub; "" shows "Code coming soon"
  //   live:  link to a live version; "" hides the button
  demos: [
    { title: "AI voice receptionist", problem: "Answers the phone day and night, books the appointment in your calendar, texts a confirmation and sends the front desk a call summary.", tags: ["Voice agent", "Booking"], media: "demos/voice-receptionist.svg", repo: "", live: "" },
    { title: "Customer support agent", problem: "Answers customer emails and chats from your help docs and order data, and hands hard cases to a person.", tags: ["Support", "RAG"], media: "demos/support-chatbot.svg", repo: "", live: "demos/support-agent/" },
    { title: "AI sales outreach agent", problem: "Finds leads that fit your customer profile, researches each one and drafts a personal email for you to approve.", tags: ["Sales", "Agent"], media: "demos/sales-outreach.svg", repo: "", live: "demos/sales-agent/" },
    { title: "CRM lead follow-up", problem: "Puts every new form lead into HubSpot or GoHighLevel and sends an email and a text within a minute, so no lead goes cold.", tags: ["Automation", "CRM"], media: "demos/crm-followup.svg", repo: "", live: "" },
    { title: "Content repurposing agent", problem: "Turns one Zoom call or video into a LinkedIn post, a newsletter, short captioned clips and a blog draft.", tags: ["Content", "Agent"], media: "demos/content-repurposing.svg", repo: "", live: "" },
    { title: "Multi-agent operations team", problem: "A manager agent splits an order between intake, stock, billing and update agents and checks each step until it is done.", tags: ["Multi-agent"], media: "demos/multi-agent-ops.svg", repo: "", live: "" },
    { title: "WhatsApp chatbot", problem: "Answers customers on WhatsApp day and night, books appointments in the chat and hands the conversation to your team when needed.", tags: ["Chatbot", "WhatsApp"], media: "demos/whatsapp-chatbot.svg?v=2", repo: "", live: "" },
    { title: "Document and invoice processing", problem: "Reads invoices and documents as they arrive, pulls out the key fields, checks them against your orders and sends them to your accounting tool.", tags: ["Automation", "Documents"], media: "demos/invoice-processing.svg?v=2", repo: "", live: "" },
    { title: "Proposal and quote generator", problem: "Turns call notes and your price list into a ready-to-send proposal with a clear quote, for you to check and approve.", tags: ["Sales", "Agent"], media: "demos/proposal-generator.svg?v=2", repo: "", live: "" },
  ],

  // Client reviews, word for word from the founder's Upwork profile (feedback on completed contracts).
  // project = the contract title as Upwork shows it. Upwork does not show the client's country here, so none is listed.
  // Paste only real reviews; never edit the words.
  reviews: [
    { text: "He is a very smart professional who shows a great ability to work under pressure. He solved my task perfectly within the estimated timeframe, and even managed to deliver it ahead of schedule. I recommend him 100% for any computer vision work or project", project: "Computer Vision Engineer for Anomaly Detection (YOLOv10 + Autoencoders)", score: "5.0", year: "2026" },
    { text: "Naga Raju did an outstanding job on our Data Analytics project. His professionalism and attention to detail exceeded our expectations, and he was incredibly cooperative and quick to respond whenever needed. Working with Naga Raju was a breeze – he truly went above and beyond!", project: "CNN Model development for table tennis stroke prediction", score: "5.0", year: "2025" },
    { text: "I've made best decision by hiring Raju for this project. This is the second time I've hired him and he delivered everything as expected. I have already hired him for another project. This guy is knowledgeable, time efficient and responsive.", project: "Converting R Code to Python for Data Analysis", score: "5.0", year: "2025" },
    { text: "Raju did an excellent job, delivering a well-explained and well-executed project that showcases his great skills in the field. He also provided valuable feedback on my initial ideas, which significantly improved the project's outcome. I highly recommend him 100%.", project: "Data Scientist Needed for Demand Forecasting Model Comparison", score: "4.7", year: "2024" },
    { text: "It was good experience working with Raju - he quickly wrapped up our project as per the delivery schedule and stuck to the scope. We had provided a detailed document and his code fully met the project requirements. My team members and I already have another project lined up for him. We are looking forward to utilizing his coding expertise. Thank you for helping us.", project: "Advanced DSP Methods for EEG Signals", score: "5.0", year: "2024" },
    { text: "Nagaraju exhibited outstanding quality of work in his recent classification project, showcasing strong problem-solving skills and a deep understanding of machine learning concepts. His communication was excellent, ensuring that project requirements were met. He maintained a high level of professionalism throughout the project, meeting deadlines and collaborating effectively with the team", project: "X-ray classification using machine learning and deep learning", score: "5.0", year: "2024" },
    { text: "Great work! I tested out multiple freelancers for my project and I found Dasari to give the best results. Impressive work!", project: "Predict Weather Data Using Trained Model for Next 5 Years", score: "5.0", year: "2023" },
    { text: "Raju delivered good work on this biomedical machine learning project and I enjoyed working with him. His communication was top-notch, he met all deadlines, and his skills were reasonably strong. I enjoyed working with Raju and will likely have additional jobs for him in the future.", project: "Machine Learning Expert for Blood and Cancer Cell Classification and Feature Analysis", score: "5.0", year: "2024" },
    { text: "Nagaraju is very passionate about new projects and conducted thorough research to meet my request. He is highly skilled in Machine Learning and Deep Learning projects. I would definitely recommend him for such work, as he did a great job.", project: "Predictive Analysis on TQM Organization Performance using Machine Learning", score: "5.0", year: "2024" },
    { text: "Working with Nagaraju was great. He was accessible and extremely collaborative on this project. He completed all milestones quickly and ahead of schedule. I will definitely go back to him for my next project.", project: "Aspect based Sentiment Analysis", score: "5.0", year: "2021" },
    { text: "He did the job pretty fast and I did not have trouble understanding the code he wrote because it was pretty clean. I will work with him again in the future.", project: "VAE(Variational Autoencoder) Model Development and Implementation", score: "5.0", year: "2024" },
    { text: "He has excellent ML skills. Even with the limited data, he has done his job perfectly on time.\nHe has good communications skills. I would highly appreciate his work and recommend Nagaraju.", project: "Historical Water Usage Data", score: "5.0", year: "2021" },
  ],
};
