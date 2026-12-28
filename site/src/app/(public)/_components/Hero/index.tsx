import React from 'react'
import Link from 'next/link'

import * as styles from './styles.module.css'

export const Hero = () => (
  <section className={styles.Hero}>
    <div className={styles.Container}>
      <div className={styles.Photo}>
        <img
          src="/images/about.jpeg"
          alt="Галина Кундиус за приготовлением блюда"
          loading="lazy"
        />
      </div>

      <div className={styles.Content}>
        <div className={styles.SeasonBadge}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M12 2v20M4.9 4.9l14.2 14.2M2 12h20M4.9 19.1 19.1 4.9"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
          <span>С Новым годом! Вкусных праздников</span>
        </div>

        <h1>
          Блог Галины Кундиус:<br />домашние рецепты и личный опыт
        </h1>

        <p className={styles.Subtitle}>
          Здесь Вы найдете рецепты, по которым я готовлю для семьи в будни
          и&nbsp;на&nbsp;праздники. Это проверенные блюда от&nbsp;бабушек,
          подруг и&nbsp;мои собственные. А&nbsp;еще я делюсь личным опытом
          и&nbsp;рассказываю, как похудела без диет и&nbsp;таблеток.
        </p>

        <div className={styles.Links}>
          <Link href="/about" className={styles.LinkText}>
            Подробнее обо мне
          </Link>
          <span className={styles.Separator}>•</span>

          <a
            href="https://vk.com/kundius1962"
            target="_blank"
            rel="noopener"
            aria-label="ВКонтакте"
          >
            <svg width="22" height="22" viewBox="0 0 576 512" fill="currentColor">
              <path d="M545 117.7c3.7-12.5 0-21.7-17.8-21.7h-58.9c-15 0-21.9 7.9-25.6 16.7 0 0-30 73.1-72.4 120.5-13.7 13.7-20 18.1-27.5 18.1-3.7 0-9.4-4.4-9.4-16.9V117.7c0-15-4.2-21.7-16.6-21.7h-92.6c-9.4 0-15 7-15 13.5 0 14.2 21.2 17.5 23.4 57.5v86.8c0 19-3.4 22.5-10.9 22.5-20 0-68.6-73.4-97.4-157.4-5.8-16.3-11.5-22.9-26.6-22.9H38.8c-16.8 0-20.2 7.9-20.2 16.7 0 15.6 20 93.1 93.1 195.5C160.4 378.1 229 416 291.4 416c37.5 0 42.1-8.4 42.1-22.9 0-66.8-3.4-73.1 15.4-73.1 8.7 0 23.7 4.4 58.7 38.1 40 40 46.6 57.9 69 57.9h58.9c16.8 0 25.3-8.4 20.4-25-11.2-34.9-86.9-106.7-90.3-111.5-8.7-11.2-6.2-16.2 0-26.2.1-.1 72-101.3 79.4-135.6z" />
            </svg>
          </a>

          <a
            href="https://ok.ru/profile/551711869164"
            target="_blank"
            rel="noopener"
            aria-label="Одноклассники"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0a6.2 6.2 0 0 0-6.194 6.195 6.2 6.2 0 0 0 6.195 6.192 6.2 6.2 0 0 0 6.193-6.192A6.2 6.2 0 0 0 12.001 0zm0 3.63a2.567 2.567 0 0 1 2.565 2.565 2.568 2.568 0 0 1-2.564 2.564 2.568 2.568 0 0 1-2.565-2.564 2.567 2.567 0 0 1 2.565-2.564zM6.807 12.6a1.814 1.814 0 0 0-.91 3.35 11.611 11.611 0 0 0 3.597 1.49l-3.462 3.463a1.815 1.815 0 0 0 2.567 2.566L12 20.066l3.405 3.403a1.813 1.813 0 0 0 2.564 0c.71-.709.71-1.858 0-2.566l-3.462-3.462a11.593 11.593 0 0 0 3.596-1.49 1.814 1.814 0 1 0-1.932-3.073 7.867 7.867 0 0 1-8.34 0c-.318-.2-.674-.29-1.024-.278z" />
            </svg>
          </a>

          <a
            href="https://zen.yandex.ru/id/5fde7b4beb463f42c5e96c37"
            target="_blank"
            rel="noopener"
            aria-label="Дзен"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 18 18"
              fill="currentColor"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M17 9.24194V8.75806C14.1121 8.58296 12.478 8.20496 11.1214 6.87857C9.79504 5.52203 9.41704 3.88792 9.24194 1H8.75806C8.58296 3.88792 8.20496 5.52203 6.87857 6.87857C5.52203 8.20496 3.88792 8.58296 1 8.75806V9.24194C3.88792 9.41704 5.52203 9.79504 6.87857 11.1214C8.20496 12.478 8.58296 14.1121 8.75806 17H9.24194C9.41704 14.1121 9.79504 12.478 11.1214 11.1214C12.478 9.79504 14.1121 9.41704 17 9.24194Z" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  </section>
)
