import VentasRepository from './ventas.repository.js';

export const registrarVenta = async (ventaData, user) => {
    // 1. Extraemos valores y aseguramos tipos numéricos
    const montoBruto = Number(ventaData.montoBruto) || 0;
    const descuento = Number(ventaData.descuento) || 0;
    const montoNeto = montoBruto - descuento;
    
    // 2. Tomamos el porcentaje que viene del frontend (ej: 6 o 3.5)
    const comisionPorcentaje = Number(ventaData.comisionPorcentaje) || 0;
    
    // 3. Cálculos de utilidad real
    // Convertimos el entero (6) a decimal (0.06) para el cálculo
    const comisionMonto = montoNeto * (comisionPorcentaje / 100);
    const montoRealRecibido = montoNeto - comisionMonto;

    // 4. Preparar el documento final para MongoDB
    const ventaParaGuardar = {
        ...ventaData,
        factoryId: user.factoryId,
        usuarioId: user._id,
        montoBruto,
        descuento,
        montoNeto,
        comisionPorcentaje, // Guardamos el valor exacto enviado
        comisionMonto,      // Calculado en backend por seguridad
        montoRealRecibido,  // Calculado en backend por seguridad
        cuotas: Number(ventaData.cuotas) || 1
    };

    // 5. Guardar en DB
    const nuevaVenta = await VentasRepository.create(ventaParaGuardar);

    return {
        success: true,
        venta: nuevaVenta,
        resumenOperativo: {
            totalVenta: montoNeto,
            descontadoPorComision: comisionMonto,
            ingresoEfectivoReal: montoRealRecibido
        }
    };
};

// ventas.service.js
export const obtenerVentasEmpresa = async (factoryId, opciones) => {
    const { pagina, limite, ...filtrosRaw } = opciones;
    
    const query = { factoryId };

    // Filtro por Categoría
    if (filtrosRaw.categoria) query.categoria = filtrosRaw.categoria;

    // Filtro por Método de Pago
    if (filtrosRaw.metodoPago) query.metodoPago = filtrosRaw.metodoPago;

    // Filtro por Estado de Pago (Booleano)
    if (filtrosRaw.pagado !== undefined && filtrosRaw.pagado !== "") {
        // Convertimos el string "true"/"false" a booleano real
        query.pagado = filtrosRaw.pagado === 'true';
    }

    // Filtro por Rango de Fechas
    if (filtrosRaw.fechaInicio || filtrosRaw.fechaFin) {
        query.createdAt = {}; // O el campo 'fecha' que uses en tu modelo
        if (filtrosRaw.fechaInicio) query.createdAt.$gte = new Date(filtrosRaw.fechaInicio);
        if (filtrosRaw.fechaFin) {
            const fin = new Date(filtrosRaw.fechaFin);
            fin.setHours(23, 59, 59, 999); // Aseguramos que tome todo el día
            query.createdAt.$lte = fin;
        }
    }

    return await VentasRepository.findByFactory(query, pagina, limite);
};