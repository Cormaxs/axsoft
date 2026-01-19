import Gasto from './gastos.model.js';

export const crearGasto = async (datosGasto) => {
    const nuevoGasto = new Gasto(datosGasto);
    return await nuevoGasto.save();
};

export const obtenerGastosPorFactory = async (factoryId, opciones) => {
    const { pagina, limite, categoria, metodoPago, esCredito, fechaInicio, fechaFin } = opciones;
    
    // Filtro base obligatorio
    const query = { factoryId };

    // Filtros opcionales
    if (categoria) query.categoria = categoria;
    if (metodoPago) query.metodoPago = metodoPago;

    // Manejo de booleano esCredito
    if (esCredito !== undefined && esCredito !== "") {
        query.esCredito = esCredito === 'true';
    }

    // Filtro de Rango de Fechas
    if (fechaInicio || fechaFin) {
        query.fechaGasto = {};
        if (fechaInicio) query.fechaGasto.$gte = new Date(fechaInicio);
        if (fechaFin) {
            const fin = new Date(fechaFin);
            fin.setHours(23, 59, 59, 999); // Incluir todo el día final
            query.fechaGasto.$lte = fin;
        }
    }

    // Paginación y Ejecución
    const skip = (pagina - 1) * limite;
    
    const [gastos, total] = await Promise.all([
        Gasto.find(query)
            .sort({ fechaGasto: -1 })
            .skip(skip)
            .limit(limite),
        Gasto.countDocuments(query)
    ]);

    return {
        gastos,
        totalPaginas: Math.ceil(total / limite),
        paginaActual: pagina,
        totalResultados: total
    };
};

export const eliminarGasto = async (id, factoryId) => {
    return await Gasto.findOneAndDelete({ _id: id, factoryId });
};

export const obtenerSumaGastosMes = async (factoryId) => {
    const inicioMes = new Date();
    inicioMes.setDate(1);
    inicioMes.setHours(0,0,0,0);

    return await Gasto.aggregate([
        { $match: { factoryId: new mongoose.Types.ObjectId(factoryId), fechaGasto: { $gte: inicioMes } } },
        { $group: { _id: null, total: { $sum: "$monto" } } }
    ]);
};