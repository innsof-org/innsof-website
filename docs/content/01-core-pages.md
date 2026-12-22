# Innsof v1 — Core Content Inventory (Razor views → Next.js migration)

Source: `C:\Users\walee\Documents\Innsof` (ASP.NET Core MVC, attribute routing). Product pages (`/product/*`) and module pages (`/module/*`) are served by `ProductController`/`ModuleController` and are NOT covered here (out of scope for this file).

> Security note: credentials are present in config (`appsettings.json`: `EmailSettings`, `SmsSettings`, `ReCaptcha` sections) **and hard-coded in source** (`Controllers/HomeController.cs` has reCAPTCHA site/secret key constants). None are copied here. Rotate the secrets when the old site is retired, and keep new ones in env vars.

---

## Global layout (`Views/Shared/_Layout.cshtml`)

### Head / SEO
- Title pattern: `{ViewBag.Title} - Innsof`; fallback `Innsof - Ultimate Healthcare Business Solutions`.
- Default meta description: "Innsof provides advanced Clinic Management Software and pharmacy software to improve your health operation in Qatar and India."
- Keywords: `{ViewBag.ProductKeyword}` + "pos software,clinic software,hospital management system,emr,financial,retail,ecommerce,erp,inventory,sales,hrms,procurement,lab,lims,pharmacy".
- Canonical: `ViewBag.CanonicalUrl` or the request URL. Same value is used for og:url / twitter:url.
- OG + Twitter (`summary_large_image`) tags; image is always `https://innsof.com/images/innsof-emr-tab.png`. twitter:domain `innsof.com`.
- Favicon: `/favicon.png`.
- Google Tag Manager: container `GTM-N7QV3X56` (head script + noscript iframe).
- Fonts: Google Fonts **Open Sans** (300–800, italics) and **Lato** (100–900, italics).

### Header
- Logo: `/images/logo.svg` → `/` (empty alt text).
- Desktop nav, in order:
  - Home `/`
  - About `/aboutus`
  - Product `/product` (hover dropdown):
    - Innsof Pharma `/product/pharma`
    - Innsof Medcare `/product/medcare`
    - Innsof HRMS `/product/hrms`
    - Innsof E-commerce `/product/ecommerce`
    - Innsof Retail POS `/product/pos`
    - Innsof Doctor EMR `/product/emr`
    - Innsof Financials `/product/financial`
    - Innsof RIS `/product/rims` (the label says RIS but the slug is "rims")
    - Innsof LIMS `/product/lims`
  - Services `/service`
  - Careers `/careers`
  - Contact `/contactus`
  - Blog `/blog`
- Right side: search icon `/images/search-btn.svg` → `#` (**placeholder**; the search box markup is commented out). "Sign Up" button → `/signup`.
- Mobile: hamburger `/images/menu.svg` opens a Bootstrap offcanvas (right side). Its links are Home, About, Product, Services, **Contact, Careers** (order swapped compared with desktop), "Blogs" (plural; desktop says "Blog"). There is no product submenu on mobile.

### Footer
- Logo `/images/footer-logo.svg`.
- Tagline: "Stay on top of the latest in healthcare tech by following us on social media!"
- Social links (all open in a new tab):
  - Facebook `https://www.facebook.com/innsof` (`/images/socialicons-1.svg`)
  - (icon 2 is commented out, likely Twitter/X: `/images/socialicons-2.svg`)
  - Instagram `https://www.instagram.com/innsofsoftware/` (`socialicons-3.svg`)
  - LinkedIn `https://www.linkedin.com/company/innsof/mycompany/` (`socialicons-4.svg`). This is an admin "mycompany" URL; the public URL should be `/company/innsof/`.
  - YouTube `https://www.youtube.com/@Innsof` (`socialicons-5.svg`)
- Column **Company**: About Us `/aboutus`, Innsof Cutting Edge `/#cuttingedge`, Our Specialities `/#ourspecilaty` (sic), Contact Us `/contactus`, Careers / Jobs `/careers`, Blog `/blog`.
- Column **Products**: Innsof Pharma, Innsof Medcare, Innsof HRMS, Innsof Retail POS, Innsof E-commerce, Innsof Financials. EMR, RIS and LIMS are missing from the footer.
- Column **Services**: Software Consulting, Web Applications, Mobile Apps, Data & Analytics. **All four go to `/service`** (no anchors or detail pages).
- Bottom bar: "©{current year} Innsof Pvt Ltd. All Right Reserved" (sic: "Right").

### Offices (repeated as a tab block on Home, About, Contact and Team)
Tabs use flag icons `/images/india.svg`, `qatar.svg`, `UAE.svg`, `kuwait.svg`, `saudi.svg`. Each tab has the headings ADDRESS / CONTACT NUMBER / EMAIL.

| Country | Address | Phone | Email |
|---|---|---|---|
| India (default tab) | 2420, Hilite Business Park, Fourth Floor - Tower 2, Kerala, Calicut - 673014 | +91 773 644 3777 | info@innsof.com |
| Qatar | Po box: 30442, Office no: 2, building 28, Street 840, Zone 24, Rawdhat Al Khail, Doha – Qatar | +974 3332 4468 | info@innsof.com |
| UAE | Post box 331131, Sharjah, UAE | +971 50972 7479 | info@innsof.com |
| Kuwait | Office No. 6, Nader Al Dabbous Building, Next to Center Point, Fahaheel, Kuwait | +965 5025 2575 | info@innsof.com |
| Saudi Arabia | Jeddah, Saudi Arabia (KSA) | +966 5908 84490 | info@innsof.com |

- Address links are `href="#"` everywhere (**placeholder**; they should link to maps).
- `tel:` links contain spaces and no `+` (for example `tel:91 773 644 3777`); normalise them to E.164.
- Phone number formatting is inconsistent (`+971 50972 7479`, `+966 5908 84490`).
- On the Team page, phone and email are `href="#"` (not `tel:`/`mailto:`).
- About page India tab label has a stray pipe: "|India".

### "Lets Work Together" block (follows the offices tabs)
- Heading "Lets Work Together" (missing apostrophe). Paragraph: "Get in touch with us to discover how our cutting-edge solution can revolutionize your business for the future".
- Home/About: a "Contact Us" button → `/contactus`; the inline form is hidden (`d-none`).
- Team page: the inline form is **visible but non-functional** (inputs with no `name`, Submit `href="#"`).
- Contact page: the real form (see Contact).

### "Let’s Get Talking!" CTA band (Careers, Service, Service Details)
- "Let’s Get Talking!" / "Are you looking to take your pharmacy or clinic to the next level? Do you want to serve your customers better and expand your reach? It’s time to implement Innsof!" / button "Contact Us" → `/contactus`.

### Scripts / libraries
- Bootstrap **5.2.3** (CSS + JS from the jsDelivr CDN), Popper 2.11.6.
- Swiper **11** (CDN); all initialisation is in `/js/site.js`.
- jQuery (`/lib/jquery`) is used only by the Profile page.
- Per-page CSS: `common.css`, `home-page.css`, `about-page.css`, `career-page.css`, `contact-us.css`, `team-page.css`, `service-page.css`, `module-inner-page.css`, `blog-detail.css`, `sign-up.css`, `pdf-page.css`.
- Google reCAPTCHA v2 (`api.js`) is loaded only on the Contact page.
- Swiper configs (site.js):
  - `.banner-swiper`: loop, speed 7000, autoplay 3000 ms
  - `.business-swiper`: loop, speed 3500, autoplay 1000 ms, pagination
  - `.testi-banner-thumb`: 4 per view, freeMode (thumbs)
  - `.testi-banner-img`: loop, navigation, thumbs linked to the thumb swiper
  - `.service-swiper`: 3/2/1 per view at 1024/768/0, autoplay 1000 ms, speed 3500, clickable pagination
  - `.client-wrap`: autoplay 5000 ms (not used in these views)
  - `.mySwiper`: mobile testimonials, navigation
  - `.teamlead-swiper`: 4/3/2/1 per view, autoplay 2000 ms, pagination
  - Note: every config is assigned to the same `var swiper`. The testimonial thumbs only work because of declaration order.
- Static assets in `wwwroot`:
  - PDFs `profile.pdf`, `pharma.pdf`, `medcare.pdf`, `hrms.pdf`, `lims.pdf`
  - `videos/hms.mp4`
  - `robots.txt`
  - `sitemap.xml` (19 URLs, including `/signup`, `/signin` and `/service/details`; `/blog` is not listed)

### Backend (`Program.cs`, `HomeController`, `Helpers/Notification.cs`)
- `AddControllersWithViews`, `AddReCaptcha(config "ReCaptcha")`, static files, CORS, routing, default route `{controller=Home}/{action=Index}/{id?}`. Error handler `/Home/Error`. There is no auth middleware, database or CMS.
- `Notification.SendEmail`: SMTP with SSL. Host, port, sender email/name and an app password come from `EmailSettings` (credentials present in config). Supports To/CC/BCC and attachments; the body is sent as HTML.
- `Notification.SendSMS`: posts JSON to the **Ooredoo** SMS API (Qatar). On a failed status or an exception it falls back to **ExpertTexting** (`SmsSettings:Ooredoo:*` / `SmsSettings:ExpertTexting:*`, credentials present in config). **Not called anywhere** in these controllers.
- `Entities/Communication.cs` defines `SMSEntity`, `WatsAppEntity` (sic), `EmailEntity` and `EmailRecipientEntity` (Name, Email, isCC, isBCC). **WhatsApp has an entity only: there is no sender implementation.**
- `HomeController.VerifyCaptcha` (manual Google siteverify call) is dead code. The `[ValidateReCaptcha]` attribute does the check instead.

---

### Page: Home (`/` and `/index`)
**Purpose:** Marketing landing page for pharmacy/clinic ERP.
**SEO:** Title "Best Pharmacy software and clinic management Software". Description = the default description. Keywords "pharmacy software,pharmacy software in india,clinic software,emr,healthcare erp,pharmacy management system in india". Canonical `https://innsof.com/`.

1. **Hero slider** (`.banner-swiper`, autoplay, 3 slides). Each slide has a "Gets Started" button (sic) → `#` (**placeholder**).
   - Slide 1: eyebrow "Decoding Excellence For Healthcare"; **H1** "Top Pharmacy and Clinic Management **Software**"; "Secure, smart, and insightful solutions that help deliver improved healthcare, enable better decision-making, cut costs, and save lives." Image `/images/home/banner1.png`.
   - Slide 2: "Bringing infinite possibilities to your business"; H2 "Cutting-Edge ERP Software for **Pharmacies and Clinics**"; "Reduce overhead costs, eliminate disparate systems, and boost revenues with our reliable, secure, and comprehensive ERP solutions." `/images/home/banner2.png`.
   - Slide 3: "Revolutionize your Pharmacy and Clinic"; H2 "Extensive, Future-Ready **Healthcare ERP Software**"; "Revolutionize patient care, front office optimization, and revenue growth with reliable, comprehensive, and integrated solutions." `/images/home/banner3.png`.
   - Commented out: the old video hero `/images/banner-vid.mp4` and the mobile image `/images/mob-home-banner.png`.
2. **Our Products**
   - Eyebrow "Our Products"; H2 "Improving Healthcare Experiences / Promoting Optimal Outcomes."
   - "People-centric business processes, state-of-the-art technology and innovative thinking enabled us to create disruptive ecosystems that helps transform traditional healthcare businesses."
   - Cards:
     - **Pharma**: "Exclusive ERP solution for wholesale and retail pharmacies". Icon `/images/product-icon-1.svg`. Button "Explore Now" → `/product/pharma`.
     - **Medcare**: "Exclusive ERP solution for Healthcare medical centers and Clinics". Icon `/images/product-icon-2.svg`. Button "Explore Now" → `/product/medcare`.
     - Note: each card is an `<a>` with a `<button>` nested inside, which is invalid HTML.
   - CTA "Explore More Products" → `/product`.
   - Right side: autoplay/loop/muted video `/images/product-page-side.MP4`.
3. **About Us**
   - Eyebrow "About Us"; H2 "Transform the Way your / Clinic and Pharmacy Functions".
   - "Reinvent your healthcare business with a complete technology platform from Innsof that delivers unparalleled experiences for patients and healthcare professionals."
   - Value bubbles:
     - Innovation: "We constantly innovate to deliver enhanced tools that elevate the patient experience." (`leade-bubble-icon-4.svg`)
     - Excellence: "Innsof is committed to the highest standards in every aspect of our work." (`-5`)
     - Expertise: "In-depth experience in the healthcare sector allows us to anticipate your needs and provide the right solutions." (`-1`)
     - Personalized: "Our solutions are customer focused, so that you get bespoke solutions for your unique business challenges." (`-2`)
     - Ethics: "We firmly believe in ethical practices and promote the same through our solutions." (`-6`)
   - Counters: **20+** years Experience · **1000+** Happy Users.
   - "Innsof is a technology solutions provider that offers innovative, intuitive, secure business solutions for the healthcare industry. We draw upon our 20+ years of professional experience to design a robust and feature-rich suite of applications that empower our clients. We provide end-to-end solutions with a wide range of applications for web and mobile platforms."
   - **Vision:** "To be the global leader in healthcare technology solutions through innovation and advance health equitably."
   - **Mission:** "We are committed to improving healthcare experiences for patients, insurers, and healthcare professionals by integrating disparate systems, streamlining operations, simplifying complex workflows and collecting data in a secure manner. Our approach ensures ethical practices, and we use cutting-edge technology to deliver the best results to our customers. This will help improve access to information, deliver enhanced patient care, and reduce the costs involved. We are on a mission to help ensure improved patient outcomes and better revenues for healthcare service providers."
4. **Innsof Cutting Edge** (`#cuttingedge`)
   - Desktop: a full-width video `/images/cutting edge.mp4` (the filename has a space). The commented-out alternative image is `/images/innsof-cutting-edge.png`.
   - Mobile variant (**duplicate id `cuttingedge`**): H2 "Innsof cutting edge"; "Powerful solutions that simplify your business process". List:
     - INNOVATION: "Incredible innovative solutions for amazing results"
     - NETWORKING: "Networking with stakeholders focusing on achieving the utmost satisfaction"
     - NEWGEN: "Discovering the fastest and most powerful"
     - SUSTAINABILITY: "Environmentally friendly, working towards a secure future"
     - OPTIMISM: "Committed professionals, dedicated to finding solutions to even the most challenging problems"
     - FASCINATION: "Inspiring team who value your business"
   - Icons `/images/cutting-edge-icon*.svg`. NETWORKING and NEWGEN reuse `-icon-2`.
5. **Our Specialties** (`#ourspecilaty`)
   - "Gain actionable insights, deliver exemplary services, and enhance revenues with our expert solutions." Displayed as a `.business-swiper` slider (autoplay, pagination).
   - Slides:
     - **Business Domain Expertise** / "Expertise in Business Processes that Empowers our Clients" / "Our profound knowledge of the intricacies of the healthcare industry enables us to deliver cutting-edge solutions to our clients. Empowered with innovative, result-oriented, and unified software solutions, our clients gain invaluable insights, extend their capabilities, and gain a competitive edge that helps them forge ahead to craft their success story." (`/images/business-slider.png`)
     - **Technical Expertise** / "Elite Squad of Tech Wizards at Your Service" / "Innsof software could just be the catalyst that radically transforms your business, taking it to new heights. Our expertise in everything tech allows us to build robust, secure, and customizable solutions that help you achieve your business goals quicker and better. Leverage our technical expertise to facilitate seamless transactions that are guaranteed to satisfy the most demanding customers." (`business-card-2.png`)
     - **Superior Customer Experience** / "Helping you Redefine Customer Experience" / "We put your needs at the core and help you put your customers’ needs front and center. Intuitive and seamless, our software helps you ensure customer satisfaction like never before. Deliver exceptional care and ensure improved patient outcomes by unleashing the limitless potential of technology and leveraging the insights to take smart, data-driven decisions." (`business-card-4.png`)
     - **Business Ethics** / "Zero Compromise on our Values" / "At Innsof, we are committed to providing 100% ethical solutions to your business problems. We are committed to honoring our promises and guarantee through honorable and transparent conduct. Our entire team is held accountable and to the highest professional standards. We’ve carved a niche for ourselves in the market for our unwavering business ethics and we strive to uphold those values at all times." (`business-card-3.png`)
   - CTA "View All Specialities" → `/service`.
6. **Testimonials**
   - Desktop: eyebrow "Testimonials", H2 "What Our Clients Say". The mobile version says "What Our Clients **Says**" (typo).
   - "Don’t believe us - take a look at what our customers have to say about our technology and expertise!"
   - Desktop uses a main slider + thumbs + prev/next. Mobile uses `.mySwiper` with a different order and icons. Every testimonial shows a 5-star image `/images/testi-slider-star.png`.
   - **Raf Healthcare** (`/images/raf-health.png`; mobile icon `raf-icon-mobile.svg`): "Innsof Pharma ERP is very user friendly and simple to use. It has helped us save a lot of time and effort as many tedious activities are now automated. What we especially liked is the fantastic reports feature. It allows us to generate different types of reports using many filters. Since we have multiple outlets and distribution channels, we were finding it a bit difficult to manage it efficiently. All this changed once we implemented Innsof Pharma."
   - **Wellcare Pharmacy Qatar** (desktop spells it "qatar"; `/images/wellcare-testi.png`; mobile `testi-mobile-slider-icon.svg`): "When we were facing issues in our pharmacy stores because of siloed information, paper trails, and multiple systems, we considered an all-in-one solution. We looked at many different providers before we settled on Innsof. They listened to what we wanted, what our goals were, and what our problems were, and then they showed us how they would resolve our pain points. They explained how they would integrate all the data and streamline our processes, and we were willing to go with their platform. Their pricing is extremely cost-effective as well. Today, we have been using their solution for 10+ years and we are more than happy with their service. The team was brilliant in making all the last-minute changes we wanted and they provide us tech support even after implementation. We highly recommend Innsof to anyone who wants a healthcare ERP system."
   - **Oxotronix** (`/images/oxotronix.png`; `oxotronix-icon-mobile.svg`): "As the leading provider of medical equipment in Qatar, we needed a comprehensive solution for our business that would reduce our admin work and help us focus on meeting customer requirements. We found the perfect answer in Innsof ERP. It helps us to manage our stock better, track orders and deliveries, and helps us keep our customers happy. It has definitely helped us work faster and saved duplication of work."
   - **Allevia Clinic** (`/images/alivia-clinic.png`; `allievia-mobile-icon.svg`): "We have been using Innsof Medcare for the past 5 years. It is very user-friendly, and we can see the entire information about the patient like their previous visits, medical history, vitals, lab reports, radiology reports, medications prescribed, procedures recommended etc. We can also see the history of the patient’s consultations with different doctors. It has helped us in reducing the wait time for patients and advance the queue smoothly, both for doctor consultations, and for sample collection. Digitization of all appointments, patient information, reports, and verification help us to save a lot of time that used to be previously spent on such administrative work. Innsof Medcare provides a complete solution for our clinic, and it brings doctors, receptionists and lab and radiology staff all on the same page where patients are concerned, reducing errors, and speeding up the process. This has enabled us to provide better care for our patients, and their improved satisfaction has helped our reputation and revenue to increase." (Mobile says "past **5+** years": inconsistent.)
   - **Raf Pharmacy** (`/images/raf-pahramacy.png`; `raf-pahramacy-icon-mobile.svg`): "We decided to go with Innsof Pharma because we understood that it is foolproof from the demo. The Innsof team was very accommodating of our requirements and we have been able to ensure accurate order capturing and timely delivery of medicines thanks to the software. The team also provides excellent support in the rare times we encounter issues. We are quite sure that Innsof is one of the reasons for our success and growth."
   - Thumbs: `client-icon.svg`, `client-icon-2.svg`, `client-icon-1.svg`, `client-icon-3.svg`, `client-icon.svg`. The first icon is reused, so the thumbs don't match the clients one-to-one.
7. **Our Services** (`.service-swiper` carousel)
   - Eyebrow "Our Services"; H2 "Value added services that enable our discerning customers **attain real value**".
   - **Web Applications** (`/images/web-appliction-imgae.png`): "Innsof web application for pharmacy management helps you keep track of medicines and replenish them in time so that you never run short. Configure reorder levels and automate ordering with trusted vendors. Maintain comprehensive records of patients and vendors and access information whenever you need. Guaranteed confidentiality and security of patient information with our cloud deployment, quicker billing, efficient employee management, and streamlined operations help cut costs and increase efficiency and profitability."
   - **Mobile Applications** (`/images/service-card.png`): "Now stay connected with work on the go, wherever you are, with our cutting-edge mobile solutions for your healthcare service. Our in-depth expertise in healthcare ERP and mobile platforms combine to bring you fast, secure, and effective apps that help you save time and boost efficiency. Whether it’s accessing patient information or placing orders for medicines on an urgent basis, you can do it with just a few taps on your phone or tablet."
   - **Data and Analytics** (`/images/data-anyltices.png`): "Gain actionable insights into your healthcare business with our data and analytics service. Know what to order at what time and in what quantity, how to price your services, and understand your market well. Optimize productivity of your staff, cut costs, and maximize ROI. Analyze buying patterns, leverage predictivity models, and make informed decisions that have positive impacts on your bottom line, and eventually, increase customer satisfaction."
   - **Software Consulting** (`/images/softwear-consulting.png`): "INNSOF software consultants help companies in end-to-end software consultancy; identify the root cause of their business problems, and design a powerful software solution using value-added, emerging technologies, and implement it efficiently, saving time and cost. We aim to maximize your return on investment (ROI) by converting your ideas into reality using our vast experience in business domain and digital transformation."
   - CTA "View More" → `/service`.
8. **Counters:** **20+** years Experience · **1000+** happy Users · **10+** Success Products · **5+** Countries. These are static numbers with no count-up animation.
9. **World-Class Healthcare ERP to Simplify Operations and Boost your ROI.** Icons are `/images/med-icon.svg` and `med-icon (1..5).svg` (the filenames contain spaces and parentheses).
   - Data Consistency and Centralization: "Our integrated solution centralizes information, enabling easy, secure access to authorized entities, and gets rid of redundant data. Clean consistent data removes ambiguity and simplifies operations."
   - Shorter Order Fulfilment Cycle: "Increased efficiency in operations enables pharmacies to fulfil patient prescriptions quickly and efficiently, reducing waiting time and boosting patient satisfaction."
   - Reduced Cost of Inventory and Operation: "Employ lean inventory approach to bring down costs and allow the system to recommend ideal stock levels of medicines, consumables and equipment. Set reorder levels to ensure timely replenishment to avoid stock-outs and back orders."
   - Increased Internal Productivity: "Centralized data, streamlined processes and automation helps boost accuracy and efficiency, optimize workflows, and improves productivity of your workforce."
   - Automation and Time Saving: "Automate repetitive and time-consuming tasks to speed up processes, increase accuracy, and save time and expenses. Serve a larger number of patients in a shorter time period and enhance revenues significantly."
   - Enhanced Customer Service: "Increase productivity, speed, security, and efficiency with Innsof Healthcare ERP and deliver exemplary customer service to patients, helping improve healthcare outcomes."
10. **Blogs & Events** (`#blogsection`)
    - H2 "Read our latest articles". The markup contains a stray `</span>`.
    - 8 cards, each with an image, a date label and "Read Now". Every "Read Now" goes to an external LinkedIn Pulse article (the URLs carry `trackingId` params; strip them):
      - 01/01/2024: "Accelerate Business Growth with Innsof Financials" (`blog-card-1.png`) → linkedin.com/pulse/accelerate-business-growth-innsof-financials-innsof-icrbc
      - 15/01/2024: "What is Pharma ERP and how is it implemented?" (`blog-card-3.png`) → /pulse/what-pharma-erp-how-implemented-innsof-6eswc
      - 01/02/2024: "Inventory Management Strategy for Enhancing Operational Efficiency" (`blog-card-2.png`) → /pulse/inventory-management-strategy-enhancing-operational-efficiency-gz44c
      - 15/02/2024: "Procurement Automation in Supply Chain Management" (`blog-card-5.png`) → /pulse/procurement-automation-supply-chain-management-innsof-zlrqc
      - 01/03/2024: "The Role Of Artificial Intelligence In Mobile App Development" (`blog-card-4.png`) → /pulse/role-artificial-intelligence-mobile-app-development-private-ltd--04ewc
      - 15/03/2024: "E-commerce Security: Safeguarding Transactions through ERP Systems" (`blog-card-6.png`) → /pulse/e-commerce-security-safeguarding-transactions-through-erp-systems-ugtcc
      - 01/04/2024: "Your Prescription for Pharma Success!" (`blog-card-7.png`) → /pulse/your-prescription-pharma-success-innsof-ye9oc
      - 15/04/2024: "ERP for Retail and Wholesale Pharmacies" (`blog-card-9.png`) → /pulse/erp-retail-wholesale-pharmacies-innsof-mt13c
    - Image alt texts are SEO-stuffed and don't match the cards (for example "pos development company").
11. **Offices tabs + "Lets Work Together"** (see Global). The "Contact Us" button → `/contactus`; the inline form is hidden.

### Page: About Us (`/aboutus`)
**SEO:** Title "The best pharmacy management software|Innsof pharma". Description " Best pharmacy software in India designed to simplify pharmacy management. Our software offers advanced features for billing, inventory, and customer management" (leading space). Keywords "Pharmacy software, pharmacy management software,pharmacy software systems for retail,medcare". Canonical `https://innsof.com/aboutus`.

1. **Banner:** H2 "About Us"; H1 "The best pharmacy billing and clinic management software company." Image `/images/about-us-banner.png`. A tagline is commented out.
2. **Who we are** (image `/images/about-us-who-img.png`):
   - Para 1 is the same as the Home about paragraph ("Innsof is a technology solutions provider … web and mobile platforms.").
   - Para 2: "Our eclectic team of professionals have in-depth expertise in business domains and digital technologies. This enables us to help you understand your customer requirements and deliver the most suitable solutions professionally and in time. We ensure high ROI with our integrated solutions for operational efficiency, automated workflows, and enhanced customer care."
3. **Vision / Mission:** same text as Home. Image `/images/about-vision-img.png`.
4. **Leadership Team**
   - Mr. Anvar MK, *Director and COO* (`/images/pic-1.png`)
   - Mr. Shamsudheen K, *Project Manager* (`/images/pic-3.png`)
   - Commented out: Mr. Vinothkumar Nandhagopal, Technical Architect, CTO (`pic-2.png`)
   - CTA "View More" → `/teampage`.
5. **Offices tabs + "Lets Work Together"** (India tab label "|India"). Button → `/contactus`; the form is hidden.

### Page: Team (`/teampage`)
**SEO:** Title "Meet Our Team | Experts Behind Our Pharmacy Software Company". Description "Get to know the dedicated team driving innovation at our pharmacy software company. Our experts are committed to delivering the best solutions for modern pharmacy management." Canonical `https://innsof.com/teampage`. No keywords set.

1. H1 "The Driving Force Behind Our Success".
2. **Management cards** (photo + name + role + bio):
   - **Anvar M K**, *Director and COO* (`/images/pic-1.png`): "Anvar M K has over 24 years of experience in Software Product Management, Business Analysis, and ERP Solution Architecture. An MCA degree holder, his special focus is in ERP, and he possesses in-depth knowledge of ERP functions. Anvar is also adept at managing businesses, IT service management, business analysis, product design, improvement, and management. His ERP expertise has enabled him to design, develop, and implement ERP projects successfully for businesses in diverse industries like retail, healthcare, real estate, manufacturing, and hospitality, and currently he is focusing on the healthcare industry, primarily pharmacy and clinic software. He also possesses unparalleled skills in the various ERP modules, and has a robust knowledge of technologies used for them.Software Development Life Cycle and is skilled in UML, PMBOK, Six Sigma and is PMP certified. Possessing a curious and enthusiastic mindset, he is detail-oriented and a fast learner, eager to master emerging technologies and techniques. Anvar is an excellent people person, which can be evinced from his interpersonal skills. His analytical and creative skills are great assets for the company, that allow diagnosing the pain points of clients and delivering optimal solutions. An energetic workaholic, Anvar is a firm but gentle and inspiring leader who guides and motivates his teams to give their best and get the desired results. A prolific problem solver, it is his vision that has spurred the company to grow from its humble beginnings in Qatar years ago, to this vast company with presence in the GCC region and India." The text has a garbled join at "used for them.Software Development Life Cycle"; copy-edit it.
   - **Shamsudheen. K**, *Project Manager* (`/images/pic-3.png`): "With a strong technical foundation, Shamsudheen excels in system analysis and software development. His in-depth knowledge of relational database concepts allows him to design effective and superior databases for ERP solutions, his special area of focus; his product knowledge is second to none in the company. He has a rich experience of over 16 years, in which he has displayed exceptional ability to manage and lead a team, and liaise with customers, forming the crucial link between the team and them to ensure successful completion and delivery of projects. His unmatched knowledge of ERP systems makes him a huge asset to Innsof. He has also played the roles of a functional consultant and system analyst in addition to a database administrator. Through the years, he has upskilled himself, enhanced his communication skills, and demonstrated superb leadership skills. Time and again, Shamsudheen has proved to be an able and effective leader, propelling the team to perform their best even under pressure. At Innsof, Shamsudheen is the unchallenged all-rounder."
   - Commented out:
     - **Ashraf K P, Chairman** (`/images/chair-man.png`). His long bio covers: MBA in healthcare management, 30+ years, founder of Wellcare Group (90 pharmacies in Qatar, wholesale with 80+ global brands), VP Strategic Relations at IBPC Qatar.
     - **Vinoth Kumar, Technical Architect, CTO** (`pic-2.png`): 13 years of experience.
     - Confirm with the client whether either should return.
   - Name spellings are inconsistent across pages: "Mr. Anvar MK" (About) vs "Anvar M K" (Team); "Mr. Shamsudheen K" vs "Shamsudheen. K".
3. **Team carousel** (`.teamlead-swiper`, 4/3/2/1 per view, autoplay 2 s, pagination). Name — role (image):
   - Theepak Rajan — Technical lead (`/images/Theepak.png`)
   - Athul TP — Senior Software Developer (`Athul.png`)
   - Bibin TC — Senior Software Developer (`Bibin.png`)
   - Anju NP — Senior Software Developer (`Anju.png`)
   - Ridhun — UI/UX Designer (`Ridhun.png`)
   - Tinoy D Ukken — Software Developer (`Tinoy.png`)
   - Muhammed Hassan Afreedi C P — Software Developer (`Afreedi.png`)
   - Adhil Muhammed — Software Developer (`avathar.png`, placeholder avatar)
   - Muhammad Rishin K — Software Developer (`Rishin.png`)
   - Farshad M T — Software Developer (`Farshad.png`)
   - Akhil Varghese — Software Developer (`AKhil.png`)
   - Priya Devi P — Software Developer (`Priya.png`)
   - Nihal Abdulla — Software Developer (`avathar.png`, placeholder avatar)
   - Rasmina Basheer — Software Developer (`Rasmina.png`)
   - Rekha Mariam Thomas — Software Developer (`Rekha.png`)
   - Akshay — Graphic Designer (`akshay.png`)
   - Anagha P — Software Tester (`Anagha.png`)
   - A commented-out grid version at the bottom of the file has broken image paths (`/images/ad`, `/images/ni`, `akshay1.png`) and no Priya. Team data is likely stale; confirm the current roster.
4. **Offices tabs + "Lets Work Together".** Phone and email links here are `#`. The inline form is **visible but dead**: it has no `name` attributes, no `<form>`, and Submit → `#`.

### Page: Careers (`/careers`)
**SEO:** Title "Careers at innsof| Join with the best pharmacy software development company". Description "Explore career opportunities in software development, web application, mobile app development ," (trailing comma). Keywords "software development, web application, mobile app,". Canonical `https://innsof.com/careers`.

1. **Banner:** eyebrow "Job Openings"; H1 "Are you looking for an exciting career opportunity ?"; "Do you have the skills and smarts to click in the industry? If you are a proficient coder or tester, or a talented designer, are eager to learn, and are a team player, drop us your resume!"
2. **Job cards.** Each card has an image, a title, "0 - 1 Years of experience" · "Full Time" · "Calicut, kerala", and "Apply Now" → `mailto:info@innsof.com`.
   - Business Development Executive (`/images/Business-Development-Executive.png`)
   - Software Support Engineer (`/images/Software-Support-Engineer.png`)
   - SQL Developer (`/images/Sql.png`)
   - Flutter Developer (`/images/flutter.png`)
   - Jobs are hard-coded: there are no descriptions, no posting dates, no application form and no résumé upload.
   - A commented-out "Share" row (FB/LinkedIn/share icons → `#`) uses `carrer-social-icon-*.svg`.
3. **"Let’s Get Talking!" CTA** → `/contactus`.

### Page: Contact Us (`/contactus`, GET + POST)
**SEO:** Title "Contact Us | innsof pharmacy software". Description "Contact us for the best pharmacy software, We are here to help you for all your pharmacy erp enquiries". Keywords "hospital management software,emr,pharmacy software,healthcare erp,pharmacy management software". Canonical `https://innsof.com/contactus`.

1. **Banner:** eyebrow "Contact Us". There is a **hidden H1** (`height:0; opacity:0`, an SEO trick that should be dropped): "#1 pharmacy software and e-commerce app development company in india". Visible H2 "Ready to Put your Business in Top Gear?" / "Are you ready to transform your healthcare business, deliver exceptional patient care and boost your ROI? Just call us and let’s discuss your requirements."
2. **Offices tabs** (see Global).
3. **Form**: eyebrow "Contact Us"; H2 "Lets Work Together"; standard paragraph. `<form method="post">` back to `/contactus`.

   | Field (model) | Placeholder | Client attrs | Server validation |
   |---|---|---|---|
   | FIRSTNAME | First name | required, maxlength 100 | [Required] |
   | LASTNAME | Last name | maxlength 100 | optional |
   | EMAILID | Email Id | required, type=email, maxLength 100 | [Required] only (no email-format check) |
   | MOBILENO | Mobile No | required, maxLength 20 | [Required] "You must provide a phone number", DataType PhoneNumber (the digits-only check is commented out) |
   | COMPANY | Company Name | maxlength 100 (**not required in HTML**) | **[Required]** (mismatch) |
   | SUBJECT | dropdown "Select Subject" | required | [Required]. Options: Enquiry, Demo, Queries, Suggestion, Concern, Others |
   | MESSAGE | Message type here | required, maxlength 500, 3 rows | [Required] |
   | reCAPTCHA v2 checkbox | — | `@Html.ReCaptcha()` | `[ValidateReCaptcha]` attribute |

   - Validation errors are shown in red (`.field-validation-error`). `_ValidationScriptsPartial` is not included, so there is no unobtrusive client-side validation.
   - **On submit:** if ModelState is valid, the server builds a plain-text body: "Name = {first}, {last}, Email = …, Mobile No = …, Subject = …, Company Name = …, Message = …".
   - The subject line is just the chosen Subject value.
   - It emails two recipients via SMTP: `EmailSettings:ReceiverEmail` (general) and `ReceiverSalesEmail` (sales).
   - Success → redirect to `/contactus?isok=true`, which shows the green alert "Your submission was successful. We will contact you." Failure or exception → red alert "Your Submission Failed. Please check and retry later."
   - Not done: no SMS, no WhatsApp, no auto-reply to the user, no database persistence, no rate limiting.
   - Issues:
     - The message body is concatenated user input sent with `IsBodyHtml = true` (HTML-injection risk).
     - The success flag lives in the query string, so anyone can trigger the alert.

### Page: Services (`/service`)
**SEO:** Title "The best ERP Software Consulting and No.1 in web application". Description "Transform your operations using our top-rated ERP consulting. Experience the benefits of pharmacy software. Contact us now!" Keywords "mobile app,web applicaation,erp consulting, software company, web development company." (typo). Canonical `https://innsof.com/service`.

1. **Banner:** eyebrow "All Services"; H1 "The best ERP Software development company"; "Leverage the multiverse of technologies and uncover the true potential of your business. Custom software solutions that increase efficiencies and give you a competitive edge"
2. **Service cards.** All four link to `#` (**placeholder**).
   - **ERP Software Consulting** (`/images/detail-service-card.png`): "Streamline and simplify operations, strengthen and deepen your analysis, and propel growth by leveraging our ERP expertise. We’ll help you craft your blueprint for success and equip your team for success with smart strategies and cutting-edge software solutions."
   - **Web Applications** (`/images/web-app.png`): "Fast-track your digital transformation journey with our bespoke web apps. Our web apps deliver exceptional performance, engaging and intuitive interfaces, and blazing fast speeds to help you serve customers better, accelerate growth, and enhance profitability."
   - **Mobile Apps** (`/images/data-anlytices.png`, the wrong image): "Tailormade mobile apps that take your store to your customer’s fingertips. We combine our tech and industry experience to craft apps of any level of complexity. Feature-rich and future-ready, our mobile app solutions take your business to uncharted territories and helps expand your customer base."
   - **Data Analytics** (`/images/erpconsulting.png`, the wrong image; Mobile and Data images look swapped): "Unlock the value and insights from data to boost productivity and foster rapid business growth. Expert strategies help you harness the full potential of analytics to embrace informed decision making. Improved data quality, enhanced analytics, and granular reports help make accurate predictions and drive success."
   - Commented out: an older Mobile Apps copy about Android/iOS.
3. **Modules** (link list):
   - Retail POS → `/product/pos`
   - Inventory Management → `/module/inventory-management`
   - Procurement Management → `/module/procurement-management`
   - Human Resource Management → `/product/hrms`
   - Finance and Accounts → `/module/finance-management`
   - Asset Management → `/module/asset-management`
   - ECommerce → `/product/ecommerce`
   - Appointment Booking → `/product/emr`
   - Laboratory Information System → `/product/lims`
   - Commented out: Supply Chain Management, Sales and Distribution, CRM, Fixed Assets, ECommerce Mobile App, Self Services Mobile App, Vendor/Customer Portal, Outpatient Management.
4. Commented-out **Industries** grid (all links `#`): Healthcare, Retail, Fashion, Beauty, Financial, Corporate, Food, Apparel, Information Technology, Automobile, Construction, Education, Real Estate, Travel and Tourism, Hospitality, Entertainment.
5. **"Let’s Get Talking!" CTA** → `/contactus`.

### Page: Service Details (`/service/details`)
**Purpose:** a static **template/placeholder** that is nonetheless listed in sitemap.xml. Title "Service Details" (set through ViewData; the layout reads ViewBag.Title, so this probably still works). No description or canonical.

1. Breadcrumbs: Home / Blogs / Business. **All links are `#`**, and the labels are wrong for a service page (copied from a blog template).
2. H2 "Module : Retail POS". Meta line: "Business" · "21 August 2023" · "Mr. John Don" (a **placeholder author**). Image `/images/module-inner-page.png`.
3. The body is actually a generic **cloud-ERP blog article**:
   - "In modern business operations, agile and scalable solutions are essential to stay ahead of the competition in the digital era. One such transformative force is cloud ERP, which is revolutionizing the landscape of enterprise resource planning. In this article, we will discuss the significant role and benefits of using cloud ERP in transforming modern business operations."
   - "Cloud ERP (enterprise resource planning) is a type of software solution system that operates on a vendor’s cloud platform rather than on an on-premises network. This allows organizations to access information through the internet."
   - "This software streamlines business processes, data, and applications, including inventory, order, and supply chain management, and supports procurement, production, distribution, and fulfillment."
   - H3 "Benefits of cloud ERP software":
     - Automating repetitive tasks and reducing the need for manual workarounds results in a more efficient workflow.
     - A centralized database that connects all departments and applications for real- time data sharing
     - The system can be accessed anytime and anywhere, without any geographical limitations.
     - Customizable dashboards and reports
     - You can use one system to manage multiple companies and get consolidated reports.
     - Customers are free from infrastructural and maintenance costs with vendor- managed IT hardware, data servers, support, and upgrades.
     - Fast, vendor-supported implementation
     - Customers can adjust their use of the ERP system with flexible licensing to accommodate fluctuating needs.
     - Vendor-ensured data security includes physical access control, environmental protection, disaster recovery, and regular maintenance.
     - Adaptable software that scales with the customer’s business.
   - "Using cloud ERP software provides several benefits to achieve these goals and drive growth. As you continue to scale your operations, it requires innovative and reliable tools to improve efficiencies, accessibility, and cost savings. Ready to learn more?"
   - "To see how INNSOF can help your business, check out our services. https://innsof.com/". The URL link is `href="#"`.
4. **"Let’s Get Talking!" CTA** → `/contactus`.

Recommendation: turn this into a real blog post or delete it. Remove it from the sitemap.

### Page: Software Consulting (`Views/Service/SoftwareConsulting.cshtml`; no route)
- **Empty file.** It holds only the default scaffold comment. `ServiceController` has no matching action, so it is unreachable. The footer's "Software Consulting" link goes to `/service`.

### Page: Profile / Brochures (`/profile`)
**Purpose:** a standalone page (`Layout = null`, no header or footer) that serves as a brochure/media hub, probably shared directly with prospects. Title "Innsof - Ultimate Healthcare Business Solutions". The meta description tag is malformed (`content="…" : "…"`, a leftover Razor ternary): "Looking for a ERP Software for your Pharmacies and Clinics? Our range of products includes point of sale, hrms, retail, finance, erp, emr, inventory, hospital management systems and services."

Tiles (heading, thumbnail, actions):
1. **Innsof Profile**, thumbnail `/images/pdf-1.png`.
   - Clicking it opens a modal that loads a FlowPaper flipbook iframe: `https://flowpaper.com/flipbook/https://innsof.com/profile.pdf`.
   - "Download" → `/profile.pdf`. "Banner" opens a modal showing the thumbnail image.
2. **Innsof Profile** (a video tile; the heading is duplicated) with an embedded YouTube video `8jCzuZhK4Dc` (autoplay, loop).
   - "Watch Video" → `https://www.youtube.com/watch?v=8jCzuZhK4Dc`. "Share" → `#` (**placeholder**).
3. **Innsof Pharma**: `/images/pdf-3.jpg` → flipbook of `pharma.pdf`, Download `/pharma.pdf`, Banner modal.
4. **Innsof MedCare**: `/images/pdf-4.jpg` → `medcare.pdf`, Download `/medcare.pdf`, Banner modal.
5. **Innsof HR**: `/images/pdf-5.png` → `hrms.pdf`, Download `/hrms.pdf`, Banner modal.
- `wwwroot/lims.pdf` exists but has no tile.
- The unused modal `#exampleModal` iframes a YouTube *watch* URL, which won't embed.
- jQuery `_openPreview()` lazily injects the flipbook iframe. The page depends on the third-party FlowPaper service; use a native PDF viewer or `react-pdf` in the rebuild.

### Page: Medcare Video (`/medcare-video`)
**Purpose:** standalone (no layout), probably a QR-code or campaign landing. Title "Innsof Medcare - Smarter Solution For Seamless Care". Description "An integrated healthcare solution to streamline your medical center operations and enhance patient experience."
- The only content is a centred `<video controls>` playing `/videos/hms.mp4` on a grey (#f0f0f0) full-viewport background. There is no poster, no captions and no branding.

### Page: Privacy (`/privacy`)
- **Placeholder page:** H1 "Privacy Policy" and "Use this page to detail your site's privacy policy." (ASP.NET template default). It is not linked from the nav or footer, yet the Register page asks users to agree to a "Privacy Policy". Real privacy policy and terms pages are needed, especially because the contact form collects PII.

### Page: Sign In (`/signin`)
**Purpose:** UI mock only. There is **no backend**: `AuthController.Login` just returns the view, and there is no POST action, Identity setup or database. Title "Signin".
- Eyebrow "Sign In"; H2 "Welcome to Innsof!"; "Stay updated with the latest features, exciting news, and new plans by creating your account." (sign-up wording on a sign-in page)
- "Don’t have an Innsof account ?" with links "Sign Up" → `/signup` and "Forgot password" → `#`.
- Form fields:
  - Email (`type=email`, placeholder "Enter your email id")
  - Password ("Enter Password")
  - "Remember me" checkbox
  - The fields have no `name` attributes and no action.
- The "Sign In" button is `<div type="submit"><a href="#">` and does nothing.
- "Or Sign in using": three social icons (`/images/sign-in-social (1).svg`, `(2)`, `(3)`, probably Google/Facebook/Apple), all `#`.

### Page: Sign Up (`/signup`)
**Purpose:** UI mock only, with no backend. It is linked from the header "Sign Up" CTA on every page. Title "Signup".
- Eyebrow "Sign Up"; H2 "Get Started with Innsof Today!"; "Sign in to your account and begin a thrilling journey of information and get unbeatable offers!" (sign-in wording on a sign-up page: the two pages' copy is swapped)
- "Already have an Innsof account ?" with "Sign In" → `/signin`.
- Form fields:
  - Email
  - Password
  - Mobile No (`type=tel`, placeholder "+91", `pattern="[0-9]{3}-[0-9]{2}-[0-9]{3}"`, a nonsensical pattern, required)
  - "I agree to the Terms of Service and Privacy Policy." checkbox. There are no links and the pages don't exist.
- "Sign Up" button → `#`. Social icons → `#`.
- Also: `/logout` route → `View()`, but **no Logout.cshtml exists**, so the route would throw.
- Recommendation: decide whether customer accounts are actually needed. If not, replace the header "Sign Up" with "Request a Demo" (wired to the contact form with Subject = Demo).

---

## Cross-cutting issues to fix in the rebuild
- **Dead or placeholder links:**
  - Hero "Gets Started" ×3
  - Header search
  - Service cards ×4
  - Office address links, and phone/email on the Team page
  - Sign in/up buttons, social logins, "Forgot password"
  - Service Details breadcrumbs and inline URL
  - Profile "Share"
  - The Team page's dead inline form
- **`/blog` has no route** in any controller. The header, mobile menu and footer all link to it, so it 404s (unless the host rewrites it). The blog content lives on LinkedIn Pulse (8 posts listed on Home).
- **Empty or template pages:** Privacy, SoftwareConsulting (unrouted), Service Details (placeholder article by "Mr. John Don"), `/logout` (missing view).
- **Duplicated content:**
  - The offices tabs and "Lets Work Together" block are copy-pasted in 4 views.
  - "Let’s Get Talking!" appears in 3 views.
  - Vision/Mission text is duplicated on Home and About.
  - Make these shared components and data files in Next.js.
- **Duplicate HTML ids:** `#cuttingedge`; also `#nav-tab` and `#floatingInput` inside repeated blocks.
- **Typos/inconsistencies:**
  - "Gets Started"
  - "Lets Work Together"
  - "What Our Clients Says"
  - "All Right Reserved"
  - "ourspecilaty"
  - "applicaation"
  - "Calicut, kerala"
  - Allevia "5" vs "5+" years
  - "Wellcare Pharmacy qatar"
  - The Sign-in and Sign-up subtitles are swapped
  - Leader name formats differ between pages
  - RIS label vs `rims` slug
  - Footer product list is missing EMR, RIS and LIMS
  - Service card images are swapped (Mobile Apps / Data Analytics)
- **Stats** (20+ years, 1000+ users, 10+ products, 5+ countries) are hard-coded in two places. Confirm the current figures.
- **SEO hacks to drop:** the hidden H1 on Contact; keyword stuffing in alt texts and `meta keywords`; titles with inconsistent capitalisation.
- **Asset filenames** contain spaces and parentheses (`cutting edge.mp4`, `med-icon (1).svg`, `sign-in-social (1).svg`); rename them when migrating to `/public`. Large MP4 videos are autoplayed in sections; consider posters and lazy loading.
- **Secrets:** reCAPTCHA keys are hard-coded in `HomeController.cs`; SMTP, Ooredoo and ExpertTexting credentials are in `appsettings.json`. Move them to env vars and rotate them.
- **Unused capabilities:** SMS (Ooredoo with ExpertTexting fallback) and the WhatsApp entity are unused. Contact sends email only.
