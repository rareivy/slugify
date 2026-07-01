# slugify

Convert strings to URL-friendly slugs. Handles Unicode, diacritics, and special characters. Zero dependencies.

## Install

```bash
npm install
```

## Usage

```js
const slugify = require('./src');

slugify('Hello World');                    // 'hello-world'
slugify('Héllo Wörld');                    // 'hello-world'
slugify('Rock & Roll');                    // 'rock-and-roll'
slugify('café résumé');                    // 'cafe-resume'
slugify('Hello', { separator: '_' });      // 'hello_world'
slugify('Keep It', { lowercase: false });  // 'Keep-It'
slugify('Long title here', { maxLength: 10 }); // 'long-title'
```

## Options

| Option | Default | Description |
|--------|---------|-------------|
| `separator` | `'-'` | Word separator character |
| `lowercase` | `true` | Convert to lowercase |
| `maxLength` | `0` | Max slug length (0 = unlimited) |

## Character mappings

| Input | Output |
|-------|--------|
| `à á â ã ä å` | `a` |
| `è é ê ë` | `e` |
| `ñ` | `n` |
| `ß` | `ss` |
| `&` | `and` |
| `@` | `at` |

## Test

```bash
npm test
```

## License

MIT
