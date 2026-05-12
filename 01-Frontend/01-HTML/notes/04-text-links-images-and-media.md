# Text, Links, Images, and Media

HTML should describe the meaning of text and media, not just how they look.

## Headings

Use headings to create a logical outline.

```
<h1>HTML Study Guide</h1>
<h2>Text Elements</h2>
<h3>Inline Semantics</h3>
```

Rules:

- Use one main h1 for the page topic.
- Do not choose headings only for size.
- Avoid skipping levels for visual reasons.

## Paragraphs and Breaks

Use p for paragraphs:

```
<p>HTML gives structure to content.</p>
```

Use br only for meaningful line breaks, such as postal addresses or poetry:

```
<p>
  42 Market Road<br>
  Pune, Maharashtra
</p>
```

Use hr for a thematic break between sections:

```
<hr>
```

## Generic Grouping

Use semantic elements first. Use generic grouping when no better semantic element exists.

div is block-level generic grouping:

```
<div class="product-card">
  <h2>Keyboard</h2>
  <p>Compact mechanical keyboard.</p>
</div>
```

span is inline generic grouping:

```
<p>Price: <span class="price">$49</span></p>
```

## Preformatted Text

Use pre when whitespace matters.

```
<pre>
HTML
  head
  body
</pre>
```

For code, combine pre and code:

```
<pre><code>&lt;h1&gt;Hello&lt;/h1&gt;</code></pre>
```

## Inline Semantic Tags

| Element | Meaning |
| --- | --- |
| strong | Strong importance |
| b | Attention without extra importance |
| em | Stress emphasis |
| i | Alternate voice, term, idiom, or technical phrase |
| mark | Highlighted or relevant text |
| sub | Subscript |
| sup | Superscript |
| abbr | Abbreviation |
| dfn | Defining instance of a term |
| cite | Title of a creative work |
| address | Contact information |

Examples:

```
<p><strong>Warning:</strong> Save your work before closing.</p>
<p>The word <em>must</em> changes the meaning of the rule.</p>
<p><abbr title="HyperText Markup Language">HTML</abbr> structures webpages.</p>
<p>Water is H<sub>2</sub>O.</p>
<p>2<sup>4</sup> equals 16.</p>
```

## Deleted, Inserted, and Inaccurate Text

Use these when showing changes:

```
<p>Price: <del>$99</del> <ins>$79</ins></p>
<p><s>This event is sold out.</s></p>
```

- del: removed content.
- ins: added content.
- s: no longer accurate or relevant.

## Quotations and Citations

Short inline quote:

```
<p>The guide says <q>choose elements for meaning</q>.</p>
```

Block quote:

```
<blockquote cite="https://example.com/article">
  <p>Semantic markup helps tools understand the page.</p>
</blockquote>
```

Cite a work:

```
<p>Read <cite>HTML: The Living Standard</cite> for specification detail.</p>
```

## Links

Basic link:

```
<a href="about.html">About us</a>
```

External link:

```
<a href="https://developer.mozilla.org/" target="_blank" rel="noopener">
  MDN Web Docs
</a>
```

Email and phone:

```
<a href="mailto:hello@example.com">hello@example.com</a>
<a href="tel:+911234567890">+91 12345 67890</a>
```

Fragment link:

```
<a href="#pricing">View pricing</a>
<section id="pricing">
  <h2>Pricing</h2>
</section>
```

Good link text:

```
<a href="forms-guide.html">Read the forms guide</a>
```

Weak link text:

```
<a href="forms-guide.html">Click here</a>
```

## Images

Basic image:

```
<img src="images/team.jpg" alt="Three students building a webpage together">
```

Decorative image:

```
<img src="images/divider.png" alt="">
```

Use empty alt only when the image adds no information.

Set dimensions to reduce layout shift:

```
<img
  src="images/product.jpg"
  alt="Blue insulated water bottle"
  width="600"
  height="400"
>
```

## img vs figure

Use img alone when the image sits naturally inside content.

Use figure when the image and caption form a self-contained unit.

```
<figure>
  <img src="images/html-dom.png" alt="Diagram of an HTML document tree">
  <figcaption>HTML is parsed into a document tree.</figcaption>
</figure>
```

## Audio and Video

Audio:

```
<audio controls>
  <source src="intro.mp3" type="audio/mpeg">
  <source src="intro.ogg" type="audio/ogg">
  Your browser does not support the audio element.
</audio>
```

Video:

```
<video controls width="640" poster="lesson-cover.jpg">
  <source src="lesson.mp4" type="video/mp4">
  <track src="captions.vtt" kind="captions" srclang="en" label="English">
  Your browser does not support the video element.
</video>
```

Good media habits:

- Add controls unless you provide a custom accessible controller.
- Add captions for spoken video.
- Avoid autoplay with sound.
- Use poster images for video previews.

## Check Yourself

1. When should you use strong instead of b?
2. What makes link text accessible?
3. How do you decide image alt text?
4. When is figure better than only img?

