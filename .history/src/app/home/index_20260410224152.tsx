import styles from "./index.module.css";
export default function Home() {
  return (
    <>
      <div className={`${styles.heroContainer} min-h-svh bg-red-500`}>
        <h2 className="bg-yellow-300">Olá mundo</h2>
      </div>
    </>
  );
}
