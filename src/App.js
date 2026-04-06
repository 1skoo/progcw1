import { useForm } from "react-hook-form";
import "./App.css";

function App() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const handleData = (data) => {
    console.log(data);
  };

  return (
    <div className="wrapper">
      <form onSubmit={handleSubmit(handleData)} className="my-form">
        <h2>Регистрация</h2>

        <div className="field">
          <label>Name</label>
          <input {...register("name", { required: "Введите имя" })} />
          {errors.name && <span>{errors.name.message}</span>}
        </div>

        <div className="field">
          <label>Email</label>
          <input 
            {...register("email", { 
              required: "Введите почту", 
              pattern: {
                value: /\S+@\S+\.\S+/,
                message: "Нужна @ и точка"
              }
            })} 
          />
          {errors.email && <span>{errors.email.message}</span>}
        </div>

        <div className="field">
          <label>Password</label>
          <input 
            type="password" 
            {...register("password", { 
              required: "Нужен пароль", 
              minLength: { value: 6, message: "Минимум 6 символов" } 
            })} 
          />
          {errors.password && <span>{errors.password.message}</span>}
        </div>

        <button type="submit">Отправить</button>
      </form>
    </div>
  );
}

export default App;