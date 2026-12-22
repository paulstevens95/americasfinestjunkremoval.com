# America's Finest Junk Removal

[View the live site](https://americasfinestjunkremoval.com/)

A static Jekyll site. GitHub Pages builds it on every push to `master`.

## Where to change things

| Change | File |
|---|---|
| Prices | `_data/prices.yml` (also check the price sentences at the top of the matching page) |
| Phone, service area, cities, payment | `_data/business.yml` |
| Menu and footer links | `_data/nav.yml` |
| Words on a page | The matching `.html` file, such as `mattress.html` |
| Colors and layout | `css/site.css` |
| Google Analytics ID | `ga_id` in `_config.yml` |

Original logos and photos are in `_originals/`, which isn't published.

## Preview locally

```bash
bundle install && bundle exec jekyll serve
```
