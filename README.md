# Factory Test App

This small Node.js app gives maintainers a place to test automated pull request delivery using synthetic examples. It capitalizes the first character of your input and counts words as you type. All text stays in your browser.

## Try it locally

Use Node.js 22 or later with npm and Git. The app has no dependencies to install.

```sh
git clone https://github.com/prumod/factory-test-public.git
cd factory-test-public
npm test
npm start
```

Open [localhost on port 3000](http://localhost:3000) and enter `hello world`. The app shows `Hello world` and a word count of `2`. Stop it with Ctrl+C. Set `PORT` to choose another port.

## Use the helpers

```sh
node --input-type=module -e "import { capitalize, wordCount } from './src/strings.js'; console.log(capitalize('hello world'), wordCount('hello world'))"
```

[The string helpers](src/strings.js) take a string. `capitalize` preserves whitespace and the rest of the text. `wordCount` treats runs of whitespace as separators. Both accept empty input.

## Contributing

Use synthetic examples only. See [Contributing](CONTRIBUTING.md) for the checks and [Security](SECURITY.md) for private reporting. The app is a test fixture and is not published to npm.

## License

[MIT](LICENSE)
