import styles from './Body.module.css'

export const Body = () => {
    return (
    <div className={styles.container}>
        <div className={styles.grid}>
            <div className={styles.card}>
                <img src="https://cs11.pikabu.ru/post_img/2020/11/20/10/og_og_1605888899240474143.jpg" alt="foto-grazhdanskaya-oborona" className={styles.image}/>
                <h2 className={styles.title}>Гражданская оборона</h2>
                <p className={styles.text}>«Гражданская оборона» (известная также в сокращении как «ГрОб» и «ГО») — советская и российская рок-группа, основанная 8 ноября 1984 года в Омске Егором Летовым и Константином Рябиновым, наиболее яркий представитель сибирского панк-рока.</p>
            </div>
            <div className={styles.card}>
                <img src="https://avatars.mds.yandex.net/i?id=59e8824cfcc0250a1f5a50209c50d9a4_l-5238336-images-thumbs&n=13" alt="foto-egor-i-op" className={styles.image}/>
                <h2 className={styles.title}>Егор и Оп</h2>
                <p className={styles.text}>«Егор и Оп» — советский и российский психоделический рок-проект. Лидер проекта — Егор Летов, известный своим творчеством в группе «Гражданская оборона». Записи в рамках проекта «Егор и Оп» производились преимущественно в 1990—1993 годах.</p>
            </div>
            <div className={styles.card}>
                <img src="https://content.foto.my.mail.ru/mail/gosha.rusanov.66/_musicplaylistcover/i-40386.jpg" alt="kommynism" className={styles.image}/>
                <h2 className={styles.title}>Коммунизм</h2>
                <p className={styles.text}>«Коммунизм» — концептуальный музыкальный проект, основанный в январе 1988 года Егором Летовым, Олегом Судаковым (Манагер) и Константином Рябиновым (Кузя УО)</p>
            </div>
            <div className={styles.card}>
                <img src="https://grob-hroniki.org/img/covers/cd/w/wyr_281/wyr_281_2023_01.jpg" alt="posev" className={styles.image}/>
                <h2 className={styles.title}>Посев</h2>
                <p className={styles.text}>«Посев» — первый рок-проект поэта и музыканта Егора Летова, явившийся предшественником группы «Гражданская оборона». Проект был создан в конце 1982 года Егором Летовым (голос, ударные, бас) и Андреем «Боссом» Бабенко</p>
            </div>
        </div>
    </div>
    )
}