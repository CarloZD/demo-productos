import Producto from "../models/Producto.js";

// CREAR
export const crearProducto = async (req, res) => {
  try {
    const data = await Producto.create(req.body);
    res.status(201).json({ ok: true, data });
  } catch (e) {
    res.status(400).json({ ok: false, mensaje: e.message });
  }
};

// LISTAR + filtros
export const obtenerProductos = async (req, res) => {
  try {
    const { page = 1, limit = 5, categoria, nombre, sort } = req.query;

    let filtro = {};
    if (categoria) filtro.categoria = categoria;
    if (nombre) filtro.nombre = { $regex: nombre, $options: "i" };

    let query = Producto.find(filtro);

    if (sort === "precio_asc") query = query.sort({ precio: 1 });
    if (sort === "precio_desc") query = query.sort({ precio: -1 });

    const data = await query
      .skip((page - 1) * limit)
      .limit(Number(limit));

    res.json({ ok: true, data });

  } catch {
    res.status(500).json({ ok: false, mensaje: "Error servidor" });
  }
};

// POR ID
export const obtenerProducto = async (req, res) => {
  try {
    const data = await Producto.findById(req.params.id);
    if (!data) return res.status(404).json({ ok: false, mensaje: "No existe" });
    res.json({ ok: true, data });
  } catch {
    res.status(400).json({ ok: false, mensaje: "ID inválido" });
  }
};

// UPDATE
export const actualizarProducto = async (req, res) => {
  try {
    const data = await Producto.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!data) return res.status(404).json({ ok: false, mensaje: "No existe" });
    res.json({ ok: true, data });
  } catch (e) {
    res.status(400).json({ ok: false, mensaje: e.message });
  }
};

// DELETE
export const eliminarProducto = async (req, res) => {
  try {
    const data = await Producto.findByIdAndDelete(req.params.id);
    if (!data) return res.status(404).json({ ok: false, mensaje: "No existe" });
    res.json({ ok: true, mensaje: "Eliminado" });
  } catch {
    res.status(400).json({ ok: false, mensaje: "ID inválido" });
  }
};