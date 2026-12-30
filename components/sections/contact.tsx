"use client";

import { useState } from "react";
import { CheckIcon } from "@animateicons/react/lucide/check-icon";
import { CopyIcon } from "@animateicons/react/lucide/copy-icon";
import { SendIcon } from "@animateicons/react/lucide/send-icon";
import {
  Alert,
  Button,
  Card,
  FieldError,
  Form,
  Input,
  Label,
  Spinner,
  TextArea,
  TextField,
} from "@heroui/react";
import { headingClass, Label as SectionLabel, Section } from "../section";
import { useHoverIcon } from "../use-hover-icon";
import { Rise, SplitTitle } from "../entrance";

const EMAIL = "orlandovaluta@hotmail.com";

function CopyEmail() {
  const [copied, setCopied] = useState(false);
  const { ref, hoverProps } = useHoverIcon();
  const Icon = copied ? CheckIcon : CopyIcon;

  const copy = async () => {
    await navigator.clipboard.writeText(EMAIL);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Button
      isIconOnly
      size="sm"
      variant="ghost"
      aria-label={copied ? "Email address copied" : "Copy email address"}
      onPress={copy}
      {...hoverProps}
    >
      <Icon ref={ref} size={16} className="inline-flex" />
    </Button>
  );
}

function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );
  const { ref, hoverProps } = useHoverIcon();
  const isSending = status === "sending";

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    setStatus("sending");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error("Failed to send message");
      setStatus("sent");
    } catch (error) {
      console.error("Error submitting form:", error);
      setStatus("error");
    }
  };

  if (status === "sent") {
    return (
      <div role="status" className="flex flex-col items-center py-14 text-center">
        <h3 className="text-2xl font-semibold tracking-[-0.02em]">
          Message sent
        </h3>
        <p className="mt-2 text-muted">
          I&apos;ll get back to you soon.
        </p>
        <Button
          className="mt-6"
          variant="tertiary"
          onPress={() => setStatus("idle")}
        >
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <Form onSubmit={submit} className="flex flex-col gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField name="name" isRequired variant="secondary" autoComplete="name">
          <Label>Name</Label>
          <Input />
          <FieldError />
        </TextField>
        <TextField
          name="email"
          type="email"
          isRequired
          variant="secondary"
          autoComplete="email"
        >
          <Label>Email</Label>
          <Input placeholder="you@example.com" />
          <FieldError />
        </TextField>
      </div>
      <TextField name="message" isRequired variant="secondary">
        <Label>Message</Label>
        <TextArea rows={5} className="resize-none" />
        <FieldError />
      </TextField>

      {status === "error" && (
        <Alert status="danger">
          <Alert.Indicator />
          <Alert.Content>
            <Alert.Title>Your message was not sent</Alert.Title>
            <Alert.Description>
              Try again, or email me at {EMAIL}.
            </Alert.Description>
          </Alert.Content>
        </Alert>
      )}

      <Button
        type="submit"
        size="lg"
        fullWidth
        isPending={isSending}
        {...hoverProps}
      >
        {isSending ? (
          <>
            <Spinner color="current" size="sm" />
            Sending
          </>
        ) : (
          <>
            Send message
            <SendIcon ref={ref} size={18} className="inline-flex" />
          </>
        )}
      </Button>
    </Form>
  );
}

export function Contact() {
  return (
    <Section id="contact">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Rise>
            <SectionLabel>Contact me</SectionLabel>
          </Rise>
          <SplitTitle
            text="Let's build something great"
            delay={0.07}
            className={headingClass}
          />
          <Rise as="p" delay={0.28} className="mt-6 text-xl font-semibold leading-snug">
            Have an idea or a problem?
          </Rise>
          <Rise as="p" delay={0.36} className="mt-2 leading-relaxed text-muted">
            Send a message and I&apos;ll get back to you.
          </Rise>
          <Rise delay={0.44}>
            <div className="mt-8 flex items-center gap-1">
              <a
                href={`mailto:${EMAIL}`}
                className="min-w-0 break-all rounded-md font-medium underline-offset-4 hover:underline"
              >
                {EMAIL}
              </a>
              <CopyEmail />
            </div>
            <p className="mt-3 text-muted">United States</p>
          </Rise>
        </div>

        <Rise delay={0.2} className="lg:col-span-7">
          <Card className="p-6 md:p-8">
            <ContactForm />
          </Card>
        </Rise>
      </div>
    </Section>
  );
}
