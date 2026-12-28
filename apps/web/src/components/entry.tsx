"use client";
import dynamic from "next/dynamic";
import Image from "next/image";
import {
  type FormEvent,
  useEffect,
  useEffectEvent,
  useRef,
  useState,
} from "react";
import {
  ApiError,
  api,
  keepLanguage,
  type Language,
  type Result,
  site,
  type Words,
  wordsOf,
} from "@/lib/client";
import type { Provider } from "@/lib/providers";
import { fromHash, home as screen } from "@/lib/routes";
import { useStepBack, useStepFocus } from "@/lib/step";
import { Campuses } from "./campuses";
import { GoogleLogin } from "./google-login";
import { Loader, LogOut, Refresh, Shield } from "./icons";
import { LogoPlayground } from "./logo-playground";
import { StepFrame } from "./step-frame";
import {
  Button,
  field,
  Label,
  Locale,
  link,
  Otp,
  Password,
  passwordLength,
  pill,
  prominent,
  Title,
} from "./ui";
import { DateWheel } from "./wheel";

// Most visits end at signing in, so the questions wait until they are needed.
const Setup = dynamic(() => import("./setup").then((m) => m.Setup));
type Stage =
  | "welcome"
  | "login"
  | "register"
  | "reset"
  | "code"
  | "birthday"
  | "password"
  | "campus"
  | "campusCode"
  | "request"
  | "guidelines"
  | "setup"
  | "loading"
  | "proof"
  | "proofSend"
  | "locked"
  | "retry";
const providerLabel = {
  google: "loginGoogle",
  apple: "loginApple",
  microsoft: "loginMicrosoft",
  linkedin: "loginLinkedIn",
} as const;
type Props = {
  initial: Language;
  words: Words;
  signedIn: boolean;
  providers: Provider[];
  next?: string;
};
export function Entry({ initial, words, signedIn, providers, next }: Props) {
  const bus = useRef<BroadcastChannel | null>(null);
  const [{ lang, t }, language] = useState({ lang: initial, t: words });
  const [step, stage] = useState<Stage>(signedIn ? "loading" : "welcome");
  const [member, setMember] = useState(signedIn);
  const [email, address] = useState("");
  const [campus, university] = useState("");
  const [reset, resetMode] = useState(false);
  const [birthday, birth] = useState("");
  const [day, turn] = useState("");
  const [needsCampus, requireCampus] = useState(false);
  const [provider, fromProvider] = useState(false);
  const [linking, setLinking] = useState(false);
  const [name, suggest] = useState("");
  const [busy, working] = useState(false);
  const [error, fail] = useState("");
  const [notice, notify] = useState("");
  const [delay, countdown] = useState(0);
  const [attempt, key] = useState(0);
  const [account, own] = useState<{ id: string; campus_id?: string }>();
  const box = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const start = useRef(false);
  function go(to: Stage) {
    turn("");
    fail("");
    notify("");
    stage(to);
    key((k) => k + 1);
  }
  function home() {
    fromProvider(false);
    setLinking(false);
    resetMode(false);
    birth("");
    address("");
    university("");
    suggest("");
    requireCampus(false);
    go("welcome");
  }
  async function change(next: Language) {
    // Kept at once, so leaving before the texts arrive does not lose it.
    keepLanguage(next);
    const said = await wordsOf(next).catch(() => null);
    if (!said) {
      keepLanguage(lang);
      return fail(t.errorNetwork);
    }
    language({ lang: next, t: said });
  }
  async function resume() {
    setMember(true);
    birth("");
    go("loading");
    const { account } = await api("account");
    if (!account?.id) {
      go("retry");
      throw new Error();
    }
    own(account);
    go(
      !account.guidelines_accepted
        ? "guidelines"
        : !account.campus_id
          ? "campus"
          : "setup",
    );
  }
  async function providerResult(r: Result) {
    if (r.signedIn || signedIn) return resume();
    if (r.link_email) {
      address(r.link_email);
      setLinking(true);
      go("login");
      return;
    }
    if (r.prove_email) {
      address(r.prove_email);
      go("proofSend");
      return;
    }
    if (r.providerSignup) {
      suggest(r.suggested_name ?? "");
      fromProvider(true);
      requireCampus(!r.campus_verified);
      go(r.campus_verified ? "birthday" : "campus");
      return;
    }
    throw Error();
  }
  async function run(task: () => Promise<void>) {
    if (busy) return;
    working(true);
    fail("");
    notify("");
    try {
      await task();
    } catch (err) {
      if (
        err instanceof ApiError &&
        err.status === 401 &&
        ["account", "accept", "campusSend", "requestMember"].includes(
          err.action,
        )
      ) {
        setMember(false);
        home();
        fail(t.expired);
      } else {
        if (err instanceof ApiError && err.action === "account") go("retry");
        // A wrong code is typed again from the start.
        if (err instanceof ApiError && err.status < 500 && otp)
          key((k) => k + 1);
        fail(err instanceof ApiError ? err.messageFor(t) : t.errorNetwork);
      }
    } finally {
      working(false);
    }
  }
  const startSession = useEffectEvent(() => {
    if (start.current) return;
    start.current = true;
    const status = new URLSearchParams(location.search).get("oauth");
    if (status) history.replaceState(null, "", "/");
    if (status === "done")
      void run(async () => providerResult(await api("resume")));
    else if (signedIn) void run(resume);
    else if (status) fail(t.signInProviderRefused);
  });
  useEffect(() => {
    startSession();
  }, []);
  useEffect(() => {
    if (!delay) return;
    const timer = setTimeout(() => countdown((d) => Math.max(0, d - 1)), 1000);
    return () => clearTimeout(timer);
  }, [delay]);
  useEffect(() => {
    const clear = (event: PageTransitionEvent) => {
      if (event.persisted) location.reload();
    };
    window.addEventListener("pageshow", clear);
    if (!window.BroadcastChannel)
      return () => window.removeEventListener("pageshow", clear);
    const channel = new BroadcastChannel("simetry-session");
    bus.current = channel;
    channel.onmessage = () => location.reload();
    return () => {
      channel.close();
      window.removeEventListener("pageshow", clear);
    };
  }, []);
  function signal() {
    bus.current?.postMessage("changed");
  }
  async function send(to: Stage) {
    if (to === "code") await api("send", { email, reset_password: reset });
    if (to === "proof") await api("proofCode", { email });
    if (to === "campusCode")
      await api(member ? "campusSend" : "campusStart", {
        university_email: campus,
        ...(member ? {} : { provider }),
      });
    go(to);
    countdown(60);
  }
  async function finishCampus() {
    if (member) return resume();
    go("birthday");
  }
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const value = (key: string) => String(data.get(key) ?? "");
    const password = value("password");
    const code = value("code");
    await run(async () => {
      switch (step) {
        case "login": {
          const r = await api("login", { email, password });
          if (!r.signedIn) throw Error();
          if (linking) {
            try {
              await api("link");
            } catch {
              setLinking(false);
              await resume();
              notify(t.linkFail);
              return;
            }
          }
          signal();
          await resume();
          return;
        }
        case "register":
          if ((await api("check", { email })).registered) {
            go("login");
            notify(t.exists);
            return;
          }
          await send("code");
          return;
        case "reset":
          await send("code");
          return;
        case "proofSend":
          await send("proof");
          return;
        case "proof":
          await providerResult(await api("proof", { code }));
          return;
        case "code": {
          const result = await api("verify", {
            email,
            code,
            reset_password: reset,
          });
          requireCampus(!result.campus_verified);
          go(
            reset || !result.requires_birth_date
              ? "password"
              : result.campus_verified
                ? "birthday"
                : "campus",
          );
          return;
        }
        case "campus":
          await send("campusCode");
          return;
        case "campusCode": {
          const result = await api(member ? "campus" : "campusVerify", {
            university_email: campus,
            code,
            ...(member ? {} : { provider }),
          });
          if (!member && !result.campus_verified) {
            fail(t.signInWrongCode);
            return;
          }
          await finishCampus();
          return;
        }
        case "request":
          await api(member ? "requestMember" : "request", {
            name: value("name").trim(),
            domain: value("domain").trim(),
          });
          go("campus");
          notify(t.campusRequestSentTitle);
          return;
        case "birthday": {
          const today = new Date();
          const years = today.getUTCFullYear() - Number(day.slice(0, 4));
          if (
            years < 18 ||
            (years === 18 && day.slice(5) > today.toISOString().slice(5, 10))
          ) {
            fail(t.signInUnderage);
            return;
          }
          if (provider) {
            await api("signup", { birth_date: day });
            signal();
            await resume();
            return;
          }
          birth(day);
          go("password");
          return;
        }
        case "password":
          if (
            Array.from(password).length < passwordLength.min ||
            Array.from(password).length > passwordLength.max
          ) {
            fail(t.passwordChooseAnother);
            return;
          }
          await api("password", {
            password,
            ...(birthday && !reset ? { birth_date: birthday } : {}),
          });
          if (reset) {
            resetMode(false);
            go("login");
            notify(t.passwordResetDone);
            return;
          }
          signal();
          await resume();
          return;
        case "guidelines":
          await api("accept");
          await resume();
          return;
        case "locked":
          go("campus");
          return;
        case "retry":
          await resume();
          return;
      }
    });
  }
  const legal = site(lang);
  const signupStep =
    reset || member || provider
      ? undefined
      : (
          {
            register: 1,
            code: 2,
            campus: 3,
            campusCode: 3,
            birthday: 4,
            password: birthday ? 5 : undefined,
          } as Partial<Record<Stage, number>>
        )[step];
  const first = step === "welcome";
  const waiting = step === "loading" || step === "setup";
  const otp = ["code", "proof", "campusCode"].includes(step);
  const codeTo = step === "campusCode" ? campus : email;
  const back: Partial<Record<Stage, Stage>> = {
    login: "welcome",
    register: "welcome",
    reset: "login",
    code: reset ? "reset" : "register",
    campus: member ? "locked" : "welcome",
    campusCode: "campus",
    request: "campus",
    birthday: needsCampus ? "campus" : "welcome",
    password: birthday ? "birthday" : "welcome",
    proof: "proofSend",
    proofSend: "welcome",
  };
  const target = back[step];
  const goBack =
    target && !busy
      ? () => {
          if (target === "welcome") return home();
          if (step === "reset") resetMode(false);
          go(target);
        }
      : undefined;
  useStepBack(step === "setup" ? undefined : goBack);
  useStepFocus(box, `${step}${attempt}`, busy);
  const action =
    step === "login"
      ? t.passwordSignInAction
      : otp
        ? t.signInVerify
        : step === "password"
          ? birthday && !reset
            ? t.continueAction
            : t.passwordSave
          : step === "guidelines"
            ? t.guidelinesAccept
            : step === "request"
              ? t.campusRequestSend
              : step === "locked"
                ? t.campusVerifyAction
                : step === "retry"
                  ? t.tryAgain
                  : step === "birthday"
                    ? t.continueAction
                    : t.signInSendCode;
  const logout = () => dialog.current?.showModal();
  return (
    <>
      <main className="min-h-svh bg-canvas lg:grid lg:grid-cols-[minmax(0,1fr)_44%]">
        <div className="flex min-h-svh min-w-0 flex-col">
          <header className="flex h-16 shrink-0 items-center justify-between gap-3 px-6 lg:h-[88px] lg:px-10">
            <Image
              src="/logo.svg"
              alt="Simetry"
              width={112}
              height={32}
              className="w-24 md:w-28"
            />
            <div className="flex items-center gap-1 sm:gap-2">
              {!first && (
                <a
                  href={`${legal}/support`}
                  aria-label={t.legalSupport}
                  className="flex min-h-11 items-center gap-2 rounded-full px-3 text-sm hover:bg-surface-muted"
                  target="_blank"
                  rel="noreferrer"
                >
                  <Shield size={18} />
                  <span className="max-sm:hidden">{t.legalSupport}</span>
                </a>
              )}
              <Locale lang={lang} change={change} t={t} />
              {member && (
                <button
                  type="button"
                  aria-label={t.signOut}
                  title={t.signOut}
                  onClick={logout}
                  className="grid size-11 place-items-center rounded-full hover:bg-surface-muted"
                >
                  <LogOut size={19} />
                </button>
              )}
            </div>
          </header>
          {step === "setup" && account ? (
            <Setup
              t={t}
              lang={lang}
              account={account}
              pendingName={name}
              change={change}
              logout={logout}
              display={(profile) => {
                signal();
                location.replace(
                  next ?? fromHash(location.hash) ?? screen(profile.visible),
                );
              }}
              expired={() => {
                setMember(false);
                home();
                fail(t.expired);
              }}
            />
          ) : (
            <form className="flex flex-1 flex-col" onSubmit={submit}>
              <fieldset disabled={busy} className="contents">
                <StepFrame
                  box={box}
                  label={t.onboardingProgress}
                  back={back[step] && { label: t.back, run: goBack }}
                  progress={
                    signupStep
                      ? { at: signupStep, of: 5, parts: true }
                      : undefined
                  }
                  footer={
                    waiting ? undefined : (
                      <>
                        {error && (
                          <div
                            role="alert"
                            className="mb-3 rounded-2xl bg-[#fdecea] p-4 text-center text-sm text-destructive"
                          >
                            {error}{" "}
                            {!member && !first && (
                              <button
                                className="underline"
                                type="button"
                                onClick={home}
                              >
                                {t.resume}
                              </button>
                            )}
                          </div>
                        )}

                        {first ? (
                          <div className="space-y-3">
                            <Button charcoal onClick={() => go("register")}>
                              {t.welcomeAction}
                            </Button>
                            <Button secondary onClick={() => go("login")}>
                              {t.welcomeReturningAction}
                            </Button>
                          </div>
                        ) : (
                          <Button
                            busy={busy}
                            disabled={
                              (step === "login" && !email) ||
                              (step === "birthday" && !day)
                            }
                          >
                            {step === "register" ? t.continueAction : action}
                          </Button>
                        )}
                        {(step === "login" || step === "register") &&
                          !linking && (
                            <>
                              {providers.length > 0 && (
                                <div className="space-y-2 mt-5">
                                  <p className="text-center text-foreground-muted text-sm">
                                    {t.loginOtherWays}
                                  </p>
                                  {providers.map((p) =>
                                    p === "google" ? (
                                      <GoogleLogin
                                        key={p}
                                        error={t.signInProviderRefused}
                                      />
                                    ) : (
                                      <a
                                        key={p}
                                        className={`${pill("secondary")} w-full`}
                                        href={`/oauth/${p}?start=1`}
                                      >
                                        {t[providerLabel[p]]}
                                      </a>
                                    ),
                                  )}
                                </div>
                              )}
                              <p className="text-center text-sm text-foreground-muted mt-6">
                                {step === "login" ? t.new : t.returning}{" "}
                                <button
                                  type="button"
                                  className={link}
                                  disabled={busy}
                                  onClick={() =>
                                    go(step === "login" ? "register" : "login")
                                  }
                                >
                                  {step === "login"
                                    ? t.welcomeAction
                                    : t.passwordSignInAction}
                                </button>
                              </p>
                            </>
                          )}
                      </>
                    )
                  }
                >
                  {notice && (
                    <p
                      aria-live="polite"
                      className="mb-6 rounded-2xl bg-accent-soft px-4 py-3 text-[15px] text-accent-deep"
                    >
                      {notice}
                    </p>
                  )}

                  {first ? (
                    <div className="flex flex-1 flex-col text-center lg:justify-center">
                      <div className="flex flex-1 items-center justify-center lg:hidden">
                        <Campuses />
                      </div>
                      <h1 className="text-[40px] leading-[1.1] tracking-[-.04em] text-balance lg:text-[56px] lg:leading-[1.05]">
                        {t.welcomeHeadline}
                      </h1>
                      <p className="mt-3 text-lg leading-[1.5] tracking-[-.015em] text-foreground-muted text-balance">
                        {t.welcomeBody}
                      </p>
                    </div>
                  ) : waiting ? (
                    <p
                      aria-live="polite"
                      className="flex flex-1 items-center justify-center gap-3 text-foreground-muted"
                    >
                      <Loader className="motion-safe:animate-spin" />
                      {t.busy}
                    </p>
                  ) : (
                    <div
                      key={attempt}
                      className="flex flex-col gap-2 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-right-4 duration-200"
                    >
                      {(step === "register" || step === "campus" || otp) && (
                        <Image
                          src={
                            otp
                              ? "/love_letter_still.png"
                              : "/paper_plane_still.png"
                          }
                          alt=""
                          width={80}
                          height={80}
                          className="mb-2 size-20 [@media(max-height:640px)]:hidden"
                        />
                      )}
                      {["login", "register", "reset"].includes(step) && (
                        <>
                          <Title
                            desc={
                              linking
                                ? t.link
                                : step === "login"
                                  ? t.passwordSignInBody
                                  : step === "reset"
                                    ? t.loginCampusHint
                                    : t.signInEmailBody
                            }
                          >
                            {step === "login"
                              ? t.passwordSignInTitle
                              : step === "reset"
                                ? t.reset
                                : t.signInEmailTitle}
                          </Title>
                          <input
                            aria-label={t.signInEmailLabel}
                            type="email"
                            autoComplete="email"
                            value={email}
                            readOnly={linking}
                            data-focus
                            onChange={(e) => address(e.target.value.trim())}
                            placeholder={t.signInEmailHint}
                            required
                            className={prominent}
                          />
                          {step === "login" && (
                            <>
                              <Password t={t} login />
                              <div className="text-left">
                                <button
                                  type="button"
                                  className={link}
                                  onClick={() => {
                                    resetMode(true);
                                    go("reset");
                                  }}
                                >
                                  {t.passwordForgot}
                                </button>
                              </div>
                            </>
                          )}
                        </>
                      )}
                      {step === "proofSend" && (
                        <Title desc={email}>{t.signInVerify}</Title>
                      )}
                      {otp && (
                        <>
                          <Title
                            desc={(step === "campusCode" && !member
                              ? t.signupCampusLinkBody
                              : t.signInCodeBody
                            ).replace("{email}", codeTo)}
                          >
                            {t.signInCodeTitle}
                          </Title>
                          <Otp label={t.signInCodeLabel} />
                          <button
                            className={`${link} mx-auto mt-6 gap-2`}
                            type="button"
                            disabled={delay > 0}
                            onClick={() => run(() => send(step))}
                          >
                            <Refresh size={20} />
                            {delay
                              ? t.resendIn.replace("{seconds}", String(delay))
                              : t.resendCode}
                          </button>
                        </>
                      )}
                      {step === "birthday" && (
                        <>
                          <Title desc={t.signInBirthDateNote}>{t.when}</Title>
                          <DateWheel t={t} lang={lang} change={turn} />
                        </>
                      )}
                      {step === "password" && (
                        <>
                          <Title desc={t.passwordPassphraseTip}>
                            {reset
                              ? t.passwordResetTitle
                              : t.passwordCreateTitle}
                          </Title>
                          {/* So a password manager saves it with its address. */}
                          <input
                            type="email"
                            autoComplete="username"
                            value={email}
                            readOnly
                            hidden
                          />
                          <Password t={t} />
                        </>
                      )}
                      {step === "campus" && (
                        <>
                          <Title desc={t.campusBody}>{t.campusTitle}</Title>
                          <input
                            aria-label={t.campusEmailLabel}
                            autoComplete="email"
                            type="email"
                            value={campus}
                            onChange={(e) => university(e.target.value.trim())}
                            placeholder={t.campusEmailHint}
                            data-focus
                            required
                            className={prominent}
                          />
                          <button
                            className={link}
                            type="button"
                            onClick={() => go("request")}
                          >
                            {t.campusRequestOpen}
                          </button>
                        </>
                      )}
                      {step === "request" && (
                        <>
                          <Title desc={t.campusRequestBody}>
                            {t.campusRequestOpen}
                          </Title>
                          <Label title={t.campusRequestName}>
                            <input
                              required
                              data-focus
                              name="name"
                              className={field}
                            />
                          </Label>
                          <Label title={t.campusRequestDomain}>
                            <input
                              required
                              name="domain"
                              placeholder={t.campusRequestDomainHint}
                              className={field}
                              defaultValue={campus.split("@")[1]}
                            />
                          </Label>
                        </>
                      )}
                      {step === "guidelines" && (
                        <>
                          <Image
                            src="/kindness_still.png"
                            alt=""
                            width={144}
                            height={144}
                            className="mb-2 size-28 [@media(max-height:640px)]:hidden"
                          />
                          <Title>{t.guidelinesTitle}</Title>
                          {[
                            t.guidelinesRespect,
                            t.guidelinesHonest,
                            t.guidelinesSafety,
                          ].map((item) => (
                            <p
                              key={item}
                              className="mb-3 text-lg leading-[1.5] text-foreground-secondary"
                            >
                              {item}
                            </p>
                          ))}
                          <a
                            href={`${legal}/community`}
                            className={`${link} block`}
                            target="_blank"
                            rel="noreferrer"
                          >
                            {t.legalCommunity}
                          </a>
                        </>
                      )}
                      {step === "locked" && (
                        <Title desc={t.campusLockedBody}>
                          {t.campusLockedTitle}
                        </Title>
                      )}

                      {step === "campus" && (
                        <button
                          type="button"
                          className={`${link} block mx-auto`}
                          onClick={() => go(member ? "locked" : "birthday")}
                        >
                          {t.signupCampusLater}
                        </button>
                      )}
                      {step === "campusCode" && !member && (
                        <button
                          className={link}
                          type="button"
                          onClick={() =>
                            run(async () => {
                              if (
                                (await api("campusStatus", { provider }))
                                  .campus_verified
                              )
                                await finishCampus();
                              else fail(t.signupCampusPending);
                            })
                          }
                        >
                          {t.signupCampusCheck}
                        </button>
                      )}
                      {(step === "register" || step === "login") && (
                        <p className="text-[13px] leading-5 mt-3 text-foreground-muted">
                          {t.signupLegalPrefix}
                          <a
                            href={`${legal}/terms`}
                            className="underline"
                            target="_blank"
                            rel="noreferrer"
                          >
                            {t.legalTerms}
                          </a>
                          {t.signupLegalMiddle}
                          <a
                            className="underline"
                            href={`${legal}/privacy`}
                            target="_blank"
                            rel="noreferrer"
                          >
                            {t.legalPrivacy}
                          </a>
                          {t.signupLegalSuffix}
                        </p>
                      )}
                    </div>
                  )}
                </StepFrame>
              </fieldset>
            </form>
          )}
        </div>
        <LogoPlayground />
      </main>
      <dialog
        ref={dialog}
        className="backdrop:bg-black/35 m-auto rounded-3xl p-7 w-[min(90vw,380px)]"
      >
        <h2 className="text-xl mb-5">{t.confirmOut}</h2>
        <div className="space-y-3">
          <Button
            onClick={() =>
              run(async () => {
                try {
                  await api("logout");
                } catch (e) {
                  if (!(e instanceof ApiError) || e.status !== 401) {
                    dialog.current?.close();
                    location.reload();
                    return;
                  }
                }
                sessionStorage.clear();
                signal();
                location.replace("/");
              })
            }
            busy={busy}
          >
            {t.signOut}
          </Button>
          <Button secondary onClick={() => dialog.current?.close()}>
            {t.cancel}
          </Button>
        </div>
      </dialog>
    </>
  );
}
