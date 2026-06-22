import { Schema, model } from "mongoose";

const ClaseSchema = new Schema(
  {
    horario: {
      type: String,
      required: true,
    },

    nivel_id: {
      type: Schema.Types.ObjectId,
      ref: "Nivel",
      required: true,
    },

    usuario_id: {
      type: Schema.Types.ObjectId,
      ref: "Usuario",
      required: true,
    },
  },
  { timestamps: true },
);

export default model("Clase", ClaseSchema);
