import { Schema, model } from "mongoose";

const NivelSchema = new Schema(
  {
    nombre: {
      type: String,
      required: true,
    },

    edades: {
      type: String,
      required: true,
    },
  },
  { timestamps: true },
);

export default model("Nivel", NivelSchema);
