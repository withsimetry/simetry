"use client";

import {
  ArrowRightIcon,
  BookOpenIcon,
  CoffeeIcon,
  DumbbellIcon,
  HeartIcon,
  MusicIcon,
  PaletteIcon,
  SendIcon,
  SparklesIcon,
} from "lucide-react";
import type * as React from "react";
import { MovingLabel } from "@/components/common/moving-label";
import { Badge, BadgeDot } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Kbd, KbdGroup } from "@/components/ui/kbd";
import { Spinner } from "@/components/ui/spinner";
import { Toggle } from "@/components/ui/toggle";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import {
  Block,
  BlockGrid,
  Caption,
  previewState,
  Row,
  Section,
  StateMatrix,
} from "./kit";

const buttonVariants = [
  "default",
  "secondary",
  "outline",
  "ghost",
  "destructive",
  "link",
] as const;

const particles = Array.from({ length: 8 }, (_, index) => {
  const angle = (index / 8) * Math.PI * 2;
  return {
    id: index,
    style: {
      "--burst-x": `${Math.cos(angle) * 22}px`,
      "--burst-y": `${Math.sin(angle) * 22}px`,
    } as React.CSSProperties,
  };
});

/** A like button: the heart fills, pops, and throws a ring of sparks. */
export function LikeToggle({
  defaultPressed = false,
  label = "Like",
}: {
  defaultPressed?: boolean;
  label?: string;
}) {
  return (
    <Toggle
      variant="outline"
      aria-label={label}
      defaultPressed={defaultPressed}
      className="relative size-12 px-0 aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:shadow-[0_8px_20px_-8px_rgb(var(--accent-rgb)/70%)]"
    >
      <HeartIcon className="size-5! transition-[scale,fill] duration-500 ease-[var(--ease-spring)] group-aria-pressed/toggle:scale-110 group-aria-pressed/toggle:fill-current group-active/toggle:scale-75" />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 grid place-items-center"
      >
        {particles.map(({ id, style }) => (
          <span
            key={id}
            style={style}
            className="absolute hidden size-1.5 rounded-full bg-accent group-aria-pressed/toggle:block group-aria-pressed/toggle:animate-burst motion-reduce:hidden!"
          />
        ))}
      </span>
    </Toggle>
  );
}

const interests = [
  ["coffee", "Café hopping", CoffeeIcon],
  ["books", "Reading lists", BookOpenIcon],
  ["music", "Live music", MusicIcon],
  ["gym", "Rec centre", DumbbellIcon],
  ["art", "Club fairs", PaletteIcon],
] as const;

export function InterestChips({
  defaultValue = ["coffee", "music"],
}: {
  defaultValue?: string[];
}) {
  return (
    <ToggleGroup
      variant="outline"
      multiple
      defaultValue={defaultValue}
      spacing={2}
      aria-label="Interests"
    >
      {interests.map(([value, label, Icon]) => (
        <ToggleGroupItem key={value} value={value} aria-label={label}>
          <Icon data-icon="inline-start" />
          {label}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  );
}

export function Actions() {
  return (
    <Section
      id="actions"
      index="02"
      title="Actions"
      description="Pill actions that press back and roll their labels."
    >
      <Block
        title="Button"
        when="Blue for the one action that matters, glass for everything beside it."
      >
        <Row>
          <Button className="group">
            <MovingLabel>See how it works</MovingLabel>
          </Button>
          <Button variant="secondary" className="group">
            <MovingLabel>Release status</MovingLabel>
          </Button>
        </Row>
        <Caption>Variant × state</Caption>
        <StateMatrix
          rows={buttonVariants}
          states={[
            "default",
            "hover",
            "focus",
            "active",
            "disabled",
            "loading",
          ]}
          render={(variant, state) =>
            state === "loading" ? (
              <Button variant={variant} size="sm" disabled>
                <Spinner data-icon="inline-start" className="text-current" />
                Sending
              </Button>
            ) : (
              <Button variant={variant} size="sm" {...previewState(state)}>
                Say hi
              </Button>
            )
          }
        />
        <Caption>Sizes</Caption>
        <Row className="items-end">
          <Button size="xs">Extra small</Button>
          <Button size="sm">Small</Button>
          <Button>Default</Button>
          <Button size="lg">Large</Button>
        </Row>
        <Caption>With icon</Caption>
        <Row>
          <Button>
            <SparklesIcon data-icon="inline-start" />
            Find matches
          </Button>
          <Button variant="secondary">
            See the preview
            <ArrowRightIcon data-icon="inline-end" />
          </Button>
          <Button variant="outline" size="icon" aria-label="Send a hello">
            <SendIcon />
          </Button>
          <Button variant="ghost" size="icon-sm" aria-label="Like">
            <HeartIcon />
          </Button>
        </Row>
        <Caption>Long label</Caption>
        <div className="max-w-xs">
          <Button
            variant="secondary"
            className="w-full justify-start overflow-hidden"
          >
            <span className="truncate">
              Universitas Indonesia, Universitas Gadjah Mada and 38 more
              campuses
            </span>
          </Button>
        </div>
      </Block>

      <BlockGrid>
        <Block
          title="Badge"
          when="Short status and metadata. Soft blue marks shared things."
        >
          <Row>
            <Badge>Primary</Badge>
            <Badge variant="rose">2 interests in common</Badge>
            <Badge variant="secondary">Library</Badge>
            <Badge variant="glass">Coming soon</Badge>
            <Badge variant="dark">Beta</Badge>
            <Badge variant="outline">Faculty of Law</Badge>
            <Badge variant="destructive">Report sent</Badge>
          </Row>
          <Caption>With a live dot</Caption>
          <Row>
            <Badge variant="rose">
              <BadgeDot />
              Online now
            </Badge>
            <Badge variant="dark">
              <BadgeDot className="text-accent-soft" />
              New match
            </Badge>
            <Badge variant="secondary" className="max-w-48">
              <span className="truncate">
                Singapore University of Technology and Design
              </span>
            </Badge>
          </Row>
        </Block>

        <Block
          title="Toggle"
          when="One on/off choice, like saving or liking a profile."
        >
          <Row className="gap-4">
            <LikeToggle />
            <LikeToggle defaultPressed label="Liked" />
            <Toggle variant="outline">
              <BookOpenIcon data-icon="inline-start" />
              Save idea
            </Toggle>
            <Toggle variant="outline" disabled>
              Disabled
            </Toggle>
          </Row>
          <p className="text-[13px] text-muted-foreground">
            Press the heart — it fills, pops and throws sparks.
          </p>
        </Block>

        <Block
          title="Toggle group"
          when="Choose interests or filters. Pressed chips fill blue."
        >
          <InterestChips />
          <Caption>Segmented</Caption>
          <ToggleGroup
            variant="outline"
            spacing={0}
            defaultValue={["week"]}
            aria-label="When"
          >
            <ToggleGroupItem value="today">Today</ToggleGroupItem>
            <ToggleGroupItem value="week">This week</ToggleGroupItem>
            <ToggleGroupItem value="term">This term</ToggleGroupItem>
          </ToggleGroup>
        </Block>

        <Block title="Kbd" when="Keyboard hints, in tooltips and help text.">
          <Row>
            <KbdGroup>
              <Kbd>⌘</Kbd>
              <Kbd>K</Kbd>
            </KbdGroup>
            <span className="text-[15px] text-muted-foreground">
              Search campuses
            </span>
          </Row>
          <Row>
            <Kbd>Esc</Kbd>
            <span className="text-[15px] text-muted-foreground">
              Close the dialog
            </span>
          </Row>
          <Row>
            <KbdGroup>
              <Kbd>←</Kbd>
              <Kbd>→</Kbd>
            </KbdGroup>
            <span className="text-[15px] text-muted-foreground">
              Browse date ideas
            </span>
          </Row>
        </Block>
      </BlockGrid>
    </Section>
  );
}
