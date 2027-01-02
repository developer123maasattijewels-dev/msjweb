import React from 'react'
import { Link } from 'react-router-dom'

const termsSections = [
  {
    title: '1. Using this website',
    paragraphs: [
      'By accessing or using this website, you agree to these Terms of Service. You must be at least 18 years old or use the site with parental or guardian supervision, and the details you submit should be accurate and complete.',
      'We may revise these terms from time to time by publishing an updated version on this page.',
    ],
  },
  {
    title: '2. Products and availability',
    paragraphs: [
      'Jewellery and services shown on the website are subject to availability. We may limit quantities or discontinue an item. Since pieces are handcrafted, minor variations in finish or detail can occur.',
    ],
  },
  {
    title: '3. Prices and payment',
    paragraphs: [
      'Prices are shown in Indian Rupees unless stated otherwise. Payment information is processed through the payment provider selected at checkout.',
    ],
  },
  {
    title: '4. Orders and cancellation',
    paragraphs: [
      'Submitting an order is a request to purchase; we reserve the right to accept or decline it. An order cannot be cancelled after processing has begun. Custom or personalised jewellery orders are non-cancellable.',
    ],
  },
  {
    title: '5. Shipping and delivery',
    paragraphs: [
      'Delivery timeframes are estimates and may change because of courier delays or other circumstances outside our reasonable control. Risk of loss passes to the customer when the order is delivered.',
    ],
  },
  {
    title: '6. Returns and exchanges',
    paragraphs: [
      'Returns are accepted only for manufacturing defects, subject to inspection. Eligible items must be unused and returned in their original packaging. Custom-made jewellery is not eligible for return or exchange.',
    ],
  },
  {
    title: '7. Intellectual property',
    paragraphs: [
      'Website text, photographs, designs, logos and other content belong to Maa Satti Jewels Pvt. Ltd. or its licensors and are protected by applicable laws. You may not reproduce or use them without prior permission.',
    ],
  },
  {
    title: '8. Acceptable use',
    paragraphs: [
      'Do not use the website for unlawful activity, attempt to disrupt or gain unauthorised access to it, or submit information that is false or misleading.',
    ],
  },
  {
    title: '9. Liability',
    paragraphs: [
      'To the extent permitted by applicable law, Maa Satti Jewels Pvt. Ltd. is not responsible for indirect or incidental losses arising from use of the website, or for service interruptions and delays outside our reasonable control. Nothing in these terms limits rights that cannot be excluded by law.',
    ],
  },
  {
    title: '10. Privacy',
    paragraphs: [
      'Your use of the website is also covered by our Privacy Policy and Cookie Policy.',
    ],
  },
  {
    title: '11. Governing law',
    paragraphs: [
      'These terms are governed by the laws of India. Subject to applicable law, disputes fall under the jurisdiction of the courts in Jaipur, Rajasthan.',
    ],
  },
]

const TermsPolicy = () => (
  <div className="min-h-screen bg-[#f5f1eb] px-[var(--page-gutter)] py-12 text-[#342d2a] sm:py-16">
    <article className="mx-auto max-w-4xl border border-[#e9e2d9] bg-white p-6 sm:p-10 lg:p-14">
      <header className="mb-9 border-b border-[#e9e2d9] pb-7">
        <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#a98a5a]">
          Legal information
        </p>
        <h1 className="font-serif text-4xl font-medium sm:text-5xl">Terms of Service</h1>
        <p className="mt-3 text-sm text-[#746b66]">
          Maa Satti Jewels Pvt. Ltd. · Effective 24 March 2026
        </p>
      </header>

      <p className="mb-8 text-sm leading-7 text-[#625852]">
        Please read these terms before placing an order or using the Maa Satti
        Jewels website. They describe the basic conditions for browsing,
        purchasing and contacting us online.
      </p>

      <div className="space-y-8">
        {termsSections.map((section) => (
          <section key={section.title}>
            <h2 className="mb-2 font-serif text-2xl font-medium text-[#342d2a]">
              {section.title}
            </h2>
            <p className="text-sm leading-7 text-[#625852]">{section.paragraphs[0]}</p>
          </section>
        ))}

        <section>
          <h2 className="mb-2 font-serif text-2xl font-medium text-[#342d2a]">
            12. Contact
          </h2>
          <p className="text-sm leading-7 text-[#625852]">
            For questions about these terms, email{' '}
            <a className="font-semibold text-[#70404b]" href="mailto:maasattijewels@gmail.com">
              maasattijewels@gmail.com
            </a>{' '}
            or write to Maa Satti Jewels Pvt. Ltd., F-60, EPIP, Sitapura, Jaipur,
            Rajasthan 302022. Read our{' '}
            <Link className="font-semibold text-[#70404b]" to="/privacy-policy">
              Privacy Policy
            </Link>{' '}
            and{' '}
            <Link className="font-semibold text-[#70404b]" to="/cookie-policy">
              Cookie Policy
            </Link>
            .
          </p>
        </section>
      </div>
    </article>
  </div>
)

export default TermsPolicy
