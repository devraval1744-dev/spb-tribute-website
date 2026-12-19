
import Image from "next/image";

const legacyImages = [
  "legacy-1.webp",
  "legacy-2.webp",
  "legacy-3.webp",
  "legacy-4.webp",
  "legacy-5.webp",
];

const events = [
  {
    title: "A Musical Tribute",
    description: "An evening celebrating the timeless music of SPB.",
  },
  {
    title: "Educational Support Programme",
    description: "Extending learning opportunities to deserving students.",
  },
  {
    title: "Community Health Camp",
    description: "Bringing essential healthcare services closer to communities.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-white text-[#09220b]">




      {/* HEADER */}
      <header className="relative flex min-h-[68px] items-center justify-between bg-white px-4 md:grid md:min-h-[5.5vw] md:grid-cols-[1fr_auto_1fr] md:px-[3.1vw]">

        {/* SPB LOGO */}
        <a href="#home" className="flex items-center">
          <Image
            src="/images/spb-logo.png"
            alt="S P Balasubrahmanyam"
            width={300}
            height={100}
            className="h-auto w-[155px] object-contain brightness-0 sm:w-[190px] md:w-[16.5vw]"
            priority
          />
        </a>

        {/* NAVIGATION */}
        <nav className="hidden items-center gap-6 whitespace-nowrap font-[family-name:var(--font-dm-sans)] text-[15px] font-normal tracking-[-0.02em] text-[#09220b] md:flex md:gap-[2.4vw] md:text-[1.25vw]">
          <a href="#home">Home</a>

          <a href="#legacy" className="flex items-center gap-1.5 md:gap-[0.35vw]">
            SPB&apos;s Legacy
            <svg className="h-4 w-4 text-[#09220b] md:h-[1.15vw] md:w-[1.15vw]" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.65" aria-hidden="true">
              <path d="M3.5 5.75L8 10.25L12.5 5.75" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>

          <a href="#foundation" className="flex items-center gap-1.5 md:gap-[0.35vw]">
            The Foundation
            <svg className="h-4 w-4 text-[#09220b] md:h-[1.15vw] md:w-[1.15vw]" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.65" aria-hidden="true">
              <path d="M3.5 5.75L8 10.25L12.5 5.75" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>

          <a href="#foundation" className="flex items-center gap-1.5 md:gap-[0.35vw]">
            Get Involved
            <svg className="h-4 w-4 text-[#09220b] md:h-[1.15vw] md:w-[1.15vw]" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.65" aria-hidden="true">
              <path d="M3.5 5.75L8 10.25L12.5 5.75" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>

          <a href="#gallery">Blogs</a>
        </nav>

        {/* HEADER BUTTONS */}
        <div className="flex items-center justify-end gap-2 font-[family-name:var(--font-dm-sans)] md:gap-[0.75vw]">
          <button className="hidden whitespace-nowrap rounded-full border border-[#087f0c] px-4 py-2 text-[13px] font-semibold leading-none tracking-[-0.01em] text-[#09220b] sm:inline-flex md:px-[1.55vw] md:py-[0.72vw] md:text-[1.06vw]">
            Make Donation
          </button>

          <button className="whitespace-nowrap rounded-full bg-[#087f0c] px-4 py-2 text-[13px] font-semibold leading-none tracking-[-0.01em] text-white md:px-[1.55vw] md:py-[0.72vw] md:text-[1.06vw]">
            Contact Us
          </button>

          {/* MOBILE MENU */}
          <details className="relative md:hidden">
            <summary
              aria-label="Open menu"
              className="flex h-9 w-9 cursor-pointer list-none items-center justify-center rounded-full border border-[#087f0c]/30 text-[#09220b]"
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
              </svg>
            </summary>
            <div className="absolute right-0 top-12 z-50 w-56 rounded-2xl border border-gray-200 bg-white p-4 font-[family-name:var(--font-dm-sans)] text-[15px] text-[#09220b] shadow-lg">
              <div className="flex flex-col gap-3">
                <a href="#home">Home</a>
                <a href="#awards">SPB&apos;s Legacy</a>
                <a href="#foundation">The Foundation</a>
                <a href="#foundation">Get Involved</a>
                <a href="#home">Blogs</a>
                <button className="mt-1 w-full rounded-full border border-[#087f0c] px-4 py-2 text-[13px] font-semibold text-[#09220b] sm:hidden">
                  Make Donation
                </button>
              </div>
            </div>
          </details>
        </div>

      </header>




      {/* HERO SECTION */}
      <section
        id="home"
        className="overflow-hidden bg-white pb-6 pt-8 text-center md:pb-12 md:pt-[86px]"
      >

        {/* TAGLINE */}
        <div className="flex items-center justify-center gap-2.5 px-4 sm:gap-4 md:gap-[1.4vw]">
          <span className="h-2.5 w-2.5 shrink-0 rotate-45 bg-[#0b7a13] sm:h-3.5 sm:w-3.5 md:h-[1.1vw] md:w-[1.1vw]"></span>

          <p className="font-[family-name:var(--font-dm-sans)] text-[13px] font-normal tracking-[0.005em] text-[#09220b] sm:text-base md:text-[1.74vw]">
            THE JOURNEY OF A VOICE THAT LIVES ON
          </p>

          <span className="h-2.5 w-2.5 shrink-0 rotate-45 bg-[#0b7a13] sm:h-3.5 sm:w-3.5 md:h-[1.1vw] md:w-[1.1vw]"></span>
        </div>


        {/* MAIN HEADING */}
        <h1 className="mx-auto mt-4 w-full px-3 font-[family-name:var(--font-cormorant)] text-[6.8vw] font-medium leading-[1.08] tracking-[-0.01em] text-[#09220b] sm:px-4 md:mt-[1.4vw] md:text-[5.47vw]">
          <span className="block md:whitespace-nowrap">
            SRIPATHI PANDITARADHYULA
          </span>

          <span className="block md:whitespace-nowrap">
            BALASUBRAHMANYAM
          </span>
        </h1>


        {/* BIRTH AND REMEMBRANCE DETAILS */}
        <div className="mt-6 px-4 font-[family-name:var(--font-dm-sans)] text-[11px] font-semibold leading-[1.35] tracking-[-0.01em] text-[#6b706b] sm:text-[13px] md:mt-14 md:text-[1.22vw]">
          <p>BORN JUNE 4, 1946, NELLORE, INDIA</p>
          <p>REMEMBERED SEPTEMBER 25, 2020, CHENNAI, INDIA</p>
        </div>


        {/* SIX MOVIE POSTERS */}
        <div className="mx-auto mt-6 w-full px-2 md:mt-12 md:px-3">
          <Image
            src="/images/movie-gallery.webp"
            alt="Six movie posters celebrating S. P. Balasubrahmanyam"
            width={1600}
            height={450}
            className="block h-auto w-full"
            priority
          />
        </div>

      </section>






      {/* BELOVED FANS */}
      <section className="relative -mt-6 min-h-[540px] overflow-hidden bg-[#160d0a] sm:-mt-14 md:-mt-[120px] md:aspect-[1440/838] md:min-h-0">
        <Image
          src="/images/hero-spb.webp"
          alt="S. P. Balasubrahmanyam singing on stage"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[28%_top] md:object-center"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/55 to-black/20 md:hidden" />

        {/* TORN PAPER TOP EDGE */}
        <Image
          src="/images/torn-paper-top.png"
          alt=""
          width={1958}
          height={95}
          priority
          className="pointer-events-none absolute left-0 top-0 z-10 h-[28px] w-full select-none object-cover object-bottom sm:h-[38px] md:h-[4.2vw]"
        />

        <div className="relative z-20 px-5 pb-12 pt-52 sm:px-8 sm:pt-64 md:absolute md:left-[61.5%] md:top-[34%] md:w-[31.5%] md:p-0">
          <h2 className="mb-3 font-[family-name:var(--font-cormorant)] text-[32px] font-normal leading-[1.15] text-white sm:text-[36px] md:mb-[1.35vw] md:text-[2.75vw]">
            Beloved Fans,
          </h2>

          <p className="font-[family-name:var(--font-dm-sans)] text-[15px] font-normal leading-[1.45] text-white/95 sm:text-[16px] md:text-[1.32vw]">
            I take this opportunity to thank you all for your affection,
            encouragement and support showered on me all throughout my
            career. I know how much you all deserve in my success. My
            career is always highlighted by your support, affection,
            sensitive suggestions and sensible criticism. I am completely
            lost without your support. Please consider this message as
            <br className="hidden md:inline" />{" "}
            my personal appreciation for your love and affection.
          </p>

          <p className="mt-4 font-[family-name:var(--font-dm-sans)] text-[15px] font-normal leading-[1.45] text-white/95 sm:text-[16px] md:mt-[1.4vw] md:text-[1.32vw]">
            My family and I, bow our heads in gratitude to one and all
            for your support and blessings.
          </p>
        </div>
      </section>



      {/* CHAPTER 1: EARLY LIFE & BEGINNINGS */}
      <section className="relative overflow-hidden bg-[#fbf3e6] px-6 py-16 md:aspect-[1440/834] md:px-[2.8vw] md:py-[2.5vw]">
        {/* Background beamed musical note watermark */}
        <svg
          className="pointer-events-none absolute left-[13%] top-[3%] h-[92%] w-[43%] text-[#f8edd6]"
          viewBox="0 0 600 720"
          fill="currentColor"
          aria-hidden="true"
        >
          <g transform="rotate(-14 300 360)">
            <path d="M180 120 L510 55 L510 135 L180 200 Z" />
            <rect x="180" y="145" width="46" height="430" rx="18" />
            <rect x="464" y="80" width="46" height="430" rx="18" />
            <ellipse cx="132" cy="575" rx="95" ry="70" transform="rotate(-16 132 575)" />
            <ellipse cx="416" cy="510" rx="95" ry="70" transform="rotate(-16 416 510)" />
          </g>
        </svg>

        {/* Background single quarter note watermark on the right */}
        <svg
          className="pointer-events-none absolute left-[53%] top-[30%] h-[69%] w-[24%] text-[#f8edd6]"
          viewBox="0 0 320 560"
          fill="currentColor"
          aria-hidden="true"
        >
          <g transform="rotate(-11 160 280)">
            <rect x="78" y="20" width="38" height="415" rx="19" />
            <ellipse cx="182" cy="435" rx="96" ry="72" transform="rotate(-14 182 435)" />
          </g>
        </svg>

        <div className="relative z-10 flex h-full flex-col gap-7 md:block">
          {/* Center Chapter 1 heading (first on mobile, centered on desktop) */}
          <div className="text-center md:pt-[2.2vw]">
            <p className="font-[family-name:var(--font-dm-sans)] text-xs font-bold uppercase tracking-[0.02em] text-[#111111] md:text-[1.02vw]">
              CHAPTER 1
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-cormorant)] text-3xl font-normal leading-[1.08] text-[#111111] sm:text-4xl md:mt-[0.65vw] md:text-[2.75vw]">
              Early Life &amp;
              <br />
              Beginnings
            </h2>
          </div>

          <div className="grid grid-cols-2 items-center gap-4 md:contents">
            {/* Top-left young SPB photo */}
            <div className="w-full md:absolute md:left-0 md:top-[6.8vw] md:w-[13vw]">
              <Image
                src="/images/spb-young.webp"
                alt="Young S. P. Balasubrahmanyam"
                width={188}
                height={204}
                className="h-auto w-full object-cover"
              />
            </div>

            {/* Top-right SPB early life photo */}
            <div className="w-full md:absolute md:right-0 md:top-0 md:w-[24.5vw]">
              <Image
                src="/images/spb-early-life.webp"
                alt="S. P. Balasubrahmanyam in his early years"
                width={346}
                height={357}
                className="h-auto w-full object-cover"
              />
            </div>
          </div>

          {/* Bottom-left large quote */}
          <p className="font-[family-name:var(--font-cormorant)] text-[24px] font-normal leading-[1.2] tracking-[-0.01em] text-[#111111] indent-8 sm:text-[28px] sm:indent-12 md:absolute md:bottom-[2vw] md:left-0 md:w-[53%] md:text-[2.95vw] md:leading-[1.16] md:indent-[6.5vw]">
            Known as one of India&apos;s most
            celebrated playback singers, S.P
            Balasubrahmanyam was an Indian singer,
            actor and music personality whose
            extraordinary voice transcended
            languages and many generations.
          </p>

          {/* Bottom-right three paragraphs aligned with right photo */}
          <div className="space-y-4 font-[family-name:var(--font-dm-sans)] text-[15px] font-normal leading-[1.36] text-[#111111] md:absolute md:bottom-[1.2vw] md:right-0 md:w-[24.5vw] md:space-y-[1.35vw] md:text-[1.12vw]">
            <p>
              For S. P. Balasubrahmanyam, giving back to society was as
              important as his contribution to music. His belief in helping
              those in need inspired the formation of the SPB Fans Charitable
              Foundation in September 2006.
            </p>
            <p>
              What began as a collective effort by admirers grew into a
              community united by a shared purpose — to extend support to those
              who need it most.
            </p>
            <p>
              Today, the Foundation continues this spirit through initiatives
              focused on education, healthcare, community welfare and support
              for underprivileged individuals.
            </p>
          </div>
        </div>
      </section>



      {/* AWARDS */}
      <section
        id="awards"
        className="relative overflow-hidden bg-white px-6 py-16 md:aspect-[1440/834] md:px-0 md:py-0"
      >
        {/* Top-left framed photo */}
        <div className="relative mx-auto mb-8 aspect-[308/285] w-[220px] md:absolute md:left-[1.2vw] md:top-[7.8vw] md:z-10 md:mb-0 md:w-[21vw]">
          <div className="relative h-full w-full p-[8%]">
            <div className="relative h-full w-full overflow-hidden">
              <Image
                src="/images/award-left-photo.webp"
                alt="SPB receiving an award"
                fill
                className="object-cover grayscale"
              />
            </div>
          </div>
          <Image
            src="/images/award-left-frame.webp"
            alt=""
            fill
            className="pointer-events-none object-fill"
          />
        </div>

        {/* Top-right framed photo */}
        <div className="relative mx-auto mb-8 aspect-[236/194] w-[190px] md:absolute md:right-[11.2vw] md:top-[9vw] md:z-10 md:mb-0 md:w-[16.4vw]">
          <div className="relative h-full w-full p-[7%]">
            <div className="relative h-full w-full overflow-hidden">
              <Image
                src="/images/award-right-photo.webp"
                alt="SPB award photograph"
                fill
                className="object-cover grayscale"
              />
            </div>
          </div>
          <Image
            src="/images/award-right-frame.webp"
            alt=""
            fill
            className="pointer-events-none object-fill"
          />
        </div>

        {/* Center text block (sits above top-right frame just like Figma) */}
        <div className="relative z-20 text-center md:pt-[15.5vw]">
          <p className="font-[family-name:var(--font-dm-sans)] text-xs font-bold uppercase tracking-[0.02em] text-[#09220b] md:text-[1.02vw]">
            AWARDS &amp; ACHIEVEMENTS
          </p>

          <h2 className="mt-4 font-[family-name:var(--font-cormorant)] text-[28px] font-semibold uppercase leading-[1.08] tracking-[-0.01em] text-[#09220b] [font-variant-numeric:lining-nums] sm:text-4xl md:mt-[2.8vw] md:text-[4.8vw]">
            6 NATIONAL AWARDS
          </h2>

          <h3 className="mt-2 font-[family-name:var(--font-cormorant)] text-[28px] font-semibold uppercase leading-[1.08] tracking-[-0.01em] text-[#09220b] [font-variant-numeric:lining-nums] sm:text-4xl md:mt-[1.6vw] md:text-[4.8vw]">
            54 YEARS OF MUSICAL JOURNEY
          </h3>

          <p className="mt-2 font-[family-name:var(--font-cormorant)] text-[28px] font-semibold uppercase leading-[1.08] tracking-[-0.01em] text-[#09220b] [font-variant-numeric:lining-nums] sm:text-4xl md:mt-[1.6vw] md:text-[4.8vw]">
            40,000+ SONGS ALBUMS
          </p>
        </div>

        {/* Bottom-left description & button aligned under 40,000+ */}
        <div className="relative z-20 mt-8 text-center md:absolute md:left-[22.7vw] md:top-[42.5vw] md:mt-0 md:w-[22vw] md:text-left">
          <p className="font-[family-name:var(--font-dm-sans)] text-[15px] font-normal leading-[1.35] text-[#111111] md:text-[1.12vw]">
            Recognised for a lifetime of extraordinary contributions.
          </p>

          <button className="mt-4 whitespace-nowrap rounded-full bg-[#087f0c] px-6 py-2.5 font-[family-name:var(--font-dm-sans)] text-[14px] font-semibold leading-none tracking-[-0.01em] text-white md:mt-[1.1vw] md:px-[1.8vw] md:py-[0.8vw] md:text-[1.05vw]">
            Explore All Achievements
          </button>
        </div>

        {/* Bottom-right framed photo */}
        <div className="relative mx-auto mt-10 aspect-square w-[220px] md:absolute md:bottom-[3.5vw] md:right-[1.8vw] md:z-10 md:mt-0 md:w-[20.5vw]">
          <div className="relative h-full w-full px-[6%] py-[8%]">
            <div className="relative h-full w-full overflow-hidden">
              <Image
                src="/images/award-bottom-right-photo.webp"
                alt="SPB with an award"
                fill
                className="object-contain grayscale"
              />
            </div>
          </div>
          <Image
            src="/images/award-bottom-right-frame.webp"
            alt=""
            fill
            className="pointer-events-none object-fill"
          />
        </div>
      </section>


      {/* FOUNDATION / LEGACY */}
      <section
        id="foundation"
        className="overflow-hidden bg-[#041b06] px-6 py-20 text-center text-white md:px-0 md:py-[7vw]"
      >
        <p className="font-[family-name:var(--font-dm-sans)] text-xs font-bold uppercase tracking-[0.02em] text-white md:text-[0.95vw]">
          FOUNDATION INTRODUCTION
        </p>

        <h2 className="mx-auto mt-4 font-[family-name:var(--font-cormorant)] text-[28px] font-normal uppercase leading-[1.1] tracking-[-0.01em] text-white sm:text-4xl md:mt-[2.4vw] md:text-[4.6vw] md:leading-[1.08]">
          HIS LEGACY LIVES ON THROUGH
          <br />
          THE <span className="italic text-[#f7c873]">LIVES WE TOUCH</span> AND THE
          <br />
          HOPE WE BRING.
        </h2>

        <p className="mx-auto mt-6 max-w-2xl font-[family-name:var(--font-dm-sans)] text-sm font-normal leading-[1.45] text-white/90 md:mt-[2vw] md:max-w-[44vw] md:text-[1.05vw]">
          Every initiative is an opportunity to make a difference. From
          supporting education and providing medical assistance to helping
          vulnerable communities, the Foundation works towards addressing real
          needs through thoughtful action.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3.5 md:mt-[2.6vw] md:gap-[1vw]">
          <button className="whitespace-nowrap rounded-full bg-[#087f0c] px-6 py-2.5 font-[family-name:var(--font-dm-sans)] text-[14px] font-semibold leading-none tracking-[-0.01em] text-white md:px-[1.8vw] md:py-[0.8vw] md:text-[1vw]">
            Know More About Foundation
          </button>

          <button className="whitespace-nowrap rounded-full border border-[#087f0c] px-6 py-2.5 font-[family-name:var(--font-dm-sans)] text-[14px] font-semibold leading-none tracking-[-0.01em] text-white md:px-[1.8vw] md:py-[0.8vw] md:text-[1vw]">
            Become a SPBCF member
          </button>
        </div>

        <div className="mt-10 flex gap-3 overflow-x-auto pb-2 md:mt-[5.2vw] md:-mx-[19.5vw] md:grid md:grid-cols-5 md:gap-[2.8vw] md:overflow-visible md:pb-0">
          {legacyImages.map((image, index) => (
            <div key={image} className="relative aspect-square w-[68vw] shrink-0 sm:w-[44vw] md:w-full">
              <Image
                src={`/images/${image}`}
                alt={`SPB Foundation legacy photograph ${index + 1}`}
                fill
                className="object-cover"
              />
            </div>
          ))}
        </div>

        <p className="mx-auto mt-12 max-w-xl font-[family-name:var(--font-dm-sans)] text-sm font-normal leading-[1.45] text-white/90 md:mt-[4.5vw] md:max-w-[38vw] md:text-[1.05vw]">
          Through the collective efforts of its members and supporters, we
          continue to reach individuals and institutions that need a helping
          hand.
        </p>

        <button className="mt-6 whitespace-nowrap rounded-full border border-[#087f0c] px-6 py-2.5 font-[family-name:var(--font-dm-sans)] text-[14px] font-semibold leading-none tracking-[-0.01em] text-white md:mt-[2.2vw] md:px-[1.8vw] md:py-[0.8vw] md:text-[1vw]">
          Explore Our Initiatives
        </button>
      </section>

      {/* UPCOMING EVENTS */}
      <section className="relative overflow-hidden bg-[#fbf3e5] px-5 pb-24 pt-16 md:px-0 md:py-[7.8vw]">
        {/* Left tilted double-eighth note watermark */}
        <svg
          className="pointer-events-none absolute -left-[2%] top-[14%] h-[78%] w-[30%] text-[#f7ebd1]"
          viewBox="0 0 420 620"
          fill="currentColor"
          aria-hidden="true"
        >
          <g transform="rotate(-14 210 310)">
            <path d="M95 45 L370 140 L370 198 L95 103 Z" />
            <path d="M95 135 L370 230 L370 272 L95 177 Z" />
            <rect x="95" y="55" width="38" height="400" rx="12" />
            <rect x="332" y="150" width="38" height="390" rx="12" />
            <ellipse cx="62" cy="455" rx="76" ry="56" transform="rotate(-14 62 455)" />
            <ellipse cx="299" cy="540" rx="76" ry="56" transform="rotate(-14 299 540)" />
          </g>
        </svg>

        {/* Center flagged eighth note watermark */}
        <svg
          className="pointer-events-none absolute left-[22%] top-[12%] h-[84%] w-[24%] text-[#f7ebd1]"
          viewBox="0 0 340 680"
          fill="currentColor"
          aria-hidden="true"
        >
          <g transform="rotate(-14 170 340)">
            <rect x="135" y="35" width="34" height="510" rx="17" />
            <path d="M155 40 C225 105 260 195 245 295 C230 355 202 385 186 402 C210 330 218 255 202 185 C190 135 170 100 155 85 Z" />
            <ellipse cx="96" cy="545" rx="82" ry="60" transform="rotate(-14 96 545)" />
          </g>
        </svg>

        {/* Right flagged eighth note watermark */}
        <svg
          className="pointer-events-none absolute left-[70%] top-[28%] h-[64%] w-[19%] text-[#f7ebd1]"
          viewBox="0 0 320 560"
          fill="currentColor"
          aria-hidden="true"
        >
          <g transform="rotate(16 160 280)">
            <rect x="165" y="20" width="34" height="405" rx="17" />
            <path d="M180 24 C105 90 65 180 78 285 C90 350 118 385 135 402 C115 330 108 255 125 185 C138 135 162 98 180 80 Z" />
            <ellipse cx="222" cy="435" rx="84" ry="62" transform="rotate(-14 222 435)" />
          </g>
        </svg>

        {/* Far-right bottom beamed musical note watermark */}
        <svg
          className="pointer-events-none absolute -right-[13%] bottom-[-18%] h-[78%] w-[30%] text-[#f7ebd1]"
          viewBox="0 0 420 620"
          fill="currentColor"
          aria-hidden="true"
        >
          <g transform="rotate(-12 210 310)">
            <path d="M95 85 L370 45 L370 100 L95 140 Z" />
            <path d="M95 170 L370 130 L370 168 L95 208 Z" />
            <rect x="95" y="95" width="38" height="400" rx="12" />
            <rect x="332" y="55" width="38" height="400" rx="12" />
            <ellipse cx="62" cy="495" rx="76" ry="56" transform="rotate(-14 62 495)" />
            <ellipse cx="299" cy="455" rx="76" ry="56" transform="rotate(-14 299 455)" />
          </g>
        </svg>

        <div className="relative z-10">
          <p className="text-center font-[family-name:var(--font-dm-sans)] text-xs font-bold uppercase tracking-[0.02em] text-[#09220b] md:text-[0.98vw]">
            UPCOMING EVENTS
          </p>

          <h2 className="mx-auto mt-4 text-center font-[family-name:var(--font-cormorant)] text-[28px] font-semibold uppercase leading-[1.12] tracking-[-0.01em] text-[#09220b] sm:text-4xl md:mt-[2.8vw] md:text-[4.25vw]">
            DISCOVER WHAT&apos;S NEXT IN OUR
            <br />
            JOURNEY AND BE PART
          </h2>

          <div className="mx-auto mt-12 max-w-4xl md:mt-[4.8vw] md:max-w-[62.5vw]">
            {events.map((event) => (
              <div
                key={event.title}
                className="grid grid-cols-1 gap-4 border-b border-[#7a7263] py-6 md:grid-cols-[1fr_16vw_auto] md:items-center md:gap-[2vw] md:py-[1.9vw]"
              >
                <div>
                  <h3 className="font-[family-name:var(--font-dm-sans)] text-xl font-normal leading-[1.25] tracking-[-0.01em] text-[#09220b] md:text-[1.65vw]">
                    {event.title}
                  </h3>
                  <p className="mt-1 font-[family-name:var(--font-dm-sans)] text-sm font-normal leading-[1.4] text-[#111111] md:mt-[0.35vw] md:text-[0.95vw]">
                    {event.description}
                  </p>
                </div>

                <p className="font-[family-name:var(--font-dm-sans)] text-sm font-normal leading-[1.5] text-[#111111] md:text-[1.12vw]">
                  18th December 2026
                  <br />
                  11:00 AM - 12:30 PM
                </p>

                <button className="w-fit whitespace-nowrap rounded-full bg-[#087f0c] px-7 py-2.5 font-[family-name:var(--font-dm-sans)] text-[14px] font-semibold leading-none tracking-[-0.01em] text-white md:px-[2vw] md:py-[0.85vw] md:text-[0.98vw]">
                  Register
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* TORN PAPER BOTTOM EDGE */}
        <Image
          src="/images/torn-paper-bottom.png"
          alt=""
          width={1979}
          height={102}
          className="pointer-events-none absolute bottom-0 left-0 z-20 h-auto w-full select-none"
        />
      </section>


      {/* MEMBERSHIP */}
      <section className="relative flex min-h-[380px] items-center justify-center overflow-hidden bg-[#0a1409] py-16 text-center text-white sm:min-h-[440px] md:aspect-[1440/700] md:min-h-0 md:py-0">
        <Image
          src="/images/membership-bg.jpg"
          alt="S. P. Balasubrahmanyam"
          fill
          className="object-cover grayscale sepia-[0.5] brightness-[0.95] contrast-[1.05]"
        />

        <div className="absolute inset-0 bg-[#241804]/35" />

        {/* TORN PAPER TOP EDGE */}
        <Image
          src="/images/torn-paper-top.png"
          alt=""
          width={1958}
          height={95}
          className="pointer-events-none absolute left-0 top-0 z-10 h-auto w-full select-none"
        />

        {/* TORN PAPER BOTTOM EDGE */}
        <Image
          src="/images/torn-paper-bottom.png"
          alt=""
          width={1979}
          height={102}
          className="pointer-events-none absolute bottom-0 left-0 z-10 h-auto w-full select-none"
        />

        <div className="relative z-20 px-6">
          <p className="font-[family-name:var(--font-dm-sans)] text-xs font-bold uppercase tracking-[0.02em] text-white md:text-[0.98vw]">
            MEMBERSHIP
          </p>

          <h2 className="mx-auto mt-4 font-[family-name:var(--font-cormorant)] text-[28px] font-normal uppercase leading-[1.1] tracking-[-0.01em] text-white sm:text-4xl md:mt-[2.2vw] md:text-[4.6vw]">
            A LITTLE EFFORT CAN MAKE A
            <br />
            LASTING DIFFERENCE.
          </h2>

          <button className="mt-7 whitespace-nowrap rounded-full bg-[#087f0c] px-7 py-2.5 font-[family-name:var(--font-dm-sans)] text-[14px] font-semibold leading-none tracking-[-0.01em] text-white md:mt-[2.6vw] md:px-[2vw] md:py-[0.9vw] md:text-[1vw]">
            Become a Member
          </button>
        </div>
      </section>


      {/* FOOTER */}
      <footer className="bg-white px-6 pb-16 pt-14 font-[family-name:var(--font-dm-sans)] font-medium text-[#09220b] md:px-[8vw] md:pb-[6.5vw] md:pt-[5vw]">
        <div className="grid grid-cols-2 items-start gap-8 text-sm md:grid-cols-[1fr_1fr_auto_1fr_1fr] md:items-center md:gap-[3vw] md:text-[0.95vw]">
          <div className="space-y-3.5 md:space-y-[1.2vw]">
            <p><a href="#home">Homepage</a></p>
            <p><a href="#legacy">Life and Legacy</a></p>
            <p><a href="#awards">Awards and Achievements</a></p>
          </div>

          <div className="space-y-3.5 md:space-y-[1.2vw]">
            <p><a href="#gallery">Gallery</a></p>
            <p><a href="#foundation">Foundation</a></p>
            <p><a href="#gallery">Blogs</a></p>
          </div>

          <div className="col-span-2 flex justify-center py-2 md:col-span-1 md:px-[2vw] md:py-0">
            <a href="#home" aria-label="S P Balasubrahmanyam">
              <Image
                src="/images/spb-logo.png"
                alt="S P Balasubrahmanyam"
                width={300}
                height={100}
                className="h-auto w-[220px] object-contain brightness-0 md:w-[19vw]"
              />
            </a>
          </div>

          <div className="space-y-3.5 md:pl-[2vw] md:space-y-[1.2vw]">
            <p>Our Team</p>
            <p>Donation</p>
            <p>Join SPBCF</p>
          </div>

          <div className="space-y-3.5 md:pl-[2vw] md:space-y-[1.2vw]">
            <p>Contact Us</p>
            <p>Terms &amp; Condition</p>
            <p>Privacy Policy</p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-5 border-t border-[#eeeeee] pt-8 text-xs text-[#111111] md:mt-[5.2vw] md:flex-row md:px-[3vw] md:pt-[2.8vw] md:text-[0.9vw]">
          <p>Copyright &copy; 2027 SPBCF. All Rights Reserved.</p>

          <div className="flex items-center gap-4 md:gap-[1.2vw]">
            <a
              href="#home"
              aria-label="Facebook"
              className="flex h-7 w-7 items-center justify-center rounded-full bg-[#111111] text-white md:h-[1.8vw] md:w-[1.8vw]"
            >
              <svg className="h-3.5 w-3.5 md:h-[0.95vw] md:w-[0.95vw]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21h3z" />
              </svg>
            </a>

            <a
              href="#home"
              aria-label="Instagram"
              className="flex h-7 w-7 items-center justify-center rounded-full bg-[#111111] text-white md:h-[1.8vw] md:w-[1.8vw]"
            >
              <svg className="h-3.5 w-3.5 md:h-[0.95vw] md:w-[0.95vw]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
            </a>

            <a
              href="#home"
              aria-label="Pinterest"
              className="flex h-7 w-7 items-center justify-center rounded-full bg-[#111111] text-white md:h-[1.8vw] md:w-[1.8vw]"
            >
              <svg className="h-3.5 w-3.5 md:h-[0.95vw] md:w-[0.95vw]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12.2 3C7.4 3 4.8 6.3 4.8 9.2c0 1.7.7 3.2 2.1 3.8.2.1.4 0 .5-.3l.3-1.1c0-.2 0-.4-.1-.5-.4-.5-.7-1.1-.7-2 0-2.5 1.9-4.7 4.9-4.7 2.7 0 4.2 1.6 4.2 3.8 0 2.9-1.3 5.3-3.2 5.3-1.1 0-1.9-.9-1.6-2 .3-1.3.9-2.7.9-3.6 0-.8-.4-1.5-1.4-1.5-1.1 0-2 1.1-2 2.6 0 1 .3 1.6.3 1.6l-1.3 5.4c-.3 1.4-.1 3.1 0 3.3 0 .1.2.1.3 0 .1-.2 1.6-2 2.1-3.8l.7-2.6c.4.7 1.4 1.3 2.5 1.3 3.3 0 5.6-3 5.6-7.1C19.2 5.7 16.4 3 12.2 3z" />
              </svg>
            </a>
          </div>

          <div className="flex items-center gap-8 md:gap-[6vw]">
            <p>Made By Techsphere</p>
            <a href="#home" className="flex items-center gap-1.5 md:gap-[0.45vw]">
              <svg className="h-3.5 w-3.5 md:h-[0.95vw] md:w-[0.95vw]" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                <path d="M8 13V3M3.5 7.5L8 3l4.5 4.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span>Go To Top</span>
            </a>
          </div>
        </div>
      </footer>

    </main>
  );
}
