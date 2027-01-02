import React from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRightOutlined,
  CalendarOutlined,
  EnvironmentOutlined,
  TeamOutlined,
} from '@ant-design/icons'

const experiences = [
  {
    title: 'Private Bridal Preview',
    label: 'By appointment',
    description:
      'Explore bridal heirlooms with a personal selection session at the Jaipur atelier.',
    image: '/images/prod-1.jpg',
    icon: <CalendarOutlined />,
    link: '/appointment',
    action: 'Request a viewing',
  },
  {
    title: 'Inside the Atelier',
    label: 'Jaipur, Sitapura',
    description:
      'Discover the people and careful handwork that bring Polki and Jadau designs to life.',
    image: '/images/atelier-4.jpg',
    icon: <EnvironmentOutlined />,
    link: '/gallery',
    action: 'Explore the craft',
  },
  {
    title: 'Retail & Brand Meet-up',
    label: 'Partner enquiries',
    description:
      'Connect with our team about collections, wholesale partnerships and bespoke projects.',
    image: '/images/atelier-1.jpg',
    icon: <TeamOutlined />,
    link: '/inquiry',
    action: 'Contact our team',
  },
]

const Events = () => (
  <div className="min-h-screen bg-[#fbf9f6] text-[#342d2a]">
    <section className="border-b border-[#e9e2d9] bg-[#f5f1eb]">
      <div className="mx-auto max-w-7xl px-4 py-16 text-center sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <span className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#70404b]">
          <CalendarOutlined /> Atelier calendar
        </span>
        <h1 className="mx-auto mt-4 max-w-3xl font-serif text-4xl font-medium leading-tight sm:text-5xl lg:text-6xl">
          Gather around <em className="text-[#70404b]">the craft.</em>
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#746b66] sm:text-base">
          Visit the Jaipur atelier, experience a private jewellery preview, or
          connect with our team about a partnership.
        </p>
      </div>
    </section>

    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <div className="mb-9 flex flex-col gap-3 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#a98a5a]">
            Ways to visit
          </p>
          <h2 className="mt-1 font-serif text-3xl font-medium sm:text-4xl">
            Atelier events &amp; experiences
          </h2>
        </div>
        <p className="max-w-md text-sm leading-6 text-[#746b66]">
          Visits are arranged directly with our team. Contact us for availability
          and details.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {experiences.map((experience) => (
          <article
            key={experience.title}
            className="group flex flex-col overflow-hidden border border-[#e9e2d9] bg-white transition-all duration-500 hover:-translate-y-1 hover:shadow-xl"
          >
            <div className="relative aspect-[4/3] overflow-hidden bg-[#f5f1eb]">
              <img
                src={experience.image}
                alt=""
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute left-4 top-4 inline-flex items-center gap-2 bg-white/95 px-3 py-2 text-[9px] font-semibold uppercase tracking-[0.14em] text-[#70404b]">
                {experience.icon} {experience.label}
              </span>
            </div>
            <div className="flex flex-1 flex-col p-6 sm:p-7">
              <h3 className="font-serif text-2xl font-medium">{experience.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-6 text-[#746b66]">
                {experience.description}
              </p>
              <Link
                to={experience.link}
                className="mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#70404b] no-underline transition-colors hover:text-[#a98a5a]"
              >
                {experience.action} <ArrowRightOutlined />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>

    <section className="bg-[#342d2a] text-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-12 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8 lg:py-14">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#d3b88a]">
            Plan a visit
          </p>
          <h2 className="mt-1 font-serif text-3xl font-medium">
            Looking for a specific event?
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-6 text-white/70">
            Ask our team about upcoming dates, private previews and atelier availability.
          </p>
        </div>
        <Link
          to="/contact"
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-white/40 px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-white no-underline transition-colors hover:border-[#d3b88a] hover:text-[#d3b88a]"
        >
          Contact us <ArrowRightOutlined />
        </Link>
      </div>
    </section>
  </div>
)

export default Events
