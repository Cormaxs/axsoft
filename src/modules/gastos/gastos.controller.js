import * as gastosService from './gastos.service.js';

export const registerGasto = async (req, res) => {
    try {
        const gasto = await gastosService.crearGasto({
            ...req.body,
            factoryId: req.user.factoryId,
            usuarioId: req.user.id
        });
        res.status(201).json(gasto);
    } catch (error) {
        res.status(400).json({ 
            message: "Error al registrar el gasto operativo", 
            error: error.message 
        });
    }
};

export const getGastos = async (req, res) => {
    try {
        const { 
            pagina = 1, 
            limite = 10, 
            categoria, 
            metodoPago, 
            esCredito, 
            fechaInicio, 
            fechaFin 
        } = req.query;

        const resultado = await gastosService.obtenerGastosPorFactory(req.user.factoryId, {
            pagina: parseInt(pagina),
            limite: parseInt(limite),
            categoria,
            metodoPago,
            esCredito,
            fechaInicio,
            fechaFin
        });

        res.json(resultado);
    } catch (error) {
        res.status(500).json({ message: "Error al obtener la lista de gastos", error: error.message });
    }
};

export const deleteGasto = async (req, res) => {
    try {
        const { id } = req.params;
        await gastosService.eliminarGasto(id, req.user.factoryId);
        res.json({ message: "Gasto eliminado correctamente" });
    } catch (error) {
        res.status(500).json({ message: "Error al eliminar el gasto" });
    }
};