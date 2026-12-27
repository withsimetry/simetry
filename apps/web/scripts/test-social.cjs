const assert = require("node:assert/strict"),
  fs = require("node:fs");
const { chromium } = require("playwright");
const { spawn } = require("node:child_process");
const { once } = require("node:events");
const http = require("node:http");
let revealed = true,
  remaining = 2;
const { WebSocketServer } = require("ws");
let tier = "prime",
  incognito = false,
  video = false,
  expiry = "2099-01-01T00:00:00Z";
let applePayload, linkedinPayload;
const videoSample = "scripts/fixtures/blue.mp4";
const sample = "public/plans/plan_hangout_1.jpg";
const me = {
  display_name: "Tessa",
  account_id: "self",
  campus_id: "ui",
  photo_ids: ["hero"],
  visible: true,
  bio: "Hello",
  details: {
    intents: ["dating", "plans"],
    gender: "woman",
    interested_in: ["man"],
    looking_for: ["long_term"],
    interests: ["running", "coffee", "reading"],
  },
};
const person = {
  ...me,
  display_name: "Raka",
  account_id: "other",
  campus_id: "nus",
  photo_id: "hero",
  bio: "Usually somewhere between the library and the climbing gym.",
  details: { ...me.details, gender: "man", interested_in: ["woman"] },
};
const plans = ["study", "concert", "hangout", "sport"].map((category, i) => ({
  category,
  id: `p${i}`,
  title: [
    "Coffee and a study session",
    "Live music after class",
    "Weekend picnic",
    "Badminton doubles",
  ][i],
  place: ["Central Library", "North Hall", "Campus Park", "Sports Centre"][i],
  host: { ...person, display_name: ["Raka", "Ella", "Keen", "Noah"][i] },
  spots: i + 2,
  status: "open",
  my_role: "none",
}));
const threads = new Map();
let seed = [
    {
      id: "m1",
      body: "See you at the library?",
      sequence: "1",
      sender_id: "other",
      sent_at: "2026-12-27T09:11:00Z",
    },
  ],
  approved = false,
  liked = false,
  reported = false,
  blocked = false,
  failed = false,
  oldKey = "",
  retries = 0,
  seen = false;
const server = http
  .createServer(async (req, res) => {
    const u = new URL(req.url, "http://localhost"),
      path = u.pathname.slice(4),
      meth = req.method;
    const room = path.split("/").slice(0, 2).join("/");
    if (!threads.has(room)) threads.set(room, [...seed]);
    const msgs = threads.get(room);
    const chunks = [];
    for await (const c of req) chunks.push(c);
    const body =
      req.headers["content-type"] === "application/json"
        ? JSON.parse(Buffer.concat(chunks))
        : {};
    let out = {};
    if (
      !path.startsWith("auth/") &&
      req.headers.authorization !== "Bearer test"
    )
      res.statusCode = 401;
    else if (path === "auth/continue/provider") {
      assert(
        ["apple", "linkedin", "google", "microsoft"].includes(body.provider),
      );
      if (body.provider === "apple") applePayload = body;
      if (body.provider === "linkedin") linkedinPayload = body;
      out = { signup_grant: "mock-private-grant", suggested_name: "Test only" };
    } else if (path === "auth/password/session")
      out = { session_token: "test" };
    else if (path === "billing/entitlements")
      out = { entitlements: { tier, expires_at: expiry } };
    else if (path === "discovery/privacy") {
      if (meth === "PUT") incognito = body.privacy.incognito;
      out = { privacy: { incognito } };
    } else if (path === "profile/photo-insights") {
      assert.equal(tier, "prime");
      out = {
        unlocked: true,
        minimum_decisions: 5,
        photos: [{ photo_id: "hero", likes: 6, decisions: 10 }],
        totals: { seen: 20, liked: 11, matches: 5 },
      };
    } else if (path.endsWith("/media/clip")) {
      res.setHeader("content-type", "video/mp4");
      return res.end(fs.readFileSync(videoSample));
    } else if (path === "account")
      out = {
        account: { id: "self", guidelines_accepted: true, campus_id: "ui" },
      };
    else if (path === "profile") {
      if (meth === "PUT") Object.assign(me, body);
      out = { profile: me };
    } else if (path === "photos/hero" || path.includes("/media/")) {
      res.setHeader("content-type", "image/jpeg");
      return res.end(fs.readFileSync(sample));
    } else if (path === "plans" && meth === "GET")
      out = {
        plans: plans.filter(
          (p) =>
            (!u.searchParams.has("mine") || p.my_role === "host") &&
            (!u.searchParams.has("categories") ||
              p.category === u.searchParams.get("categories")),
        ),
      };
    else if (path === "plans") {
      const plan = {
        ...body,
        id: "newid",
        host: me,
        status: "open",
        my_role: "host",
        requests: [{ ...person, note: "Count me in" }],
      };
      plans.push(plan);
      out = { plan };
    } else if (path.endsWith("/messages") || path.endsWith("/media")) {
      if (meth === "POST") {
        const key = body.idempotency_key || req.headers["idempotency-key"];
        assert(/^[a-f0-9]{32}$/.test(key));
        if (body.body === "Hi there" && !failed) {
          failed = true;
          oldKey = key;
          res.statusCode = 503;
        } else {
          if (body.body === "Hi there") {
            assert.equal(key, oldKey);
            retries++;
          }
          const clip = req.headers["content-type"] === "video/mp4";
          if (clip) {
            assert.deepEqual(
              Buffer.concat(chunks),
              fs.readFileSync(videoSample),
            );
            video = true;
          }
          const message = {
            id: `m${msgs.length + 1}`,
            sequence: String(msgs.length + 1),
            sender_id: "self",
            body: body.body || "",
            sent_at: new Date().toISOString(),
            ...(body.body
              ? {}
              : clip
                ? { media_id: "clip", media_type: "video/mp4" }
                : { media_id: "file", media_type: "image/jpeg" }),
          };
          msgs.push(message);
          out = { message };
        }
      } else {
        const n = Number(u.searchParams.get("page_token") || 0);
        out = {
          messages: msgs.slice(n, n + 1),
          next_page_token: msgs.length > n + 1 ? String(n + 1) : "",
        };
      }
    } else if (path.endsWith("/read")) {
      if (meth === "PUT") seen = true;
      out = { receipts: [] };
    } else if (path.startsWith("plans/")) {
      const p = plans.find((p) => p.id === path.split("/")[1]);
      if (path.endsWith("/lock")) p.status = "locked";
      if (path.endsWith("/requests")) p.my_role = "requested";
      if (path.endsWith("/other")) {
        approved = body.accept;
        p.requests = [];
        p.members = [person];
      }
      out = { plan: p };
    } else if (path === "likes/received")
      out = { total: 1, revealed, profiles: [person] };
    else if (path === "discovery")
      out = { profiles: liked ? [] : [person], likes_remaining: remaining };
    else if (path === "discovery/filters")
      out = { filters: body.filters || {} };
    else if (path === "likes") {
      liked = true;
      out = { match: { id: "room" } };
    } else if (path === "matches")
      out = { matches: [{ id: "room", partner_id: "other" }] };
    else if (path === "profiles/other") out = { profile: person };
    else if (path === "conversations/summaries")
      out = {
        conversations: [
          { room_id: "room", unread: true, last_message: seed[0] },
        ],
      };
    else if (path === "faculties") out = { faculties: [] };
    else if (path === "reports") reported = true;
    else if (path === "blocks") blocked = true;
    else {
      console.log("unexpected", path);
      res.statusCode = 404;
    }
    res.setHeader("content-type", "application/json");
    res.end(JSON.stringify(out));
  })
  .listen(0, "127.0.0.1");
const sockets = new WebSocketServer({ server });
let direct;
sockets.on("connection", (socket, req) => {
  assert.equal(req.headers.authorization, "Bearer test");
  if (req.url.startsWith("/v1/matches/room/live?")) direct = socket;
});
(async () => {
  await once(server, "listening");
  const app = spawn(
    process.execPath,
    [
      require.resolve("next/dist/bin/next"),
      "start",
      "--hostname",
      "127.0.0.1",
      "--port",
      "3219",
    ],
    {
      env: {
        ...process.env,
        VERCEL: "",
        VERCEL_ENV: "",
        OAUTH_GOOGLE_CLIENT_ID: "local-test",
        OAUTH_MICROSOFT_CLIENT_ID: "local-test",
        OAUTH_APPLE_CLIENT_ID: "local-test",
        OAUTH_LINKEDIN_CLIENT_ID: "local-test",
        OAUTH_LINKEDIN_GATEWAY_CALLBACK: "https://gateway.invalid/callback",
        VERCEL_URL: "",
        SIMETRY_WEB_ORIGIN: "http://127.0.0.1:3219",
        SIMETRY_API_URL: `http://127.0.0.1:${server.address().port}`,
      },
      stdio: ["ignore", "pipe", "inherit"],
    },
  );
  let b;
  try {
    await new Promise((resolve, reject) => {
      app.once("exit", () =>
        reject(Error("Start failed. Build the web app first.")),
      );
      app.stdout.on("data", (chunk) => {
        if (chunk.toString().includes("Ready")) resolve();
      });
    });
    b = await chromium.launch({
      channel: process.env.CHROME_CHANNEL || "chrome",
    });
    const p = await (
      await b.newContext({ viewport: { width: 1366, height: 850 } })
    ).newPage();
    p.setDefaultTimeout(5000);
    const errors = [];
    p.on("pageerror", (e) => {
      errors.push(e.message);
      console.log(e.message);
    });
    const button = (name) =>
      p.getByRole("button", { name, exact: true }).first().click();
    // The menu's name may carry a count: "Chats, 1".
    const tab = (name) =>
      p
        .getByRole("navigation")
        .getByRole("link", { name: new RegExp(`^${name}( \\d+)?$`) })
        .click();
    const openLink = (name) =>
      p.getByRole("link", { name, exact: true }).first().click();
    const write = async (words) => {
      await p.getByPlaceholder("Write a message").fill(words);
      await button("Send");
    };
    const visible = (s) =>
      p
        .getByText(s, { exact: true })
        .filter({ visible: true })
        .first()
        .waitFor();
    const shot = async (name) => {
      await p.waitForTimeout(440);
      if (process.env.SCREENSHOTS)
        await p.screenshot({ path: `${process.env.SCREENSHOTS}/${name}.png` });
      assert(
        await p.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        name,
      );
    };
    try {
      await p.goto("http://127.0.0.1:3219/", { waitUntil: "networkidle" });
      const origin = "http://127.0.0.1:3219";
      const jwt = (nonce, aud = "local-test") =>
        "mock." +
        Buffer.from(JSON.stringify({ nonce, aud })).toString("base64url") +
        ".mock";
      const headers = { Origin: origin };
      const maxRedirects = 0;
      for (const provider of ["google", "microsoft", "apple", "linkedin"]) {
        const path = `${origin}/oauth/${provider}`;
        const google = provider === "google";
        let transactionCookie = "";
        const begin = async () => {
          if (google)
            return (
              await p.request.post(`${path}?start=1`, { headers })
            ).json();
          const start = await p.request.get(`${path}?start=1`, {
            maxRedirects,
          });
          if (provider === "apple" || provider === "linkedin")
            transactionCookie =
              start.headers()["set-cookie"]?.split(";", 1)[0] ?? "";
          return Object.fromEntries(
            new URL(start.headers().location).searchParams,
          );
        };
        const post = (state, id_token, from = origin, cookie = "") =>
          p.request.post(path, {
            form: { state, id_token, code: "mock" },
            headers: { Origin: from, ...(cookie ? { Cookie: cookie } : {}) },
            maxRedirects,
          });
        const failed = async (r) =>
          assert.equal((await r).headers().location, `${origin}/?oauth=failed`);
        if (google || provider === "microsoft") {
          const initial = await begin();
          await failed(
            post(initial.state, jwt(initial.nonce), "https://invalid.example"),
          );
          await failed(post(initial.state, jwt(initial.nonce, "wrong")));
          const next = await begin();
          await failed(post(next.state, jwt("wrong")));
        }
        const {
          state,
          nonce,
          client_id,
          response_type,
          response_mode,
          scope,
          redirect_uri,
          code_challenge,
          code_challenge_method,
        } = await begin();
        assert(state);
        assert.equal(client_id, "local-test");
        if (provider === "apple") {
          assert.equal(response_type, "code id_token");
          assert.equal(response_mode, "form_post");
          assert.equal(scope, "name email");
          assert.equal(redirect_uri, path);
          assert(nonce);
          assert(transactionCookie.startsWith("__Host-simetry-oauth="));
          await failed(
            post(
              state,
              jwt(nonce, "wrong"),
              "https://appleid.apple.com",
              transactionCookie,
            ),
          );
          await failed(
            post(
              state,
              jwt("wrong"),
              "https://appleid.apple.com",
              transactionCookie,
            ),
          );
        }
        await failed(
          p.request.get(`${path}?state=wrong&code=invalid`, { maxRedirects }),
        );
        const finish = () =>
          provider === "linkedin"
            ? p.request.post(path, {
                headers,
                form: { state, ticket: "mock" },
                maxRedirects,
              })
            : post(
                state,
                jwt(nonce),
                provider === "apple" ? "https://appleid.apple.com" : origin,
                provider === "apple" ? transactionCookie : "",
              );
        if (provider === "linkedin") {
          assert(state.startsWith("web."));
          const transaction = JSON.parse(
            decodeURIComponent(
              transactionCookie.slice(transactionCookie.indexOf("=") + 1),
            ),
          );
          assert.equal(transaction.state, state);
          assert.equal(
            state.slice("web.".length),
            require("node:crypto")
              .createHash("sha256")
              .update(transaction.verifier)
              .digest("base64url"),
          );
          const callback = await p.context().newPage();
          await callback.route(`${origin}/?oauth=done`, (r) =>
            r.fulfill({ body: "done" }),
          );
          await callback.goto(`${path}#ticket=mock&state=${state}`);
          await callback.waitForURL(`${origin}/?oauth=done`, { timeout: 5000 });
          assert.equal(linkedinPayload.provider, "linkedin");
          assert.equal(
            linkedinPayload.id_token,
            `mock.${transaction.verifier}`,
          );
          await callback.close();
        } else if (provider === "microsoft") {
          assert.equal(code_challenge_method, "S256");
          const tab = await p.context().newPage();
          await tab.route("https://login.microsoftonline.com/**", (route) => {
            const body = new URLSearchParams(route.request().postData());
            assert.equal(
              require("node:crypto")
                .createHash("sha256")
                .update(body.get("code_verifier"))
                .digest("base64url"),
              code_challenge,
            );
            assert.equal(body.get("redirect_uri"), path);
            assert(!body.has("client_secret"));
            return route.fulfill({
              json: { id_token: jwt(nonce) },
              headers: { "Access-Control-Allow-Origin": origin },
            });
          });
          await tab.route(`${origin}/?oauth=done`, (r) =>
            r.fulfill({ body: "done" }),
          );
          await tab.goto(`${path}?code=mock&state=${state}`);
          await tab.waitForURL(`${origin}/?oauth=done`, { timeout: 5000 });
          await tab.close();
        } else {
          assert.equal(
            (await finish()).headers().location,
            `${origin}/?oauth=done`,
            `${provider} callback did not complete`,
          );
          if (provider === "apple") {
            assert.equal(applePayload.authorization_code, "mock");
            assert.equal(applePayload.id_token, jwt(nonce));
            transactionCookie = "";
          }
        }
        const resume = await p.request.post(`${origin}/api/resume`, {
          headers,
          data: {},
        });
        assert.deepEqual(await resume.json(), {
          providerSignup: true,
          suggested_name: "Test only",
        });
        await failed(finish());
      }
      await p.route("https://accounts.google.com/**", (r) =>
        r.fulfill({
          contentType: "application/javascript",
          body: 'window.google={accounts:{id:{initialize(){},renderButton(node){node.textContent="Google mock"}}}}',
        }),
      );
      assert.equal(
        (
          await p.request.post(`${origin}/api/live?room=matches/room`, {
            headers: { Origin: origin },
          })
        ).status(),
        401,
      );
      await button("I have an account");
      await visible("Google mock");
      await p.fill("input[type=email]", "test@example.org");
      await p.fill("[name=password]", "fake-password");
      await button("Sign in");
      await p.waitForURL(`${origin}/date`);
      await visible("Raka");
      await tab("Friends");
      await visible(plans[0].title);
      await shot("friends");
      await p.setViewportSize({ width: 390, height: 844 });
      await shot("mobile");
      await button("Study");
      await visible(plans[0].title);
      await p.getByText(plans[0].title).click();
      await p.fill("textarea", "Please add me");
      await button("Ask to join");
      await visible("Waiting for the host");
      await tab("Friends");
      await openLink("New plan");
      await p.getByLabel("Title").fill("Book club");
      await button("Post plan");
      await visible("Count me in");
      await button("Accept");
      await button("Lock it in with 1");
      await button("Lock it in");
      await button("Open group chat");
      await visible(seed[0].body);
      assert(approved);
      await write("Hello group");
      await visible("Hello group");
      assert(seen);
      // A conversation takes a phone's whole screen; its way out is Back.
      await openLink("Back");
      await tab("Liked You");
      await p
        .getByText("Raka", { exact: true })
        .filter({ visible: true })
        .first()
        .click();
      await shot("liked");
      await tab("Date");
      await visible("Raka");
      await shot("date");
      // Decisions must remain visible without covering the bio on small screens.
      for (const [width, height] of [
        [375, 812],
        [768, 1024],
        [1024, 768],
        [1280, 800],
        [1440, 900],
        [1920, 1080],
        [390, 844],
      ]) {
        await p.setViewportSize({ width, height });
        const like = await p
          .getByRole("button", { name: "Like", exact: true })
          .boundingBox();
        const box = await p.getByRole("navigation").boundingBox();
        const nav = box && { ...box, right: box.x + box.width };
        const bio = await p
          .getByText(person.bio, { exact: true })
          .boundingBox();
        assert(like && nav && bio);
        assert(like.y >= 0 && like.y + like.height <= height, String(width));
        if (width < 768) {
          assert(like.y + like.height <= bio.y && bio.y < nav.y);
        } else {
          // Beside the menu, and never over the words.
          assert(like.x > nav.right && bio.x > nav.right, String(width));
          assert(
            like.y + like.height <= bio.y || bio.y + bio.height <= like.y,
            String(width),
          );
        }
      }
      await button("Filters");
      await p.getByLabel("Minimum height (cm)", { exact: true }).fill("175");
      await p.getByLabel("Maximum height (cm)", { exact: true }).fill("160");
      assert(
        await p.getByRole("button", { name: "Save", exact: true }).isDisabled(),
      );
      await p.getByLabel("Maximum height (cm)", { exact: true }).fill("186");
      await button("Save");
      await button("Like");
      await button("Say hello");
      await visible(seed[0].body);
      assert.equal(await p.getByText("Hello group").count(), 0);
      await write("Hi there");
      await button("Retry sending");
      await visible("Hi there");
      await p
        .getByRole("button", { name: "Retry sending", exact: true })
        .waitFor({ state: "hidden" });
      await p
        .getByText("Sending", { exact: true })
        .waitFor({ state: "hidden" });
      assert.equal(retries, 1);
      assert.equal(await p.getByText("Hi there", { exact: true }).count(), 1);
      await shot("thread");
      await p.setViewportSize({ width: 1366, height: 850 });
      await shot("chats");
      assert(direct);
      const incoming = {
        id: "remote",
        sequence: "3",
        body: "New live message",
        sent_at: new Date().toISOString(),
        sender_id: "other",
      };
      threads.get("matches/room").push(incoming);
      direct.send(JSON.stringify(incoming));
      await p
        .getByText(incoming.body, { exact: true })
        .last()
        .waitFor({ timeout: 2200 });
      assert.equal(
        (
          await p.request.post(`${origin}/api/live?room=matches/room`, {
            headers: { Origin: "https://example.invalid" },
          })
        ).status(),
        403,
      );
      assert.equal(
        (
          await p.request.post(
            `${origin}/api/live?room=matches/room&after=invalid`,
            { headers: { Origin: origin } },
          )
        ).status(),
        400,
      );
      const uploaded = p.waitForResponse((r) =>
        r.url().includes("media%2Ffile"),
      );
      await p.locator("input[type=file]").setInputFiles(sample);
      await button("Send photo");
      await uploaded;
      assert(threads.get("matches/room").at(-1).media_id);
      await p.locator("input[type=file]").setInputFiles({
        name: "big.mp4",
        mimeType: "video/mp4",
        buffer: Buffer.alloc(4194305),
      });
      await visible("Use an MP4 or MOV up to 4 MiB.");
      assert(!video);
      await p.locator("input[type=file]").setInputFiles(videoSample);
      await button("Send video");
      await p.locator("ol video").waitFor();
      await p.waitForFunction(
        () => document.querySelector("ol video")?.readyState >= 1,
      );
      assert(video);
      await button("More: Raka");
      await p.getByRole("button", { name: /^Report/ }).click();
      await button("Harassment");
      await visible("Thanks. We will take a look.");
      assert(reported);
      await button("More: Raka");
      await p.getByRole("button", { name: /^Block/ }).click();
      await button("Block");
      await visible("Choose a conversation");
      assert(blocked);
      // Links from the hash version of the app still open.
      await p.goto(`${origin}/#chats/plans/newid`);
      await p.waitForURL(`${origin}/chats/plans/newid`);
      await visible("Hello group");
      await tab("Profile");
      await openLink("Edit profile");
      await p.getByLabel("About me").fill("Bio updated");
      await button("Save");
      await visible("Bio updated");
      await p
        .getByRole("main")
        .getByRole("link", { name: /Membership/ })
        .click();
      await visible("Simetry Prime");
      await visible("60%");
      await p.getByRole("switch").press("Space");
      await p.waitForFunction(
        () => document.querySelector("[role=switch]")?.checked,
      );
      assert(incognito);
      await shot("membership");
      await p.setViewportSize({ width: 390, height: 844 });
      await shot("membership-mobile");
      await p.setViewportSize({ width: 1366, height: 850 });
      tier = "plus";
      await button("Refresh status");
      await visible("Simetry Plus");
      assert.equal(await p.getByRole("switch").count(), 0);
      expiry = "2000-01-01T00:00:00Z";
      await button("Refresh status");
      await visible("Free");
      assert.equal(await p.getByText("60%").count(), 0);
      await tab("Profile");
      await visible("Bio updated");
      revealed = false;
      liked = false;
      remaining = 0;
      await p.reload({ waitUntil: "networkidle" });
      await tab("Liked You");
      await visible(
        "Open the Simetry mobile app to subscribe or manage your plan.",
      );
      assert.equal(await p.getByText("Raka", { exact: true }).count(), 0);
      await tab("Date");
      await p
        .getByText("No likes left for now. Try again later.")
        .filter({ visible: true })
        .waitFor();
      assert(
        await p.getByRole("button", { name: "Like", exact: true }).isDisabled(),
      );
      await tab("Settings");
      await p.getByRole("switch", { name: /Show me in Date/ }).press("Space");
      await p.waitForFunction(
        () => !document.querySelector("[role=switch]").checked,
      );
      await tab("Profile");
      await visible("Your profile is hidden from Date");
      await tab("Date");
      await visible("Your profile is hidden from Date");
      await tab("Profile");

      for (const lang of ["id", "ms", "en"]) {
        await p.locator('nav a[href="/settings"]').click();
        await p.locator("select").selectOption(lang);
        await p.locator('nav a[href="/friends"]').last().click();
        await visible(plans[0].title);
        for (const width of [320, 390, 768, 1024, 1440]) {
          await p.setViewportSize({ width, height: 820 });
          await p.waitForTimeout(70);
          assert(
            await p.evaluate(
              () => document.documentElement.scrollWidth <= innerWidth,
            ),
            lang + width,
          );
        }
      }
      for (const path of [
        "../account",
        "plans/../../account",
        "auth/session",
        "moderation/reports",
        "plans/room?unknown=1",
      ]) {
        const r = await p.request.post(
          `http://127.0.0.1:3219/api/social?path=${encodeURIComponent(path)}`,
          { headers: { Origin: "http://127.0.0.1:3219" }, data: {} },
        );
        assert([400, 404].includes(r.status()), path);
      }
      assert.deepEqual(errors, []);
      console.log("Social flow passed");
    } catch (e) {
      console.log(e.message, await p.locator("body").innerText());
      console.log(e.stack.slice(-380));
      process.exitCode = 1;
    }
  } finally {
    await b?.close();
    app.kill();
    for (const socket of sockets.clients) socket.terminate();
    sockets.close();
    server.close();
  }
})();
