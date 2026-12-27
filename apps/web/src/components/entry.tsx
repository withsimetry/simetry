"use client";
import { ArrowLeft, CheckCircle2, LogOut, ShieldCheck } from "lucide-react";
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
  dictionaries,
  type Language,
  type Profile,
  type Result,
  site,
} from "@/lib/client";
import type { Provider } from "@/lib/providers";
import { Campuses } from "./campuses";
import { GoogleLogin } from "./google-login";
import { Setup } from "./setup";
import {
  Button,
  field,
  Label,
  Locale,
  link,
  Otp,
  Password,
  prominent,
  Title,
} from "./ui";
import { Workspace } from "./workspace";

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
type Props = { initial: Language; signedIn: boolean; providers: Provider[] };
export function Entry({ initial, signedIn, providers }: Props) {
  const [accountId, identify] = useState("");
  const [profile, display] = useState<Profile>();
  const bus = useRef<BroadcastChannel | null>(null);
  const [lang, language] = useState(initial);
  const t = dictionaries[lang];
  const [step, stage] = useState<Stage>(signedIn ? "loading" : "welcome");
  const [member, setMember] = useState(signedIn);
  const [email, address] = useState("");
  const [campus, university] = useState("");
  const [reset, resetMode] = useState(false);
  const [birthday, birth] = useState("");
  const [needsCampus, requireCampus] = useState(false);
  const [provider, fromProvider] = useState(false);
  const [linking, setLinking] = useState(false);
  const [name, suggest] = useState("");
  const [busy, working] = useState(false);
  const [error, fail] = useState("");
  const [notice, notify] = useState("");
  const [delay, countdown] = useState(0);
  const [attempt, key] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const start = useRef(false);
  function go(to: Stage) {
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
  function change(next: Language) {
    // biome-ignore lint/suspicious/noDocumentCookie: Public locale preference for server rendering.
    document.cookie = `language=${next}; Max-Age=31536000; Path=/; SameSite=Lax`;
    document.documentElement.lang = next;
    language(next);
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
    identify(account.id);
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
          const day = value("birth");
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
          if (password !== value("confirm")) {
            fail(t.mismatch);
            return;
          }
          if (
            Array.from(password).length < 12 ||
            Array.from(password).length > 128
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
  const action =
    step === "login"
      ? t.passwordSignInAction
      : otp
        ? t.signInVerify
        : step === "password"
          ? t.passwordSave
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
      {profile ? (
        <Workspace
          profile={{ ...profile, account_id: accountId }}
          update={display}
          lang={lang}
          change={change}
          logout={logout}
        />
      ) : (
        <main className="flex flex-col min-h-svh max-w-[1320px] mx-auto md:px-10 lg:px-12">
          <header className="flex justify-between items-center px-6 py-4 md:px-0 md:py-7">
            {back[step] ? (
              <button
                type="button"
                className="rounded-full bg-surface-muted size-10 grid place-items-center"
                disabled={busy}
                aria-label={t.back}
                onClick={() => {
                  if (back[step] === "welcome") home();
                  else {
                    if (step === "reset") resetMode(false);
                    go(back[step] ?? "welcome");
                  }
                }}
              >
                <ArrowLeft size={24} strokeWidth={1.5} />
              </button>
            ) : (
              <Image
                src="/logo.svg"
                alt="Simetry"
                width={112}
                height={32}
                className="w-24 md:w-28"
              />
            )}
            {back[step] && !signupStep && (
              <Image
                src="/logo.svg"
                alt="Simetry"
                width={98}
                height={28}
                className="absolute left-1/2 -translate-x-1/2 hidden md:block"
              />
            )}
            {signupStep && (
              <div
                className="mx-4 flex-1 flex gap-1.5 max-w-sm"
                role="progressbar"
                aria-label={t.onboardingProgress}
                aria-valuemin={0}
                aria-valuenow={signupStep}
                aria-valuemax={5}
              >
                {[1, 2, 3, 4, 5].map((i) => (
                  <span
                    key={i}
                    className={`h-1 flex-1 rounded-full ${i <= signupStep ? "bg-accent" : "bg-surface-muted"}`}
                  />
                ))}
              </div>
            )}
            <div className="flex items-center gap-3">
              <Locale lang={lang} change={change} t={t} />
              {member && (
                <button
                  type="button"
                  aria-label={t.signOut}
                  onClick={logout}
                  className="rounded-full p-2 hover:bg-canvas"
                >
                  <LogOut size={19} />
                </button>
              )}
            </div>
          </header>
          <div
            className={`flex flex-1 flex-col md:pb-10 lg:pb-16 ${step === "setup" ? "" : "md:grid md:grid-cols-2 md:gap-10 lg:gap-20"}`}
          >
            {step !== "setup" && (
              <div className={first ? "flex flex-1" : "hidden md:flex"}>
                <Campuses />
              </div>
            )}
            <section
              className={`flex flex-col w-full mx-auto max-w-[500px] ${first ? "md:justify-center" : "max-md:flex-1"}`}
            >
              <div
                className={`w-full px-6 md:px-0 lg:px-5 py-4 ${first ? "" : "md:my-auto"}`}
              >
                {notice && (
                  <p
                    aria-live="polite"
                    className="rounded-xl bg-accent-soft p-4 mb-5 text-sm"
                  >
                    {notice}
                  </p>
                )}
                {first ? (
                  <div className="text-center">
                    <h1 className="text-[clamp(34px,10vw,40px)] md:text-[clamp(40px,4vw,56px)] leading-[1.1] tracking-[-.04em] text-balance">
                      {t.welcomeHeadline}
                    </h1>
                    <p className="text-foreground-muted text-lg leading-[27px] tracking-[-.015em] mt-3 mb-6 text-balance">
                      {t.welcomeBody}
                    </p>
                    <div className="space-y-2">
                      <Button charcoal onClick={() => go("register")}>
                        {t.welcomeAction}
                      </Button>
                      <Button secondary onClick={() => go("login")}>
                        {t.welcomeReturningAction}
                      </Button>
                    </div>
                  </div>
                ) : step === "setup" ? (
                  <Setup
                    t={t}
                    pendingName={name}
                    display={display}
                    expired={() => {
                      setMember(false);
                      home();
                      fail(t.expired);
                    }}
                  />
                ) : step === "loading" ? (
                  <p
                    aria-live="polite"
                    className="animate-pulse rounded-2xl bg-canvas p-10"
                  >
                    {t.busy}
                  </p>
                ) : (
                  <form
                    key={attempt}
                    onSubmit={submit}
                    className="motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-right-4 duration-200"
                  >
                    <fieldset disabled={busy} className="min-w-0">
                      <div
                        className={`flex flex-col gap-2 ${step === "login" || step === "register" ? "" : "max-md:min-h-[calc(100svh-172px)]"}`}
                      >
                        {(step === "register" || otp) && (
                          <Image
                            src={
                              otp
                                ? "/love_letter_still.png"
                                : "/paper_plane_still.png"
                            }
                            alt=""
                            width={80}
                            height={80}
                            className="size-20 [@media(max-height:530px)]:hidden"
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
                              className={link}
                              type="button"
                              disabled={delay > 0}
                              onClick={() => run(() => send(step))}
                            >
                              {delay
                                ? t.resendIn.replace("{seconds}", String(delay))
                                : t.resendCode}
                            </button>
                          </>
                        )}
                        {step === "birthday" && (
                          <>
                            <Title desc={t.signInBirthDateNote}>{t.when}</Title>
                            <input
                              className={field}
                              type="date"
                              aria-label={t.when}
                              name="birth"
                              required
                              min="1900-01-01"
                              defaultValue={birthday}
                            />
                          </>
                        )}
                        {step === "password" && (
                          <>
                            <Title
                              desc={t.passwordMinimum.replace(
                                "{minimum}",
                                "12",
                              )}
                            >
                              {reset
                                ? t.passwordResetTitle
                                : t.passwordCreateTitle}
                            </Title>
                            <Password t={t} />
                            <Password t={t} repeat />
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
                              onChange={(e) =>
                                university(e.target.value.trim())
                              }
                              placeholder={t.campusEmailHint}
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
                              <input required name="name" className={field} />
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
                            <Title>{t.guidelinesTitle}</Title>
                            {[
                              t.guidelinesRespect,
                              t.guidelinesHonest,
                              t.guidelinesSafety,
                            ].map((item) => (
                              <p
                                key={item}
                                className="flex gap-3 text-foreground-secondary"
                              >
                                <CheckCircle2 className="text-accent shrink-0" />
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
                        <div className="pt-4 max-md:mt-auto">
                          <Button
                            busy={busy}
                            disabled={step === "login" && !email}
                          >
                            {step === "register" ? t.continueAction : action}
                          </Button>
                        </div>
                      </div>
                    </fieldset>
                    {(step === "login" || step === "register") && !linking && (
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
                                  className="block p-3 rounded-full border border-divider text-center hover:bg-canvas"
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
                  </form>
                )}
                {error && (
                  <div
                    role="alert"
                    className="rounded-2xl text-sm bg-red-50 text-red-800 p-4 mt-4"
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
              </div>
              {!first && (
                <div className="flex mt-auto justify-center items-center gap-2 text-sm text-foreground-muted py-4">
                  <ShieldCheck size={16} />
                  <a
                    href={`${legal}/support`}
                    className="hover:underline"
                    target="_blank"
                    rel="noreferrer"
                  >
                    {t.legalSupport}
                  </a>
                </div>
              )}
            </section>
          </div>
        </main>
      )}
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
