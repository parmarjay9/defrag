// One full-screen card in the Today feed. It has two faces:
//   1. Quiz: the question and four options. The explanation stays hidden, so nothing gives it away.
//   2. Answer: after any pick, right or wrong, it shows the answer and the full card.
// The pick is saved straight away (it is the spaced repetition rating), so closing the site in
// the middle of a card is safe: it reopens on the answer face.

import { useEffect, useRef, useState } from "react";
import { ArrowUp, Check, Maximize2, X } from "lucide-react";
import type { Card, CardProgress, Rating } from "@/types";
import { Button } from "@/components/ui/button";
import { Drawer, DrawerContent, DrawerDescription, DrawerHeader, DrawerTitle } from "@/components/ui/drawer";
import { backLabel } from "@/lib/library";
import { correctAnswer, isCorrect, optionOrder } from "@/lib/quiz";
import { cn } from "@/lib/utils";
import { CardIllustration, DifficultyBadge, KeyPoints, TopicChip, VideoLink } from "./CardParts";

// How long the marked options stay up before the card flips to its answer face
const REVEAL_DELAY = 750;
const LETTERS = ["A", "B", "C", "D"];

interface Props {
  card: Card;
  index: number;
  total: number;
  rating?: Rating; // set once answered today
  choice?: number; // which option was picked (0 = right). Missing in saves from before quizzes
  progress?: CardProgress;
  today: string;
  onAnswer: (choice: number) => void;
  onNext: () => void;
}

export default function CardView({ card, index, total, rating, choice, progress, today, onAnswer, onNext }: Props) {
  // True for a moment after picking: the options show right/wrong before the card flips
  const [marking, setMarking] = useState(false);
  const timer = useRef(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const pick = (option: number) => {
    if (rating) return;
    setMarking(true);
    onAnswer(option);
    timer.current = window.setTimeout(() => setMarking(false), REVEAL_DELAY);
  };

  const showQuiz = !rating || marking;

  return (
    // Top padding clears the floating greeting + progress bar. No bottom safe area here:
    // the tab bar below the feed already handles the home indicator.
    <div className="flex min-h-0 flex-1 flex-col px-5 pt-[calc(env(safe-area-inset-top,0px)+54px)] pb-3">
      <div className="flex items-center gap-2">
        <TopicChip card={card} />
        <DifficultyBadge level={card.difficulty} />
        <span className="ml-auto text-[13px] text-muted-foreground tabular-nums">
          {index + 1} / {total}
        </span>
      </div>

      {showQuiz ? (
        <Quiz card={card} choice={marking ? choice : undefined} onPick={pick} />
      ) : (
        <Answer card={card} rating={rating!} choice={choice} progress={progress} today={today} last={index === total - 1} onNext={onNext} />
      )}
    </div>
  );
}

function Quiz({ card, choice, onPick }: { card: Card; choice?: number; onPick: (option: number) => void }) {
  const order = optionOrder(card.id); // same shuffle every time for this card
  const marked = choice !== undefined;
  return (
    <>
      {/* The question sits in the free space; the options sit low, where a thumb reaches */}
      <div className="flex min-h-0 flex-1 flex-col justify-center py-3">
        <p className="text-[14px] font-medium text-muted-foreground">{card.title}</p>
        <h2 className="mt-1.5 text-[22px] leading-snug font-semibold tracking-[-0.01em] text-balance">{card.quiz.question}</h2>
      </div>
      <div className="space-y-2" role="group" aria-label="Answers">
        {order.map((option, slot) => {
          const right = isCorrect(option);
          const picked = option === choice;
          return (
            <button
              key={option}
              type="button"
              onClick={() => onPick(option)}
              disabled={marked}
              className={cn(
                "flex min-h-12 w-full items-center gap-3 rounded-2xl border bg-card px-3.5 py-2.5 text-left text-[15px] leading-snug",
                "transition-[transform,background-color,border-color,opacity] duration-200 ease-(--ease-out) active:scale-[0.98]",
                marked && right && "border-primary bg-primary/15",
                marked && picked && !right && "border-destructive bg-destructive/10",
                marked && !right && !picked && "opacity-40",
              )}
            >
              <span
                className={cn(
                  "grid size-7 shrink-0 place-items-center rounded-full border text-[12px] font-semibold text-muted-foreground transition-colors duration-200",
                  marked && right && "border-primary bg-primary text-primary-foreground",
                  marked && picked && !right && "border-destructive bg-destructive text-white",
                )}
              >
                {marked && right ? (
                  <Check className="size-4" strokeWidth={3} />
                ) : marked && picked ? (
                  <X className="size-4" strokeWidth={3} />
                ) : (
                  LETTERS[slot]
                )}
              </span>
              <span className="flex-1">{card.quiz.options[option]}</span>
            </button>
          );
        })}
      </div>
    </>
  );
}

function ZoomableIllustration({ card }: { card: Card }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`Enlarge the ${card.title} diagram`}
        className="relative mt-2 flex max-h-[240px] min-h-[64px] flex-1 basis-0 transition-transform duration-150 ease-(--ease-out) active:scale-[0.98]"
      >
        <CardIllustration card={card} className="h-full w-full" />
        <Maximize2 className="absolute right-2 bottom-2 size-3.5 text-muted-foreground" aria-hidden />
      </button>
      <Drawer open={open} onOpenChange={setOpen} showSwipeHandle>
        <DrawerContent>
          <DrawerHeader className="px-5 pt-3 text-left">
            <DrawerTitle className="text-xl font-bold">{card.title}</DrawerTitle>
            <DrawerDescription className="sr-only">Diagram for {card.title}</DrawerDescription>
          </DrawerHeader>
          <div className="px-4 pt-2 pb-[calc(env(safe-area-inset-bottom,0px)+24px)]">
            <CardIllustration card={card} className="aspect-[16/9]" />
          </div>
        </DrawerContent>
      </Drawer>
    </>
  );
}

function Answer({
  card,
  rating,
  choice,
  progress,
  today,
  last,
  onNext,
}: {
  card: Card;
  rating: Rating;
  choice?: number;
  progress?: CardProgress;
  today: string;
  last: boolean;
  onNext: () => void;
}) {
  const right = rating === "got";
  return (
    // animate-in comes from tw-animate-css: a short fade + rise as the answer face appears
    <div className="flex min-h-0 flex-1 animate-in flex-col duration-300 ease-(--ease-out) fade-in-0 slide-in-from-bottom-2">
      <div
        className={cn(
          "mt-2.5 rounded-2xl border px-3.5 py-2.5",
          right ? "border-primary/40 bg-primary/10" : "border-destructive/40 bg-destructive/10",
        )}
      >
        <div className="flex items-center gap-1.5 text-[13px] font-semibold">
          {right ? <Check className="size-4 text-primary" strokeWidth={3} /> : <X className="size-4 text-destructive" strokeWidth={3} />}
          <span className={right ? "text-primary" : "text-destructive"}>{right ? "Correct" : "Not quite"}</span>
          <span className="ml-auto font-normal text-muted-foreground">{backLabel(progress, today)}</span>
        </div>
        {!right && choice !== undefined && (
          <p className="mt-1 truncate text-[13px] text-muted-foreground line-through">{card.quiz.options[choice]}</p>
        )}
        <p className="mt-0.5 text-[15px] leading-snug font-medium">{correctAnswer(card)}</p>
      </div>

      <h2 className="mt-3 text-xl leading-tight font-bold tracking-[-0.02em] text-balance">{card.title}</h2>

      {/* flex-1 + basis-0 + min-h lets the picture shrink on short phones instead of pushing the
          rest off screen. When it gets small, tapping it opens it full width. */}
      <ZoomableIllustration card={card} />

      <p className="mt-2 text-[14px] leading-snug text-foreground/85">{card.summary}</p>

      <div className="mt-2">
        <KeyPoints card={card} />
      </div>

      <div className="mt-auto flex items-center justify-between gap-3 pt-2.5">
        <VideoLink card={card} />
        <Button onClick={onNext} className="h-10 rounded-full px-4 text-[14px] font-semibold active:scale-[0.97]">
          {last ? "Finish" : "Next"} <ArrowUp className="size-4" strokeWidth={2.5} />
        </Button>
      </div>
    </div>
  );
}
