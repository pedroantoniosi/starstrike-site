import styles from "./index.module.css";
export default function Home() {
  return (
    <div className="flex flex-col gap-4">
      <div className={`${styles.heroContainer} min-h-svh`}>
        <h2 className="bg-yellow-300">Olá mundo</h2>
      </div>

      <div></div>
    </div>
  );
}
