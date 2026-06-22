import { Schema, model } from "mongoose";

export const ROLES = ["ADMIN", "INSTRUCTOR"] as const;

const UsuarioSchema = new Schema(
  {
    nombre: {
      type: String,
      required: true,
    },

    apellido_paterno: {
      type: String,
      required: true,
    },

    apellido_materno: {
      type: String,
      required: true,
    },

    carnet_identidad: {
      type: String,
      required: true,
      unique: true,
    },

    rol: {
      type: String,
      enum: ROLES,
      required: true,
    },

    password: {
      type: String,
      required: true,
      select: false,
    },
  },
  { timestamps: true },
);

export default model("Usuario", UsuarioSchema);
