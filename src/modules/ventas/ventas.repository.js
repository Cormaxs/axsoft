import Venta from './ventas.model.js';

class VentasRepository {
    async create(data) {
        return await Venta.create(data);
    }

    async findByFactory(query, pagina, limite) {
        const skip = (pagina - 1) * limite;

        // Ejecutamos ambas tareas en paralelo para mejor rendimiento
        const [ventas, totalVentas] = await Promise.all([
            Venta.find(query)
                .sort({ createdAt: -1 }) // Más recientes primero
                .skip(skip)
                .limit(limite)
                .lean(), // lean() para mejorar performance
            Venta.countDocuments(query)
        ]);

        return {
            ventas,
            totalPaginas: Math.ceil(totalVentas / limite),
            paginaActual: pagina,
            totalRegistros: totalVentas
        };
    }

    async findById(id, factoryId) {
        return await Venta.findOne({ _id: id, factoryId });
    }

    async delete(id, factoryId) {
        return await Venta.findOneAndDelete({ _id: id, factoryId });
    }
}

export default new VentasRepository();