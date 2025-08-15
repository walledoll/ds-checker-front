import { RegisterForm } from 'src/features/auth/ui/registerForm/ui/RegisterForm'
import styles from './Register.module.scss'

export const Register = () => {
    return(
        <div className={styles.container}>
            <div className={styles.left}>
                <img src="/logos/SignCheckLogo.png" alt="Logo" />
                <h1>Быстрая проверка цифровых подписей</h1>
                <img src="/logos/stages.png" alt="" className={styles.stages} />
            </div>
            <div className={styles.right}>
               <RegisterForm/>
            </div>
        </div>
    )
}