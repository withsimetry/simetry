"use client";

import {
  CircleAlertIcon,
  HeartHandshakeIcon,
  InfoIcon,
  RefreshCwIcon,
  SparklesIcon,
} from "lucide-react";
import { useEffect, useState } from "react";
import {
  Alert,
  AlertAction,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import {
  Progress,
  ProgressLabel,
  ProgressValue,
} from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { Spinner } from "@/components/ui/spinner";
import { toast } from "@/components/ui/toast";
import { Block, BlockGrid, Caption, Row, Section } from "./kit";

const steps = [
  "Add a photo",
  "Pick three interests",
  "Write an opening line",
  "Verify your campus email",
] as const;

function ProfileProgress() {
  const [done, setDone] = useState(1);
  const value = Math.round((done / steps.length) * 100);
  return (
    <div className="flex flex-col gap-4">
      <Progress value={value}>
        <ProgressLabel>Profile complete</ProgressLabel>
        <ProgressValue />
      </Progress>
      <ol className="m-0 flex list-none flex-col gap-2 p-0 text-[15px]">
        {steps.map((step, index) => (
          <li
            key={step}
            className={`flex items-center gap-3 transition-colors duration-500 ${index < done ? "text-foreground" : "text-foreground-muted"}`}
          >
            <span
              className={`grid size-6 place-items-center rounded-full font-mono text-[12px] tracking-normal transition-[background-color,color,scale] duration-500 ease-[var(--ease-spring)] ${index < done ? "scale-100 bg-primary text-primary-foreground" : "scale-90 bg-muted"}`}
            >
              {index + 1}
            </span>
            {step}
          </li>
        ))}
      </ol>
      <Row>
        <Button
          size="sm"
          onClick={() => setDone((value) => Math.min(steps.length, value + 1))}
          disabled={done === steps.length}
        >
          Next step
        </Button>
        <Button size="sm" variant="ghost" onClick={() => setDone(0)}>
          Reset
        </Button>
      </Row>
    </div>
  );
}

function LoadingProfile() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    if (!loading) return;
    const timer = window.setTimeout(() => setLoading(false), 2200);
    return () => window.clearTimeout(timer);
  }, [loading]);
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-4 rounded-3xl bg-surface p-4 shadow-[inset_0_0_0_1px_rgb(var(--scrim-rgb)/8%)]">
        {loading ? (
          <>
            <Skeleton className="size-14 shrink-0 rounded-full" />
            <div className="flex flex-1 flex-col gap-2">
              <Skeleton className="h-4 w-1/3" />
              <Skeleton className="h-3.5 w-2/3" />
            </div>
          </>
        ) : (
          <div className="flex animate-in items-center gap-4 fade-in-0 slide-in-from-bottom-1 duration-500">
            <div className="grid size-14 shrink-0 place-items-center rounded-full bg-[linear-gradient(135deg,var(--color-accent-soft),var(--color-surface-muted))] text-lg text-accent-deep">
              NA
            </div>
            <div className="flex flex-col">
              <span className="text-lg">Nadia, 21</span>
              <span className="text-[15px] text-muted-foreground">
                Universitas Indonesia · Faculty of Law
              </span>
            </div>
          </div>
        )}
      </div>
      <div>
        <Button
          size="sm"
          variant="secondary"
          onClick={() => setLoading(true)}
          disabled={loading}
        >
          {loading ? (
            <Spinner data-icon="inline-start" />
          ) : (
            <RefreshCwIcon data-icon="inline-start" />
          )}
          {loading ? "Loading" : "Load again"}
        </Button>
      </div>
    </div>
  );
}

export function Feedback() {
  return (
    <Section
      id="feedback"
      index="05"
      title="Feedback"
      description="Tell people what happened, gently, in the same voice as the site."
    >
      <BlockGrid>
        <Block
          title="Alert"
          when="Inline messages that stay until read. Soft blue for good news."
        >
          <Alert>
            <InfoIcon />
            <AlertTitle>Sign-ups aren’t open yet</AlertTitle>
            <AlertDescription>
              We’re starting with 36 campuses in four countries. Read the launch
              updates to know when yours opens.
            </AlertDescription>
          </Alert>
          <Alert variant="rose">
            <SparklesIcon />
            <AlertTitle>Your campus is on the shortlist</AlertTitle>
            <AlertDescription>
              Universitas Indonesia is part of the first rollout.
            </AlertDescription>
            <AlertAction>
              <Button size="xs" variant="secondary">
                View
              </Button>
            </AlertAction>
          </Alert>
          <Alert variant="destructive">
            <CircleAlertIcon />
            <AlertTitle>That code didn’t work</AlertTitle>
            <AlertDescription>
              Codes expire after 30 minutes. Request a new one and try again.
            </AlertDescription>
          </Alert>
        </Block>

        <Block
          title="Toast"
          when="Brief, timed news that doesn’t interrupt — styled like the site’s notifications."
        >
          <Row>
            <Button
              onClick={() =>
                toast.add({
                  title: "You and Jamie matched",
                  description: "You both like live music.",
                  type: "match",
                })
              }
            >
              New match
            </Button>
            <Button
              variant="secondary"
              onClick={() => {
                const id = toast.add({
                  title: "Sending your hello…",
                  type: "loading",
                  timeout: 0,
                });
                window.setTimeout(() => {
                  toast.update(id, {
                    title: "Hello sent",
                    description:
                      "Alex will see it next time they open Simetry.",
                    type: "success",
                    timeout: 4000,
                  });
                }, 1600);
              }}
            >
              Send a hello
            </Button>
            <Button
              variant="outline"
              onClick={() =>
                toast.add({
                  title: "Couldn’t save your idea",
                  description: "Check your connection and try again.",
                  type: "error",
                })
              }
            >
              Fail to save
            </Button>
          </Row>
          <p className="text-[13px] text-muted-foreground">
            Toasts stack like the notification pile on the landing page. Hover
            the stack to fan it out; swipe to dismiss.
          </p>
        </Block>

        <Block
          title="Progress"
          when="Known progress. The bar eases forward with a soft sheen."
        >
          <ProfileProgress />
        </Block>

        <Block
          title="Skeleton & spinner"
          when="Skeletons hold layout while content loads; spinners sit inside actions."
        >
          <LoadingProfile />
          <Caption>Spinner</Caption>
          <Row>
            <Spinner />
            <Spinner className="size-6" />
            <Spinner className="size-8 text-primary" />
          </Row>
        </Block>

        <Block
          title="Empty"
          when="Nothing to show yet — say why and offer one next step."
          wide
        >
          <Empty>
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <HeartHandshakeIcon />
              </EmptyMedia>
              <EmptyTitle>No matches on your campus yet</EmptyTitle>
              <EmptyDescription>
                Add two more interests so people who share them can find you
                first.
              </EmptyDescription>
            </EmptyHeader>
            <EmptyContent>
              <Button size="sm">Add interests</Button>
            </EmptyContent>
          </Empty>
        </Block>
      </BlockGrid>
    </Section>
  );
}
