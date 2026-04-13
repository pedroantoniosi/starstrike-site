import styles from "./index.module.css";
export default function Home() {
  return (
    <div className="flex flex-col gap-4">
      <section className={`${styles.heroContainer} min-h-svh`}>
        <h2 className="bg-yellow-300">Olá mundo</h2>
      </section>

      <section>
        <h2 className="text-center text-white text-2xl">Ultimas Noticcias</h2>
        <div className="flex flex-col"></div>
      </section>

      <section>
        <h2 className="text-center text-white text-2xl">
          Lorem ipsum dolor sit amet consectetur.
        </h2>
        <img src="/src/assets/bike.webp" alt="" />
      </section>
    </div>
  );
}
