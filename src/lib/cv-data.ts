// Detailed CV data for Ashokan Kuganathan
// Extracted from actual resume PDF

export interface CVSection {
  category: string;
  content: string;
  keywords: string[];
}

export const cvData: CVSection[] = [
  {
    category: "Personal Info",
    content: "Ashokan Kuganathan is a Full-Stack Web Developer and Software Engineering undergraduate based in Malabe, Colombo, Sri Lanka. Contact: +94-76 195 6682, Email: ashokankuganathan@gmail.com. Available on GitHub and LinkedIn.",
    keywords: ["ashokan", "kuganathan", "personal", "about", "who", "contact", "email", "phone", "colombo", "sri lanka", "location", "github", "linkedin"]
  },
  {
    category: "Education",
    content: "Ashokan is pursuing a BSc (Hons) in Information Technology Specializing in Software Engineering at Sri Lanka Institute Of Information Technology (SLIIT) from 2022 to Present, with a CGPA of 3.03. He completed his secondary education at J / Hartley College (2012-2020) under the Board of Secondary Education, Jaffna.",
    keywords: ["education", "degree", "university", "sliit", "cgpa", "gpa", "3.03", "graduate", "study", "academic", "hartley", "college", "jaffna", "information technology"]
  },
  {
    category: "Work Experience",
    content: "Ashokan is currently working as a Software Engineering Intern at Clevonex in Jaffna, starting from December 2024 to Present.",
    keywords: ["internship", "clevonex", "experience", "work", "software engineering", "job", "december", "2024", "jaffna", "current"]
  },
  {
    category: "E-commerce Project - Clothing Store",
    content: "In 2025, Ashokan developed a fully functional E-commerce Web Application for a clothing store using React, Node.js, Express, MongoDB, JWT, Axios, Tailwind CSS, jsPDF, SweetAlert2, Stripe, VS Code, and Postman. The application features distinct user and admin functionalities. User features include product browsing, filtering, wishlist, ratings, secure checkout with Stripe and Cash on Delivery, order history, tracking, coupon redemption, and profile management with JWT-based authentication. The admin panel enables CRUD operations for products, offers, and vouchers, along with order management, user control, and sales analytics. It includes PDF export for orders, real-time stock validation, and a fully responsive UI using Tailwind CSS with secure role-based access throughout.",
    keywords: ["e-commerce", "clothing", "store", "project", "react", "node.js", "mongodb", "stripe", "payment", "admin", "shopping", "cart", "jwt", "tailwind", "crud", "2025"]
  },
  {
    category: "Sinhala-English Translator Project",
    content: "In 2024, Ashokan developed a Sinhala-English translator application with both text-to-text and image translation capabilities using React, MongoDB, Express, Node.js, Postman, VS Code, Microsoft Translator API, Python, and Flask. The text translation features CRUD operations powered by Microsoft's Text Translator API. The image translation function uses Python pipelining involving preprocessing, text extraction with Tesseract library, translation using Google Translator, and display of translated results.",
    keywords: ["sinhala", "english", "translator", "translation", "image", "text", "python", "flask", "tesseract", "api", "microsoft", "google", "2024", "nlp"]
  },
  {
    category: "Garbage Disposal Application (ECO-R)",
    content: "In 2024, Ashokan developed ECO-R, a comprehensive garbage disposal system with both web and mobile applications. The web application (React, MongoDB, Express, Node.js) features complete CRUD functionality for administrators, allows customers to add recycled products to cart, calculates totals, processes online payments, handles delivery requests, and assigns drivers with full authentication and validation. The mobile application (JavaScript, Firebase, Emulator) includes Firebase database, complete authentication system, location tracking for delivery drivers to find package locations, and CRUD operations to display company products for sale.",
    keywords: ["garbage", "disposal", "eco-r", "recycling", "mobile", "firebase", "delivery", "tracking", "crud", "authentication", "2024", "environmental"]
  },
  {
    category: "Opticals Management System",
    content: "In 2024, Ashokan contributed to the customer support system for an Optical Management System using React, MongoDB, Express, Node.js, Postman, and VS Code. He worked on an e-ticket system where users can create tickets that both users and administrators can read and delete (deletion activates once resolved and viewed). He also implemented CRUD operations for the FAQ section, enabling administrators to create, update, and delete FAQs while ensuring accessibility for both users and administrators.",
    keywords: ["opticals", "optical", "management", "customer support", "e-ticket", "faq", "crud", "2024", "tickets", "support system"]
  },
  {
    category: "Online Help Desk System",
    content: "In 2023, Ashokan developed an Online Help Desk System with E-ticket Booking CRUD operations using Java (JSP, Servlet), Eclipse IDE, Bootstrap, MySQL Workbench, and Apache Tomcat. The system streamlines customer support by enabling users to create E-tickets to solve their problems, featuring an intuitive interface design and efficient backend processing.",
    keywords: ["help desk", "e-ticket", "java", "jsp", "servlet", "mysql", "bootstrap", "apache", "tomcat", "2023", "support"]
  },
  {
    category: "Technical Skills - Languages & Tools",
    content: "Ashokan is proficient in English (Full Professional Proficiency), Tamil (Native Proficiency), and Sinhala (Elementary Proficiency). Developer Tools: Visual Studio Code, GitHub, Postman, Firebase, Figma, Android Studio, Eclipse IDE. Version Control: Git. Frameworks: Angular, .NET, Express.js, React.js, Bootstrap, Tailwind CSS. Cloud/Databases: MongoDB, Firebase, MySQL, SQL Plus, NoSQL.",
    keywords: ["skills", "languages", "tools", "react", "angular", "node.js", "mongodb", "firebase", "git", "github", "tailwind", "bootstrap", "mysql", "express", "vscode", "postman", "figma", "android studio", "eclipse", ".net", "nosql", "sql"]
  },
  {
    category: "Soft Skills",
    content: "Ashokan possesses strong soft skills including Collaboration, Communication, Innovation, Creativity, Analysis, Team Work, Attention to Detail, Organizational skills, and Responsiveness.",
    keywords: ["soft skills", "collaboration", "communication", "teamwork", "creativity", "innovation", "analysis", "attention to detail", "organizational", "responsive"]
  },
  {
    category: "Certifications",
    content: "Ashokan has completed multiple certifications: Getting Started with Git and GitHub (Coursera, 2024), OOPs in JAVA (Great Learning, 2024), Basics of Python (Uniathena Academy, 2024), Introduction to Database SQL (Great Learning, 2024), PHP for Beginners (Great Learning, 2024), Introduction to Javascript (Great Learning, 2024), Front-end Development (Great Learning, 2024), and Basics of Machine Learning Algorithms (Uniathena Academy, 2024).",
    keywords: ["certificates", "certification", "coursera", "great learning", "git", "github", "java", "python", "sql", "php", "javascript", "frontend", "machine learning", "ml", "2024"]
  },
  {
    category: "Extra-curricular Activities",
    content: "Ashokan enjoys Chess, Badminton, Basketball, Football, and Volleyball.",
    keywords: ["extracurricular", "sports", "chess", "badminton", "basketball", "football", "volleyball", "activities", "hobbies"]
  },
  {
    category: "Leadership & Memberships",
    content: "Ashokan held several leadership positions: Member of Board Prefects at College (2017-2020), College Basketball Team Captain (2017-2020), College Chess Team Member (2013-2014), House Captain of College Sports Meet (2019), College Volleyball Team Member (2019-2020), and College Throwball Team Member (2019-2020).",
    keywords: ["leadership", "captain", "basketball", "prefects", "sports", "chess", "volleyball", "throwball", "team", "memberships", "college", "achievements"]
  },
  {
    category: "Career Objective",
    content: "Ashokan is a reliable, self-motivated, well-organized, and open-minded individual seeking opportunities to enhance his experience and make positive contributions to organizations through a software engineering position.",
    keywords: ["career", "objective", "goals", "seeking", "opportunity", "software engineering", "position", "job", "work", "future", "looking for", "motivated"]
  }
];

// Helper function to get all content as a single string
export function getAllCVContent(): string {
  return cvData.map(section => `${section.category}:\n${section.content}`).join('\n\n');
}

// Helper to find relevant sections based on keywords
export function findRelevantSections(query: string, topK: number = 3): CVSection[] {
  const queryLower = query.toLowerCase();
  const scored = cvData.map(section => {
    let score = 0;
    
    // Check if any keywords match
    section.keywords.forEach(keyword => {
      if (queryLower.includes(keyword)) {
        score += 3;
      }
    });
    
    // Check if query words appear in content
    const queryWords = queryLower.split(/\s+/).filter(w => w.length > 3);
    queryWords.forEach(word => {
      if (section.content.toLowerCase().includes(word)) {
        score += 1;
      }
    });
    
    return { section, score };
  });
  
  return scored
    .filter(item => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, topK)
    .map(item => item.section);
}
