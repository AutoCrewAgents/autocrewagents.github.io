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
  freelancer: "https://www.freelancer.com/u/nrajuu07",
  fiverr: "https://www.fiverr.com/mlrajuu",
  github: "https://github.com/AutoCrewAgents",
  // Where "Book a call" buttons go. "#contact" scrolls to the contact section.
  bookCall: "#contact",

  // Short facts under the hero. Figures come from the founder's profiles and his own numbers.
  heroFacts: ["$80,000+ worth of projects delivered", "290+ projects completed", "100% Job Success Score", "6+ years in ML and AI"],

  // Rating line next to the stars in the hero, from the Upwork and Freelancer.com profiles.
  heroRating: "4.9 average rating from 200 client reviews on Upwork, Freelancer.com and Fiverr",

  // Numbers in the proof strip under the hero.
  //   290+: 118 completed Upwork contracts + 80+ projects (his Freelancer.com profile) + 12 reviewed
  //         Fiverr orders (mlrajuu) + about 80 projects on his earlier Fiverr account (his own figure).
  //   100+: reviews scored 4.5 or higher, counted from Upwork work history (62), the 50 newest
  //         Freelancer.com reviews (38) and Fiverr (11).
  //   4.9: review-weighted average of Upwork 4.8 (79), Freelancer.com 4.9 (109) and Fiverr 4.9 (12) = 4.86.
  //   $80,000+ and 95%: the founder's own figures.
  stats: [
    { value: "$80,000+", label: "worth of projects delivered" },
    { value: "290+", label: "projects completed on Upwork, Freelancer.com and Fiverr" },
    { value: "100+", label: "client reviews rated 4.5 stars or higher" },
    { value: "4.9", label: "average rating from 200 client reviews" },
    { value: "95%", label: "project completion rate" },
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
    { title: "AI voice receptionist", problem: "Answers the phone day and night, books the appointment in your calendar, texts a confirmation and sends the front desk a call summary.", tags: ["Voice agent", "Booking"], media: "demos/voice-receptionist.svg", repo: "", live: "demos/voice-receptionist/" },
    { title: "Customer support agent", problem: "Answers customer emails and chats from your help docs and order data, and hands hard cases to a person.", tags: ["Support", "RAG"], media: "demos/support-chatbot.svg", repo: "", live: "demos/support-agent/" },
    { title: "AI sales outreach agent", problem: "Finds leads that fit your customer profile, researches each one and drafts a personal email for you to approve.", tags: ["Sales", "Agent"], media: "demos/sales-outreach.svg", repo: "", live: "demos/sales-agent/" },
    { title: "CRM lead follow-up", problem: "Finds leads in your CRM that have gone quiet, drafts a personal follow-up from their history for you to approve, and books the meeting when they reply.", tags: ["Automation", "CRM"], media: "demos/crm-followup.svg", repo: "", live: "demos/crm-followup/" },
    { title: "Content repurposing agent", problem: "Turns one blog post, podcast or webinar into a LinkedIn post, a short thread, a newsletter blurb and a carousel, then plans them across your week.", tags: ["Content", "Agent"], media: "demos/content-repurposing.svg", repo: "", live: "demos/content-repurposing/" },
    { title: "Multi-agent operations team", problem: "A manager agent splits an order between intake, stock, billing and update agents and checks each step until it is done.", tags: ["Multi-agent"], media: "demos/multi-agent-ops.svg", repo: "", live: "demos/multi-agent-ops/" },
    { title: "WhatsApp chatbot", problem: "Answers customers on WhatsApp day and night, books appointments in the chat and hands the conversation to your team when needed.", tags: ["Chatbot", "WhatsApp"], media: "demos/whatsapp-chatbot.svg?v=2", repo: "", live: "demos/whatsapp-chatbot/" },
    { title: "Document and invoice processing", problem: "Reads invoices and documents as they arrive, pulls out the key fields, checks them against your orders and sends them to your accounting tool.", tags: ["Automation", "Documents"], media: "demos/invoice-processing.svg?v=2", repo: "", live: "demos/invoice-processing/" },
    { title: "Proposal and quote generator", problem: "Turns call notes and your price list into a ready-to-send proposal with a clear quote, for you to check and approve.", tags: ["Sales", "Agent"], media: "demos/proposal-generator.svg?v=2", repo: "", live: "demos/proposal-generator/" },
  ],

  // Profile cards under the reviews: each one previews the founder's real profile on that platform,
  // with the name, title, numbers and photo the profile shows (checked Dec 19, 2026).
  profiles: [
    { source: "upwork", score: "4.8", note: "79 reviews · 100% Job Success", link: "upwork",
      name: "Raju N.", title: "ML & AI Engineer | Computer Vision, Time Series & Deep Learning", place: "India",
      photo: "https://cdn5.f-cdn.com/ppic/311957028/logo/46979405/2ljRV/CROPPED_profile_logo_MBPON_328690aedc5a3b73cb054d1879c97769.png?image-optimizer=force&format=webply&width=240",
      badge: "Identity verified",
      reviews: "79", stats: [["100%", "Job Success"], ["118", "Jobs done"], ["6+ yrs", "Experience"]],
      skills: ["Machine Learning", "Computer Vision", "Deep Learning"] },
    { source: "freelancer", score: "4.9", note: "109 reviews", link: "freelancer",
      name: "Nagaraju", handle: "@nrajuu07", title: "ML & AI Engineer | Computer Vision and Time Series", place: "India",
      photo: "https://cdn5.f-cdn.com/ppic/311957028/logo/46979405/2ljRV/CROPPED_profile_logo_MBPON_328690aedc5a3b73cb054d1879c97769.png?image-optimizer=force&format=webply&width=240",
      badge: "Identity verified",
      reviews: "109", stats: [["92%", "On time"], ["91%", "On budget"], ["2020", "Member since"]],
      skills: ["Python", "Computer Vision", "Time Series"] },
    { source: "fiverr", score: "4.9", note: "12 reviews", link: "fiverr",
      name: "Raju", handle: "@mlrajuu", title: "Deep Learning, Medical Image Analysis, RAG, LLM and Time Series Analysis", place: "India",
      photo: "https://fiverr-res.cloudinary.com/image/upload/f_auto,q_auto,t_profile_original/v1/attachments/profile/photo/95e7b7c15f1da752411aadd434dfe50a-1791260693191/0cfbe394-d515-4fbf-9607-2d52ae158221.png",
      badge: "",
      reviews: "12", stats: [["4.9", "Communication"], ["4.9", "Quality"], ["1 hr", "Avg. response"]],
      skills: ["Deep Learning", "RAG and LLM", "Medical imaging"] },
  ],

  // Client reviews that slide across the page, word for word from the founder's profiles,
  // each with the star score the client gave. Never edit the words.
  //   source: "upwork", "freelancer" or "fiverr"
  //   name, country, cc (two-letter country code for the flag): only where the platform shows them publicly.
  //   Upwork's public reviews show no client name or country, so those read "Verified Upwork client".
  reviews: [
    {"text": "He is a very smart professional who shows a great ability to work under pressure. He solved my task perfectly within the estimated timeframe, and even managed to deliver it ahead of schedule. I recommend him 100% for any computer vision work or project", "score": "5.0", "source": "upwork"},
    {"text": "Nagaraju did a superb job and I am really impressed with his knowledge in ML,\nin addition, He clearly understood the problem.\nI will work with him again.", "name": "Shrikhar", "country": "United States", "cc": "us", "score": "5.0", "source": "freelancer"},
    {"text": "Naga Raju truly EXCELLED in delivering high-quality work with meticulous attention to detail and outstanding professionalism. Collaborating with him was a breeze thanks to his fluent communication and exceptional cooperation. His deep understanding in Data Science & ML made the project a success—highly recommended! 👍", "name": "margaretlu_", "country": "United States", "cc": "us", "score": "5.0", "source": "fiverr"},
    {"text": "I've made best decision by hiring Raju for this project. This is the second time I've hired him and he delivered everything as expected. I have already hired him for another project. This guy is knowledgeable, time efficient and responsive.", "score": "5.0", "source": "upwork"},
    {"text": "Very good freelancer, very intelligent and straight to the task. No time wasting with him, so definitely recommended.", "name": "rocknestltd", "country": "United Arab Emirates", "cc": "ae", "score": "5.0", "source": "freelancer"},
    {"text": "Raju did an excellent job, delivering a well-explained and well-executed project that showcases his great skills in the field. He also provided valuable feedback on my initial ideas, which significantly improved the project's outcome. I highly recommend him 100%.", "score": "4.7", "source": "upwork"},
    {"text": "Nagaraju completed the project before the given deadline and fulfilled all the requirements. He maintained proper communication throughout the project. Highly recommended.", "name": "thetestcase7", "country": "Cyprus", "cc": "cy", "score": "5.0", "source": "freelancer"},
    {"text": "Naga Raju was fantastic to work with! He exceeded my expectations with his attention to detail and professionalism in Data Analytics. His quick responsiveness and commitment to going above and beyond made the entire process seamless. 👍", "name": "nusrat_khan_90", "country": "Australia", "cc": "au", "score": "5.0", "source": "fiverr"},
    {"text": "Raju was able to meet all the expectation right on time. Excellent work, will definitely hire him again for future projects.", "score": "5.0", "source": "upwork"},
    {"text": "Good work , really appreciate the effort. All the modification were done as required and suggestions were accepted .", "name": "apinundkerddonfa", "country": "Thailand", "cc": "th", "score": "5.0", "source": "freelancer"},
    {"text": "Nagaraju is a skilled AI/ML developer. Understands everything quickly and executes it effortlessly. Will hire again.", "score": "5.0", "source": "upwork"},
    {"text": "Nice guy, did everything asked for. Good knowledge of R and data science", "name": "GunnersAFC", "country": "United Kingdom", "cc": "gb", "score": "5.0", "source": "freelancer"},
    {"text": "Nagaraju did an excellent job and He is an excellent Python programmer, in addition, He clearly understood the problem statement very quickly. I hope to work with him again.", "score": "5.0", "source": "upwork"},
    {"text": "Nagaraju exhibited outstanding quality of work in his recent classification project, showcasing strong problem-solving skills and a deep understanding of machine learning concepts. His communication was excellent, ensuring that project requirements were met. He maintained a high level of professionalism throughout the project, meeting deadlines and collaborating effectively with the team.", "name": "barnia2001", "country": "Italy", "cc": "it", "score": "5.0", "source": "fiverr"},
    {"text": "I am very happy with his work. He explained all the processes and gave valuable insight into my data set. 10/10", "score": "5.0", "source": "upwork"},
    {"text": "He successfully deploy the model on Machine Learning in Spatio-Temporal Analysis.", "name": "omike95", "country": "Vietnam", "cc": "vn", "score": "4.6", "source": "freelancer"},
    {"text": "Great work! I tested out multiple freelancers for my project and I found Dasari to give the best results. Impressive work!", "score": "5.0", "source": "upwork"},
    {"text": "He delivered it on time and with all the requirements that were given. I will recommend others who want projects in Machine Learning to give it to him.", "name": "yaswanthvarma08", "country": "India", "cc": "in", "score": "5.0", "source": "freelancer"},
    {"text": "He is a professional export and did an excellent job. He produced a high-quality product in a short time. Recommended!", "score": "5.0", "source": "upwork"},
    {"text": "Dasari Naga Raju is a good data scientist, willing to go the extra mile as per project demand. Thank you.", "score": "5.0", "source": "upwork"},
  ],
};
