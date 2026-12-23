"use client";

import {
  BellIcon,
  CompassIcon,
  HeartIcon,
  MapPinIcon,
  MessageCircleIcon,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
} from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Block, BlockGrid, Caption, Row, Section } from "./kit";

export const people = [
  {
    name: "Nadia",
    initials: "NA",
    photo: "/good-times/loader-1.webp",
    campus: "Universitas Indonesia",
  },
  {
    name: "Kai",
    initials: "KL",
    photo: "/good-times/loader-2.webp",
    campus: "NUS",
  },
  {
    name: "Arif",
    initials: "AR",
    photo: "/good-times/loader-3.webp",
    campus: "UGM",
  },
  {
    name: "Mai",
    initials: "MT",
    photo: "/good-times/loader-4.webp",
    campus: "Chulalongkorn",
  },
  {
    name: "Jamie",
    initials: "JS",
    photo: "/good-times/loader-0.webp",
    campus: "ITB",
  },
] as const;

const faq = [
  [
    "Who can join Simetry?",
    "University students with a campus email from one of the shortlisted universities. Sign-ups aren’t open yet.",
  ],
  [
    "When do I see who liked me?",
    "Only after a mutual match. Until then, likes stay private on both sides.",
  ],
  [
    "Can I hide my profile from classmates?",
    "Yes — Browse quietly lets only people you like see your profile.",
  ],
] as const;

const tabs = [
  [
    "for-you",
    "For you",
    CompassIcon,
    "Students who share at least two interests with you, closest first.",
  ],
  [
    "nearby",
    "Nearby",
    MapPinIcon,
    "People who were at the library or the café around the same time as you.",
  ],
  [
    "matches",
    "Matches",
    HeartIcon,
    "Mutual likes. Start with the thing you have in common.",
  ],
] as const;

export function Display() {
  return (
    <Section
      id="display"
      index="04"
      title="Navigation & display"
      description="Content sits on rounded white, with a pill that slides to follow you."
    >
      <Block
        title="Tabs"
        when="Switch views in place. The indicator glides like the site header."
      >
        <Tabs defaultValue="for-you">
          <TabsList className="max-w-full overflow-x-auto [scrollbar-width:none]">
            {tabs.map(([value, label, Icon]) => (
              <TabsTrigger key={value} value={value}>
                <Icon />
                {label}
              </TabsTrigger>
            ))}
          </TabsList>
          {tabs.map(([value, , , text]) => (
            <TabsContent
              key={value}
              value={value}
              className="max-w-md text-muted-foreground"
            >
              {text}
            </TabsContent>
          ))}
        </Tabs>
        <Caption>Line</Caption>
        <Tabs defaultValue="likes">
          <TabsList variant="line">
            <TabsTrigger value="likes">Likes</TabsTrigger>
            <TabsTrigger value="messages">
              Messages
              <Badge variant="rose" className="h-5 px-1.5 text-[11px]">
                3
              </Badge>
            </TabsTrigger>
            <TabsTrigger value="saved">Saved ideas</TabsTrigger>
          </TabsList>
        </Tabs>
      </Block>

      <BlockGrid>
        <Block
          title="Card"
          when="Group one subject. Interactive cards lift a little on hover."
        >
          <Card className="hover:-translate-y-1 hover:shadow-[var(--glass-shadow),0_24px_48px_-24px_rgb(var(--shadow-rgb)/30%)]">
            <CardHeader>
              <CardTitle>Campus-first discovery</CardTitle>
              <CardDescription>
                Find fellow students with shared interests and familiar places.
              </CardDescription>
              <CardAction>
                <Badge variant="rose">New</Badge>
              </CardAction>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              <Badge variant="secondary">Library</Badge>
              <Badge variant="secondary">Live music</Badge>
              <Badge variant="secondary">Café hopping</Badge>
            </CardContent>
            <CardFooter className="justify-between">
              <span className="text-sm text-muted-foreground">
                12 students nearby
              </span>
              <Button size="sm">Take a look</Button>
            </CardFooter>
          </Card>
          <Card size="sm">
            <CardHeader>
              <CardTitle>Small card</CardTitle>
              <CardDescription>
                For dense lists like saved date ideas and settings.
              </CardDescription>
            </CardHeader>
          </Card>
        </Block>

        <Block
          title="Avatar"
          when="People. Falls back to initials; a blue dot means online."
        >
          <Row className="items-end gap-4">
            <Avatar size="sm">
              <AvatarImage src={people[0].photo} alt={people[0].name} />
              <AvatarFallback>{people[0].initials}</AvatarFallback>
            </Avatar>
            <Avatar>
              <AvatarImage src={people[1].photo} alt={people[1].name} />
              <AvatarFallback>{people[1].initials}</AvatarFallback>
              <AvatarBadge />
            </Avatar>
            <Avatar size="lg">
              <AvatarImage src={people[2].photo} alt={people[2].name} />
              <AvatarFallback>{people[2].initials}</AvatarFallback>
              <AvatarBadge />
            </Avatar>
            <Avatar size="xl">
              <AvatarImage src={people[3].photo} alt={people[3].name} />
              <AvatarFallback>{people[3].initials}</AvatarFallback>
            </Avatar>
            <Avatar size="lg">
              <AvatarFallback>RS</AvatarFallback>
            </Avatar>
          </Row>
          <Caption>Group — hover to fan out</Caption>
          <AvatarGroup>
            {people.map((person) => (
              <Avatar key={person.name} size="lg">
                <AvatarImage src={person.photo} alt={person.name} />
                <AvatarFallback>{person.initials}</AvatarFallback>
              </Avatar>
            ))}
            <AvatarGroupCount>+38</AvatarGroupCount>
          </AvatarGroup>
        </Block>

        <Block
          title="Accordion"
          when="Answers that can wait. One open at a time, the chevron turns blue."
        >
          <Accordion defaultValue={[faq[0][0]]}>
            {faq.map(([question, answer]) => (
              <AccordionItem key={question} value={question}>
                <AccordionTrigger>{question}</AccordionTrigger>
                <AccordionContent>{answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Block>

        <Block
          title="Separator"
          when="Divide groups inside a surface. Prefer space first."
        >
          <div className="flex flex-col gap-4 rounded-3xl bg-surface p-5 shadow-[inset_0_0_0_1px_rgb(var(--scrim-rgb)/8%)]">
            <div className="flex items-center gap-3">
              <BellIcon className="size-5 text-accent" />
              <span>You and Jamie matched</span>
            </div>
            <Separator />
            <div className="flex items-center gap-3">
              <MessageCircleIcon className="size-5 text-accent" />
              <span>Alex sent you a message</span>
            </div>
            <Separator />
            <div className="flex h-5 items-center gap-4 text-sm text-muted-foreground">
              <span>Privacy</span>
              <Separator orientation="vertical" />
              <span>Community</span>
              <Separator orientation="vertical" />
              <span>Support</span>
            </div>
          </div>
        </Block>
      </BlockGrid>
    </Section>
  );
}
