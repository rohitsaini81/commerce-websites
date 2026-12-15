import Link from "next/link";

const wellnessNeeds = [
  {
    title: "Daily Detox Support",
    href: "/collections/detox",
    image:
      "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=500&q=85",
    alt: "Man relaxing outdoors in nature",
  },
  {
    title: "Breathing Support",
    href: "/collections/lungs",
    image:
      "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=500&q=85",
    alt: "Taking a deep breath in a sunlit park",
  },
  {
    title: "Gym | Wellness",
    href: "/collections/strength",
    image:
      "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=500&q=85",
    alt: "Strength training in a gym",
  },
  {
    title: "Gut Balance",
    href: "/collections/gut-issues",
    image:
      "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=500&q=85",
    alt: "Fresh, balanced meal",
  },
  {
    title: "Immune Support",
    href: "/collections/immunity",
    image:
      "https://images.unsplash.com/photo-1533561052604-c3beb6d55b8d?auto=format&fit=crop&w=500&q=85",
    alt: "Jogger running on a leafy path",
  },
  {
    title: "Digestive Support",
    href: "/collections/gut-issues",
    image:
      "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=500&q=85",
    alt: "Colorful nourishing food",
  },
  {
    title: "Stress Support",
    href: "/collections/mind",
    image:
      "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=500&q=85",
    alt: "Quiet moment of relaxation outdoors",
  },
];

export default function WellnessNeedsSection() {
  return (
    <section className="bg-[#f8f7f5] py-10 sm:py-12">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
        <h2 className="mb-5 text-center text-2xl font-medium tracking-wide text-[#171717] sm:mb-6 sm:text-[26px]">
          Shop Ayurvedic Products by Wellness Needs
        </h2>
        <div className="-mx-4 flex gap-3 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0 sm:pb-0 lg:grid-cols-7">
          {wellnessNeeds.map((need) => (
            <Link
              key={need.title}
              href={need.href}
              className="group w-[176px] shrink-0 border border-[#bdbdbd] bg-white p-2 transition-shadow hover:shadow-md sm:w-auto"
            >
              <img
                src={need.image}
                alt={need.alt}
                loading="lazy"
                className="h-[158px] w-full object-cover sm:h-40 lg:h-[158px]"
              />
              <span className="mt-2 block whitespace-nowrap text-center text-[15px] leading-5 text-[#171717] group-hover:underline">
                {need.title}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
