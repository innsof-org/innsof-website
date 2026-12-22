# Content Inventory: Products (part 1)

Source: `C:\Users\walee\Documents\Innsof` (ASP.NET Core MVC). Files: `Controllers/ProductController.cs`, `Views/Product/{Index,Pharma,Medcare,Hrms,Ecommerce,Pos}.cshtml`.
(Emr, Financial, Lims, Rims views exist under the same controller but are out of scope for this file.)

## Routing (ProductController.cs)

- Controller has `[Route("product")]`, so the actions resolve to:
  - `Index()` -> `/product`
  - `Pharma()` -> `/product/pharma`
  - `Medcare()` -> `/product/medcare`
  - `Hrms()` -> `/product/hrms`
  - `Pos()` -> `/product/pos`
  - `Ecommerce()` -> `/product/ecommerce`
  - `Emr()` -> `/product/emr`, `Financial()` -> `/product/financial`, `Lims()` -> `/product/lims`, `Rims()` -> `/product/rims`
- All actions just `return View();`. There is no model and no data access: all content is hard-coded in Razor.
- `Program.cs` uses the default conventional route too (`{controller=Home}/{action=Index}/{id?}`).
- **Canonical URL mismatch:** the detail pages set `ViewBag.CanonicalUrl = "https://innsof.com/pharma"` (and `/medcare`, `/hrms`, `/ecommerce`, `/pos`). Those are not the routes the controller serves (`/product/<slug>`), so the canonicals point to URLs that probably 404. The redesign should either serve `/product/<slug>` with matching canonicals or add 301s from `/<slug>`.
- Page CSS: `/css/product-page.css` (Index) and `/css/pharma-page.css` (all detail pages, shared).

---

### Page: Products Index (`/product`)

**SEO (ViewBag)**
- Title: "Top rated pharmacy software and clinic software company"
- Description: "Explore our pharmacy software solutions, including Pharma Software, Med Care, and HRMS. Streamline operations, manage inventory, and enhance efficiency seamlessly."
- Keywords: "Pharmacy software, clinic software,medical erp software,best healthcare software"
- Canonical: `https://innsof.com/product`

**1. Banner (`section.product-banner`)**
- Eyebrow: "All Products"
- H1: "Leading pharmacy software developing company"
- Paragraph: "Elevate customer service, eliminate competition, and enhance revenues and profitability for your pharmacy business, medical centres, or E-Commerce sites."

**2. Product grid (`section.products-sec`)**

H2: "ERP (Enterprise Resource Planning)". Each card is a full `<a>` link with an icon, title, description and an "Explore Now" button. The button is a `<button>` nested inside the `<a>`, which is invalid HTML.

| # | Title | Description | Link | Icon (wwwroot) | Alt |
|---|---|---|---|---|---|
| 1 | Pharma | Showcase products for sale clearly categorized by health issues or symptoms to facilitate easy search. | `/product/pharma` | `/images/product-icon-1.svg` | pharma software |
| 2 | Medcare | Exclusive ERP solution for healthcare centers and professionals | `/product/medcare` | `/images/product-icon-2.svg` | medcare |

H2: "Other Products"

| # | Title | Description | Link | Icon | Alt |
|---|---|---|---|---|---|
| 3 | HRMS | Empowering your businesses to achieve workforce excellence | `/product/hrms` | `/images/product-icon-3.svg` | hrms |
| 4 | Ecommerce | Perfect online store to grow your business | `/product/ecommerce` | `/images/product-icon-4.svg` | Ecommerce software |
| 5 | Retail POS | Powerful and seamless solution for point-of-sale | `/product/pos` | `/images/product-icon-5.svg` | Retail POS |
| 6 | Doctor EMR | Efficient medical software enriching the patient experience | `/product/emr` | `/images/product-icon-6.svg` | emr software |
| 7 | Financials | Efficient software for managing and monitoring financials | `/product/financial` | `/images/product-icon-7.svg` | finance management software |
| 8 | RIS | Enhancing Radiology Information Management Systems | `/product/rims` | `/images/product-icon-8.svg` | RIS |
| 9 | LIMS | Unleash Your Lab’s Full Potential with Future-Ready Software | `/product/lims` | `/images/product-icon-9.svg` | LIMS |

Closing paragraph: "Innsof brings you a whole suite of solutions that cater to diverse industries and businesses. Customize them further to fulfil your unique goals and needs."

Notes: the Pharma card description ("Showcase products for sale clearly categorized by health issues or symptoms...") describes an e-commerce storefront, not a pharmacy ERP. It looks miswritten. The RIS card points to `/product/rims`, so the slug and the label differ.

**3. CTA band (`section.discuss-thought`)**
- H2: "Let’s Get Talking!"
- Paragraph: "Are you looking to take your pharmacy or clinic to the next level? Do you want to serve your customers better and expand your reach? It’s time to implement Innsof!"
- Button: "Contact Us" -> `/contactus`

**Interactive:** none (hover styles only).

---

### Page: Innsof Pharma (`/product/pharma`)

**SEO**
- Title: "Top rated pharmacy software in india|innsof pharma  "
- Description: "#1 pharmacy software in Qatar and India, with our advanced pharmacy management  allowing you to deliver outstanding customer service by managing pos, inventory etc."
- Keywords: "Pharmacy billing software, pharmacy management software qatar,clinical software,health care software"
- Canonical: `https://innsof.com/pharma` (see the mismatch note above)

**1. Hero (`section.pharma-page-banner`)**
- Icon: `/images/product-icon-1.svg` (alt "pharmacy billing software")
- H1: "Leading pharmacy software company in india"
- H4 tagline: "Elevating Pharmacy Care"
- Paragraph: "Inventive pharmacy management solution with an intuitive interface and robust security features, that offers seamless integration with all depts."
- CTA: "Gets Started" (typo for "Get Started") -> `https://www.innsofpharma.com` (target=_blank)

**2. Device showcase / intro (`section.tab-view`)**
- Image: `/images/innsof-phrama-tab.png` (alt "innsof pharma")
- Paragraph: "Innsof Pharma facilitates streamlining the management of POS, inventory, procurement, supply chain, human resources, assets, finances, and warehouse operations, allowing you to deliver outstanding customer service."

**3. Sticky anchor nav (`section.pharmna-tab-sec ul.nav-tabs`)**
- Links: "Overview" (`#overview`, has class `active`), "FAQS" (`#faq`), "Testimonials" (`#testimonials`)
- "Features" and "Pricing" tab buttons are commented out.

**4. Overview: module cards (`#overview`, `.pharma-card` list)**. Each card has an image, an H3 title, an H5 subtitle and a paragraph.

1. **Retail POS**. Image `/images/innsof-phrama-img-1.png` (alt "Retail POS")
   - H5: "Integrated, intuitive, and customer-centric POS solution for seamless transactions."
   - "Impress customers by checking them out super quick with our efficient POS solution. Blazing fast item scan and search and quick billing with multi-currency options offer convenience and flexibility to customers and boost payment conversions. Ease employee workload with features like managing loyalty programs and automatic application of all offers, report generation, and more. Integration with inventory management helps keep track of medicines and track expiry."
2. **Inventory Management**. Image `/images/innsof-phrama-img-2.png`
   - H5: "Simplified inventory control and improved traceability, flexibility and efficiency"
   - "Eliminate stockouts or dead stock with our comprehensive, feature-packed solution; it enables configuration of reorder levels, and low stock alerts that facilitates lean inventory and cuts carrying costs. Boost supply efficiency, streamline inventory, and minimize wastage and inventory shrinkage through our visually rich interface. Our scalable solution seamlessly handles increased workload as your business grows. Deliver improved customer service, never lose sales, and improve your bottom line."
3. **Procurement and Supply Chain**. Image `/images/innsof-phrama-img-3.png`
   - H5: "Enjoy consumer-like experience in your procurement and control expenditure"
   - "Comprehensive procurement management solution that lets you monitor your orders end-to-end in real time, manage critical data, and monitor credit limits meticulously. Reduce procurement costs, save employee time, and streamline your procurement procedure. Efficient vendor management ensures you get timely delivery of your orders. Simplify purchasing, identify the expenses going unnoticed, maintain detailed transaction history, and stay in compliance with industry regulations."
4. **Sales and Distribution**. Image `/images/innsof-phrama-img-4.png`
   - H5: "Comprehensive solution to automate and streamline your wholesale pharma trading"
   - "Effortlessly optimize your wholesale pharma trading and manage the entire chain seamlessly. From processing orders and inventory control, to accounting and tracking expiry, our intuitive solution will allow you to manage everything smoothly. Simplify your sales and distribution procedure, save time and effort, and take your business to the next level with improved accuracy and efficiency."
5. **Human Resource Management**. Image `/images/innsof-phrama-img-5.png` (alt "hr software")
   - H5: "Empower your HR team, deliver great employee experiences, and boost productivity."
   - "We help make your business a great place to work for employees with efficient talent management and work culture, nurturing employees and motivating them to give their best, training them, and facilitating adapting to change. Experience agile and effective HR management, simplify HR operations, hire and retain the best talent, and transform your workforce into a high-performing engine with our employee-first HR management solution."
6. **Finance and Accounts**. Image `/images/innsof-phrama-img-6.png`
   - H5: "Gain visibility and comply with tax regulations while ensuring industry best practices"
   - "Make critical decisions accurately and experience business growth with data-driven insights and accurate figures when you need them. Handle all payments and receipts smoothly, allocate costs appropriately, and track your profits to know where your business stands. Efficient tracking, reporting, and analysis of financial data helps ensure adequate cashflows, proper fund management, and delivers critical insights for business growth."
7. **Fixed Asset Management**. Image `/images/innsof-phrama-img-7.png`
   - H5: "Stay in control, reduce taxes and insurance premiums, and enhance your bottom line."
   - "Gain end-to-end visibility into the fixed asset management process, track asset movements across your organization, and be in control with our best-in-class solution. Leverage cutting-edge technology to improve asset utilization, conduct timely maintenance and get maximum ROI with efficient management of assets from acquisition to disposal. Maintain detailed records of assets that get damaged or lost, or are retired. Generate reports on asset status like depreciation or ageing, and alert users automatically."
8. **Ecommerce Portal/ Mobile App**. Image `/images/innsof-phrama-img-8.png`
   - H5: "Establish your online presence, deliver exceptional customer service, and boost sales"
   - "We design tailormade e-commerce sites that are intuitive, appealing, and engaging. Designed to boost conversions, our web app will help your business thrive and scale. Simplified login, search, and checkout processes, wish list saving, and secure and flexible payment gateways allow your customers to enjoy speed and convenience. Upload products category-wise, showcase top-sellers, and display detailed info, saving employee time and effort, and boosting efficiency."

**5. FAQ (`#faq`)**. H2 "FAQS", subtitle "Frequently Asked Questions". Bootstrap accordion with the first item open.
1. **Does my Pharmacy Business really need an ERP?**: "A pharmacy ERP will help you streamline the management of the huge number of medicine brands that you deal in. The software will also help in keeping track of details like expiry, discounts, schemes, stock in hand, setting reorder levels and replenishing medicines and medical equipment in time, and more."
2. **How to Choose the Right Pharma software?**: "Ask others in the industry, read reviews left online by previous and current customers, and ask for a free demo. Check the features, and ask if some customization is possible. Verify the security measures being used. And of course, see if the shortlisted software is within your budget."
3. **What are the Benefits of implementing a Pharma ERP?**: "The right retail pharma software offers immense benefits in the form of cost savings, wastage reduction, customer satisfaction, and business growth. Here’s a list:"
   - Quick and accurate GST billing
   - Improved inventory management
   - Timely replenishment of inventory
   - Track purchases and replenishment
   - Timely return of expired or damaged products to vendor
   - Slowly eliminate low-demand items
   - Maintain digital records of prescriptions
   - Negotiate better with vendors by tracking margins, schemes, discounts, prices, etc
   - Maintain compliance with tax and other regulations
   - Proper management of financial and other records
4. **Why is Innsof the best choice for Pharma ERP?**: "Innsof Pharma is the most feature-rich, intuitive, and affordable Pharma ERP that can streamline and automate all your pharmacy functions, helping you to serve customers better. It’s a robust solution that lets you record and maintain in-depth information about each product. Innsof Pharma ERP simplifies the daily tasks of pharmacists and enables them to focus on their core business."
5. **We have multiple branches all over the GCC region. Can I use the same software?**: "Yes, our software is capable of handling multiple currencies, and hence can be used in different countries."
- CTA below the accordion: "Submit A Query" -> `/contactus`

**6. Testimonials (`#testimonials`)**
- H3: "Empowering Healthcare Providers / Expanding  Business Horizons" (with a `<br>`)
- Paragraph: "Our robust ERP solutions have helped healthcare service providers, pharmacies, and other businesses to escape the limitation of legacy systems and spreadsheets, and undergo rapid business transformation and experience accelerated growth."
- Swiper slider (`.client-wrap`). Each slide uses the generic avatar `/images/client-profile.png` and the star image `/images/rating-star.png`, both with empty alt.
  1. **Raf Healthcare**: "Innsof Pharma ERP is very user friendly and simple to use. It has helped us save a lot of time and effort as many tedious activities are now automated. What we especially liked is the fantastic reports feature. It allows us to generate different types of reports using many filters. Since we have multiple outlets and distribution channels, we were finding it a bit difficult to manage it efficiently. All this changed once we implemented Innsof Pharma."
  2. **Raf Pharmacy**: "We decided to go with Innsof Pharma because we understood that it is foolproof from the demo. The Innsof team was very accommodating of our requirements and we have been able to ensure accurate order capturing and timely delivery of medicines thanks to the software. The team also provides excellent support in the rare times we encounter issues. We are quite sure that Innsof is one of the reasons for our success and growth."
  3. **Oxotronix**: "As the leading provider of medical equipment in Qatar, we needed a comprehensive solution for our business that would reduce our admin work and help us focus on meeting customer requirements. We found the perfect answer in Innsof ERP. It helps us to manage our stock better, track orders and deliveries, and helps us keep our customers happy. It has definitely helped us work faster and saved duplication of work."
  4. **Wellcare Pharmacy**: "When we were facing issues in our pharmacy stores because of siloed information, paper trails, and multiple systems, we considered an all-in-one solution. We looked at many different providers before we settled on Innsof. They listened to what we wanted, what our goals were, and what our problems were, and then they showed us how they would resolve our pain points. They explained how they would integrate all the data and streamline our processes, and we were willing to go with their platform. Their pricing is extremely cost-effective as well. Today, we have been using their solution for 10+ years and we are more than happy with their service. The team was brilliant in making all the last-minute changes we wanted and they provide us tech support even after implementation. We highly recommend Innsof to anyone who wants a healthcare ERP system."

**Pricing:** none live. A large commented-out (`@* ... *@`) "Features and Pricing" table and an "Innsof Pharma Pricing" plan-card block contain only placeholder data (QAR 400/800/1200 for Standards/Professional/Enterprise, lorem-ipsum feature rows, `href="#"` buttons, the "Recommenced" typo). Do not migrate it.

**Interactive behaviour:** a sticky anchor nav (CSS `position: sticky`, plain `#hash` links with no scroll-spy JS, and the `active` class is static on Overview); a Bootstrap 5 collapse accordion; a Swiper testimonial slider (`loop: true`, `autoplay 5000ms`, next arrow only; `.swiper-button-prev` is not in the markup). There are no videos.

---

### Page: Innsof Medcare (`/product/medcare`)

**SEO**
- Title: "Top clinic management software in India | innsof medcare"
- Description: "Manage your clinic easily with our advanced clinic management software. Simplify appointments, billing, and records for improved efficiency and patient care."
- Keywords: "clinic software,clinic management software,clinic software in india,medical emr software,medcare"
- Canonical: `https://innsof.com/medcare`

**1. Hero (`.pharma-page-banner.medcare-banner`)**
- Icon: `/images/medcare-icon.svg` (alt "Medcare")
- H1: "Top clinic management software in India"
- H4: "Smarter Solution For Seamless Care"
- Paragraph: "An integrated clinic management software to streamline your medical center operations and enhance patient experience."
- CTA: "Gets Started" -> `https://www.innsofmedcare.com` (target=_blank)

**2. Device showcase / intro**
- Image: `/images/innsof-med-tab.png` (alt "clinic management software in India")
- Paragraph: "Improve visibility and transparency, experience seamless patient management, ensure hassle-free lab and radiology management. Control your pharmacy inventory efficiently, keep costs low, manage stocks or medicines and medical products effectively, improve patient outcomes, and boost your ROI. Focus on core tasks while we handle the paperwork. With all departments being integrated, data flow is seamless, allowing employees in other departments to view information entered by any one department, based on their roles and responsibilities."

**3. Anchor nav:** "Overview" (`#overview`), "FAQS" (`#faq`), "Testimonial" (`#testimonials`). The id `overview` is duplicated on the tab-pane and on the section-wrap, and the id `testimonials` is duplicated too.

**4. Overview: module cards**
1. **Patient Portal**. `/images/innsof-medcare-1.png`
   - H5: "Simplify healthcare access and boost satisfaction"
   - "The user-friendly patient portal allows patients to search for doctors, filtered by speciality and location. They can view doctor details like qualification and experience, and check the available slot to book an appointment for consultation. Booking can be done for an available time slot on the current day, or for any day in that month, depending on the doctor’s availability. Patients can also view their visit history like past appointments, doctors consulted, tests undergone and their corresponding reports, treatment plan, and medicines prescribed including e-prescriptions."
2. **Reception and Billing**. `/images/innsof-medcare-2.png`
   - H5: "Manage queues smoothly and ensure quick and accurate billing"
   - "Appointments booked by patients are updated in this module, and the receptionist can bill the patient accurately. All lab tests and radiology procedures ordered by the doctor are also updated here, and patients’ invoices are generated for all services availed here. On payment, patients are issued tokens to ensure smooth queue management. View complete patient details including insurance, nationality and visa status, visit history, medical history, lab and radiology tests performed and more. The system is also equipped to handle walk-ins by booking spot appointments for them based on availability, and to take appointment bookings over the phone."
3. **OP Consultation**. `/images/innsof-medcare-3.png`
   - H5: "Faster consultations, simplified patient management"
   - "Doctors can easily manage patients in the queue who have booked appointments for consultation with the automated token system. Recording their complaints, vitals, and diagnosing the patient can be done quickly with the various options provided. Feature-rich and user-friendly, this module allows doctors to get a bird’s eye view of the patients’ complete visit history and medical history, which can help them in the diagnosis. With just a few clicks, doctors can order blood, urine, or other lab tests, scans, or X-Rays, and record prescriptions."
4. **Diagnostics – Lab and Radiology**. `/images/innsof-medcare-4.png`
   - H5: "Efficient sample collection and minimal waiting"
   - "The automated token system ensures smooth queue management of patients waiting to undergo tests. The system is streamlined so that sample collection is performed accurately and with minimal waiting time for patients. Lab and radiology staff can record the results accurately, and verify it as well. Whether it is X-Rays, CT scans, or any kind of lab test, proper labelling and identification of samples is performed, helping to avoid mix-ups. Both physical and soft copies of the reports can be generated on verification."
5. **Pharmacy and Inventory**. `/images/innsof-medcare-5.png`
   - H5: "Maintain optimal stock and dispense medicines accurately"
   - "Manage pharmacy inventory efficiently by ensuring proper availability of medicines and equipment, track batches and expiry dates to eliminate dead stock or stock-outs. Reports of medicines approaching expiry are provided so that appropriate measures can be taken to sell such products in time. Replenish products in time with automated alerts. Maintain comprehensive details of vendors and get the best deals through negotiations based on past purchase history. Integration with doctor portal ensures each patient is dispensed the right medicines. Boost patient satisfaction by providing them details of their prescription, including ingredients and instructions to take them. The pharmacy invoice contains the dosage, frequency, timing and more. Other details like warning labels, contraindications etc. help the pharmacists and doctors to guide patients properly."
6. **HR and Finance**. `/images/innsof-medcare-6.png`
   - H5: "Gain visibility into financial health and boost employee satisfaction"
   - "By managing employee information effectively, you can provide more value, like alerting them to insurance and visa renewals, for example. Track employee attendance and days off, and their performance throughout. The module helps to conduct timely appraisals, record results, and reward or remedy the employees as necessary. Accurate calculation of payroll and disbursement of wages or salaries in time, and empowering employees through the self-service portal with regard to accessing relevant information that concerns them, helps maintain employee satisfaction. Know the financial health of your organization at any given time with the finance modules, generate statements and reports, and manage your funds efficiently to ensure steady cash flows."
7. **Patient Data Privacy**. `/images/innsof-medcare-7.png`
   - H5: "No compromise on safety of patient information"
   - "Our system has stringent login procedures, and each employee can only access the part of the system that is required for them to discharge their duties. Safety and privacy of patient data is of paramount importance, and we take every possible measure to make sure that there is no unauthorized access of this data, and to minimize chances of data breach. We are continuously improving our security measures to enable your healthcare practice to adhere to data privacy regulations like HIPAA and GDPR."

**5. FAQ** (same header: "FAQS" / "Frequently Asked Questions")
1. **What is ERP in healthcare?**: "Healthcare ERP is a comprehensive software that simplifies management of the various processes and resources of a healthcare organization. It centralizes information, manages inventory efficiently, helps in scheduling patient appointments, streamline procurement, and ensure steady cash flows."
2. **Is an ERP beneficial or even required for hospitals and clinics?**: "Yes, ERP can help minimize clinical errors, improve efficiency and productivity of staff, thereby helping to improve patient health outcomes. It can free medical staff from mundane administrative work so that they can focus on providing better healthcare."
3. **I have my own clinic and no other doctors come here for consultation. Why should I implement this?**: "Innsof Medcare is designed to help even a single doctor clinic run smoothly. Manual appointment booking can cause errors, and pulling up patient records to check medical history or last appointment can be tedious and time-consuming. By digitizing your entire operation, you can save time and consult more patients, thus increasing your revenue."
4. **How do I know which clinic software to choose?**: "Check the features and modules provided in the software. Read reviews from previous doctors or clinics that have used or implemented the software. You can also ask the vendor to give you a demo or free trial and see for yourself how it works."
5. **Is it better to choose off-the-shelf solutions or custom software for my OP consultation practice?**: "Off-the-shelf software is generally far more affordable than custom built software. If your operation is a small one, we suggest the first option. Custom software is required for big hospitals with several departments, in-patients, surgeries, and so on. For an outpatient clinic, an off-the-shelf solution like Innsof Medcare will serve you well. We can tweak the solution to align it with your business requirements so that you have exactly what you need."
- CTA: "Submit A Query" -> `/contactus`

**6. Testimonials.** Same H3 and paragraph as Pharma (shared copy). One live slide:
- **Allevia Clinic**: "We have been using Innsof Medcare for the past 5years. It is very user-friendly, and we can see the entire information about the patient like their previous visits, medical history, vitals, lab reports, radiology reports, medications prescribed, procedures recommended etc. We can also see the history of the patient’s consultations with different doctors. It has helped us in reducing the wait time for patients and advance the queue smoothly, both for doctor consultations, and for sample collection. Digitization of all appointments, patient information, reports, and verification help us to save a lot of time that used to be previously spent on such administrative work. Innsof Medcare provides a complete solution for our clinic, and it brings doctors, receptionists and lab and radiology staff all on the same page where patients are concerned, reducing errors, and speeding up the process. This has enabled us to provide better care for our patients, and their improved satisfaction has helped our reputation and revenue to increase."
- Three more slides with "Kadin Calzoni" and lorem ipsum text are commented out (`<!-- -->`) as placeholders. Do not migrate them.

**Pricing:** commented out. It has the same placeholder block, titled "Innsof Medcare Pricing".
**Interactive:** same as Pharma (sticky anchor nav, accordion, Swiper with one slide).

---

### Page: Innsof HRMS (`/product/hrms`)

**SEO**
- Title: "#1 hr software development company in india | Innsof hr system"
- Description: " optimise your HR processes with our advanced HR software. Simplify payroll, attendance, and employee management for enhanced productivity and efficiency." (has a leading space)
- Keywords: "hr software, hr management system,hr systems,hr and payroll software,hr management software "
- Canonical: `https://innsof.com/hrms`

**1. Hero (`.hrms-banner`)**
- Icon: `/images/hrms-icon.svg` (alt "hr software")
- H1: "The best hr software development company "
- H4: none. A commented-out "Elevating Pharmacy Care" tagline was copied from Pharma.
- Paragraph: "Innovative solution that makes HR management effortless, effective, and efficient, empowering employees and teams."
- CTA: none. A "Free Trial" button pointing to `#` is commented out.

**2. Device showcase / intro**
- Image: `/images/innsof-hrms-tab.png` (empty alt)
- Paragraph: "Innsof HRMS is a feature-rich solution that simplifies and streamlines HR management, helping you boost employee satisfaction and productivity. It provides comprehensive automation of routine tasks to drive efficiency across your business. By automating common workflows, you can streamline and automate end-to-end HR functions."

**3. Anchor nav:** Overview / FAQS / Testimonial

**4. Overview: module cards**
1. **Employee Management**. `/images/innsof-hrms-img-1.png`
   - H5: "360-Degree View Into Your Workforce with a Centralized Database"
   - "The Employee Management feature of Innsof HRMS provides a single centralized repository of employee information. Record and maintain detailed employee information including personal and professional information, visa status, and so on. This feature helps you view and update all pertinent information when required. View and manage information like contract details, shifts, schedules, bank account, educational qualifications, applicable allowances, pay group, leave and attendance, ticket validity, sponsor details, etc. Comprehensive employee information integrated with payroll helps in accurate calculation of wages due and timely disbursement. Notify employees in case visa renewal or extension is required, manage their insurance, medical requirements and more and boost efficiency of HR processes."
2. **Leave Management**. `/images/innsof-hrms-img-2.png`
   - H5: "Simplify Leave Tracking and Approval"
   - "This feature of the HRMS solution helps you deliver exceptional employee experience. Define leave entitlement, applicability, and accruals, introduce custom leave types, and ensure compliance with statutory regulations. Record and track employee attendance and leave to guide employees about mandatory attendance, holiday planning, leave expiry, and more. Create customized leave policies based on employee designation and seniority, departments, or other criteria. View submitted leave applications and reject or approve leaves quickly, eliminating delays and uncertainty. Enhance your image as an employer, avoid unnecessary expenses, and save time and effort with automated processes. Ensure accurate leave accounting and boost employee morale and satisfaction."
3. **Payroll**. `/images/innsof-hrms-img-3.png`
   - H5: "Avoid Delays and Enhance Efficiency in Payroll"
   - "Ensure accurate calculation of payroll across your business, regardless of departments, cost centers, designations, and more, and disburse salaries in time to boost employee satisfaction. Innsof HRMS Payroll feature includes automated calculation of allowances, deductions, and company contributions towards insurance, membership fees, and so on. Enjoy improved flexibility in your payroll with processing for single employees and multiple categories. Ensure compliance with statutory HR and finance regulations with our innovative and comprehensive payroll feature, avoid fines and uphold your reputation. Automated gratuity calculations, asset recovery, and leave encashment enable you to process employee offboarding and exit smoothly and without delays. Flexible and scalable, you can add as many employees as required and define new salary components as per the unique policies and requirements of your business."
4. **Recruitment and Career Portal**. `/images/innsof-hrms-img-4.png` (alt "Recruitment")
   - H5: "Simplify And Speed Up Hiring Processes"
   - "This feature helps to shortlist candidates using advanced filters and automated background checks, and match the right employee to the right job. Make sure you recruit the right talent your business needs to fulfil its goals, maximize productivity, and minimize attrition. Post job vacancies and invite employees to apply. Automated hiring processes help you save time, cut costs, and free HR staff from mundane responsibilities, allowing them to focus on employee engagement and other high value activities. Our recruitment and career portal helps both prospective and current employees to find their dream jobs. Job seekers can get to know the company culture and background before applying."
5. **Training and Development**. `/images/innsof-hrms-img-5.png`
   - H5: "Investing in your Workforce to Drive Growth and Innovation"
   - "The Training Module in Innsof HRMS helps you enhance your employees’ skills and promotes personal growth and innovation. Training programs can be implemented for a variety of reasons like educating employees about company policies, compliance requirements, gender discrimination and sexual harassment. Training programs can also be designed to educate employees about new products, services, offerings, or technologies being implemented in the company. The module is flexible enough so that you can design training programs to help employees bridge the gaps in the skills they require to execute their tasks and improve productivity and revenues. Make employees feel valued by facilitating their development through bespoke training programs, and achieve your business goals."
6. **Employee Self Service (ESS)**. `/images/innsof-hrms-img-7.png`
   - H5: "Build Trust, Boost Employee Confidence, And Enhance Productivity"
   - "Free your HR department from routine and monotonous tasks and empower your employees with the self-service portal. Ensure seamless collaboration between payroll or HR staff and other employees with this secure employee portal. Your employees can find everything in one place, like salary and tax summaries, deductions, notifications and more. Facilitate quick reimbursement of business expenses through submission of corresponding bills. Guarantee confidentiality of employee information like pay slips and computation worksheets with custom passwords. Update employees on status of loan applications, loan deductions from salaries, outstanding loan balance, remaining tenure and so on. With access to a host of critical information, your employees are sure to love the self-service portal."
7. **Compensation and Benefits**. `/images/innsof-hrms-img-9.png`
   - H5: "Streamline Complex Compensation Plans and Allocate Benefits Aptly"
   - "Define, allocate, and calculate the salary structure and benefits to employees as applicable. Reward high-performing employees for their contribution to the business with incentives that motivate other employees to do more, and increase overall productivity. Crucial components of HR management, compensation and benefits help attract qualified and productive employees. Innsof HRMS helps you set the right compensation for employees based on their skills, qualifications, and experience. Define monetary and non-monetary benefits like insurance, healthcare, provision of vehicles, devices, and so on."
8. **Shift and Roster**. `/images/innsof-hrms-img-8.png` (alt "hrms")
   - H5: "Optimize Productivity and Ensure Continuity"
   - "Effectively manage and schedule your shifts with automated shift management module in Innsof HRMS. Make sure that you have adequate number of employees allocated to each shift as required to continuous business operations, whether it is production or customer service. View timings and location of any given employee at any given time and monitor their performance. Plan shifts and rosters in advance, allowing you to make changes if required to ensure adequate workforce on any given day. Shift rostering enables flexible employee management, saves overtime, increases productivity, and drives business growth."

(Image numbering is non-sequential: 1, 2, 3, 4, 5, 7, 9, 8. `innsof-hrms-img-6.png` does not exist in wwwroot and is not referenced.)

**5. FAQ**
1. **What are the benefits of an HRMS for a business?**: "An HRMS enables simplified recruitment and onboarding, facilitates employee training and upskilling, frees HR department from mundane activities to focus on employee engagement, facilitates quick and easy payroll processing, and empowers employees with secure access to their own information in the self-service portal."
2. **How does HRMS facilitate improved decision making?**: "HRMS allows you to streamline performance reviews and management and conduct timely appraisals. With accurate details about employee performance, the management can make more informed decisions regarding promotions, cautions, and salary hikes. They can design training programs to upskill employees if gaps are detected in their skills, and enhance productivity."
3. **IS HRMS and HCM the same?**: "Both Human Resource Management Systems and Human Capital Management are often used interchangeably, but they are not exactly the same. HRMS provides the core software required to manage HR processes in SMEs; HCM on the other hand, is a broader function and is concerned with aligning the employees with company values and aims, supporting compliance requirements of large enterprises, and cover the entire employee life-cycle needs. Innsof HRMS is an extensive solution packed with features that is very similar to an HCM solution."
4. **Can employees access the self-service portal from anywhere?**: "Usually, employees are allowed to access their information on the portal via the company’s intranet or web portal, or through the mobile app which uses strong authentication. This is to ensure the security of their information as personal and financial details of the employees are stored there."
5. **Why should I choose Innsof HRMS over other solutions?**: "Innsof HRMS is a secure, flexible, and scalable solution that will grow along with your business. It can be deployed in the cloud or on premises, and customized to suit your unique business requirements. It is a future-ready solution that is comprehensive and feature-rich, yet economically priced. We also offer a free demo!"
- CTA: "Submit A Query" -> `/contactus`

**6. Testimonials.** Same shared H3 and paragraph. One slide: **Wellcare Pharmacy**, the same text as on the Pharma page. It is a pharmacy testimonial reused on the HR product page.

**Pricing:** commented out. The block is a copy of Medcare's and is still titled "Innsof Medcare Pricing".
**Interactive:** same as Pharma.

---

### Page: Innsof Ecommerce (`/product/ecommerce`)

**SEO**
- Title: "The best e-commerce app development company"
- Description: "Looking for an e-commerce app development company? We create custom e-commerce apps that enhance user experience, boost sales, and drive business growth"
- Keywords: " e-commerce app,software company,e commerce app development services,e commerce application development services,e commerce mobile app development services, pharmacy management,medcare, " (contains irrelevant "pharmacy management,medcare")
- Canonical: `https://innsof.com/ecommerce`

**1. Hero (`.ecommerce-banner`)**
- Icon: `/images/ecommerce-icon.svg` (empty alt)
- H1: "Leading e-commerce app development company"
- H4: none ("Elevating Pharmacy Care" is commented out)
- Paragraph: "Delight Customers and take your business to the next level with Innsof Ecommerce – a future-ready web and mobile application"
- CTA: none ("Free Trial" pointing to `#` is commented out)

**2. Device showcase / intro**
- Image: `/images/ipad.png` (alt "e-commerce app")
- Paragraph: "Innsof Ecommerce is an innovative, comprehensive, secure, and feature-packed Ecommerce application designed for online retailers that delivers a seamless and enjoyable shopping experience to customers anytime, anywhere. Digitize and streamline your processes, minimize paperwork, and manual effort; focus on customer engagement and other priority tasks of higher value. Establish a robust presence online, be available to your customers 24/7, and tap into new markets with our efficient, effective, and intuitive ecommerce app."

**3. Anchor nav:** Overview / FAQS / Testimonial

**4. Overview: feature cards**
1. **Intuitive User Interface**. `/images/ecommerce-1.png`
   - H5: "Simple navigation that encourages customers to browse more"
   - "The interface of the Innsof Ecommerce app is user-friendly, enabling the most technologically challenged individuals to use it easily. The thoughtful layout allows users to search for products they want, add them to cart, remove them, increase quantity, and check-out smoothly and painlessly. The responsive design of the app ensures a seamless app experience regardless of the device size (laptop, tab, mobile) and screen resolution of the customer. It delivers similar experiences on both web and mobile, which translates into higher conversions and more sales."
2. **Product Management**. `/images/ecommerce-2.png`
   - H5: "Streamlined product management that helps you sell more"
   - "This feature allows you to comprehensively manage your products. Create product catalogs with detailed descriptions, specifications, ingredients (where applicable), images, and more, in an easy to browse format. The search feature lets customers swiftly search for what they want by using filters like category, offers, brands, and so on. By displaying similar products and pricier alternatives with more features or quality, you can upsell your products. By bundling related products together, you can cross-sell products, especially if some are slow-moving. Revolutionize product management with Innsof Ecommerce to enhance profitability."
3. **Order Management and Payment Processing**. `/images/ecommerce-3.png`
   - H5: "Seamless, quicker, and smoother process from orders to payments"
   - "Record orders received and seamlessly enable additions to cart and checkout with a simple process involving minimal steps. Innsof Ecommerce offers multiple payment options like digital wallets, net banking, UPI, credit and debit cards, and COD. We provide secure integratedthird-party payment gateways according to the region boost customer trust in your business. Track orders to ensure timely delivery of products to customers and access order history by customer or specific dates. Easily process product returns and facilitate refunds or exchanges as per your policy to make it convenient for the customer. When processing returns, encourage the customer to refund to the store wallet to be used at a future date. This helps you see the product movement, allowing you to make forecasts and plan your procurement accordingly." (typo: "integratedthird-party")
4. **Promotions and Loyalty Programs**. `/images/ecommerce-4.png`
   - H5: "Enhance customer loyalty with smarter promotions and boost sales"
   - "Innsof Ecommerce lets you present customized offers to customers based on their purchase history and membership status. Generate discount codes and coupons and allow customers to redeem them to save on their purchases. Encourage customers to sign up for loyalty programs and efficiently manage them. Move customers into higher tiers based on their purchase volume or amount, and delight them with exclusive benefits as they move up the membership ladder. Seamlessly record loyalty points for customers with every purchase and deduct points when they wish to redeem to save on payments. This feature from Innsof Ecommerce helps you to enhance trust and loyalty among your customers and build long-term relationships with them. With well-designed loyalty programs, you can also attract new customers. This feature also provides you with a dashboard and analytics, which helps you study trends and customer demographics to craft more targeted marketing campaigns"
5. **Wishlist and Favorites**. `/images/ecommerce-5.png` (alt "pharma software", which is wrong)
   - H5: "Encourage customers to buy more by saving their favorite products"
   - "By allowing customers to add products to a wish list, you can encourage them to buy sometime in the future, in case they are unable to purchase now for whatever reason. Send them price alerts if the price for the items in the wish list decrease, or they are about to increase, prompting them to buy now and save money. Some items may be frequently purchased, especially essentials, for example detergent powder or pet food. The Favorites feature allows your customers to quickly access those items, making it easy to place orders for those items without having to search for them all over."
6. **Customer Support and Engagement**. `/images/ecommerce-6.png`
   - H5: "Engage meaningfully and deliver exceptional support to delight customers"
   - "Make your customers feel important by engaging with them meaningfully. The Live Chat feature ensures real-time, any time support for customer queries. While chatbots can deal with simple and common questions, more complex ones can be escalated to human executives. This feature also comes with a Help Center that provides a detailed FAQ section and resources in the form of blog articles, latest news, and so on. Customers can choose to receive email newsletters, which enables you to send marketing materials, offers, and information about new products directly to their email. The feedback and Reviews section enables customers to leave their reviews detailing their experience of the products they purchased from you, and this greatly helps other customers. Customers can also upload images and videos, which makes it more useful for other customers to make a decision."
7. **Security and Compliance**. `/images/ecommerce-7.png`
   - H5: "Inbuilt security ensures compliance and increases confidence"
   - "Innsof Ecommerce is a highly secure and robust app that implements numerous security controls to prevent unauthorized access and data breaches. Firewalls, data encryption, multi-factor authentication and anti-malware are some of the methods we use to ensure security of sensitive customer information. Our application complies with regulations like GDPR and other international requirements. Automated data backups ensure that in the rare event of a breach, or in the case of a system failure, precious data is not lost, and can be recovered swiftly to ensure business continuity."
- An 8th card, "Ecommerce Portal/ Mobile App", is commented out. It is copied from Pharma and uses `/images/pharma-card-img.png`.

**5. FAQ**
1. **What is an Ecommerce app?**: "An Ecommerce app allows customers to shop online: they can browse products via catalogs, create wishlists, add products to cart, and make payments online without having to visit a physical store. Innsof Ecommerce is one such app which offers product management, shipping, and payment processing capabilities too."
2. **What is the benefit of an Ecommerce application for a small business?**: "Customers can browse and shop from home, while traveling, or waiting in queue anywhere, at any time of the day or night. They can get 24/7 customer support, multiple secure payment options, compare products and prices from multiple apps, and spend as long as they want without inconveniencing anyone."
3. **Will I need training to learn to use your Ecommerce application?**: "Innsof Ecommerce is a very user-friendly app and it does not require any training. However, our team is ever-ready to guide and support you should you have any queries with regard to its use."
4. **Can your app be integrated with my existing business apps like accounting software and others?**: "Our team at Innsof is adept at performing integrations with your legacy software so that you can have a smooth and seamless experience with centralized data."
- A commented-out 5th FAQ has real copy that could be reused: **What are the benefits of digitizing your information and automating business processes?**: "Business automation solutions help in eliminating information silos and centralize information. They help businesses streamline and automate processes, saving time, manual effort, and expenses. Businesses can gain invaluable insights from the volumes of data, analytics, and reports, to make informed decisions that help to increase profitability and drive growth. It can help drive efficiency across the business, in every single department, like sales, procurement, finance, inventory, and so on."
- CTA: "Submit A Query" -> `/contactus`

**6. Testimonials.** Same shared H3 ("Empowering Healthcare Providers...") and paragraph, which do not fit an e-commerce product. One slide: **Raf Healthcare**, the same text as on Pharma. It talks about "Innsof Pharma ERP", so it is off-topic here.

**Pricing:** commented out. The placeholder is titled "Innsof Pharma Pricing" (copy-paste).
**Interactive:** same as Pharma.

---

### Page: Innsof Retail POS (`/product/pos`)

**SEO**
- Title: "Top rated retailpos software development company" (missing space)
- Description: "The best  POS software development company, offering advanced retail POS software solutions. Coordinate transactions, manage inventory, and enhance business efficiency "
- Keywords: "pos development company,pos software development company,software development for retail"
- Canonical: `https://innsof.com/pos`

**1. Hero (`.retail-banner`)**
- Icon: `/images/retail-icon.svg` (alt "erp")
- H1: " Pos software development company"
- H4: none (the Pharma tagline is commented out)
- Paragraph: "Power your business with Innsof POS – a comprehensive POS solution that boosts the performance of your outlet."
- CTA: none ("Free Trial" pointing to `#` is commented out)

**2. Device showcase / intro**
- Image: `/images/retail-tab.png` (alt "erp software")
- Paragraph: "Innsof POS is a next-generation solution that truly understands what your business needs. Versatile, user-friendly, and customizable, our solution helps you reach customers where they are and manage your business from anywhere. Leverage insights that help you make smarter decisions that save you time, money, and effort. Flexible payment options, quick scanning, product search, and checkout, boost customer trust and satisfaction."

**3. Anchor nav:** Overview / FAQS / Testimonial (the id `overview` is duplicated on the section-wrap and the inner div)

**4. Overview: feature cards**
1. **Shift Management**. `/images/innsof-retail-1.png`
   - H5: "Simplified, hassle-free, and streamlined shift management"
   - "The shift management feature helps you to not just begin a new shift but also to easily go to the previous shift, or re-enter the shift if you logged off by mistake. You can see and enter details like the name and day of the shift, the date, the planned and actual time, and the cash on hand at the time of opening the shift. Automatic direction to the next shift if you’ve completed the current one helps save time and eliminates repeated logins. Shift sales analysis delivers insights about performance of each shift, and employees within the shift."
2. **Easy Product Search**. `/images/innsof-retail-2.png`
   - H5: "Simplified product search through multiple options"
   - "The billing staff can easily add products to the invoice through any of the several methods available. They can use the search bar and enter the name to search for specific products, scan them directly using the scan button, search products by category, or by the promotions offered."
3. **Promotions and Discounts**. `/images/innsof-retail-3.png`
   - H5: "Apply the right offers accurately every time"
   - "Different products have different offers, depending on the vendor, expiry date, and so on. Our POS solution’s promotions feature ensures that the right offer is applied to the products. The promotions could be in the form of free products, discount on the price, bundled product offers, or any other, all of them efficiently managed by the software. One example is coupons which can be made available to customers through newsletters or other methods. Entering the coupon code entitles customers to discounts and benefits as applicable for the item."
4. **Multiple Currencies and Payment Modes**. `/images/innsof-retail-4.png`
   - H5: "Make it easy for customers to purchase and boost payment conversions"
   - "Innsof POS has a wide range of currency options, allowing customers to pay in the currency of their choice; there are also a number of payment modes, so that customers can choose the option that is most suitable for them. Cash, debit card, credit card, credit, store wallet points redemption, and loyalty points redemption are the payment options available."
5. **Storage Location Tracking**. `/images/innsof-retail-5.png`
   - H5: "Know the exact location of any product for quick retrieval"
   - "Innsof POS is so much more than just a billing solution! When any product is added to the customer invoice, the exact location in terms of shelf, sub-shelf, bin, rack, etc. is mentioned, so that the pharmacist can easily retrieve the medicine. This reduces waiting time for customers, eliminates delays, and boosts customer satisfaction."
6. **Inventory Management**. `/images/innsof-retail-6.png`
   - H5: "Efficient tracking of products and stock checking"
   - "This feature helps you to ensure that the medicines or related products being sold to the customer are within the expiry date and batch. The stock tab helps you to view how much quantity of each product is on hand in each business unit along with the overall stock status. You can get in-depth details like where exactly an item is stored, retail price, ingredients, and more. View the movement of products and get insights into potential future sales, monthly sales and purchase analysis per year and more. Track products by batch, making it easy to retrieve products of specific batches in the event of problems which lead to recalls. The feature allows you to transfer stock between outlets, from the main store to a specific outlet and so on. You can also track the delivery of orders to ensure the customer gets it in time."
7. **Loyalty Program Management**. `/images/innsof-retail-7.png`
   - H5: "Reward customers, build trust, and earn lifelong loyalty"
   - "The POS system helps in efficiently managing the loyalty program offered by your store, whether it’s a standalone or a chain store. Award points to your customer every time they purchase from you; define the minimum purchase to earn points, and the minimum points needed for redemption. The loyalty program management feature allows you to provide exciting offers and convenient options for payment. Customers can also be given points or currency in store wallets, when they return products. The wallet points can be used later against future purchases."
- A commented-out 8th card, "Ecommerce Portal/ Mobile App", is the same copy-paste as on Ecommerce.

**5. FAQ**
1. **What exactly is a POS system?**: "A point-of-sale solution enables a business to accept payments from customers, keep track of sales, and manage inventory. A reliable solution allows you to accept payments through different methods like cash, debit and credit cards, loyalty points, store wallet points, and online wallets, and in multiple currencies."
2. **What are the different types of POS systems?**: "There are four major types of POS systems – legacy or on-premises, tablet-based, mobile, and cloud-based. Innsof POS can be deployed in any of the above methods; you can offer customers more payment options, manage inventory, and get data and analytics which help you make the right decisions for business growth."
3. **How can a POS solution help my business?**: "A proper POS solution like Innsof POS offers numerous benefits like improved inventory management, quick payments, convenient options for customers, faster scanning, reduced waiting time and increased satisfaction for customers, better payment conversions, heightened security, savings in time, effort, and costs, higher accuracy, multi-store options, advanced reports, data and analytics, enhanced efficiency and productivity, and improved revenues."
4. **How can I choose the right POS solution?**: "Check the features of different POS solutions and compare. See which ones have the features you need. Are the vendors ready to customize the software to suit your needs? Always ask for a demo to see how it actually works. Read reviews by previous users, and ask contemporaries about software they have used."
5. **Can I use the same POS solution if I have multiple store locations?**: "Absolutely! Innsof POS has options that allow you to record sales happening in multiple stores – business units, sites, etc. – regardless of geographical locations. It is a highly scalable solution which works as accurately for a single store as it does for a chain of stores that you own. Innsof POS is a flexible solution which can be deployed in the cloud or premises, tablet, or mobile as required."
6. **What is e-warranty, and how is it useful for customers?**: "E-warranty is applicable for all products used to monitor health of patients, especially electronic BP monitors, blood glucose monitors and other electronic products. Warranties can be given for six months, one year, or more, depending on the type of product, manufacturer, etc. The warranties are emailed to the customer, i.e., in electronic form, when the invoice is printed. This is helpful for customers as they don’t need to carry a physical document to get repairs or replacements if a problem occurs with the product when under warranty."
- CTA: "Submit A Query" -> `/contactus`

**6. Testimonials.** Same shared H3 and paragraph. One slide: **Raf Healthcare** (the Pharma ERP testimonial again).

**Pricing:** commented out ("Innsof Pharma Pricing" placeholder).
**Interactive:** same as Pharma.

Note: the "Retail POS" copy keeps referring to pharmacies (pharmacist, medicines, expiry, batch, e-warranty for BP monitors). Either position it as "Pharmacy/Retail POS" or make the copy general.

---

## Common product page template

All five detail pages share `/css/pharma-page.css` and an identical DOM skeleton. They differ only in data, so the redesign can use one data-driven `ProductPage` template (for example `app/product/[slug]/page.tsx` plus `content/products/<slug>.(json|mdx)`).

```ts
type Product = {
  slug: 'pharma' | 'medcare' | 'hrms' | 'ecommerce' | 'pos' /* | emr | financial | lims | rims */;
  category: 'erp' | 'other';           // Index grouping: Pharma and Medcare are under "ERP", the rest under "Other Products"
  card: { title: string; blurb: string; icon: string };   // Index page card
  seo: { title: string; description: string; keywords?: string[]; canonical: string };
  hero: {
    icon: string;           // /images/<x>-icon.svg
    h1: string;
    tagline?: string;       // H4, only on Pharma and Medcare
    intro: string;
    cta?: { label: string; href: string; external?: boolean }; // only Pharma and Medcare (external product sites)
    bannerVariant?: string; // medcare-banner, hrms-banner, ecommerce-banner, retail-banner (background theme)
  };
  showcase: { image: string; alt: string; text: string };     // "tab-view" device mockup and paragraph
  modules: { title: string; subtitle: string; body: string; image: string; alt: string }[]; // 7 or 8 per page
  faqs: { q: string; a: string | { intro: string; bullets: string[] } }[];                   // 4 to 6 per page
  faqCta: { label: 'Submit A Query'; href: '/contactus' };
  testimonials: { refs: string[] }; // IDs into a shared testimonials collection
  pricing?: never;                  // no real pricing exists anywhere
};
```

Section order on every detail page:
1. **Hero banner**: product icon, H1, optional H4 tagline, intro paragraph, optional CTA.
2. **Device showcase** ("tab-view"): a tablet/iPad screenshot and one paragraph.
3. **Sticky in-page nav**: Overview / FAQS / Testimonial(s). The redesign should add scroll-spy for the active state. A "Features" and "Pricing" tab existed in the design but was disabled.
4. **Overview / modules**: a list of cards (image, title, subtitle, long paragraph), in alternating/zig-zag layout via CSS.
5. **FAQ accordion**: heading "FAQS" / "Frequently Asked Questions", single-open, first item open, "Submit A Query" -> `/contactus`.
6. **Testimonials**: a shared heading block ("Empowering Healthcare Providers / Expanding Business Horizons" plus a paragraph) and a Swiper slider (loop, 5s autoplay, next arrow). It uses a generic avatar and a static 5-star image.
7. The global footer and contact CTA come from `_Layout`. Detail pages have no page-level "Let’s Get Talking" band; only the Index has one.

Shared/global content to centralise:
- Testimonials collection: Raf Healthcare, Raf Pharmacy, Oxotronix, Wellcare Pharmacy, Allevia Clinic (5 unique). Assign them per product by relevance.
- Testimonial section heading and paragraph (identical on all 5 pages).
- FAQ header strings and the "Submit A Query" CTA.
- Products Index card list, which comes from the same product registry (9 products incl. EMR, Financials, RIS (`/product/rims`), LIMS).

## Duplicated / copy-pasted content, placeholders, broken links

**Duplicated copy**
- The testimonial heading and paragraph ("Empowering Healthcare Providers... legacy systems and spreadsheets...") appear verbatim on all 5 detail pages, including HRMS, Ecommerce and POS where "Healthcare" does not fit.
- The **Raf Healthcare** testimonial (about "Innsof Pharma ERP") is reused on Pharma, Ecommerce and POS. **Wellcare Pharmacy** is reused on Pharma and HRMS.
- The "Ecommerce Portal/ Mobile App" card copy from Pharma appears again, commented out, in Ecommerce and POS.
- The "Elevating Pharmacy Care" tagline is commented out in HRMS, Ecommerce and POS (left over from cloning Pharma).
- The CSS class names are Pharma-specific everywhere (`pharma-page-banner`, `pharma-card`, `phrama-*`, `pharmna-tab-sec`, all misspelled). This is clone residue; one generic component fixes it.
- FAQ answers on Pharma, Medcare and POS about choosing software repeat the same idea (ask for a demo, read reviews, check features).
- The commented-out pricing blocks are nearly identical (about 415 lines each) across all 5 pages. HRMS's copy is titled "Innsof Medcare Pricing"; Ecommerce's and POS's copies are titled "Innsof Pharma Pricing".

**Placeholders / dead content (do not migrate)**
- All pricing: QAR 400 / 800 / 1200 "Standards / Professional / Enterprise", lorem-ipsum rows ("Augue in eros consectetur...", "Euismod tincidunt nunc duis a mattis."), "Recommenced" (typo), "Download PDF" pointing to `#`, and "Free Trial" / "Buy Now" / "TRY FOR FREE" pointing to `#`. It is all commented out with `@* *@`, so it is not rendered.
- Lorem-ipsum FAQ items ("sit amet consectetur. Ornare dictum odio...", Bootstrap demo body text) are HTML-commented in all 5 pages.
- "Kadin Calzoni" lorem testimonials are HTML-commented in Medcare.
- `/images/client-profile.png` is a generic avatar on every testimonial and `/images/rating-star.png` is a static rating image. There are no real client logos or photos.
- The "Free Trial" pointing to `#` hero buttons on HRMS, Ecommerce and POS are commented out, so those pages have no hero CTA.

**Broken / questionable links and markup**
- The canonical URLs (`https://innsof.com/pharma|medcare|hrms|ecommerce|pos`) do not match the served routes (`/product/<slug>`).
- External CTAs: `https://www.innsofpharma.com` and `https://www.innsofmedcare.com`. Check that they are live before carrying them over. The label "Gets Started" is a typo.
- Index cards nest a `<button>` inside an `<a>` (invalid). The RIS card label does not match the `/product/rims` slug.
- There are duplicate element IDs: `overview` (Medcare, POS) and `testimonials` (Medcare). Accordion `aria-controls="collapseThree"` is wrong on items 4 to 6 in every FAQ.
- Testimonial nav has `.swiper-button-next` only; there is no prev button and no pagination.
- Missing or poor alt text: HRMS showcase image (empty), Ecommerce icon (empty), Ecommerce "Wishlist" image alt "pharma software", POS icon alt "erp", and all testimonial images (empty).
- Typos and SEO issues: "Top rated retailpos software", the H1 " Pos software development company" (leading space, lowercase), "in india" (lowercase), "integratedthird-party", the leading space in the HRMS meta description, and Ecommerce keywords that include "pharmacy management,medcare".
- Index "Pharma" card blurb describes e-commerce categorisation, not the Pharma ERP.
- `wwwroot/images/innsof-hrms-img-6.png` is not present. It is also not referenced, so it is a numbering gap only. All other referenced images exist in `wwwroot/images/`.
