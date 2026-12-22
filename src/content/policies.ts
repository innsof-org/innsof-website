import { isLive } from '@/config/site';

/**
 * Drafts for Innsof's lawyer. "[TO CONFIRM: …]" marks each fact or decision that Innsof still has to give.
 * The privacy text describes what the code does, so change both together: src/actions/enquiry.ts,
 * src/lib/rate-limit.ts and src/lib/send-email.ts. Analytics, a CMS or a database need new wording too.
 * Set `approved` to true, and `updated` to that day, once the lawyer agrees. Drafts never show on the live site.
 */
export type Block = { text: string } | { list: string[] };
export type Policy = {
  title: string;
  lead: string;
  updated: string;
  approved: boolean;
  sections: { id: string; title: string; blocks: Block[] }[];
};
export type PolicyName = 'privacy' | 'terms';

export const policies: Record<PolicyName, Policy> = {
  privacy: {
    title: 'Privacy policy',
    lead: 'What this website collects about you, why, and what you can ask us to do with it.',
    updated: '2026-12-22',
    approved: false,
    sections: [
      {
        id: 'who-we-are',
        title: 'Who we are',
        blocks: [
          {
            text: 'Innsof Pvt Ltd runs this website and decides how the details you send through it are used. [TO CONFIRM: registered company name, number and address, and whether the Gulf offices are separate companies.]',
          },
          { text: 'For any question about your details, write to info@innsof.com.' },
          {
            text: 'This policy covers the website only. It does not cover records kept in Innsof software by a clinic, pharmacy or other business. [TO CONFIRM: which agreement covers those records.]',
          },
        ],
      },
      {
        id: 'what-we-collect',
        title: 'What we collect',
        blocks: [
          { text: 'We collect what you type into a form and send:' },
          {
            list: [
              'Demo request: your name, email, mobile number, company, country, type of business, number of branches, the products you chose and your message.',
              'Contact form: your name, email, subject and message, and your mobile number and company if you give them.',
              'Job application: your name, email, mobile number, the role, your CV and your message.',
            ],
          },
          {
            text: 'When you send a form, our server also uses your IP address to stop repeated sending. It is held in memory for up to 10 minutes and is not added to your message.',
          },
          {
            text: 'The company that hosts this website may keep technical logs, such as IP addresses and the pages requested. [TO CONFIRM: the host, what it logs and for how long.]',
          },
          { text: 'Please do not send patient records or other health information through these forms.' },
        ],
      },
      {
        id: 'cookies',
        title: 'Cookies and tracking',
        blocks: [
          { text: 'This website sets no cookies and uses no analytics or advertising trackers.' },
          {
            text: 'It links to other websites, such as LinkedIn and YouTube. Their own policies apply once you follow a link.',
          },
        ],
      },
      {
        id: 'how-we-use-it',
        title: 'How we use it',
        blocks: [
          {
            list: [
              'To answer your question or message.',
              'To arrange and prepare a demo.',
              'To consider your job application.',
            ],
          },
          {
            text: '[TO CONFIRM: the legal basis for each use, and whether Innsof ever uses these details for marketing or passes them to anyone else.]',
          },
        ],
      },
      {
        id: 'who-receives-it',
        title: 'Who receives it',
        blocks: [
          {
            text: 'Each form is sent to Innsof as an email. The website does not save it in a database of its own.',
          },
          {
            text: 'An email service, Resend, delivers it for us and handles the contents, including a CV, to do so. [TO CONFIRM: that Resend is the chosen service, how long it keeps emails, and in which country.]',
          },
          {
            text: 'Innsof has offices in several countries. [TO CONFIRM: which offices and teams read these emails, and the safeguards used when details cross borders.]',
          },
        ],
      },
      {
        id: 'how-long',
        title: 'How long we keep it',
        blocks: [
          {
            list: [
              'Demo requests and messages: [TO CONFIRM: period].',
              'Job applications and CVs: [TO CONFIRM: period, and whether CVs are kept for later roles].',
            ],
          },
        ],
      },
      {
        id: 'your-rights',
        title: 'What you can ask for',
        blocks: [
          {
            text: 'You can ask us for a copy of your details, or ask us to correct or delete them. Write to info@innsof.com.',
          },
          {
            text: '[TO CONFIRM: how soon Innsof answers, the rights and complaint contacts required in India, Qatar, the UAE, Kuwait and Saudi Arabia, and who at Innsof is responsible.]',
          },
        ],
      },
      {
        id: 'changes',
        title: 'Changes to this policy',
        blocks: [{ text: 'If we change this policy, we will publish the new version here with a new date.' }],
      },
    ],
  },
  terms: {
    title: 'Terms of use',
    lead: 'The rules for using this website.',
    updated: '2026-12-22',
    approved: false,
    sections: [
      {
        id: 'about',
        title: 'About these terms',
        blocks: [
          {
            text: 'Innsof Pvt Ltd runs this website. [TO CONFIRM: registered company name, number and address.] These terms cover the website only.',
          },
          {
            text: 'Innsof software is supplied under a separate agreement. [TO CONFIRM: that every customer has one, and its name.]',
          },
        ],
      },
      {
        id: 'using-the-website',
        title: 'Using the website',
        blocks: [
          { text: 'Please do not:' },
          {
            list: [
              'break the law or anyone’s rights through this website',
              'try to reach parts of the website or its servers that are not public',
              'send harmful software, or disrupt the website for others',
              'send another person’s details without their permission.',
            ],
          },
        ],
      },
      {
        id: 'product-information',
        title: 'Information about our products',
        blocks: [
          {
            text: 'The product screens on this website are simplified and use example data. They may differ from the current software.',
          },
          {
            text: 'Nothing here is medical, legal or financial advice. [TO CONFIRM: that only a written quote or agreement sets prices and features.]',
          },
        ],
      },
      {
        id: 'ownership',
        title: 'Who owns the content',
        blocks: [
          {
            text: 'The Innsof name, logo, text, images and brochures belong to Innsof or are used with permission. [TO CONFIRM: ownership of the article images and brochure photographs.]',
          },
          {
            text: 'You may link to this website and share its pages and brochures unchanged. Ask us before any other use.',
          },
        ],
      },
      {
        id: 'other-websites',
        title: 'Links to other websites',
        blocks: [{ text: 'We link to websites run by others. We do not control them or their content.' }],
      },
      {
        id: 'responsibility',
        title: 'Our responsibility',
        blocks: [
          {
            text: 'We try to keep this website correct and available, but we cannot promise that it always will be. [TO CONFIRM: limits on Innsof’s liability.]',
          },
        ],
      },
      {
        id: 'law',
        title: 'Which law applies',
        blocks: [{ text: '[TO CONFIRM: the governing law and the courts.]' }],
      },
      {
        id: 'changes',
        title: 'Changes and questions',
        blocks: [
          {
            text: 'If we change these terms, we will publish the new version here with a new date. Send questions to info@innsof.com.',
          },
        ],
      },
    ],
  },
};

export const isPublished = (name: PolicyName) => policies[name].approved || !isLive;

export const publishedPolicies = (['privacy', 'terms'] as const).filter(isPublished);
