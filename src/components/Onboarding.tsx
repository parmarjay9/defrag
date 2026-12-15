// First launch: welcome, your name, your topics, cards per day. Four steps, one screen each.
// Steps slide sideways with motion's AnimatePresence. Going back slides the other way,
// which is why the direction (+1 / -1) is passed to the variants as `custom`.

import { useState, type FormEvent, type ReactNode } from "react";
import { AnimatePresence, MotionConfig, motion, type Variants } from "motion/react";
import { ArrowRight, ChevronLeft, Layers, Repeat, Sprout } from "lucide-react";
import type { Settings, TopicId } from "@/types";
import { TOPICS } from "@/data/content";
import type { OnboardingAnswers } from "@/hooks/useAppState";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import TopicPicker from "./TopicPicker";
import DailyLimitPicker from "./DailyLimitPicker";

interface Props {
  initial?: Partial<Settings> | null; // older saved settings, used to prefill
  onDone: (answers: OnboardingAnswers) => void;
}

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

const slide: Variants = {
  enter: (dir: number) => ({ x: dir * 32, opacity: 0 }),
  center: { x: 0, opacity: 1, transition: { duration: 0.24, ease: EASE_OUT } },
  // exits are quicker than enters, so the next screen arrives sooner
  exit: (dir: number) => ({ x: dir * -32, opacity: 0, transition: { duration: 0.14, ease: EASE_OUT } }),
};

export default function Onboarding({ initial, onDone }: Props) {
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [name, setName] = useState(initial?.name ?? "");
  // Starts empty so you actively choose (or tap "Select all")
  const [topics, setTopics] = useState<TopicId[]>(initial?.topics ?? []);
  const [limit, setLimit] = useState(initial?.dailyLimit ?? 7);

  const firstName = name.trim();
  const go = (next: number) => {
    setDir(next > step ? 1 : -1);
    setStep(next);
  };

  const submitName = (e: FormEvent) => {
    e.preventDefault(); // the keyboard's "Next" key submits the form
    if (firstName) go(2);
  };

  return (
    // reducedMotion="user": if the phone asks for reduced motion, motion skips movement and keeps fades
    <MotionConfig reducedMotion="user">
      <div className="mx-auto flex h-dvh max-w-md flex-col overflow-hidden px-5 pt-[calc(env(safe-area-inset-top,0px)+12px)] pb-[calc(env(safe-area-inset-bottom,0px)+20px)]">
        {step > 0 && (
          <header className="flex h-11 shrink-0 items-center gap-3">
            <Button variant="ghost" size="icon-lg" className="-ml-2 size-11" aria-label="Back" onClick={() => go(step - 1)}>
              <ChevronLeft className="size-6" />
            </Button>
            <StepDots current={step} total={3} />
            <span className="size-11" aria-hidden />
          </header>
        )}

        <AnimatePresence mode="wait" custom={dir} initial={false}>
          <motion.div
            key={step}
            custom={dir}
            variants={slide}
            initial="enter"
            animate="center"
            exit="exit"
            className="flex min-h-0 flex-1 flex-col"
          >
            {step === 0 && <Welcome onNext={() => go(1)} />}

            {step === 1 && (
              <form onSubmit={submitName} className="flex flex-1 flex-col pt-6">
                <StepTitle title="What should we call you?" subtitle="Your first name is perfect." />
                <Label htmlFor="name" className="sr-only">
                  Your name
                </Label>
                <Input
                  id="name"
                  autoFocus
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  maxLength={30}
                  autoComplete="given-name"
                  autoCapitalize="words"
                  enterKeyHint="next"
                  placeholder="Your name"
                  className="mt-8 h-14 rounded-xl px-4 text-lg md:text-lg"
                />
                {/* Right under the input, not pinned to the bottom: on iPhone the keyboard would cover it */}
                <Button type="submit" disabled={!firstName} className="mt-4 h-12 w-full rounded-xl text-base">
                  Continue
                </Button>
              </form>
            )}

            {step === 2 && (
              <div className="flex min-h-0 flex-1 flex-col pt-6">
                <StepTitle
                  title={`Nice to meet you, ${firstName}.`}
                  subtitle="Which topics do you want to revise?"
                />
                <TopicPicker value={topics} onChange={setTopics} className="-mx-3 mt-5 min-h-0 flex-1 overflow-x-hidden overflow-y-auto overscroll-contain px-3 pb-2" />
                <Footer>
                  <Button disabled={topics.length === 0} onClick={() => go(3)} className="h-12 w-full rounded-xl text-base">
                    {topics.length === 0 ? "Pick at least one topic" : "Continue"}
                  </Button>
                </Footer>
              </div>
            )}

            {step === 3 && (
              <div className="flex min-h-0 flex-1 flex-col pt-6">
                <StepTitle title={`How many cards a day, ${firstName}?`} subtitle="You can change this any time." />
                {/* Scrolls on very short screens so the Start button below never gets pushed off */}
                <div className="-mx-3 min-h-0 flex-1 overflow-x-hidden overflow-y-auto overscroll-contain px-3">
                  <DailyLimitPicker value={limit} onChange={setLimit} className="mt-6" />
                  <div className="mt-6 flex gap-3 rounded-2xl border bg-card p-4">
                    <Sprout className="mt-0.5 size-5 shrink-0 text-primary" />
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      <span className="font-medium text-foreground">Week 1 is the basics of every topic.</span> Core
                      cards join in week 2, advanced in week 3. Miss a quiz and it's back tomorrow.
                    </p>
                  </div>
                </div>
                <Footer>
                  <Button
                    onClick={() => onDone({ name: firstName, topics, dailyLimit: limit })}
                    className="h-12 w-full rounded-xl text-base"
                  >
                    Start learning <ArrowRight data-icon="inline-end" />
                  </Button>
                </Footer>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}

function Welcome({ onNext }: { onNext: () => void }) {
  const features = [
    { icon: Layers, text: "A short daily feed of quiz cards, then you're done" },
    { icon: Repeat, text: "Spaced repetition brings back what you're about to forget" },
    { icon: Sprout, text: "Starts with the basics of every topic, gets harder as you go" },
  ];
  return (
    <div className="flex flex-1 flex-col">
      <div className="flex flex-1 flex-col justify-center">
        <CardStack />
        <h1 className="mt-8 text-5xl font-bold tracking-[-0.03em]">
          defrag<span className="text-primary">.</span>
        </h1>
        <p className="mt-3 max-w-[30ch] text-lg leading-snug text-muted-foreground">
          CS concepts in 5 minutes a day. Answer, swipe, remember it for good.
        </p>
        <ul className="mt-8 space-y-4">
          {features.map(({ icon: Icon, text }) => (
            <li key={text} className="flex items-start gap-3 text-[15px] leading-snug">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/12 text-primary">
                <Icon className="size-4" />
              </span>
              <span className="pt-1.5">{text}</span>
            </li>
          ))}
        </ul>
      </div>
      <Footer>
        <Button onClick={onNext} className="h-12 w-full rounded-xl text-base">
          Get started <ArrowRight data-icon="inline-end" />
        </Button>
      </Footer>
    </div>
  );
}

// Three fanned cards in topic colors. Seen once, on first launch, so a little delight is fine here.
function CardStack() {
  const cards = [
    { color: TOPICS[2].color, rotate: -10, x: 0 },
    { color: TOPICS[1].color, rotate: -2, x: 14 },
    { color: TOPICS[0].color, rotate: 7, x: 28 },
  ];
  return (
    <div className="relative h-20 w-24" aria-hidden>
      {cards.map((c, i) => (
        <motion.div
          key={i}
          className="absolute top-0 left-0 h-20 w-14 rounded-xl border-2 bg-card"
          style={{ borderColor: c.color, left: c.x }}
          initial={{ opacity: 0, y: 12, rotate: 0 }}
          animate={{ opacity: 1, y: 0, rotate: c.rotate }}
          transition={{ duration: 0.5, delay: 0.08 + i * 0.07, ease: EASE_OUT }}
        >
          <div className="mx-2 mt-3 h-1.5 rounded-full" style={{ background: c.color }} />
          <div className="mx-2 mt-1.5 h-1 w-6 rounded-full bg-muted-foreground/40" />
        </motion.div>
      ))}
    </div>
  );
}

function StepTitle({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="shrink-0">
      <h1 className="text-[28px] leading-tight font-semibold tracking-[-0.02em] break-words">{title}</h1>
      <p className="mt-2 text-[15px] text-muted-foreground">{subtitle}</p>
    </div>
  );
}

function StepDots({ current, total }: { current: number; total: number }) {
  return (
    <div className="flex flex-1 justify-center gap-1.5" aria-label={`Step ${current} of ${total}`}>
      {Array.from({ length: total }, (_, i) => (
        <span
          key={i}
          className="h-1.5 rounded-full transition-[width,background-color] duration-200 ease-(--ease-out)"
          style={{
            width: i + 1 === current ? 20 : 6,
            background: i + 1 <= current ? "var(--primary)" : "var(--input)",
          }}
        />
      ))}
    </div>
  );
}

// Primary action pinned to the bottom of the screen, where the thumb is
function Footer({ children }: { children: ReactNode }) {
  return <div className="mt-auto shrink-0 pt-4">{children}</div>;
}
