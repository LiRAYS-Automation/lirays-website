---

layout: ../../../layouts/Guide.astro
title: Pages of another site
description: Show live values of the plant in your intranet, your portal or any page of your own.
for: Whoever makes the page, with the administrator of the server
role: "**Users, roles and programs** to create the token, and access to the settings of the server"
time: 20 minutes
---

A page of your own site can show values of the plant, live. For the operators, it is better to draw a [view](/documentation/views/view-editor): it is already there, with its alarms and its permissions.

## 1. Allow the site

A browser does not let a page use another server unless that server says so. In the computer of the server, in `/etc/lirays/settings.yaml`:

```yaml
http:
  allowed_sites: https://intranet.example.com, http://localhost:3000
```

- Each one is exact: `https://`, the name, and the port if it is not 443. `https://example.com` and `https://www.example.com` are two.
- `http://` is only for `localhost`, to try the page while you make it.

Then check the settings and restart:

```bash
sudo lirays-server settings check
```

```bash
sudo systemctl restart lirays
```

## 2. Create a token that can only look

> **Whoever opens the page can read its token**, and do with it all that its role allows.

1. [Create a role](/documentation/people/roles#make-a-role) with only **View**, in only the folders that the page shows.
2. [Create a program account](/documentation/programs/program-accounts) with that role, such as `Intranet`, and its token.

Never use a role that writes. If the page is on the internet, think that those values are public.

## 3. Make the page

This one is whole. Copy it, change the three lines, and open it in your site:

```html
<!doctype html>
<html lang="en">
  <meta charset="utf-8">
  <title>Treated water</title>
  <h1>Treated water</h1>
  <output id="value" style="font-size: 4rem">…</output>
  <p id="state" role="status">Connecting</p>
  <script type="module">
    import { connect } from "https://esm.sh/lirays";

    const ADDRESS = "https://scada.example.com";
    const TOKEN = "cky_...";
    const VARIABLE = "/water/treated_water";

    const value = document.getElementById("value");
    const state = document.getElementById("state");
    try {
      const plant = await connect(ADDRESS, { token: TOKEN });
      for await (const news of await plant.follow(VARIABLE)) {
        if (news.type === "lost") throw news.error;
        value.textContent = news.value?.data.toFixed(1) ?? "—";
        const isGood = news.isCurrent && news.value?.quality === "good";
        value.style.opacity = isGood ? 1 : 0.4;
        state.textContent = isGood ? "Live" : "This value is not trusted now";
      }
    } catch (error) {
      value.style.opacity = 0.4;
      state.textContent = error.message;
    }
  </script>
</html>
```

It loads the package from `esm.sh`, on the internet. In a plant without internet, or for a serious page, install it with `npm install lirays` and put it in your site with your usual tools. See [TypeScript](/documentation/programs/typescript).

**Always show when a value is not trusted.** An old number that looks alive is worse than none.

**Check it.** The value changes by itself. Stop the server for a moment: the number turns pale, and comes back alone.

## If it does not connect

The browser does not tell the page why. Look at these, in this order:

1. **The certificate.** Open the address of the server in the same browser. If it warns, the page cannot connect, because a page has no button to go on. See [Certificate](/documentation/operation/certificate).
2. **The site.** `sudo lirays-server settings show` says which ones are allowed. The address of your page has to be the same, with its port.
3. **The local network.** When a page of the internet looks for a server of the plant, Chrome asks the person whether to allow it. If they said no, it is changed in the settings of that site, at the left of the address.

## What it cannot do

- **Log in as a person.** Being logged in to LiRAYS Scada in the same browser gives nothing to a page of another site.
- **Put a view of LiRAYS Scada inside another page.** The browser refuses it, so that no other site can make somebody press a button of the plant without knowing it.

## Related pages

- [Program accounts](/documentation/programs/program-accounts).
- [Security](/documentation/traceability/security).
