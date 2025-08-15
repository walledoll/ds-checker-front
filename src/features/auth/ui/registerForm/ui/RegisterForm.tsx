import { useNavigate } from "react-router";
import { useRegister } from "@entities/session"
import { z } from 'zod'
import { schema } from "../model/schema";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button, Checkbox, InputLabel, PasswordInput, TextInput } from "@mantine/core";
import styles from './RegisterForm.module.scss';
import { useMediaQuery } from "@mantine/hooks";
import { ROUTES } from "@app/router";

type form = z.infer<typeof schema>

export const RegisterForm = () => {
    const isMobile = useMediaQuery('(max-width: 768px)');
    const isTiny = useMediaQuery('(max-width: 480px)');
    const size = isTiny ? 'sm' : isMobile ? 'md' : 'lg';

    const {mutateAsync: registerUser} = useRegister();
    const navigate = useNavigate();

    const { register, formState: { errors }, handleSubmit, setError } = useForm<form>({
        resolver: zodResolver(schema),
        mode: 'onSubmit'
    });

    const onSubmit = async (data: form) => {
        try{
            const {confirmPassword, name, surname, confirmAgreement,  ...newData} = data;
            await registerUser({
                fullName: name + ' ' + surname,
                ...newData
            });
            navigate(ROUTES.LOGIN);
        }
        catch(e){
            console.log(e);
            setError('root', {
                message: "Ошибка при создании пользователя"
            })
        }
    }
    return(
         <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
            <h1>Добро пожаловать!</h1>
            <div className={styles.input}>
                <InputLabel size={size}>Имя</InputLabel>
                <TextInput size={size} {...register('name')} error={errors.name?.message}/>
            </div>
            <div className={styles.input}>
                <InputLabel size={size}>Фамилия</InputLabel>
                <TextInput size={size} {...register('surname')} error={errors.surname?.message}/>
            </div>
            <div className={styles.input}>
                <InputLabel size={size}>Почта</InputLabel>
                <TextInput size={size} {...register('email')} error={errors.email?.message}/>
            </div>
            <div className={styles.input}>
                <InputLabel size={size}>Пароль</InputLabel>
                <PasswordInput size={size} {...register('password')} error={errors.password?.message}/>
            </div>
            <div className={styles.input}>
                <InputLabel size={size}>Повторите пароль</InputLabel>
                <PasswordInput size={size} {...register('confirmPassword')} error={errors.confirmPassword?.message}/>
            </div>
            <Checkbox
                style={{
                    input:{
                        "&:cheched":{
                            backgroundColor:"var(--color-blue)"
                        }
                    }
                }}
                label={
                <small className={styles.checkbox}>
                    Я даю согласие на обработку персональных данных. В соответствии с законодательством РФ, данные могут передаваться уполномоченным третьим лицам по запросу, предусмотренному законом.
                </small>
                }
                {...register("confirmAgreement")}
                error={
                    <small>
                        {errors.confirmAgreement?.message}
                    </small>
                }
                mt="md"
            />
            <div className={styles.input}>
                <Button size={size} className={styles.button} type='submit'>Зарегистрироваться</Button>
                <p className={styles.error}>{errors.root?.message}</p>
            </div>
            <p>Есть аккаунт? <a href="/login">Войти</a></p>
        </form>
    )
}