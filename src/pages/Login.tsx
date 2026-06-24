import React, { useState } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { Link } from "react-router-dom";
import "./Login.css";

// Definimos estrictamente los campos del formulario para TypeScript
interface IFormInputs {
  trainerName: string;
  email: string;
  pin: string;
}

export const Login: React.FC = () => {
  const [isSuccess, setIsSuccess] = useState<boolean>(false);

  // Inicializamos react-hook-form
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<IFormInputs>();

  // Simulación del Login exitoso al pasar todas las validaciones
  const onSubmit: SubmitHandler<IFormInputs> = (data) => {
    console.log("Datos del Entrenador:", data);
    setIsSuccess(true);
    reset(); // Limpia los inputs del formulario

    // Ocultamos el mensaje de éxito después de 4 segundos
    setTimeout(() => setIsSuccess(false), 4000);
  };

  return (
    <div className="login-page-container">
      <Link to="/" className="back-link">
        ← Volver al Inicio
      </Link>

      <div className="login-card">
        <h2 className="login-title">Club de Entrenadores</h2>

        {isSuccess && (
          <div className="success-alert">
            ¡Ingreso exitoso, Entrenador! 🎒✨
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          {/* Campo: Nombre de Entrenador */}
          <div className="form-group">
            <label htmlFor="trainerName">Nombre de Entrenador</label>
            <input
              id="trainerName"
              type="text"
              placeholder="Ej: AshKetchum"
              {...register("trainerName", {
                required: "El nombre de entrenador es obligatorio.",
              })}
              className={errors.trainerName ? "input-error" : ""}
            />
            {errors.trainerName && (
              <span className="error-message">
                {errors.trainerName.message}
              </span>
            )}
          </div>

          {/* Campo: Email con Regex de validación */}
          <div className="form-group">
            <label htmlFor="email">Correo Electrónico</label>
            <input
              id="email"
              type="email"
              placeholder="entrenador@pokeapp.com"
              {...register("email", {
                required: "El correo electrónico es obligatorio.",
                pattern: {
                  value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/,
                  message: "El formato de correo no es válido.",
                },
              })}
              className={errors.email ? "input-error" : ""}
            />
            {errors.email && (
              <span className="error-message">{errors.email.message}</span>
            )}
          </div>

          {/* Campo: PIN / Contraseña con longitud mínima */}
          <div className="form-group">
            <label htmlFor="pin">PIN de Seguridad (Contraseña)</label>
            <input
              id="pin"
              type="password"
              placeholder="Mínimo 6 caracteres"
              maxLength={12}
              {...register("pin", {
                required: "El PIN de seguridad es obligatorio.",
                minLength: {
                  value: 6,
                  message: "El PIN debe tener al menos 6 caracteres.",
                },
              })}
              className={errors.pin ? "input-error" : ""}
            />
            {errors.pin && (
              <span className="error-message">{errors.pin.message}</span>
            )}
          </div>

          <button type="submit" className="submit-button">
            Iniciar Sesión
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
