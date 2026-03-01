import SplitText from "@/components/SplitText";
import { LayoutDecoration } from "./_components/layout-decoration";
import ClickSpark from "@/components/ClickSpark";
import TextType from "@/components/TextType";
import { MainContent } from "./_components/main-content";

export default function Home() {

  return (
    <div className="h-[calc(100vh-var(--header-height))] text-white">
      <LayoutDecoration />
      <main className="mx-auto flex min-h-[calc(100vh-var(--header-height))] w-full max-w-6xl items-center justify-center border-x-black bg-white opacity-[99.99%] xl:border-x dark:border-x-white dark:bg-neutral-950">
        <MainContent>
          <ClickSpark
            sparkColor="#ffffff"
            sparkSize={10}
            sparkRadius={15}
            sparkCount={8}
            duration={450}
            easing="ease-out"
            extraScale={1}
          >
            <div className="flex h-full min-h-[calc(100vh-var(--header-height))] w-full flex-col items-center justify-center gap-2 pb-10">
              <TextType
                text={["Welcome 👋🏻"]}
                className="font-sans text-sm font-semibold text-black sm:text-xl dark:text-white"
                typingSpeed={75}
                pauseDuration={1500}
                showCursor
                cursorCharacter="_"
                // texts={[
                //   "Welcome to React Bits! Good to see you!",
                //   "Build some amazing experiences!",
                // ]}
                deletingSpeed={50}
                // variableSpeedEnabled={false}
                // variableSpeedMin={60}
                // variableSpeedMax={120}
                cursorBlinkDuration={0.5}
              />
              <SplitText
                text="This area is under construction... 🚧🏗️👷🏻‍♂️"
                className="px-1 text-center text-sm font-semibold text-black sm:text-xl dark:text-white"
                delay={50}
                duration={1.25}
                ease="power3.out"
                splitType="chars"
                from={{ opacity: 0, y: 40 }}
                to={{ opacity: 1, y: 0 }}
                threshold={0.1}
                rootMargin="-100px"
                textAlign="center"
              />
            </div>
          </ClickSpark>
        </MainContent>
          <footer className="absolute bottom-1 text-xs font-semibold text-black dark:text-white">
            <span>Copyright © 2026 ∙ Naufal Nasrullah</span>
          </footer>
      </main>
    </div>
  );
}
