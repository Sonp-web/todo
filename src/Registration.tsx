import { SubmitHandler, useForm } from "react-hook-form";
import { fetchRegister, RegisterType } from "./api/register";
import { useAppDispatch, useAppSelector } from "./hooks/hooks";
const Registration: React.FC = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<RegisterType>();
  const dispatch = useAppDispatch();
  const loadingRegister = useAppSelector((state) => state.reg.loadingRegister);
  const handleOnSubmit: SubmitHandler<RegisterType> = (data) => {
    dispatch(fetchRegister(data));
    reset();
    //onSubmitRegistration(data, setError, reset);
  };

  return (
    <>
      {errors.root && (
        <div style={{ color: "red", marginBottom: "10px" }}>
          {errors.root.message}
        </div>
      )}
      <h2>Регистрация</h2>
      <form onSubmit={handleSubmit(handleOnSubmit)}>
        <div>
          <label htmlFor="email">email</label>
          <input
            id="email"
            {...register("email", {
              required: "Обязательное поле для ввода",
              pattern: {
                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                message: "Неверный email",
              },
            })}
          />
          {errors.email && <p>{errors.email.message}</p>}
        </div>
        <div>
          <label htmlFor="password">password</label>
          <input
            id="password"
            {...register("password", {
              required: "Обязательное поле для ввода",
              minLength: {
                value: 6,
                message: "Слишком короткий пароль",
              },
              pattern: {
                value: /[A-Z]/,
                message: "Должна быть хотя бы одна заглавная буква",
              },
            })}
          />
          {errors.password && <p>{errors.password.message}</p>}
        </div>
        <div>
          <label htmlFor="name">name</label>
          <input
            id="name"
            {...register("name", {
              required: "Обязательное поле для ввода",
            })}
          />
          {errors.name && <p>{errors.name.message}</p>}
        </div>
        <button type="submit" disabled={loadingRegister}>
          Зарегистрироваться
        </button>
        {loadingRegister && <div className="spinner"></div>}
      </form>
    </>
  );
};
export default Registration;
