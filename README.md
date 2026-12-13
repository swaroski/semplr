# Semplr — Exams, Education, Careers and Global Mobility

[![Semplr](https://img.shields.io/badge/Website-Semplr-blue)](https://semplr.com) [![Education Directory](https://img.shields.io/badge/Explore-Education%20Directory-green)](https://semplr.com/directory/) [![Visa Directory](https://img.shields.io/badge/Explore-Visa%20Directory-orange)](https://semplr.com/visas/)

[Semplr](https://semplr.com) is a comprehensive educational and career discovery platform connecting exam preparation, professional qualifications, vocational training and international mobility.

## Main resources

| Resource | Description |
| --- | --- |
| [Semplr](https://semplr.com) | Practice exams, questions, explanations and learning resources |
| [Education and career directory](https://semplr.com/directory/) | Discover training providers, vocational schools, qualifications and career pathways |
| [Visa and residency directory](https://semplr.com/visas/) | Explore international immigration, work and residence pathways |

## Coverage

Website snapshot from December 13, 2026; totals may change.

| Metric | Coverage |
| --- | ---: |
| Practice exams | 212 |
| Practice questions | 90,713 |
| US trade schools | 3,488 |
| Vocational trade categories | 39 |
| Countries covered by exams | 21 |
| Visa and residence pathways, including closed programs | 111 |

## Contents

- [Exam preparation](#exam-preparation)
- [Education and vocational training](#education-and-vocational-training)
- [Professional certifications and licensing](#professional-certifications-and-licensing)
- [Careers and salaries](#careers-and-salaries)
- [International education](#international-education)
- [Visa and residency directory](#visa-and-residency-directory)
- [Calculators and research](#calculators-and-research)
- [Accuracy and contributions](#accuracy-and-contributions)
- [Development documentation](#development-documentation)

## Exam preparation

Explore [Semplr's practice exams](https://semplr.com) for professional, academic and vocational qualifications. Subjects include information technology, cloud computing, cybersecurity, healthcare, finance, insurance, skilled trades, transportation and other licensing examinations. Practice questions and explanations help learners identify gaps before sitting official examinations.

Semplr is an independent preparation resource, not an official examination authority. Consult the relevant exam provider for current objectives, registration and eligibility.

## Education and vocational training

The [Semplr education directory](https://semplr.com/directory/) connects prospective students with training pathways and providers.

- Trade schools and vocational colleges: electrical, plumbing, HVAC, welding, automotive, construction, manufacturing and other skilled occupations.
- Commercial driver training and CDL schools.
- Registered apprenticeship pathways and training providers.
- Technical and career-oriented education.
- School comparisons, program information, tuition and potential earnings where available.

Start with the directory to find available filters, locations and program categories. Confirm admission requirements, tuition, accreditation and program availability directly with the institution.

## Professional certifications and licensing

Explore certification and licensing pathways through the [education directory](https://semplr.com/directory/). Compare training requirements, relevant examinations, professional credentials and occupation-specific requirements. Credentials and licensing rules vary by jurisdiction; official regulators and certifying bodies remain authoritative.

## Careers and salaries

Discover occupations and training pathways, compare educational requirements, and explore wage and employment information where available. Published earnings are indicative, not guaranteed outcomes. Consider local labour market conditions, experience and qualification requirements.

## International education

The directory covers education and training pathways across the United States, Canada, United Kingdom, Ireland, Australia and New Zealand. Coverage varies by country, program and institution.

## Visa and residency directory

The [Semplr visa directory](https://semplr.com/visas/) helps readers discover international mobility options and compare potential pathways.

| Category | What to explore |
| --- | --- |
| Digital nomad | Remote work and temporary residence programs |
| Skilled worker | Employment-based and skills-based immigration |
| Freelance | Independent work and self-employment pathways |
| Startup | Founder and entrepreneur immigration programs |
| Post-study work | Work opportunities following eligible studies |
| Passive income | Residence pathways based on qualifying independent income |
| Investment residency | Investment-linked residence programs |
| Citizenship | Citizenship pathways and eligibility criteria |

Where available, compare eligibility, fees, income requirements, duration, dependants, renewal conditions and official application resources. Closed programs are included for historical reference, not as active application options.

Immigration rules change frequently. Always verify current requirements and program status with the official immigration authority before making decisions. This directory is informational and is not legal advice.

## Calculators and research

Semplr also provides educational calculators, wage and tuition comparisons, trade-related calculations and research on examination outcomes, education costs and career prospects. Discover available resources via [Semplr](https://semplr.com).

## Accuracy and contributions

Suggestions for new exams, schools, credentials, visa programs and factual corrections are welcome. Include the relevant Semplr URL, official source, jurisdiction and date of verification. Do not submit confidential exam questions, personal data or copyrighted materials without authorization.

Website content and third-party data remain subject to their respective rights and terms. This README does not grant a blanket license to redistribute application code or question banks.

## Development documentation

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.js`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.



To test stripe payments on localhost do the following: 
```
ngrok http 3000
``` 

this will start the server and you will get a You’re Hitting localhost:3000 Instead of the Ngrok Domain
https://be25-174-92-53-198.ngrok-free.app 

Add the following endpoint to stripe webhook endpoint
```
https://be25-174-92-53-198.ngrok-free.app/api/stripe/webhook
```

grab the signing secret and paste it under 
STRIPE_WEBHOOK_SECRET

then test stripe payments
