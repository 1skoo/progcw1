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
          <input {...register("name", { required: true })} />
          {errors.name && <span>Обязательное поле</span>}
        </div>

        <div className="field">
          <label>Email</label>
          <input {...register("email", { required: true })} />
          {errors.email && <span>Обязательное поле</span>}
        </div>

        <div className="field">
          <label>Password</label>
          <input 
            type="password" 
            {...register("password", { required: true, minLength: 6 })} 
          />
          {errors.password && <span>Минимум 6 символов</span>}
        </div>

        <button type="submit">Отправить</button>
      </form>
    </div>
  );
}

export default App;