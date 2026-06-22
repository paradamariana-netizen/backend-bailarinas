import { Schema, model } from "mongoose";

const BailarinaSchema = new Schema(
  {
    usuario_id: {
      type: Schema.Types.ObjectId,
      ref: "Usuario",
      required: true,
    },

    nombre: {
      type: String,
      required: true,
    },

    edad: {
      type: Number,
      required: true,
    },

    rendimiento: {
      type: Number,
      required: true,
      min: 0,
      max: 100,
    },

    asistencia: {
      type: Number,
      required: true,
      min: 0,
      max: 100,
    },

    nivel_id: {
      type: Schema.Types.ObjectId,
      ref: "Nivel",
      required: true,
    },
  },
  { timestamps: true },
);

export default model("Bailarina", BailarinaSchema);
