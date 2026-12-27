"use client";

import { REGEXP_ONLY_DIGITS } from "input-otp";
import { useId, useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
  FieldTitle,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import {
  Block,
  BlockGrid,
  Caption,
  previewState,
  Section,
  StateMatrix,
} from "./kit";

export const lookingFor = [
  ["coffee", "Coffee after class", "A low-key first hello between lectures."],
  ["study", "A study buddy", "Someone to share a library table with."],
  [
    "open",
    "See where it goes",
    "Start with a shared interest and decide later.",
  ],
] as const;

function Bio() {
  const [value, setValue] = useState("");
  const limit = 140;
  return (
    <Field data-invalid={value.length > limit || undefined}>
      <FieldLabel htmlFor="bio">Your opening line</FieldLabel>
      <Textarea
        id="bio"
        placeholder="I’m the one always at the café near the law faculty…"
        value={value}
        onChange={(event) => setValue(event.target.value)}
        aria-invalid={value.length > limit || undefined}
      />
      <FieldDescription className="flex justify-between gap-4">
        <span>Shows on your profile under your name.</span>
        <span
          className={`font-mono text-xs tabular-nums tracking-normal transition-colors duration-300 ${value.length > limit ? "text-destructive" : ""}`}
        >
          {value.length}/{limit}
        </span>
      </FieldDescription>
    </Field>
  );
}

export function AgeAndDistance() {
  const [age, setAge] = useState<number[]>([19, 24]);
  const [distance, setDistance] = useState<number[]>([2]);
  return (
    <FieldGroup>
      <Field>
        <FieldTitle className="flex w-full justify-between">
          Age range
          <span className="font-mono text-sm tabular-nums tracking-normal text-accent">
            {age[0]}–{age[1]}
          </span>
        </FieldTitle>
        <Slider
          value={age}
          onValueChange={(value) => setAge(value as number[])}
          min={18}
          max={30}
          aria-label="Age range"
        />
      </Field>
      <Field>
        <FieldTitle className="flex w-full justify-between">
          Distance on campus
          <span className="font-mono text-sm tabular-nums tracking-normal text-accent">
            {distance[0]} km
          </span>
        </FieldTitle>
        <Slider
          value={distance}
          onValueChange={(value) =>
            setDistance(Array.isArray(value) ? value : [value])
          }
          min={1}
          max={10}
          aria-label="Distance on campus"
        />
      </Field>
    </FieldGroup>
  );
}

export function CampusCode({ compact = false }: { compact?: boolean }) {
  const id = useId();
  const slot = compact
    ? "size-[clamp(1.75rem,8vw,2.5rem)] rounded-xl text-base sm:text-lg"
    : undefined;
  const group = compact ? "gap-1.5" : undefined;
  const [code, setCode] = useState("");
  const done = code.length === 6;
  return (
    <Field>
      <FieldLabel htmlFor={id}>Verify your campus email</FieldLabel>
      <InputOTP
        id={id}
        maxLength={6}
        pattern={REGEXP_ONLY_DIGITS}
        value={code}
        onChange={setCode}
      >
        <InputOTPGroup className={group}>
          <InputOTPSlot index={0} className={slot} />
          <InputOTPSlot index={1} className={slot} />
          <InputOTPSlot index={2} className={slot} />
        </InputOTPGroup>
        <InputOTPSeparator />
        <InputOTPGroup className={group}>
          <InputOTPSlot index={3} className={slot} />
          <InputOTPSlot index={4} className={slot} />
          <InputOTPSlot index={5} className={slot} />
        </InputOTPGroup>
      </InputOTP>
      <FieldDescription
        key={done ? "done" : "waiting"}
        className={
          done
            ? "animate-in text-accent-deep fade-in-0 slide-in-from-bottom-1 duration-500"
            : ""
        }
      >
        {done
          ? "Verified — welcome to campus."
          : "We sent a 6-digit code to your university inbox."}
      </FieldDescription>
    </Field>
  );
}

export function Inputs() {
  return (
    <Section
      id="inputs"
      index="03"
      title="Inputs"
      description="Soft white fields that glow blue when they have your attention."
    >
      <Block
        title="Input"
        when="Single-line text. Always inside a Field with a visible label."
      >
        <FieldGroup className="max-w-md">
          <Field>
            <FieldLabel htmlFor="email">Campus email</FieldLabel>
            <Input id="email" type="email" placeholder="you@ui.ac.id" />
            <FieldDescription>
              Only students with a university address can join.
            </FieldDescription>
          </Field>
          <Field data-invalid>
            <FieldLabel htmlFor="email-invalid">Campus email</FieldLabel>
            <Input
              id="email-invalid"
              type="email"
              defaultValue="alex@gmail.com"
              aria-invalid
            />
            <FieldError>
              Use your university address, like name@ugm.ac.id.
            </FieldError>
          </Field>
        </FieldGroup>
        <Caption>States</Caption>
        <StateMatrix
          rows={["input"] as const}
          states={["default", "hover", "focus", "disabled", "invalid"]}
          render={(_, state) => (
            <Input
              className="w-36"
              placeholder="Your name"
              aria-label={`Input ${state}`}
              aria-invalid={state === "invalid" || undefined}
              {...previewState(state)}
            />
          )}
        />
      </Block>

      <BlockGrid>
        <Block
          title="Textarea"
          when="Longer answers. The counter warms to red past the limit."
        >
          <Bio />
        </Block>

        <Block
          title="Input OTP"
          when="One-time codes, like verifying a campus inbox. Digits pop in."
        >
          <CampusCode />
        </Block>

        <Block
          title="Checkbox"
          when="Independent yes/no choices. The tick draws itself in."
        >
          <FieldSet>
            <FieldLegend variant="label">Show on my profile</FieldLegend>
            <FieldGroup data-slot="checkbox-group" className="gap-3">
              <Field orientation="horizontal">
                <Checkbox id="show-faculty" defaultChecked />
                <FieldLabel htmlFor="show-faculty">My faculty</FieldLabel>
              </Field>
              <Field orientation="horizontal">
                <Checkbox id="show-year" />
                <FieldLabel htmlFor="show-year">My year of study</FieldLabel>
              </Field>
              <Field orientation="horizontal" data-disabled>
                <Checkbox id="show-email" disabled />
                <FieldLabel htmlFor="show-email">My campus email</FieldLabel>
              </Field>
            </FieldGroup>
          </FieldSet>
          <Caption>States</Caption>
          <StateMatrix
            rows={["unchecked", "checked"] as const}
            states={[
              "default",
              "hover",
              "focus",
              "active",
              "disabled",
              "invalid",
            ]}
            render={(row, state) => (
              <Checkbox
                aria-label={`${row} ${state}`}
                defaultChecked={row === "checked"}
                aria-invalid={state === "invalid" || undefined}
                {...previewState(state)}
              />
            )}
          />
        </Block>

        <Block
          title="Radio group"
          when="Pick exactly one. As cards when each choice needs a line of context."
        >
          <FieldSet>
            <FieldLegend variant="label">What are you looking for?</FieldLegend>
            <RadioGroup defaultValue="coffee">
              {lookingFor.map(([value, title, description]) => (
                <FieldLabel key={value} htmlFor={`looking-${value}`}>
                  <Field orientation="horizontal">
                    <FieldContent>
                      <FieldTitle>{title}</FieldTitle>
                      <FieldDescription>{description}</FieldDescription>
                    </FieldContent>
                    <RadioGroupItem value={value} id={`looking-${value}`} />
                  </Field>
                </FieldLabel>
              ))}
            </RadioGroup>
          </FieldSet>
        </Block>

        <Block
          title="Switch"
          when="Settings that apply immediately. The thumb stretches while pressed."
        >
          <FieldGroup>
            <Field orientation="horizontal">
              <FieldContent>
                <FieldLabel htmlFor="notify-match">New match alerts</FieldLabel>
                <FieldDescription>
                  When someone on campus likes you back.
                </FieldDescription>
              </FieldContent>
              <Switch id="notify-match" defaultChecked />
            </Field>
            <Field orientation="horizontal">
              <FieldContent>
                <FieldLabel htmlFor="incognito">Browse quietly</FieldLabel>
                <FieldDescription>
                  Only people you like can see you.
                </FieldDescription>
              </FieldContent>
              <Switch id="incognito" />
            </Field>
            <Field orientation="horizontal" data-disabled>
              <FieldContent>
                <FieldLabel htmlFor="other-campus">Other campuses</FieldLabel>
                <FieldDescription>
                  Opens after the first rollout.
                </FieldDescription>
              </FieldContent>
              <Switch id="other-campus" size="sm" disabled />
            </Field>
          </FieldGroup>
        </Block>

        <Block
          title="Slider"
          when="A value or range on a scale, with the value shown beside the label."
        >
          <AgeAndDistance />
        </Block>
      </BlockGrid>
    </Section>
  );
}
