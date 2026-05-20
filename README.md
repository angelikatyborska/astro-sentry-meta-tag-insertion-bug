# Sentry meta tag insertion bug

Sentry Astro inserts `<meta name="sentry-route-name">` tag after instances of the `<head>` string in the page's HTML source in data attributes.

To reproduce, `npm install`, `npm run dev` and navigate to `http://localhost:4321/foo`.

If you hover over the code block rendered by Astro Starlight, you'll see unexpected content.

![](./SCR-20260520-ncnd.png)

## HTML comparison

This is a HTML snippet of the above component as it is rendered when Sentry is not included in the project:
```html
<button title="Copy to clipboard" data-copied="Copied!" data-code="<!DOCTYPE html><html>  <head>    <meta charset=&#x22;UTF-8&#x22;><title>{% block title %}Welcome to Storyblok!{% endblock %}</title>    {% block stylesheets %}    {% endblock %}    {% block javascripts %}    {% endblock %}  </head>  <body>    <div class=&#x22;container&#x22;>      {% block body %}{% endblock %}    </div>  </body></html>"><div></div></button>
```

Same component snippet with Sentry included in the project:
```html
<button title="Copy to clipboard" data-copied="Copied!" data-code="<!DOCTYPE html><html>  <head><meta name="sentry-route-name" content="%2F%5B...slug%5D"/>    <meta charset=&#x22;UTF-8&#x22;><title>{% block title %}Welcome to Storyblok!{% endblock %}</title>    {% block stylesheets %}    {% endblock %}    {% block javascripts %}    {% endblock %}  </head>  <body>    <div class=&#x22;container&#x22;>      {% block body %}{% endblock %}    </div>  </body></html>"><div></div></button>
```
