import { zodResolver } from '@hookform/resolvers/zod';
import styles from './LoginForm.module.scss'
import { useForm } from 'react-hook-form';
import { schema } from '../model/schema';
import z from 'zod';
import { useNavigate } from 'react-router';
import { useLogin } from '@entities/session';
import { Button, InputLabel, PasswordInput, TextInput } from '@mantine/core';
import { useMediaQuery } from '@mantine/hooks';

type form = z.infer<typeof schema>;

export const LoginForm = () => {
    const isMobile = useMediaQuery('(max-width: 768px)');
    const isTiny = useMediaQuery('(max-width: 480px)');
    const size = isTiny ? 'sm' : isMobile ? 'md' : 'lg';

    const navigate = useNavigate();
    const { mutateAsync: login } = useLogin();

    const onSubmit = async (data: form) => {
        try{
            await login(data);
            navigate('/');
        }
        catch(error){
            console.log(error);
            setError('root', {
                type: 'manual',
                message: 'Неправильные почта или пароль'
            })
        }

    }
    const { register, formState: { errors }, handleSubmit, setError } = useForm<form>({
        resolver: zodResolver(schema),
        mode: 'onSubmit'
    });
    return (
        <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
            <h1>С Возвращением!</h1>
            <div className={styles.input}>
                <InputLabel size={size}>Почта</InputLabel>
                <TextInput size={size} {...register('email')} error={errors.email?.message}></TextInput>
            </div>
            <div className={styles.input}>
                <InputLabel size={size}>Пароль</InputLabel>
                <PasswordInput size={size} {...register('password')} error={errors.password?.message}/>
            </div>
            <div className={styles.input}>
                <Button size={size} type='submit' className={styles.button}>Войти</Button>
                <p className={styles.error}>{errors.root?.message}</p>
            </div>
            <p>Нет аккаунта? <a href="/register">Зарегистрироваться</a></p>
        </form>
    )
}