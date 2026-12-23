"use client";

import {
  CalendarIcon,
  InfoIcon,
  MapPinIcon,
  SendIcon,
  SlidersHorizontalIcon,
} from "lucide-react";
import { useState } from "react";
import { MovingLabel } from "@/components/common/moving-label";
import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import { Kbd } from "@/components/ui/kbd";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/components/ui/toast";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { InterestChips } from "./actions";
import { people } from "./display";
import { AgeAndDistance } from "./inputs";
import { Block, BlockGrid, Row, Section } from "./kit";

function HelloDialog() {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button />}>
        <SendIcon data-icon="inline-start" />
        Say hello
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Say hello to Kai</DialogTitle>
          <DialogDescription>
            You both have Tuesday’s design lecture. Start there.
          </DialogDescription>
        </DialogHeader>
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="hello">Your message</FieldLabel>
            <Textarea
              id="hello"
              placeholder="Saw you in the design lecture — did you get the slides?"
              value={message}
              onChange={(event) => setMessage(event.target.value)}
            />
          </Field>
        </FieldGroup>
        <DialogFooter>
          <DialogClose render={<Button variant="secondary" />}>
            Not now
          </DialogClose>
          <Button
            disabled={!message.trim()}
            onClick={() => {
              setOpen(false);
              setMessage("");
              toast.add({
                title: "Hello sent to Kai",
                description: "We’ll let you know when they reply.",
                type: "match",
              });
            }}
          >
            Send
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function ReleaseDialog() {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="secondary" className="group" />}>
        <MovingLabel>Release status</MovingLabel>
      </DialogTrigger>
      <DialogContent className="text-center sm:max-w-sm" showCloseButton>
        <DialogHeader className="items-center pr-0">
          <DialogTitle className="mt-4">Still in the works</DialogTitle>
          <DialogDescription>
            You’re looking at a concept preview of Simetry. Campus sign-ups and
            app downloads aren’t open yet.
          </DialogDescription>
        </DialogHeader>
        <DialogClose render={<Button className="mx-auto" />}>
          Back to the preview
        </DialogClose>
      </DialogContent>
    </Dialog>
  );
}

function FiltersSheet() {
  return (
    <Sheet>
      <SheetTrigger render={<Button variant="outline" />}>
        <SlidersHorizontalIcon data-icon="inline-start" />
        Filters
      </SheetTrigger>
      <SheetContent side="right">
        <SheetHeader>
          <SheetTitle>Who you’d like to meet</SheetTitle>
          <SheetDescription>
            Filters apply to your campus only.
          </SheetDescription>
        </SheetHeader>
        <div className="flex flex-col gap-8 overflow-y-auto px-7">
          <AgeAndDistance />
          <div className="flex flex-col gap-3">
            <span className="text-[15px]">Interests</span>
            <InterestChips defaultValue={["books"]} />
          </div>
        </div>
        <SheetFooter className="flex-row">
          <SheetClose
            render={<Button variant="secondary" className="flex-1" />}
          >
            Reset
          </SheetClose>
          <SheetClose render={<Button className="flex-1" />}>
            Show 24 students
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}

export function Overlays() {
  return (
    <Section
      id="overlays"
      index="06"
      title="Overlays"
      description="Glass that rises into view and settles back down."
    >
      <BlockGrid>
        <Block
          title="Dialog"
          when="A focused task or a must-read. Rises 120px like the release dialog."
        >
          <Row>
            <HelloDialog />
            <ReleaseDialog />
          </Row>
        </Block>

        <Block
          title="Sheet"
          when="Secondary work beside the page: filters, settings, a profile."
        >
          <Row>
            <FiltersSheet />
          </Row>
        </Block>

        <Block
          title="Popover"
          when="Extra detail on demand, with interactive content."
        >
          <Row>
            <Popover>
              <PopoverTrigger render={<Button variant="secondary" />}>
                <CalendarIcon data-icon="inline-start" />
                Suggest a time
              </PopoverTrigger>
              <PopoverContent>
                <PopoverHeader>
                  <PopoverTitle>Free between classes</PopoverTitle>
                  <PopoverDescription>
                    Times when you’re both off on Tuesday.
                  </PopoverDescription>
                </PopoverHeader>
                <div className="flex flex-wrap gap-2">
                  {["10:00", "12:30", "15:00"].map((time) => (
                    <Button key={time} size="xs" variant="outline">
                      {time}
                    </Button>
                  ))}
                </div>
              </PopoverContent>
            </Popover>
          </Row>
        </Block>

        <Block
          title="Hover card & tooltip"
          when="Preview a person on hover; label an icon with a tooltip."
        >
          <Row className="gap-4">
            <span className="text-[15px] text-muted-foreground">
              Matched with{" "}
              <HoverCard>
                <HoverCardTrigger
                  href="#overlays"
                  className="text-accent underline decoration-accent/30 underline-offset-4 transition-colors hover:decoration-accent"
                >
                  @kai
                </HoverCardTrigger>
                <HoverCardContent>
                  <div className="flex gap-4">
                    <Avatar size="lg">
                      <AvatarImage src={people[1].photo} alt={people[1].name} />
                      <AvatarFallback>{people[1].initials}</AvatarFallback>
                      <AvatarBadge />
                    </Avatar>
                    <div className="flex flex-col gap-1">
                      <span className="text-lg leading-tight">Kai, 22</span>
                      <span className="flex items-center gap-1 text-[13px] text-muted-foreground">
                        <MapPinIcon className="size-3.5" />
                        NUS · Design
                      </span>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        <Badge variant="rose" className="h-6 px-2 text-xs">
                          Live music
                        </Badge>
                        <Badge variant="secondary" className="h-6 px-2 text-xs">
                          Library
                        </Badge>
                      </div>
                    </div>
                  </div>
                </HoverCardContent>
              </HoverCard>
            </span>
            <Tooltip>
              <TooltipTrigger
                render={
                  <Button
                    variant="secondary"
                    size="icon-sm"
                    aria-label="About matching"
                  />
                }
              >
                <InfoIcon />
              </TooltipTrigger>
              <TooltipContent>
                Likes stay private until you match
              </TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger render={<Button variant="secondary" size="sm" />}>
                Search
              </TooltipTrigger>
              <TooltipContent>
                Search campuses <Kbd>⌘K</Kbd>
              </TooltipContent>
            </Tooltip>
          </Row>
        </Block>
      </BlockGrid>
    </Section>
  );
}
