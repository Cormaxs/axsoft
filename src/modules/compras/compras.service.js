import Compra from './compras.model.js';

export const crearCompra = async (datosCompra) => {
    const nuevaCompra = new Compra(datosCompra);
    return await nuevaCompra.save();
};

export const obtenerComprasFiltradas = async (factoryId, filtros) => {
    const { 
        page = 1, 
        limit = 10, 
        categoria, 
        metodoPago, 
        pagado, 
        fechaInicio, 
        fechaFin 
    } = filtros;

    // Construcción del objeto de búsqueda
    let query = { factoryId };

    if (categoria) query.categoria = categoria;
    if (metodoPago) query.metodoPago = metodoPago;
    if (pagado !== undefined) query.pagado = pagado === 'true';

    // Filtro por rango de fechas
    if (fechaInicio || fechaFin) {
        query.fechaCompra = {};
        if (fechaInicio) query.fechaCompra.$gte = new Date(fechaInicio);
        if (fechaFin) query.fechaCompra.$lte = new Date(fechaFin);
    }

    // Ejecución con paginación
    const skip = (page - 1) * limit;
    
    const [compras, total] = await Promise.all([
        Compra.find(query)
            .sort({ fechaCompra: -1 })
            .skip(skip)
            .limit(Number(limit)),
        Compra.countDocuments(query)
    ]);

    return {
        compras,
        totalPaginas: Math.ceil(total / limit),
        paginaActual: Number(page),
        totalRegistros: total
    };
};