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

  // Client reviews. Paste only real reviews, word for word, from Upwork.
  // While this list is empty, the site points visitors to the reviews on Upwork.
  quotes: [],
};
