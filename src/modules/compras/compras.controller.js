import * as comprasService from './compras.service.js';

export const registerCompra = async (req, res) => {
    try {
        const compra = await comprasService.crearCompra({
            ...req.body,
            factoryId: req.user.factoryId,
            usuarioId: req.user.id
        });
        res.status(201).json(compra);
    } catch (error) {
        res.status(400).json({ message: "Error al registrar", error: error.message });
    }
};

export const getCompras = async (req, res) => {
    try {
        // Extraemos los filtros de la URL: /api/compras?categoria=Frutas&page=1
        const resultado = await comprasService.obtenerComprasFiltradas(
            req.user.factoryId, 
            req.query
        );
        res.json(resultado);
    } catch (error) {
        res.status(500).json({ 
            message: "Error al obtener compras con filtros",
            error: error.message 
        });
    }
};