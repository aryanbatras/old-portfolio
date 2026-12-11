import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
        <title>Aryan Batra — First Portfolio</title>
        <meta
          name="description"
          content="The first Three.js portfolio by Aryan Batra, preserved. A scroll-driven scene, a car, and the work that came before the current site."
        />
      </Head>
      <body className="antialiased">
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
