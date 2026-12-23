"use client";

import { ArrowRightIcon, MapPinIcon, XIcon } from "lucide-react";
import { useState } from "react";
import { Badge, BadgeDot } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldTitle,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Spinner } from "@/components/ui/spinner";
import { Switch } from "@/components/ui/switch";
import { toast } from "@/components/ui/toast";
import { InterestChips, LikeToggle } from "./actions";
import { CampusCode } from "./inputs";
import { Block, BlockGrid, DoDont, Section } from "./kit";

/** A profile, built like the landing page's date-idea cards. */
function ProfileCard() {
  return (
    <article className="group relative isolate flex aspect-[4/5] w-full max-w-sm flex-col justify-end overflow-hidden rounded-[32px] bg-surface-dark text-foreground-on-dark shadow-[var(--glass-shadow),0_32px_64px_-32px_rgb(var(--shadow-rgb)/45%)]">
      {/* biome-ignore lint/performance/noImgElement: A static demo photo from /public. */}
      <img
        src="/good-times/loader-1.webp"
        alt="Nadia writing in a notebook at a café"
        className="absolute inset-0 -z-2 size-full object-cover transition-[scale] duration-[1200ms] ease-[var(--ease-roll)] group-hover:scale-105"
      />
      <div className="absolute inset-0 -z-1 bg-[linear-gradient(transparent_35%,rgb(var(--shadow-rgb)/78%))]" />
      <div className="absolute top-5 left-5 flex gap-2">
        <Badge variant="glass">
          <BadgeDot className="text-accent" />
          On campus today
        </Badge>
      </div>
      <div className="flex flex-col gap-4 p-6">
        <div className="flex flex-col gap-1">
          <h3 className="text-[32px] leading-[1.12] tracking-[-0.03em]">
            Nadia, 21
          </h3>
          <span className="flex items-center gap-1.5 text-[15px] text-foreground-on-dark/80">
            <MapPinIcon className="size-4" />
            Universitas Indonesia · Law
          </span>
        </div>
        <div className="flex flex-wrap gap-2">
          <Badge variant="rose">2 interests in common</Badge>
          <Badge variant="glass">Library regular</Badge>
        </div>
        <div className="flex items-center gap-3">
          <Button
            variant="secondary"
            size="icon"
            aria-label="Pass"
            className="rounded-full [&_svg]:transition-[rotate] hover:[&_svg]:rotate-90"
          >
            <XIcon />
          </Button>
          <LikeToggle />
          <Button className="min-w-0 flex-1 rounded-full px-5">
            Say hello
            <ArrowRightIcon data-icon="inline-end" />
          </Button>
        </div>
      </div>
    </article>
  );
}

/** Campus sign-up, end to end. */
function SignUp() {
  const [stage, setStage] = useState<"idle" | "sending" | "done">("idle");
  const [agreed, setAgreed] = useState(false);
  return (
    <Card className="w-full max-w-lg">
      <CardHeader>
        <CardTitle>Join Simetry on campus</CardTitle>
        <CardDescription>
          Three short steps. Your campus email stays private.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-6">
        <Progress
          value={stage === "done" ? 100 : agreed ? 66 : 33}
          aria-label="Sign-up progress"
        />
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="signup-email">Campus email</FieldLabel>
            <Input id="signup-email" type="email" placeholder="you@ui.ac.id" />
          </Field>
          <CampusCode compact />
          <Field>
            <FieldTitle>Interests</FieldTitle>
            <InterestChips defaultValue={["music"]} />
          </Field>
          <Field orientation="horizontal">
            <FieldContent>
              <FieldLabel htmlFor="signup-alerts">
                Tell me when my campus opens
              </FieldLabel>
              <FieldDescription>One email. No newsletters.</FieldDescription>
            </FieldContent>
            <Switch id="signup-alerts" defaultChecked />
          </Field>
          <Field orientation="horizontal">
            <Checkbox
              id="signup-terms"
              checked={agreed}
              onCheckedChange={(checked) => setAgreed(checked)}
            />
            <FieldLabel htmlFor="signup-terms">
              I’ve read the community guide
            </FieldLabel>
          </Field>
        </FieldGroup>
      </CardContent>
      <CardFooter className="justify-between">
        <span className="text-sm text-muted-foreground">
          {stage === "done" ? "You’re on the list" : "Step 2 of 3"}
        </span>
        <Button
          disabled={!agreed || stage === "sending"}
          onClick={() => {
            setStage("sending");
            window.setTimeout(() => {
              setStage("done");
              toast.add({
                title: "You’re on the list",
                description:
                  "We’ll email you when Universitas Indonesia opens.",
                type: "match",
              });
            }, 1400);
          }}
        >
          {stage === "sending" && (
            <Spinner data-icon="inline-start" className="text-current" />
          )}
          {stage === "sending"
            ? "Joining"
            : stage === "done"
              ? "Joined"
              : "Join the waitlist"}
        </Button>
      </CardFooter>
    </Card>
  );
}

export function Recipes() {
  return (
    <Section
      id="recipes"
      index="07"
      title="Rules & recipes"
      description="The few rules that keep it feeling like Simetry, and two screens built only from the kit."
    >
      <Block title="Do and don’t" when="The rules that are easiest to break.">
        <div className="flex flex-col gap-8">
          <DoDont
            rule="One blue action per group. Everything else goes glass."
            good={
              <>
                <Button>See how it works</Button>
                <Button variant="secondary">Release status</Button>
              </>
            }
            bad={
              <>
                <Button>See how it works</Button>
                <Button>Release status</Button>
              </>
            }
          />
          <DoDont
            rule="Soft blue is for words and moments, not for actions."
            good={
              <p className="text-2xl tracking-[-0.02em]">
                You met at <span className="text-accent">the library</span>
              </p>
            }
            bad={
              <Button className="bg-accent hover:bg-accent">
                Find matches
              </Button>
            }
          />
          <DoDont
            rule="Round and soft. Keep corners at the token sizes, never sharp."
            good={<Badge variant="rose">2 interests in common</Badge>}
            bad={
              <Badge variant="rose" className="rounded-none">
                2 interests in common
              </Badge>
            }
          />
        </div>
      </Block>

      <BlockGrid>
        <Block
          title="Recipe · Profile card"
          when="Photo, a blue highlight, and three ways to respond."
        >
          <div className="flex justify-center">
            <ProfileCard />
          </div>
        </Block>
        <Block
          title="Recipe · Campus sign-up"
          when="A real form: field, code, chips, switch, consent."
        >
          <div className="flex justify-center">
            <SignUp />
          </div>
        </Block>
      </BlockGrid>
    </Section>
  );
}
