import React from 'react'

const privacySections = [
  {
    title: '1. Information we collect',
    paragraphs: [
      'When you browse, place an order or contact us, we may collect details such as your name, email address, phone number, billing and delivery address, and information about your order.',
      'We may also receive technical usage information, including your browser and device type, IP address, pages viewed and time spent on the site. Payments are handled by third-party payment providers; we do not use this page to collect or store full payment-card details.',
    ],
  },
  {
    title: '2. How we use information',
    paragraphs: [
      'We use information to process and deliver orders, respond to questions, provide customer support, maintain site security, prevent fraud and improve our website and services.',
      'We send promotional email only where you have opted in. You can ask us to stop marketing messages at any time.',
    ],
  },
  {
    title: '3. When information is shared',
    paragraphs: [
      'We do not sell, rent or trade personal information. We share only what is needed with service providers supporting payments, delivery or website operations, and may disclose information when required by law or a valid legal request.',
    ],
  },
  {
    title: '4. Cookies and similar technologies',
    paragraphs: [
      'Cookies may help remember preferences, support the site experience and measure website traffic. You can manage or disable cookies in your browser settings; some site features may not work as expected if cookies are disabled.',
      'For more detail, see our Cookie Policy.',
    ],
    link: { label: 'Read the Cookie Policy', href: '/cookie-policy' },
  },
  {
    title: '5. Data security',
    paragraphs: [
      'We use appropriate safeguards intended to protect personal information against unauthorised access, loss, misuse or disclosure. No online transmission or storage method can be guaranteed completely secure.',
    ],
  },
  {
    title: '6. Your choices and requests',
    paragraphs: [
      'Subject to applicable law, you may ask to access, correct or delete personal information we hold about you, or opt out of promotional communications. We may need to retain certain information to meet legal or business requirements.',
    ],
  },
  {
    title: '7. Links to other websites',
    paragraphs: [
      'Our website may link to third-party services. Their privacy practices are governed by their own policies, which we encourage you to review.',
    ],
  },
  {
    title: '8. Updates to this policy',
    paragraphs: [
      'We may revise this policy from time to time. The updated version will be published on this page with its effective date.',
    ],
  },
]

const PrivacyPolicy = () => (
  <div className="min-h-screen bg-[#f5f1eb] px-[var(--page-gutter)] py-12 text-[#342d2a] sm:py-16">
    <article className="mx-auto max-w-4xl border border-[#e9e2d9] bg-white p-6 sm:p-10 lg:p-14">
      <header className="mb-9 border-b border-[#e9e2d9] pb-7">
        <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#a98a5a]">
          Legal information
        </p>
        <h1 className="font-serif text-4xl font-medium sm:text-5xl">Privacy Policy</h1>
        <p className="mt-3 text-sm text-[#746b66]">
          Maa Satti Jewels Pvt. Ltd. · Effective 24 March 2026
        </p>
      </header>

      <p className="mb-8 text-sm leading-7 text-[#625852]">
        We value your privacy. This policy explains what information may be
        collected when you use our website, how it is used, and the choices
        available to you.
      </p>

      <div className="space-y-8">
        {privacySections.map((section) => (
          <section key={section.title}>
            <h2 className="mb-2 font-serif text-2xl font-medium text-[#342d2a]">
              {section.title}
            </h2>
            <div className="space-y-3 text-sm leading-7 text-[#625852]">
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {section.link && (
                <a
                  href={section.link.href}
                  className="inline-block font-semibold text-[#70404b] underline underline-offset-4"
                >
                  {section.link.label}
                </a>
              )}
            </div>
          </section>
        ))}

        <section>
          <h2 className="mb-2 font-serif text-2xl font-medium text-[#342d2a]">
            9. Contact us
          </h2>
          <p className="text-sm leading-7 text-[#625852]">
            Questions or requests about your information can be sent to{' '}
            <a className="font-semibold text-[#70404b]" href="mailto:maasattijewels@gmail.com">
              maasattijewels@gmail.com
            </a>{' '}
            or mailed to Maa Satti Jewels Pvt. Ltd., F-60, EPIP, Sitapura, Jaipur,
            Rajasthan 302022.
          </p>
        </section>
      </div>
    </article>
  </div>
)

export default PrivacyPolicy
