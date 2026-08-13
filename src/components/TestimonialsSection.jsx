import { inter } from "../lib/fonts";

const AVATARS = [
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80",
  "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80",
  "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=400&q=80",
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
  "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?auto=format&fit=crop&w=400&q=80",
  "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80",
  "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=400&q=80",
  "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80",
  "https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&w=400&q=80",
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
  "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80",
];

const COLUMNS = [
  [
    {
      name: "Sebastian Speier",
      avatar: AVATARS[0],
      quote:
        "AAICY is a great resource and it always comes in handy to see what the best practices are for social automation in our current landscape.",
    },
    {
      name: "Oykun Yilmaz",
      avatar: AVATARS[1],
      quote:
        "Designing feasible solutions based on real-world automation workflows is crucial for our teams. AAICY provides the best resources for this approach. I use it daily!",
    },
    {
      name: "Josiah Gulden",
      avatar: AVATARS[2],
      quote:
        "AAICY is one of the best ways to stay on top of the latest patterns, modalities, and visual trends in social media automation — it's an essential resource for my team.",
    },
  ],
  [
    {
      name: "Haerin Song",
      avatar: AVATARS[3],
      quote:
        "By using AAICY, I save both my research time and space in my photo galleries filled with random screenshots. I love how easy it is to schedule posts and automate flows across Instagram. It is a wonderful tool you cannot live without!",
    },
    {
      name: "Taha Hossain",
      avatar: AVATARS[4],
      quote:
        "We can't imagine a product workflow without AAICY. The quality, clarity and precision it provides make it just as valuable as it is intuitive.",
    },
    {
      name: "John Bai",
      avatar: AVATARS[5],
      quote:
        "All my homies love AAICY. I mean that. I finally deleted that folder of 1,866 unorganized screenshots and haven't looked back since. Shout out to the team for doing God's work.",
    },
  ],
  [
    {
      name: "Marco Cornacchia",
      avatar: AVATARS[6],
      quote:
        "AAICY is one of my favorite resources for social automation and content inspiration. I love having access to real-world examples to see how different brands handle specific posting patterns and flows.",
    },
    {
      name: "Meng To",
      avatar: AVATARS[7],
      quote:
        "AAICY is a game-changer for marketers looking to step up their understanding of social automation patterns. It's massive, meticulously organized, has deep workflows and even integrates with our CRM. It's indispensable in the modern marketer's toolbox.",
    },
    {
      name: "Axel Lindmarker",
      avatar: AVATARS[8],
      quote:
        "AAICY is one of my main tools for finding flows to gain insights from. Going there saves me a lot of time from having to do it myself.",
    },
  ],
  [
    {
      name: "Daryl Ginn",
      avatar: AVATARS[9],
      quote:
        "AAICY has quickly become our favourite inspiration resource for automating social apps — their advanced filtering is unmatched in the automation space.",
    },
    {
      name: "Bobby Giangeruso",
      avatar: AVATARS[10],
      quote:
        "AAICY is one of those tabs I never close. It's the largest up-to-date library of social automation workflows.",
    },
    {
      name: "Rachel How",
      avatar: AVATARS[11],
      quote:
        "AAICY is my go-to reference for social media automation. Apart from saving countless hours, it gives me insights on content patterns, copywriting, and user flows of world-class brands. A must-have for creative inspiration and efficiency!",
    },
  ],
];

const COLUMN_OFFSETS = ["pb-[110px]", "pb-[22px]", "", "pb-[66px]"];

function TestimonialCard({ name, avatar, quote }) {
  return (
    <article className="relative flex w-full flex-col gap-4 rounded-3xl border border-neutral-200/60 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900">
      <div className="flex items-center gap-3">
        <div className="relative size-11 shrink-0">
          <img
            src={avatar}
            alt={name}
            width={44}
            height={44}
            className="size-11 rounded-full object-cover"
          />
        </div>
        <p
          className={`${inter.className} text-[15.5px] font-light leading-[22px] tracking-[0.2px] text-neutral-900 dark:text-white`}
        >
          {name}
        </p>
      </div>
      <p
        className={`${inter.className} text-[15px] leading-[22px] tracking-[-0.16px] text-neutral-900 dark:text-neutral-100`}
      >
        {quote}
      </p>
    </article>
  );
}

export default function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="bg-white px-4 pb-20 pt-24 dark:bg-neutral-950 sm:px-6 lg:px-8"
    >
      <div className="mx-auto flex max-w-[1262px] flex-col items-center gap-16 lg:gap-20">
        <h2
          className={`${inter.className} max-w-[834px] text-center text-[36px] font-normal leading-[1.05] tracking-[-0.6px] text-neutral-900 dark:text-white sm:text-[44px] lg:text-[53.6px] lg:leading-[56px]`}
        >
          What our users are saying.
        </h2>

        <div className="relative w-full max-h-[804px] overflow-hidden [--fade-bg:white] dark:[--fade-bg:rgb(10_10_10)]">
          <div
            className="pointer-events-none absolute inset-x-0 top-0 z-10 h-28"
            style={{
              background:
                "linear-gradient(to bottom, var(--fade-bg) 0%, transparent 100%)",
            }}
          />
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-28"
            style={{
              background:
                "linear-gradient(to top, var(--fade-bg) 0%, transparent 100%)",
            }}
          />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {COLUMNS.map((column, columnIndex) => (
              <div
                key={columnIndex}
                className={`flex flex-col gap-5 ${COLUMN_OFFSETS[columnIndex]}`}
              >
                {column.map((testimonial) => (
                  <TestimonialCard key={testimonial.name} {...testimonial} />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
