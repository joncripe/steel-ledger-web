import helloThere from "./hello-there.gif";
import helloThereStill from "./hello-there-still.webp";

export function Home() {
  return (
    <main>
      <picture>
        <source
          media="(prefers-reduced-motion: reduce)"
          srcSet={helloThereStill}
        />
        <img src={helloThere} alt="Hello there" width={480} height={240} />
      </picture>
      <h1>The Steel Ledger</h1>
      <p>Something is being forged here.</p>
    </main>
  );
}
