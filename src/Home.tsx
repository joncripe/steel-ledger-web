import helloThere from "./hello-there.gif";

export function Home() {
  return (
    <main>
      <img src={helloThere} alt="Hello there" width={480} height={240} />
      <h1>The Steel Ledger</h1>
      <p>Something is being forged here.</p>
    </main>
  );
}
