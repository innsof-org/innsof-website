# Content inventory — Products (EMR, Financials, RIS, LIMS) and Modules (Asset, Finance, Inventory, Procurement)

Source: old ASP.NET Core MVC site at `C:\Users\walee\Documents\Innsof` (read-only; nothing modified).
Files read: `Controllers/ModuleController.cs`, `Controllers/ProductController.cs`, `Views/Product/{Emr,Financial,Rims,Lims}.cshtml`, `Views/Module/{Asset,Finance,Inventory,Procurement}.cshtml`, plus `Views/Shared/_Layout.cshtml`, `wwwroot/js/site.js`, `wwwroot/sitemap.xml` for cross-checks.

## Routes

| Controller action | Route (attribute) | View |
|---|---|---|
| ProductController.Index | `/product` (conventional) | Views/Product/Index.cshtml |
| ProductController.Pharma | `/product/pharma` | Pharma.cshtml |
| ProductController.Medcare | `/product/medcare` | Medcare.cshtml |
| ProductController.Hrms | `/product/hrms` | Hrms.cshtml |
| ProductController.Pos | `/product/pos` | Pos.cshtml |
| ProductController.Ecommerce | `/product/ecommerce` | Ecommerce.cshtml |
| ProductController.Emr | `/product/emr` | Emr.cshtml |
| ProductController.Financial | `/product/financial` | Financial.cshtml |
| ProductController.Lims | `/product/lims` | Lims.cshtml |
| ProductController.Rims | `/product/rims` | Rims.cshtml |
| ModuleController.Asset | `/module/asset-management` | Views/Module/Asset.cshtml |
| ModuleController.Finance | `/module/finance-management` | Finance.cshtml |
| ModuleController.Procurement | `/module/procurement-management` | Procurement.cshtml |
| ModuleController.Inventory | `/module/inventory-management` | Inventory.cshtml |

Controllers are trivial (`return View();`), no data/model. All content is hard-coded in Razor.

Linking: product pages are linked from `_Layout.cshtml` nav (labels "Innsof Doctor EMR", "Innsof Financials", "Innsof RIS", "Innsof LIMS") and listed in `sitemap.xml` under `/product/...`. Module pages are **only** linked from `Views/Service/Index.cshtml` (labels "Inventory Management", "Procurement Management", "Finance and Accounts", "Asset Management"); not in the main nav and not in sitemap.xml.

**SEO bug:** every product page sets `ViewBag.CanonicalUrl = "https://innsof.com/<slug>"` (e.g. `/emr`) but the real route is `/product/<slug>` — canonical points to non-existent URLs. Module pages set no ViewBag at all (no title/description/keywords/canonical).

---

## Shared product-page template (EMR, Financials, RIS, LIMS)

All four product pages use the same skeleton and `~/css/pharma-page.css`:

1. **Hero** `section.pharma-page-banner.<x>-banner` — product icon (SVG), H1 (H2 on RIS), commented-out H4 tagline, one-line subtitle. "Free Trial" button (`href="#"`) is Razor-commented out.
2. **Intro** `section.tab-view` — product screenshot + one paragraph.
3. **Sticky anchor tab bar** `section.pharmna-tab-sec` — links `#overview`, `#faq`, `#testimonials` (Features/Pricing tabs commented out).
4. **Overview** `#overview` — feature cards (`.pharma-card`: image, H3 title, H5 subtitle, paragraph), alternating layout.
5. **FAQ** `#faq` — heading "FAQS" / "Frequently Asked Questions"; Bootstrap 5 accordion (first item open); 3 lorem ipsum items HTML-commented out; CTA "Submit A Query".
6. **Testimonials** `#testimonials` — H3 "Empowering Healthcare Providers", subtitle "Expanding Business Horizons", paragraph, Swiper `.client-wrap` with a **single** slide (client-profile.png avatar, name, rating-star.png, quote). Swiper config in `wwwroot/js/site.js`: `loop: true, autoplay 5000ms, navigation next/prev` (only `.swiper-button-next` rendered). Swiper 11 from jsDelivr CDN in layout.
7. **Commented-out (Razor `@* *@`) pricing mockups** — "Features and Pricing" / "Find out your essential plan" table (QAR 400 Standards / QAR 800 Professional / QAR 1200 Enterprise, lorem rows, "Download PDF", "Free Trial", "Buy Now") and a 3-card pricing section ("QAR 400 /month", "TRY FOR FREE", "Recommenced" [sic]). Pricing title is copy-pasted wrongly: EMR says "Innsof Pharma Pricing", Financials/RIS/LIMS say "Innsof Medcare Pricing". All placeholder — **do not migrate**.

Shared testimonial block copy (verbatim, on all four):
> **Empowering Healthcare Providers**
> Expanding Business Horizons
> Our robust ERP solutions have helped healthcare service providers, pharmacies, and other businesses to escape the limitation of legacy systems and spreadsheets, and undergo rapid business transformation and experience accelerated growth.

Shared testimonial "Allevia Clinic" (EMR, RIS, LIMS; RIS has typo "5 years;."; EMR/LIMS "5years"):
> We have been using Innsof Medcare for the past 5 years. It is very user-friendly, and we can see the entire information about the patient like their previous visits, medical history, vitals, lab reports, radiology reports, medications prescribed, procedures recommended etc. We can also see the history of the patient’s consultations with different doctors. It has helped us in reducing the wait time for patients and advance the queue smoothly, both for doctor consultations, and for sample collection. Digitization of all appointments, patient information, reports, and verification help us to save a lot of time that used to be previously spent on such administrative work. Innsof Medcare provides a complete solution for our clinic, and it brings doctors, receptionists and lab and radiology staff all on the same page where patients are concerned, reducing errors, and speeding up the process. This has enabled us to provide better care for our patients, and their improved satisfaction has helped our reputation and revenue to increase.

(Note: this testimonial is about Medcare, reused on EMR/RIS/LIMS.)

---

### Page: Innsof Doctor EMR (`/product/emr`)

**SEO (ViewBag):**
- Title: "The best emr software development company "
- Description: "Top emr software development company, Refine offering advanced EMR solutions.  patient records, enhance healthcare efficiency, and improve clinical workflows" (garbled grammar)
- Keywords: "emr,emr software,electronic medical records,electronic medical records software,electronic health records software "
- Canonical: `https://innsof.com/emr` (wrong, see above)

**Purpose/tagline:** EMR for single-doctor OP clinics / consultation practices.

**Hero** (`.emr-banner`, icon `/images/emr-icon.svg` alt "emr")
- H1: "The best emr software development company"
- (commented H4: "Elevating Pharmacy Care" — leftover from Pharma page)
- Subtitle: "Empower your patients and partners with seamless access to data and revolutionize your practice"
- CTA: "Free Trial" `#` — commented out.

**Intro** (image `/images/innsof-emr-tab.png` alt "emr software")
> Revamp the management of your practice with Innsof EMR — a cutting-edge Electronic Medical Record Solution. Simplify patient management at your OP clinic or consultation practice and maintain detailed records of patient information. With Innsof EMR, you can digitize not just patient health information but every patient interaction. Simplified recording of patient information helps you save time and enhance productivity.

**Tab bar:** Overview (`#overview`) · FAQS (`#faq`) · Testimonial (`#testimonials`)

**Overview — features** (images `/images/innsof-dr-emr-1..6.png`)

1. **Queue Management** — *Simplified queue management to minimize waiting time* (img alt "emr software development")
   > The sophisticated and automated token system in Innsof EMR ensures that the patient queue is properly managed to ensure that no patient is kept unduly waiting. The token advances automatically to the next patient in the queue, who is sent to the consultation room. In case of emergencies, the token can be held while the patient in distress is treated. The token of the patient currently being seen, and the next in queue are displayed to the doctor. Along with the token the patient’s contact details, blood group, photo, ID, etc. are displayed. This helps the doctor to open up the patient records quickly and be prepared when the patient comes in for consultation. While these tokens are usually disbursed to patients who have made appointments over phone or through the portal, walk-in patients can also seek consultations with this innovative queue management system.
2. **E-Prescription** — *Improved clarity and increased convenience* (alt "emr development")
   > Many patients find it difficult to read prescriptions because of illegible handwriting most doctors seem to have. Keeping that small piece of paper safe can also be bothersome. Now with E-Prescription, all those issues have been resolved. The doctor’s prescription can be sent electronically, by email to the patient. This way, your patients will not have to worry about bringing the prescription with them. They can simply open their email on their phone and access the e-prescription.
3. **Consultation** — *Deliver improved health outcomes and build trust* (alt "Consultation")
   > Doctors can systematically conduct their consultation, entering notes, recording their vitals, symptoms, and complaints easily and quickly with this feature in Innsof EMR. They can view all the patient records at a glance, making it easy to understand the patient’s unique health issues, medications, allergies, tests undergone and so on. This helps the doctor to be thoroughly familiar with the patient’s issues and formulate the right treatment plan.
4. **Reports** — *Scan and store reports for easy diagnosis* (alt "Reports")
   > This feature allows doctors to scan reports of lab and radiology tests the patients have undergone. By storing each patient’s diagnostic test reports, doctors can build the patient’s medical history, and access it whenever the patient comes for consultations in the future. This helps doctors in understanding the patient’s health patterns and medical history, and can aid in coming up with the right treatment plan for improved health outcomes.
5. **Medical History** — *Quick access to records for better understanding* (alt "Medical History")
   > The solution maintains detailed medical history of each patient. This consolidated patient data allows you to deliver better patient care, minimize errors and enhance safety. Being able to quickly view the patient’s visit history, previous vitals, symptoms, diagnoses, treatment plans, medications, lab tests and reports, doctors can complete their consultations faster, begin their treatment, and send them on the road to recovery sooner. This also facilitates providing consultation to more patients, boosting productivity and increasing revenues.
6. **Diagnosis** — *Simplified diagnoses and increased accuracy* (alt "Diagnosis")
   > The Diagnosis feature of Innsof Doctor EMR allows doctors to provide accurate diagnosis swiftly. Doctors can look for possible diagnoses in multiple ways like drilling down by category, or through manual search in the search bar. On drilling down, the various symptoms are displayed from which doctors can select the symptoms the patient presented with. After adding all the complaints to the list, the doctor is displayed a list of possible ailments. This aids the doctors to provide speedy and accurate diagnoses.

**FAQ** — "FAQS" / "Frequently Asked Questions"
1. **What does EMR mean?** — EMR stands for Electronic Medical Records, and refers to the records of patient health stored digitally. It is software that helps healthcare providers create digital versions of patient health charts, including demographic details, previous medical history, medications they are taking, diagnoses, records of vaccination, allergy information, lab and radiology test results, and doctor’s notes.
2. **What are the benefits of an EMR system?** — EMR solutions provide quick and secure access to patient records, allowing doctors to understand the patient’s health status, which can help in making quick diagnoses, and improved treatment plans. It helps to reduce manual efforts and saves time, and also reduces the possibility of errors. EMR systems also facilitate better coordination between different staff members providing care. The solution is scalable, allowing providers to add more patients as the practice grows.
3. **How to Choose the Best EMR for your consultation practice?** — There are several EMR solutions available in the market, so choosing the right one may be daunting. You need to go through the features offered in each solution and verify whether they fulfil the requirements of your practice. Also check if the vendor is willing to tweak the software if required. Compare a few solutions, check reviews left by other doctors, and finally, look at your budget. Innsof Doctor EMR ticks all the above boxes and is ideal for single doctor consultation practices.
4. **What are the compliance regulations with regard to patient health records?** — Patient’s health records are considered sensitive and hence utmost confidentiality has to be maintained with regard to them. There are many regulations governing this matter, the most important being HIPAA. Patients have the right to deny permission to share their information. Healthcare providers have to take every possible step to ensure that the information is safeguard against breaches and cyberattacks.
5. **How is Innsof Doctor EMR superior to other solutions?** — Innsof Doctor EMR is a comprehensive solution that is scalable, flexible, and cost- effective. It can be tailored to meet the unique requirements of your clinic or OP Consultation medical centre. It is capable of handling the additional workload as you add more records. It is feature-rich and made with the latest technology, and priced very affordably.
- (3 lorem ipsum FAQ items commented out)
- CTA: **Submit A Query** → `/contactus`

**Testimonials** — shared block; slide: "Allevia Clinic" (Medcare quote). Bug: avatar `alt=">Allevia Clinic"` breaks markup (stray `">` renders as text).

**Pricing** — commented-out placeholder ("Innsof Pharma Pricing").

---

### Page: Innsof Financials (`/product/financial`)

**SEO:**
- Title: "Top finance management software in india"
- Description: "Optimize your financial operations with our finance management software. Simplify budgeting, tracking, and reporting for better financial decision-making and efficiency."
- Keywords: "finance management software ,accounts management software,accounting software with inventory,inventory and invoice software,accounting and inventory management software,best financial management software "
- Canonical: `https://innsof.com/financial` (wrong)

**Purpose/tagline:** SMB business/ERP suite (sales, inventory, finance, AR/AP, purchase, tax).

**Hero** (`.financial-banner`, icon `/images/product-icon-7.svg` alt "money management apps")
- H1: "The best finance management software"
- (commented H4: "Smarter Solution For Seamless Care")
- Subtitle: "Unlock your Potential and Power your Growth with" / "Innsof Financials – an Integrated, Innovative, and Intuitive Business Solution"
- "Free Trial" commented out.

**Intro** (image `/images/financial-tab.png` alt "Innsof Financials")
> Innsof Financials is a next-generation business solution designed by industry experts that facilitates automated processes and streamlined workflows for small and medium businesses. The feature-rich software enables you to reduce manual effort, diverting resources from repetitive administrative tasks to high-value tasks that allow you to achieve business goals quickly.The software simplifies purchase, inventory, sales, and finance functions for streamlined business operations

**Tab bar:** Overview · FAQS · Testimonial

**Overview — features** (images `/images/fin-1..6.png`)
1. **Sales Management** — *Close Deals Faster and Drive more Revenue* (alt "Sales Management")
   > Automate your sales processes end-to-end, from order processing to shipping products, by leveraging impactful, real-time data. Optimize business operations with increased accuracy, and boost profitability with the Sales and Distribution feature in Innsof Financials. By tracking customer buying patterns, you can deliver personalized marketing offers and products, serve customers better, increase customer satisfaction and build trust. Analyse data and trends to make accurate forecasts that help you make smart inventory decisions to ensure you never miss a sales opportunity. Maximize margins with multiple price lists, targeting specific customersbased on purchase history.
2. **Inventory Management** — *Optimize and Organize Inventory and Maximize your ROI* (alt "Inventory Management")
   > Manage inventory efficiently to reduce costs and enhance revenues. Maintain optimal inventory to avoid stock outs and never lose customers; avoid overstocking and decrease carrying costs. Analyse stock movement trends to identify slow-moving products, and make plans to cross-sell or bundle them to avoid obsolescence and dead stock. Set reorder levels and trigger alerts when stock levels reach them, to quickly place orders to replenish your inventory and ensure business continuity. Tracking expiry of perishable products helps you ensure you finish selling them in time. This feature also helps you manage your warehouse efficiently, informing you where each product is stored, and how much of each is on hand.
3. **Finance Management** — *Drive Financial Precision from Transactions to Insights* (alt "Finance Management")
   > Automate your financial accounting and get a bird’s eye view of your transactions and financial status in real time with the Finance and Accounts feature in Innsof Financials. Post every journal transaction to the ledger automatically to generate financial statements precisely and in time. Generate financial statements like profit and loss account and balance sheet, and calculate employee payroll precisely. Ensure timely payment of wages, vendor bills, and other expenses like utility, insurance, and more. TProtect sensitive data and demonstrate your commitment to customer information safety with Innsof Financials. Prepare budgets, compare with actuals, and control expenses. Monitor cash flows to ensure you have sufficient liquidity for operations.
4. **Accounts Receivable and Accounts Payable** — *Ensure Faster Payments and Collections and Maintain Sustainable Cash Flows* (alt "financial mangement")
   > Automate Accounts Receivables from invoices, get alerts to follow up with customers, collect payments in time, and perform bank reconciliation accurately. Accounts payables are similarly automated from supplier invoices, and you get reminders when the due dates approach, to ensure that you make payment sin time, avoiding fines on overdue bills. Get actionable insights on both receivables and payables, ensure customers and payment collectors, or vendors and accounts teams are on the same page, and resolve disputes amicably. Put your payables and receivables on autopilot mode, and improve operational efficiency, minimizing errors, and potential write-offs. Improve collections and payments, reduce outstandings, and boost team productivity.
5. **Purchase Management** — *Procure Smarter and Ensure Seamless Supply* (alt "Purchase Management")
   > Automate the entire procurement process from start to finish, beginning with the purchase order and ending with receiving the goods in your warehouse. Ensure an agile supply chain to achieve seamless and undisrupted supply of goods to guarantee business continuity. Streamline purchase orders and RFQs with automated reordering. Maintain comprehensive vendor information, compare vendors with regard to price, quality, and punctuality in delivery, and make smart procurement decisions that drive growth. Empower your procurement team with valuable information at their fingertips and unlock efficiencies like never before.
6. **Tax Management** — *Transform your Tax Function with Technology* (alt "Tax Management")
   > Automate your tax calculations like GST or Vat for every transaction, prepare, file, and manage your tax returns accurately. Know your tax status in real time, and ensure tax readiness with Innsof Financials. Centralize your tax records, gain visibility and exercise control over your tax compliance and litigations, and generate in-depth, intuitive reports for improved governance. Receive alerts about upcoming payment deadlines, never be late for payments, and avoid litigation and penalties. Innsof Financials also facilitates smooth audits with the meticulous records maintained by the system, and ensures adherence to regulatory compliance requirements with regard to taxation.
- (HTML-commented 7th card "Ecommerce Portal/ Mobile App" with `/images/pharma-card-img.png` — copy from Ecommerce page; not live.)

Typos to fix on migration: "customersbased", "TProtect", "payment sin time", "mangement".

**FAQ**
1. **Does a small business like mine with just 20 employees need a business software?** — Even a small business can benefit greatly from a business automation solution as you can leave the routine, repetitive, and mundane tasks to the software, and focus on actual business activities, engage with customers, and add more value to your business.
2. **What are the different types of business automation solutions?** — Business solutions can be deployed on your computers in your offices – on-premises; they can be deployed remotely – in the cloud; Innsof Financials can also be deployed partially on premises and partially in the cloud. Industry-specific solutions are also available, with features that fulfil your unique business requirements. You also have solutions like accounting software, CRM, and so on. Innsof Financials is a comprehensive and versatile solution that can be deployed as per your convenience and preference, and its features can also be tailored to suit your requirements.
3. **Is a business automation software similar to CRM?** — CRM or customer relationship management deals only with managing customers – their demographics, contact information, engagement history, buyer patterns, and so on. It is aimed at improving sales by offering personalized services to customers. A business automation solution encompasses every business function, and often CRM is included as a separate module, or many of its features are included in the Sales model. You can do a lot more with a comprehensive solution in addition to customer management like managing inventory, finance, sales, and procurement.
4. **How does this software work?** — Though it primarily focuses on finance and accounting, a business automation solution is a lot more than simple accounting software. It records every single transaction, financial and non-financial, stores, manages, communicates, and analyses the information to provide you with a clear understanding of the status of your business. It brings different business processes together, creating a seamless flow of information, and facilitating greater collaboration between departments.
5. **What are the benefits of digitizing your information and automating business processes?** — Business automation solutions help in eliminating information silos and centralize information. They help businesses streamline and automate processes, saving time, manual effort, and expenses. Businesses can gain invaluable insights from the volumes of data, analytics, and reports, to make informed decisions that help to increase profitability and drive growth. It can help drive efficiency across the business, in every single department, like sales, procurement, finance, inventory, and so on.
- (3 lorem items commented out). CTA: **Submit A Query** → `/contactus`

**Testimonials** — shared heading block ("Empowering Healthcare Providers" — odd for a general-business product). Single slide:
- **Oxotronix** (alt "Oxotronix" on rating image):
  > As the leading provider of medical equipment in Qatar, we needed a comprehensive solution for our business that would reduce our admin work and help us focus on meeting customer requirements. We found the perfect answer in Innsof ERP. It helps us to manage our stock better, track orders and deliveries, and helps us keep our customers happy. It has definitely helped us work faster and saved duplication of work.

**Pricing** — commented-out placeholder ("Innsof Medcare Pricing").

---

### Page: Innsof RIS (`/product/rims`)

**SEO:**
- Title: "#1 radiology information system |innsof ris"
- Description: "Enhance your radiology practice with our advanced radiology information system. Streamline patient data management, improve workflows, and ensure accurate diagnostics."
- Keywords: "radiology information system,radiology management system,radiology information system software."
- Canonical: `https://innsof.com/rims` (wrong)

Note: route slug "rims" but product is branded "Innsof RIS" throughout.

**Hero** (`.rims-banner`, icon `/images/product-icon-8.svg`, empty alt)
- **H2** (not H1 — page has no H1): "#1 radiology information system"
- (commented H4: "Smarter Solution For Seamless Care")
- Subtitle: "A One-Stop Solution to Fulfil Your Radiology Workflow Needs and Elevate Your Practice"
- "Free Trial" commented out.

**Intro** (image `/images/rims-banner-image.png`, no alt)
> Innsof RIS is a comprehensive, flexible, innovative, and scalable radiology information system that helps you reduce the challenges you face everyday in your radiology practice. Elegant and intuitive, it is designed to handle the most complex radiology requirements with ease. Now you can manage patient data and the workflow effectively in your radiology practice, manage all records and associated data whether you have a single or multiple locations, and achieve seamless billing.

**Tab bar:** Overview · FAQS · Testimonials

**Overview — features** (images `/images/ris-1..7.png`)
1. **Patient Management** — *Smooth scheduling and registration minimizes delays*
   > Patients can schedule appointments to come in for radiology tests. Additionally, our automated token system helps you to manage patients waiting in queue (who haven’t booked) for radiology tests. Both walk-ins and patients who’ve booked can register themselves at the reception to facilitate tracking appointments and history later. Each patient is automatically and quickly advanced in the queue and called in to for the radiology exam. Unique IDs are assigned to every patient, and their corresponding contact and medical information is stored along with it. This simplifies information retrieval when they come in for another radiology test in the future, speeding up results comparison. The efficient token system ensures that no patient has to wait for too long, minimizing waiting time and avoiding overcrowding in the reception or waiting area. Efficient queue management allows you to serve more patients in a day, increasing revenues.
2. **Reception and Billing** — *Accurate records and automated billing facilitates quicker movement* (alt typo "Reception and Billing<")
   > Innsof RIS helps you do away with paper-based documentation with digitized patient registration and scheduling. You can record each patient’s details, tests ordered, and by which doctor, enabling you to generate electronic and paper invoices instantly. The software supports multiple payment modes like cash, credit card, debit card, loyalty points, wallet points, UPI payments, and so on., and multiple currency support can be added if required. the correct medical codes are selected by the software for the purpose of billing. By automating reception and billing, you can minimize errors and improve accuracy, eliminating the risk of payment denials and delays.
3. **Radiology Execution System** — *Streamline your radiology centre processes for greater efficiency*
   > Innsof RIS allows you to control your radiology procedures with advanced configuration options. Define clear steps to simplify processes and guide radiology staff to ensure swift turnaround. Radiologists and doctors can access the entire history of the patient’s radiology visits and diagnosis updates. You can efficiently track the radiology exams, ensuring the right report is generated and submitted to the patient. It also stores material inventory information, making it accessible to the relevant personnel. As the RIS is used by admin staff, radiologists, nurses etc., you can set role-based access to prevent the chances of unauthorized access to sensitive information.
4. **Image Management** — *Efficient Storage and PACS Integration for greater efficiency*
   > Store and retrieve CT scans, X-Rays, MRIs and other medical images efficiently and accurately. Innsof RIS ensures proper tracking and storage of images received from medical imaging devices and corresponding patient data. We can also perform integration with any PACS or Picture Archiving and Communication System to facilitate smooth radiology workflows and improved communication between departments.
5. **Reports Generation** — *Effortless, feature-rich reports in user-friendly formats*
   > Once you configure the type of reports your radiology center needs, you can choose the formats you prefer and generate beautiful reports instantly with just a few clicks. This, along with the images of the scan or X-rays, can help doctors to swiftly understand the patient’s medical condition and make accurate diagnoses. Innsof RIS ensures that the reports are generated in a user-friendly manner that even the patient can understand easily.
6. **Quality and Compliance** — *Ensure quality and compliance and enhance your reputation*
   > Innsof RIS helps you maintain compliance with domestic and international health-related regulations like HIPAA of the Health Insurance Portability and Accountability Act. This regulation is basically aimed at protecting the privacy of patients and safeguard their sensitive information from breach and misuse. We ensure this by having inbuilt security mechanisms like data encryption, automated backups, strict authentication for access, etc. The software ensures you maintain quality by triggering alerts to calibrate and service your equipment to ensure accuracy of imaging and reports.
7. **SMS/Email Notifications** — *Real-time updates to patients and instant access to results* (alt "SMS")
   > The system sends emails or SMSs to patients as soon as their results are ready so that they can view their reports online or go and pick up the hard copy at the radiology center. Notifications are also sent in case the test has to be repeated due to any issues that may have arisen.

**FAQ**
1. **What exactly is a RIS and what does it do?** — A RIS or Radiology Information System is a software solution designed for radiology centers. It ‘s main functions are queue management, resource management, radiology execution management reporting, distribution of results, billing, quality assurance, adherence to compliance, and so on. It enables you to streamline your processes, increase efficiency, and deliver improved patient care.
2. **What is the difference between a RIS and an HMS?** — RIS is a very specific software solution that only takes care of radiology center processes. An HMS or healthcare management system is a comprehensive system that is usually implemented in hospitals and big clinics, and it handles everything from patient’s scheduling appointments, to doctor consultations, prescriptions, lab functions, radiology processes, pharmacy, and so on.
3. **What are the benefits of RIS?** — Implementing a Radiology Information System can deliver a number of benefits like proper management of materials, ensuring you have adequate supplies of essential consumables at all times; you can control your budget better and boost overall efficiency with better management of patient data and queue management; improved accuracy with less manual effort; save time and money; reduce your revenue cycle and improve profitability; ensure compliance with regulations like HIPAA, and deliver better patient care with accurate diagnoses and improved patient coordination.
4. **Why Innsof RIS?** — Innsof RIS is a comprehensive, scalable, flexible, versatile, user-friendly, and affordable solution that will simplify your radiology center operations. We guarantee speedy implementation, plus you have a choice of cloud, on-premises, or hybrid implementation. Innsof is committed to helping you achieve excellence, and we can tailor the software to fulfil your specific requirements. Our team will be happy to provide tech support should you face any issues.
5. **What is the future of RIS?** — The future of RIS is closely linked to technological developments, especially in cloud computing and AI. AI is being integrated in RIS solutions for process automation, and enhancing the accuracy and efficiency of diagnoses. It is expected that this development will give rise to innovations in predictive analytics, helping to detect diseases early, plan treatments meticulously, and deliver enhanced patient care.
- (3 lorem items commented out). CTA: **Submit A Query** → `/contactus`

**Testimonials** — shared block; "Allevia Clinic" (Medcare quote, "5 years;." typo).
**Pricing** — commented-out placeholder ("Innsof Medcare Pricing").

---

### Page: Innsof LIMS (`/product/lims`)

**SEO:**
- Title: "Improve Your Lab Operations with LIMS | Advanced Lab Management System"
- Description: "Discover the power of LIMS (Laboratory Information Management System) to enhance efficiency, accuracy, and compliance in your lab."
- Keywords: "lims,lims system,lims software,lab information system,"
- Canonical: `https://innsof.com/lims` (wrong)

**Hero** (`.lims-banner`, icon `/images/product-icon-9.svg` alt "Advanced Lab Management software")
- H1: "Advanced Lab Management System"
- (commented H4: "Smarter Solution For Seamless Care")
- Subtitle: "Embark on a Digital Transformation Journey, Minimize Effort and Boost Your Lab Efficiency with Innsof LIMS"
- "Free Trial" commented out.

**Intro** (image `/images/lims-tab.png` alt "Lab Management software")
> Innsof LIMS is a simplified but powerful Laboratory Information Management Software solution. It efficiently manages the sample life cycle end-to-end, tracks lab data and helps to optimize workflows. From the reception and sample collection to report validation and delivery, it helps you to manage your lab effectively. Whether it’s queue management or quality control, you can be sure that every task is managed smoothly and swiftly. By minimizing manual intervention, it enhances accuracy, accelerates sample release, and ensures efficiency.

**Tab bar:** Overview · FAQS · Testimonials

**Overview — features** (images `/images/lims-1..8.png`)
1. **Queue Management** — *Minimize waiting and revolutionize patient experience* (alt "lms")
   > Manage queues in the lab efficiently with our automated token system. Each patient in the queue is advanced automatically and called in for sample collection. Patients are assigned unique IDs and their information is stored, making it easy to retrieve information about them when they come for another test the next time and comparing previous test results with the current. The tokens contain the patient ID and vital information, enabling lab professionals to do their jobs more efficiently. In the case of emergencies, the current token can be put on hold and that patient can be sent in for sample collection.
2. **Automated Billing** — *Simplify billing and maximize revenues* (alt "lab management system")
   > This feature in Innsof LIMS allows invoices to be generated automatically, collecting payments from patients before they go to submit their samples. At the reception, the patient can simply submit the doctor’s note or verbally inform the receptionist of the tests they need to undergo. These tests are added to the invoice, along with information like insurance, loyalty, wallet, and so on. The billing system accepts multiple payment modes like debit card, credit card, cash, loyalty points, digital wallets, UPI, and store wallet points; in case the tests are covered under the patient’s insurance, that is also indicated.
3. **Sample Management** — *Intuitive management across the sample lifecycle*
   > Sample management is the most critical function of Innsof LIMS, providing accurate records of samples, and tracking it from the moment it is collected in the lab, throughout its lifecycle. This feature stores vital information about the sample like storage, source, date of expiry, technician name, and so on. This helps to reduce the risk of contamination, expiry or loss of the sample. The system tracks the location of the sample right up to the box, shelf, or freezer where it is stored. Secure storage of sample information is essential to ensure efficient processing as well. The system can also track the movement of the sample from one lab unit to another or to an outside lab when outsourced due to lack of capability in your lab for a specific test. It updates the chain of custody to track the sample efficiently and eliminate any mix-ups
4. **Lab Instrument Integration** — *Streamlines processes and improve accuracy*
   > The Lab Instrument Integration feature of Innsof LIMS offers enhanced integration with lab instruments, allowing the system to embed control files into instruments to control its operations. With data integration, you are assured of more secure management of data; this can be configured according to the unique requirements of each lab. Save time and effort needed for processing data, get insightful reports, and make sure that you can safely access data from various instruments. Innsof LIMS is also capable of importing result files from instruments, utilizing the data so extracted to conduct quality control evaluations and generate results seamlessly.
5. **Health Packages and Price Lists** — *Bundled tests and special pricing to attract more customers*
   > Design a number of health packages catering to different categories of patients, like women over 40 for gynaecological issues, heart patients, stroke patients, diabetic patients –you can combine glucose level tests with say kidney function and similar tests – or any other grouping you want. You can also offer packages like executive health checkup, premium check up, and so on, where you club a number of tests to deliver an overall health report to the customer. You can even create annual or quarterly packages where certain combinations of tests are conducted every month or every quarter. You can encourage customers to sign up for these packages by providing preferential or reduced price lists.
6. **Lab Execution System** — *Smooth workflows and standardized procedures for swift execution*
   > Innsof LMS allows you complete control over the execution of lab procedures. Lab technicians are provided solutions to aid step-by-step lab process configuration.The software provide easy options for test result entry, pathologist report verification, and generation of digital reports.Thanks to advanced configuration options, steps can be defined clearly to guide analysts and simplify lab processes, thereby reducing turnaround time. With continuous integration, lab staff can download data in real-time when the process is ongoing.
7. **Inventory Management** — *Ensure optimal inventory, reduce costs, and eliminate delays*
   > Manage your inventory efficiently to ensure that you always have adequate supply of consumables like reagents, gloves, syringes etc. and other equipment to carry out uninterrupted sample collection and processing. Set reorder levels to trigger alerts when stocks go below a certain level, and never be out of stock or make patients wait. Avoid overstocking, which may take up critical space and increase carrying costs. Track expiry meticulously to ensure that consumables are used up in time, and that no product is used after expiry. The inventory management feature provides insights on consumption of materials, enabling you to predict future trends and plan procurement better
8. **SMS/Email Notifications** — *Update patients about their results in real time*
   > Innsof LIMS sends notifications to patients as soon as their lab test results are ready and validated. They can access the reports online, and don’t need to physically visit the lab to pick up hard copies. Notifications are also sent in case there are any updates, like, for example, if the sample has to be collected again for some reason.

**FAQ**
1. **What exactly is a LIMS?** — A LIMS is a software solution designed specifically for labs, to simplify tracking and management of lab data and processes. It’s a central repository of lab data that enables lab staff to store, manage, and access data when required. it provides several functions and help labs to fulfil regulatory requirements.
2. **What are the benefits of using a LIMS?** — A LIMS offers a number of benefits to lab staff. They can handle large volumes of data, minimize errors by reducing human intervention, boost accuracy, efficiency, and productivity, adhere to compliance, and facilitate improved collaboration internally. It also helps to reduce costs overall, leading to increased profitability.
3. **My lab is very small, and I only have a handful of employees. Do I need a LIMS?** — Firstly, even in a small lab, Innsof LIMS will help you increase your accuracy and efficiency, allowing you to serve patients better. Secondly, implementing this software will help you scale your lab operations to serve more patients and generate more revenue.
4. **How will Innsof LIMS help to improve data management in my lab?** — Innsof LIMS provides a central database, and a single system to track, organize, and share lab data. It breaks data silos and eliminates disparate systems, simplifying data access. By automating workflows and minimizing errors, standard operating procedures can be easily implemented. It improves data integrity and consistency, data accessibility, and data security. Simplified monitoring of lab processes, easy report generation, and tracking progress of tests, are some of the ways in which lab managers can manage lab data more effectively.
5. **How are lab errors reduced by a LIMS?** — Innsof LIMS automates many manual processes and enforces SOPs. Lab staff can scan RFIDs or barcodes to track samples and verify that the correct samples are undergoing the correct tests, and that their results are accurately recorded. Potential discrepancies like missing data or results out of the specifications can be immediately flagged by the system, prompting the lab staff to take remedial measures. Automated alerts can be sent to relevant personnel so that deadlines or tasks are not missed.
6. **Can you integrate other functions like Finance with the LIMS?** — Yes, it is possible. We can easily integrate it with your LIMS for added convenience and faster processing of transactions and unifying workflows, should you require.
- (2 lorem items commented out)
- CTA: **Submit A Query** → **`#` (broken — other product pages link `/contactus`)**

**Testimonials** — shared block; "Allevia Clinic" (Medcare quote).
**Pricing** — commented-out placeholder ("Innsof Medcare Pricing").

---

## Module pages structure

All four module pages (`/module/*`) share one template, distinct from product pages:

- **No `@{ ViewBag }` block** → no page title/meta/keywords/canonical; default layout title. Not in sitemap; only linked from `/service` page.
- CSS: `~/css/modules.css`, `~/css/blog-page.css`, `~/css/common.css` (linked at the **bottom** of the view body) + a page-specific inline `<style>` block (`.inventory-section .inventory-card ...`) containing invalid `color: 131313;` (missing `#`). The hero reuses the `blog-banner-sec` class from the blog CSS.
- Sections in order:
  1. **Hero** `section.blog-banner-sec` (inline bg: Asset/Inventory `#F4F2FD`, Finance/Procurement `#F1F4F8`) — two columns: H2 title + paragraph (left), illustration SVG (right). No H1 on any module page. A stats row is HTML-commented out on all four: **"24 hrs Customer Support" / "12+ Years Total Experience" / "100+ Happy Customers"** (possible content for new site's stats band).
  2. **Feature-icon grid** — icon SVG + H4 (title broken across lines with `<br>`) + paragraph.
  3. (commented-out "Watch Video" block — heading "Comprehensive Inventory Management Solution for Enhanced Efficiency, Traceability, and Cost Optimization" + lorem ipsum + thumb/play icon; identical copy-paste on all 4, images missing).
  4. **Screen showcase** `section.pharmna-tab-sec.inventory-section` — alternating zig-zag cards: product screenshot + H3 + H5 subtitle (Procurement has no H5) + paragraph.
  5. (Inventory only) **Diagram** section: H4 "Smart Inventory Management with Real-Time Visibility, Location Sync, and Actionable Insights" + `inventory-diagram.svg` (desktop) / `inventory-diagram-mob.svg` (mobile).
  6. **Demo CTA** — H4 "Facing Challenges with <X> Management?" + H3 "Request for a Demo"; the enquiry form (Your Name / Contact Number / Email Address / Message / "Submit Enquiry") is Razor-commented out; live CTA is **"Contact us" → `/contactus`**. Background likely `images/modules/facing-challenge-bg-img.jpg`.
- Interactive behaviour: none (no JS, no accordions/sliders). Mobile/desktop diagram swap via CSS only.

### Page: Asset Management module (`/module/asset-management`)

**Hero** — H2: "Smarter Asset Management for Better Efficiency, Accuracy, and Visibility"
> Asset management from Innsof ERP is a smart and centralized pharmacy software that tracks, manages, and optimizes the fixed and movable assets of your company. From procurement to allocation, and disposal, you get comprehensive visibility into your asset throughout its lifecycle. Seamless integration with major modules like finance and inventory ensures minimal manual errors, improves compliance and maximizes ROI. Our clinical software helps in streamlining operations and enhancing decision-making, giving you enhanced clarity and stronger control over every asset.

(Illustration `/images/modules/asset/asset-illustration.svg`. Note SEO keyword-stuffing "pharmacy software"/"clinical software" in an asset context.)

**Feature grid** (icons `/images/modules/asset/asset-icon-1..8.svg`)
1. **Comprehensive Asset Lifecycle Tracking** — Get end-to-end lifecycle management of assets, from procurement and allocation, to maintenance, audits, and sale or disposal. Ensure precise tracking, maximum visibility, and greater control in every stage. Be empowered to take more effective decisions, increase accountability, and extend asset value.
2. **Real-Time Asset Visibility** — Whether its intra-company transfer to other business units or other departments in the same unit, know where your asset is at any given point in time. Get real-time data on the condition, usage, and location of your asset. Take informed decisions speedily, ensure minimal downtime and boost productivity across your business with the intuitive dashboard.
3. **Depreciation Management** — Configure depreciation rules to ensure automated calculation year-on-year, based on type, usage, and accounting standards. Get salvage value at the end of asset year, accumulated depreciation, and know the asset value at a glance. Comply with regulations and be audit-ready and ensure accuracy of financial reports.
4. **Barcode Integration** — With seamless integration of barcoding options, tag and track assets easily, and manage inventory accurately. Reduce manual errors and enable quick location and retrieval, identification, and valuation with the best healthcare management software.
5. **Multi-Location & Departmental Control** — Efficiently manage assets on hand spread over multiple business units, branches, offices or locations, and exercise control centrally. Easily monitor asset utilization, and allocate assets more effectively, whether fixed or movable. Determine access levels and assign roles according to departments or locations, and maintain detailed utilization logs to avoid under-utilization, and enable smarter inter-departmental transfers.
6. **Custom Reports & Analytics** — Generate in-depth reports, real-time data, gaining actionable insights with just a few clicks, provided by robust reporting and analytics tools. Custom reports on asset utilization, total cost of ownership and other factors are available with drill-down capabilities to identify bottlenecks, forecast needs, and strategize. Track asset, driving smarter business decisions that afford complete control and fuel growth.
7. **Procurement** — Simplify and streamline asset procurement end-to-end with Innsof’s procurement management solution. Trigger automated RFQs and purchase requests, make vendor comparisons on pricing and delivery schedules, speed up multilevel approval workflows, and PO generation. Ensure transparency, control costs, align with internal policies, and guarantee procurement in time. Guarantee efficient asset acquisition and management from the outset.
8. **Seamless Integration with Accounts** — Seamless integration with Accounts facilitates accurate budgeting, eliminating duplication of entries or purchases, and helps in efficient lifecycle planning from the outlet. Any entry made in the Asset Master is reflected in the relevant head of Accounts, giving you a clear picture of the accounts payable, depreciation as expense, and similar, reducing manual work and effort.

**Screen showcase**
1. **Asset Purchase** (`asset-purchase-screen.png`, alt wrongly "Item Master") — *Streamline Asset Procurement and Entry with Automated Tracking, Vendor Details, and Financial Integration*
   > Enhance efficiency of asset purchase by streamlining procurement and entry processes with automation. Monitor asset status in real time with automated tracking, minimizing human errors and delays. Supplier management is significantly simplified by integrating with vendor details. You can also ensure prompt deliveries and proper documentation. With financial integration, purchase data and accounting systems are connected, simplifying budgeting and expense tracking, and improving audit readiness of your business. These features combine to create a seamless and transparent workflow that improves, control, compliance, and operational efficiency.
2. **Asset Transfer** (`asset-transfer-screen.png`, alt wrongly "Stock Request") — *Enjoy seamless transfer of assets between business units, track movements and approvals accurately, gaining clear visibility across your company.*
   > Accurate tracking and real-time visibility enable seamless and efficient asset transfer between business units. The movement and approval process are both automated so that you can ensure that the assets are transferred with the proper authorization, and avoid delays. By documenting every step, you can mitigate risk, and prevent miscommunication. You also get complete transparency as you have detailed records of asset history, location, and the parties involved. Improve accountability, interdepartmental coordination, and ensure optimal asset utilization throughout your company.
3. **Asset Sale** (`asset-sale-screen.png`, alt wrongly "Stock Transfer") — *Ensure accurate recording of asset sales, know the exact value, maintain precise financial records and ensure compliance.*
   > Assets are often sold, either to improve cash flow, or because the asset is no longer needed, and it has to be recorded. You can significantly improve this process by implementing systems that guarantee precise documentation and valuation. You can ensure fair sale prices when you know the exact book and market values of each asset, and that there are no financial discrepancies. With automation in recording sales of assets, you can verify that all the information is correctly documented, thereby complying with regulations and ensuring audit readiness. You can make better decisions, minimize errors, and guarantee accountability throughout the entire process.
4. **Asset Disposal** (`asset-disposal-screen.png`, alt wrongly "Stock Receipt") — *Dispose assets with Clarity by recording, tracking, and finalizing asset retirements with complete transparency, control, and audit-ready documentation.*
   > When assets are no longer usable, have reached the end of their life, or aren’t required, they have to be disposed or retired. Make the process more accountable and efficient with Innsof’s asset management module. It records and tracks every step of the disposal right from the initial decision, offering you complete transparency. When you have to write off assets, you have all the required approval in place. It also enables complying with internal policy and external regulations. Mitigate risk and enhance the integrity of the asset lifecycle management with the increased visibility and control the system offers.
- (commented-out: "FOC compensation" card copied from Inventory; commented-out inventory diagram section with broken `./assets/images/...` paths.)

**CTA** — "Facing Challenges with Asset Management?" / "Request for a Demo" → **Contact us** `/contactus`.

### Page: Finance Management module (`/module/finance-management`)

**Hero** — H2: "Smart Finance Management for More Profitable Operations"
> Innsof’s Finance Management software empowers retail outlets, trading business,and chains with total control over financial operations. Smart tools for tax, budgeting, and analysing data, automating accounting and financial reporting, providing real-time insights, and supporting strategic decision-making; these make it a robust backbone for your financial operations, boosting efficiency and profitability.

(Illustration `/images/modules/finance/finance-illustration.svg`; commented-out `finance-illustration-img.png`.)

**Feature grid** (icons `/images/modules/finance/finance-icon-1..14.svg`; icon-15/16 unused)
1. **Multi-level Accounts** — Create and manage an account structure that is flexible and aligned to your financial requirements with our accounts management software. Get support for multi-level accounts, cost centres, and departments, to organize efficiently and track more accurately. Ensure streamlined reporting across business units and operations for greater clarity.
2. **General Ledger (GL)** — Efficient management of general ledger that enables automation from all other departments or posting of manual journal entries. Achieve accuracy, adhere to compliance, and gain visibility into your financial transactions with features like inbuilt approval workflows, detailed audit trails, and support for recurring and reversing journals.
3. **Recurring Vouchers** — Easy configuration of recurring entries like rent, utility bills, insurance premiums, salaries, and subscriptions can be posted automatically on pre-defined schedules. Save time and effort, enhance accuracy, and ensure consistency for routine transactions across outlets and business units.
4. **Accounts Receivable (AR)** — Stay on top of your accounts receivables by monitoring customer outstanding continuously with our inventory and invoice software. Ensure that you never miss a payment, by applying collections to invoices, efficiently managing credit notes, and tracking overdue payments through ageing reports. Follow up with customers promptly and boost invoice payment conversions.
5. **Accounts Payable (AP)** — Manage supplier invoices efficiently, track due dates consistently and schedule payments to avoid late payment penalties. Easily handle debit notes and have clarity and real-time visibility into outstanding payables, helping your firm to maintain robust relationships with vendors and exercise greater control over your cash flow.
6. **Fixed Assets & Depreciation** — Maintain a comprehensive register of assets, automate maintenance and servicing, and depreciation schedules in line with accounting standards. Get the exact picture of the value of your assets at any given time. Manage intra company transfers diligently, gaining 360-degree visibility into your assets for easy location and retrieval.
7. **Expense Allocation & Admin Distributions** — Allocate costs including overheads across departments, cost-centres, projects, or branches with precision. Streamline admin cost distribution and track expenses accurately, efficiently budgeting to ensure smooth cash flows. With rule-based cost allocation and profitability analysis, meticulously track every rupee, gaining sharp financial insights.
8. **Bank Reconciliation** — Smooth and easy bank reconciliation with system transactions help ensure precision in financial records, with manual overrides and auto-matching. Identify mismatches, point out discrepancies, and simplify adjustments to save time, eliminate errors, and gain clarity about your company’s cash position in real-time. Get audit-ready reports, and maintain compliance.
9. **Financial Reports & Statements** — Generate financial statements like the Profit & Loss Statements, Balance Sheets, Trial Balance, Cash Flow Statements, and any other statements required for checking the financial health of your business and for audit purposes, swiftly, and precisely, with complete drill-down capability.
10. **Multi-Currency Support** — Transactions across countries and business units are no longer problematic with multi-currency support provided by our finance management software. Get accurate, real-time exchange rate updates, track gains and losses in currency conversions. Ensure compliance with international regulations, smooth international transactions, and get a precise picture into overall cash and profitability situation.
11. **Audit Trails & Approval Workflows** — Get in-depth audit trails that track every single financial transaction, maintaining a detailed log, and allowing role-based access controls. The inbuilt approval workflows allow better control and transparencies, ensuring swift and efficient approval mechanisms for critical transactions, maintaining a secure and traceable record.
12. **Financial Analytics & Dashboards** — Visually rich and detailed dashboards in our inventory and accounts software provide a bird’s eye view of overall financial position, revenues, expenses, and profitability. Make informed and smarter decisions, accurate predictions for the immediate future, identify wasteful expenditure, and take remedial measures to rectify them. And so it one of the best finance management software on the market.
13. **Taxation** — Ensure accurate calculation of tax liability, keep track of due dates, and remit taxes in time to avoid penalties. Maintain adherence to domestic and international regulations, facilitate business continuity, generate precise tax reports, minimize errors, and simplify audits, reducing manual effort.
14. **Budgeting and Controls** — Our robust budgeting tools empower you to plan smarter. With our retail finance management solution, you can set financial limits, track actual against budgets, and avoid overspending. Configure the system to send you alerts in real-time, and gain valuable insights from analytics. Make informed decisions, maintain financial discipline, and drive sustainable growth across your company branches.

**Screen showcase** (`/images/modules/finance/*-screen.png`)
1. **Chart of Account** (`chart-of-account-screen.png`) — *Keep meticulous records of all financial transactions, organize and categorize financial information in a structured manner, simplifying tracking and analysis.*
   > The chart of accounts provides a list of all the accounts in your company’s general ledger, divided into categories like assets, liabilities, owner’s equity, income, and expenses. You can budget and track easily, and generate reports as all the financial data is well-organized. This structured format not only ensures consistency and accuracy across departments, it also helps in making informed decisions and facilitates smooth audits. You can generate financial statements with this feature and also analyse business performance as you get a clear view of money inflows and outflows.
2. **Journal Voucher** (`journal-voucher-screen.png`) — *Seamlessly record financial transactions accurately, with controlled journal voucher entries, maintain compliance, and ensure audit-ready transparency.*
   > This option is used to record non-cash transactions such as outstandings, adjustments, and internal transfers, even though the system enables maximum automated vouchers. You can ensure that all transactions are documented accurately, with appropriate debit and credit entries. With controlled journal voucher entry, you can minimize the risk of errors and fraud, follow internal controls, and ensure that financial activities adhere to accounting standards. As every voucher is backed by detailed documentation and approvals, it’s easier for you to track the purpose and origin of each entry. This also ensures the system is always audit-ready and fully transparent.
3. **Receipt Voucher** (`receipt-voucher-screen.png`) — *Simplify receipt entry and settlement across payment modes, and ensure accurate financial reporting with transparent, centralized, error-free voucher management*
   > Receipt Vouchers are used to document all types of incoming payments, through cash, cheque, bank transfers, or digital payment platforms. With this function, you can ensure that every inflow is accurately recorded, categorized, and reconciled in your system. You can track in real time and reduce manual errors by centralizing the receipt process. A well-managed receipt voucher system, can help you to perform precise financial reporting, strengthen internal controls, and speed up the reconciliation process. You also get a ready and easy reference for future audits and get clarity and visibility into customer payments.
4. **Payment Voucher** (`payment-voucher-screen.png`, alt wrongly "Stock Receipt") — *Simplify fund disbursements across business units with secure, verified, and audit-ready payment voucher entries*
   > Payment Vouchers are essential for recording the disbursement of funds from your business. Whether you have to pay vendors, salaries, utility bills, or settle inter-department expenses, this facility ensures that each payment is verified, approved, and properly documented. This feature supports multiple payment modes and helps you to maintain compliance with internal policies and regulations too. Payment vouchers can be integrated with banking systems and payment gateways, thereby reducing manual work and boosting security. As all the requisite details are captured, this feature ensures your system is audit ready, facilitates transparency and accountability across your business units.
5. **Cheque Handling** (`cheque-handling-screen.png`) — *Track PDCs with precision and seamlessly manage received assets and issued liabilities through one unified system*
   > For any business, handling cheques efficiency is a critical part of managing financial commitments and liquidity. With this feature you can easily track PDCs, cleared, and bounced checks with complete visibility. Through the central dashboard, you can manage issued and received cheques, as payments or receivables respectively. Automated reminders can be configured for cheque clearance and maturity, so that you don’t face delays in receiving or default payments. Ensure precise tracking of cheques coming in and going out with the correct status — (received or issued, deposited, cleared, or dishonoured), and whether they are post-dated or current. Automate management of cheque book and printing of cheques, and reduce manual effort.
6. **Inter Company Journals** (`icj-screen.png`) — *Facilitate intra-group transactions—record and reconcile intercompany deals with full visibility and maintain compliance*
   > Inter-Company Journal functionality becomes essential when you have multiple entities under the same umbrella. ICJ enables you to seamlessly record, reconcile, and report financial transactions among your various companies. This way, all shared services, internal transfer, and billing can be accurately recorded in all the companies’ books. It helps you to maintain complete audit trails and automated matching of corresponding entries, allowing you to be transparent and avoid inconsistencies. Financial reporting becomes a breeze, and adhering to regulatory compliance is simplified. Therefore, inter-company transactions don’t lead to liabilities that are ignored, or in double counting.

**CTA** — "Facing Challenges with Finance Management?" / "Request for a Demo" → **Contact us** `/contactus`.

### Page: Inventory Management module (`/module/inventory-management`)

**Hero** — H2: "Streamlined Inventory Management for Efficiency and Growth"
> Inventory management software from Innsof is a robust, centralized solution that streamlines every element of inventory management. Whether it’s real-time tracking, product categorization, expiry control, or automated reordering, the software handles it smoothly. With batch tracking, barcode scanning, and SKU management, ensure accurate stock, minimize losses, and enhance operational efficiency. With seamless multi-location integrations, businesses are empowered to maintain availability and make informed inventory decisions.

(Illustration `/images/modules/inventory/inventory-illustration.svg`.)

**Feature grid** (icons `/images/modules/inventory/inventory-icon-1..10.svg`)
1. **Centralized Inventory Management** — Effectively manage damages in transit, returns, and replacements with a consolidated and centralized inventory management. Seamlessly manage and transfer stock across business units and locations with our pharmacy inventory software.
2. **Product Master & Category Management** — Efficiently categorize medicines and medical equipment, easing and speeding up searching, retrieval, and classification. The comprehensive stock master database in our pharmacy management software facilitates entry of minuscule details, enhancing efficiency in inventory operations.
3. **Accurate Product Location Management** — With our detailed location tracking, identifying the shelf, rack, or bin where each product is stored in the warehouse or your store, is simplified. Avoid delays by searching quickly, and boost efficacy of stock storage and retrieval, managing inventory better.
4. **Setup and Manage SKU’s Efficiently** — Our pharmacy ERP solution helps to identify and locate products quickly and easily with Stock Keeping Units, unique identifier codes for each medicine. Monitor availability, margins, profitability, inventory loss, selling price, and more with just a few clicks.
5. **Ensure Continuous Stock Availability** — Say goodbye to stock-outs and overstocking, avoid dead stock, and ensure uninterrupted availability of medicines, and enhance patient satisfaction with our health tech software. Configure reorder levels manually or enable automated reordering based on stock movement and urgency.
6. **Effective Expiry Management Solution** — Resolve the challenge of monitoring drug expiry efficiently and exercise precise control over drug entries with our unbeatable retail pharmacy software. Maintain detailed record of all drugs and strategize to sell off drugs nearing expiry to avoid dead stock and reduce costs.
7. **Batch And Lot Tracking** — Batch-wise tracking helps to ensure complete, meticulous traceability of medicines and medical supplies. Easily locate any product at any time, simplifying recalls in the event of any issues.
8. **Remote Real-time Tracking** — Track inventory on the go, at any time, with Innsof Pharma’s powerful pharmacy inventory management solution and mobile app. Stay on top of inventory information regardless of the number of warehouses or business locations involved.
9. **Barcode & QR Code Integration** — Barcodes and QR code scanning facilitate speedy and accurate inventory transactions, minimizing delays and enhancing efficiency.
10. **Data-driven Inventory Decisions** — Our pharma retail ERP software offers analytics, demand forecasting, and stock movement patterns that enable informed decision-making when it comes to placing orders with vendors.

**Screen showcase** (`/images/modules/inventory/*-screen.png`)
1. **Item Master** (`item-master-screen.png`) — *Maintain a centralized source of truth for detailed product data, streamline operations, minimize errors, and facilitate data-driven decision-making.*
   > Comprehensive database that contains detailed information about specific products that help managers to take informed decisions about products. Information pertaining to manufacturer, ingredients, indications, expiry, quantity purchased, country of origin, various drug codes, category, brand, location, price, unit of measurement, and more, are set up and recorded here. It helps in optimizing and improving the ROI on stocking and selling products, maintaining compliance with regulations and improved decision-making.
2. **Stock Request** (`stock-request-screen.png`) — *Request stocks from other business units effortlessly with seamless connection, optimize inventory, and ensure business continuity.*
   > The stock request feature allows business units facing product or material shortage to request transfers from other units for instant replenishment. By checking available quantity and category, along with the unit, your task is simplified. Automated transfers can ensure accurate inventory records, improve coordination and minimize logistical errors. This feature helps streamline stock transfers, ensuring enhanced utilization of resources, boosting operational agility and facilitating smooth inter-business unit operations.
3. **Stock Transfer** (`stock-transfer-screen.png`) — *Effortless stock transfers that connect business units and ensure smooth inter-business unit operations.*
   > This feature allows you to record new entries of the transfer of stock from one unit to another, and it can be fetched by the system easily against stock request from outlets or done manually. By adding all the details like quantity (from available quantity displayed) batch, expiry, price, amount, and so on, you can ensure accuracy and ensure that no business unit gets stocked out. Business continuity is facilitated by quick and seamless stock transfer with this feature.
4. **Stock Receipt** (`stock-receipt-screen.png`) — *Record stock receipts accurately, track and verify transfers, maintaining full transparency and control over stock.*
   > Recording receipt of stock transfer as marking acknowledgement easily against stock transfer from store or other business units, and entering the relevant details helps in maintaining transparent, accurate records of available stock of different products, along with the batch, price, expiry, and other details. This helps in knowing when to reorder, and also ensures that the stock details are updated in the system to reflect the actual position.
5. **Stock Physical Count** (`stock-physical-count-screen.png`) — *Ensure accurate inventory with stock verification in real time, and simplified discrepancy tracking.*
   > Verify the stock on hand easily with this feature, compare the physical count with the system records, and check for differences. This feature helps in checking for discrepancies, and immediately detect administrative errors, fraud, inventory shrinkage, loss, or theft. Real-time stock counting and verification can help you maintain up-to-date inventory data, and devise methods to minimize inventory loss and ensure accuracy of records. This feature also helps in making improved demand forecasting and boosting supply-chain efficiency.
6. **Product Conversion** (`stock-conversion-screen.png`) — *Extend shelf life and easily convert stocks nearing expiry into saleable products, maintain control, and boost profitability.*
   > Here you can select the business unit and site, and the item which has to be converted as it’s nearing expiry. Its details like batch, expiry, etc. are displayed, and you need to enter the quantity and amount. This feature helps you to minimize dead stock by pushing products close to expiry to be converted, so that they can be sold as quickly as possible. This can help you eliminate or minimize losses from unsold stock.
7. **Expiry Tracking** (`expiry-tracking-screen.png`) — *Stay On Top of Expiry, Track, Manage, and Act on Ageing Stock with Precision, Visibility, and Timely Notifications.*
   > Expiry tracking is crucial for managing inventory that’s time sensitive or perishable. By monitoring product shelf-life precisely, you can track and act on ageing stock before it expires. Get visibility in real time and prompt notifications to prioritize stock rotation, reduce wastage, and stay compliant with safety regulations. Ensure quick identification and removal of expired goods, protect customer safety and optimize inventory turnover with this feature. Notify relevant business units about products reaching expiry, and enhance overall efficiency and profitability of operations.
- (HTML-commented, image exists: **FOC compensation** — *Ensure transparency in stock adjustments with accurate tracking of supplier compensation, maintain compliance and a clear audit trail.* — "On selecting the business unit and site, you can select the vendor, promotion, and the type from the dropdown along with the reference number. In the Promotion and Expiry Grid, select the item. This will display the unit, price, batch and expiry. Once you enter the quantity, the amount will be displayed automatically. You can view a list of all items with FOC, make edits to entries, and post them to confirm. In case of entries with errors, you can roll back the changes, and print all entries required." — candidate to restore.)

**Diagram section** — H4: "Smart Inventory Management with Real-Time Visibility, Location Sync, and Actionable Insights"; `inventory-diagram.svg` / `inventory-diagram-mob.svg`. (Commented alt heading with typos: "Complete Control on Healthcare hain stores with our multi-location Healthcare store POS Softeare".)

**CTA** — "Facing Challenges with Inventory Management?" / "Request for a Demo" → **Contact us** `/contactus`.

### Page: Procurement Management module (`/module/procurement-management`)

**Hero** — H2: "Procurement and Supply Chain Management"
> Simplify and streamline your procurement journey with Innsof’s intelligent Supply Chain Management module. From vendor onboarding and intuitive vendor portals to seamless collaboration on purchase orders, shipment tracking, goods receipts, invoicing, and returns—manage every step effortlessly. Enhance transparency, foster stronger vendor relationships, and achieve efficient, error-free procurement operations in one integrated platform.

(Illustration `/images/modules/procurement/procurement-illustration.svg` and `procurement-illustration-img.png`.)

**Feature grid** — **all 6 icons broken**: paths use non-existent nested folder `/images/modules/procurement/procurement/procurement-icon-N.svg` (real files are at `/images/modules/procurement/procurement-icon-N.svg`); icon-1 also used twice.
1. **Smart Vendor Collaboration** — Collaborate efficiently through integrated vendor portals that support quotations, order confirmation, delivery tracking, and invoicing in a single flow.
2. **Centralized Vendor Management** — Maintain a unified vendor database with list of products vendor dealt with, full transaction history, ratings, discounts, and delivery performance to streamline decisions and build stronger partnerships.
3. **End-to-End Procurement Automation** — Automate the complete procurement lifecycle—from purchase requests to invoicing—ensuring accuracy, compliance, and reduced manual work.
4. **Real-Time Stock Replenishment** — Trigger auto-replenishment based on stock levels, sales trends, or forecasted demand—minimizing stockouts and overstocking.
5. **Improved Cost Control and Cash Flow** — Handle consignment purchases, automate accounts payable, and improve financial planning by tracking obligations without upfront payments.
6. **Enhanced Visibility and Compliance** — Gain clear visibility into supplier performance, purchase status, and delivery timelines while maintaining audit trails and procurement policy compliance.

Commented-out older feature cards (copy available if wanted): **Purchase Agreement**, **Vendor Management**, **Stock Replenishment Automation** (body duplicates Consignment Invoice text), **Vendor Portal**, **Inventory and Accounts Payables Integration**, **Vendor Selection & Comparison**.

**Screen showcase** (no H5 subtitles; images `/images/modules/procurement/*.png`)
1. **Request for Quotation** (`Request-for-Quotation.png`) — Ensure that the right vendor is selected for procurement by sending an RFQ to each selected vendor with details of goods and services required, populated from the Purchase Requests sent by different business units. This feature in our pharmacy ERP solution helps to compare responses, prices, and lead times, enabling the selection of the most suitable supplier, in a single interface.
2. **Purchase Request** (`Purchase-Request.png`) — Allow business units to raise purchase requests based on stock levels or requirements and initiate the procurement process quickly and smoothly with our pharmacy management software. Ensure accuracy and promptness in the first step of procurement of goods and services from vendors.
3. **Purchase Order** (`Purchase-Order.png`) — Ensure quick and seamless ordering of goods and services with accurate quantities, types, quality, expiry dates, and prices as agreed upon in the proposal. Keep procurement costs low and ensure timely service, product availability and business continuity. Never lose customers or revenue.compliance across the organization. *(broken sentence ending)*
4. **Purchase Receipt** (`Purchase-Receipt.png`) — Generate purchase receipts against purchase orders as a record of purchase from a specific vendor, simplifying ordering in the future with our health tech software. Verify order details and update inventory in real time, facilitating tracking of payments due to vendors. Eliminate discrepancies, enhance stock accuracy and boost financial transparency while making procurement streamlined and transparent.
5. **Purchase Return** (`Purchase-Return.png`) — Maintain accurate records of goods returned to vendors due to damage, difference in items sent, or unacceptable quality standards. This critically important feature in our pharmacy retail solution helps ensure that the accounts payable reflects the correct amount due.
6. **Consignment Invoice** (`Consignment-Invoice.png`) — Enable seamless tracking of the consignment, recording products received without necessitating immediate payment and ensuring accuracy in stock records. With this feature, the invoice is automated on sale of items, updating accounts payable records automatically. Improve cash flow and minimize financial risk while assuring compliance with supplier agreements.
7. **Procurement Analytics and Reports** (`Procurement-AnalyticsandReports.png`) — As one of the best pharmacy software in India, Innsof Pharma provides detailed analytics and visual dashboards that facilitate strategizing and planning for the future. Insightful reports help to gauge and monitor the market and purchase, trends, order cycles, vendor performance, seasonal variations, and shifting customer preferences (for non-prescription drugs and medical products), allowing you to make accurate forecasts and take quick, data-driven decisions that fast-track your business growth.

**CTA** — "Facing Challenges with Procurement Management?" / "Request for a Demo" → **Contact us** `/contactus`.

---

## Duplicated content, placeholders, broken links (summary)

**Duplicated**
- Product pages: one template copy-pasted 4x (plus Pharma/Medcare/HRMS/POS/Ecommerce). Testimonial heading block identical on all; "Allevia Clinic" Medcare quote reused on EMR, RIS, LIMS. FAQ lorem placeholders and pricing mockups duplicated everywhere.
- Queue/token-system copy is near-identical across EMR, RIS, LIMS; Inventory/Expiry copy overlaps between Financials, LIMS and Inventory module; Procurement overlaps Financials "Purchase Management" and Asset "Procurement"; Fixed Assets/Depreciation overlaps Finance module and Asset module. Good candidates for shared, product-tagged feature records in the new CMS.
- Module template copy-pasted 4x (commented "Watch Video" lorem block, stats row, demo form).
- SEO keyword-stuffing ("pharmacy software", "health tech software", "best pharmacy software in India") inserted into generic module copy.

**Placeholders / dead content (do not migrate)**
- Commented "Free Trial" buttons (`href="#"`), Features/Pricing tabs, full QAR pricing tables with lorem rows (wrong product names), lorem FAQ items, lorem "Watch Video" block, commented demo enquiry forms (no backend).
- Commented stats: 24 hrs Customer Support / 12+ Years Total Experience / 100+ Happy Customers (confirm with client before reusing).

**Broken / incorrect**
- Canonical URLs on all 4 product pages point to `/emr`, `/financial`, `/rims`, `/lims` (real paths are `/product/*`). Use 301s + correct canonicals in Next.js.
- LIMS "Submit A Query" → `#` (others → `/contactus`).
- RIS page has no H1 (hero uses H2); module pages have no H1 and no meta tags at all.
- Procurement feature icons: 5 unique paths under non-existent `/images/modules/procurement/procurement/` → all 6 icons 404.
- EMR testimonial `alt=">Allevia Clinic"` leaks `">` text into page; RIS alt `"Reception and Billing<"`.
- Wrong alt text on Asset screens (Item Master/Stock Request/Stock Transfer/Stock Receipt) and Finance Payment Voucher ("Stock Receipt") — copy-paste from Inventory.
- Commented blocks reference missing files (`./assets/images/...`, `play-icon.svg`, `inventory-video-thumb.jpg` under finance/procurement, procurement `inventory-diagram.svg`) — harmless now but evidence of template copying.
- Inline module CSS `color: 131313;` (invalid, missing `#`).
- Single-slide Swiper with `loop: true` + autoplay (no-op / may warn); only next button rendered.
- Typos: "customersbased", "TProtect", "payment sin time", "mangement", "Innsof LMS", "It ‘s", "Recommenced", "trading business,and", "Never lose customers or revenue.compliance".

---

## Asset inventory

### `wwwroot/images` (74 MB total)

**Root `images/` — 261 files** (183 png, 73 svg, 2 jpg, 2 mp4, 1 MP4)
- Product-page assets used by these 4 pages:
  - Icons: `emr-icon.svg`, `product-icon-1..9.svg` (7 = Financials, 8 = RIS, 9 = LIMS)
  - Intro screenshots: `innsof-emr-tab.png`, `financial-tab.png`, `rims-banner-image.png`, `lims-tab.png` (unused alternates: `dr-emr-tab.png`, `innsof-fiancial-tab.png`, `innsof-hrms-tab.png`, `innsof-med-tab.png`, `innsof-phrama-tab.png`, `innsof-retail-tab.png`, `retail-tab.png`)
  - Feature images: `innsof-dr-emr-1..6.png`, `fin-1..6.png`, `ris-1..7.png`, `lims-1..8.png`
  - Banner backgrounds (CSS): `emr-banner.png`, `lims-banner.png`; "special" images `emr-special.png`, `lims-special.png`
  - Testimonials: `client-profile.png`, `rating-star.png`, `client-testimonials-background.png` (744 KB), `client-icon*.svg`
- Blog assets (blog pages no longer exist as views): `blog-card.png`, `blog-card-1..9.png` (several 600–940 KB), `blog-card-page.png`, `blog-inner-page.png`
- Company-profile PDF page images: `pdf-1.png` (2.7 MB), `pdf-2.png`, `pdf-3.jpg` (6.4 MB), `pdf-4.jpg` (6.7 MB), `pdf-4.png`, `pdf-5.png` (5.2 MB), `pdf-close.svg`
- Video files misplaced in images: `banner-vid.mp4` (1.1 MB), `product-page-side.MP4` (5.8 MB, uppercase ext), `cutting edge.mp4` (3.0 MB, **space in filename**)
- Others: `about-us-banner.png` (1.0 MB), `cutting-edge-icon*.svg`, `cutting-edge-mobile-banner.png`, `innsof-cutting-edge.png`, `pharma-card-img.png`, etc.
- Optimisation needed: many multi-MB PNG/JPGs → convert to AVIF/WebP via `next/image`.

**`images/home/` — 3 files:** `banner1.png` (33 KB), `banner2.png` (75 KB), `banner3.png` (78 KB) — homepage hero slider.

**`images/modules/` — 1 file + 4 subfolders (97 files total)**
- `facing-challenge-bg-img.jpg` (734 KB) — demo-CTA background.
- `asset/` (13): `asset-icon-1..8.svg`, `asset-illustration.svg`, `asset-purchase-screen.png`, `asset-transfer-screen.png`, `asset-sale-screen.png`, `asset-disposal-screen.png`. All used.
- `finance/` (26): `finance-icon-1..16.svg` (15, 16 unused), `finance-illustration.svg`, `finance-illustration-img.png` (unused/commented), `chart-of-account-screen.png`, `journal-voucher-screen.png`, `receipt-voucher-screen.png`, `payment-voucher-screen.png`, `cheque-handling-screen.png`, `icj-screen.png`, `financial-banner.png`, `financial-special.png` (latter two unused by module view).
- `inventory/` (32): `inventory-icon-1..10.svg`, `inventory-illustration.svg`, `inventory-diagram.svg`, `inventory-diagram-mob.svg`, 7 `*-screen.png` (+ `item-master-screen.jpg` duplicate, `foc-compensation-screen.png` for commented card), `Inventory-details-img-1..8.png` (unused), `finance-illustration.svg` (stray copy), `inventory-video-thumb.jpg` (commented block).
- `procurement/` (25): `procurement-icon-1..13.svg` (none resolve from the view because of wrong nested path), `procurement-illustration.svg`, `procurement-illustration-img.png`, 7 screenshot PNGs (`Request-for-Quotation`, `Purchase-Request`, `Purchase-Order`, `Purchase-Receipt`, `Purchase-Return`, `Consignment-Invoice`, `Procurement-AnalyticsandReports`), plus unused `End-to-End-Procurement-Automation.png`, `Improved-Cost-Control-and-Cash-Flow.png`, `Real-Time-Stock-Replenishment.png`. Mixed-case filenames — normalise to kebab-case.

### `wwwroot/videos` (164 MB)
- `hms.mp4` — **171 MB** single file (used by Home/MedcareVideo). Must be re-encoded/streamed (e.g. Mux/Cloudflare Stream/YouTube) rather than shipped in `/public`.

### `wwwroot/css` (17 stylesheets + .map files)
`about-page.css`, `blog-detail.css`, `blog-page.css`, `career-page.css`, `common.css`, `contact-us.css`, `error-page.css`, `home-page.css`, `module-inner-page.css`, `modules.css`, `pdf-page.css`, `pharma-page.css`, `product-page.css`, `service-page.css`, `sign-up.css`, `site.css`, `team-page.css`.

Usage mapping (from `grep` over Views):
- `pharma-page.css` → all 9 product detail pages; `product-page.css` → Product/Index; `modules.css` + `common.css` → 4 module pages; `common.css` also in `_Layout` and Profile.
- **`blog-page.css`** → no blog view exists; it is (mis)used only by the 4 module pages for the `blog-banner-sec` hero.
- **`blog-detail.css`** and **`module-inner-page.css`** → only `Service/Details.cshtml`; no blog-detail view exists.
- **`pdf-page.css`** → only `Home/Profile.cshtml` (company-profile PDF viewer); no dedicated "pdf" view/route.
- **`sign-up.css`** → `Auth/Login.cshtml`, `Auth/Register.cshtml` (auth views exist but are not part of the public marketing site).
- **`error-page.css`** and **`site.css`** → not referenced by any view (orphaned).

### Other relevant wwwroot files
- PDFs (product brochures): `hrms.pdf`, `lims.pdf`, `medcare.pdf`, `pharma.pdf`, `profile.pdf` — `lims.pdf` is a migration candidate for a LIMS "Download brochure" CTA (no EMR/Financials/RIS PDFs exist).
- `sitemap.xml`, `robots.txt`, `favicon.png`.
- `js/site.js` (127 lines) — Swiper initialisers (`.banner-swiper`, `.business-swiper`, `.testi-banner-thumb`, `.testi-banner-img`, `.service-swiper`, `.client-wrap`, `.mySwiper`, `.teamlead-swiper`).
