import { useForm } from 'react-hook-form';
import z from 'zod';
import styles from './ChangePasswordForm.module.scss';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button, InputLabel, PasswordInput } from '@mantine/core';
import { changePasswordSchema } from '@features/auth/ui/change-password-form';
import { useChangePassword, useLogout } from '@entities/session/model/useAuth';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router';
import { ROUTES } from '@app/router';

type form = z.infer<typeof changePasswordSchema>;

export const ChangePasswordForm = () => {
  const {
    register,
    formState: { errors },
    handleSubmit,
    setError,
  } = useForm<form>({
    resolver: zodResolver(changePasswordSchema),
    mode: 'onSubmit',
  });
  const { mutateAsync: changePassword } = useChangePassword();
  const { mutate: logout } = useLogout();
  const navigate = useNavigate();

  const onSubmit = async (data: form) => {
    try {
      await changePassword({
        'oldPassword': data.currentPassword,
        'newPassword': data.newPassword,
      });

      toast.success('Пароль успешно изменен');
      logout();
      navigate(ROUTES.LOGIN);
    } catch (error) {
      console.log(error);
      setError('root', {
        type: 'manual',
        message: 'Произошла ошибка при изменении пароля',
      });
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
      <div className={styles.input}>
        <InputLabel>Текущий пароль</InputLabel>
        <PasswordInput
          {...register('currentPassword')}
          error={errors.currentPassword?.message}
        />
      </div>

      <div className={styles.input}>
        <InputLabel>Новый пароль</InputLabel>
        <PasswordInput
          {...register('newPassword')}
          error={errors.newPassword?.message}
        />
      </div>

      <div className={styles.input}>
        <InputLabel>Повторите новый пароль</InputLabel>
        <PasswordInput
          {...register('confirmNewPassword')}
          error={errors.confirmNewPassword?.message}
        />
      </div>

      <div className={styles.input}>
        <Button type="submit" className={styles.button} fullWidth mt={'md'}>
          Применить
        </Button>
        <p className={styles.error}>{errors.root?.message}</p>
      </div>
    </form>
  );
};
