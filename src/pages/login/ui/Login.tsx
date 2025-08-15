import { LoginForm } from 'src/features/auth/ui/loginForm';
import styles from './Login.module.scss';


export const Login = () => {
    return(
        <div className={styles.container}>
            <div className={styles.left}>
                <img src="/logos/SignCheckLogo.png" alt="Logo" />
                <h1>Быстрая проверка цифровых подписей</h1>
                <img src="/logos/stages.png" alt="" className={styles.stages} />
            </div>
            <div className={styles.right}>
                <LoginForm />
            </div>
        </div>
    )
}