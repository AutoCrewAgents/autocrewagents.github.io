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
    {
      icon: "model",
      title: "Machine learning models",
      text: "Custom models for forecasting, computer vision and signals, validated on your data with clear reports.",
      points: ["Forecasting and anomaly detection", "Image classification and detection", "Medical and pathology imaging"],
      price: "From $50 an hour, or fixed price",
    },
  ],

  // Tools shown in the strip under services.
  tools: ["Python", "PyTorch", "TensorFlow", "scikit-learn", "XGBoost", "OpenCV", "LLM APIs", "RAG", "Vector search"],

  // Demo builds. For each one:
  //   media: picture or video in the repo (the demos folder holds a designed thumbnail for each)
  //   repo:  link to the demo's code on GitHub; "" shows "Code coming soon"
  //   live:  link to a live version; "" hides the button
  demos: [
    { title: "Customer support chatbot", problem: "Answers order and FAQ questions from a shop's help docs day and night, and hands hard cases to a person.", tags: ["Chatbot", "RAG"], media: "demos/support-chatbot.svg", repo: "", live: "" },
    { title: "Chat with your documents", problem: "Ask contracts or reports a question in plain English and get the answer with the page it came from.", tags: ["RAG", "Documents"], media: "demos/chat-with-pdfs.svg", repo: "", live: "" },
    { title: "Lead qualification agent", problem: "Reads every new form lead, scores it, and sends the hot ones straight to sales with a booking link.", tags: ["Agent", "Sales"], media: "demos/lead-qualification.svg", repo: "", live: "" },
    { title: "Multi-agent research assistant", problem: "A researcher, an analyst and a writer agent work together to turn a question into a sourced report.", tags: ["Multi-agent"], media: "demos/multi-agent-research.svg", repo: "", live: "" },
    { title: "Email triage automation", problem: "Sorts the inbox into billing, sales and support, drafts replies, and logs requests to a sheet.", tags: ["Automation", "Email"], media: "demos/email-triage.svg", repo: "", live: "" },
    { title: "Invoice data extraction", problem: "Pulls vendor, dates, tax and totals out of invoice PDFs and into a clean spreadsheet.", tags: ["Document AI"], media: "demos/invoice-extraction.svg", repo: "", live: "" },
    { title: "Appointment booking bot", problem: "Finds a free slot, books it in chat and sends a reminder, so the front desk stops playing phone tag.", tags: ["Chatbot", "Scheduling"], media: "demos/booking-bot.svg", repo: "", live: "" },
    { title: "Sales forecasting model", problem: "Predicts the next weeks of sales from order history, with a range, so stock and staff can be planned.", tags: ["ML", "Time series"], media: "demos/sales-forecast.svg", repo: "", live: "" },
    { title: "Pathology slide analysis", problem: "Scores tissue tiles in a slide image and highlights regions for a pathologist to review first.", tags: ["Computer vision", "Healthcare"], media: "demos/pathology-classifier.svg", repo: "", live: "" },
    { title: "Product defect detection", problem: "Spots cracks and dents on parts from a camera feed and flags them before they ship.", tags: ["Computer vision", "Manufacturing"], media: "demos/defect-detection.svg", repo: "", live: "" },
  ],

  // Client reviews. Paste only real reviews, word for word, from Upwork.
  // While this list is empty, the site points visitors to the reviews on Upwork.
  quotes: [],
};
