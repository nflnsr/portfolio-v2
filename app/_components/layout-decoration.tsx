import Galaxy from "@/components/Galaxy";
import GradientBlinds from "@/components/GradientBlinds";
import LiquidEther from "@/components/LiquidEther";
import Prism from "@/components/Prism";
import Squares from "@/components/Squares";

export function LayoutDecoration() {
  const slogan = [
    {
      slogan1: "Elegant",
      slogan2: "Modern",
      slogan3: "Minimalist",
    },
    {
      slogan1: "Elegant",
      slogan2: "Modern",
      slogan3: "Minimalist",
    },
    {
      slogan1: "Elegant",
      slogan2: "Modern",
      slogan3: "Minimalist",
    },
  ];

  const slogan2 = [
    {
      slogan1: "Blockchain",
      slogan2: "Future!",
      slogan3: "Sponsor",
    },
    {
      slogan1: "Blockchain",
      slogan2: "Future!",
      slogan3: "Sponsor",
    },
    {
      slogan1: "Blockchain",
      slogan2: "Future!",
      slogan3: "Sponsor",
    },
  ];
  return (
    <div className="sticky top-18">
      <div className="absolute min-h-[calc(100vh-var(--header-height))] w-full dark:bg-black">
        <div className="relative h-[calc(100vh-var(--header-height))] w-full">
          <div className="absolute right-0 z-10 float-end flex max-h-[calc(100vh-var(--header-height))] flex-col gap-5 overflow-hidden bg-black dark:bg-white">
            <ul
              aria-hidden
              className="flex animate-infinite-scroll cursor-default gap-5 text-center text-white select-none [writing-mode:vertical-rl]"
            >
              {[...slogan2, ...slogan2].map((item, i) => (
                <li
                  key={i}
                  className="flex gap-5 text-lg font-bold whitespace-nowrap text-white dark:text-black"
                >
                  <p>{item.slogan1}</p>
                  <p>{item.slogan2}</p>
                  <p>{item.slogan3}</p>
                </li>
              ))}
            </ul>
            <ul
              aria-hidden
              className="flex animate-infinite-scroll cursor-default gap-5 text-center text-white select-none [writing-mode:vertical-rl]"
            >
              {[...slogan2, ...slogan2].map((item, i) => (
                <li
                  key={i}
                  className="flex gap-5 text-lg font-bold whitespace-nowrap text-white dark:text-black"
                >
                  <p>{item.slogan1}</p>
                  <p>{item.slogan2}</p>
                  <p>{item.slogan3}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="pointer-events-none absolute left-0 z-10 float-start flex max-h-[calc(100vh-var(--header-height))] rotate-180 cursor-default flex-col gap-5 overflow-hidden bg-black dark:bg-white">
            <ul className="flex animate-infinite-scroll cursor-default gap-5 text-center text-white select-none [writing-mode:vertical-rl]">
              {[...slogan, ...slogan].map((item, i) => (
                <li
                  key={i}
                  className="flex gap-5 text-lg font-bold text-white dark:text-black"
                >
                  <p>{item.slogan1}</p>
                  <p>{item.slogan2}</p>
                  <p>{item.slogan3}</p>
                </li>
              ))}
            </ul>
            <ul className="flex animate-infinite-scroll cursor-default gap-5 text-center text-white select-none [writing-mode:vertical-rl] hover:animate-none">
              {[...slogan, ...slogan].map((item, i) => (
                <li
                  key={i}
                  className="flex gap-5 text-lg font-bold text-white dark:text-black"
                >
                  <p>{item.slogan1}</p>
                  <p>{item.slogan2}</p>
                  <p>{item.slogan3}</p>
                </li>
              ))}
            </ul>
          </div>

          <Squares
            speed={0.5}
            squareSize={40}
            direction="diagonal"
            darkBorderColor="#ffffff"
            darkHoverFillColor="#eefbfa"
            borderColor="#000000"
            hoverFillColor="#000000"
          />
        </div>

        {/* <div className="sticky top-0 left-24 float-start h-screen w-px bg-black" />
        <div className="sticky top-0 right-24 float-end h-screen w-px bg-black" /> */}
      </div>
    </div>
  );
}
