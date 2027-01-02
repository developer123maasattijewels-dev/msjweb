import React from 'react'
import { Link } from 'react-router-dom'

const CookiePolicy = () => (
  <div className="min-h-screen bg-[#f5f1eb] px-[var(--page-gutter)] py-12 text-[#342d2a] sm:py-16">
    <article className="mx-auto max-w-4xl border border-[#e9e2d9] bg-white p-6 sm:p-10 lg:p-14">
      <header className="mb-9 border-b border-[#e9e2d9] pb-7">
        <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#a98a5a]">
          Legal information
        </p>
        <h1 className="font-serif text-4xl font-medium sm:text-5xl">Cookie Policy</h1>
        <p className="mt-3 text-sm text-[#746b66]">Maa Satti Jewels Pvt. Ltd.</p>
      </header>

      <div className="space-y-8 text-sm leading-7 text-[#625852]">
        <p>
          This page explains how cookies and similar technologies may be used
          when you visit the Maa Satti Jewels website.
        </p>

        <section>
          <h2 className="mb-2 font-serif text-2xl font-medium text-[#342d2a]">
            What cookies do
          </h2>
          <p>
            Cookies are small files stored by your browser. They can help a
            website remember choices, support site functions and understand how
            visitors use its pages.
          </p>
        </section>

        <section>
          <h2 className="mb-2 font-serif text-2xl font-medium text-[#342d2a]">
            How this website may use them
          </h2>
          <ul className="list-disc space-y-2 pl-5">
            <li>To remember preferences and improve the browsing experience.</li>
            <li>To measure site traffic and understand page usage.</li>
            <li>To support services or features that you choose to use.</li>
          </ul>
          <p className="mt-3">
            The specific cookies in use can change as website features and
            service providers change. We do not publish a vendor-by-vendor cookie
            inventory on this page.
          </p>
        </section>

        <section>
          <h2 className="mb-2 font-serif text-2xl font-medium text-[#342d2a]">
            Your choices
          </h2>
          <p>
            You can review, block or delete cookies through your browser
            settings. Blocking some cookies may affect the operation of parts of
            the website. Where applicable privacy laws require consent before
            non-essential cookies are used, that consent should be obtained.
          </p>
        </section>

        <section>
          <h2 className="mb-2 font-serif text-2xl font-medium text-[#342d2a]">
            GDPR and visitors in the EU
          </h2>
          <p>
            The EU General Data Protection Regulation may apply when personal
            data is collected from people in the European Union, even if a
            website operator is based elsewhere. Cookie use and any associated
            personal-data processing must follow the legal requirements that
            apply to the visitor and the service.
          </p>
        </section>

        <section>
          <h2 className="mb-2 font-serif text-2xl font-medium text-[#342d2a]">
            More information
          </h2>
          <p>
            For details on personal information, use and sharing, please read
            our{' '}
            <Link className="font-semibold text-[#70404b]" to="/privacy-policy">
              Privacy Policy
            </Link>
            . Questions about this policy can be sent to{' '}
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

export default CookiePolicy
