import { BookmarkCheck, Compass, Sparkles } from 'lucide-react';

const VALUE_PROPS = [
  {
    number: '01',
    title: 'Discover',
    description:
      'Explore books across different genres—from timeless literary classics and speculative worlds to technology and philosophy.',
    icon: Compass,
  },
  {
    number: '02',
    title: 'Organize',
    description:
      'Keep your personal reading collection in one place with saved statuses for Want to Read, Currently Reading, and Completed.',
    icon: BookmarkCheck,
  },
  {
    number: '03',
    title: 'Explore More',
    description:
      'Find books based on your interests using curated metadata tags designed to surface meaningful reading paths.',
    icon: Sparkles,
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="border-b border-[#17233A]/10 bg-[#EFECE3]/45 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold tracking-[0.18em] text-[#284B3F] uppercase">
            About BookNest
          </p>
          <h2 className="mt-2 font-editorial text-3xl font-bold tracking-tight text-[#17233A] sm:text-4xl">
            A Little More Than a Library.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#292929]/80 sm:text-lg">
            BookNest brings the joy of discovering books into one simple digital
            space. Explore stories, learn something new, and organize the books you
            want to read.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {VALUE_PROPS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex flex-col rounded-2xl border border-[#17233A]/10 bg-white p-7 shadow-xs transition duration-300 hover:-translate-y-1 hover:border-[#C5A46D]/60 hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#17233A] text-[#C5A46D]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="font-editorial text-2xl font-bold text-[#C5A46D]/75">
                    {item.number}
                  </span>
                </div>

                <h3 className="mt-6 font-editorial text-2xl font-bold text-[#17233A]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#292929]/75">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
