import * as VentasService from './ventas.service.js';

export const crearVenta = async (req, res) => {
    try {
        // Validamos que el porcentaje venga en el body
        if (req.body.comisionPorcentaje === undefined) {
            console.warn("Aviso: Venta creada sin porcentaje de comisión explícito");
        }

        const resultado = await VentasService.registrarVenta(req.body, req.user);
        res.status(201).json(resultado);
    } catch (error) {
        res.status(400).json({ 
            message: "Error al procesar el registro financiero", 
            error: error.message 
        });
    }
};

//ver ventas
// ventas.controller.js
export const listarVentas = async (req, res) => {
    try {
        const { 
            pagina = 1, 
            limite = 10, 
            categoria, 
            metodoPago, 
            pagado, 
            fechaInicio, 
            fechaFin 
        } = req.query;

        const resultado = await VentasService.obtenerVentasEmpresa(req.user.factoryId, {
            pagina: parseInt(pagina),
            limite: parseInt(limite),
            categoria,
            metodoPago,
            pagado,
            fechaInicio,
            fechaFin
        });

        res.json(resultado);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};