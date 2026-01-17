import React from 'react'
import styles from './styles.module.css'
import SnapchatIcon from '../../assets/icons/snapchat.svg'
import FacebookIcon from '../../assets/icons/fb.svg'
import TwitterIcon from '../../assets/icons/x.svg'

const Contacts = () => {
  return (
    <section className={styles.contacts}>
      <div className={styles.left}>
        <h1>Контакты</h1>

        <ul className={styles.info}>
          <li>8 800 000 00 00</li>
          <li>emailexample@email.com</li>
        </ul>

        <form className={styles.form}>
          <div className={styles.row}>
            <input type="email" placeholder="Ваш email" />
            <input type="text" placeholder="Ваше имя" />
          </div>

          <input
            type="text"
            className={styles.message}
            placeholder="Введите сообщение"
          />

          <button type="submit" className={styles.submit}>
            Отправить
          </button>
        </form>
      </div>

      <div className={styles.socials}>
        <p>Найдите нас на:</p>

        <div className={styles.icons}>
          <a href="#">
            <img src={SnapchatIcon} alt="Snapchat" />
          </a>
          <a href="#">
            <img src={FacebookIcon} alt="Facebook" />
          </a>
          <a href="#">
            <img src={TwitterIcon} alt="X" />
          </a>
        </div>
      </div>
    </section>
  )
}

export default Contacts
