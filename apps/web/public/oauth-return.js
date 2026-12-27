// Entra SPA redirects require the PKCE exchange to originate in the browser.
(async () => {
  const { clientId, verifier, state } = document.body.dataset;
  const fragment = new URLSearchParams(location.hash.slice(1));
  const code = new URLSearchParams(location.search).get("code");
  history.replaceState(null, "", location.pathname);
  try {
    let responseFields;
    if (location.pathname === "/oauth/linkedin") {
      const ticket = fragment.get("ticket");
      if (!ticket || fragment.has("error") || fragment.get("state") !== state)
        throw Error();
      responseFields = { state, ticket };
    } else {
      const response = await fetch(
        "https://login.microsoftonline.com/common/oauth2/v2.0/token",
        {
          method: "POST",
          credentials: "omit",
          redirect: "error",
          signal: AbortSignal.timeout(15000),
          body: new URLSearchParams({
            grant_type: "authorization_code",
            client_id: clientId,
            code_verifier: verifier,
            code,
            redirect_uri: location.origin + location.pathname,
          }),
        },
      );
      if (!response.ok) throw Error();
      const { id_token } = await response.json();
      if (!id_token) throw Error();
      responseFields = { state, id_token };
    }
    const form = document.createElement("form");
    form.method = "POST";
    form.action = location.pathname;
    for (const [name, value] of Object.entries(responseFields)) {
      const field = document.createElement("input");
      field.type = "hidden";
      field.name = name;
      field.value = value;
      form.append(field);
    }
    document.body.append(form);
    form.submit();
  } catch {
    location.replace("/?oauth=failed");
  }
})();
